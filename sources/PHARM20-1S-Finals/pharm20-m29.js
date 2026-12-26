// PHARM20 M29 part 1: sections I-IV
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m29", short: "M29 · Expectorants, Mucolytics and Cough Suppressants",
  meta: "Module 29 · Dr. Angeli Espiritu Cabangcalan · October 22, 2026",
  look: "vivid",
  sections: [
  {id:"s1", title:"I. Orientation to the module", blocks:[
    {t:"prose", text:"This module covers the drugs given for **coughs and colds**: the **mucoactive agents** that change the mucus itself, the **aerosols** delivered by nebulizer, the **beta-2 agonists** borrowed from asthma, the **antitussives** that suppress the cough reflex, the **nasal decongestants** and the **antihistamines** found in combination cold preparations. The running theme is that most of these drugs are **symptomatic**, and that the evidence behind them is thin."},
    {t:"key", label:"Legend used in this reviewer", items:[
      "{MK} marks the trans's **brain icon**, Must Know.",
      "{OT} marks the **notepad icon**, Old Transes.",
      "{BK} marks the **book icon**, Book.",
      "{HL} marks the **star icon**, Highlighted."
    ]},
    {t:"prose", text:"The lecturer is Dr. Angeli Espiritu Cabangcalan and the trans is dated **October `22`, `2026`**."},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["As written","What it means"], rows:[
      ["PNDS","Postnasal drip syndrome, now called the upper airway cough syndrome"],
      ["GERD","Gastroesophageal reflux disease"],
      ["CBC","Complete blood count"],
      ["PPD","Purified protein derivative, the Mantoux tuberculin skin test"],
      ["IGRA","Interferon gamma release assay"],
      ["FEV1","Forced expiratory volume in the first second"],
      ["COPD","Chronic obstructive pulmonary disease"],
      ["CF","Cystic fibrosis"],
      ["NAC","N-acetylcysteine"],
      ["SCMC","S-carboxymethylcysteine, that is carbocysteine"],
      ["PNSS","Plain normal saline solution, `0.9%` sodium chloride"],
      ["NSS","Normal saline solution"],
      ["NaCl","Sodium chloride, as in hypertonic saline `3%` NaCl"],
      ["Anti-histamines","The trans hyphenates antihistamines in its heading"],
      ["SABA","Short-acting beta-2 agonist"],
      ["ICS","Inhaled corticosteroid"],
      ["DXM","Dextromethorphan"],
      ["PPA","Phenylpropanolamine"],
      ["NE","Norepinephrine"],
      ["MAOI","Monoamine oxidase inhibitor"],
      ["URI","Upper respiratory infection"],
      ["RSV","Respiratory syncytial virus"],
      ["LTB","Laryngotracheobronchitis, the medical term for croup"],
      ["PE","Physical examination"],
      ["RR","Respiratory rate"],
      ["Tmax","The maximum recorded temperature"],
      ["CN X","Cranial nerve ten, the vagus nerve"],
      ["AAFP","American Academy of Family Physicians"],
      ["ACCP","American College of Chest Physicians"],
      ["SORT","Strength of Recommendation Taxonomy, the AAFP grading system"],
      ["OTC","Over the counter, that is non-prescription"],
      ["Tuob","The local Filipino term for steam inhalation"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list of this trans is: notes from the discussion by Dr. Angeli Cabangcalan, notes from Batch 2027, and Vanderah, T. W. (Ed.). (2024). Katzung's basic and clinical pharmacology (16th ed.). McGraw Hill. The trans spells ipratropium as Ipatropium in its outline and in the aerosol section, guaifenesin as Guaifenessin once, and dextromethorphan as Dextromethrophan in the outline. The correct spellings are used throughout this reviewer. The Case 2 answer choices in the trans are lettered E to H rather than A to D, and choice H carries a stray closing bracket. The options themselves are kept as written."}
  ]},
  {id:"s2", title:"II. Rhinitis, or the colds", blocks:[
    {t:"prose", text:"**Rhinitis** means **inflammation of the membranes lining the nose**. In everyday speech it is what patients call *colds*, and it is the starting point of nearly every presentation in this module."},
    {t:"key", label:"What rhinitis looks like", items:[
      "**Nasal congestion**, a blocked feeling from swelling of the nasal mucosa.",
      "**Rhinorrhea**, a running nose.",
      "**Sneezing**.",
      "**Itching of the nose**.",
      "**Postnasal drainage**, mucus running down the back of the throat."
    ]},
    {t:"key", label:"What causes it", items:[
      "**Infectious** causes, which is the usual one in a child with colds.",
      "**Allergic** causes.",
      "**Non-allergic** causes.",
      "**Hormonal** causes.",
      "**Environmental** causes.",
      "**Other factors** not in those groups."
    ]},
    {t:"key", label:"Why the lecturer insists it matters", items:[
      "All too often the important causes of rhinitis go unrecognised by both physicians and patients, which leads to **suboptimal control of the disease**.",
      "It is **sometimes viewed as a trivial disease**, but it is a significant cause of morbidity, of medical treatment costs and of lost school days.",
      "**The treatments can themselves cause performance impairment**. The example given is the **first generation antihistamines**, which are more sedating and may affect a child's performance in school.",
      "Appropriate management may be an important component in the effective management of coexisting or complicating respiratory conditions, such as **asthma, sinusitis or chronic otitis media**."
    ]}
  ]},
  {id:"s3", title:"III. Cough as a defense mechanism", blocks:[
    {t:"prose", text:"**Cough** is a forceful expulsion of air from the lungs under both voluntary and involuntary control, the involuntary part being the **cough reflex arc**. The trans is emphatic that cough is not in itself a bad thing."},
    {t:"key", label:"Why cough exists", items:[
      "It is an important defense mechanism to clear excessive secretions and foreign material from the airway.",
      "Cough in itself is not bad because it is a defense mechanism which **may help the patient feel better**.",
      "It is also an **important factor in the spread of infection**, which is the other side of the same coin.",
      "It is one of the most common symptoms for which patients seek medical attention."
    ]},
    {t:"key", label:"What makes a cough effective", items:[
      "An effective cough depends on the ability to achieve high gas flows and intrathoracic pressures, which enhances the removal of mucus adhering to the airway wall.",
      "**Cough ineffectiveness** may occur when the **respiratory muscles are weakened**.",
      "It may also occur when the **surface adhesive properties of mucus are altered**, usually because of infection or other respiratory conditions such as cystic fibrosis."
    ]},
    {t:"table", title:"Acute versus chronic cough", head:["","Acute cough","Chronic cough"], rows:[
      ["Duration","Lasting under `3` weeks","Lasting `3` to `8` weeks or longer"],
      ["Usual cause","Most frequently the common colds","Can be due to single or multifactorial conditions"],
      ["Named organisms","Rhinovirus, coronavirus, RSV and parainfluenza, plus other unidentified viruses in `20` to `30%`","Not an organism list; the causes are conditions"],
      ["Treatment","Symptomatic and supportive, because there are no antivirals directed specifically to these particular viruses","Directed at the underlying condition"]
    ]},
    {t:"key", label:"The most common causes of chronic cough in nonsmokers", items:[
      "**Postnasal drip syndrome**, also recently called the **upper airway cough syndrome**.",
      "**Asthma**.",
      "**Gastroesophageal reflux disease**.",
      "These hold whether or not the cough is described as dry or productive.",
      "**They are not mutually exclusive**, and acute and chronic cough may overlap."
    ]}
  ]},
  {id:"s4", title:"IV. Diagnostic techniques for chronic cough", blocks:[
    {t:"prose", text:"These tests are used to investigate the specific etiology of chronic cough. They are not ordered for an ordinary acute cough."},
    {t:"table", title:"The diagnostic workup, test by test", head:["Test","What it is looking for"], rows:[
      ["CBC","A complete blood count as a general screen"],
      ["Chest and paranasal radiographic studies","Sinusitis and cystic fibrosis"],
      ["Mantoux test, that is the purified protein derivative test","Tuberculosis. The other alternative given is the interferon gamma release assay"],
      ["Sputum examination","Organisms and cells in the expectorated mucus"],
      ["Pulmonary function tests","Restrictive lung disease, meaning fibrosis, and obstructive disease, meaning asthma and COPD"],
      ["Bronchoprovocation tests","Investigation of asthma; the criterion is a change in FEV1 by `15%`"],
      ["Bronchodilator challenge","A pulmonary function test with reversibility studies; the criterion is a change in FEV1 of `20%`"],
      ["Allergen skin test","Asthma, using spirometry together with pulmonary function and bronchoprovocation tests"],
      ["Bronchoscopy","Direct visualization of the airway"],
      ["Immunocompetence studies","An underlying immune defect"],
      ["Barium swallow","Reflux in adults, or congenital anomalies in babies"]
    ]},
    {t:"note", tone:"orange", title:"Two numbers that are easy to swap", text:"Bronchoprovocation looks for a fall in FEV1 of `15%`, while a bronchodilator challenge looks for a rise in FEV1 of `20%`."}
  ]},
  {id:"s5", title:"V. Treatment: definitive versus symptomatic", blocks:[
    {t:"table", title:"The two arms of treatment", head:["","Definitive treatment","Symptomatic treatment"], rows:[
      ["Aim","Directed against the cause","Makes patients feel better, more comfortable and functional"],
      ["How often it is used","Most of the time the treatment for cough and cold is not definitive","More common"],
      ["Why","It is usually caused by a viral infection and can resolve on its own","Because no definitive therapy exists for those viruses"],
      ["What it consists of","Treating the identified underlying cause","Cough and cold preparations, physical therapy, bronchial drainage and inhalational therapy"]
    ]},
    {t:"key", label:"The symptomatic measures named", items:[
      "**Cough and cold preparations**, the drugs that make up most of this module.",
      "**Physical therapy**, specifically **chest physiotherapy and chest clapping**.",
      "**Bronchial drainage**.",
      "**Inhalational therapy**."
    ]}
  ]},
  {id:"s6", title:"VI. The common cold and its preparations", blocks:[
    {t:"prose", text:"The **common cold** is the **most common cause of acute cough**. Its treatment is **symptomatic and supportive**, for the same reason as above: there is no antiviral aimed at these particular viruses."},
    {t:"key", label:"The viruses of the common cold", items:[
      "**Rhinovirus**.",
      "**Coronavirus**.",
      "**RSV and parainfluenza**.",
      "**Other unidentified viruses**, which account for `20` to `30%`."
    ]},
    {t:"key", label:"What cough and cold preparations are", items:[
      "**Supportive and symptomatic treatment**, not curative.",
      "**Non-prescription or over the counter**, which is what makes them easy to misuse.",
      "They may worsen existing medical conditions or interact with prescription drugs.",
      "**Many contain sympathomimetics**, which calls for caution in type 1 diabetes mellitus, hypertension, angina and hyperthyroidism.",
      "Misuse or abuse may lead to medical complications, the examples given being **phenylpropanolamine and dextromethorphan**."
    ]},
    {t:"note", tone:"red", title:"The FDA restriction {MK}", text:"These drugs should not be used in infants and children under `2` years of age, because of serious and potentially life-threatening adverse events associated with accidental overdose: arrhythmias, hallucinations and encephalopathy."},
    {t:"key", label:"Use of cough preparations in acute respiratory conditions", items:[
      "The practice is **controversial**.",
      "There is no consistent evidence that it offers significant clinical benefit.",
      "**Antitussives** are indicated for cough not responding to treatment and affecting the patient, or **where treatment may most likely be ineffective**."
    ]}
  ]},
  {id:"s7", title:"VII. Case 1: Andres, 11 years old", blocks:[
    {t:"case", label:"Case 1", prompt:"Andres, `11` years old, consults for cough and colds. Five days prior he had a runny nose and fever with a Tmax of `38.3` degrees Celsius, which lysed the following day. Three days prior he had cough, initially dry but steadily becoming productive. Nasal discharge was also noticed to become yellowish to greenish. On physical examination he is active, non-tachypneic and afebrile, with no tonsillo-pharyngeal congestion, yellowish discharge in the posterior pharyngeal wall, a nasal voice, clear breath sounds and no retractions. What would be your diagnosis? A. Acute bacterial sinusitis. B. Pneumonia, low risk. C. Acute nasopharyngitis, viral. D. Influenza or influenza-like illness."},
    {t:"key", label:"Answer: acute nasopharyngitis, viral", items:[
      "The diagnosis stands **even if the nasal discharge is green**.",
      "Nasal discharge only determines if there is something infectious, which could be viral in this case, since it contains products of degradation from inflammatory cells.",
      "Sinusitis is a complication of common colds or viral rhinitis. Its symptoms **persist usually `10` days or more**, **headache and fever may be seen**, and it is usually an acute and severe onset of colds.",
      "Pneumonia is not the diagnosis, since the patient has **clear breath sounds**."
    ]},
    {t:"case", label:"Query", prompt:"The mother of Andres tells you that her son is unable to expectorate his phlegm, hence the all-day coughing. She asks you, \"Doc, ano bang magandang gamot para malabas nya ang plema?\" What would you prescribe for the cough of Andres? The options given are ambroxol, N-acetylcysteine, carbocisteine and steam inhalation."},
    {t:"note", tone:"teal", title:"The lecturer's answer", text:"The answer is a clinical call. The trans does not name one drug as correct, which is the point of the question."},
    {t:"table", title:"The mother's question in English", head:["Filipino as written","What it means"], rows:[
      ["Doc, ano bang magandang gamot para malabas nya ang plema?","Doctor, what is a good medicine to get his phlegm out?"],
      ["Plema","Phlegm, the sputum the patient cannot bring up"],
      ["Tuob","Steam inhalation over boiling water, the local home remedy"]
    ]}
  ]},
  {id:"s8", title:"VIII. Mucoactive agents: the overview", blocks:[
    {t:"prose", text:"Before the individual drugs, the trans defines the substance they act on. **Mucus** is a highly oligomerised mucin polymer composed of water and various macromolecular glycoproteins as part of its gel structure. A drug counts as **mucoactive** when it is designed to specifically alter the viscoelastic properties of mucus in addition to promoting secretion clearance."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Expectorants", sub:"Induce discharge or expulsion of mucus"},
      {t:"Mucolytics", sub:"Decrease the viscosity of mucus"},
      {t:"Mucokinetics", sub:"Increase mucociliary clearance by acting on the cilia"},
      {t:"Mucoregulators", sub:"Regulate mucus secretion or interfere with the DNA and F-actin network"}
    ]},
    {t:"key", label:"How the four groups are defined", items:[
      "The four types are classified **based on their potential mechanisms of action**, not on their chemistry.",
      "**Expectorants** push mucus out but do not change it.",
      "**Mucolytics** change the mucus itself, making it less viscous.",
      "**Mucokinetics** work on the escalator rather than on the cargo, and are called **cough clearance promoters**.",
      "**Mucoregulators** change how much mucus is made, or attack the DNA and F-actin network within it."
    ]}
  ]},
  {id:"s9", title:"IX. Expectorants as a class", blocks:[
    {t:"prose", text:"**Expectorants** are agents that induce discharge or expulsion of mucus from the respiratory tract. They do not thin the mucus; they help the patient move it."},
    {t:"key", label:"What expectorants do and need", items:[
      "They **typically require a cough or sneeze** to loosen and bring up the mucus from the lungs or upper respiratory tract.",
      "They **can improve alveolar aeration**.",
      "They **provide relief from neural irritation** triggered by the mechanical properties of the mucus plug or by the **effects of its inflammatory components**.",
      "They may in turn reduce the mechanical effort of breathing and dyspnea."
    ]},
    {t:"key", label:"The mechanism, which is admittedly unclear", items:[
      "The precise mechanism by which expectorants exert their action is still unclear.",
      "They may act as irritants to gastric vagal receptors.",
      "They may recruit efferent parasympathetic reflexes that induce glandular exocytosis of a less viscous mucus mixture.",
      "The two examples given are **guaifenesin** and **hypertonic saline**."
    ]},
    {t:"ai", title:"See AI explanation: why irritating the stomach loosens chest mucus", items:[
      {p:"The mechanism bullets above are from the trans. The step by step reasoning below is added to make the reflex make sense; it is not in the trans."},
      {h:"The gastropulmonary reflex"},
      {why:[
        {icon:"1", tone:"violet", title:"The drug reaches the stomach", text:"An oral expectorant is swallowed and irritates the gastric mucosa.", why:"Guaifenesin is given by mouth, so the stomach is the first mucosal surface it touches in any concentration."},
        {icon:"2", tone:"teal", title:"Vagal afferents fire", text:"Gastric irritation stimulates vagal sensory endings in the stomach wall.", why:"The vagus nerve supplies both the stomach and the airway, so the two share a reflex arc."},
        {icon:"3", tone:"orange", title:"Parasympathetic efferents return to the airway", text:"The reflex output travels back along parasympathetic fibres to the submucosal glands of the bronchi.", why:"This is the efferent parasympathetic reflex the trans names."},
        {icon:"4", tone:"violet", title:"The glands secrete", text:"Glandular exocytosis adds watery secretion to the airway lumen.", why:"A larger volume of thinner secretion dilutes the existing thick mucus."},
        {icon:"5", tone:"teal", title:"The mucus is easier to move", text:"A less viscous mixture detaches more readily from the airway wall during a cough.", why:"This is why an expectorant still needs the patient to cough: the drug prepares the mucus, the cough moves it."}
      ]}
    ]}
  ]},
  {id:"s10", title:"X. Guaifenesin, or glyceryl guaiacolate", blocks:[
    {t:"prose", text:"**Guaifenesin** is the expectorant that will appear on the exam. The thing to hold on to is that it is the only OTC expectorant recognized as safe and effective by the FDA, and yet it has not been shown to be clinically effective in randomized controlled trials."},
    {t:"key", label:"What guaifenesin does and does not do", items:[
      "It has **no mucolytic action**, but it may reduce bronchial sputum surface tension.",
      "No evidence is available to suggest antiseptic or antitussive effects {OT}.",
      "Its main benefit offered is symptomatic treatment of cough, by **producing small quantities of thick viscous secretions**.",
      "It **can stimulate the cholinergic pathway** and increase mucous secretion from the airway submucosal glands.",
      "It has not been shown to be clinically effective in randomized controlled trials."
    ]},
    {t:"table", title:"Guaifenesin at a glance", head:["Item","Detail"], rows:[
      ["Other name","Glyceryl guaiacolate"],
      ["Immediate release dose","`200` to `400 mg` every `4 hours`"],
      ["Extended release dose","`600` to `1200 mg` every `12 hours`"],
      ["Regulatory standing","The only OTC expectorant recognized as safe and effective by the FDA"],
      ["Combination use","Often used with antihistamines, decongestants and antitussives in combination products"],
      ["Local combination","Combined with salbutamol, a SABA"],
      ["Adverse effects","Mild and infrequent: nausea and vomiting"]
    ]},
    {t:"note", tone:"orange", title:"The contradiction worth remembering", text:"Guaifenesin is the only FDA-recognized OTC expectorant and at the same time the trans says it has not been shown to be clinically effective in randomized controlled trials. Both statements are in the trans and both are examinable."}
  ]},
  {id:"s11", title:"XI. Hypertonic saline, `3%` sodium chloride", blocks:[
    {t:"prose", text:"**Hypertonic saline** is the second expectorant. The whole point of it is that it is **different from normal saline**, which is the solution most often nebulized in the Philippines and which the trans says has no evidence of benefit."},
    {t:"table", title:"Hypertonic versus normal saline", head:["","Hypertonic saline","Normal saline"], rows:[
      ["Concentration","Can be `3%`, `4%` or `7%`","`0.9%` sodium chloride"],
      ["Tonicity","Hypertonic","Isotonic"],
      ["Local name","Hypertonic saline nebulization","Plain normal saline solution, or PNSS"],
      ["Evidence","Improves pulmonary function on long term use in cystic fibrosis, and is effective in bronchiolitis","Commonly used in the Philippines, but there is no evidence of clinical benefit in the use of NSS"]
    ]},
    {t:"key", label:"How a hypertonic aerosol is thought to work", items:[
      "An **aerosol using hypertonic solutions**, that is **saline, urea or ascorbic acid**, has been previously thought to induce ciliary motility, proteolysis and mucus liquefaction.",
      "That was attributed to intra and intermolar binding and osmotic hydration of luminal fluid.",
      "Working **via osmotic forces**, it may increase the volume of airway surface liquid, **restore mucus clearance** and **improve lung function**."
    ]},
    {t:"key", label:"Where hypertonic saline earns its place", items:[
      "Long term use improves pulmonary function in cystic fibrosis.",
      "It is **effective in bronchiolitis**.",
      "It is an extremely useful tool for the induction of sputum for expectoration, for **diagnostic and research purposes**.",
      "**Still questionable**: its use in the common cough and cold."
    ]}
  ]},
  {id:"s12", title:"XII. Mucolytics as a class", blocks:[
    {t:"prose", text:"**Mucolytics** are **drugs that decrease mucus viscosity**. The trans divides them into two kinds by what they depolymerize."},
    {t:"table", title:"The two kinds of mucolytic", head:["Kind","What it depolymerizes","Example"], rows:[
      ["Classic","Mucin glycoproteins","N-acetylcysteine and erdosteine"],
      ["Peptide","DNA and F-actin polymer networks, which are characteristic of pus","Dornase alfa, used for long-term treatment of mucus hypersecretion in cystic fibrosis"]
    ]},
    {t:"key", label:"The classic mucolytics named in the outline", items:[
      "**N-acetylcysteine**, abbreviated NAC.",
      "**Erdosteine**."
    ]}
  ]},
  {id:"s13", title:"XIII. N-acetylcysteine", blocks:[
    {t:"prose", text:"**N-acetylcysteine** is the mucolytic with the clearest mechanism in the module, and the one with a second life as the **antidote for paracetamol overdose**."},
    {t:"key", label:"Mechanism, in two parts", items:[
      "It reduces the viscosity of mucus and other secretions by breaking the disulphide bonds that pack the mucin molecule, and **this thins the viscous mucus**.",
      "In vivo it also stimulates the synthesis of glutathione and **thus acts indirectly as an antioxidant**, protecting against free radical damage.",
      "That antioxidant action gives it the ability to prevent the hepatotoxic effects of paracetamol overdose, for which it is **used as an antidote**."
    ]},
    {t:"table", title:"N-acetylcysteine at a glance", head:["Item","Detail"], rows:[
      ["Common clinical use","Treatment of COPD and cystic fibrosis"],
      ["Routes","Administered orally or by aerosol"],
      ["Oral forms","Syrup, granules and an effervescent tablet"],
      ["Second indication","Paracetamol overdose"],
      ["Adverse effects after inhalation","Bronchospasm, coughing and rhinorrhea, especially in asthma"]
    ]},
    {t:"key", label:"How good is the evidence", items:[
      "There are a number of open and controlled studies that suggest a considerable benefit.",
      "There are other controlled studies that do not demonstrate a significant effect.",
      "**A formal meta-analysis does not exist**.",
      "Many specialists consider the beneficial effect of acetylcysteine marginal."
    ]},
    {t:"ai", title:"See AI explanation: one molecule, two jobs", items:[
      {p:"The two actions above are from the trans. The chemistry linking them is added here to show why the same drug thins mucus and rescues the liver."},
      {h:"Why a free sulfhydryl group does both"},
      {why:[
        {icon:"1", tone:"violet", title:"NAC carries a free thiol", text:"The acetylcysteine molecule has a free sulfhydryl, that is an SH group.", why:"A free thiol is chemically reactive towards disulphide bridges and towards reactive metabolites."},
        {icon:"2", tone:"teal", title:"In mucus it attacks disulphide bonds", text:"The thiol exchanges with the S to S bridges that cross-link mucin glycoproteins.", why:"Those bridges are what hold the mucin gel together, so breaking them collapses the viscosity."},
        {icon:"3", tone:"orange", title:"In the liver it feeds glutathione", text:"The same thiol serves as a cysteine source for glutathione synthesis.", why:"Cysteine is the rate-limiting amino acid for making glutathione."},
        {icon:"4", tone:"red", title:"Glutathione neutralizes the toxic metabolite", text:"Replenished glutathione conjugates the reactive metabolite of paracetamol before it binds hepatocyte proteins.", why:"Paracetamol toxicity is caused by that metabolite overwhelming the liver's glutathione stores."}
      ]}
    ]}
  ]},
  {id:"s14", title:"XIV. Erdosteine", blocks:[
    {t:"prose", text:"**Erdosteine** is the other classic mucolytic. The trans gives it three actions and one negative trial."},
    {t:"key", label:"What erdosteine does", items:[
      "**Increases mucociliary clearance**.",
      "**Acts as an antioxidant**.",
      "**Prevents bacterial adhesion**."
    ]},
    {t:"key", label:"The Indonesian trial of `2011`", items:[
      "It was a **small randomized controlled trial of `140` children**.",
      "There was no significant difference in clinical improvement of acute cough versus placebo.",
      "The conclusion was that erdosteine was not more effective than the placebo for the treatment of acute cough in children with common cold.",
      "**Future clinical trials are needed**."
    ]}
  ]},
  {id:"s15", title:"XV. Mucokinetics and ambroxol", blocks:[
    {t:"prose", text:"**Mucokinetics** are the **cough clearance promoters**. The majority of these drugs increase mucociliary clearance by acting on the cilia rather than on the mucus."},
    {t:"key", label:"The mucokinetics named", items:[
      "**Ambroxol**.",
      "**Bronchodilators**, for example the **beta-2 agonists** such as **salbutamol combined with guaifenesin**, which have little effect on mucociliary clearance."
    ]},
    {t:"key", label:"Where ambroxol comes from", items:[
      "Ambroxol is the active metabolite of bromhexine, its **parent drug**, which is **chemically related to vasicine**.",
      "**Vasicine** is an **alkaloid**, the chief component of a medicinal plant, Adhatoda vasica, used for airway diseases, traced back to ancient India.",
      "**Bromhexine** was used in the `1970s` in Europe for mild respiratory illnesses.",
      "Ambroxol was found to be superior to this parent compound in pharmacokinetics and efficacy."
    ]},
    {t:"key", label:"What ambroxol does", items:[
      "It is a mucoactive drug with several properties, namely **secretolytic and secretomotoric actions**.",
      "It is **thought to stimulate surfactant and mucus secretion**, yet promote normalization of mucus viscosity in viscid secretions.",
      "Results of clinical studies of ambroxol are conflicting: some found clinical benefit, others did not.",
      "A recent systematic review provides evidence of a generalized benefit using ambroxol **for a range of parameters**.",
      "Those parameters are its **secretolytic activity** promoting mucus clearance, its anti-inflammatory and antioxidant activity, and its **local anaesthetic effect**."
    ]},
    {t:"note", tone:"teal", title:"A naming point", text:"Bromhexine is the parent, ambroxol is the active metabolite, and vasicine from Adhatoda vasica is the plant alkaloid the family is chemically related to."}
  ]},
  {id:"s16", title:"XVI. Mucoregulators", blocks:[
    {t:"prose", text:"A **mucoregulator** is a drug that regulates mucus secretion or interferes with the DNA and F-actin network agents. The trans says plainly that the **mechanism of action is wide ranging**, and then lists four very different drug groups."},
    {t:"table", title:"The four mucoregulators", head:["Group","What it does"], rows:[
      ["Anticholinergics","Block parasympathetic activity, reducing mucus secretion"],
      ["Glucocorticoids","Anti-inflammatory, and improve mucociliary clearance"],
      ["Macrolide antibiotics","Used to successfully treat a range of chronic inflammatory disorders because of their muco-active properties; the mechanism of action needs further investigation"],
      ["Carbocysteine","Resets the balance between important glycoproteins in the bronchial mucus"]
    ]},
    {t:"key", label:"Carbocysteine in detail", items:[
      "Its chemical name is **S-carboxymethylcysteine**, abbreviated SCMC.",
      "It is the most frequently prescribed muco-active agent for long-term COPD use in the UK.",
      "It resets the balance between important glycoproteins in the bronchial mucus by **increasing the synthesis of sialomucins** and **decreasing fucomucins**, which are found in the mucus of COPD patients.",
      "This works possibly by intracellular stimulation of sialyl transferase activity, **restoring the viscoelastic properties of mucus**.",
      "It is not thought to act directly upon the mucus structure, in contrast to true mucolytic agents such as NAC.",
      "**Animal studies** show it increases chloride transport across the airway epithelium, which **may contribute towards its mucoregulatory action**.",
      "**Some anti-inflammatory and antioxidant properties** have **also been investigated**."
    ]}
  ]},
  {id:"s17", title:"XVII. Aerosols", blocks:[
    {t:"prose", text:"**Aerosols** are fine solid particles or liquid mists administered in medicine as inhalants. The key sentence is about the bland ones: bland aerosols act not by liquefying mucus by topical hydration but by stimulating sputum production and productive coughing."},
    {t:"table", title:"The four aerosols in the outline", head:["Aerosol","What the trans says"], rows:[
      ["Saline","Commonly used as a nebulizing solution. There is not much clinical benefit as compared to hypertonic saline used in cystic fibrosis"],
      ["Water","Locally called Tuob; steam inhalation via vaporizer or boiling water"],
      ["Ipratropium bromide","A muscarinic receptor antagonist taken by inhalation, which thins and dries up secretions"],
      ["Salbutamol","Listed in the outline as an aerosol; its pharmacology is given under the beta-2 agonists"]
    ]},
    {t:"key", label:"Why steam inhalation is discouraged", items:[
      "It is **considered obsolete in inhalational drug delivery**.",
      "There is a lack of a demonstrated beneficial effect on the pulmonary system, **even of vaporized aromatic substances**.",
      "**Boiling liquid is a serious burn hazard**.",
      "Its use, if at all, is limited to humidification of air, and penetration is limited to the nasopharyngeal region due to the large particle size it produces."
    ]},
    {t:"key", label:"Ipratropium bromide as an aerosol", items:[
      "It is a muscarinic receptor antagonist, that is an **anticholinergic**, **taken by inhalation** as a **bronchodilator**.",
      "It acts by thinning and drying up secretions, thus keeping airways patent.",
      "It is only available locally as inhalational nebules in combination with a SABA.",
      "Its **side effect is drying of secretions**, which is the same action read as a harm."
    ]},
    {t:"note", tone:"orange", title:"The same property, twice", text:"Drying of secretions is listed both as how ipratropium helps and as its side effect. In a patient with thick, hard to expectorate mucus, drying further is the last thing wanted."}
  ]},
  {id:"s18", title:"XVIII. Case 2: Jessica, 5 years old", blocks:[
    {t:"case", label:"Case 2", prompt:"Jessica, `5` years old, has been brought to your clinic for a dry hacking cough since the last `3` to `4` days. It all began with a cold, slight fever and sore throat `7` to `10` days back. This was followed by a watery nasal discharge which later became thicker and colored. On physical examination the child was afebrile and non-tachypneic, with RR `20`, pulse `80` per minute and regular, and a normal general examination. Examination of the chest showed scattered bilateral rhonchi. Jessica's mother expects she will be prescribed with antibiotics. What would be your diagnosis? The options are bacterial pneumonia, croup, acute bronchitis and asthma exacerbation."},
    {t:"key", label:"Answer: acute bronchitis", items:[
      "**Asthma is unlikely** because there is **no history of recurrence**.",
      "**Croup** is wrong because Jessica is a little too old. Croup is the common term for laryngotracheobronchitis, is **caused by a virus**, produces **upper airway obstruction**, and has a **typical stridor sound**.",
      "The trans does not restate why pneumonia is excluded here, but the normal respiratory rate and the absence of focal findings point away from it."
    ]},
    {t:"key", label:"Pathogenesis of acute bronchitis", items:[
      "**Damage to the epithelial cellular lining**.",
      "**Sloughing of superficial epithelial cells**.",
      "This results in transient airway obstruction and bronchial hyperresponsiveness.",
      "It usually resolves in `1` to `2` weeks but can last as long as `8` weeks."
    ]},
    {t:"case", label:"Query", prompt:"What would you give for Jessica's cough? A. Procaterol, a short-acting beta-2 agonist and bronchodilator, approved for use in acute bronchitis. B. Amoxicillin, an antibiotic. C. Ambroxol. D. Dextromethorphan."},
    {t:"note", tone:"teal", title:"Reading the options", text:"The trans annotates procaterol in the option itself as approved for use in acute bronchitis, and the beta-2 agonist section that follows says procaterol is a drug of interest as it is effective. The recommendations in the next section, however, say beta agonists should not be used routinely unless wheeze is present."}
  ]},
  {id:"s19", title:"XIX. AAFP recommendations for acute bronchitis", blocks:[
    {t:"figure", slot:"m29-f1", title:"Figure No. 1 AAFP Recommendations for the Treatment of Acute Bronchitis", cap:"The AAFP SORT table of key recommendations for practice, with each recommendation's evidence rating and references."},
    {t:"table", title:"The AAFP table typed out", fromFig:true, head:["Clinical recommendation","Evidence rating"], rows:[
      ["Antibiotics should not be used routinely for the treatment of acute bronchitis","B"],
      ["Antitussives, that is dextromethorphan, codeine or hydrocodone, in patients six years and older","C"],
      ["Beta-agonist inhalers in patients with wheezing","B"],
      ["High-dose episodic inhaled corticosteroids","B"],
      ["Echinacea","B"],
      ["Pelargonium","B"],
      ["Dark honey in children","B"],
      ["Expectorants, which should not be used","B"],
      ["Beta-agonist inhalers in patients without wheezing, which should not be used","B"],
      ["Antitussives in children younger than six years, which should not be used","C"]
    ]},
    {t:"table", title:"The SORT evidence ratings", head:["Grade","What it means"], rows:[
      ["A","Consistent, evidence-based and recommended; good quality patient-oriented evidence"],
      ["B","Inconsistent; limited quality patient-oriented evidence"],
      ["C","Clinical consensus, disease-oriented evidence, usual practice, expert opinion or case series"]
    ]},
    {t:"key", label:"The lecturer's commentary on the grading", items:[
      "The way we make or put together a clinical practice guideline in medicine is of course always with evidence.",
      "When a particular society outlines recommendations, there is always grading for the evidence.",
      "If you can notice, most of the gradings are B and C.",
      "This only shows that for the common cold or acute bronchitis there is not much evidence about its treatment."
    ]},
    {t:"key", label:"The AAFP recommendations stated as text", items:[
      "Antibiotics should not be routinely used for the treatment of bronchitis, since **this is usually viral in cause**.",
      "The following may be considered for bronchitis related symptoms: **antitussives**, which are occasionally helpful and can be offered for short-term symptomatic relief of cough; **beta agonist inhalers for patients with wheezing**; **high dose episodic inhaled steroids** for asthma; and **medicinal or herbal preparations of dark honey**.",
      "The following **should not be used** to manage bronchitis-related symptoms: **expectorants**; a beta agonist in patients without wheezing; antitussives in children younger than `6` years old.",
      "There is no consistent favorable effect of mucolytic agents on cough, so they are not recommended."
    ]}
  ]},
  {id:"s20", title:"XX. ACCP recommendations for acute bronchitis", blocks:[
    {t:"key", label:"The ACCP list", items:[
      "**Routine treatment with antibiotics is not justified.**",
      "Beta-2 agonists should not be routinely used to alleviate cough unless wheeze is present.",
      "Antitussive agents are occasionally helpful and can be offered for short-term symptomatic relief of cough.",
      "Because there is no consistent favorable effect of mucokinetic agents on cough, they are not recommended."
    ]},
    {t:"table", title:"AAFP and ACCP side by side", head:["Point","AAFP","ACCP"], rows:[
      ["Antibiotics","Should not be routinely used, since bronchitis is usually viral","Routine treatment with antibiotics is not justified"],
      ["Beta-2 agonists","For patients with wheezing; not for patients without wheezing","Not to be used routinely unless wheeze is present"],
      ["Antitussives","Occasionally helpful for short-term relief; not in children under `6`","Occasionally helpful and can be offered for short-term symptomatic relief"],
      ["Mucoactive agents","No consistent favorable effect of mucolytic agents, so not recommended","No consistent favorable effect of mucokinetic agents, so not recommended"],
      ["Other named options","Inhaled steroids, echinacea, pelargonium and dark honey","Not listed"]
    ]},
    {t:"note", tone:"violet", title:"A wording difference worth noting", text:"The AAFP sentence in the trans says mucolytic agents and the ACCP sentence says mucokinetic agents. Both are kept as written, since the exam may quote either society."}
  ]},
  {id:"s21", title:"XXI. Beta-2 agonists in cough and colds", blocks:[
    {t:"prose", text:"The beta-2 agonists reappear here from the asthma module because procaterol is approved for use in acute bronchitis and because salbutamol is sold locally in combination with guaifenesin."},
    {t:"key", label:"The class in one breath", items:[
      "They are adrenergic agonists selective for the beta-2 receptor subtype, that is **sympathomimetics**.",
      "They cause **direct relaxation of airway smooth muscle**, leading to **bronchodilation**.",
      "**Short-acting**: **salbutamol, terbutaline and levalbuterol**, which are the **first-line asthma reliever**.",
      "**Long acting**: **salmeterol and formoterol**, which are an add-on asthma controller to an inhaled corticosteroid."
    ]},
    {t:"table", title:"Table No. 1 Summary of Beta 2 Adrenergic Agonists", head:["Onset of action","Short-acting","Long-acting"], rows:[
      ["Rapid","Fenoterol, pirbuterol, procaterol, salbutamol, terbutaline","Formoterol"],
      ["Slow","None listed","Salmeterol"]
    ]},
    {t:"table", title:"Procaterol and salbutamol compared", head:["","Procaterol","Salbutamol"], rows:[
      ["Standing in this module","Approved for use in acute bronchitis","Often seen in combination with guaifenesin as an expectorant"],
      ["Why it is highlighted","A drug of interest as it is effective","The familiar local reliever"],
      ["Dosing","Given twice a day","More short-acting compared with procaterol"],
      ["Onset and duration","Onset of action is fast but the duration is longer than usual, `8` to `12 hours`","Rapid onset, short duration"]
    ]}
  ]},
  {id:"s22", title:"XXII. Antitussives and the cough reflex arc", blocks:[
    {t:"prose", text:"**Antitussives suppress or inhibit coughing**. They are **typically used to treat dry, nonproductive cough**, and they are either **centrally or peripherally acting**. Suppressing a productive cough would work against the clearance the first half of this module is trying to achieve."},
    {t:"figure", slot:"m29-f2", title:"Figure No. 2 Cough Reflex Arc", cap:"The reflex arc from receptor through afferent, CNS center and efferents to the effector organs, with the cough receptor locations listed on the left."},
    {t:"table", title:"The cough reflex arc typed out", fromFig:true, head:["Stage","Detail"], rows:[
      ["Receptor","Cough receptor locations: the larynx and suprapharyngeal area, the tracheobronchial tree, the auditory canal and tympanic membrane, the pleura, pericardium and diaphragm, and the esophagus and stomach"],
      ["Afferent","The vagus"],
      ["CNS center","The cough center in the medulla, the nucleus tractus solitarius, with modulation at the CNS cortex"],
      ["Efferents","Vagus, phrenic and spinal motor"],
      ["Effector organ","Larynx, trachea and bronchi from the vagus; diaphragm from the phrenic; expiratory muscles from the spinal motor nerves"]
    ]},
    {t:"key", label:"The arc in the trans's own words", items:[
      "It starts with irritation of cough receptors in the nose, sinuses, upper and lower respiratory tracts, usually by triggers which may be mechanical, chemical or thermal.",
      "Those receptors transmit signals along the afferent pathways via the vagus nerve, cranial nerve ten, to the cough center in the medulla.",
      "The center generates efferent signals to the effector organs for initiation of cough: via the vagus nerve to the larynx, trachea and bronchi, **via the phrenic nerve to your diaphragm**, and via the spinal motor nerve to your expiratory muscles."
    ]},
    {t:"table", title:"Efferents as the trans lists them", head:["Pathway","Effector"], rows:[
      ["Vagus","Larynx, trachea, bronchi"],
      ["Pharynx","Diaphragm"],
      ["Spinal motor nerves","Expiratory muscles"]
    ]},
    {t:"note", tone:"orange", title:"Source note", text:"The efferent list in the trans's text reads Pharynx to Diaphragm, while the figure and the paragraph above both say the phrenic nerve supplies the diaphragm. The figure is correct: the diaphragm is supplied by the phrenic nerve. The list is kept as written so the wording is recognizable."}
  ]},
  {id:"s23", title:"XXIII. Centrally acting antitussives", blocks:[
    {t:"prose", text:"The three centrally acting antitussives are **codeine**, **dextromethorphan** and **butamirate citrate**. All three act at or above the cough center in the medulla."},
    {t:"key", label:"Codeine", items:[
      "A naturally occurring opioid found in the poppy plant, **much like morphine**.",
      "Indicated for mild to moderate pain and as an antitussive.",
      "**Acts centrally to increase the cough threshold**.",
      "At antitussive doses it has few side effects and excellent bioavailability.",
      "It is **metabolized partly into morphine**, which accounts for the analgesic effect.",
      "Its addictive liability is low in the doses required for cough suppression.",
      "**Overdose in children**, much like morphine overdose, gives respiratory depression, miosis and coma."
    ]},
    {t:"key", label:"Dextromethorphan hydrobromide", items:[
      "A **nonopioid congener**, the **D-isomer of levorphanol**, without analgesic or addictive properties and with less reports of abuse.",
      "It acts at the cough center of the medulla.",
      "It is half as potent as codeine as an antitussive.",
      "It is **often combined in lozenges with benzocaine**, a **local anesthetic** which blocks pain from throat irritation from coughing.",
      "**Few side effects**: it may potentiate or exaggerate the activity of monoamine oxidase inhibitors, which are antidepressants, and it can cause **hypotension** and, **infrequently, coma**.",
      "In high doses over `2 mg/kg` it has a phencyclidine-like hallucinogenic effect."
    ]},
    {t:"table", title:"Dextromethorphan in local combination products {OT}", head:["Brand as written","Combination"], rows:[
      ["Tuseran","Dextromethorphan plus phenylpropanolamine, that is a decongestant"],
      ["Robitussin","Dextromethorphan plus guaifenesin, that is an expectorant"],
      ["Others","Dextromethorphan is also combined with antihistamines"]
    ]},
    {t:"key", label:"Butamirate citrate", items:[
      "It is neither chemically nor pharmacologically related to opium alkaloids.",
      "It **depresses the cough center**, is **centrally acting**, and its exact mechanism of action is unknown.",
      "Its **onset of action is `30 minutes`**.",
      "It possesses nonspecific effects that facilitate respiratory function, namely **anticholinergic** and **bronchospasmolytic** effects.",
      "It also decreases airway resistance aside from the antitussive effect."
    ]},
    {t:"table", title:"The three central antitussives compared", head:["","Codeine","Dextromethorphan","Butamirate citrate"], rows:[
      ["Chemical class","Naturally occurring opioid from the poppy plant","Nonopioid D-isomer of levorphanol","Neither chemically nor pharmacologically related to opium alkaloids"],
      ["Analgesia","Yes, from the morphine metabolite","None","Not described"],
      ["Abuse potential","Low at antitussive doses","Less reports of abuse","Not described"],
      ["Relative potency","The reference drug","Half as potent as codeine","Not stated"],
      ["Extra actions","None named","Combined with benzocaine in lozenges","Anticholinergic and bronchospasmolytic; decreases airway resistance"],
      ["Toxicity","Respiratory depression, miosis and coma in overdose","Hypotension, rare coma, and a phencyclidine-like hallucinogenic effect above `2 mg/kg`","Not described"]
    ]}
  ]},
  {id:"s24", title:"XXIV. Levodropropizine, the peripheral antitussive", blocks:[
    {t:"prose", text:"**Levodropropizine** is the only peripherally acting antitussive in the module, and it works at the airway nerves rather than in the medulla."},
    {t:"key", label:"What it is and how it works", items:[
      "A **non-opioid with peripheral antitussive** action.",
      "It modulates sensory neuropeptide levels within the respiratory tract.",
      "It has an inhibitory action at the level of the airway nerves.",
      "It **inhibits release from C-fibers in vitro**."
    ]},
    {t:"key", label:"The Zanassi meta-analysis of `2015`", items:[
      "A recent meta-analysis by Zanassi and colleagues, comparing levodropropizine **to central antitussives**, shows better reduction of cough intensity, **of frequency**, and **of nocturnal awakenings**."
    ]},
    {t:"note", tone:"teal", title:"Central versus peripheral, in one line", text:"Codeine, dextromethorphan and butamirate raise the threshold of the cough center in the medulla. Levodropropizine quiets the sensory limb in the airway itself, which is why it is grouped apart."}
  ]},
  {id:"s25", title:"XXV. Case 3: Juan, 6 years old", blocks:[
    {t:"case", label:"Case 3", prompt:"Juan, `6` years old, was brought to the clinic for colds. Four days prior he had clear, runny nasal discharge, no fever or cough, and was unable to sleep due to nasal congestion. On physical examination he has a nasal voice, whitish nasal discharge, and other findings essentially normal. What are the drug options for this case?"},
    {t:"note", tone:"violet", title:"How this case is used", text:"The trans poses the question and then moves straight into the nasal decongestants, so the sections that follow are the answer to it. The findings that matter are the clear discharge with no fever and no cough, and congestion bad enough to keep the child awake."}
  ]},
  {id:"s26", title:"XXVI. Nasal decongestants as a class", blocks:[
    {t:"prose", text:"**Nasal decongestants** are drugs designed to treat inflammation of the nasal passages, whether from the **common cold or allergy-related**. The primary class are vasoconstrictor agents, that is **alpha adrenergic agonists**."},
    {t:"key", label:"How they work and what they do not do", items:[
      "They reduce discomfort by decreasing the volume of the nasal mucosa, acting at **alpha-1 receptors**.",
      "They **only offer symptomatic treatment**.",
      "They can be either topical, as nasal sprays or drops, **or oral**."
    ]},
    {t:"table", title:"Topical versus oral decongestants", head:["","Topical","Oral or systemic"], rows:[
      ["Rebound","More likely to cause rebound hyperemia","Less likely to cause rebound congestion"],
      ["The danger of repeated use","Repeated use in high concentrations can cause ischemic changes in the mucous membranes, from vasoconstriction of nutrient arteries at alpha-2 receptors","Not described"],
      ["Systemic effect","Lower","More risk of systemic adverse effect"],
      ["Duration","Short","Prolonged duration of action"]
    ]},
    {t:"key", label:"Cautioned in", items:[
      "**Hypertension**.",
      "**Ischemic heart disease**.",
      "**Enlarged prostate**.",
      "**Patients taking MAO inhibitors**."
    ]},
    {t:"ai", title:"See AI explanation: why the rebound happens", items:[
      {p:"The rebound and the alpha-2 ischemia above are from the trans. The sequence below is added to connect them."},
      {h:"From relief to dependence"},
      {why:[
        {icon:"1", tone:"teal", title:"The spray constricts", text:"An alpha-1 agonist on the nasal mucosa narrows the capacitance vessels and shrinks the swollen tissue.", why:"The blocked feeling of a cold comes mostly from engorged venous sinusoids, not from mucus."},
        {icon:"2", tone:"orange", title:"Repeated dosing narrows the nutrient supply", text:"Sustained vasoconstriction, acting also at alpha-2 receptors on the nutrient arteries, reduces blood flow to the mucosa itself.", why:"The trans names ischemic changes in the mucous membranes from vasoconstriction of nutrient arteries."},
        {icon:"3", tone:"red", title:"The tissue swells when the drug wears off", text:"As the drug level falls, reactive hyperemia leaves the nose more blocked than before.", why:"This is the rebound hyperemia that makes the patient reach for the spray again."},
        {icon:"4", tone:"violet", title:"Hence the three day rule", text:"Topical sympathomimetics are not to be used for longer than three days.", why:"Stopping before the cycle sets in is the only way to avoid it."}
      ]}
    ]}
  ]},
  {id:"s27", title:"XXVII. Topical nasal decongestants", blocks:[
    {t:"key", label:"Oxymetazoline and phenylephrine as topical agents", items:[
      "They are **topical sympathomimetics**.",
      "They are used for the temporary acute management of rhinorrhea associated with common colds and allergies.",
      "They are not to be used for longer than `3` days to prevent rebound nasal congestion, and are used for short periods of time at low doses.",
      "**Side effects are usually rare**, but are more likely to occur in children due to greater possible absorption into their body."
    ]},
    {t:"key", label:"The side effects listed", items:[
      "**Fast, irregular or pounding heartbeat**.",
      "**Headache or dizziness**.",
      "**Increased sweating**.",
      "**Nervousness**.",
      "**Paleness**.",
      "**Trembling**.",
      "**Trouble in sleeping**."
    ]},
    {t:"table", title:"Phenylephrine and oxymetazoline compared", head:["","Phenylephrine","Oxymetazoline"], rows:[
      ["Type","Direct-acting sympathomimetic, a selective alpha-1 receptor agonist","Direct-acting alpha agonist, long-acting"],
      ["Receptor note","Little effect on the beta receptors of the heart, only at much higher concentrations","Affinity to alpha-2A receptors"],
      ["Route","Can be given orally","Topical to the nasal mucosa"],
      ["Place in cold preparations","Has replaced phenylpropanolamine in many cold preparations","Promotes constriction of the nasal mucosa"],
      ["Other use","Used as a mydriatic in ophthalmic formulations","None given"],
      ["Overdose effect","Not described","Hypotension, a clonidine-like effect, if taken in large doses"]
    ]},
    {t:"note", tone:"orange", title:"The counter-intuitive one", text:"Oxymetazoline in large doses causes hypotension, not hypertension, because of its affinity for alpha-2A receptors. That is the same central alpha-2 action that makes clonidine an antihypertensive."}
  ]},
  {id:"s28", title:"XXVIII. Oral and systemic nasal decongestants", blocks:[
    {t:"prose", text:"The three oral decongestants are **phenylephrine, phenylpropanolamine and pseudoephedrine**. They share a profile before they differ."},
    {t:"key", label:"What the three share", items:[
      "**Prolonged duration of action**.",
      "They may cause more systemic side effects: **nervousness, excitability, restlessness and insomnia**.",
      "They stimulate alpha-1 adrenoreceptors and may raise blood pressure through direct vasoconstrictor effects.",
      "They appear in combination products with antihistamines, antitussives, expectorants and analgesics."
    ]},
    {t:"key", label:"Phenylpropanolamine", items:[
      "An **alpha and beta-adrenergic receptor agonist**.",
      "It causes **vasoconstriction**, leading to a reduction in swelling of the nasal mucous membranes, which results in reduction in tissue hyperemia, edema and nasal congestion.",
      "It also stimulates the release of norepinephrine, resulting in the above effects.",
      "It **indirectly stimulates beta-receptors**, giving **tachycardia and a positive inotropic effect**.",
      "It is also used as a drug for weight control, that is an **appetite suppressant**.",
      "It was discouraged by the FDA in `2000` due to an increased risk of hemorrhagic stroke in women, however it is still widely available in many preparations locally."
    ]},
    {t:"key", label:"Pseudoephedrine", items:[
      "A **stereoisomer of ephedrine**, an **agonist at both alpha and beta receptors**, which also enhances the release of norepinephrine from sympathetic neurons, making it a **mixed-acting sympathomimetic**.",
      "It shares much of the pharmacologic properties of phenylpropanolamine but renders more CNS stimulation.",
      "Much like phenylpropanolamine, pseudoephedrine has also been largely replaced by phenylephrine in many cold preparations."
    ]},
    {t:"table", title:"The three oral decongestants side by side", head:["","Phenylephrine","Phenylpropanolamine","Pseudoephedrine"], rows:[
      ["Receptor profile","Selective alpha-1 agonist","Alpha and beta agonist","Agonist at both alpha and beta receptors"],
      ["Direct or indirect","Direct-acting","Direct, and also releases norepinephrine","Mixed-acting: direct plus release of norepinephrine"],
      ["CNS stimulation","Least described","Present","More than phenylpropanolamine"],
      ["Standing today","Has replaced the other two in many cold preparations","Discouraged by the FDA in `2000` for hemorrhagic stroke risk in women, but still widely available locally","Largely replaced by phenylephrine"],
      ["Other use","Mydriatic in ophthalmic formulations","Weight control and appetite suppressant","None given"]
    ]}
  ]},
  {id:"s29", title:"XXIX. Antihistamines in cold preparations", blocks:[
    {t:"prose", text:"The last section explains something that looks like a mistake at first: the **older, sedating antihistamines** are the ones put into cold preparations, not the newer non-sedating ones."},
    {t:"key", label:"Which generation and why", items:[
      "Antihistamines are usually used in combination products with decongestants, that is **cold preparations**.",
      "**Antihistamines are indicated for allergic rhinitis**.",
      "**Usually first generation**: **chlorpheniramine, brompheniramine, clemastine and triprolidine**.",
      "Second-generation, newer, non-sedating drugs are not typically used for colds: **cetirizine, levocetirizine and loratadine**."
    ]},
    {t:"key", label:"Why the first generation works better here", items:[
      "They are more effective in the suppression of URI-induced cough than the non-sedating newer generation H1-receptor antagonists, **because of greater anticholinergic activity**.",
      "This activity opposes the pro-secretory action of muscarinic receptors in the airways.",
      "The therapeutic effect of cholinergic blockade is likely to be restricted to the nasal airways, as against the lower airways.",
      "It is equally plausible that first-generation antihistamines are more effective because they act on H1 histaminergic and/or M1 muscarinic receptors located in the CNS."
    ]},
    {t:"table", title:"First versus second generation in this context", head:["","First generation","Second generation"], rows:[
      ["Examples","Chlorpheniramine, brompheniramine, clemastine, triprolidine","Cetirizine, levocetirizine, loratadine"],
      ["Sedation","Sedating","Non-sedating"],
      ["Anticholinergic activity","Greater","Less"],
      ["Use in cold preparations","Usual","Not typically used for colds"],
      ["Effect on URI-induced cough","More effective","Less effective"],
      ["The downside named earlier","More sedating, so may affect a child's performance in school","Not described"]
    ]},
    {t:"note", tone:"violet", title:"The thread back to section II", text:"Section II warned that treatments can themselves cause performance impairment, naming the first generation antihistamines. This section explains why they are used anyway. Both facts have to be held at once."}
  ]},
  {id:"s30", title:"XXX. Final review", blocks:[
    {t:"checks", items:[
      {k:"Rhinitis",v:"Inflammation of the membranes lining the nose, with congestion, rhinorrhea, sneezing, itching and postnasal drainage"},
      {k:"Acute cough",v:"Under `3` weeks, most often the common cold"},
      {k:"Chronic cough",v:"`3` to `8` weeks or longer; in nonsmokers think postnasal drip syndrome, asthma and GERD"},
      {k:"Bronchoprovocation",v:"A fall in FEV1 of `15%`"},
      {k:"Bronchodilator challenge",v:"A rise in FEV1 of `20%`"},
      {k:"FDA age limit",v:"No cough and cold preparations under `2` years"},
      {k:"Expectorant",v:"Induces expulsion of mucus; needs a cough to work"},
      {k:"Guaifenesin",v:"The only OTC expectorant the FDA recognizes as safe and effective, yet not shown effective in randomized controlled trials"},
      {k:"Hypertonic saline",v:"`3%`, `4%` or `7%`; helps in cystic fibrosis and bronchiolitis, unlike `0.9%` normal saline"},
      {k:"Mucolytic",v:"Decreases mucus viscosity; classic agents depolymerize mucin, peptide agents depolymerize DNA and F-actin"},
      {k:"N-acetylcysteine",v:"Breaks disulphide bonds, raises glutathione, and is the paracetamol antidote"},
      {k:"Erdosteine",v:"Increases mucociliary clearance, antioxidant, prevents bacterial adhesion; no better than placebo in `140` children"},
      {k:"Mucokinetic",v:"Acts on the cilia; ambroxol is the example"},
      {k:"Ambroxol",v:"Active metabolite of bromhexine, related to vasicine from Adhatoda vasica"},
      {k:"Mucoregulator",v:"Anticholinergics, glucocorticoids, macrolides and carbocysteine"},
      {k:"Carbocysteine",v:"Raises sialomucins and lowers fucomucins; does not act directly on mucus structure"},
      {k:"Bland aerosols",v:"Work by stimulating sputum production and productive coughing, not by hydrating mucus"},
      {k:"Steam inhalation",v:"Tuob; obsolete, unproven and a burn hazard"},
      {k:"Ipratropium",v:"Dries secretions, which is both its action and its side effect"},
      {k:"AAFP and ACCP",v:"No routine antibiotics; beta agonists only with wheeze; antitussives occasionally; no mucoactive agents"},
      {k:"Procaterol",v:"Approved for acute bronchitis, given twice a day, duration `8` to `12 hours`"},
      {k:"Cough reflex arc",v:"Receptors to vagal afferents to the medulla to vagus, phrenic and spinal motor efferents"},
      {k:"Codeine",v:"Opioid, raises the cough threshold; overdose gives respiratory depression, miosis and coma"},
      {k:"Dextromethorphan",v:"Half as potent as codeine; over `2 mg/kg` gives a phencyclidine-like hallucinogenic effect"},
      {k:"Butamirate",v:"Unrelated to opium alkaloids; onset `30 minutes`; anticholinergic and bronchospasmolytic"},
      {k:"Levodropropizine",v:"The peripheral antitussive; inhibits C-fiber release; better than central agents in the `2015` meta-analysis"},
      {k:"Topical decongestants",v:"Not longer than `3` days, or rebound congestion follows"},
      {k:"Oxymetazoline",v:"Alpha-2A affinity, so large doses give hypotension, a clonidine-like effect"},
      {k:"Phenylpropanolamine",v:"Discouraged by the FDA in `2000` for hemorrhagic stroke in women, still available locally"},
      {k:"Antihistamines in colds",v:"First generation, for the greater anticholinergic activity"}
    ]}
  ]}
  ],
  summary: [
    "Rhinitis is inflammation of the membranes lining the nose, with congestion, rhinorrhea, sneezing, itching and postnasal drainage.",
    "Rhinitis may be infectious, allergic, non-allergic, hormonal, environmental or other.",
    "Rhinitis is a significant cause of morbidity, treatment cost and lost school days.",
    "First generation antihistamines are more sedating and may affect a child's performance in school.",
    "Cough is a forceful expulsion of air under both voluntary and involuntary control.",
    "Cough is a defense mechanism that clears excessive secretions and foreign material.",
    "Cough is also an important factor in the spread of infection.",
    "An effective cough needs high gas flows and intrathoracic pressures.",
    "Cough is ineffective when respiratory muscles are weak or mucus adhesion is altered.",
    "Acute cough lasts under three weeks and is usually the common cold.",
    "Chronic cough lasts three to eight weeks or longer.",
    "In nonsmokers chronic cough is usually postnasal drip syndrome, asthma or GERD.",
    "Postnasal drip syndrome is now called the upper airway cough syndrome.",
    "Acute and chronic cough are not mutually exclusive and may overlap.",
    "Chest and paranasal films look for sinusitis and cystic fibrosis.",
    "The Mantoux or PPD test looks for tuberculosis, with IGRA as the alternative.",
    "Pulmonary function tests separate restrictive fibrosis from obstructive asthma and COPD.",
    "Bronchoprovocation is positive at a change in FEV1 of fifteen percent.",
    "Bronchodilator challenge is positive at a change in FEV1 of twenty percent.",
    "Barium swallow looks for reflux in adults and congenital anomalies in babies.",
    "Definitive treatment is directed against the cause and is rarely possible here.",
    "Symptomatic treatment is more common and makes patients comfortable and functional.",
    "Physical therapy means chest physiotherapy and chest clapping.",
    "The common cold is the most common cause of acute cough.",
    "Cold viruses are rhinovirus, coronavirus, RSV and parainfluenza.",
    "Unidentified viruses account for twenty to thirty percent of colds.",
    "Cough and cold preparations are non-prescription and may interact with prescription drugs.",
    "Many cold preparations contain sympathomimetics.",
    "Sympathomimetic caution applies in type one diabetes, hypertension, angina and hyperthyroidism.",
    "The FDA bars cough and cold drugs under two years of age.",
    "Accidental overdose in infants gives arrhythmias, hallucinations and encephalopathy.",
    "There is no consistent evidence that cough preparations give significant clinical benefit.",
    "Green nasal discharge does not mean bacterial infection.",
    "Nasal discharge contains products of degradation from inflammatory cells.",
    "Sinusitis is a complication of colds, with symptoms persisting ten days or more.",
    "Mucus is a highly oligomerised mucin polymer of water and macromolecular glycoproteins.",
    "A mucoactive drug alters the viscoelastic properties of mucus and promotes clearance.",
    "The four mucoactive groups are expectorants, mucolytics, mucokinetics and mucoregulators.",
    "Expectorants induce discharge of mucus and need a cough or sneeze to work.",
    "Expectorants may irritate gastric vagal receptors and recruit parasympathetic reflexes.",
    "Guaifenesin is glyceryl guaiacolate and has no mucolytic action.",
    "Guaifenesin may reduce bronchial sputum surface tension.",
    "Guaifenesin has no antiseptic or antitussive effect.",
    "Guaifenesin stimulates the cholinergic pathway and submucosal gland secretion.",
    "Guaifenesin is dosed two hundred to four hundred milligrams every four hours.",
    "Extended release guaifenesin is six hundred to twelve hundred milligrams every twelve hours.",
    "Guaifenesin is the only OTC expectorant the FDA recognizes as safe and effective.",
    "Guaifenesin has not been shown clinically effective in randomized controlled trials.",
    "Guaifenesin is locally combined with salbutamol.",
    "Guaifenesin adverse effects are mild nausea and vomiting.",
    "Hypertonic saline may be three, four or seven percent.",
    "Normal saline is zero point nine percent and is isotonic.",
    "There is no evidence of clinical benefit from normal saline nebulization.",
    "Hypertonic aerosols were thought to induce ciliary motility, proteolysis and liquefaction.",
    "Hypertonic saline raises airway surface liquid by osmotic force.",
    "Long term hypertonic saline improves pulmonary function in cystic fibrosis.",
    "Hypertonic saline is effective in bronchiolitis.",
    "Hypertonic saline is useful for sputum induction for diagnosis and research.",
    "Mucolytics decrease mucus viscosity.",
    "Classic mucolytics depolymerize mucin glycoproteins.",
    "Peptide mucolytics depolymerize DNA and F-actin networks characteristic of pus.",
    "Dornase alfa is the peptide mucolytic used long term in cystic fibrosis.",
    "N-acetylcysteine breaks the disulphide bonds that pack the mucin molecule.",
    "N-acetylcysteine stimulates glutathione synthesis and acts as an indirect antioxidant.",
    "N-acetylcysteine prevents the hepatotoxic effects of paracetamol overdose.",
    "N-acetylcysteine is used for COPD and cystic fibrosis.",
    "N-acetylcysteine is given orally or by aerosol, as syrup, granules or effervescent tablet.",
    "Inhaled N-acetylcysteine causes bronchospasm, coughing and rhinorrhea, especially in asthma.",
    "No formal meta-analysis of acetylcysteine exists and specialists call its benefit marginal.",
    "Erdosteine increases mucociliary clearance, is an antioxidant and prevents bacterial adhesion.",
    "Erdosteine was no better than placebo in one hundred forty Indonesian children in two thousand eleven.",
    "Mucokinetics increase mucociliary clearance by acting on the cilia.",
    "Mucokinetics are called cough clearance promoters.",
    "Bronchodilators have little effect on mucociliary clearance.",
    "Ambroxol is the active metabolite of bromhexine.",
    "Bromhexine is chemically related to vasicine.",
    "Vasicine is the chief alkaloid of Adhatoda vasica, used in ancient India.",
    "Bromhexine was used in Europe in the nineteen seventies for mild respiratory illness.",
    "Ambroxol has secretolytic and secretomotoric actions.",
    "Ambroxol stimulates surfactant and normalizes viscosity in viscid secretions.",
    "A recent systematic review found generalized benefit from ambroxol.",
    "Ambroxol has anti-inflammatory, antioxidant and local anaesthetic activity.",
    "Mucoregulators regulate secretion or interfere with the DNA and F-actin network.",
    "Anticholinergics block parasympathetic activity and reduce mucus secretion.",
    "Glucocorticoids are anti-inflammatory and improve mucociliary clearance.",
    "Macrolides treat chronic inflammatory disorders through muco-active properties.",
    "Carbocysteine is S-carboxymethylcysteine, the commonest muco-active agent for COPD in the UK.",
    "Carbocysteine increases sialomucins and decreases fucomucins.",
    "Carbocysteine may act by stimulating sialyl transferase intracellularly.",
    "Carbocysteine does not act directly on mucus structure, unlike N-acetylcysteine.",
    "Carbocysteine increases chloride transport across the airway epithelium in animals.",
    "Aerosols are fine solid particles or liquid mists given as inhalants.",
    "Bland aerosols stimulate sputum production and productive coughing.",
    "Nebulized normal saline gives little benefit compared with hypertonic saline in cystic fibrosis.",
    "Steam inhalation is locally called tuob and is considered obsolete.",
    "Steam penetration is limited to the nasopharynx because of large particle size.",
    "Boiling liquid for steam inhalation is a serious burn hazard.",
    "Ipratropium is an inhaled muscarinic antagonist that thins and dries secretions.",
    "Ipratropium is available locally only as nebules combined with a SABA.",
    "Drying of secretions is also the side effect of ipratropium.",
    "Acute bronchitis damages the epithelial lining and sloughs superficial cells.",
    "Acute bronchitis causes transient airway obstruction and bronchial hyperresponsiveness.",
    "Acute bronchitis resolves in one to two weeks but can last eight weeks.",
    "Croup is laryngotracheobronchitis, viral, with upper airway obstruction and stridor.",
    "SORT grade A means consistent, evidence-based, good quality patient-oriented evidence.",
    "SORT grade B means inconsistent or limited quality patient-oriented evidence.",
    "SORT grade C means consensus, disease-oriented evidence, usual practice or expert opinion.",
    "Most gradings for cough and cold treatment are B and C.",
    "Antibiotics should not be routinely used for bronchitis because it is usually viral.",
    "Dark honey preparations may be considered for bronchitis symptoms.",
    "Expectorants should not be used for bronchitis-related symptoms.",
    "Antitussives should not be used in children younger than six years.",
    "The ACCP says beta-2 agonists should not be used routinely unless wheeze is present.",
    "The ACCP does not recommend mucokinetic agents for cough.",
    "Beta-2 agonists relax airway smooth muscle directly and cause bronchodilation.",
    "Short-acting beta-2 agonists are salbutamol, terbutaline and levalbuterol.",
    "Long-acting beta-2 agonists are salmeterol and formoterol.",
    "Rapid onset short-acting agents are fenoterol, pirbuterol, procaterol, salbutamol and terbutaline.",
    "Formoterol is rapid in onset and long-acting, while salmeterol is slow in onset.",
    "Procaterol is approved for acute bronchitis and is given twice a day.",
    "Procaterol has a fast onset but a duration of eight to twelve hours.",
    "Salbutamol is more short-acting than procaterol.",
    "Antitussives suppress coughing and are used for dry, nonproductive cough.",
    "Cough receptors sit in the larynx, tracheobronchial tree, auditory canal, pleura and stomach.",
    "Cough afferents travel in the vagus, cranial nerve ten, to the medulla.",
    "The cough center lies in the medulla at the nucleus tractus solitarius.",
    "Cough efferents run in the vagus, the phrenic and the spinal motor nerves.",
    "Codeine is a natural opioid from the poppy plant indicated for pain and cough.",
    "Codeine acts centrally to increase the cough threshold.",
    "Codeine is metabolized partly into morphine, which accounts for analgesia.",
    "Codeine addictive liability is low at antitussive doses.",
    "Codeine overdose in children gives respiratory depression, miosis and coma.",
    "Dextromethorphan is the nonopioid D-isomer of levorphanol.",
    "Dextromethorphan acts at the cough center and is half as potent as codeine.",
    "Dextromethorphan is combined with benzocaine in lozenges.",
    "Dextromethorphan may potentiate monoamine oxidase inhibitors.",
    "Dextromethorphan above two milligrams per kilogram is hallucinogenic like phencyclidine.",
    "Tuseran is dextromethorphan with phenylpropanolamine.",
    "Robitussin is dextromethorphan with guaifenesin.",
    "Butamirate citrate is unrelated to opium alkaloids and depresses the cough center.",
    "Butamirate has an onset of thirty minutes and is anticholinergic and bronchospasmolytic.",
    "Butamirate also decreases airway resistance.",
    "Levodropropizine is a non-opioid peripheral antitussive.",
    "Levodropropizine modulates sensory neuropeptides and inhibits C-fiber release.",
    "The Zanassi meta-analysis of two thousand fifteen favoured levodropropizine over central agents.",
    "Nasal decongestants are vasoconstrictors, that is alpha adrenergic agonists.",
    "Decongestants decrease the volume of the nasal mucosa through alpha-1 receptors.",
    "Topical decongestants are more likely to cause rebound hyperemia.",
    "Repeated high concentration topical use causes ischemic mucosal change at alpha-2 receptors.",
    "Oral decongestants cause less rebound but more systemic adverse effect.",
    "Decongestants are cautioned in hypertension, ischemic heart disease, prostatism and MAOI use.",
    "Topical sympathomimetics must not be used longer than three days.",
    "Topical decongestant side effects are more likely in children from greater absorption.",
    "Phenylephrine is a selective alpha-1 agonist with little cardiac beta effect.",
    "Phenylephrine has replaced phenylpropanolamine in many cold preparations.",
    "Phenylephrine is used as a mydriatic in ophthalmic formulations.",
    "Oxymetazoline is a long-acting direct alpha agonist with alpha-2A affinity.",
    "Large doses of oxymetazoline cause hypotension, a clonidine-like effect.",
    "Oral decongestants cause nervousness, excitability, restlessness and insomnia.",
    "Phenylpropanolamine is an alpha and beta agonist that also releases norepinephrine.",
    "Phenylpropanolamine indirectly stimulates beta receptors, giving tachycardia and inotropy.",
    "Phenylpropanolamine is also used as an appetite suppressant for weight control.",
    "The FDA discouraged phenylpropanolamine in two thousand for hemorrhagic stroke in women.",
    "Pseudoephedrine is a stereoisomer of ephedrine and a mixed-acting sympathomimetic.",
    "Pseudoephedrine gives more CNS stimulation than phenylpropanolamine.",
    "Cold preparations usually use first generation antihistamines.",
    "First generation antihistamines are chlorpheniramine, brompheniramine, clemastine and triprolidine.",
    "Second generation agents cetirizine, levocetirizine and loratadine are not typical for colds.",
    "First generation agents suppress URI-induced cough better through anticholinergic activity.",
    "Anticholinergic activity opposes the pro-secretory action of airway muscarinic receptors.",
    "The cholinergic blockade is likely restricted to the nasal rather than lower airways.",
    "First generation agents may also act on central H1 and M1 receptors."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What is rhinitis?", lvl:1, opts:["Inflammation of the paranasal sinus mucosa only", "Infection of the tracheobronchial tree with sloughing", "Inflammation of the membranes lining the nose", "Allergic swelling of the laryngeal mucosa and glottis"], a:2, r:"**Rhinitis** is **inflammation of the membranes lining the nose** (Sec. II)."},
  {q:"Which group of features characterises rhinitis?", lvl:1, opts:["Stridor, barking cough and hoarseness of the voice", "Nasal congestion, rhinorrhea, sneezing, itching and postnasal drainage", "Pleuritic chest pain with productive purulent sputum", "Wheezing, chest tightness and nocturnal dyspnea attacks"], a:1, r:"The listed features are nasal congestion, rhinorrhea, sneezing, itching of the nose and postnasal drainage (Sec. II)."},
  {q:"Which of these is NOT listed as a cause of rhinitis?", lvl:1, opts:["Hormonal causes, such as those arising in pregnancy and puberty", "Environmental causes, such as household dust and tobacco smoke", "Non-allergic causes of inflammation of the nasal mucosa", "Autoimmune destruction of the nasal epithelial basement membrane"], a:3, r:"The causes listed are infectious, allergic, non-allergic, hormonal, environmental or other factors (Sec. II)."},
  {q:"Why does the trans say the causes of rhinitis matter?", lvl:1, opts:["Because the nasal mucosa is permanently scarred if untreated", "Because rhinitis invariably progresses to chronic sinusitis", "Because unrecognised causes lead to suboptimal control of the disease", "Because the diagnosis changes which antibiotic must then be chosen for the patient"], a:2, r:"Important causes go unrecognised by both physicians and patients, leading to suboptimal control of the disease (Sec. II)."},
  {q:"What burden does the trans attribute to rhinitis?", lvl:1, opts:["Morbidity, medical treatment costs and lost school days", "Permanent loss of the sense of smell in most sufferers", "A measurable reduction in adult life expectancy over time", "An increased lifetime risk of nasopharyngeal carcinoma"], a:0, r:"It is a significant cause of morbidity, medical treatment costs and lost school days (Sec. II)."},
  {q:"Which treatment is named as impairing a child's school performance?", lvl:1, opts:["Second generation non-sedating antihistamines", "Topical nasal oxymetazoline given twice daily", "First generation antihistamines, which are more sedating", "Nebulized hypertonic saline used every morning"], a:2, r:"First generation antihistamines which are more sedating may affect the child's performance in school (Sec. II)."},
  {q:"Which coexisting conditions does appropriate rhinitis management help?", lvl:1, opts:["Bronchiectasis, emphysema or pulmonary fibrosis", "Tuberculosis, pneumonia or lung abscess formation", "Asthma, sinusitis or chronic otitis media", "Pulmonary embolism, pleural effusion or pneumothorax"], a:2, r:"Management is important in coexisting or complicating respiratory conditions, such as asthma, sinusitis or chronic otitis media (Sec. II)."},
  {q:"How is cough defined in this module?", lvl:1, opts:["A reflex contraction of the diaphragm and chest wall against a closed glottis", "An involuntary spasm of the laryngeal adductor muscles and the vocal cords", "A sustained increase in the respiratory rate above twenty", "A forceful expulsion of air from the lungs under both voluntary and involuntary control"], a:3, r:"Cough is a forceful expulsion of air from the lungs under both voluntary and involuntary control, the cough reflex arc (Sec. III)."},
  {q:"Why does the trans say cough is not in itself bad?", lvl:1, opts:["Because it is a defense mechanism which may help the patient feel better", "Because it burns calories and strengthens the respiratory muscles", "Because it prevents the spread of infection to other people", "Because it reliably indicates a benign rather than a serious underlying illness"], a:0, r:"Cough in itself is not bad because it is a defense mechanism which may help the patient feel better (Sec. III)."},
  {q:"What does an effective cough depend on?", lvl:1, opts:["A sufficiently low volume of airway surface liquid within the bronchi", "Intact ciliary beat frequency in the upper respiratory tract", "The ability to achieve high gas flows and intrathoracic pressures", "A normal concentration of surfactant in the terminal alveoli"], a:2, r:"It depends on the ability to achieve high gas flows and intrathoracic pressures (Sec. III)."},
  {q:"When does cough ineffectiveness occur?", lvl:1, opts:["When the patient has been sedated by a first generation antihistamine syrup", "When the cough has already lasted for longer than three full weeks", "When the nasal discharge has turned from clear to a greenish colour", "When the respiratory muscles are weakened or mucus adhesive properties are altered"], a:3, r:"It occurs when respiratory muscles are weakened or when the surface adhesive properties of mucus are altered (Sec. III)."},
  {q:"How long does an acute cough last?", lvl:1, opts:["Less than `8` weeks but more than `3`", "Less than `10` days from the first symptom", "Less than `1` week from the onset of fever", "Less than `3` weeks"], a:3, r:"Acute cough lasts **under `3` weeks** (Sec. III)."},
  {q:"How long does a chronic cough last?", lvl:1, opts:["More than `12` weeks without any remission", "More than `6` months of continuous symptoms", "Between `10` days and `3` weeks in total", "`3` to `8` weeks or longer"], a:3, r:"Chronic cough lasts **`3` to `8` weeks or longer** (Sec. III)."},
  {q:"What fraction of colds is due to other unidentified viruses?", lvl:1, opts:["`5` to `10%`", "`40` to `50%`", "Less than `2%`", "`20` to `30%`"], a:3, r:"**Other unidentified viruses** account for **`20` to `30%`** (Sec. III)."},
  {q:"Which triad causes most chronic cough in nonsmokers?", lvl:1, opts:["Tuberculosis, bronchiectasis and chronic bronchitis", "Heart failure, pulmonary embolism and pleural disease", "Sinusitis, tonsillitis and chronic otitis media", "Postnasal drip syndrome, asthma and gastroesophageal reflux disease"], a:3, r:"The causes are postnasal drip syndrome, asthma and GERD (Sec. III)."},
  {q:"What is postnasal drip syndrome now called?", lvl:1, opts:["The chronic rhinosinusitis complex", "The laryngopharyngeal reflux syndrome", "The nasobronchial reflex syndrome", "The upper airway cough syndrome"], a:3, r:"It is also recently called the upper airway cough syndrome (Sec. III)."},
  {q:"What does the trans say about acute and chronic cough?", lvl:1, opts:["They never occur in the same patient in one illness", "They are distinguished only by the character of the sputum", "They respond to entirely different classes of medication", "They are not mutually exclusive and may overlap"], a:3, r:"**They are not mutually exclusive** and acute and chronic cough may overlap (Sec. III)."},
  {q:"Which test is used for tuberculosis in the chronic cough workup?", lvl:1, opts:["The bronchodilator challenge with reversibility studies", "The barium swallow for reflux in adult patients", "The Mantoux or purified protein derivative test", "The allergen skin test performed with spirometry"], a:2, r:"The Mantoux test or PPD test is for tuberculosis, with IGRA as the alternative (Sec. IV)."},
  {q:"What is the alternative to the Mantoux test named in the trans?", lvl:1, opts:["The sputum acid fast bacillus smear examination", "The interferon gamma release assay", "The complete blood count with differential", "The chest and paranasal radiographic study"], a:1, r:"The other alternative is the interferon gamma release assay (Sec. IV)."},
  {q:"What change in FEV1 defines a positive bronchoprovocation test?", lvl:1, opts:["A change in FEV1 by `15%`", "A change in FEV1 by `20%`", "A change in FEV1 by `12%`", "A change in FEV1 by `25%`"], a:0, r:"Bronchoprovocation uses **a change in FEV1 by `15%`** (Sec. IV)."},
  {q:"What change in FEV1 defines a positive bronchodilator challenge?", lvl:1, opts:["A change in FEV1 of only `15%` from the baseline", "A change in FEV1 of `20%`", "A change in FEV1 of `10%`", "A change in FEV1 of `30%`"], a:1, r:"The bronchodilator challenge uses a change in FEV1 of `20%` (Sec. IV)."},
  {q:"What do pulmonary function tests identify?", lvl:1, opts:["The presence of a bacterial rather than a viral infection in the lower airway", "Restrictive lung disease such as fibrosis, and obstructive disease such as asthma and COPD", "The exact allergen that is responsible for an allergic rhinitis in this patient", "Congenital anomalies of the esophagus and upper airway in small babies"], a:1, r:"They identify restrictive lung disease, fibrosis, and obstructive disease, asthma and COPD (Sec. IV)."},
  {q:"What is a barium swallow used for in this workup?", lvl:1, opts:["Detection of a bronchial foreign body in a toddler", "Assessment of the paranasal sinuses for chronic sinusitis", "Measurement of airway reversibility after a bronchodilator", "Reflux in adults, or congenital anomalies in babies"], a:3, r:"It is for reflux in adults, or congenital anomalies in babies (Sec. IV)."},
  {q:"Why is treatment for cough and cold usually not definitive?", lvl:1, opts:["Because the causative organism can never be identified in practice", "Because definitive drugs are too expensive for most patients here", "Because it is usually caused by a viral infection and can resolve on its own", "Because the patient usually presents far too late for cure"], a:2, r:"It is usually caused by a viral infection and can resolve on its own (Sec. V)."},
  {q:"Which physical therapy measures are named?", lvl:1, opts:["Chest physiotherapy and chest clapping", "Incentive spirometry and pursed lip breathing", "Diaphragmatic strengthening and inspiratory loading", "Postural correction with thoracic mobilisation exercises"], a:0, r:"Physical therapy means **chest physiotherapy and chest clapping** (Sec. V)."},
  {q:"What is the most common cause of acute cough?", lvl:1, opts:["The common cold", "Acute bacterial sinusitis", "Community-acquired pneumonia", "Gastroesophageal reflux disease"], a:0, r:"The common cold is the most common cause of acute cough (Sec. VI)."},
  {q:"Which conditions call for caution because cold preparations contain sympathomimetics?", lvl:1, opts:["Asthma, eczema and allergic rhinitis in the same patient", "Chronic kidney disease, hepatic cirrhosis and congestive heart failure together", "Type 1 diabetes mellitus, hypertension, angina and hyperthyroidism", "Epilepsy, migraine and peptic ulcer disease in combination"], a:2, r:"Caution applies in type 1 DM, hypertension, angina and hyperthyroidism (Sec. VI)."},
  {q:"Which two drugs are named as examples of misuse or abuse?", lvl:1, opts:["Guaifenesin and N-acetylcysteine together", "Codeine and levodropropizine in combination", "Ambroxol and carbocysteine taken long term", "Phenylpropanolamine and dextromethorphan"], a:3, r:"Misuse or abuse may lead to medical complications, for example phenylpropanolamine and dextromethorphan (Sec. VI)."},
  {q:"Below what age does the FDA bar cough and cold drugs?", lvl:1, opts:["Under `6` years", "Under `12` years", "Under `2` years", "Under `1` year"], a:2, r:"They should not be used in infants and children under `2` years (Sec. VI)."},
  {q:"Which adverse events prompted that FDA restriction?", lvl:1, opts:["Arrhythmias, hallucinations and encephalopathy", "Hepatic failure, renal failure and pancreatitis", "Agranulocytosis, aplastic anaemia and haemolysis", "Stevens-Johnson syndrome and toxic epidermal necrolysis"], a:0, r:"The events are arrhythmias, hallucinations and encephalopathy from accidental overdose (Sec. VI)."},
  {q:"When are antitussives indicated according to the trans?", lvl:1, opts:["For every single patient whose cough has lasted longer than two days, whatever its cause", "For cough not responding to treatment and affecting the patient, or where treatment may most likely be ineffective", "For a productive cough with thick sputum that the patient simply cannot clear", "For any child under six years of age who has a dry nocturnal cough"], a:1, r:"They are indicated for cough not responding to treatment and affecting the patient, or where treatment may most likely be ineffective (Sec. VI)."},
  {q:"What is mucus composed of?", lvl:1, opts:["A simple aqueous solution of electrolytes and immunoglobulin A", "A highly oligomerised mucin polymer of water and macromolecular glycoproteins", "A lipid-rich surfactant film overlying the ciliated epithelium", "A suspension of sloughed epithelial cells in plasma ultrafiltrate"], a:1, r:"Mucus is a highly oligomerised mucin polymer composed of water and various macromolecular glycoproteins (Sec. VIII)."},
  {q:"What makes a drug mucoactive?", lvl:1, opts:["It specifically alters the viscoelastic properties of mucus in addition to promoting secretion clearance", "It reduces the total volume of mucus that is produced by the airway submucosal glands", "It kills the bacteria that are responsible for the purulence of the expectorated sputum", "It suppresses the cough reflex so that the airway secretions are not expelled at all"], a:0, r:"Mucoactive drugs are designed to specifically alter the viscoelastic properties of mucus in addition to promoting secretion clearance (Sec. VIII)."},
  {q:"On what basis are the mucoactive agents classified?", lvl:1, opts:["Their chemical structure and molecular weight", "Their route of administration to the patient", "Their potential mechanisms of action", "Their position on the national formulary listing"], a:2, r:"The types are classified based on their potential mechanisms of action (Sec. VIII)."},
  {q:"What do expectorants do?", lvl:1, opts:["Induce discharge or expulsion of mucus from the respiratory tract", "Depolymerize all of the mucin glycoproteins held within the mucus gel", "Increase the beat frequency of the airway cilia directly", "Reduce the total volume of mucus the airway secretes"], a:0, r:"Expectorants induce discharge or expulsion of mucus from the respiratory tract (Sec. IX)."},
  {q:"What do expectorants typically require to work?", lvl:1, opts:["Concurrent administration of an inhaled corticosteroid", "A cough or sneeze to loosen and bring up the mucus", "A minimum of seven days of continuous treatment", "Delivery by nebulizer rather than by the oral route"], a:1, r:"They typically require cough or sneeze to loosen and bring up the mucus (Sec. IX)."},
  {q:"What does the trans say about the mechanism of expectorants?", lvl:1, opts:["It is fully explained by direct disruption of disulphide bonds", "It depends entirely on osmotic hydration of the airway lumen", "The precise mechanism is still unclear", "It is identical to the mechanism of the peptide mucolytics"], a:2, r:"The precise mechanism by which expectorants exert their action is still unclear (Sec. IX)."},
  {q:"Which reflex pathway is proposed for the expectorants?", lvl:1, opts:["Irritation of gastric vagal receptors recruiting efferent parasympathetic reflexes", "Stimulation of carotid body chemoreceptors raising the respiratory drive", "Activation of pulmonary stretch receptors inhibiting inspiration", "Direct sympathetic discharge to the bronchial smooth muscle"], a:0, r:"They may act as irritants to gastric vagal receptors and **recruit efferent parasympathetic reflexes** (Sec. IX)."},
  {q:"What is the other name for guaifenesin?", lvl:1, opts:["Glyceryl guaiacolate", "S-carboxymethylcysteine", "Glyceryl trinitrate ester", "Acetylated cysteine salt"], a:0, r:"Guaifenesin is **glyceryl guaiacolate** (Sec. X)."},
  {q:"What action does guaifenesin lack?", lvl:1, opts:["Any effect on sputum surface tension", "Stimulation of the cholinergic pathway", "Secretion from the airway submucosal glands", "Mucolytic action"], a:3, r:"It has **no mucolytic action**, though it may reduce bronchial sputum surface tension (Sec. X)."},
  {q:"What is the immediate release dose of guaifenesin?", lvl:1, opts:["`600` to `1200 mg` every `12 hours`", "`200` to `400 mg` every `4 hours`", "`100` to `200 mg` every `6 hours`", "`500` to `1000 mg` every `8 hours`"], a:1, r:"The dose is `200` to `400 mg` every `4 hours` (Sec. X)."},
  {q:"What is the extended release dose of guaifenesin?", lvl:1, opts:["`200` to `400 mg` every `4 hours`", "`300` to `600 mg` taken every `24 hours` without fail", "`800` to `1600 mg` every `6 hours`", "`600` to `1200 mg` every `12 hours`"], a:3, r:"Extended release is `600` to `1200 mg` every `12 hours` (Sec. X)."},
  {q:"What is guaifenesin's regulatory standing?", lvl:1, opts:["The only OTC expectorant recognized as safe and effective by the FDA", "A prescription-only expectorant restricted to hospital use", "An agent withdrawn by the FDA for cardiovascular risk", "An unapproved herbal preparation sold without regulation"], a:0, r:"It is the only OTC expectorant recognized as safe and effective by the FDA (Sec. X)."},
  {q:"Which drug is guaifenesin locally combined with?", lvl:1, opts:["Ipratropium bromide given by nebulization", "Salbutamol, a short-acting beta-2 agonist", "Montelukast, a leukotriene receptor antagonist", "Budesonide, an inhaled corticosteroid preparation"], a:1, r:"Locally it is combined with salbutamol, a SABA (Sec. X)."},
  {q:"What are the adverse effects of guaifenesin?", lvl:1, opts:["Bronchospasm, coughing and rhinorrhea after inhalation", "Hepatic toxicity requiring monitoring of transaminases", "Mild and infrequent nausea and vomiting", "Hemorrhagic stroke in women, as with phenylpropanolamine"], a:2, r:"Adverse effects are **mild and infrequent: nausea and vomiting** (Sec. X)."},
  {q:"At what concentrations is hypertonic saline given?", lvl:1, opts:["`0.45%`, `0.9%` or `1.5%`", "`10%`, `15%` or `20%`", "`3%`, `4%` or `7%`", "`0.9%` only, as plain normal saline"], a:2, r:"Hypertonic saline **can be `3%`, `4%` or `7%`** (Sec. XI)."},
  {q:"What is the concentration and tonicity of plain normal saline?", lvl:1, opts:["`0.9%` sodium chloride, an isotonic solution", "`3%` sodium chloride, a hypertonic solution", "`0.45%` sodium chloride, a hypotonic solution", "`5%` dextrose in water, an isotonic solution"], a:0, r:"PNSS is `0.9%` NaCl, an isotonic solution (Sec. XI)."},
  {q:"What does the trans say about nebulized normal saline?", lvl:1, opts:["It is clearly superior to hypertonic saline in patients with cystic fibrosis", "It is the preferred agent for inducing sputum for diagnostic purposes", "It is commonly used in the Philippines but there is no evidence of clinical benefit", "It has been withdrawn from clinical use because of mucosal irritation"], a:2, r:"It is commonly used in the Philippines, but there is no evidence of clinical benefit (Sec. XI)."},
  {q:"Which hypertonic solutions were thought to induce ciliary motility?", lvl:1, opts:["Mannitol, glycerol or sorbitol", "Sodium bicarbonate or lactate", "Saline, urea or ascorbic acid", "Dextrose, fructose or sucrose"], a:2, r:"The solutions named are **saline, urea or ascorbic acid** (Sec. XI)."},
  {q:"Through what mechanism does hypertonic saline act?", lvl:1, opts:["Breakage of the disulphide bridges within the mucin polymer", "Direct stimulation of the beta-2 receptors of the airway", "Osmotic forces that increase the volume of airway surface liquid", "Blockade of the muscarinic receptors on the airway submucosal glands"], a:2, r:"**Via osmotic forces** it may increase the volume of airway surface liquid, restore mucus clearance and improve lung function (Sec. XI)."},
  {q:"In which disease does long term hypertonic saline improve pulmonary function?", lvl:1, opts:["Chronic obstructive pulmonary disease", "Cystic fibrosis", "Idiopathic pulmonary fibrosis", "Allergic bronchopulmonary aspergillosis"], a:1, r:"Long term use improves pulmonary function in cystic fibrosis (Sec. XI)."},
  {q:"In which acute condition is hypertonic saline effective?", lvl:1, opts:["Bronchiolitis", "Acute bacterial sinusitis", "Croup or laryngotracheobronchitis", "Community-acquired pneumonia"], a:0, r:"It is **effective in bronchiolitis** (Sec. XI)."},
  {q:"What are mucolytics defined as?", lvl:1, opts:["Drugs that increase the beat frequency of airway cilia", "Drugs that decrease mucus viscosity", "Drugs that reduce the volume of mucus produced", "Drugs that suppress the medullary cough center"], a:1, r:"**Mucolytics are drugs that decrease mucus viscosity** (Sec. XII)."},
  {q:"What do classic mucolytics depolymerize?", lvl:1, opts:["Mucin glycoproteins", "DNA and F-actin polymer networks", "Surfactant phospholipid monolayers", "Collagen fibrils of the basement membrane"], a:0, r:"The classic mucolytics depolymerize mucin glycoproteins (Sec. XII)."},
  {q:"What do peptide mucolytics depolymerize?", lvl:1, opts:["The disulphide bridges that pack the mucin molecule together", "DNA and F-actin polymer networks characteristic of pus", "The sialomucins of the bronchial secretions", "The glycosaminoglycan chains of the airway matrix"], a:1, r:"Peptide mucolytics depolymerize DNA and F-actin polymer networks that are characteristic of pus (Sec. XII)."},
  {q:"Which drug is the peptide mucolytic example?", lvl:1, opts:["N-acetylcysteine", "Erdosteine", "Dornase alfa", "Carbocysteine"], a:2, r:"**Dornase alfa** is used for long-term treatment of mucus hypersecretion in cystic fibrosis (Sec. XII)."},
  {q:"How does N-acetylcysteine reduce mucus viscosity?", lvl:1, opts:["By depolymerizing the DNA and the F-actin network that is found in pus", "By breaking the disulphide bonds that pack the mucin molecule", "By osmotically drawing water into the airway lumen", "By increasing the synthesis of airway sialomucins"], a:1, r:"It breaks disulphide bonds that pack the mucin molecule and this thins the viscous mucus (Sec. XIII)."},
  {q:"How does N-acetylcysteine act as an antioxidant?", lvl:1, opts:["It directly scavenges superoxide in the airway lumen", "It chelates the iron needed for free radical formation", "It inhibits the enzyme xanthine oxidase in the liver", "It stimulates the synthesis of glutathione"], a:3, r:"In vivo it stimulates the synthesis of glutathione and thus acts indirectly as an antioxidant (Sec. XIII)."},
  {q:"For which poisoning is N-acetylcysteine the antidote?", lvl:1, opts:["Organophosphate poisoning", "Paracetamol overdose", "Salicylate overdose", "Iron overdose in children"], a:1, r:"It has the ability to prevent the hepatotoxic effects of paracetamol overdose; used as an antidote (Sec. XIII)."},
  {q:"In which chronic diseases is N-acetylcysteine commonly used?", lvl:1, opts:["Asthma and allergic rhinitis", "Bronchiectasis and tuberculosis", "Pneumonia and lung abscess", "COPD and cystic fibrosis"], a:3, r:"It is commonly used for the treatment of COPD and CF (Sec. XIII)."},
  {q:"Which adverse effects follow inhaled N-acetylcysteine?", lvl:1, opts:["Bronchospasm, coughing and rhinorrhea", "Nausea, vomiting and abdominal cramping", "Tremor, palpitations and muscle cramps", "Drowsiness, dry mouth and urinary retention"], a:0, r:"Adverse effects after inhalation are bronchospasms, coughing and rhinorrhea, especially in asthma (Sec. XIII)."},
  {q:"What does the trans say about the evidence for acetylcysteine?", lvl:1, opts:["A formal meta-analysis does not exist and many specialists consider the benefit marginal", "A large formal meta-analysis has shown a clear and substantial benefit", "It has been proven entirely ineffective in every controlled study to date", "Its benefit has been established only in those patients younger than six years"], a:0, r:"A formal meta-analysis does not exist; however, many specialists consider the beneficial effect of acetylcysteine marginal (Sec. XIII)."},
  {q:"Which three actions are attributed to erdosteine?", lvl:1, opts:["Breaks disulphide bonds, raises glutathione and treats paracetamol overdose", "Raises sialomucins, lowers fucomucins and stimulates sialyl transferase", "Increases mucociliary clearance, acts as an antioxidant and prevents bacterial adhesion", "Stimulates surfactant, normalizes viscosity and gives local anaesthesia"], a:2, r:"Erdosteine increases mucociliary clearance, acts as an antioxidant and prevents bacterial adhesion (Sec. XIV)."},
  {q:"How many children were in the Indonesian erdosteine trial?", lvl:1, opts:["`240` children", "`140` children", "`40` children", "`1400` children"], a:1, r:"It was a small randomized controlled trial of `140` children, Indonesia `2011` (Sec. XIV)."},
  {q:"What did that erdosteine trial conclude?", lvl:1, opts:["Erdosteine was not more effective than placebo for acute cough in children with common cold", "Erdosteine halved the whole duration of the acute cough in the treated group", "Erdosteine was effective only when it was combined with a bronchodilator", "Erdosteine caused significant adverse effects and so the trial was discontinued"], a:0, r:"The conclusion was that erdosteine was not more effective than the placebo (Sec. XIV)."},
  {q:"How do the majority of mucokinetics work?", lvl:1, opts:["They increase mucociliary clearance by acting on the cilia", "They break the chemical bonds holding the mucin gel together", "They reduce the secretion of mucus by the submucosal glands", "They raise the osmolality of the airway surface liquid layer"], a:0, r:"The majority of these drugs increase mucociliary clearance by acting on the cilia (Sec. XV)."},
  {q:"What are mucokinetics also called?", lvl:1, opts:["Secretion thinning agents of the airway", "Ciliary beat accelerators", "Cough clearance promoters", "Airway hydration agents"], a:2, r:"They are called **cough clearance promoters** (Sec. XV)."},
  {q:"What is ambroxol?", lvl:1, opts:["A synthetic derivative of carbocysteine", "An N-acetylated form of cysteine", "The active metabolite of bromhexine", "A quaternary muscarinic antagonist"], a:2, r:"Ambroxol is the **active metabolite of bromhexine**, the parent drug (Sec. XV)."},
  {q:"To which alkaloid is bromhexine chemically related?", lvl:1, opts:["Vasicine", "Atropine", "Ephedrine", "Morphine"], a:0, r:"Bromhexine is **chemically related to vasicine** (Sec. XV)."},
  {q:"From which plant does vasicine come?", lvl:1, opts:["Adhatoda vasica", "Datura stramonium", "Ephedra sinica", "Papaver somniferum"], a:0, r:"Vasicine is the chief component of a medicinal plant, Adhatoda vasica, used in ancient India (Sec. XV)."},
  {q:"When and where was bromhexine used for mild respiratory illness?", lvl:1, opts:["In the `1950s` in North America", "In the `1990s` in Southeast Asia", "In the `1970s` in Europe", "In the `1930s` in ancient India"], a:2, r:"Bromhexine was used in the `1970s` in Europe for mild respiratory illnesses (Sec. XV)."},
  {q:"Which two actions describe ambroxol?", lvl:1, opts:["Mucolytic and antitussive", "Antihistaminic and anticholinergic", "Secretolytic and secretomotoric", "Bronchodilator and antitussive"], a:2, r:"Ambroxol has **secretolytic and secretomotoric actions** (Sec. XV)."},
  {q:"Which additional activity does the systematic review attribute to ambroxol?", lvl:1, opts:["A direct bronchodilator effect that is mediated by the beta-2 receptors", "An antibacterial effect directed against the common cold pathogens", "A central antitussive effect exerted at the medullary cough center", "A local anaesthetic effect alongside anti-inflammatory and antioxidant activity"], a:3, r:"The review names secretolytic activity, anti-inflammatory and antioxidant activity, and a local anaesthetic effect (Sec. XV)."},
  {q:"How is a mucoregulator defined?", lvl:1, opts:["A drug that regulates mucus secretion or interferes with the DNA and F-actin network", "A drug that directly breaks all of the disulphide bonds of the mucin", "A drug that stimulates the airway cilia to beat much more rapidly", "A drug that suppresses the cough reflex at the level of the medulla"], a:0, r:"A mucoregulator regulates mucus secretion or interferes with the DNA and F-actin network agents (Sec. XVI)."},
  {q:"How do anticholinergics act as mucoregulators?", lvl:1, opts:["They block parasympathetic activity, reducing mucus secretion", "They break the disulphide bonds within the mucin polymer", "They increase the transport of chloride across the airway epithelium", "They stimulate the synthesis of airway sialomucins"], a:0, r:"Anticholinergics **block parasympathetic activity, reducing mucus secretion** (Sec. XVI)."},
  {q:"What two mucoregulatory properties do glucocorticoids have?", lvl:1, opts:["They are antibacterial and reduce sputum purulence", "They are anti-inflammatory and improve mucociliary clearance", "They are antitussive and reduce airway resistance", "They are antioxidant agents and they also prevent bacterial adhesion"], a:1, r:"Glucocorticoids are **anti-inflammatory** and **improve mucociliary clearance** (Sec. XVI)."},
  {q:"Why are macrolide antibiotics counted as mucoregulators?", lvl:1, opts:["Because they kill the bacteria that thicken the mucus", "Because they depolymerize the F-actin network within pus", "Because they block the muscarinic receptors of the glands", "Because of their muco-active properties in chronic inflammatory disorders"], a:3, r:"They are used to successfully treat a range of chronic inflammatory disorders because of their muco-active properties (Sec. XVI)."},
  {q:"What is the chemical name of carbocysteine?", lvl:1, opts:["S-carboxymethylcysteine", "N-acetylcysteine", "Glyceryl guaiacolate", "Levodropropizine citrate"], a:0, r:"Carbocysteine is **S-carboxymethylcysteine**, abbreviated SCMC (Sec. XVI)."},
  {q:"How does carbocysteine change the bronchial glycoproteins?", lvl:1, opts:["It increases sialomucins and decreases fucomucins", "It increases fucomucins and decreases sialomucins", "It removes both sialomucins and fucomucins entirely", "It converts sialomucins directly into mucin monomers"], a:0, r:"It increases the synthesis of sialomucins and decreases fucomucins (Sec. XVI)."},
  {q:"Which enzyme is carbocysteine thought to stimulate?", lvl:1, opts:["5-lipoxygenase", "Phosphodiesterase of the airway cell", "Adenylyl cyclase", "Sialyl transferase"], a:3, r:"It acts possibly by intracellular stimulation of sialyl transferase activity (Sec. XVI)."},
  {q:"How does carbocysteine differ from N-acetylcysteine?", lvl:1, opts:["It is given only by the inhaled route rather than by the oral route", "It has no antioxidant or anti-inflammatory properties", "It is not thought to act directly upon the mucus structure", "It is used only in cystic fibrosis and not in COPD"], a:2, r:"It is not thought to act directly upon the mucus structure, in contrast to true mucolytic agents such as NAC (Sec. XVI)."},
  {q:"What do animal studies show carbocysteine does to the epithelium?", lvl:1, opts:["It increases chloride transport across the airway epithelium", "It increases the number of ciliated cells in the airway", "It thickens the periciliary fluid layer purely by an osmotic action", "It reduces the number of goblet cells in the bronchi"], a:0, r:"Animal studies show it increases chloride transport across the airway epithelium (Sec. XVI)."},
  {q:"What are aerosols?", lvl:1, opts:["Fine solid particles or liquid mists administered in medicine as inhalants", "Pressurised gases delivered through a face mask at high flow", "Dry powders dispersed by the patient's own inspiratory effort", "Solutions instilled directly into the trachea through a tube"], a:0, r:"Aerosols are fine solid particles or liquid mists administered in medicine as inhalants (Sec. XVII)."},
  {q:"How do bland aerosols act?", lvl:1, opts:["By liquefying the mucus through topical hydration of the whole gel", "By stimulating sputum production and productive coughing", "By breaking the disulphide bonds holding mucin together", "By blocking the muscarinic receptors on the gland cells"], a:1, r:"They act not by liquefying mucus by topical hydration but by stimulating sputum production and productive coughing (Sec. XVII)."},
  {q:"What is the local name for steam inhalation?", lvl:1, opts:["Plema", "Tuob", "Lagundi", "Hilot"], a:1, r:"Water inhalation is **locally called Tuob** (Sec. XVII)."},
  {q:"Why is steam inhalation considered obsolete?", lvl:1, opts:["It has been formally banned by the FDA for any use in young children", "It causes a rebound nasal congestion after three days of continuous use", "It interacts dangerously with all of the oral decongestants", "There is a lack of a demonstrated beneficial effect on the pulmonary system"], a:3, r:"There is a lack of a demonstrated beneficial effect on the pulmonary system, even of vaporized aromatic substances (Sec. XVII)."},
  {q:"Why is steam penetration limited to the nasopharyngeal region?", lvl:1, opts:["Because the airway cilia filter the vapour out", "Because the patient cannot hold the breath long enough", "Because the vapour condenses before it is inhaled", "Because of the large particle size it produces"], a:3, r:"Penetration is limited to the nasopharyngeal region due to the large particle size they produce (Sec. XVII)."},
  {q:"What hazard does the trans attach to steam inhalation?", lvl:1, opts:["Inhaled steam causes laryngeal oedema in children", "Boiling liquid is a serious burn hazard", "The aromatic substances provoke bronchospasm", "Repeated use causes rebound nasal congestion"], a:1, r:"**Boiling liquid is a serious burn hazard** (Sec. XVII)."},
  {q:"How is ipratropium bromide available locally?", lvl:1, opts:["Only as a pressurised metered-dose inhaler used entirely on its own", "Only as an oral tablet taken three times a day", "Only as a nasal spray for allergic rhinitis", "Only as inhalational nebules in combination with a SABA"], a:3, r:"It is only available locally as inhalational nebules in combination with SABA (Sec. XVII)."},
  {q:"What is the side effect of ipratropium bromide named here?", lvl:1, opts:["Rebound nasal congestion", "Drying of secretions", "Bronchospasm after inhalation", "Oropharyngeal candidiasis"], a:1, r:"Its **side effect is drying of secretions** (Sec. XVII)."},
  {q:"What happens to the epithelium in acute bronchitis?", lvl:1, opts:["Squamous metaplasia of the ciliated columnar epithelium", "Permanent destruction of the bronchial basement membrane", "Damage to the epithelial cellular lining with sloughing of superficial cells", "Hyperplasia of the submucosal glands with gland duct dilatation"], a:2, r:"There is damage to the epithelial cellular lining and **sloughing of superficial epithelial cells** (Sec. XVIII)."},
  {q:"What does that epithelial damage result in?", lvl:1, opts:["Transient airway obstruction and bronchial hyperresponsiveness", "Permanent fixed airflow obstruction as in emphysema", "Alveolar consolidation visible on the chest radiograph", "Pleural effusion with a pleuritic chest pain that is worse on inspiration"], a:0, r:"It results in transient airway obstruction and bronchial hyperresponsiveness (Sec. XVIII)."},
  {q:"How long does acute bronchitis usually take to resolve?", lvl:1, opts:["`3` to `4` days in almost every affected patient", "`3` to `8` weeks in every case without exception", "`24` to `48 hours` once the treatment has been properly started", "`1` to `2` weeks, but it can last as long as `8` weeks"], a:3, r:"It usually resolves in `1` to `2` weeks but can last as long as `8` weeks (Sec. XVIII)."},
  {q:"What is croup also called?", lvl:1, opts:["Acute nasopharyngitis", "Upper airway cough syndrome", "Laryngotracheobronchitis", "Bronchiolitis obliterans"], a:2, r:"Croup is the common term for LTB or laryngotracheobronchitis (Sec. XVIII)."},
  {q:"Which sound is typical of croup?", lvl:1, opts:["Wheeze", "Rhonchi", "Stridor", "Crackles"], a:2, r:"Croup has a **typical stridor sound** (Sec. XVIII)."},
  {q:"What does SORT grade A mean?", lvl:1, opts:["Inconsistent evidence of limited quality, oriented towards the patient outcome", "Clinical consensus, usual practice, expert opinion or a published case series", "Disease-oriented evidence alone with no patient-oriented outcome data at all", "Consistent, evidence-based and recommended, from good quality patient-oriented evidence"], a:3, r:"A is consistent, evidence-based, recommended, good quality patient-oriented evidence (Sec. XIX)."},
  {q:"What does SORT grade B mean?", lvl:1, opts:["Consistent good quality patient-oriented evidence that is recommended", "Inconsistent or limited quality patient-oriented evidence", "Clinical consensus based on expert opinion and case series", "Evidence drawn entirely from animal or laboratory studies"], a:1, r:"B is inconsistent, limited quality patient-oriented evidence (Sec. XIX)."},
  {q:"What does SORT grade C mean?", lvl:1, opts:["Consistent and good quality patient-oriented evidence that is firmly recommended", "Inconsistent evidence of limited quality that is drawn from patient outcomes", "Evidence from a single large randomized controlled trial", "Clinical consensus, disease-oriented evidence, usual practice, expert opinion or case series"], a:3, r:"C is clinical consensus, disease-oriented evidence, usual practice, expert opinion, case series (Sec. XIX)."},
  {q:"What do most of the gradings in the AAFP table show?", lvl:1, opts:["Most are A, so the recommendations rest on strong evidence", "They are evenly spread across A, B and C in equal numbers", "Most are B and C, so there is not much evidence about this treatment", "They are all grade C, since no patient-oriented evidence exists at all here"], a:2, r:"Most of the gradings are B and C, which shows there is not much evidence about its treatment (Sec. XIX)."},
  {q:"Which herbal preparation may be considered for bronchitis symptoms?", lvl:1, opts:["Medicinal or herbal preparations of dark honey", "Preparations of Adhatoda vasica leaf extract", "Steam inhalation using an aromatic eucalyptus oil preparation", "Ephedra containing traditional cold remedies"], a:0, r:"Medicinal or herbal preparations of dark honey may be considered (Sec. XIX)."},
  {q:"Which should NOT be used for bronchitis-related symptoms?", lvl:1, opts:["Antitussives in adults and beta agonists in wheezing patients", "Expectorants, beta agonists without wheezing, and antitussives under six years", "High dose episodic inhaled steroids and dark honey preparations", "Echinacea and pelargonium preparations in adult patients"], a:1, r:"Those three are the **should not be used** list (Sec. XIX)."},
  {q:"What does the ACCP say about beta-2 agonists?", lvl:1, opts:["They should be given to every single patient who has acute bronchitis", "They are absolutely contraindicated in acute bronchitis at any age at all", "They should not be routinely used to alleviate cough unless wheeze is present", "They are the first line treatment to be tried before any antibiotic"], a:2, r:"B2 agonists should not be routinely used to alleviate cough unless wheeze is present (Sec. XX)."},
  {q:"What does the ACCP say about mucokinetic agents?", lvl:1, opts:["They are recommended for all productive coughs lasting over a week", "They are recommended only in children younger than six years", "They are not recommended because there is no consistent favorable effect on cough", "They should replace antitussives in every case of dry cough"], a:2, r:"Because there is no consistent favorable effect of mucokinetic agents on cough, they are NOT recommended (Sec. XX)."},
  {q:"Which beta-2 agonists are short-acting?", lvl:1, opts:["Salbutamol, terbutaline and levalbuterol", "Salmeterol, formoterol and indacaterol, the long-acting ones", "Ipratropium, tiotropium and aclidinium", "Montelukast, zafirlukast and zileuton"], a:0, r:"Short-acting: salbutamol, terbutaline, levalbuterol, the first-line asthma reliever (Sec. XXI)."},
  {q:"Which long-acting beta-2 agonist is rapid in onset?", lvl:1, opts:["Formoterol", "Salmeterol", "Terbutaline", "Procaterol"], a:0, r:"In Table No. 1, formoterol is rapid in onset and long-acting, while salmeterol is slow (Sec. XXI)."},
  {q:"Which agent is approved for use in acute bronchitis?", lvl:1, opts:["Salmeterol", "Levalbuterol", "Terbutaline", "Procaterol"], a:3, r:"Procaterol is approved for use in acute bronchitis and is a drug of interest as it is effective (Sec. XXI)."},
  {q:"How often is procaterol given?", lvl:1, opts:["Twice a day", "Four times a day", "Once a day only", "Every four hours as needed"], a:0, r:"Procaterol is **given twice a day** (Sec. XXI)."},
  {q:"What is the duration of action of procaterol?", lvl:1, opts:["`4` to `6 hours` from the first dose", "`8` to `12 hours`", "`24 hours`", "`1` to `2 hours`"], a:1, r:"Its onset of action is fast but duration is longer than usual, `8` to `12 hours` (Sec. XXI)."},
  {q:"Which kind of cough are antitussives typically used for?", lvl:1, opts:["Productive cough with purulent sputum", "Cough in children under six years of age", "Dry, nonproductive cough", "Cough associated with audible wheeze"], a:2, r:"They are **typically used to treat dry, nonproductive cough** (Sec. XXII)."},
  {q:"Which nerve carries the afferent limb of the cough reflex?", lvl:1, opts:["The phrenic nerve from C3 to C5", "The glossopharyngeal nerve, cranial nerve nine", "The vagus nerve, cranial nerve ten", "The recurrent laryngeal branch alone"], a:2, r:"Signals travel along the afferent pathways via the vagus nerve, CN X, to the cough center in the medulla (Sec. XXII)."},
  {q:"Where is the cough center located?", lvl:1, opts:["In the medulla, at the nucleus tractus solitarius", "In the pons, at the pneumotaxic center", "In the hypothalamus, at the preoptic nucleus of the third ventricle", "In the cerebral cortex, at the motor strip"], a:0, r:"The cough center is in the medulla, the nucleus tractus solitarius, with modulation at the CNS cortex (Sec. XXII)."},
  {q:"Which nerve carries the efferent signal to the diaphragm?", lvl:1, opts:["The vagus nerve", "The phrenic nerve", "The spinal motor nerves", "The intercostal nerves"], a:1, r:"Efferent signals travel via phrenic nerve to your diaphragm (Sec. XXII)."},
  {q:"Which structures do the spinal motor nerves supply in the cough reflex?", lvl:1, opts:["The expiratory muscles", "The larynx, trachea and bronchi", "The diaphragm and its crura", "The nasal and pharyngeal mucosa"], a:0, r:"Efferents run via spinal motor nerve to your expiratory muscles (Sec. XXII)."},
  {q:"Where does codeine come from?", lvl:1, opts:["It is a naturally occurring opioid found in the poppy plant", "It is a synthetic congener of levorphanol made in the laboratory", "It is an alkaloid of the medicinal plant Adhatoda vasica", "It is a semisynthetic derivative of bromhexine"], a:0, r:"Codeine is a naturally occurring opioid found in the poppy plant, much like morphine (Sec. XXIII)."},
  {q:"How does codeine suppress cough?", lvl:1, opts:["It inhibits C-fiber release at the airway nerves", "It acts centrally to increase the cough threshold", "It dries the secretions that irritate the cough receptors", "It relaxes the bronchial smooth muscle directly"], a:1, r:"Codeine acts centrally to increase cough threshold (Sec. XXIII)."},
  {q:"What accounts for codeine's analgesic effect?", lvl:1, opts:["It blocks peripheral prostaglandin synthesis", "It acts at the nucleus tractus solitarius directly", "It is metabolized partly into morphine", "It has local anaesthetic activity on the pharynx"], a:2, r:"It is **metabolized partly into morphine**, which accounts for the analgesic effect (Sec. XXIII)."},
  {q:"What is the triad of codeine overdose in children?", lvl:1, opts:["Arrhythmia, hallucination and encephalopathy", "Respiratory depression, miosis and coma", "Tremor, tachycardia and hypokalaemia", "Hypertension, headache and hemorrhagic stroke"], a:1, r:"Overdose in children, much like morphine overdose, gives **respiratory depression, miosis and coma** (Sec. XXIII)."},
  {q:"What is dextromethorphan chemically?", lvl:1, opts:["A naturally occurring alkaloid taken from the poppy plant", "A quaternary ammonium muscarinic antagonist", "A nonopioid congener, the D-isomer of levorphanol", "A stereoisomer of ephedrine with alpha activity"], a:2, r:"It is a **nonopioid congener, the D-isomer of levorphanol**, without analgesic or addictive properties (Sec. XXIII)."},
  {q:"How potent is dextromethorphan compared with codeine?", lvl:1, opts:["Twice as potent as codeine", "Half as potent as codeine", "Equipotent with codeine", "Ten times as potent as codeine"], a:1, r:"It is half as potent as codeine as an antitussive (Sec. XXIII)."},
  {q:"Which local anaesthetic is combined with dextromethorphan in lozenges?", lvl:1, opts:["Lidocaine hydrochloride gel", "Procaine", "Benzocaine", "Tetracaine"], a:2, r:"It is **often combined in lozenges with benzocaine**, which blocks throat pain from coughing (Sec. XXIII)."},
  {q:"Which drug class may dextromethorphan potentiate?", lvl:1, opts:["Selective beta adrenergic blocking agents", "Thiazide diuretics", "Monoamine oxidase inhibitors", "Proton pump inhibitors"], a:2, r:"It may potentiate or exaggerate the activity of monoamine oxidase inhibitors, which are antidepressants (Sec. XXIII)."},
  {q:"Above what dose does dextromethorphan become hallucinogenic?", lvl:1, opts:["Above `0.5 mg/kg`", "Above `10 mg/kg`", "Above `20 mg/kg`", "Above `2 mg/kg`"], a:3, r:"In high doses over `2 mg/kg` it has a phencyclidine-like hallucinogenic effect (Sec. XXIII)."},
  {q:"What is Tuseran composed of?", lvl:1, opts:["Dextromethorphan plus phenylpropanolamine", "Dextromethorphan combined with guaifenesin", "Guaifenesin plus salbutamol", "Codeine plus chlorpheniramine"], a:0, r:"Tuseran is DXM plus phenylpropanolamine {OT} (Sec. XXIII)."},
  {q:"What is Robitussin composed of?", lvl:1, opts:["Dextromethorphan plus phenylpropanolamine", "Butamirate plus levodropropizine", "Carbocysteine plus salbutamol", "Dextromethorphan plus guaifenesin"], a:3, r:"Robitussin is DXM plus guaifenesin {OT} (Sec. XXIII)."},
  {q:"What is the onset of action of butamirate citrate?", lvl:1, opts:["`30 minutes`", "`5 minutes` from administration", "`2 hours`", "`12 hours`"], a:0, r:"Butamirate's **onset of action is `30 minutes`** (Sec. XXIII)."},
  {q:"Which nonspecific effects does butamirate possess?", lvl:1, opts:["Anticholinergic and bronchospasmolytic effects", "Antihistaminic and antiserotonergic effects on the airway", "Analgesic and anti-inflammatory effects", "Antioxidant and antibacterial effects"], a:0, r:"It possesses **anticholinergic and bronchospasmolytic** effects that facilitate respiratory function (Sec. XXIII)."},
  {q:"What else does butamirate do besides suppress cough?", lvl:1, opts:["It increases mucociliary clearance", "It decreases airway resistance", "It raises the threshold of the gag reflex", "It reduces the volume of nasal secretion"], a:1, r:"It also decreases airway resistance aside from the antitussive effect (Sec. XXIII)."},
  {q:"What kind of drug is levodropropizine?", lvl:1, opts:["An opioid drug acting at the medullary cough center itself", "A muscarinic antagonist taken by inhalation", "A non-opioid with peripheral antitussive action", "A first generation sedating antihistamine"], a:2, r:"Levodropropizine is a **non-opioid with peripheral antitussive** action (Sec. XXIV)."},
  {q:"Where does levodropropizine act?", lvl:1, opts:["At the level of the airway nerves, inhibiting C-fiber release", "At the nucleus tractus solitarius in the medulla", "At the alpha-1 receptors of the nasal mucosa", "At the beta-2 adrenergic receptors of the bronchial smooth muscle cells"], a:0, r:"It has an inhibitory action at the level of the airway nerves and **inhibits release from C-fibers in vitro** (Sec. XXIV)."},
  {q:"What did the Zanassi meta-analysis of `2015` show?", lvl:1, opts:["No difference at all from the central antitussives on any of the measured outcomes", "Better reduction of cough intensity, frequency and nocturnal awakenings than central antitussives", "A higher rate of adverse effects than with conventional codeine therapy", "Benefit only in those patients who are older than twelve years of age"], a:1, r:"It showed better reduction of cough intensity, frequency and nocturnal awakenings (Sec. XXIV)."},
  {q:"What is the primary class of nasal decongestants?", lvl:1, opts:["Vasoconstrictor agents, that is alpha adrenergic agonists", "Antihistamines acting at the H1 receptor", "Muscarinic antagonists given as a nasal spray", "Topical corticosteroids applied to the mucosa"], a:0, r:"The primary class are vasoconstrictor agents, alpha adrenergic agonists (Sec. XXVI)."},
  {q:"How do nasal decongestants reduce discomfort?", lvl:1, opts:["By thinning the nasal mucus so that it drains away far more readily", "By decreasing the volume of the nasal mucosa through alpha-1 receptors", "By blocking the release of histamine from the nasal mast cells", "By suppressing the sneeze reflex at the medulla"], a:1, r:"They reduce discomfort by decreasing volume of the nasal mucosa at alpha-1 receptors (Sec. XXVI)."},
  {q:"Which formulation is more likely to cause rebound hyperemia?", lvl:1, opts:["The oral formulation", "Both equally", "Neither of the two formulations causes any rebound", "The topical formulation"], a:3, r:"Topical formulations are more likely to cause rebound hyperemia (Sec. XXVI)."},
  {q:"Which receptors mediate the ischemic mucosal changes from repeated topical use?", lvl:1, opts:["Alpha-1 receptors on the venous sinusoids", "Alpha-2 receptors on the nutrient arteries", "Beta-2 receptors on the mucosal arterioles", "Muscarinic receptors on the submucosal glands"], a:1, r:"Repeated use in high concentrations causes ischemic changes from vasoconstriction of nutrient arteries at alpha-2 receptors (Sec. XXVI)."},
  {q:"In which conditions are decongestants cautioned?", lvl:1, opts:["Asthma, eczema and allergic rhinitis in the same patient", "Hypertension, ischemic heart disease, enlarged prostate and MAOI use", "Cystic fibrosis, bronchiectasis and chronic bronchitis", "Diabetes mellitus, hypothyroidism and obesity together"], a:1, r:"They are cautioned in hypertension, ischemic heart disease, enlarged prostate and patients taking MAO inhibitors (Sec. XXVI)."},
  {q:"For how long may topical sympathomimetics be used?", lvl:1, opts:["Not longer than `7` days", "Not longer than `14` days", "As long as symptoms persist", "Not longer than `3` days"], a:3, r:"They are not to be used for longer than `3` days to prevent rebound nasal congestion (Sec. XXVII)."},
  {q:"Why are side effects of topical decongestants more likely in children?", lvl:1, opts:["Because of greater possible absorption into their body", "Because children use the spray more frequently than adults", "Because the child's nasal mucosa is thinner and more vascular", "Because children metabolise the drug more slowly than adults"], a:0, r:"They are more likely to occur in children due to greater possible absorption into their body (Sec. XXVII)."},
  {q:"What receptor type is phenylephrine?", lvl:1, opts:["A direct-acting selective alpha-1 receptor agonist", "A mixed-acting alpha and beta receptor agonist", "An indirect-acting norepinephrine releasing agent", "A selective alpha-2A receptor agonist like clonidine"], a:0, r:"Phenylephrine is a direct-acting sympathomimetic, a selective alpha-1 receptor agonist (Sec. XXVII)."},
  {q:"Which ophthalmic use does phenylephrine have?", lvl:1, opts:["It is used as a miotic agent", "It is used to lower intraocular pressure", "It is used as a mydriatic", "It is used as a topical anaesthetic"], a:2, r:"It is **used as a mydriatic in ophthalmic formulations** (Sec. XXVII)."},
  {q:"Which receptor does oxymetazoline have affinity for?", lvl:1, opts:["The beta-2 receptor", "The alpha-2A receptor", "The muscarinic M3 receptor", "The H1 histamine receptor"], a:1, r:"Oxymetazoline has **affinity to alpha-2A receptors** (Sec. XXVII)."},
  {q:"What happens if oxymetazoline is taken in large doses?", lvl:1, opts:["Hypotension, a clonidine-like effect", "Severe hypertension with headache and palpitations", "Bronchospasm and acute wheezing", "Urinary retention and dry mouth"], a:0, r:"Large doses give **hypotension, a clonidine-like effect** (Sec. XXVII)."},
  {q:"Which adverse effects do oral decongestants cause?", lvl:1, opts:["Sedation, dry mouth, blurred vision and urinary hesitancy", "Nausea, vomiting and abdominal cramping", "Nervousness, excitability, restlessness and insomnia", "Bronchospasm, cough and rhinorrhea"], a:2, r:"They may cause **nervousness, excitability, restlessness and insomnia** (Sec. XXVIII)."},
  {q:"What type of agonist is phenylpropanolamine?", lvl:1, opts:["A selective alpha-1 agonist with no beta activity", "An alpha and beta-adrenergic receptor agonist", "A pure beta-2 selective adrenergic agonist", "A muscarinic antagonist with alpha activity"], a:1, r:"PPA is an **alpha and beta-adrenergic receptor agonist** (Sec. XXVIII)."},
  {q:"What does phenylpropanolamine's indirect beta stimulation produce?", lvl:1, opts:["Tachycardia and a positive inotropic effect", "Bronchodilation and skeletal muscle tremor", "Vasodilation with a fall in blood pressure", "Increased mucociliary clearance in the airway"], a:0, r:"It **indirectly stimulates beta-receptors**, giving tachycardia and a positive inotropic effect (Sec. XXVIII)."},
  {q:"What non-respiratory use does phenylpropanolamine have?", lvl:1, opts:["A drug for weight control and appetite suppression", "A mydriatic agent in ophthalmic practice", "An antidote in paracetamol overdose", "A topical anaesthetic for the pharynx"], a:0, r:"It is also used as a drug for weight control or appetite suppressant (Sec. XXVIII)."},
  {q:"Why did the FDA discourage phenylpropanolamine in `2000`?", lvl:1, opts:["An increased risk of fatal cardiac arrhythmia in infants", "Reports of hepatic failure in long term users", "An increased risk of hemorrhagic stroke in women", "Evidence of dependence and abuse in adolescents"], a:2, r:"It was discouraged by the FDA in `2000` due to an increased risk of hemorrhagic stroke in women (Sec. XXVIII)."},
  {q:"What is pseudoephedrine chemically?", lvl:1, opts:["A pure direct-acting alpha-1 selective adrenergic agonist drug", "A nonopioid congener of levorphanol", "An alkaloid derived from Adhatoda vasica", "A stereoisomer of ephedrine and a mixed-acting sympathomimetic"], a:3, r:"It is a stereoisomer of ephedrine, an agonist at both alpha and beta receptors, which also enhances release of NE, a mixed-acting sympathomimetic (Sec. XXVIII)."},
  {q:"How does pseudoephedrine differ from phenylpropanolamine?", lvl:1, opts:["It has no effect on the beta receptors", "It cannot raise the blood pressure at all", "It is used only as a topical nasal spray", "It renders more CNS stimulation"], a:3, r:"It shares much of the pharmacologic properties of PPA but renders more CNS stimulation (Sec. XXVIII)."},
  {q:"Which antihistamine generation is usual in cold preparations?", lvl:1, opts:["Second generation", "First generation", "Third generation", "Neither generation is used"], a:1, r:"Cold preparations usually use first generation antihistamines (Sec. XXIX)."},
  {q:"Which of these is a first generation antihistamine?", lvl:1, opts:["Cetirizine", "Loratadine", "Levocetirizine, the newer agent", "Chlorpheniramine"], a:3, r:"First generation agents are **chlorpheniramine, brompheniramine, clemastine and triprolidine** (Sec. XXIX)."},
  {q:"Why do first generation antihistamines suppress URI-induced cough better?", lvl:1, opts:["Because they block the H2 receptor as well as H1", "Because of their greater anticholinergic activity", "Because they are more potent at the H1 receptor itself", "Because they are given at a much higher milligram dose"], a:1, r:"They are more effective **because of greater anticholinergic activity** (Sec. XXIX)."},
  {q:"What does that anticholinergic activity oppose?", lvl:1, opts:["The bronchoconstrictor action of all of the cysteinyl leukotrienes", "The pro-secretory action of muscarinic receptors in the airways", "The vasodilator action of histamine on the nasal mucosa", "The ciliary beat frequency of the respiratory epithelium"], a:1, r:"This activity opposes the pro-secretory action of muscarinic receptors in the airways (Sec. XXIX)."},
  {q:"Where is the therapeutic effect of that cholinergic blockade likely restricted to?", lvl:1, opts:["The lower airways rather than the nasal airways themselves", "The alveolar compartment of the lung only", "The central cough center of the medulla", "The nasal airways rather than the lower airways"], a:3, r:"It is likely to be restricted to the nasal airways as against the lower airways (Sec. XXIX)."},
  {q:"Which central receptors may also explain the first generation advantage?", lvl:1, opts:["Beta-2 adrenergic and CysLT1 leukotriene receptors within the CNS", "Opioid mu and kappa receptors of the medulla", "H1 histaminergic and M1 muscarinic receptors in the CNS", "Adenosine A1 and A2 receptors of the brainstem"], a:2, r:"They may act on H1 histaminergic and/or M1 muscarinic receptors located in the CNS (Sec. XXIX)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A child with colds has green nasal discharge on day five. Why does this not establish a bacterial cause?", lvl:3, opts:["Because the colour comes from products of degradation of inflammatory cells, which occur in viral illness too", "Because a green discharge is seen only in allergic rhinitis and never in the infectious form of it", "Because an acute bacterial sinusitis always produces a clear rather than a coloured discharge", "Because the colour depends only on how long the discharge has been retained"], a:0, r:"Nasal discharge only determines if there is something infectious, since it **contains products of degradation from inflammatory cells** (Sec. VII)."},
  {q:"What distinguishes sinusitis from an ordinary cold in the history?", lvl:3, opts:["A nasal discharge that turns yellow rather than remaining clear throughout", "A cough that becomes productive after the third day of the illness", "A temperature above `38` degrees Celsius on the first day of the symptoms", "Symptoms persisting usually `10` days or more, with headache and fever and a severe onset"], a:3, r:"Sinusitis symptoms persist usually `10` days or more, with **headache and fever**, and an **acute and severe onset of colds** (Sec. VII)."},
  {q:"Why is an expectorant useless in a patient with severe respiratory muscle weakness?", lvl:3, opts:["Because expectorants are inactivated by the weakened airway epithelium", "Because expectorants require a cough or sneeze to bring the mucus up", "Because the mucus of such patients contains no mucin glycoprotein", "Because expectorants act only after seven days of continuous use"], a:1, r:"Expectorants typically require cough or sneeze to work, and cough is ineffective when the **respiratory muscles are weakened** (Secs. III, IX)."},
  {q:"A patient asks why guaifenesin is sold everywhere if it does not work. What is the accurate answer?", lvl:3, opts:["It has been proven effective in randomized controlled trials, but it is not recognized by the FDA at all", "It works only when it is combined with salbutamol in the local combination preparation", "It was effective in the older trials and has somehow since become much less effective", "It is the only OTC expectorant the FDA recognizes as safe and effective, yet randomized trials have not shown clinical efficacy"], a:3, r:"Both statements are in the trans: it is the only OTC expectorant recognized as safe and effective by the FDA and it has not been shown to be clinically effective in randomized controlled trials (Sec. X)."},
  {q:"Why would nebulizing plain normal saline be expected to help less than `3%` saline?", lvl:3, opts:["Because isotonic saline is inactivated by the airway surface enzymes", "Because normal saline cannot be delivered by a jet nebulizer at all", "Because normal saline causes immediate reflex bronchospasm instead", "Because isotonic saline exerts no osmotic force to draw water into the airway lumen"], a:3, r:"The hypertonic solution works **via osmotic forces** to increase the volume of airway surface liquid; NSS is isotonic and has no evidence of clinical benefit (Sec. XI)."},
  {q:"Why does N-acetylcysteine work in both a cystic fibrosis patient and a paracetamol overdose?", lvl:3, opts:["Its free thiol both cleaves mucin disulphide bonds and supplies cysteine for glutathione", "It is converted into two different active metabolites by the liver", "It acts on the same receptor in the airway and in the hepatocyte", "It is given by different routes, which changes its mechanism entirely"], a:0, r:"It breaks disulphide bonds in mucin and **stimulates the synthesis of glutathione**, which is what prevents paracetamol hepatotoxicity (Sec. XIII)."},
  {q:"Why is inhaled N-acetylcysteine risky in an asthmatic?", lvl:3, opts:["Because it potentiates the action of any inhaled beta-2 agonist given with it", "Because it raises the viscosity of mucus in an inflamed airway", "Because bronchospasm, coughing and rhinorrhea occur especially in asthma", "Because it suppresses the cough needed to clear the thinned mucus"], a:2, r:"Adverse effects after inhalation are bronchospasms, coughing and rhinorrhea, especially in asthma (Sec. XIII)."},
  {q:"What does the erdosteine trial of `140` children tell you about prescribing it for a cold?", lvl:3, opts:["It was no more effective than placebo for acute cough in children with common cold", "It halved the duration of cough but only in children over six years", "It worked better than placebo but caused unacceptable adverse effects", "It was effective only when given together with a bronchodilator"], a:0, r:"The conclusion was that erdosteine was not more effective than the placebo and that **future clinical trials are needed** (Sec. XIV)."},
  {q:"Why is ambroxol preferred to bromhexine?", lvl:3, opts:["Ambroxol is the only one of the two that reaches the airway at all", "Ambroxol was found superior to its parent compound in pharmacokinetics and efficacy", "Bromhexine was withdrawn from the market for hepatic toxicity", "Bromhexine has no mucoactive properties of any kind"], a:1, r:"Ambroxol was found to be superior to this parent compound in pharmacokinetics and efficacy (Sec. XV)."},
  {q:"Why is carbocysteine classed as a mucoregulator and not a mucolytic?", lvl:3, opts:["It is given orally rather than by the inhaled route", "It has no effect on the viscoelastic properties of mucus at all", "It acts only on the cilia and never on the secretion itself", "It resets the glycoprotein balance rather than acting directly on mucus structure"], a:3, r:"It is not thought to act directly upon the mucus structure, in contrast to true mucolytic agents such as NAC (Sec. XVI)."},
  {q:"A COPD patient's mucus is rich in fucomucins. How does carbocysteine change this?", lvl:3, opts:["It removes all glycoprotein from the secretion by enzymatic digestion", "It increases sialomucin synthesis and decreases fucomucins, restoring viscoelasticity", "It increases fucomucins further to trap the inhaled particles", "It replaces the glycoproteins with a water-based secretion"], a:1, r:"It increases the synthesis of sialomucins and decreases fucomucins, restoring the viscoelastic properties of mucus (Sec. XVI)."},
  {q:"Why is ipratropium a poor choice for a patient who cannot expectorate thick phlegm?", lvl:3, opts:["Because it thins and dries secretions, and drying is listed as its side effect too", "Because it causes a bronchoconstriction in those patients who have retained secretions", "Because it is only available as a tablet that children cannot swallow", "Because it must be combined with guaifenesin to have any effect"], a:0, r:"It acts by thinning and drying up secretions, and its **side effect is drying of secretions** (Sec. XVII)."},
  {q:"Why does the trans call steam inhalation obsolete despite its popularity?", lvl:3, opts:["It has been formally banned by the Philippine FDA for home use", "It causes a rebound nasal congestion in the same way as the topical decongestants do", "It interacts with all of the oral decongestants found in cold preparations", "There is no demonstrated benefit, penetration is only nasopharyngeal and boiling liquid burns"], a:3, r:"The trans gives **lack of a demonstrated beneficial effect**, limitation to the nasopharyngeal region due to large particle size, and that **boiling liquid is a serious burn hazard** (Sec. XVII)."},
  {q:"Most of the AAFP recommendations are graded B or C. What does that imply for practice?", lvl:3, opts:["There is not much evidence about treating the common cold or acute bronchitis", "The recommendations should simply be ignored in favour of clinical judgement alone", "The treatments are all harmful and should be withheld from patients", "The grading system is unreliable and should be replaced by another"], a:0, r:"Most of the gradings are B and C, which only shows there is not much evidence about its treatment (Sec. XIX)."},
  {q:"A patient with acute bronchitis has no wheeze. What do both societies say about a beta agonist?", lvl:3, opts:["It should not be used, since beta agonists are only for patients with wheezing", "It should be given anyway, since all bronchitis involves bronchospasm", "It should be given only in combination with an inhaled corticosteroid", "It should be replaced by a mucolytic agent in this situation"], a:0, r:"AAFP lists beta-agonist inhalers in patients without wheezing among the should-not-use items, and ACCP says not routinely unless wheeze is present (Secs. XIX, XX)."},
  {q:"Why would an antitussive be withheld from a four year old with cough?", lvl:3, opts:["Because antitussives should not be used in children younger than six years", "Because children under the age of six cannot swallow the available preparations", "Because antitussives have no effect on cough below school age", "Because the cough in that age group is always bacterial in origin"], a:0, r:"The AAFP list includes no antitussives in children younger than `6` years old (Sec. XIX)."},
  {q:"Why does suppressing a productive cough work against the aim of a mucoactive drug?", lvl:3, opts:["Because expectorants and mucokinetics depend on the cough to clear the loosened mucus", "Because antitussives chemically inactivate the mucoactive agents", "Because the two groups compete for the same receptor in the airway", "Because mucoactive drugs are only absorbed during a coughing effort"], a:0, r:"Expectorants require cough or sneeze and antitussives are used for dry, nonproductive cough (Secs. IX, XXII)."},
  {q:"Procaterol is described as having a fast onset but a longer than usual duration. What makes it useful here?", lvl:3, opts:["It is the only one of the beta agonists that has no cardiac adverse effects of any kind at all", "It can be combined with guaifenesin in a syrup, whereas salbutamol cannot be", "Rapid relief with twice daily dosing and `8` to `12 hours` of action, and it is approved for acute bronchitis", "It acts on the medullary cough center as well as on the bronchial smooth muscle"], a:2, r:"Procaterol is **approved for use in acute bronchitis**, is **given twice a day**, and has an onset that is fast but duration `8` to `12 hours` (Sec. XXI)."},
  {q:"Why can a cough begin from an irritated ear canal?", lvl:3, opts:["Because the ear drains directly into the tracheobronchial tree", "Because the ear pain is referred to the larynx along the phrenic nerve", "Because the ear canal shares its blood supply with the medulla", "Because cough receptors sit in the auditory canal and tympanic membrane"], a:3, r:"The figure lists cough receptor locations including the **auditory canal and tympanic membrane** (Sec. XXII)."},
  {q:"Why does codeine cause less dependence when used for cough than for pain?", lvl:3, opts:["Because the antitussive effect is produced by a different metabolite", "Because codeine given for cough is not absorbed systemically", "Because the cough center lacks any opioid receptors at all", "Because the addictive liability is low in the doses required for cough suppression"], a:3, r:"Addictive liability is low in doses required for cough suppression (Sec. XXIII)."},
  {q:"A teenager is found hallucinating after taking large amounts of a cough syrup. Which ingredient explains this?", lvl:3, opts:["Dextromethorphan, which above `2 mg/kg` has a phencyclidine-like hallucinogenic effect", "Guaifenesin, whose overdose is said to cause an encephalopathy in adolescents", "Butamirate, whose anticholinergic action is said to cause a central delirium", "Levodropropizine, which crosses into the CNS at high doses"], a:0, r:"In high doses over `2 mg/kg`, dextromethorphan has a phencyclidine-like hallucinogenic effect (Sec. XXIII)."},
  {q:"Why must dextromethorphan be avoided in a patient on an antidepressant MAOI?", lvl:3, opts:["Because MAOIs prevent the absorption of dextromethorphan from the gut", "Because the combination abolishes the antitussive effect entirely", "Because it may potentiate or exaggerate the activity of monoamine oxidase inhibitors", "Because MAOIs convert dextromethorphan into an opioid metabolite"], a:2, r:"Dextromethorphan may potentiate or exaggerate the activity of monoamine oxidase inhibitors (Sec. XXIII)."},
  {q:"Why is butamirate grouped with the central antitussives despite its airway effects?", lvl:3, opts:["Because it acts only on the sensory C-fibers of the airway mucosa itself", "Because it is chemically closely related to the opium alkaloid family", "Because it is given by inhalation directly into the airway lumen", "Because it depresses the cough center, with the airway effects described as nonspecific"], a:3, r:"It depresses the cough center, centrally acting, and its nonspecific effects facilitate respiratory function (Sec. XXIII)."},
  {q:"What is the conceptual difference between levodropropizine and codeine?", lvl:3, opts:["Levodropropizine is an opioid while codeine is not", "Levodropropizine acts at the medulla itself while codeine acts out in the periphery", "Levodropropizine quiets the sensory limb in the airway while codeine raises the central threshold", "Both act centrally but at different receptors in the medulla"], a:2, r:"Levodropropizine is a **peripheral antitussive** acting at the level of the airway nerves, while codeine acts centrally to increase cough threshold (Secs. XXIII, XXIV)."},
  {q:"A patient has used a nasal spray for two weeks and is more blocked than ever. What happened?", lvl:3, opts:["An allergic reaction to the preservative in the spray", "Rebound hyperemia from topical use beyond the three day limit", "Progression of the cold to acute bacterial sinusitis", "Tolerance at the alpha-1 receptor with a complete loss of all effect"], a:1, r:"Topical formulations are more likely to cause rebound hyperemia and are not to be used for longer than `3` days (Secs. XXVI, XXVII)."},
  {q:"Why is the oral route preferred when a patient needs several days of decongestion?", lvl:3, opts:["Systemic agents have no adverse effects at all when compared with the nasal sprays", "Systemic agents act only on the nasal mucosa and nowhere else", "Systemic agents are less likely to cause rebound congestion, though they carry more systemic risk", "Systemic agents have a much shorter duration of action and so are easier to stop"], a:2, r:"Systemic oral agents are less likely to cause rebound congestion, with more risk of systemic adverse effect (Sec. XXVI)."},
  {q:"Why is a decongestant cautioned in a man with an enlarged prostate?", lvl:3, opts:["Alpha-1 stimulation of the bladder neck and prostate can worsen outflow obstruction", "Decongestants are nephrotoxic in the presence of prostatic disease", "Decongestants are metabolised by the prostate gland itself", "The drugs cause direct enlargement of the prostatic tissue"], a:0, r:"The trans lists **enlarged prostate** among the cautions for a class defined as **alpha adrenergic agonists** (Sec. XXVI)."},
  {q:"Why does oxymetazoline overdose lower rather than raise blood pressure?", lvl:3, opts:["It blocks the alpha-1 receptors at high concentration", "Its alpha-2A affinity produces a clonidine-like effect", "It is converted to a beta agonist metabolite in the liver", "It causes such intense vasoconstriction that reflex bradycardia follows"], a:1, r:"Oxymetazoline has **affinity to alpha-2A receptors** and causes hypotension, a clonidine-like effect, if taken in large doses (Sec. XXVII)."},
  {q:"Why has phenylephrine replaced phenylpropanolamine and pseudoephedrine in cold preparations?", lvl:3, opts:["Phenylephrine is the only one with any decongestant effect", "PPA carries a hemorrhagic stroke risk and pseudoephedrine gives more CNS stimulation", "The other two agents are no longer manufactured anywhere in the world at all", "Phenylephrine is the only one that can be given by mouth"], a:1, r:"PPA was discouraged by the FDA in `2000` for hemorrhagic stroke in women, pseudoephedrine **renders more CNS stimulation**, and both have been **largely replaced by phenylephrine** (Secs. XXVII, XXVIII)."},
  {q:"Why does a sedating antihistamine suit a cold better than a non-sedating one?", lvl:3, opts:["It blocks histamine far more potently at the H1 receptor itself", "It is absorbed much faster from the gut than any of the newer agents", "It has a direct bronchodilator action on the airway that all of the newer agents lack", "Its greater anticholinergic activity opposes the pro-secretory muscarinic action in the airway"], a:3, r:"First generation agents are more effective in the suppression of URI-induced cough because of greater anticholinergic activity, which **opposes the pro-secretory action of muscarinic receptors** (Sec. XXIX)."},
  {q:"Section II warns against sedating antihistamines in school children, yet section XXIX prefers them. How is this reconciled?", lvl:3, opts:["Section XXIX supersedes section II, so sedation no longer matters", "Section II refers only to allergic rhinitis and never to the common cold at all", "Both are true: the first generation works better on cough but sedates, so the choice is a trade-off", "The two sections refer to different drugs with the same names"], a:2, r:"Section II warns that first generation antihistamines which are more sedating may affect the child's performance in school, while Section XXIX explains their **greater anticholinergic activity**. Both are kept (Secs. II, XXIX)."},
  {q:"Why is the cholinergic blockade of an antihistamine said to help the nose more than the chest?", lvl:3, opts:["The lower airway carries no muscarinic receptors at all on its submucosal glands", "The therapeutic effect is likely restricted to the nasal airways rather than the lower airways", "Antihistamines are never absorbed into the pulmonary circulation at all", "The lower airway secretions are controlled only by histamine and nothing else"], a:1, r:"The therapeutic effect of cholinergic blockade is likely to be restricted to the nasal airways, as against the lower airways (Sec. XXIX)."},
  {q:"Why does the FDA restriction on cough and cold drugs apply specifically to infants?", lvl:3, opts:["Infants cannot swallow the syrup formulations that are available", "Accidental overdose causes arrhythmias, hallucinations and encephalopathy in that age group", "The drugs have no therapeutic effect below two years of age", "Infants metabolise all of the sympathomimetics faster than older children do"], a:1, r:"The restriction is due to serious and potentially life-threatening adverse events associated with accidental overdose: arrhythmias, hallucinations and encephalopathy (Sec. VI)."},
  {q:"Why does a cold preparation containing a sympathomimetic worry you in a hyperthyroid patient?", lvl:3, opts:["Because sympathomimetics directly increase thyroid hormone synthesis", "Because the thyroid gland metabolises the decongestant into a toxin", "Because adrenergic stimulation adds to an already overactive sympathetic state", "Because hyperthyroid patients cannot absorb oral decongestants"], a:2, r:"The trans lists **hyperthyroidism** among the conditions calling for caution because many cold preparations contain sympathomimetics (Sec. VI)."},
  {q:"A patient's chronic cough persists after you treat the reflux. What does the trans suggest?", lvl:3, opts:["The causes are not mutually exclusive, so postnasal drip or asthma may coexist", "The diagnosis of reflux must have been wrong from the beginning", "Chronic cough always needs bronchoscopy once reflux is excluded", "The cough is now acute rather than chronic and needs no workup"], a:0, r:"Chronic cough can be due to single or multifactorial conditions and the causes **are not mutually exclusive** (Sec. III)."},
  {q:"Why does hypertonic saline help with sputum induction?", lvl:3, opts:["It sterilises the sputum specimen so that the cultures are far more reliable", "It suppresses the cough so that the specimen does not become contaminated", "It dissolves the DNA and the F-actin network found within the sputum", "It is an extremely useful tool for inducing sputum for diagnostic and research purposes"], a:3, r:"It is an extremely useful tool for the induction of sputum for expectoration for diagnostic and research purposes (Sec. XI)."},
  {q:"A bronchoprovocation test shows a `12%` fall in FEV1. How do you read it?", lvl:3, opts:["It meets the criterion, since any fall is significant", "It meets the bronchodilator challenge criterion of `20%` instead", "It is uninterpretable without a prior allergen skin test", "It does not meet the `15%` change the trans sets for this test"], a:3, r:"Bronchoprovocation uses **a change in FEV1 by `15%`** (Sec. IV)."},
  {q:"Why does the module place salbutamol under both aerosols and beta-2 agonists?", lvl:3, opts:["It has two different mechanisms depending on the route used", "The outline simply contains an error that the lecturer did not correct", "It is an aerosol in children and a beta-2 agonist in adults", "It is delivered as a nebulized aerosol and acts as a beta-2 agonist bronchodilator"], a:3, r:"Salbutamol is listed as an **aerosol** in the outline and its pharmacology is given under the **beta-2 agonists** (Secs. XVII, XXI)."},
  {q:"Which single feature separates the classic from the peptide mucolytics?", lvl:3, opts:["Whether they are given orally or by the inhaled route", "What they depolymerize: mucin glycoproteins versus DNA and F-actin networks", "Whether they are used in COPD or in cystic fibrosis", "Whether they are available over the counter or by prescription"], a:1, r:"Classic depolymerize mucin glycoproteins while peptide depolymerize DNA and F-actin polymer networks (Sec. XII)."},
  {q:"Why are macrolides an odd fit in a list of mucoactive drugs?", lvl:3, opts:["They are antibiotics whose muco-active mechanism still needs further investigation", "They have no effect at all on mucus at any dose that can safely be given", "They act only on the cilia and never on the secretion", "They are used only in cystic fibrosis and nowhere else"], a:0, r:"Macrolides are used to successfully treat a range of chronic inflammatory disorders because of their muco-active properties, and the **mechanism of action needs further investigation** (Sec. XVI)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"Andres, `11`, has had colds for five days, cough for three days now productive, and yellow-green nasal discharge. He is afebrile with clear breath sounds. What is the diagnosis?", lvl:4, opts:["Acute bacterial sinusitis", "Acute nasopharyngitis, viral", "Pneumonia, low risk", "Influenza or influenza-like illness"], a:1, r:"The answer is **acute nasopharyngitis, viral**, even if the nasal discharge is green (Sec. VII)."},
  {q:"Andres has clear breath sounds throughout. Which diagnosis does that exclude?", lvl:4, opts:["Viral nasopharyngitis", "Acute sinusitis", "Pneumonia", "Allergic rhinitis"], a:2, r:"Pneumonia, since the patient has clear breath sounds, is not the diagnosis (Sec. VII)."},
  {q:"Andres's mother asks for something to bring up the phlegm. What is the trans's position?", lvl:4, opts:["Ambroxol is the only correct choice in a child of this particular age group", "Steam inhalation is first line here because it is both cheap and entirely safe", "No drug at all may be given, since the FDA bars every one of them under twelve", "The answer is a clinical call among ambroxol, N-acetylcysteine, carbocisteine and steam inhalation"], a:3, r:"The trans gives the four options and says the answer is a clinical call (Sec. VII)."},
  {q:"Jessica, `5`, has a dry hacking cough for `3` to `4` days after a cold, is afebrile with RR `20` and scattered bilateral rhonchi. What is the diagnosis?", lvl:4, opts:["Bacterial pneumonia", "Croup", "Asthma exacerbation", "Acute bronchitis"], a:3, r:"The answer is **acute bronchitis** (Sec. XVIII)."},
  {q:"Why is asthma unlikely in Jessica?", lvl:4, opts:["There is no history of recurrence", "Her respiratory rate is normal for her age", "She has rhonchi rather than wheezes on auscultation", "She is too young for asthma to be diagnosed"], a:0, r:"Asthma: unlikely, no history of recurrence (Sec. XVIII)."},
  {q:"Why is croup unlikely in Jessica?", lvl:4, opts:["Croup never follows on from a preceding coryzal illness", "Croup occurs only in those children who have an underlying asthma", "She is a little too old, and croup gives stridor from upper airway obstruction", "Croup would have produced a high fever on the very first day"], a:2, r:"Jessica is a little too old, and croup is **laryngotracheobronchitis** with **upper airway obstruction** and **typical stridor** (Sec. XVIII)."},
  {q:"Jessica's mother expects antibiotics. What do both the AAFP and the ACCP say?", lvl:4, opts:["Antibiotics should not be used routinely, since acute bronchitis is usually viral", "Antibiotics should be given once the cough has lasted three days", "Antibiotics are indicated whenever rhonchi are heard on the chest", "Antibiotics are needed only if the sputum has turned purulent"], a:0, r:"AAFP: **antibiotics should not be routinely used**; ACCP: routine treatment with antibiotics is not justified (Secs. XIX, XX)."},
  {q:"Jessica has scattered rhonchi but no wheeze was documented. What does that mean for a beta agonist?", lvl:4, opts:["A beta agonist is quite mandatory in every single case of acute bronchitis", "A beta agonist is absolutely contraindicated at her particular age", "Guideline support is weak, since beta agonists are recommended only with wheezing", "A beta agonist should always be replaced here by an inhaled corticosteroid"], a:2, r:"Both societies restrict beta agonists to **patients with wheezing** (Secs. XIX, XX)."},
  {q:"If a beta agonist were chosen for Jessica's acute bronchitis, which has an explicit approval for it?", lvl:4, opts:["Procaterol", "Salmeterol", "Terbutaline", "Formoterol"], a:0, r:"Procaterol is approved for use in acute bronchitis (Sec. XXI)."},
  {q:"Juan, `6`, has four days of clear runny discharge, no fever and no cough, and cannot sleep for congestion. Which class addresses his main complaint?", lvl:4, opts:["Mucolytic agents", "Central antitussives", "Nasal decongestants", "Peptide mucolytics"], a:2, r:"His problem is **nasal congestion**, and nasal decongestants decrease the volume of the nasal mucosa (Secs. XXV, XXVI)."},
  {q:"If Juan is given a topical decongestant, what must you tell the parents?", lvl:4, opts:["Use it every four hours for as long as the symptoms persist", "Use it for no longer than `3` days, or rebound congestion will follow", "Use it only at night, since it causes drowsiness during the day", "Use it together with a mucolytic agent to prevent any thickening of secretion"], a:1, r:"Topical sympathomimetics are not to be used for longer than `3` days to prevent rebound nasal congestion (Sec. XXVII)."},
  {q:"Why would a topical decongestant need more caution in Juan than in an adult?", lvl:4, opts:["Children simply have more alpha-1 receptors within the nasal mucosa", "Side effects are more likely in children because of greater possible absorption", "Children cannot report the side effects when they occur", "The drug is metabolised into a toxic product only in young children"], a:1, r:"Side effects are more likely to occur in children due to greater possible absorption into their body (Sec. XXVII)."},
  {q:"A mother gives her `18` month old a syrup containing a decongestant and an antitussive. What is your concern?", lvl:4, opts:["The syrup will be quite ineffective at that particular age but is otherwise entirely harmless to the child", "The FDA bars these drugs under `2` years because overdose causes arrhythmias, hallucinations and encephalopathy", "The child will develop a rebound nasal congestion within about three days", "The syrup will interact with any vaccine that is given in the same week"], a:1, r:"These drugs should not be used in infants and children under `2` years (Sec. VI)."},
  {q:"A hypertensive man on an MAOI asks for an oral decongestant. What do you advise?", lvl:4, opts:["It is perfectly safe, since the oral agents do not reach the systemic circulation", "It is safe provided he uses it for no more than three days", "Both hypertension and MAOI use are listed cautions for the decongestants", "Only pseudoephedrine is safe in this situation"], a:2, r:"Decongestants are cautioned in hypertension, ischemic heart disease, enlarged prostate and patients taking MAO inhibitors (Sec. XXVI)."},
  {q:"A woman asks why her usual cold tablet no longer contains phenylpropanolamine. What is the reason?", lvl:4, opts:["It was found to cause dependence in those who used it over the long term", "It was withdrawn worldwide because of its hepatic toxicity", "The FDA discouraged it in `2000` for increased risk of hemorrhagic stroke in women", "It was replaced because it had no useful decongestant effect at all"], a:2, r:"PPA was discouraged by the FDA in `2000` due to an increased risk of hemorrhagic stroke in women, though it is still widely available locally (Sec. XXVIII)."},
  {q:"A cystic fibrosis patient is already on dornase alfa. Which agent would add osmotic benefit?", lvl:4, opts:["Nebulized plain normal saline, which is the local standard of practice", "Nebulized hypertonic saline, which improves pulmonary function on long term use", "Oral guaifenesin given at `200` to `400 mg` every four hours", "Inhaled ipratropium bromide combined with a SABA"], a:1, r:"Long term hypertonic saline improves pulmonary function in cystic fibrosis, while NSS has **no evidence of clinical benefit** (Sec. XI)."},
  {q:"An infant is admitted with bronchiolitis. Which mucoactive measure has evidence here?", lvl:4, opts:["Oral erdosteine, as proven in the Indonesian randomized trial", "Hypertonic saline, which the trans calls effective in bronchiolitis", "Steam inhalation at the bedside using a pot of boiling water", "Oral guaifenesin as the FDA-recognized expectorant of choice"], a:1, r:"Hypertonic saline is **effective in bronchiolitis** (Sec. XI)."},
  {q:"A patient has taken a paracetamol overdose. Which drug from this module is the antidote?", lvl:4, opts:["Erdosteine", "Carbocysteine given orally", "Ambroxol", "N-acetylcysteine"], a:3, r:"N-acetylcysteine has the ability to prevent the hepatotoxic effects of paracetamol overdose; used as an antidote (Sec. XIII)."},
  {q:"An asthmatic is prescribed nebulized N-acetylcysteine and becomes wheezy. What happened?", lvl:4, opts:["Bronchospasm after inhalation, which occurs especially in asthma", "An allergic reaction to the preservative in the nebule", "Paradoxical thickening of the mucus in the lower airway", "Absorption of the inhaled drug causing a systemic release of histamine"], a:0, r:"Adverse effects after inhalation are bronchospasms, coughing and rhinorrhea, especially in asthma (Sec. XIII)."},
  {q:"A COPD patient in the UK is on long term muco-active therapy. Which agent is most likely?", lvl:4, opts:["Carbocysteine, the most frequently prescribed muco-active agent for long term COPD use in the UK", "Dornase alfa, which is used for the mucus hypersecretion found in cystic fibrosis", "Guaifenesin, which is the FDA-recognized over the counter expectorant", "Hypertonic saline nebulized three times every day without fail"], a:0, r:"Carbocysteine is the most frequently prescribed muco-active agent for long-term COPD use in the UK (Sec. XVI)."},
  {q:"A child with a dry nocturnal cough keeps waking. Which agent did the `2015` meta-analysis favour?", lvl:4, opts:["Codeine, which raises the cough threshold through a central action", "Levodropropizine, which reduced cough intensity, frequency and nocturnal awakenings", "Dextromethorphan, which is only half as potent as codeine is", "Butamirate, whose onset of action is a full thirty minutes"], a:1, r:"The **Zanassi meta-analysis of `2015`** favoured levodropropizine for cough intensity, frequency and nocturnal awakenings (Sec. XXIV)."},
  {q:"A child has taken an excess of a codeine-containing syrup. What do you look for?", lvl:4, opts:["Arrhythmia, hallucinations and encephalopathy", "Tremor, tachycardia and hypokalaemia", "Hypertension, headache and hemiparesis", "Respiratory depression, miosis and coma"], a:3, r:"Overdose in children, much like morphine overdose, gives respiratory depression, miosis and coma (Sec. XXIII)."},
  {q:"A patient on a cold preparation complains of a sore throat from coughing. Which combination addresses both?", lvl:4, opts:["Dextromethorphan with guaifenesin in a syrup", "Dextromethorphan with phenylpropanolamine in a tablet", "Butamirate with levodropropizine in a syrup", "Dextromethorphan with benzocaine in a lozenge"], a:3, r:"Dextromethorphan is **often combined in lozenges with benzocaine**, which blocks pain from throat irritation from coughing (Sec. XXIII)."},
  {q:"A patient with allergic rhinitis and a cough is prescribed loratadine. Why may the cough persist?", lvl:4, opts:["Loratadine is simply not absorbed at all when it is taken together with a decongestant", "Loratadine blocks only the H2 receptor and never the H1 receptor at all in the airway", "Loratadine is indicated only in those children who are under six years", "Second generation agents suppress URI-induced cough less well because of weaker anticholinergic activity"], a:3, r:"First generation agents are more effective in the suppression of URI-induced cough because of **greater anticholinergic activity** (Sec. XXIX)."},
  {q:"A school child needs an antihistamine during examination week. What is the trade-off?", lvl:4, opts:["A second generation agent causes much more drowsiness but does control the cough", "Neither generation has any effect on cough or on alertness", "Only the second generation agents are licensed for use in school children", "A first generation agent works better on cough but is sedating and may affect school performance"], a:3, r:"Section II warns that first generation antihistamines which are more sedating may affect the child's performance in school, while they are the more effective for cough (Secs. II, XXIX)."},
  {q:"A patient uses a home steam inhalation and sustains a scald. What is the lesson from the trans?", lvl:4, opts:["Steam inhalation is safe if the water is kept below boiling point", "Steam inhalation is effective enough to justify the small risk", "The burn risk applies only to children under six years", "Boiling liquid is a serious burn hazard and steam inhalation is considered obsolete"], a:3, r:"Boiling liquid is a serious burn hazard, and steam inhalation is **considered obsolete in inhalational drug delivery** (Sec. XVII)."},
  {q:"A nurse asks why nebulized ipratropium might not suit a patient with thick retained secretions.", lvl:4, opts:["Its action is to thin and dry secretions, and drying is also listed as its side effect", "It causes bronchoconstriction rather than bronchodilation at low doses", "It is available only as an oral tablet in this country", "It cannot be combined with a short-acting beta-2 agonist"], a:0, r:"Ipratropium acts by thinning and drying up secretions and its **side effect is drying of secretions** (Sec. XVII)."},
  {q:"A patient with an eight week cough and no smoking history needs a workup. Which three causes lead the list?", lvl:4, opts:["Tuberculosis, bronchiectasis and bronchogenic lung cancer", "Postnasal drip syndrome, asthma and gastroesophageal reflux disease", "Heart failure, anaemia and undiagnosed thyroid disease", "Sinusitis, tonsillitis and chronic dental sepsis"], a:1, r:"The most common causes of chronic cough in nonsmokers are PNDS, asthma and GERD (Sec. III)."},
  {q:"You suspect asthma as the cause of a chronic cough. Which two tests does the trans pair for that?", lvl:4, opts:["Barium swallow together with the immunocompetence studies", "Chest radiography together with the Mantoux tuberculin skin test", "Bronchoprovocation and the bronchodilator challenge with reversibility studies", "Sputum examination together with the complete blood count"], a:2, r:"**Bronchoprovocation tests** are for investigation of asthma and the **bronchodilator challenge** is a pulmonary function test **with reversibility studies** (Sec. IV)."},
  {q:"A baby has a chronic cough since birth with feeding difficulty. Which test does the trans name?", lvl:4, opts:["Bronchoprovocation testing with methacholine", "The interferon gamma release assay for tuberculosis", "Barium swallow, for congenital anomalies in babies", "Allergen skin testing with spirometry"], a:2, r:"**Barium swallow** is for reflux in adults, or congenital anomalies in babies (Sec. IV)."},
  {q:"A resident wants to prescribe an expectorant for a patient with acute bronchitis. What does the AAFP say?", lvl:4, opts:["Expectorants are grade A recommended for productive bronchitis", "Expectorants are on the should not be used list for bronchitis-related symptoms", "Expectorants may be used only in patients over six years", "Expectorants are preferred to antitussives in this setting"], a:1, r:"**Expectorants** are among those that should not be used to manage bronchitis-related symptoms (Sec. XIX)."},
  {q:"A patient asks for an over the counter drink for his bronchitis cough. Which has AAFP support?", lvl:4, opts:["A guaifenesin containing expectorant syrup bought over the counter", "Medicinal or herbal preparations of dark honey", "A nebulized plain normal saline solution", "An oral decongestant with an antihistamine"], a:1, r:"**Medicinal or herbal preparations of dark honey** may be considered for bronchitis related symptoms (Sec. XIX)."},
  {q:"After reviewing the SORT grades, a student concludes the guidance is worthless. How do you correct this?", lvl:4, opts:["The grades are assigned more or less at random and carry no information", "Grade B and grade C recommendations are legally binding upon clinical practice", "The grades show the evidence is limited, not that the recommendations should be discarded", "The grading system applies only to the pharmacological treatments listed"], a:2, r:"The lecturer's point is that most of the gradings are B and C, which shows there is not much evidence about its treatment, not that guidance is useless (Sec. XIX)."}
  ]}
  ],
  match: [
  {key:"m1", label:"Mucoactive classes", pairs:[
    ["Induces discharge or expulsion of mucus","Expectorant"],
    ["Decreases mucus viscosity","Mucolytic"],
    ["Increases mucociliary clearance by acting on the cilia","Mucokinetic"],
    ["Regulates secretion or interferes with the DNA and F-actin network","Mucoregulator"],
    ["Depolymerizes mucin glycoproteins","Classic mucolytic"],
    ["Depolymerizes DNA and F-actin networks of pus","Peptide mucolytic"]
  ]},
  {key:"m2", label:"Drug to class", pairs:[
    ["Guaifenesin","Expectorant"],
    ["N-acetylcysteine","Classic mucolytic"],
    ["Dornase alfa","Peptide mucolytic"],
    ["Ambroxol","Mucokinetic"],
    ["Carbocysteine","Mucoregulator"],
    ["Hypertonic saline","Expectorant"]
  ]},
  {key:"m3", label:"Antitussives", pairs:[
    ["Natural opioid from the poppy plant","Codeine"],
    ["Nonopioid D-isomer of levorphanol","Dextromethorphan"],
    ["Unrelated to opium alkaloids, onset thirty minutes","Butamirate citrate"],
    ["Non-opioid peripheral agent inhibiting C-fibers","Levodropropizine"],
    ["Combined in lozenges with benzocaine","Dextromethorphan"],
    ["Overdose gives respiratory depression, miosis and coma","Codeine"]
  ]},
  {key:"m4", label:"Decongestants", pairs:[
    ["Selective alpha-1 agonist also used as a mydriatic","Phenylephrine"],
    ["Long-acting alpha agonist with alpha-2A affinity","Oxymetazoline"],
    ["Alpha and beta agonist discouraged by the FDA in 2000","Phenylpropanolamine"],
    ["Stereoisomer of ephedrine with more CNS stimulation","Pseudoephedrine"],
    ["Causes hypotension in large doses, clonidine-like","Oxymetazoline"],
    ["Also used as an appetite suppressant","Phenylpropanolamine"]
  ]},
  {key:"m5", label:"Numbers", pairs:[
    ["Acute cough duration","Under three weeks"],
    ["Chronic cough duration","Three to eight weeks or longer"],
    ["Bronchoprovocation criterion","Fifteen percent change in FEV1"],
    ["Bronchodilator challenge criterion","Twenty percent change in FEV1"],
    ["FDA age limit for cough and cold drugs","Under two years"],
    ["Maximum days for a topical decongestant","Three days"]
  ]},
  {key:"m6", label:"Doses and concentrations", pairs:[
    ["Guaifenesin immediate release","Two hundred to four hundred milligrams every four hours"],
    ["Guaifenesin extended release","Six hundred to twelve hundred milligrams every twelve hours"],
    ["Hypertonic saline","Three, four or seven percent"],
    ["Plain normal saline","Zero point nine percent"],
    ["Dextromethorphan hallucinogenic threshold","Two milligrams per kilogram"],
    ["Procaterol duration of action","Eight to twelve hours"]
  ]},
  {key:"m7", label:"The cough reflex arc", pairs:[
    ["Afferent limb","The vagus nerve"],
    ["Cough center","Medulla, nucleus tractus solitarius"],
    ["Efferent to the larynx, trachea and bronchi","The vagus nerve"],
    ["Efferent to the diaphragm","The phrenic nerve"],
    ["Efferent to the expiratory muscles","The spinal motor nerves"],
    ["Modulation of the center","The CNS cortex"]
  ]},
  {key:"m8", label:"Origins and names", pairs:[
    ["Glyceryl guaiacolate","Guaifenesin"],
    ["S-carboxymethylcysteine","Carbocysteine"],
    ["Active metabolite of bromhexine","Ambroxol"],
    ["Chief alkaloid of Adhatoda vasica","Vasicine"],
    ["Local name for steam inhalation","Tuob"],
    ["Common term for laryngotracheobronchitis","Croup"]
  ]},
  {key:"m9", label:"Evidence and guidelines", pairs:[
    ["Consistent, good quality patient-oriented evidence","SORT grade A"],
    ["Inconsistent or limited quality patient-oriented evidence","SORT grade B"],
    ["Consensus, usual practice or expert opinion","SORT grade C"],
    ["No better than placebo in 140 Indonesian children","Erdosteine"],
    ["Beat central antitussives in the 2015 meta-analysis","Levodropropizine"],
    ["No formal meta-analysis exists and benefit called marginal","N-acetylcysteine"]
  ]},
  {key:"m10", label:"Combination products", pairs:[
    ["Dextromethorphan plus phenylpropanolamine","Tuseran"],
    ["Dextromethorphan plus guaifenesin","Robitussin"],
    ["Guaifenesin plus a short-acting beta-2 agonist","The local salbutamol combination"],
    ["Ipratropium plus a short-acting beta-2 agonist","The local nebule combination"],
    ["Dextromethorphan plus a local anaesthetic","The benzocaine lozenge"],
    ["An antihistamine plus a decongestant","The usual cold preparation"]
  ]},
  {key:"m11", label:"Antihistamine generations", pairs:[
    ["Chlorpheniramine","First generation"],
    ["Brompheniramine","First generation"],
    ["Clemastine","First generation"],
    ["Triprolidine","First generation"],
    ["Cetirizine","Second generation"],
    ["Loratadine","Second generation"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m29", value:{title:"M29 Summary Tables", tables:[
 {title:"Rhinitis at a glance", head:["Item","Detail"], rows:[
  ["Definition","Inflammation of the membranes lining the nose"],
  ["Features","Nasal congestion, rhinorrhea, sneezing, itching, postnasal drainage"],
  ["Causes","Infectious, allergic, non-allergic, hormonal, environmental or other"],
  ["Burden","Morbidity, medical treatment costs, lost school days"],
  ["Treatment hazard","First generation antihistamines sedate and may affect school performance"],
  ["Why it matters","Important in asthma, sinusitis and chronic otitis media"]
 ]},
 {title:"Cough, acute versus chronic", head:["","Acute","Chronic"], rows:[
  ["Duration","Under `3` weeks","`3` to `8` weeks or longer"],
  ["Usual cause","The common cold","Single or multifactorial conditions"],
  ["Leading causes","Rhinovirus, coronavirus, RSV, parainfluenza","Postnasal drip syndrome, asthma, GERD in nonsmokers"],
  ["Unidentified viruses","`20` to `30%`","Not applicable"],
  ["Treatment","Symptomatic and supportive","Directed at the underlying condition"],
  ["Overlap","They are not mutually exclusive","They are not mutually exclusive"]
 ]},
 {title:"Diagnostic tests for chronic cough", head:["Test","Target"], rows:[
  ["CBC","General screen"],
  ["Chest and paranasal films","Sinusitis, cystic fibrosis"],
  ["Mantoux or PPD, or IGRA","Tuberculosis"],
  ["Sputum examination","Organisms and cells"],
  ["Pulmonary function tests","Restrictive fibrosis, obstructive asthma and COPD"],
  ["Bronchoprovocation","Asthma, at a `15%` change in FEV1"],
  ["Bronchodilator challenge","Reversibility, at a `20%` change in FEV1"],
  ["Allergen skin test","Asthma, with spirometry"],
  ["Bronchoscopy","Direct airway visualization"],
  ["Immunocompetence studies","Immune defect"],
  ["Barium swallow","Reflux in adults, congenital anomalies in babies"]
 ]},
 {title:"Cough and cold preparations: the cautions", head:["Issue","Detail"], rows:[
  ["Availability","Non-prescription, over the counter"],
  ["Interaction","May worsen existing conditions or interact with prescription drugs"],
  ["Common ingredient","Sympathomimetics"],
  ["Caution in","Type 1 DM, hypertension, angina, hyperthyroidism"],
  ["Abuse examples","Phenylpropanolamine and dextromethorphan"],
  ["FDA limit","Not in infants and children under `2` years"],
  ["Overdose events","Arrhythmias, hallucinations, encephalopathy"]
 ]},
 {title:"The four mucoactive groups", head:["Group","Mechanism","Examples"], rows:[
  ["Expectorants","Induce expulsion of mucus; need a cough or sneeze","Guaifenesin, hypertonic saline"],
  ["Mucolytics","Decrease mucus viscosity","N-acetylcysteine, erdosteine, dornase alfa"],
  ["Mucokinetics","Act on the cilia; cough clearance promoters","Ambroxol, bronchodilators"],
  ["Mucoregulators","Regulate secretion or the DNA and F-actin network","Anticholinergics, glucocorticoids, macrolides, carbocysteine"]
 ]},
 {title:"Guaifenesin", head:["Item","Detail"], rows:[
  ["Other name","Glyceryl guaiacolate"],
  ["Action","No mucolytic action; may reduce bronchial sputum surface tension"],
  ["Not shown","No antiseptic or antitussive effect"],
  ["Extra action","Stimulates the cholinergic pathway and submucosal gland secretion"],
  ["Immediate release","`200` to `400 mg` every `4 hours`"],
  ["Extended release","`600` to `1200 mg` every `12 hours`"],
  ["Standing","The only OTC expectorant the FDA recognizes as safe and effective"],
  ["Evidence","Not shown clinically effective in randomized controlled trials"],
  ["Local combination","With salbutamol"],
  ["Adverse effects","Mild and infrequent nausea and vomiting"]
 ]},
 {title:"Hypertonic versus normal saline", head:["","Hypertonic","Normal"], rows:[
  ["Concentration","`3%`, `4%` or `7%`","`0.9%`"],
  ["Tonicity","Hypertonic","Isotonic"],
  ["Mechanism","Osmotic increase in airway surface liquid","None demonstrated"],
  ["Cystic fibrosis","Improves pulmonary function long term","No benefit shown"],
  ["Bronchiolitis","Effective","Not stated"],
  ["Sputum induction","Extremely useful","Not stated"],
  ["Common cold","Still questionable","No evidence of clinical benefit"]
 ]},
 {title:"N-acetylcysteine", head:["Item","Detail"], rows:[
  ["Mucolytic action","Breaks disulphide bonds packing the mucin molecule"],
  ["Antioxidant action","Stimulates glutathione synthesis, acting indirectly"],
  ["Antidote use","Prevents the hepatotoxic effects of paracetamol overdose"],
  ["Clinical use","COPD and cystic fibrosis"],
  ["Routes","Oral or aerosol; syrup, granules, effervescent tablet"],
  ["Inhalation adverse effects","Bronchospasm, coughing, rhinorrhea, especially in asthma"],
  ["Evidence","No formal meta-analysis; many specialists call the benefit marginal"]
 ]},
 {title:"Erdosteine", head:["Item","Detail"], rows:[
  ["Action one","Increases mucociliary clearance"],
  ["Action two","Acts as an antioxidant"],
  ["Action three","Prevents bacterial adhesion"],
  ["Trial","`140` children, Indonesia `2011`"],
  ["Result","No significant difference versus placebo in acute cough"],
  ["Conclusion","Not more effective than placebo; future trials needed"]
 ]},
 {title:"Ambroxol and its lineage", head:["Item","Detail"], rows:[
  ["What it is","Active metabolite of bromhexine"],
  ["Parent chemistry","Bromhexine is related to vasicine"],
  ["Vasicine","Alkaloid of Adhatoda vasica, used in ancient India"],
  ["Bromhexine history","Europe, `1970s`, for mild respiratory illness"],
  ["Superiority","Ambroxol better in pharmacokinetics and efficacy"],
  ["Actions","Secretolytic and secretomotoric"],
  ["Also","Stimulates surfactant; normalizes viscosity in viscid secretions"],
  ["Review findings","Mucus clearance, anti-inflammatory, antioxidant, local anaesthetic"]
 ]},
 {title:"The four mucoregulators", head:["Group","Action"], rows:[
  ["Anticholinergics","Block parasympathetic activity, reducing mucus secretion"],
  ["Glucocorticoids","Anti-inflammatory; improve mucociliary clearance"],
  ["Macrolides","Muco-active in chronic inflammatory disorders; mechanism unclear"],
  ["Carbocysteine","Resets the glycoprotein balance in bronchial mucus"]
 ]},
 {title:"Carbocysteine", head:["Item","Detail"], rows:[
  ["Chemical name","S-carboxymethylcysteine"],
  ["Standing","Most prescribed muco-active agent for long term COPD in the UK"],
  ["Glycoprotein effect","Increases sialomucins, decreases fucomucins"],
  ["Proposed enzyme","Intracellular stimulation of sialyl transferase"],
  ["Contrast with NAC","Does not act directly on mucus structure"],
  ["Animal data","Increases chloride transport across the airway epithelium"],
  ["Other properties","Anti-inflammatory and antioxidant, under investigation"]
 ]},
 {title:"Aerosols", head:["Aerosol","Key point"], rows:[
  ["Bland aerosols generally","Stimulate sputum production and productive coughing"],
  ["Saline","Little benefit compared with hypertonic saline in cystic fibrosis"],
  ["Water, or Tuob","Obsolete; no demonstrated benefit; burn hazard; nasopharyngeal penetration only"],
  ["Ipratropium bromide","Inhaled muscarinic antagonist; thins and dries secretions; local nebules with a SABA"],
  ["Salbutamol","Listed as an aerosol; a short-acting beta-2 agonist"]
 ]},
 {title:"Acute bronchitis", head:["Item","Detail"], rows:[
  ["Epithelium","Damage to the cellular lining, sloughing of superficial cells"],
  ["Consequence","Transient airway obstruction and bronchial hyperresponsiveness"],
  ["Course","Resolves in `1` to `2` weeks, can last `8` weeks"],
  ["Antibiotics","Not routinely indicated, since usually viral"],
  ["Croup contrast","Laryngotracheobronchitis, viral, upper airway obstruction, stridor"]
 ]},
 {title:"AAFP and ACCP recommendations", head:["Point","AAFP","ACCP"], rows:[
  ["Antibiotics","Not routinely used","Routine treatment not justified"],
  ["Beta-2 agonists","Only with wheezing","Not routinely unless wheeze present"],
  ["Antitussives","Occasionally helpful; not under `6` years","Occasionally helpful for short-term relief"],
  ["Mucoactive agents","No consistent favorable effect of mucolytics","No consistent favorable effect of mucokinetics"],
  ["Also considered","Inhaled steroids, echinacea, pelargonium, dark honey","Not listed"],
  ["Should not be used","Expectorants; beta agonists without wheeze","Not listed separately"]
 ]},
 {title:"SORT evidence grades", head:["Grade","Meaning"], rows:[
  ["A","Consistent, evidence-based, recommended; good quality patient-oriented evidence"],
  ["B","Inconsistent; limited quality patient-oriented evidence"],
  ["C","Consensus, disease-oriented evidence, usual practice, expert opinion, case series"],
  ["Observation","Most cough and cold gradings are B and C"]
 ]},
 {title:"Table No. 1 Beta 2 adrenergic agonists", head:["Onset","Short-acting","Long-acting"], rows:[
  ["Rapid","Fenoterol, pirbuterol, procaterol, salbutamol, terbutaline","Formoterol"],
  ["Slow","None listed","Salmeterol"]
 ]},
 {title:"The cough reflex arc", head:["Stage","Structure"], rows:[
  ["Receptors","Nose, sinuses, larynx and suprapharyngeal area, tracheobronchial tree, auditory canal and tympanic membrane, pleura, pericardium, diaphragm, esophagus, stomach"],
  ["Triggers","Mechanical, chemical or thermal"],
  ["Afferent","Vagus nerve, CN X"],
  ["Center","Medulla, nucleus tractus solitarius, modulated at the cortex"],
  ["Efferents","Vagus, phrenic, spinal motor"],
  ["Effectors","Larynx, trachea and bronchi; diaphragm; expiratory muscles"]
 ]},
 {title:"The four antitussives compared", head:["","Codeine","Dextromethorphan","Butamirate","Levodropropizine"], rows:[
  ["Site","Central","Central","Central","Peripheral"],
  ["Class","Natural opioid","Nonopioid D-isomer of levorphanol","Unrelated to opium alkaloids","Non-opioid"],
  ["Potency","Reference","Half of codeine","Not stated","Not stated"],
  ["Extra actions","Analgesia from the morphine metabolite","Combined with benzocaine","Anticholinergic, bronchospasmolytic, lowers airway resistance","Inhibits C-fiber release"],
  ["Onset","Not stated","Not stated","`30 minutes`","Not stated"],
  ["Toxicity","Respiratory depression, miosis, coma","Hypotension, rare coma, hallucinogenic above `2 mg/kg`","Not described","Not described"]
 ]},
 {title:"Nasal decongestants, topical versus oral", head:["","Topical","Oral"], rows:[
  ["Rebound","More likely, hyperemia","Less likely"],
  ["Ischemic risk","Repeated high concentration use, alpha-2 nutrient arteries","Not described"],
  ["Systemic effect","Less","More"],
  ["Duration","Short, maximum `3` days","Prolonged"],
  ["Side effects","Tachycardia, headache, sweating, nervousness, pallor, tremor, insomnia","Nervousness, excitability, restlessness, insomnia"]
 ]},
 {title:"The individual decongestants", head:["Drug","Receptor profile","Key point"], rows:[
  ["Phenylephrine","Direct selective alpha-1","Has replaced PPA; also a mydriatic"],
  ["Oxymetazoline","Direct alpha agonist, long-acting, alpha-2A affinity","Large doses give hypotension, clonidine-like"],
  ["Phenylpropanolamine","Alpha and beta agonist, also releases NE","FDA discouraged `2000`, hemorrhagic stroke in women; appetite suppressant"],
  ["Pseudoephedrine","Mixed-acting, alpha and beta, releases NE","More CNS stimulation; largely replaced by phenylephrine"]
 ]},
 {title:"Antihistamines in cold preparations", head:["","First generation","Second generation"], rows:[
  ["Examples","Chlorpheniramine, brompheniramine, clemastine, triprolidine","Cetirizine, levocetirizine, loratadine"],
  ["Sedation","Sedating","Non-sedating"],
  ["Anticholinergic activity","Greater","Less"],
  ["Use for colds","Usual","Not typical"],
  ["Cough suppression","More effective for URI-induced cough","Less effective"],
  ["Mechanism offered","Opposes pro-secretory muscarinic action; central H1 and M1 action","Not described"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
