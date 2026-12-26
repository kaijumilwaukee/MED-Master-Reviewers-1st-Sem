// PHARM20 1st Sem Finals · M27 Drugs Used in Asthma
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m27", short: "M27 · Drugs Used in Asthma",
  meta: "Module 27 · Dr. Angeli Cabangcalan · October 15, 2026",
  look: "vivid", sections: [

  {id:"m27-s1", num:"I", title:"Orientation: What This Module Covers", look:"plain", blocks:[
    {t:"prose", text:"**Asthma** is an episodic narrowing of the airway walls caused by an underlying chronic inflammatory disorder. This module is built around a single paediatric case that runs the whole length of the trans, with six queries posed at the points where a real decision has to be made. The drugs divide into **relievers**, which reverse bronchospasm now, and **controllers**, which reduce inflammation so that the attacks become fewer. Keeping that distinction clear is the single most useful thing to carry out of the module."},
    {t:"key", label:"How the trans is organised", items:[
      "**I. Asthma**: the definition, the pathophysiology of allergic airway inflammation, and the clinical case with its diagnosis.",
      "**II. Bronchodilators**: the adrenergic receptor agonists, both nonselective and the selective beta-2 agonists (short-acting and long-acting), the anticholinergic agents, and the methylxanthines.",
      "**III. Glucocorticoids**: inhaled and systemic, with their adverse effects.",
      "**IV. Leukotriene pathway inhibitors**: the receptor antagonists, the synthesis inhibitors, and their adverse effects.",
      "**V. Biologic therapy**: anti-IgE therapy with omalizumab, and the anti-IL-5 and anti-IL-4 agents.",
      "**VI. Acute asthma exacerbation management**: bronchodilator therapy, corticosteroid therapy and oxygen therapy.",
      "**VII. Drug delivery devices**: nebulization, the metered-dose inhaler, and spacer devices."
    ]},
    {t:"table", title:"The trans legend, mapped to this reviewer's pills", head:["Trans icon","Meaning","Pill used here"], rows:[
      ["Brain","Must Know","{MK}"],
      ["Notepad","Old Transes","{OT}"],
      ["Book","Book","{BK}"],
      ["Star","Highlighted","{HL}"]
    ]},
    {t:"table", title:"Spelling in the trans, and the standard form", head:["As printed in the trans","Standard form","Note"], rows:[
      ["Subutamol","Salbutamol","In the past medical history of the case."],
      ["Guiafenesin","Guaifenesin","Given with salbutamol in the case."],
      ["rhinorrea","rhinorrhea","In the physical examination."],
      ["Ciclesodine","Ciclesonide","In the list of additional inhaled corticosteroids; spelled correctly elsewhere."],
      ["Betamethasone as an inhaled corticosteroid","Beclomethasone is the usual inhaled agent","The trans lists betamethasone among the inhaled corticosteroids and separately in the equivalence table."],
      ["Mia","Maya","Query 6 calls the patient Mia; it is the same child."],
      ["Methylprednisolon e","Methylprednisolone","A line break inside the equivalence table."],
      ["PGF2a","Prostaglandin F2 alpha","In the anticholinergic agents section."],
      ["5-HT","Serotonin","In the anticholinergic agents section."]
    ]},
    {t:"table", title:"Shorthand and abbreviations used in the trans", head:["As written","What it means"], rows:[
      ["SABA and LABA","Short-acting and long-acting beta-2 agonist"],
      ["ICS","Inhaled corticosteroid"],
      ["MDI","Metered-dose inhaler"],
      ["LTRA","Leukotriene receptor antagonist"],
      ["CysLT","Cysteinyl leukotriene"],
      ["GINA","Global Initiative for Asthma"],
      ["PRN","As needed"],
      ["PE, RR, HR, T","Physical examination, respiratory rate, heart rate, temperature"],
      ["HEENT","Head, eyes, ears, nose and throat"],
      ["ER","Emergency room"],
      ["NOD","Nurse on duty"],
      ["O2 sats","Oxygen saturation"],
      ["q 20 mins and q 6 h","Every twenty minutes and every six hours"],
      ["OD and BID","Once daily and twice daily"],
      ["PO, IV, IM, SC","By mouth, intravenous, intramuscular, subcutaneous"],
      ["HPA axis","Hypothalamic pituitary adrenal axis"],
      ["COPD","Chronic obstructive pulmonary disease"],
      ["AC and PDE","Adenylyl cyclase and phosphodiesterase"],
      ["cAMP and cGMP","Cyclic AMP and cyclic GMP"],
      ["NT and NS","Neurotransmitter and nervous system"],
      ["ACh","Acetylcholine"],
      ["mcg and ug","Microgram"],
      ["DOC","Drug of choice"],
      ["yo","Years old"]
    ]},
    {t:"note", tone:"teal", title:"Source note", text:"Built from our batch's trans for Module 27, Pharmacology, Dr. Angeli Cabangcalan, October 15, 2026. The trans cites notes from the discussion by Dr. Cabangcalan, and takes the glucocorticoid equivalence values from The Philippine Consensus for the Management of Childhood Asthma. Figures keep the trans's own numbering, and their captions sit below the images."}
  ]},

  {id:"m27-s2", num:"II", title:"Case 1: Maya, Six Years Old", look:"plain", blocks:[
    {t:"case", label:"Case", prompt:"Maya, 6 years old, is brought to the emergency room for difficulty breathing. Past medical history: at `8 months` old she had one episode of fast breathing and audible wheezes during a bout of cough and colds, treated with salbutamol and guaifenesin; `5 months` ago she had another episode of cough and the doctor she consulted said she had wheezing, and she was given procaterol syrup for `5` days; for the past month she has had nocturnal coughing and sometimes audible wheezing more than twice a week, which would sometimes wake her. Family history: her mother has allergic rhinitis and her father had bronchial asthma as a child. History of present illness: `3` days before, sneezing, clear nasal discharge and undocumented low-grade fever; `2` days before, cough and nasal congestion; `1` day before admission the symptoms persisted and she became short of breath and could not sleep for coughing. Physical examination: ambulatory, in mild respiratory distress, respiratory rate `38` per minute, heart rate `140` per minute, temperature `38` degrees Celsius, weight `35 kg`, height `110 cm`, pink lips with clear rhinorrhea and alar flaring, and on the chest intercostal retractions with bilateral wheezes."},
    {t:"table", title:"Query 1: What is the most probable diagnosis?", head:["Option","Why the trans accepts or rejects it"], rows:[
      ["A. Acute bronchitis","Usually inflammation of the bronchial tubes, often following or exacerbated by a viral upper respiratory tract infection, but with this history it would not explain the recurrent symptoms."],
      ["B. Bronchiolitis","The age group is usually infants around `2` years old or younger, that is younger than Maya. The presentation is the same, with wheezing, shortness of breath and asthma-like symptoms, but it is not usually recurrent."],
      ["C. Asthma","The answer. The recurrence, the nocturnal symptoms more than twice a week, and the family history of atopy together make asthma the most probable diagnosis."],
      ["D. Influenza","Usually presents with fever, body aches and more systemic symptoms. It has respiratory symptoms and can even induce an asthma attack, so it cannot be excluded with certainty, but it does not explain the pattern."]
    ]},
    {t:"key", label:"What in this history points at asthma rather than a single infection", items:[
      "**Recurrence**: three separate episodes of wheezing across five years, each with a respiratory trigger.",
      "**Nocturnal symptoms more than twice a week** for a month, waking her from sleep, which is the hallmark of poor control.",
      "**A family history of atopy** on both sides: allergic rhinitis in the mother and childhood bronchial asthma in the father.",
      "**Reversible airway narrowing**: the earlier episodes responded to salbutamol and to procaterol, both beta-2 agonists.",
      "Bilateral wheezes with intercostal retractions and alar flaring, which are signs of expiratory airflow obstruction with increased work of breathing."
    ]}
  ]},

  {id:"m27-s3", num:"III", title:"Asthma as an Inflammatory Illness", look:"plain", blocks:[
    {t:"key", label:"The definition the trans gives", items:[
      "An episodic narrowing of airway walls thought to be caused by an underlying **chronic inflammatory disorder**.",
      "Asthma is a **heterogeneous** disease, with many variations, usually characterised by **chronic airway inflammation**.",
      "**Not all asthma is allergic**, although the allergic form is the most common type."
    ]},
    {t:"figure", slot:"m27-f1", num:"Figure No. 1", caption:"Simplified view of allergic inflammation in the airways, with the lumen above and the airway wall below."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Allergens enter the lumen", sub:"The airway lumen is shown above and the wall below"},
      {t:"IgE on inflammatory cells is engaged", sub:"IgE bound to mast cells and other inflammatory cells interacts with the allergen"},
      {t:"The inflammatory cascade is initiated", sub:"Growth and behaviour of various cell types in the airway wall are influenced"},
      {t:"Mediators are released", sub:"Prostaglandins, histamine and others influence the anatomy and growth of airway cells"},
      {t:"Structural and vascular change", sub:"Plasma leakage, edema, vasodilation and angiogenesis, with activation of parasympathetic and sensory nerves"},
      {t:"Variable airflow obstruction", sub:"With airway hyperresponsiveness to various stimuli"},
      {t:"Symptoms", sub:"Coughing, wheezing, chest tightness and shortness of breath"}
    ]},
    {t:"ai", title:"See AI explanation: why asthma is called reversible but still damages the airway", items:[
      {p:"The trans states that asthma is episodic narrowing on a background of chronic inflammation, and that the inflammatory mediators influence the growth and anatomy of airway cells. The reasoning below is added here to join those two statements together."},
      {h:"Two processes on two timescales"},
      {why:[
        {icon:"1", tone:"teal", title:"The acute narrowing is muscle, and it reverses", text:"Bronchial smooth muscle contracts within minutes and relaxes within minutes of a beta-2 agonist.", why:"This is why a SABA gives relief in `1` to `5` minutes and why reversibility is part of the clinical definition of asthma."},
        {icon:"2", tone:"orange", title:"The chronic process is inflammation, and it does not", text:"Eosinophils, lymphocytes and mast cells infiltrate the wall continuously between attacks.", why:"A bronchodilator does nothing to this, which is exactly why the trans insists that consistent reliever use is a signal to start a controller."},
        {icon:"3", tone:"red", title:"Sustained inflammation remodels the wall", text:"Figure No. 1 shows subepithelial fibrosis, epithelial shedding, mucous gland hyperplasia and angiogenesis.", why:"Remodelling makes the narrowing progressively less reversible, which is the long-term argument for inhaled corticosteroids rather than reliever therapy alone."},
        {icon:"4", tone:"violet", title:"This is why the controller is the drug of choice for asthma control", text:"Only the anti-inflammatory drugs act on the process that drives the disease.", why:"The summary section of the trans makes exactly this point: inhaled glucocorticoids quell bronchial inflammation to reduce the severity and frequency of attacks."}
      ]}
    ]}
  ]},

  {id:"m27-s4", num:"IV", title:"How the Bronchodilator Drugs Work", look:"plain", blocks:[
    {t:"figure", slot:"m27-f2", num:"Figure No. 2", caption:"Drugs with action on bronchial smooth muscle: beta agonists and theophylline raise cyclic AMP, while muscarinic and adenosine antagonists oppose bronchoconstriction."},
    {t:"key", label:"The one idea behind the whole bronchodilator group", items:[
      "**Bronchodilation is promoted by cyclic AMP**.",
      "Cyclic AMP can be raised by **beta-adrenoceptor agonists**, which increase the rate of its synthesis by adenylyl cyclase.",
      "It can also be raised by **phosphodiesterase inhibitors such as theophylline**, which slow the rate of its degradation.",
      "**Bronchoconstriction can be inhibited** by muscarinic antagonists, and possibly by adenosine antagonists."
    ]},
    {t:"table", title:"Where each bronchodilator sits on Figure No. 2", head:["Drug group","Point of action","Net effect on bronchial tone"], rows:[
      ["Beta agonists","Stimulate adenylyl cyclase, so ATP becomes cyclic AMP faster","Lowered, giving bronchodilation"],
      ["Theophylline","Inhibits phosphodiesterase, so cyclic AMP is broken down to AMP more slowly","Lowered, giving bronchodilation"],
      ["Muscarinic antagonists","Block acetylcholine at the muscarinic receptor","Prevent the rise in tone that acetylcholine would cause"],
      ["Adenosine antagonists","Block adenosine, which is itself a bronchoconstrictor in asthmatics","Prevent the rise in tone that adenosine would cause"]
    ]}
  ]},

  {id:"m27-s5", num:"V", title:"Adrenergic Receptor Agonists: The Class", look:"plain", blocks:[
    {t:"prose", text:"The adrenergic receptor agonists are **sympathomimetic agents**, and they divide into **nonselective** agents, which bind adrenergic receptors other than beta-2, and **selective** beta-2 agents, which are the ones actually used in asthma."},
    {t:"key", label:"Mechanism of action", items:[
      "**Main mechanism**: they bind beta receptors on airway smooth muscle cells, stimulate adenylyl cyclase, increase cyclic AMP from the breakdown of ATP, and so relax airway smooth muscle.",
      "**Second mechanism**: they increase the conductance of calcium-sensitive potassium channels, which hyperpolarises the membrane and relaxes the muscle.",
      "**Anti-inflammatory component**: they bind beta receptors on mast cells, basophils, eosinophils, neutrophils and lymphocytes, inhibiting the release of inflammatory mediators and cytokines."
    ]},
    {t:"case", label:"Query 2", prompt:"You were a clinical clerk on duty at the emergency room, and your resident and intern went for a quick trip to Starbucks. What drug would you give Maya? A. Terbutaline, B. Salbutamol, C. Epinephrine, D. Ipratropium. The trans accepts A, B or C, because all three are adrenergic receptor agonists."}
  ]},

  {id:"m27-s6", num:"VI", title:"Nonselective Adrenergic Agonists", look:"plain", blocks:[
    {t:"key", label:"Why the class is of limited use", items:[
      "They are **usually less important in asthma**.",
      "Being nonselective, they **bind adrenergic receptors other than beta-2** and produce other, usually undesirable, effects.",
      "The clearest example is increasing the rate and force of cardiac contraction, which is mediated by beta-1 receptors."
    ]},
    {t:"table", title:"Epinephrine", head:["Point","Detail"], rows:[
      ["Receptors","Binds all adrenergic receptors, stimulating alpha, beta-1 and beta-2"],
      ["Route","As an aerosol or subcutaneously"],
      ["Speed","Rapidly acting, with maximum bronchodilation within `15 minutes` after inhalation"],
      ["Duration","Lasts `60` to `90 minutes`"],
      ["Undesirable effects","Tachycardia, arrhythmia and worsening angina pectoris"]
    ]},
    {t:"table", title:"Isoproterenol", head:["Point","Detail"], rows:[
      ["What it is","A potent nonselective beta-1 and beta-2 bronchodilator"],
      ["Dose","Inhalation of `80` to `120 mcg` as an aerosol"],
      ["Onset and duration","Maximal bronchodilation in `5 minutes`, duration `60` to `90 minutes`"],
      ["Historical problem","Increased mortality in the United Kingdom in the `1960s` due to cardiac dysrhythmias"],
      ["Status","Now rarely used for asthma, effectively obsolete"]
    ]},
    {t:"table", title:"Ephedrine", head:["Point","Detail"], rows:[
      ["Compared with epinephrine","Longer duration, oral activity, much lower potency, and pronounced central effects"],
      ["History","Used in China long before its introduction into Western medicine"],
      ["Status","Rarely used in asthma, because more efficacious beta-2 selective agonists are available"]
    ]}
  ]},

  {id:"m27-s7", num:"VII", title:"Short-Acting Beta-2 Agonists", look:"plain", blocks:[
    {t:"key", label:"What defines the selective agonists", items:[
      "They are **selective for the beta-2 receptor subtype**.",
      "They are either **short-acting**, for immediate symptomatic relief, or **long-acting**, for prophylactic control as an add-on to inhaled steroids.",
      "Both work by **direct relaxation of airway smooth muscle**, giving bronchodilation."
    ]},
    {t:"key", label:"Short-acting beta-2 agonists in use", items:[
      "They are the most effective drugs in relaxing airway smooth muscle and reversing bronchoconstriction.",
      "They are the drug of choice for rapid symptomatic relief of dyspnea in asthmatic bronchoconstriction.",
      "They are **prescribed on a PRN basis**, that is as needed rather than on a schedule.",
      "The members named are **salbutamol**, also called albuterol and the most common one available, **terbutaline**, sold as Bricanyl or Pulmoxcel, **levalbuterol**, **metaproterenol** and **pirbuterol**."
    ]},
    {t:"note", tone:"red", title:"The reliever and controller rule", text:"The lecturer puts it directly: we have to educate our patients that there are two kinds of anti-asthma drug, the reliever and the controller, and if there is consistent use of the reliever, we have to start a controller. Frequent reliever use is not a sign that the reliever is working, it is a sign that the underlying inflammation is untreated."},
    {t:"table", title:"Inhaled versus oral short-acting beta-2 agonist", head:["Property","Inhaled","Oral"], rows:[
      ["Onset of action","`1` to `5 minutes`","`30 minutes`"],
      ["Peak","`60 minutes`","`2` to `3 hours`"],
      ["Duration","Bronchodilation for `4` to `6 hours`","Somewhat longer, for example oral terbutaline `4` to `8 hours`"],
      ["Delivery","Topical delivery to the airway","Systemic"],
      ["Adverse effects","Relatively few at recommended doses","Tremulousness, muscle cramps, arrhythmias, metabolic disturbances"],
      ["Why the difference","The inhaled fraction does not pass through hepatic first-pass metabolism","Adverse systemic effects are more common in adults"]
    ]},
    {t:"note", tone:"teal", title:"An extra route for terbutaline", text:"Terbutaline can also be given subcutaneously, intravenously and intramuscularly, which is what separates it from the other short-acting agents when a child cannot take an inhaled dose."}
  ]},

  {id:"m27-s8", num:"VIII", title:"Long-Acting Beta-2 Agonists and Tachyphylaxis", look:"plain", blocks:[
    {t:"key", label:"Long-acting beta-2 agonists", items:[
      "The members are **salmeterol, formoterol, fenoterol and clenbuterol**.",
      "They have **high selectivity for beta-2 receptors**.",
      "They give a **longer duration of bronchodilation**, about `12 hours`.",
      "Their **high lipophilicity** gives slow dissociation from the receptor environment.",
      "They are used for asthma control together with an inhaled corticosteroid.",
      "They have **no anti-inflammatory action**, and so are never used as monotherapy."
    ]},
    {t:"table", title:"Tachyphylaxis with chronic treatment", head:["Point","Detail"], rows:[
      ["What it is","Receptor desensitization, that is a diminished effect over time"],
      ["Cause","Long-term use of short-acting or long-acting beta-2 agonists"],
      ["Where it occurs","Beta-2 receptors on bronchial smooth muscle become relatively resistant"],
      ["Where it occurs rapidly","In the receptors of mast cells and lymphocytes, following exposure"],
      ["What that explains","The sparse anti-inflammatory action of the short-acting and long-acting beta-2 agonists"]
    ]},
    {t:"note", tone:"orange", title:"Why a LABA is never given alone", text:"Two facts in this section combine into the rule. The beta receptors on mast cells and lymphocytes desensitise rapidly, so whatever anti-inflammatory effect the drug had fades, while the bronchodilator effect on smooth muscle persists. A patient on a LABA alone therefore feels well while the inflammation worsens unopposed, and arrives with a severe attack having had no warning symptoms."}
  ]},

  {id:"m27-s9", num:"IX", title:"Drug Delivery: Where an Inhaled Dose Actually Goes", look:"plain", blocks:[
    {t:"figure", slot:"m27-f3", num:"Figure No. 3", caption:"Schematic representation of the disposition of inhaled drugs: mouth deposition and swallowing, lung absorption, hepatic first-pass inactivation, and gut absorption."},
    {t:"key", label:"What Figure No. 3 is showing", items:[
      "For any inhaled drug the ideal is a high concentration in the lungs with minimal systemic delivery, which applies to steroids as well as to adrenergic agonists.",
      "Even under optimal conditions only `2%` to `10%` of the aerosolized drug is deposited in the lungs.",
      "**Most of the remainder is swallowed**, with a small amount absorbed in the lungs and eventually entering the bloodstream.",
      "To minimise side effects, an aerosol drug should either be poorly absorbed from the gastrointestinal system after swallowing or **rapidly inactivated by first-pass hepatic metabolism**."
    ]},
    {t:"table", title:"Particle size and technique", head:["Factor","Detail"], rows:[
      ["Optimal particle size","Between `1` and `5` micrometres for deposition in the small airways"],
      ["Particles larger than `5` micrometres","Tend to be deposited in the oropharynx"],
      ["Particles smaller than `1` micrometre","Are typically exhaled"],
      ["Technique","Slower inhalation followed by at least `5 seconds` of breath-holding, which can be challenging in paediatric patients"],
      ["What else the split depends on","Particle size and the efficiency of delivery to the lungs"]
    ]},
    {t:"case", label:"Query 3", prompt:"Maya is really in distress and the parents are pressuring you to do something as soon as possible. How would you deliver salbutamol to her? A. Intravenous, B. Oral syrup, C. Metered-dose inhaler, D. Nebulization. The trans answers D, nebulization, or a metered-dose inhaler if one is available. Both are acceptable: nebulization is the most convenient method for this age group and is readily available in the emergency room, but an MDI with a dedicated spacer and an appropriately sized mask is actually the better option because it takes less time to administer. An MDI must be used properly, and younger children need a spacer."}
  ]},

  {id:"m27-s10", num:"X", title:"Anticholinergic Agents: The Parasympathetic Route", look:"plain", blocks:[
    {t:"key", label:"The principle", items:[
      "**Acetylcholine** is the neurotransmitter of the parasympathetic nervous system, released by the vagus nerves, and it promotes bronchoconstriction.",
      "These agents competitively inhibit acetylcholine at muscarinic receptors on airway smooth muscle.",
      "Parasympathetic pathways are important in bronchospasm in some asthmatics, though not in all."
    ]},
    {t:"table", title:"Atropine, the prototype", head:["Point","Detail"], rows:[
      ["Discovery","Datura stramonium leaves were used for asthma treatment in India, which led to its discovery as a bronchodilator"],
      ["Action","Blocks the bronchoconstrictive effects of histamine, bradykinin and eicosanoids, the mediators released during asthma attacks"]
    ]},
    {t:"figure", slot:"m27-f4", num:"Figure No. 4", caption:"Mechanisms of response to inhaled irritants: vagal sensory endings adjacent to the lumen, the afferent and efferent vagal pathways, and acetylcholine release onto airway smooth muscle."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Irritant enters the airway", sub:"Branching vagal sensory endings lie adjacent to the airway lumen"},
      {t:"Afferent vagal pathways carry the signal", sub:"Travelling all the way up to the central nervous system"},
      {t:"Efferent pathways travel back", sub:"Down to the efferent ganglia"},
      {t:"Postganglionic fibres release acetylcholine", sub:"Onto the airway smooth muscle"},
      {t:"Muscarinic receptors are bound", sub:"Provoking bronchoconstriction"}
    ]},
    {t:"prose", text:"Figure No. 4 is a microscopic cross section of the airway. It matters because it shows that the bronchoconstriction of an inhaled irritant is a **reflex**, with a sensory limb and a motor limb, not a direct chemical effect on the muscle. That is exactly why a muscarinic antagonist can block it."}
  ]},

  {id:"m27-s11", num:"XI", title:"Ipratropium, Tiotropium and Aclidinium", look:"plain", blocks:[
    {t:"table", title:"Ipratropium bromide", head:["Point","Detail"], rows:[
      ["What it is","A quaternary ammonium derivative of atropine"],
      ["Advantage","Greater bronchodilation with less toxicity from systemic absorption"],
      ["Onset and intensity","Bronchodilation develops more slowly and is less intense than with a short-acting beta-2 agonist"],
      ["Duration","May last up to `6 hours`"],
      ["Availability","Available in a metered-dose inhaler or as a nebulizing solution"]
    ]},
    {t:"key", label:"Individual differences in response", items:[
      "Some patients respond better to salbutamol plus ipratropium than to salbutamol alone.",
      "This may reflect **differences in the strength of parasympathetic tone** and in the degree of reflex activation of the cholinergic system in generating symptoms.",
      "It is therefore **important to individualize treatment**.",
      "There is a particularly good response in the subgroup of asthmatics with **psychogenic exacerbations**.",
      "Ipratropium is also useful in **patients intolerant of beta-2 agonists**."
    ]},
    {t:"table", title:"Ipratropium combined with a short-acting beta-2 agonist", head:["Setting","Effect"], rows:[
      ["In baseline asthma","Slightly greater and more prolonged bronchodilation than either agent alone"],
      ["In acute bronchoconstriction","More effective than either agent alone, and more effective than simply giving more short-acting beta-2 agonist"],
      ["Recommendation","GINA recommends it in moderate to severe acute exacerbations"],
      ["In practice","Instead of giving pure salbutamol nebulization in the emergency room, you can give the combination straight away"]
    ]},
    {t:"table", title:"Tiotropium bromide and aclidinium", head:["Point","Detail"], rows:[
      ["Duration","Longer duration of action than ipratropium"],
      ["Main role","Maintenance therapy for chronic obstructive pulmonary disease"],
      ["In asthma","Tiotropium is recently recommended by GINA as an add-on controller, except in children `5` years old and below"],
      ["Receptor affinity","Like ipratropium, high affinity for all muscarinic receptor subtypes M1, M2 and M3"],
      ["Selectivity","Dissociates most rapidly from M2 receptors, giving some degree of receptor selectivity"],
      ["Why M2 matters","M2 receptors sit on efferent nerve endings and have an inhibitory effect on acetylcholine release"],
      ["Tiotropium dose","`18 mcg` once daily by inhalation, `24 hour` duration"],
      ["Aclidinium dose","`400 mcg` twice daily by inhalation, `12 hour` duration"]
    ]},
    {t:"table", title:"Ipratropium and tiotropium compared with atropine", head:["Feature","Comparison"], rows:[
      ["Bronchodilation, tachycardia, inhibition of mucous secretion","Similar between them"],
      ["Mucociliary clearance","Relatively less inhibitory effect than atropine"],
      ["Consequence","Less accumulation of lower airway secretions than is seen with atropine"]
    ]},
    {t:"key", label:"What the anticholinergic agents do and do not block", items:[
      "They **lower sensitivity to methacholine** in asthmatics.",
      "They give **only modest inhibition** of histamine, bradykinin or prostaglandin F2 alpha.",
      "They give **little protection** from leukotriene-induced or serotonin-induced bronchoconstriction.",
      "Their actions are confined to the mouth and airways.",
      "The **only frequent side effect is dry mouth**.",
      "They are **inefficiently absorbed** from the lungs and the gastrointestinal tract, which is why systemic effects are so few."
    ]},
    {t:"case", label:"Query 4", prompt:"You quickly administered two puffs of salbutamol by metered-dose inhaler plus spacer device to Maya. On reassessment she was still tachypneic at a respiratory rate of `42` with an oxygen saturation of `92%`, and on auscultation there was only slight improvement in air entry. Your nurse on duty suggested giving salbutamol plus ipratropium nebulization. What would be your next action? A. Give another dose of salbutamol but by nebulization, B. Give salbutamol plus ipratropium by nebulization, C. Give salbutamol plus ipratropium by MDI with spacer, D. None of the above. The trans answers C, because the low oxygen saturation marks this as a more moderate exacerbation."}
  ]},

  {id:"m27-s12", num:"XII", title:"Methylxanthines", look:"plain", blocks:[
    {t:"key", label:"The class", items:[
      "The members are theophylline, theobromine and caffeine, found in **tea, cocoa and coffee**.",
      "**Aminophylline** is the theophylline-ethylenediamine complex, the commonly used intravenous preparation.",
      "**Doxofylline** is an oral syrup sometimes used for asthma.",
      "Of the xanthines, **theophylline is the most effective bronchodilator**.",
      "The class is relegated to third or fourth line asthma therapy, because the benefits are modest, the therapeutic index is narrow, and drug levels have to be monitored.",
      "Their **major therapeutic action is bronchodilation** through phosphodiesterase inhibition."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Inhibits cyclic nucleotide phosphodiesterases", sub:"The main mechanism of action"},
      {t:"Hydrolysis of cyclic AMP and cyclic GMP is prevented", sub:"The enzymes that destroy them are blocked"},
      {t:"Cyclic AMP and cyclic GMP accumulate", sub:"Signal transduction through these pathways increases"},
      {t:"Smooth muscle relaxes", sub:"With reduced immune and inflammatory activity of specific cells"}
    ]},
    {t:"table", title:"Other mechanisms of the methylxanthines", head:["Mechanism","Detail"], rows:[
      ["Competitive antagonism at adenosine receptors","Adenosine is an autacoid and transmitter that causes bronchoconstriction in asthmatics and potentiates immunologically induced mediator release from lung mast cells"],
      ["Activation of histone deacetylases in the nucleus","In theory the deacetylation of histones could decrease the transcription of several pro-inflammatory genes and potentiate the effect of corticosteroids"]
    ]},
    {t:"key", label:"Central nervous system toxicity", items:[
      "Headache, anxiety, restlessness, agitation, insomnia, dizziness and seizures.",
      "All methylxanthines, **particularly caffeine, cause mild cortical arousal** with increased alertness and deferral of fatigue.",
      "This is **more likely in children than adults** and more likely through the intravenous route.",
      "It occurs **in excessive serum concentrations**.",
      "Reducing the dose may eliminate the central effects, but if they continue or become severe, theophylline may have to be discontinued.",
      "**Urticaria** occurs, due to hypersensitivity to the ethylenediamine salt in aminophylline."
    ]},
    {t:"table", title:"Systemic effects of the methylxanthines", head:["System","Effect"], rows:[
      ["Cardiovascular","Positive chronotropic and inotropic effects on the heart"],
      ["Gastrointestinal tract","Stimulate secretion of both gastric acid and digestive enzymes"],
      ["Kidney","Weak diuretics, especially theophylline"],
      ["Smooth muscle","Besides bronchodilation, in sufficient concentration they inhibit antigen-induced release of histamine from lung tissue"],
      ["Skeletal muscle","Improve contractility and reverse fatigue of the diaphragm in patients with COPD"]
    ]},
    {t:"note", tone:"orange", title:"Why theophylline has almost disappeared", text:"The efficacy and safety of the other drugs, especially the inhaled beta-2 agonists and inhaled corticosteroids, together with theophylline's own toxicities and the need to monitor blood concentrations, have made it almost obsolete in asthma treatment."},
    {t:"case", label:"Query 5", prompt:"After two more doses of nebulization with salbutamol plus ipratropium bromide every `20 minutes`, Maya's oxygen saturation picked up to `96%` and she seemed more comfortable, with better air entry on auscultation. After `30 minutes`, though, you check on her and note tight air entry again. What would be your next step? A. Give another salbutamol nebulization, then nebulize every `30 minutes`, B. Start prednisolone `1 mg/kg/day` by mouth, C. Start hydrocortisone `4 mg/kg/dose` every `6 hours` intravenously, D. Give inhaled budesonide. The trans answers A, B and C. A continues the bronchodilator; B is appropriate if the patient can take syrup; C is for a patient who cannot tolerate oral medication. D is not practical: inhaled steroids are given in the emergency room for exacerbations but in high doses and at greater expense, and the latest guidelines that allow them apply only to patients naive to inhaled steroids."}
  ]},

  {id:"m27-s13", num:"XIII", title:"Glucocorticoids: Mechanism and Place in Therapy", look:"plain", blocks:[
    {t:"key", label:"Mechanism of action", items:[
      "They **do not relax airway smooth muscle directly**, which is why they are useless as relievers.",
      "They **reduce bronchial hyperreactivity** and reduce the frequency of asthma exacerbations if taken regularly.",
      "They are the most effective drugs used in the treatment of asthma.",
      "They are given by the **inhaled or systemic route**, intravenously or by mouth."
    ]},
    {t:"key", label:"Anti-inflammatory actions", items:[
      "**Modulation of cytokine and chemokine production**.",
      "**Inhibition of eicosanoid synthesis**.",
      "Inhibition of the infiltration of asthmatic airways by lymphocytes, eosinophils and mast cells, which the trans names as the most important action.",
      "**Decreased vascular permeability**."
    ]},
    {t:"note", tone:"violet", title:"Reliever versus controller, stated precisely", text:"A beta-2 agonist relaxes muscle but does not touch inflammation. A glucocorticoid does not relax muscle but suppresses inflammation. Neither substitutes for the other, and that is the whole reason asthma therapy is built from two drugs rather than one."}
  ]},

  {id:"m27-s14", num:"XIV", title:"Inhaled Glucocorticoids", look:"plain", blocks:[
    {t:"key", label:"Why inhalation is the preferred route", items:[
      "It targets the drug directly to the site of inflammation, which is the airway.",
      "Inhaled corticosteroids are labelled **controllers**, and they are effective only so long as they are taken.",
      "Inhalation **greatly enhances the therapeutic index** because the side effects are minimal.",
      "Inhalational treatment is the most effective way to avoid the systemic adverse effects of corticosteroid therapy.",
      "They are **used prophylactically to control asthma**.",
      "As a controller, **compliance is a major concern**, because of steroid-phobia."
    ]},
    {t:"table", title:"The local problems peculiar to inhaled steroids", head:["Problem","Detail"], rows:[
      ["Oropharyngeal candidiasis","Easily treated with topical clotrimazole, and prevented by rinsing after each dose"],
      ["Ciclesonide","A prodrug activated by bronchial esterases, comparably effective to the other inhaled corticosteroids and associated with less frequent candidiasis"],
      ["Dysphonia","Hoarseness, resulting from a direct local effect on the vocal cords"]
    ]},
    {t:"key", label:"How long inhaled therapy takes and how it is withdrawn", items:[
      "**Maximum improvement may require several weeks** of treatment.",
      "For patients with persistent asthma who need more than occasional beta agonist inhalations for relief, therapy is continued for `10` to `12` weeks and then withdrawn to determine whether more prolonged therapy is needed.",
      "**Inhaled corticosteroids are not curative**.",
      "Another approach to reducing the risk of long-term twice-daily use is to **administer them only intermittently**, when symptoms of asthma flare.",
      "**Long-acting beta-2 agonists may be added** for asthma control, for example salmeterol plus fluticasone, or formoterol plus budesonide."
    ]},
    {t:"table", title:"The inhaled corticosteroids the trans names", head:["Group","Drugs","Note"], rows:[
      ["Main list","Fluticasone, budesonide, betamethasone","Betamethasone is newer and highly potent, allowing one to two puffs twice daily or once daily"],
      ["Additional drugs","Beclomethasone, flunisolide, ciclesonide, triamcinolone, mometasone","Beclomethasone dose is determined empirically"]
    ]},
    {t:"figure", slot:"m27-f5", num:"Figure No. 5", caption:"Suggested values for low, medium and high daily doses of inhaled corticosteroids, for adults and adolescents and for children aged 6 to 11."},
    {t:"prose", text:"Figure No. 5 is the table used to **step up or step down** the dose of an inhaled corticosteroid as an asthma controller. The low, medium and high bands differ between adults and adolescents `12` years and older on the one hand and children `6` to `11` years on the other, and each drug and each delivery device has its own band, which is why a dose cannot be transferred between products."},
    {t:"key", label:"Variables influencing the effective dose", items:[
      "**Severity of the disease**.",
      "**The particular steroid used**.",
      "**The device used for drug delivery**.",
      "**Technique in using the device**, for example nebulization for either inhaled steroids or bronchodilators such as salbutamol."
    ]},
    {t:"note", tone:"red", title:"Switching from oral to inhaled therapy", text:"The introduction of inhaled corticosteroids made it possible to deliver steroid to the airway with minimal systemic absorption. One of the cautions in switching a patient from chronic oral to inhaled therapy is to taper the oral therapy slowly, to avoid precipitating adrenal insufficiency."}
  ]},

  {id:"m27-s15", num:"XV", title:"Drug Delivery Devices: Nebulization, MDI and Spacers", look:"plain", blocks:[
    {t:"figure", slot:"m27-f6", num:"Figure No. 6", caption:"Nebulization with a mouthpiece compared with a paediatric or infant face mask."},
    {t:"table", title:"Mouthpiece versus face mask for nebulization", head:["Device","When to use it","Why"], rows:[
      ["Mouthpiece","When the patient can be instructed to put it inside the mouth and take deep inhalations","It delivers more aerosol than a face mask. The child must inhale and exhale through it, so always check the patient's ability to follow instructions."],
      ["Face mask","When the patient cannot follow instructions: a baby, a toddler, someone with developmental delay, or even an adult","It maximises the aerosol the patient receives. There is a lot of spillage, but it is still better than a mouthpiece used without inhaling or exhaling."]
    ]},
    {t:"note", tone:"teal", title:"A caution from the lecturer", text:"In reality, just like the metered-dose inhaler, nebulization has a lot of spillage. The question is never which device is perfect but which one this particular child will actually use correctly."},
    {t:"figure", slot:"m27-f7", num:"Figure No. 7", caption:"Metered-dose inhaler used alone compared with a metered-dose inhaler used with a spacer."},
    {t:"key", label:"What a spacer does", items:[
      "A spacer is **an extension device** so that the inhalation technique needed for a metered-dose inhaler is not difficult for younger patients, or for patients who cannot follow instructions. Children of about `4` years and above can usually follow, though some find it difficult.",
      "It is **a bridge**: when you actuate the pump the aerosol travels more slowly, which gives the patient more time to take a slow, deep inhalation.",
      "An MDI alone is difficult for most paediatric patients. If the patient cannot actuate at the same moment as the breath, the drug stays in the mouth, which is not ideal since the target is the lungs.",
      "A metered-dose inhaler can deliver bronchodilators, short-acting beta-2 agonists, ipratropium and inhaled steroids."
    ]},
    {t:"table", title:"MDI with a spacer, and MDI alone", head:["Setup","Technique"], rows:[
      ["MDI with spacer","The spacer extends the travel time of the aerosol so the patient does not need a difficult actuation technique. It gives time to inhale slowly, and there is less chance the aerosol simply deposits in the mouth or throat. Use a slow but deep inhalation, then a `5 second` breath hold."],
      ["Spacer with a face mask","Used for infantile asthma, or for babies and toddlers who cannot take a deep breath. Make sure the mask seals the nose and mouth, then actuate and let the child take `5` to `10` regular breaths to deliver the dose per puff."],
      ["MDI alone","Since the target is the lungs, the patient actuates, then starts the inhalation, followed by a `5 second` breath hold."]
    ]}
  ]},

  {id:"m27-s16", num:"XVI", title:"Systemic Glucocorticoids and Potency Equivalence", look:"plain", blocks:[
    {t:"table", title:"Systemic glucocorticoids", head:["Point","Detail"], rows:[
      ["Drugs","Methylprednisolone and prednisolone"],
      ["Use","For acute exacerbations, and rarely as maintenance of chronic severe asthma"],
      ["Adult dose for exacerbations","Prednisolone `40` to `60 mg/day`, or the equivalent"],
      ["Paediatric dose","`1` to `2 mg/kg/day`, given for a maximum of `5` to `10` days"],
      ["Adrenal suppression","Any suppression of adrenal function dissipates within `1` to `2` weeks"],
      ["More protracted bouts","Longer treatment with slower tapering of the dose, reducing it every `2` weeks or every `3` days"],
      ["Alternate-day therapy","With oral prednisone in persistent asthma, rarely needed, and inhaled glucocorticoids remain the better treatment"]
    ]},
    {t:"table", title:"Glucocorticoid equivalence and potency", head:["Glucocorticoid","Equivalent dose in mg","Glucocorticoid potency"], rows:[
      ["Cortisol","`4`","`1`"],
      ["Cortisone","`5`","`0.8`"],
      ["Prednisone","`1`","`4`"],
      ["Prednisolone","`1`","`4`"],
      ["Methylprednisolone","`0.8`","`5`"],
      ["Dexamethasone","`0.1`","`25` to `50`"],
      ["Betamethasone","`0.12`","`25` to `50`"]
    ]},
    {t:"key", label:"How to read the equivalence table", items:[
      "**Cortisol** is the natural steroid hormone, and so is the basis for the potency scale.",
      "**Cortisone** is the least potent agent in the table.",
      "**Dexamethasone and betamethasone** are the most potent.",
      "The two columns move in opposite directions: the more potent the drug, the smaller the equivalent dose.",
      "The trans notes that these values were lifted from The Philippine Consensus for the Management of Childhood Asthma."
    ]}
  ]},

  {id:"m27-s17", num:"XVII", title:"Glucocorticoid Toxicity", look:"plain", blocks:[
    {t:"prose", text:"Although inhaled steroids have low oral bioavailability because they undergo extensive first-pass hepatic metabolism, there are still potential **local and systemic adverse effects**, and the systemic ones are dose-related."},
    {t:"table", title:"Table No. 1 Potential adverse effects of inhaled corticosteroids", head:["Adverse effect","Risk"], rows:[
      ["Hypothalamic-pituitary-adrenal axis suppression","No significant risk until doses of budesonide or beclomethasone are increased above `1500 ug/day` in adults, or above `400 ug/day` in children"],
      ["Bone resorption","Modest but significant effects at doses possibly as low as `500 ug/day`"],
      ["Carbohydrate and lipid metabolism","Minor, clinically insignificant changes occur with beclomethasone dosages above `1000 ug/day`"],
      ["Cataracts","Anecdotal reports, with the risk unproven"],
      ["Skin thinning","A dose-related effect with beclomethasone dipropionate over a range of `400` to `2000 ug/day`"],
      ["Purpura","A dose-related increase in occurrence with beclomethasone over a range of `400` to `2000 ug/day`"],
      ["Dysphonia","Usually of little consequence"],
      ["Candidiasis","Incidence under `5%`, reduced by use of a spacer device; always ask the patient to do oral hygiene after using inhaled steroids"],
      ["Growth retardation","Difficult to separate the effect of the disease from the effect of treatment, but no discernible effects on growth when all studies are considered"]
    ]},
    {t:"key", label:"Known adverse effects of systemic steroids", items:[
      "**Consequences of hypothalamic-pituitary-adrenal suppression**.",
      "**Fluid and electrolyte abnormalities**, and **hypertension**.",
      "**Hyperglycemia** and **increased susceptibility to infection**.",
      "**Osteoporosis** and **myopathy**.",
      "**Behavioral disturbances**, **cataracts** and **growth arrest**.",
      "A **characteristic habitus** of fat redistribution, striae and ecchymoses, that is Cushing syndrome."
    ]},
    {t:"key", label:"What a short course actually costs", items:[
      "Treatment of `5` to `10` days will rarely cause toxicity.",
      "The most common adverse effects during a brief course are **mood disturbances**, **increased appetite**, impaired glucose control in diabetics and **candidiasis**."
    ]},
    {t:"case", label:"Query 6", prompt:"On her 24th hour of admission Maya is now comfortable, off oxygen support, with almost clear breath sounds. Based on her history of poor asthma control, what maintenance medication would you choose on discharge? A. Fluticasone inhaler, B. Salmeterol plus fluticasone inhaler, C. Prednisolone for `2` weeks then taper, D. Montelukast. The trans answers A or B. Maya is someone you would want to put on controllers, and the drug of choice as a controller is an inhaled corticosteroid. Prednisolone would not be used for maintenance because of its side effects."}
  ]},

  {id:"m27-s18", num:"XVIII", title:"Leukotriene Pathway Inhibitors", look:"plain", blocks:[
    {t:"flow", style:"vertical", nodes:[
      {t:"Arachidonic acid", sub:"Released from membrane phospholipids"},
      {t:"5-lipoxygenase", sub:"The enzyme zileuton inhibits"},
      {t:"Cysteinyl leukotrienes", sub:"Leukotriene C4, leukotriene D4 and leukotriene E4"},
      {t:"CysLT1 receptor", sub:"Where montelukast and zafirlukast block"},
      {t:"Bronchoconstriction", sub:"All three leukotrienes are potent constrictors of bronchial smooth muscle"}
    ]},
    {t:"key", label:"The cysteinyl leukotrienes", items:[
      "They are **inflammatory mediators produced from the lipoxygenase pathway**.",
      "The three are **leukotriene C4, leukotriene D4 and leukotriene E4**.",
      "**All three are potent constrictors** of bronchial smooth muscle.",
      "Leukotriene D4 is about `1000` times more potent than histamine as a bronchoconstrictor.",
      "Their **relative potency** runs LTC4 or LTD4 far greater than LTE4, written in the trans as LTC4 or LTD4 much greater than LTE4."
    ]},
    {t:"table", title:"The two ways to block the pathway", head:["Approach","Drugs","Where they act"], rows:[
      ["Leukotriene receptor antagonists","Montelukast, zafirlukast","At the CysLT1 receptor"],
      ["Leukotriene synthesis inhibitors","Zileuton","At 5-lipoxygenase"]
    ]},
    {t:"key", label:"Zileuton", items:[
      "A **potent and selective inhibitor of 5-lipoxygenase**.",
      "**Not commonly prescribed**, because of hepatic toxicity.",
      "**Not locally available**."
    ]},
    {t:"key", label:"The leukotriene receptor antagonists", items:[
      "The **CysLT1 receptor** is responsible for the bronchoconstrictor effect of the leukotrienes.",
      "Each cysteinyl leukotriene is **an agonist at the CysLT1 receptor**, and the antagonists oppose that.",
      "Potency order: leukotriene C4 or D4 are far more potent than leukotriene E4.",
      "The antagonists are **selective high-affinity competitive antagonists** at the CysLT1 receptor.",
      "They are **orally active**, which is their main practical advantage.",
      "They are **antagonists of leukotriene C4 and leukotriene D4**."
    ]},
    {t:"key", label:"Where they fit in therapy", items:[
      "They are **recommended for mild to moderate asthma**.",
      "They **cause bronchodilation**.",
      "They **reduce bronchoconstriction** from exposure to antigen and from exercise-induced asthma.",
      "They decrease the requirement for short-acting beta-2 agonist use.",
      "They are **effective in aspirin-induced asthma**.",
      "Most clinical trials have been in **mild asthma in patients not taking glucocorticoids**, showing a modest but significant improvement in pulmonary function and a decrease in symptoms and exacerbations.",
      "They are **alternatives to low-dose inhaled steroids** for control of mild chronic asthma.",
      "They are **not indicated for rapid bronchodilator therapy**, so patients are instructed to keep a short-acting beta-2 agonist on hand as rescue medication."
    ]},
    {t:"note", tone:"orange", title:"A common misunderstanding about montelukast", text:"The feeling of relief after taking montelukast is only anecdotal. It is not supposed to be used that way under the guidelines, because montelukast is a controller and not a reliever."}
  ]},

  {id:"m27-s19", num:"XIX", title:"Leukotriene Inhibitor Toxicity and the Montelukast Warning", look:"plain", blocks:[
    {t:"key", label:"Why toxicity is low", items:[
      "Adverse effects are few, because leukotriene production is limited predominantly to sites of inflammation.",
      "The **adverse-effect profiles were similar to placebo** in the trials.",
      "**Very rarely**, systemic eosinophilia with a vasculitis resembling Churg-Strauss syndrome occurs. This is often associated with a reduction in glucocorticoid therapy, and may represent the unmasking of a pre-existing disease.",
      "**Zafirlukast may interact with warfarin** and increase the prothrombin time, because of its hepatotoxicity."
    ]},
    {t:"table", title:"The United States FDA boxed warning on montelukast, March 2020", head:["Point","Detail"], rows:[
      ["What it covers","The risk of serious mental health adverse effects"],
      ["In adults and adolescents","Suicidal behavior"],
      ["In children","Nightmares and behavioral problems"],
      ["Before prescribing","Health care professionals should consider the benefits and the risks. For allergic rhinitis, for example, there are more effective antihistamines to try before moving on to montelukast"],
      ["Counselling","Patients should be counselled about the risk of neuropsychiatric events, and the drug can be stopped immediately if they report nightmares or hyperactive behaviour"]
    ]},
    {t:"note", tone:"teal", title:"Where the guidance comes from", text:"The trans refers throughout to the Global Initiative for Asthma, abbreviated GINA, as the source of its stepwise recommendations, alongside the Philippine Consensus for the Management of Childhood Asthma for the steroid equivalence values."}
  ]},

  {id:"m27-s20", num:"XX", title:"Biologic Therapy", look:"plain", blocks:[
    {t:"table", title:"Omalizumab, the anti-IgE therapy", head:["Point","Detail"], rows:[
      ["Status","The first biological agent approved for the treatment of asthma"],
      ["What it is","A recombinant humanized monoclonal antibody of the IgG1k subclass, targeted against IgE"],
      ["Mechanism","IgE bound to omalizumab cannot bind IgE receptors on mast cells and basophils, so the allergic reaction is prevented at a very early stage"],
      ["Administration","A single subcutaneous injection every `2` to `4` weeks"],
      ["Indication","Adults and adolescents over `12` years of age with allergies and moderate to severe persistent asthma"],
      ["Benefit","Reduces dependency on inhaled and oral corticosteroids and decreases the frequency of exacerbations"],
      ["Who it is for","Reserved for those with genuinely difficult-to-control asthma who are not responding to the routine controller medications"],
      ["What it is not","Not an acute bronchodilator, and must not be used as a rescue medication or as treatment of status asthmaticus"],
      ["Other uses","Used in other allergic disorders, though large-scale trials are limited to asthma; effective also in chronic recurrent urticaria and peanut allergy"]
    ]},
    {t:"key", label:"Omalizumab toxicity", items:[
      "**Generally well tolerated**.",
      "**Injection-site reactions**, comparable to placebo.",
      "**Anaphylaxis in `0.1%`**.",
      "A **higher frequency of various malignancies** than in patients taking other anti-allergy and asthma drugs, for which additional studies are needed."
    ]},
    {t:"table", title:"Anti-interleukin therapy", head:["Target","Drugs","Who benefits"], rows:[
      ["Interleukin-5","Mepolizumab, reslizumab","Prevents exacerbations in asthmatic patients with peripheral eosinophilia"],
      ["The interleukin-5 receptor","Benralizumab","Prevents exacerbations in asthmatic patients with peripheral eosinophilia"],
      ["Interleukin-4","Dupilumab","Prevents exacerbations in asthmatic patients with or without peripheral eosinophilia"]
    ]},
    {t:"note", tone:"violet", title:"Why dupilumab is the one that does not need eosinophilia", text:"The anti-IL-5 agents work by removing the eosinophil itself, so they need an eosinophilic phenotype to act on. Dupilumab blocks interleukin-4 signalling, which sits further upstream in the type 2 inflammatory pathway and drives IgE class switching as well as eosinophil recruitment, so its benefit does not depend on the peripheral eosinophil count."}
  ]},

  {id:"m27-s21", num:"XXI", title:"Oxygen Therapy in the Acute Exacerbation", look:"plain", blocks:[
    {t:"key", label:"The rules", items:[
      "Oxygen should be administered initially to all patients at risk for hypoxemia.",
      "The goal is an oxygen saturation of at least `95%`.",
      "The mode of delivery is a nasal cannula or a mask, determined by the patient's ability to tolerate the device.",
      "Nebulization may be given through an oxygen-driven system, delivering the nebulized drug through the face mask, with the respiratory therapist putting an oxygen nipple in the oxygen source on the portable oxygen tank."
    ]},
    {t:"table", title:"Nasal cannula versus face mask", head:["Point","Detail"], rows:[
      ["Flow","A nasal cannula usually delivers a lower flow than a face mask"],
      ["What decides","The patient's ability to tolerate the device"],
      ["A paediatric example","Some infants or toddlers are allergic to or afraid of the nasal cannula, so consider a face mask if they tolerate that better"]
    ]}
  ]},

  {id:"m27-s22", num:"XXII", title:"Summary: The Whole Module in One Page", look:"plain", blocks:[
    {t:"key", label:"The trans's own summary", items:[
      "**Bronchodilator drugs**, exemplified by the short-acting beta-2 adrenergic receptor agonists, are used acutely to reverse the bronchospasm of an asthma attack.",
      "**For severe attacks**, ipratropium bromide is added.",
      "**Theophylline**, a methylxanthine and an alternative bronchodilator, is a third or fourth line treatment.",
      "**Anti-inflammatory drugs such as inhaled glucocorticoids** are used to quell bronchial inflammation, reducing the severity and frequency of attacks, and are the drug of choice for asthma control.",
      "**Long-acting beta-2 agonists** may be added to the inhaled steroid regimen as a step-up treatment.",
      "**For severe exacerbations**, a short course of systemic steroids is often given.",
      "**Newer agents** directed at specific mechanisms underlying the initiation or progression of asthma include the leukotriene receptor antagonists and the anti-IgE therapy omalizumab."
    ]},
    {t:"table", title:"Reliever versus controller, side by side", head:["Feature","Reliever","Controller"], rows:[
      ["Purpose","Reverse bronchospasm now","Reduce inflammation over weeks"],
      ["Core drugs","Short-acting beta-2 agonists, with ipratropium added in severe attacks","Inhaled corticosteroids, with a long-acting beta-2 agonist or a leukotriene antagonist added"],
      ["Speed","`1` to `5 minutes` inhaled","Maximum improvement may take several weeks"],
      ["Effect on inflammation","Sparse, and it fades with tachyphylaxis","This is the whole point of the drug"],
      ["Prescribing","As needed","Regularly, and effective only so long as it is taken"],
      ["Warning sign","Consistent reliever use means a controller is needed","Poor compliance from steroid-phobia is the usual failure"]
    ]},
    {t:"table", title:"The six queries and their answers", head:["Query","Question","Answer"], rows:[
      ["1","Most probable diagnosis","Asthma"],
      ["2","Which drug to give in the emergency room","Terbutaline, salbutamol or epinephrine, all adrenergic receptor agonists"],
      ["3","How to deliver salbutamol to a 6-year-old","Nebulization, or an MDI with spacer if available"],
      ["4","Next action after partial response","Salbutamol plus ipratropium by MDI with spacer"],
      ["5","Next step when air entry tightens again","Continue the bronchodilator, and start oral prednisolone or intravenous hydrocortisone"],
      ["6","Maintenance medication on discharge","Fluticasone inhaler, or salmeterol plus fluticasone"]
    ]}
  ]}

  ],
  summary: [
    "Asthma is an episodic narrowing of airway walls caused by an underlying chronic inflammatory disorder.",
    "Asthma is heterogeneous, usually characterized by chronic airway inflammation.",
    "Not all asthma is allergic, though the allergic form is the most common.",
    "Allergens enter the lumen and interact with IgE bound to mast cells and other inflammatory cells.",
    "Mediators released include prostaglandins and histamine, which change airway anatomy and cell growth.",
    "There is plasma leakage, edema, vasodilation, angiogenesis and nerve activation.",
    "These changes give variable airflow obstruction and airway hyperresponsiveness.",
    "Symptoms are coughing, wheezing, chest tightness and shortness of breath.",
    "Acute bronchitis follows a viral upper respiratory infection but does not explain recurrent symptoms.",
    "Bronchiolitis affects infants around 2 years old or younger and is not usually recurrent.",
    "Influenza presents with fever and body aches and more systemic symptoms, and can induce an asthma attack.",
    "Bronchodilation is promoted by cyclic AMP.",
    "Beta-adrenoceptor agonists raise cyclic AMP by increasing synthesis through adenylyl cyclase.",
    "Phosphodiesterase inhibitors such as theophylline raise cyclic AMP by slowing its degradation.",
    "Bronchoconstriction is inhibited by muscarinic antagonists and possibly by adenosine antagonists.",
    "Adrenergic agonists bind beta receptors on airway smooth muscle and stimulate adenylyl cyclase.",
    "They also increase conductance of calcium-sensitive potassium channels, hyperpolarizing the membrane.",
    "They bind beta receptors on mast cells, basophils, eosinophils, neutrophils and lymphocytes.",
    "Nonselective agonists are usually less important in asthma.",
    "Nonselective agents raise the rate and force of cardiac contraction through beta-1 receptors.",
    "Epinephrine binds all adrenergic receptors and is given as aerosol or subcutaneously.",
    "Epinephrine gives maximum bronchodilation within 15 minutes and lasts 60 to 90 minutes.",
    "Epinephrine side effects are tachycardia, arrhythmia and worsening angina pectoris.",
    "Isoproterenol is a potent nonselective beta-1 and beta-2 bronchodilator.",
    "Isoproterenol is inhaled at 80 to 120 mcg with maximal effect in 5 minutes.",
    "Isoproterenol caused increased mortality in the United Kingdom in the 1960s from cardiac dysrhythmias.",
    "Ephedrine has longer duration than epinephrine, oral activity, lower potency and central effects.",
    "Ephedrine was used in China long before its introduction into Western medicine.",
    "Selective agonists act at the beta-2 receptor subtype and are short-acting or long-acting.",
    "Short-acting agents give immediate symptomatic relief and are prescribed as needed.",
    "Long-acting agents give prophylactic control as an add-on to inhaled steroids.",
    "SABAs are the most effective drugs in relaxing airway smooth muscle.",
    "SABAs are the drug of choice for rapid symptomatic relief of dyspnea.",
    "SABA members are salbutamol, terbutaline, levalbuterol, metaproterenol and pirbuterol.",
    "Salbutamol is also called albuterol and is the most common SABA available.",
    "Terbutaline is sold as Bricanyl or Pulmoxcel.",
    "Inhaled SABA onset is 1 to 5 minutes, peak 60 minutes, duration 4 to 6 hours.",
    "Oral SABA onset is 30 minutes and peak is 2 to 3 hours.",
    "Oral terbutaline lasts 4 to 8 hours.",
    "Oral SABA adverse effects are tremulousness, muscle cramps, arrhythmias and metabolic disturbances.",
    "Inhaled SABA has few adverse effects because it escapes hepatic first-pass metabolism.",
    "Terbutaline can also be given subcutaneously, intravenously and intramuscularly.",
    "If a reliever is used consistently, a controller must be started.",
    "LABAs are salmeterol, formoterol, fenoterol and clenbuterol.",
    "LABAs have high beta-2 selectivity and 12 hours of bronchodilation.",
    "LABA lipophilicity gives slow dissociation from the receptor environment.",
    "LABAs have no anti-inflammatory action and are never used as monotherapy.",
    "Tachyphylaxis is receptor desensitization from long-term SABA or LABA use.",
    "Beta-2 receptors on bronchial smooth muscle become relatively resistant.",
    "Desensitization occurs rapidly in mast cell and lymphocyte receptors.",
    "That explains the sparse anti-inflammatory action of SABAs and LABAs.",
    "Acetylcholine is released by the vagus nerves and promotes bronchoconstriction.",
    "Anticholinergics competitively inhibit acetylcholine at muscarinic receptors on airway smooth muscle.",
    "Atropine is the prototype, discovered from Datura stramonium leaves used for asthma in India.",
    "Atropine blocks the bronchoconstrictive effects of histamine, bradykinin and eicosanoids.",
    "Vagal sensory endings lie adjacent to the airway lumen and sense inhaled irritants.",
    "Postganglionic fibres release acetylcholine onto muscarinic receptors, provoking bronchoconstriction.",
    "Ipratropium bromide is a quaternary ammonium derivative of atropine.",
    "Ipratropium gives greater bronchodilation with less toxicity from systemic absorption.",
    "Ipratropium bronchodilation develops more slowly and is less intense than with a SABA.",
    "Ipratropium may last up to 6 hours and is available as MDI or nebulizing solution.",
    "Some patients respond better to salbutamol plus ipratropium than to salbutamol alone.",
    "Ipratropium is particularly good in asthmatics with psychogenic exacerbations.",
    "Ipratropium is useful in patients intolerant of beta-2 agonists.",
    "Ipratropium with a SABA is recommended by GINA in moderate to severe acute exacerbations.",
    "Tiotropium and aclidinium have a longer duration and are maintenance therapy for COPD.",
    "Tiotropium is a GINA add-on controller for asthma except in children 5 years old and below.",
    "Tiotropium has high affinity for M1, M2 and M3 and dissociates most rapidly from M2.",
    "M2 receptors on efferent nerve endings have an inhibitory effect on acetylcholine release.",
    "Tiotropium is 18 mcg once daily with 24 hour duration.",
    "Aclidinium is 400 mcg twice daily with 12 hour duration.",
    "Ipratropium and tiotropium have less inhibitory effect on mucociliary clearance than atropine.",
    "Anticholinergics lower sensitivity to methacholine in asthmatics.",
    "They give only modest inhibition of histamine, bradykinin or prostaglandin F2 alpha.",
    "They give little protection from leukotriene-induced or serotonin-induced bronchoconstriction.",
    "Their actions are confined to the mouth and airways, and dry mouth is the only frequent side effect.",
    "Methylxanthines are theophylline, theobromine and caffeine, from tea, cocoa and coffee.",
    "Aminophylline is the theophylline-ethylenediamine complex used intravenously.",
    "Theophylline is the most effective bronchodilator among the xanthines.",
    "Methylxanthines are third or fourth line because of modest benefit and a narrow therapeutic index.",
    "They inhibit cyclic nucleotide phosphodiesterases, so cyclic AMP and cyclic GMP accumulate.",
    "They are competitive antagonists at adenosine receptors.",
    "Adenosine causes bronchoconstriction and potentiates mediator release from lung mast cells.",
    "Methylxanthines activate histone deacetylases, which could potentiate corticosteroid effects.",
    "CNS toxicity includes headache, anxiety, restlessness, agitation, insomnia, dizziness and seizures.",
    "Caffeine causes mild cortical arousal with increased alertness and deferral of fatigue.",
    "CNS effects are more likely in children than adults and through the intravenous route.",
    "Urticaria comes from hypersensitivity to the ethylenediamine salt in aminophylline.",
    "Methylxanthines have positive chronotropic and inotropic effects on the heart.",
    "They stimulate secretion of gastric acid and digestive enzymes.",
    "Theophylline is a weak diuretic.",
    "They inhibit antigen-induced release of histamine from lung tissue at sufficient concentration.",
    "They improve skeletal muscle contractility and reverse diaphragm fatigue in COPD.",
    "Only 2 to 10 percent of an aerosolized dose is deposited in the lungs.",
    "Most of the remainder is swallowed.",
    "An ideal aerosol drug is poorly absorbed from the gut or rapidly inactivated by first-pass metabolism.",
    "Optimal particle size for small airway deposition is 1 to 5 micrometres.",
    "Particles over 5 micrometres deposit in the oropharynx and those under 1 micrometre are exhaled.",
    "Slow inhalation with at least 5 seconds of breath-holding improves deposition.",
    "Glucocorticoids do not relax airway smooth muscle directly.",
    "Glucocorticoids reduce bronchial hyperreactivity and exacerbation frequency if taken regularly.",
    "Their anti-inflammatory actions include modulating cytokines and inhibiting eicosanoid synthesis.",
    "Their most important action is inhibiting infiltration by lymphocytes, eosinophils and mast cells.",
    "They also decrease vascular permeability.",
    "Glucocorticoids are the most effective drugs in the treatment of asthma.",
    "Inhaled corticosteroids are labelled controllers and work only so long as they are taken.",
    "Inhalation is the most effective way to avoid systemic corticosteroid adverse effects.",
    "Compliance is a major concern because of steroid-phobia.",
    "Oropharyngeal candidiasis and dysphonia are the special problems of inhaled steroids.",
    "Candidiasis is easily treated with topical clotrimazole.",
    "Ciclesonide is a prodrug activated by bronchial esterases with less frequent candidiasis.",
    "Hoarseness results from a direct local effect on the vocal cords.",
    "Maximum improvement may require several weeks of inhaled steroid treatment.",
    "Therapy is continued 10 to 12 weeks then withdrawn to see whether more is needed.",
    "Inhaled corticosteroids are not curative.",
    "Intermittent dosing when symptoms flare is another way to reduce long-term exposure.",
    "Combinations used include salmeterol plus fluticasone and formoterol plus budesonide.",
    "Inhaled corticosteroids include fluticasone, budesonide and betamethasone.",
    "Additional inhaled agents are beclomethasone, flunisolide, ciclesonide, triamcinolone and mometasone.",
    "Beclomethasone dose is determined empirically.",
    "Switching from chronic oral to inhaled therapy needs a slow taper to avoid adrenal insufficiency.",
    "Variables influencing effective dose are disease severity, the steroid, the device and the technique.",
    "A mouthpiece delivers more aerosol than a face mask when the patient can follow instructions.",
    "A face mask is used for babies, toddlers and anyone who cannot follow instructions.",
    "A spacer extends the travel time of the aerosol so a difficult actuation technique is not needed.",
    "With a spacer, inhale slowly and deeply then hold the breath for 5 seconds.",
    "A spacer with a face mask needs 5 to 10 regular breaths per puff.",
    "An MDI alone needs the patient to actuate and then inhale, with a 5 second breath hold.",
    "Systemic glucocorticoids are methylprednisolone and prednisolone.",
    "Prednisolone for exacerbations is 40 to 60 mg per day in adults.",
    "Children get 1 to 2 mg per kg per day for a maximum of 5 to 10 days.",
    "Adrenal suppression dissipates within 1 to 2 weeks.",
    "Cortisol has an equivalent dose of 4 mg and a potency of 1.",
    "Cortisone is the least potent glucocorticoid in the table.",
    "Prednisone and prednisolone have an equivalent dose of 1 mg and a potency of 4.",
    "Methylprednisolone has an equivalent dose of 0.8 mg and a potency of 5.",
    "Dexamethasone and betamethasone are the most potent, with potency 25 to 50.",
    "HPA axis suppression is not significant until budesonide or beclomethasone exceeds 1500 ug per day in adults.",
    "In children the HPA threshold is above 400 ug per day.",
    "Bone resorption shows modest but significant effects at doses as low as 500 ug per day.",
    "Candidiasis incidence is under 5 percent and is reduced by a spacer device.",
    "Skin thinning and purpura are dose-related with beclomethasone from 400 to 2000 ug per day.",
    "No discernible effect on growth is seen when all studies are considered.",
    "Systemic steroid effects include hypertension, hyperglycemia, osteoporosis, myopathy and cataracts.",
    "Cushing syndrome habitus is fat redistribution, striae and ecchymoses.",
    "A 5 to 10 day course rarely causes toxicity.",
    "Brief course effects are mood disturbance, increased appetite, impaired glucose control and candidiasis.",
    "Cysteinyl leukotrienes come from the lipoxygenase pathway acting on arachidonic acid.",
    "The three cysteinyl leukotrienes are leukotriene C4, D4 and E4.",
    "All three are potent constrictors of bronchial smooth muscle.",
    "Leukotriene D4 is about 1000 times more potent than histamine as a bronchoconstrictor.",
    "Montelukast and zafirlukast are leukotriene receptor antagonists.",
    "Zileuton is a leukotriene synthesis inhibitor at 5-lipoxygenase.",
    "Zileuton is not commonly prescribed because of hepatic toxicity and is not locally available.",
    "The CysLT1 receptor carries the bronchoconstrictor effect of the leukotrienes.",
    "Leukotriene C4 and D4 are far more potent at CysLT1 than leukotriene E4.",
    "LTRAs are selective high-affinity competitive antagonists and are orally active.",
    "LTRAs are recommended for mild to moderate asthma.",
    "LTRAs reduce bronchoconstriction from antigen exposure and exercise-induced asthma.",
    "LTRAs decrease the requirement for SABA use and work in aspirin-induced asthma.",
    "LTRAs are alternatives to low-dose inhaled steroids in mild chronic asthma.",
    "LTRAs are not indicated for rapid bronchodilation, so a SABA is kept as rescue.",
    "Montelukast is a controller, not a reliever, so the feeling of relief after a dose is anecdotal.",
    "LTRA adverse effects are few because leukotriene production is limited to sites of inflammation.",
    "Very rarely LTRAs cause systemic eosinophilia and a vasculitis like Churg-Strauss syndrome.",
    "Zafirlukast may interact with warfarin and increase the prothrombin time.",
    "The FDA required a boxed warning on montelukast in March 2020 for mental health effects.",
    "Montelukast risks are suicidal behavior in adults and nightmares and behavioral problems in children.",
    "Omalizumab is the first biological agent approved for the treatment of asthma.",
    "Omalizumab is a recombinant humanized monoclonal antibody of the IgG1k subclass against IgE.",
    "IgE bound to omalizumab cannot bind IgE receptors on mast cells and basophils.",
    "Omalizumab is a single subcutaneous injection every 2 to 4 weeks.",
    "Omalizumab is for patients over 12 years with allergies and moderate to severe persistent asthma.",
    "Omalizumab is not an acute bronchodilator and is never a rescue medication.",
    "Omalizumab is effective in chronic recurrent urticaria and peanut allergy.",
    "Omalizumab causes anaphylaxis in 0.1 percent and a higher frequency of various malignancies.",
    "Mepolizumab and reslizumab target interleukin-5 and benralizumab targets its receptor.",
    "The anti-IL-5 agents prevent exacerbations in patients with peripheral eosinophilia.",
    "Dupilumab targets interleukin-4 and works with or without peripheral eosinophilia.",
    "Oxygen is given initially to all patients at risk for hypoxemia, targeting saturation of at least 95 percent.",
    "Delivery is by nasal cannula or mask, chosen by what the patient tolerates.",
    "A nasal cannula usually delivers a lower flow than a face mask.",
    "Nebulization may be given through an oxygen-driven system via the face mask.",
    "Inhaled glucocorticoids are the drug of choice for asthma control."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"How does the trans define asthma?", lvl:1, opts:["A fixed narrowing of the airways caused by irreversible destruction of alveoli", "An acute infection of the bronchioles affecting mainly infants under two", "An episodic narrowing of airway walls from an underlying chronic inflammatory disorder", "A purely allergic condition that never occurs without a detectable allergen"], a:2, r:"An episodic narrowing of airway walls thought to be caused by an underlying chronic inflammatory disorder (Sec. III)."},
  {q:"What word does the trans use for asthma's many variations?", lvl:1, opts:["Homogeneous, since every patient follows the same clinical course", "Heterogeneous, with chronic airway inflammation as the usual feature", "Idiopathic, since no underlying mechanism has ever been identified at all", "Monophasic, since the disease presents only once in a lifetime"], a:1, r:"Asthma is a disease with many variations, heterogeneous, usually characterized by chronic airway inflammation (Sec. III)."},
  {q:"Is all asthma allergic?", lvl:1, opts:["Yes, every case is driven by an IgE-mediated allergic response", "Yes, unless the patient also happens to have a viral infection", "No, and in fact the allergic form is the rarest of the types", "No, although the allergic form is the most common type"], a:3, r:"Note: not all asthma is allergic. The most common type, allergic, is represented by Figure No. 1 (Sec. III)."},
  {q:"What initiates the inflammatory response in allergic asthma?", lvl:1, opts:["Bacteria colonising the bronchial epithelium and then releasing their endotoxin", "Direct mechanical injury to the airway smooth muscle during coughing", "A rise in cyclic AMP inside the bronchial smooth muscle cells", "Allergens entering the lumen and interacting with IgE on inflammatory cells"], a:3, r:"Allergens enter the lumen and initiate the inflammatory response by interacting with IgEs bound to the inflammatory cells (Sec. III)."},
  {q:"Which changes does the trans list in the airway wall?", lvl:1, opts:["Alveolar destruction, bullae formation and loss of elastic recoil", "Caseating granuloma formation with central necrosis", "Fibrin deposition within the capillaries of the alveolar septa", "Plasma leakage, edema, vasodilation and angiogenesis"], a:3, r:"There is plasma leakage, edema, vasodilation, angiogenesis, and also activation of parasympathetic and sensory nerves (Sec. III)."},
  {q:"What symptoms does the trans list for asthma?", lvl:1, opts:["Coughing, wheezing, chest tightness and shortness of breath", "Fever, body aches and systemic malaise with myalgia", "Productive purulent sputum together with pleuritic chest pain and fever", "Stridor on inspiration with a hoarse barking cough"], a:0, r:"Symptoms include coughing, wheezing, chest tightness, and shortness of breath (Sec. III)."},
  {q:"Why is acute bronchitis rejected as Maya's diagnosis?", lvl:1, opts:["It would not explain her recurrent symptoms over several years", "It never follows an upper respiratory tract infection of viral origin", "It cannot occur in a child who is older than two years of age", "It would not produce any wheezing on chest auscultation at all"], a:0, r:"With the history, it would not explain the recurrent symptoms (Sec. II)."},
  {q:"Why is bronchiolitis rejected as Maya's diagnosis?", lvl:1, opts:["The usual age group is infants around two years old or younger", "Bronchiolitis never produces wheezing or shortness of breath", "Bronchiolitis is always accompanied by a documented high fever", "Bronchiolitis would not respond to a beta-2 agonist at all"], a:0, r:"The age group is usually infants, around 2 years old or younger, younger than Maya, and it is not usually recurrent (Sec. II)."},
  {q:"Which second messenger promotes bronchodilation?", lvl:1, opts:["Cyclic AMP, raised by beta agonists and by theophylline", "Cyclic GMP alone, raised only by the nitric oxide pathway", "Inositol trisphosphate released from membrane phospholipids", "Intracellular calcium, released from the dense tubular system"], a:0, r:"Bronchodilation is promoted by cAMP (Sec. IV)."},
  {q:"How do beta-adrenoceptor agonists raise cyclic AMP?", lvl:1, opts:["They slow the rate of its degradation by the phosphodiesterase enzyme", "They increase the rate of its synthesis by adenylyl cyclase", "They block adenosine receptors on the smooth muscle cell", "They inhibit acetylcholine at the muscarinic receptor"], a:1, r:"Beta-adrenoceptor agonists increase the rate of its synthesis by adenylyl cyclase (Sec. IV)."},
  {q:"How does theophylline raise cyclic AMP?", lvl:1, opts:["By slowing the rate of its degradation through phosphodiesterase inhibition", "By speeding its synthesis through stimulation of adenylyl cyclase", "By increasing the conductance of the calcium-sensitive potassium channels", "By blocking muscarinic receptors on the airway smooth muscle"], a:0, r:"Phosphodiesterase inhibitors such as theophylline slow the rate of its degradation (Sec. IV)."},
  {q:"What is the main mechanism of the adrenergic receptor agonists?", lvl:1, opts:["Binding beta receptors, stimulating adenylyl cyclase and raising cyclic AMP", "Blocking muscarinic receptors on the airway smooth muscle directly", "Inhibiting the 5-lipoxygenase enzyme within the arachidonic acid pathway itself", "Preventing IgE from binding to its receptor on the mast cell"], a:0, r:"Bind to beta receptors on airway smooth muscle cells, stimulate adenylyl cyclase, increase cyclic AMP, relaxing airway smooth muscles (Sec. V)."},
  {q:"What is the second mechanism of the adrenergic agonists on smooth muscle?", lvl:1, opts:["Direct blockade of the voltage-gated sodium channels of the airway smooth muscle cells", "Inhibition of the sodium and potassium ATPase pump in the smooth muscle cell membrane", "Release of nitric oxide from the overlying airway epithelium", "Increased conductance of calcium-sensitive potassium channels, giving hyperpolarization"], a:3, r:"Increase conductance of calcium-sensitive potassium channels, giving membrane hyperpolarization and relaxation (Sec. V)."},
  {q:"On which inflammatory cells do adrenergic agonists also act?", lvl:1, opts:["Only on the mast cells resident within the airway wall", "Only on the circulating neutrophils and all of their marrow precursors", "Alveolar macrophages and type II pneumocytes exclusively", "Mast cells, basophils, eosinophils, neutrophils and lymphocytes"], a:3, r:"Binds to beta receptors in mast cells, basophils, eosinophils, neutrophils and lymphocytes (Sec. V)."},
  {q:"Why are nonselective adrenergic agonists less useful in asthma?", lvl:1, opts:["They bind receptors other than beta-2 and raise cardiac rate and force", "They are not absorbed at all when given by the inhaled route", "They cannot reach the bronchial smooth muscle of any of the small airways", "They are too selective for beta-2 receptors to act anywhere else"], a:0, r:"They bind to adrenergic receptors other than beta-2 and produce other effects, such as increasing the rate and force of cardiac contraction mediated by beta-1 receptors (Sec. VI)."},
  {q:"Which receptors does epinephrine stimulate?", lvl:1, opts:["Only beta-2 receptors on airway smooth muscle", "Only the alpha-1 receptors of the vasculature", "Muscarinic M1, M2 and M3 receptors", "Alpha, beta-1 and beta-2 receptors"], a:3, r:"Stimulates alpha, beta-1 and beta-2 receptors (Sec. VI)."},
  {q:"How quickly does inhaled epinephrine reach maximum bronchodilation?", lvl:1, opts:["Within `5 minutes`, lasting `12 hours`", "Within `60 minutes` of inhalation, lasting for `4` to `6 hours`", "Within `30 minutes`, lasting `2` to `3 hours`", "Within `15 minutes`, lasting `60` to `90 minutes`"], a:3, r:"Rapidly acting: max bronchodilation within 15 minutes and lasts 60 to 90 minutes after inhalation (Sec. VI)."},
  {q:"What are the undesirable effects of epinephrine?", lvl:1, opts:["Tachycardia, arrhythmia and worsening angina pectoris", "Dry mouth and oropharyngeal candidiasis", "Nightmares and behavioral problems in children", "Bone resorption and thinning of the skin"], a:0, r:"Undesirable side effects: tachycardia, arrhythmia, worsening angina pectoris (Sec. VI)."},
  {q:"What is the inhaled dose of isoproterenol?", lvl:1, opts:["`80` to `120 mcg` as an aerosol", "`18 mcg` once daily by inhalation", "`400 mcg` twice daily by inhalation", "`1` to `2 mg/kg` per day"], a:0, r:"Inhalation of 80 to 120 mcg as an aerosol (Sec. VI)."},
  {q:"Why did isoproterenol fall out of use?", lvl:1, opts:["It was found to cause irreversible pulmonary fibrosis in children", "Increased mortality in the United Kingdom in the `1960s` from cardiac dysrhythmias", "It was withdrawn after reports of severe hepatic toxicity", "It proved to have no bronchodilator effect in clinical trials"], a:1, r:"Increased mortality in the UK in the 1960s due to cardiac dysrhythmias; now rarely used for asthma (Sec. VI)."},
  {q:"How does ephedrine differ from epinephrine?", lvl:1, opts:["Shorter duration, no oral activity and far greater potency", "Longer duration, oral activity, much lower potency and pronounced central effects", "Identical duration and potency but no central nervous system effects", "It is selective for beta-2 receptors while epinephrine is not"], a:1, r:"Longer duration than epinephrine, oral activity, much lower potency, pronounced central effects (Sec. VI)."},
  {q:"Where was ephedrine used long before Western medicine adopted it?", lvl:1, opts:["India", "Egypt", "Greece", "China"], a:3, r:"Used in China long before introduction into Western medicine (Sec. VI)."},
  {q:"What is the role of a short-acting beta-2 agonist?", lvl:1, opts:["Prophylactic control of asthma, taken every single day", "Immediate symptomatic relief, prescribed as needed", "Suppression of the underlying airway inflammation", "Prevention of exacerbations in eosinophilic asthma"], a:1, r:"Short-acting: immediate symptomatic relief, prescribed on a PRN basis (Sec. VII)."},
  {q:"What is the role of a long-acting beta-2 agonist?", lvl:1, opts:["Rapid rescue from an acute attack of bronchospasm", "Replacement of the inhaled corticosteroid in mild asthma", "Treatment of the acute asthma exacerbation in the emergency room setting", "Prophylactic control of asthma, as an add-on to inhaled steroids"], a:3, r:"Long-acting: prophylactic control of asthma, add-on to inhaled steroids (Sec. VII)."},
  {q:"Which drugs are named as short-acting beta-2 agonists?", lvl:1, opts:["Salmeterol, formoterol, fenoterol and clenbuterol", "Salbutamol, terbutaline, levalbuterol, metaproterenol and pirbuterol", "Ipratropium, tiotropium and aclidinium, the muscarinic antagonists", "Montelukast, zafirlukast and zileuton, the leukotriene pathway drugs"], a:1, r:"**Salbutamol, terbutaline, levalbuterol, metaproterenol, pirbuterol** (Sec. VII)."},
  {q:"What is the other name for salbutamol?", lvl:1, opts:["Levalbuterol", "Albuterol", "Terbutaline", "Procaterol"], a:1, r:"Salbutamol, also called albuterol, is the most common SABA available (Sec. VII)."},
  {q:"What is the onset of an inhaled short-acting beta-2 agonist?", lvl:1, opts:["`1` to `5 minutes`", "`30 minutes`", "`60 minutes`", "`2` to `3 hours`"], a:0, r:"Inhaled: onset of action 1 to 5 minutes (Sec. VII)."},
  {q:"How long does inhaled short-acting beta-2 agonist bronchodilation last?", lvl:1, opts:["`12 hours`", "`24 hours`", "`4` to `6 hours`", "`60` to `90 minutes`"], a:2, r:"Bronchodilation for 4 to 6 hrs (Sec. VII)."},
  {q:"What is the onset of an oral short-acting beta-2 agonist?", lvl:1, opts:["`30 minutes`, peaking in `2` to `3 hours`", "`1` to `5 minutes`, peaking in `60 minutes`", "`6 hours`, peaking at `24 hours`", "`15 minutes`, peaking in `30 minutes`"], a:0, r:"Oral: onset of action 30 mins, peaks in 2 to 3 hrs (Sec. VII)."},
  {q:"What adverse effects does the oral route of a SABA produce?", lvl:1, opts:["Tremulousness, muscle cramps, arrhythmias and metabolic disturbances", "Oropharyngeal candidiasis and dysphonia", "Dry mouth, which is said to be the only frequent side effect of this class", "Nightmares and behavioral problems in children"], a:0, r:"**AE: tremulousness, muscle cramps, arrhythmias, metabolic disturbances** (Sec. VII)."},
  {q:"Why does inhaled SABA have few adverse effects?", lvl:1, opts:["The inhaled fraction does not pass through hepatic first-pass metabolism", "The drug is destroyed in the airway before it can be absorbed", "The dose used by inhalation is identical to the oral dose", "Inhaled drug is excreted unchanged by the kidney within minutes"], a:0, r:"The inhaled fraction of the dose does not pass through hepatic first-pass metabolism, which is why it has few adverse effects (Sec. VII)."},
  {q:"Which additional routes are available for terbutaline?", lvl:1, opts:["Rectal and transdermal, but no injectable route", "Intrathecal and intraosseous, under specialist supervision", "Topical application to the nasal mucosa as a spray", "Subcutaneous, intravenous and intramuscular"], a:3, r:"Terbutaline additional route: subcutaneous, IV, IM (Sec. VII)."},
  {q:"Which drugs are the long-acting beta-2 agonists?", lvl:1, opts:["Salmeterol, formoterol, fenoterol and clenbuterol", "Salbutamol, terbutaline and pirbuterol", "Theophylline, theobromine and caffeine", "Mepolizumab, reslizumab and benralizumab"], a:0, r:"Salmeterol, formoterol, fenoterol, clenbuterol (Sec. VIII)."},
  {q:"How long does LABA bronchodilation last?", lvl:1, opts:["`4` to `6 hours`", "`12 hours`", "`24 hours`", "`60` to `90 minutes`"], a:1, r:"Longer duration of bronchodilation, 12 hrs (Sec. VIII)."},
  {q:"Why are LABAs never used as monotherapy?", lvl:1, opts:["They are too short-acting to be used alone", "They cause candidiasis when used without a steroid", "They are only available in combination products", "They have no anti-inflammatory action"], a:3, r:"No anti-inflammatory action, hence not used for monotherapy (Sec. VIII)."},
  {q:"What property gives LABAs their long duration?", lvl:1, opts:["Renal excretion of an active metabolite over many hours", "High lipophilicity with slow dissociation from the receptor environment", "Binding to the plasma albumin with slow release into the circulation", "Covalent modification of the beta-2 receptor itself"], a:1, r:"High lipophilicity, slow dissociation from the receptor environment (Sec. VIII)."},
  {q:"What is tachyphylaxis in this context?", lvl:1, opts:["An immediate hypersensitivity reaction to the inhaled drug itself", "Receptor desensitization with a diminished effect over time", "A paradoxical bronchoconstriction after the first dose", "Accumulation of drug in the plasma with repeated dosing"], a:1, r:"Tachyphylaxis: receptor desensitization, a diminished effect (Sec. VIII)."},
  {q:"Where does desensitization occur most rapidly?", lvl:1, opts:["In the beta-2 receptors of bronchial smooth muscle", "In the muscarinic receptors of the airway", "In the CysLT1 receptors of the airway wall", "In the receptors of mast cells and lymphocytes"], a:3, r:"Does rapidly occur in receptors of mast cells and lymphocytes following exposure (Sec. VIII)."},
  {q:"Which neurotransmitter promotes bronchoconstriction?", lvl:1, opts:["Acetylcholine, released by the vagus nerves", "Noradrenaline, released by sympathetic fibres", "Dopamine, released from the carotid body", "Histamine, released from circulating basophils"], a:0, r:"Acetylcholine is the neurotransmitter in the parasympathetic nervous system released by vagus nerves that promotes bronchoconstriction (Sec. X)."},
  {q:"What is the prototype anticholinergic bronchodilator?", lvl:1, opts:["Ipratropium bromide", "Tiotropium bromide", "Aclidinium", "Atropine"], a:3, r:"Atropine is the prototype (Sec. X)."},
  {q:"Which plant led to the discovery of atropine as a bronchodilator?", lvl:1, opts:["Ephedra sinica, which was used in China for respiratory complaints", "Datura stramonium, whose leaves were used for asthma in India", "Atropa belladonna, used in Italy for cosmetic purposes", "Digitalis purpurea, used in England for dropsy"], a:1, r:"Datura stramonium leaves used for asthma treatment in India led to its discovery as a bronchodilator (Sec. X)."},
  {q:"Which mediators does atropine block the bronchoconstrictive effects of?", lvl:1, opts:["Leukotriene C4, D4 and E4", "Interleukin-4 and interleukin-5", "Immunoglobulin E together with its own cell surface receptor", "Histamine, bradykinin and eicosanoids"], a:3, r:"Blocks bronchoconstrictive effects of histamine, bradykinin and eicosanoids (Sec. X)."},
  {q:"What is ipratropium bromide chemically?", lvl:1, opts:["A tertiary amine closely related to scopolamine", "A quaternary ammonium derivative of atropine", "A cyclic peptide derived from a plant alkaloid", "A recombinant humanized monoclonal antibody"], a:1, r:"**Quaternary ammonium derivative of atropine** (Sec. XI)."},
  {q:"How does ipratropium bronchodilation compare with that of a SABA?", lvl:1, opts:["It develops faster and is considerably more intense", "It is identical in speed and in intensity", "It develops faster but is much less intense", "It develops more slowly and is less intense"], a:3, r:"Bronchodilation develops more slowly and is less intense compared with SABA (Sec. XI)."},
  {q:"How long may ipratropium last?", lvl:1, opts:["Up to `12 hours`", "Up to `24 hours`", "Up to `90 minutes`", "Up to `6 hours`"], a:3, r:"**May last up to 6 hours** (Sec. XI)."},
  {q:"In which subgroup of asthmatics is the response to ipratropium particularly good?", lvl:1, opts:["Those with peripheral blood eosinophilia", "Those with psychogenic exacerbations", "Those with aspirin-induced asthma", "Those with exercise-induced bronchoconstriction"], a:1, r:"Particular good response in subgroup of asthmatics with psychogenic exacerbations (Sec. XI)."},
  {q:"What does GINA recommend for moderate to severe acute exacerbations?", lvl:1, opts:["A long-acting beta-2 agonist used on its own", "Ipratropium combined with a short-acting beta-2 agonist", "Montelukast given as a single oral dose", "Omalizumab given by subcutaneous injection in the emergency room"], a:1, r:"Thus recommended in moderate to severe acute exacerbations, GINA (Sec. XI)."},
  {q:"What is the main role of tiotropium and aclidinium?", lvl:1, opts:["Rescue therapy in acute severe asthma", "Treatment of allergic rhinitis in children", "Prevention of exercise-induced bronchoconstriction", "Maintenance therapy for chronic obstructive pulmonary disease"], a:3, r:"Longer duration of action; maintenance therapy for COPD (Sec. XI)."},
  {q:"For whom is tiotropium NOT recommended as an asthma add-on?", lvl:1, opts:["Adults over `60` years of age", "Children `5` years old and below", "Patients with allergic rhinitis", "Patients already taking an inhaled steroid"], a:1, r:"Tiotropium: recently recommended as add-on controller for asthma except 5 years old and below, GINA (Sec. XI)."},
  {q:"From which muscarinic receptor does tiotropium dissociate most rapidly?", lvl:1, opts:["M1", "M3", "M4", "M2"], a:3, r:"Dissociates most rapidly from M2 receptors, giving some degree of receptor selectivity (Sec. XI)."},
  {q:"What do M2 receptors on efferent nerve endings do?", lvl:1, opts:["They directly contract the airway smooth muscle", "They increase mucus secretion from goblet cells", "They have an inhibitory effect on acetylcholine release", "They mediate the tachycardia seen with atropine"], a:2, r:"M2 receptors on efferent nerve endings have an inhibitory effect on ACh release (Sec. XI)."},
  {q:"What is the dose of inhaled tiotropium?", lvl:1, opts:["`18 mcg` once daily, with `24 hour` duration", "`400 mcg` twice daily, with `12 hour` duration", "`80` to `120 mcg` as a single aerosol dose", "`1500 ug` per day in divided doses"], a:0, r:"Tiotropium 18 mcg once daily, 24 hr duration (Sec. XI)."},
  {q:"What is the dose of inhaled aclidinium?", lvl:1, opts:["`18 mcg` once daily, with `24 hour` duration", "`200 mcg` four times daily", "`400 mcg` twice daily, with `12 hour` duration", "`40` to `60 mg` per day"], a:2, r:"Aclidinium 400 mcg twice daily, 12 hr duration (Sec. XI)."},
  {q:"How do ipratropium and tiotropium differ from atropine?", lvl:1, opts:["They produce far more bronchodilation at equivalent doses", "They have no effect at all on heart rate or mucous secretion", "They are absorbed much more efficiently from the lungs", "They have relatively less inhibitory effect on mucociliary clearance"], a:3, r:"Relatively less inhibitory effect on mucociliary clearance, minimizing accumulation of lower airway secretions (Sec. XI)."},
  {q:"What is the only frequent side effect of the anticholinergic agents?", lvl:1, opts:["Tachycardia", "Candidiasis", "Dry mouth", "Tremor"], a:2, r:"Only frequent side-effect: dry mouth (Sec. XI)."},
  {q:"Which methylxanthine is the most effective bronchodilator?", lvl:1, opts:["Theobromine", "Caffeine", "Theophylline", "Doxofylline"], a:2, r:"Of the xanthines, theophylline is the most effective bronchodilator (Sec. XII)."},
  {q:"What is aminophylline?", lvl:1, opts:["A long-acting oral derivative of caffeine taken once each day", "The theophylline-ethylenediamine complex used intravenously", "A prodrug activated by bronchial esterases", "A selective inhibitor of 5-lipoxygenase"], a:1, r:"**Aminophylline: theophylline-ethylenediamine complex, commonly used IV preparation** (Sec. XII)."},
  {q:"Why are methylxanthines third or fourth line therapy?", lvl:1, opts:["They are no longer manufactured anywhere in the world for any clinical purpose", "They have no measurable bronchodilator effect at any therapeutic dose", "They can only be given by the intravenous route", "Modest benefits, a narrow therapeutic index and the need to monitor levels"], a:3, r:"Relegated to 3rd or 4th line asthma therapy: modest benefits, narrow therapeutic index, requires monitoring of drug levels (Sec. XII)."},
  {q:"What is the main mechanism of the methylxanthines?", lvl:1, opts:["Stimulation of adenylyl cyclase at the beta-2 receptor", "Competitive blockade of muscarinic receptors", "Inhibition of the 5-lipoxygenase enzyme", "Inhibition of cyclic nucleotide phosphodiesterases"], a:3, r:"Inhibits cyclic nucleotide phosphodiesterases, preventing hydrolysis of cAMP and cGMP (Sec. XII)."},
  {q:"What is the other named receptor action of the methylxanthines?", lvl:1, opts:["Agonism at the beta-2 adrenergic receptor", "Antagonism at the CysLT1 receptor for the cysteinyl leukotrienes", "Competitive antagonism at adenosine receptors", "Blockade of the histamine H1 receptor"], a:2, r:"**Other mechanisms: competitive antagonists at adenosine receptors** (Sec. XII)."},
  {q:"What does adenosine do in asthmatics?", lvl:1, opts:["Causes bronchoconstriction and potentiates mast cell mediator release", "Causes bronchodilation by raising cyclic AMP levels", "Blocks the release of acetylcholine from vagal endings", "Inhibits the synthesis of cysteinyl leukotrienes"], a:0, r:"Adenosine: bronchoconstriction in asthmatics, potentiates immunologically induced mediator release from lung mast cells (Sec. XII)."},
  {q:"What might histone deacetylase activation by methylxanthines achieve?", lvl:1, opts:["Increased synthesis of new beta-2 receptors on the airway smooth muscle", "Decreased transcription of pro-inflammatory genes, potentiating corticosteroids", "Direct relaxation of the bronchial smooth muscle within a few seconds", "Inhibition of IgE binding to the mast cell receptor"], a:1, r:"The deacetylation of histones could decrease the transcription of several pro-inflammatory genes and potentiate the effect of corticosteroids (Sec. XII)."},
  {q:"Which central nervous system effects do the methylxanthines cause?", lvl:1, opts:["Sedation, lethargy, confusion and respiratory depression with apnea", "Extrapyramidal rigidity, bradykinesia and a resting pill-rolling tremor of the hands", "Headache, anxiety, restlessness, agitation, insomnia, dizziness and seizures", "Peripheral neuropathy with a glove and stocking pattern of sensory loss"], a:2, r:"Adverse CNS effects: headache, anxiety, restlessness, agitation, insomnia, dizziness, and seizures (Sec. XII)."},
  {q:"What causes urticaria with aminophylline?", lvl:1, opts:["Direct histamine release from skin mast cells", "Accumulation of theophylline in the dermis", "An interaction with the inhaled corticosteroid", "Hypersensitivity to the ethylenediamine salt"], a:3, r:"Urticaria due to the hypersensitivity to the ethylenediamine salt in aminophylline (Sec. XII)."},
  {q:"What effect do methylxanthines have on skeletal muscle?", lvl:1, opts:["They cause a dose-related proximal myopathy of the limb girdle muscles", "They produce only muscle cramps and tremulousness in the skeletal muscle", "They have no measurable effect at all on any skeletal muscle group", "They improve contractility and reverse diaphragm fatigue in COPD"], a:3, r:"Improve contractility of skeletal muscle and reverse fatigue of the diaphragm in patients with COPD (Sec. XII)."},
  {q:"What proportion of an aerosolized drug reaches the lungs?", lvl:1, opts:["Typically `40%` to `50%`", "Typically `80%` to `90%`", "Essentially all of the delivered dose", "Typically `2%` to `10%`"], a:3, r:"Only a small fraction, typically 2 to 10 percent, of the aerosolized drug is deposited in the lungs (Sec. IX)."},
  {q:"What is the optimal particle size for small airway deposition?", lvl:1, opts:["Between `10` and `20` micrometres", "Below `0.5` micrometres", "Above `20` micrometres", "Between `1` and `5` micrometres"], a:3, r:"The optimal particle size for aerosol deposition in the small airways is between 1 and 5 micrometres (Sec. IX)."},
  {q:"Where do particles larger than 5 micrometres go?", lvl:1, opts:["They reach the alveoli preferentially", "They are deposited in the oropharynx", "They are exhaled without depositing anywhere", "They lodge in the terminal bronchioles"], a:1, r:"Particles larger than 5 micrometres tend to be deposited in the oropharynx (Sec. IX)."},
  {q:"How long should a breath be held after inhalation?", lvl:1, opts:["At least `30 seconds`", "At least `1 minute`", "No breath hold is needed at all", "At least `5 seconds`"], a:3, r:"Slower inhalation followed by at least 5 seconds of breath-holding after inhalation is crucial (Sec. IX)."},
  {q:"Do glucocorticoids relax airway smooth muscle?", lvl:1, opts:["Yes, directly and within a few minutes of their administration", "Yes, but only when given by the intravenous route", "No, and they have no useful effect on asthma outcomes of any kind", "No, they reduce bronchial hyperreactivity and exacerbation frequency instead"], a:3, r:"They do not relax airway smooth muscle directly but reduce bronchial hyperreactivity and reduce the frequency of asthma exacerbations if taken regularly (Sec. XIII)."},
  {q:"What is the most important anti-inflammatory action of the glucocorticoids?", lvl:1, opts:["Modulation of cytokine and chemokine production", "Inhibition of airway infiltration by lymphocytes, eosinophils and mast cells", "Inhibition of eicosanoid synthesis in the airway wall", "Decreased vascular permeability within the bronchial mucosa"], a:1, r:"Most important action is inhibition of the infiltration of asthmatic airways by lymphocytes, eosinophils, and mast cells (Sec. XIII)."},
  {q:"Which are the most effective drugs in the treatment of asthma?", lvl:1, opts:["The short-acting beta-2 agonists", "The methylxanthines", "The glucocorticoids", "The leukotriene receptor antagonists"], a:2, r:"Most effective drugs used in the treatment of asthma (Sec. XIII)."},
  {q:"How are inhaled corticosteroids labelled?", lvl:1, opts:["Relievers, for use at the onset of an attack", "Rescue medication for status asthmaticus", "Controllers, effective only so long as they are taken", "Biologics for difficult-to-control asthma"], a:2, r:"Inhaled corticosteroids are labeled controllers. They are effective only so long as they are taken (Sec. XIV)."},
  {q:"What are the two special local problems of inhaled corticosteroids?", lvl:1, opts:["Oropharyngeal candidiasis and dysphonia", "Dry mouth and urinary retention", "Tremor and muscle cramps", "Nightmares and behavioral problems"], a:0, r:"A special problem caused by inhaled topical corticosteroids is the occurrence of oropharyngeal candidiasis and dysphonia (Sec. XIV)."},
  {q:"How is inhaled steroid candidiasis treated?", lvl:1, opts:["Oral fluconazole for `14` days", "Intravenous amphotericin B", "Stopping the inhaled steroid permanently", "Topical clotrimazole"], a:3, r:"The candidiasis is easily treated with topical clotrimazole (Sec. XIV)."},
  {q:"Which inhaled corticosteroid is a prodrug activated by bronchial esterases?", lvl:1, opts:["Fluticasone", "Ciclesonide", "Budesonide", "Mometasone"], a:1, r:"Ciclesonide, a prodrug activated by bronchial esterases, is comparably effective and associated with less frequent candidiasis (Sec. XIV)."},
  {q:"What causes the hoarseness of inhaled corticosteroids?", lvl:1, opts:["A direct local effect on the vocal cords", "Systemic absorption affecting the laryngeal nerve", "Candidal infection of the larynx itself", "Drying of the airway by the propellant"], a:0, r:"Hoarseness can result from a direct local effect of inhaled corticosteroids on the vocal cords (Sec. XIV)."},
  {q:"For how long is inhaled corticosteroid therapy continued before withdrawal is tried?", lvl:1, opts:["`10` to `12` weeks", "`5` to `10` days", "`1` to `2` weeks", "`6` months at minimum"], a:0, r:"This therapy is continued for 10 to 12 weeks and then withdrawn to determine whether more prolonged therapy is needed (Sec. XIV)."},
  {q:"Which inhaled corticosteroid combinations does the trans name?", lvl:1, opts:["Salbutamol plus ipratropium, and theophylline plus aminophylline", "Salmeterol plus fluticasone, and formoterol plus budesonide", "Montelukast plus zafirlukast", "Omalizumab plus mepolizumab"], a:1, r:"For example salmeterol plus fluticasone, formoterol plus budesonide (Sec. XIV)."},
  {q:"What must be done when switching from chronic oral to inhaled steroid therapy?", lvl:1, opts:["Stop the oral steroid therapy abruptly on the first inhaled dose", "Double the inhaled dose for the first two weeks", "Give a course of intravenous hydrocortisone first", "Taper the oral therapy slowly to avoid adrenal insufficiency"], a:3, r:"One of the cautions in switching patients from chronic oral to ICS therapy is to taper oral therapy slowly to avoid precipitation of adrenal insufficiency (Sec. XIV)."},
  {q:"Which variables influence the effective inhaled steroid dose?", lvl:1, opts:["Only the patient's age in years and their measured body weight in kilograms", "Only the clinical severity of the underlying asthmatic disease", "Only the particular corticosteroid molecule that has been chosen", "Disease severity, the steroid used, the device and the technique"], a:3, r:"Variables influencing effective dose: severity of the disease, particular steroid used, device used for drug delivery, technique in device usage (Sec. XIV)."},
  {q:"When is a mouthpiece preferred over a face mask for nebulization?", lvl:1, opts:["When the patient can be instructed to inhale deeply through it", "When the patient is an infant or a child with developmental delay", "When the drug being given is an inhaled corticosteroid", "Whenever a spacer device is not available in the clinic"], a:0, r:"Give mouthpiece when we can instruct the patient on how to properly use it and do deep inhalation; it delivers more aerosol than a face mask (Sec. XV)."},
  {q:"When is a face mask used for nebulization?", lvl:1, opts:["When the patient is a cooperative adolescent or a cooperative adult", "When a higher rate of aerosol delivery to the lung is required", "Whenever an inhaled corticosteroid rather than a bronchodilator is given", "When the patient cannot follow instructions for deep breathing"], a:3, r:"Give face mask when a patient (baby, toddler, or those with developmental delay, even an adult) cannot follow instructions (Sec. XV)."},
  {q:"What does a spacer do to the aerosol?", lvl:1, opts:["Extends its travel time so the patient can inhale slowly", "Increases the particle size so more reaches the oropharynx", "Heats the aerosol so that it penetrates further", "Removes the need for any breath holding at all"], a:0, r:"A spacer extends the travel time of the aerosol drugs, giving the patient more time to do a slow and deep inhalation (Sec. XV)."},
  {q:"How many breaths are taken with a spacer and face mask per puff?", lvl:1, opts:["One single deep breath", "`20` to `30` rapid breaths", "`5` to `10` regular breaths", "No breathing technique is needed"], a:2, r:"Make sure the mask is sealing the nose and mouth, then actuate with regular breaths, 5 to 10 breaths, to deliver the dose per puff (Sec. XV)."},
  {q:"Which systemic glucocorticoids does the trans name?", lvl:1, opts:["Fluticasone and budesonide", "Dexamethasone and betamethasone", "Cortisone and cortisol", "Methylprednisolone and prednisolone"], a:3, r:"Glucocorticoids systemic: methylprednisolone, prednisolone (Sec. XVI)."},
  {q:"What is the adult prednisolone dose for an exacerbation?", lvl:1, opts:["`1` to `2 mg/kg` per day", "`4 mg/kg` per dose every `6 hours`", "`40` to `60 mg` per day", "`5` to `10 mg` per day"], a:2, r:"Prednisolone: 40 to 60 mg per day or equivalent (Sec. XVI)."},
  {q:"What is the paediatric systemic steroid dose for an exacerbation?", lvl:1, opts:["`1` to `2 mg/kg` per day for a maximum of `5` to `10` days", "`40` to `60 mg` per day continued for a full `2` weeks without a taper", "`0.1 mg/kg` per day continued indefinitely as maintenance therapy", "`4 mg/kg` per day given for a full `1` month before stopping"], a:0, r:"Children: 1 to 2 mg per kg per day, given for a maximum of 5 to 10 days (Sec. XVI)."},
  {q:"How long does adrenal suppression from a short steroid course last?", lvl:1, opts:["It dissipates within `1` to `2` weeks", "It persists for at least `6` months", "It is permanent once it has occurred and never reverses", "It lasts exactly `24 hours`"], a:0, r:"Any suppression of adrenal function dissipates within 1 to 2 weeks (Sec. XVI)."},
  {q:"Which glucocorticoid is the basis for the potency scale?", lvl:1, opts:["Prednisolone, the commonest clinical agent", "Dexamethasone, the most potent agent", "Cortisol, the natural steroid hormone", "Cortisone, the least potent agent"], a:2, r:"Cortisol: natural steroid hormone, hence the basis for the potency (Sec. XVI)."},
  {q:"Which glucocorticoid is the least potent?", lvl:1, opts:["Cortisol", "Cortisone", "Prednisone", "Methylprednisolone"], a:1, r:"Cortisone: least potent (Sec. XVI)."},
  {q:"Which glucocorticoids are the most potent?", lvl:1, opts:["Prednisone and prednisolone", "Dexamethasone and betamethasone", "Cortisol and cortisone", "Methylprednisolone and budesonide"], a:1, r:"Dexamethasone and betamethasone: most potent (Sec. XVI)."},
  {q:"What is the glucocorticoid potency of prednisolone?", lvl:1, opts:["`1`", "`5`", "`4`", "`25` to `50`"], a:2, r:"Prednisolone: equivalent dose 1 mg, glucocorticoid potency 4 (Sec. XVI)."},
  {q:"Above what inhaled dose in adults does HPA suppression become a risk?", lvl:1, opts:["Above `1500 ug` per day of budesonide or beclomethasone", "Above `400 ug` per day of either budesonide or beclomethasone", "Above `500 ug` per day of any inhaled steroid", "Above `100 ug` per day of fluticasone"], a:0, r:"No significant risk until doses of budesonide or beclomethasone increased to above 1500 ug per day in adults (Sec. XVII)."},
  {q:"Above what inhaled dose in children does HPA suppression become a risk?", lvl:1, opts:["Above `1500 ug` per day", "Above `400 ug` per day", "Above `2000 ug` per day", "Above `1000 ug` per day"], a:1, r:"Or above 400 ug per day in children (Sec. XVII)."},
  {q:"At what dose does bone resorption begin to show effects?", lvl:1, opts:["Possibly as low as `500 ug` per day", "Only above `2000 ug` per day", "Only above `1500 ug` per day", "Only with systemic and never inhaled steroid"], a:0, r:"Bone resorption: modest but significant effects at doses possibly as low as 500 ug per day (Sec. XVII)."},
  {q:"What is the incidence of candidiasis with inhaled steroids?", lvl:1, opts:["About `30%`, unaffected by the device used", "Under `5%`, reduced by use of a spacer device", "Above `50%` in all treated patients", "Zero, since candidiasis is only ever a systemic effect"], a:1, r:"Candidiasis: incidence under 5 percent, reduced by use of spacer device (Sec. XVII)."},
  {q:"What does the trans conclude about growth and inhaled steroids?", lvl:1, opts:["Growth is reliably reduced by about `3 cm` per year", "Growth arrest is universal above `400 ug` per day", "Growth is accelerated by inhaled corticosteroid use", "No discernible effects on growth when all studies are considered"], a:3, r:"Growth retardation: difficult to separate effect of disease from effect of treatment, but no discernible effects on growth when all studies are considered (Sec. XVII)."},
  {q:"What is the characteristic habitus of systemic steroid excess?", lvl:1, opts:["Fat redistribution, striae and ecchymoses, that is Cushing syndrome", "Clubbing of the fingers with cyanosis", "Pigmentation of the buccal mucosa, the skin creases and any old scars", "Exophthalmos with lid lag, pretibial myxedema and acropachy"], a:0, r:"Characteristic habitus: fat redistribution, striae, and ecchymoses, Cushing's syndrome (Sec. XVII)."},
  {q:"Which adverse effects are commonest during a brief systemic steroid course?", lvl:1, opts:["Osteoporosis, proximal myopathy, cataracts and growth arrest in children", "Growth arrest with permanent adrenal failure requiring replacement", "Tremor, muscle cramps, arrhythmias and a metabolic disturbance of the serum potassium", "Mood disturbances, increased appetite, impaired glucose control and candidiasis"], a:3, r:"Most common adverse effects during a brief course: mood disturbances, increased appetite, impaired glucose control in diabetics, candidiasis (Sec. XVII)."},
  {q:"From which pathway are the cysteinyl leukotrienes produced?", lvl:1, opts:["The lipoxygenase pathway acting on arachidonic acid", "The cyclooxygenase pathway acting on arachidonic acid", "The phosphodiesterase pathway acting on cyclic AMP", "The adenylyl cyclase pathway acting on ATP"], a:0, r:"Inflammatory mediators produced from the lipoxygenase pathway: arachidonic acid, 5-lipoxygenase, CysLTs (Sec. XVIII)."},
  {q:"Which three cysteinyl leukotrienes does the trans name?", lvl:1, opts:["Leukotriene A4, leukotriene B4 and leukotriene C4 together", "Prostaglandin D2, E2 and F2 alpha", "Leukotriene C4, leukotriene D4 and leukotriene E4", "Thromboxane A2, B2 and prostacyclin"], a:2, r:"Leukotriene C4, leukotriene D4, leukotriene E4 (Sec. XVIII)."},
  {q:"How much more potent is leukotriene D4 than histamine as a bronchoconstrictor?", lvl:1, opts:["About `10` times", "About `100` times", "About `5` times", "About `1000` times"], a:3, r:"LTD4 is about 1000 times more potent than histamine as a bronchoconstrictor (Sec. XVIII)."},
  {q:"Which drugs are the leukotriene receptor antagonists?", lvl:1, opts:["Zileuton alone", "Omalizumab and dupilumab", "Theophylline and aminophylline", "Montelukast and zafirlukast"], a:3, r:"Leukotriene-receptor antagonists: montelukast, zafirlukast (Sec. XVIII)."},
  {q:"What is zileuton?", lvl:1, opts:["A competitive antagonist at the CysLT1 receptor", "A potent and selective inhibitor of 5-lipoxygenase", "A monoclonal antibody directed against interleukin-5", "A quaternary ammonium derivative of atropine"], a:1, r:"Zileuton: potent and selective inhibitor of 5-lipoxygenase (Sec. XVIII)."},
  {q:"Why is zileuton not commonly prescribed?", lvl:1, opts:["Renal toxicity requiring frequent monitoring", "It has no effect on the leukotriene pathway", "Hepatic toxicity, and it is not locally available", "It can only ever be given by subcutaneous injection"], a:2, r:"Not commonly prescribed due to hepatic toxicity; not locally available (Sec. XVIII)."},
  {q:"Which receptor carries the bronchoconstrictor effect of leukotrienes?", lvl:1, opts:["The CysLT2 receptor", "The CysLT1 receptor", "The muscarinic M3 receptor", "The beta-2 adrenergic receptor"], a:1, r:"CysLT1 receptor is responsible for the bronchoconstrictor effect of leukotrienes (Sec. XVIII)."},
  {q:"For which severity of asthma are the leukotriene receptor antagonists recommended?", lvl:1, opts:["Severe refractory asthma only", "Status asthmaticus in the emergency room", "Mild to moderate asthma", "Only asthma complicated by eosinophilia"], a:2, r:"LTRAs are recommended for mild to moderate asthma (Sec. XVIII)."},
  {q:"In which special form of asthma are the LTRAs effective?", lvl:1, opts:["Occupational asthma from isocyanates", "Asthma complicated by bronchiectasis", "Aspirin-induced asthma", "Asthma in patients over `65` years"], a:2, r:"Effectiveness in aspirin-induced asthma (Sec. XVIII)."},
  {q:"Why must a patient on montelukast still carry a SABA?", lvl:1, opts:["LTRAs cause bronchospasm in a minority of patients", "LTRAs are not indicated for rapid bronchodilator therapy", "LTRAs are only ever taken once a week, so cover is needed", "LTRAs are contraindicated during an acute attack"], a:1, r:"Not indicated for rapid bronchodilator therapy; thus patients are instructed to have SABAs on hand as rescue medication (Sec. XVIII)."},
  {q:"Why are LTRA adverse effects few?", lvl:1, opts:["Leukotriene production is limited predominantly to sites of inflammation", "The drugs are not absorbed from the gastrointestinal tract", "The drugs are inactivated by first-pass hepatic metabolism", "The dose used is far below the pharmacologically active range"], a:0, r:"Few, because leukotriene production is limited predominantly to sites of inflammation (Sec. XIX)."},
  {q:"Which rare syndrome has been reported with the LTRAs?", lvl:1, opts:["Stevens-Johnson syndrome with widespread mucosal ulceration and loss of the skin", "Systemic eosinophilia with a vasculitis resembling Churg-Strauss syndrome", "Serotonin syndrome with hyperthermia, rigidity and autonomic instability", "Neuroleptic malignant syndrome"], a:1, r:"Very rarely: systemic eosinophilia and a vasculitis with features similar to Churg-Strauss syndrome (Sec. XIX)."},
  {q:"Which LTRA interacts with warfarin?", lvl:1, opts:["Montelukast, decreasing the prothrombin time", "Zileuton, with no effect on the prothrombin time", "None of them interacts with warfarin at all", "Zafirlukast, increasing the prothrombin time"], a:3, r:"Zafirlukast may interact with warfarin and increase prothrombin time because of its hepatotoxicity (Sec. XIX)."},
  {q:"When did the United States FDA require a boxed warning on montelukast?", lvl:1, opts:["March `2020`", "March `2010`", "January `2000`", "June `2015`"], a:0, r:"US FDA, March 2020, required a boxed warning about the risk of serious mental health adverse effects with montelukast (Sec. XIX)."},
  {q:"Which neuropsychiatric effects of montelukast are reported in children?", lvl:1, opts:["Suicidal behavior and completed suicide", "Nightmares and behavioral problems", "Extrapyramidal movement disorders", "Peripheral neuropathy and paresthesia"], a:1, r:"Nightmares and behavioral problems in children (Sec. XIX)."},
  {q:"What is omalizumab?", lvl:1, opts:["A bispecific antibody targeting interleukin-4 and interleukin-13", "A selective inhibitor of 5-lipoxygenase given by mouth", "A long-acting muscarinic antagonist given by inhalation", "A recombinant humanized monoclonal antibody of the IgG1k subclass against IgE"], a:3, r:"A recombinant humanized monoclonal antibody of the IgG1k subclass, targeted against IgE (Sec. XX)."},
  {q:"How is omalizumab given?", lvl:1, opts:["A single subcutaneous injection every `2` to `4` weeks", "An intravenous infusion repeated every `6 hours` in hospital", "Two inhaled puffs taken twice every day from a metered-dose inhaler", "An oral tablet taken once each night"], a:0, r:"Delivered as a single subcutaneous injection every 2 to 4 weeks (Sec. XX)."},
  {q:"For whom is omalizumab indicated?", lvl:1, opts:["All children from the age of `2` years onwards, whatever the severity of their asthma", "Adults and adolescents over `12` years with allergies and moderate to severe persistent asthma", "Any patient presenting with status asthmaticus", "Patients with chronic obstructive pulmonary disease"], a:1, r:"Indicated for adults and adolescents over 12 years of age with allergies and moderate-to-severe persistent asthma (Sec. XX)."},
  {q:"What is the frequency of anaphylaxis with omalizumab?", lvl:1, opts:["`5%`", "`10%`", "`25%`", "`0.1%`"], a:3, r:"Anaphylaxis 0.1 percent (Sec. XX)."},
  {q:"Which other conditions is omalizumab effective in?", lvl:1, opts:["Chronic obstructive pulmonary disease and emphysema", "Cystic fibrosis and bronchiectasis", "Chronic recurrent urticaria and peanut allergy", "Pulmonary fibrosis and sarcoidosis"], a:2, r:"Effective also in treatment of chronic recurrent urticaria and peanut allergy (Sec. XX)."},
  {q:"Which biologics target interleukin-5 itself?", lvl:1, opts:["Benralizumab alone", "Dupilumab alone", "Mepolizumab and reslizumab", "Omalizumab and benralizumab"], a:2, r:"Targets IL-5: mepolizumab, reslizumab (Sec. XX)."},
  {q:"Which biologic targets the interleukin-5 receptor?", lvl:1, opts:["Mepolizumab", "Reslizumab", "Dupilumab", "Benralizumab"], a:3, r:"Targets IL-5 receptor: benralizumab (Sec. XX)."},
  {q:"Which biologic works with or without peripheral eosinophilia?", lvl:1, opts:["Mepolizumab, which targets interleukin-5", "Dupilumab, which targets interleukin-4", "Benralizumab, which targets the interleukin-5 receptor", "Omalizumab, which targets immunoglobulin E"], a:1, r:"Prevent exacerbations in asthmatic patients with or without peripheral eosinophilia: targets IL-4, dupilumab (Sec. XX)."},
  {q:"What oxygen saturation is the goal in an acute exacerbation?", lvl:1, opts:["At least `88%`", "At least `99%`", "At least `95%`", "At least `92%`"], a:2, r:"Goal of achieving O2 saturation of at least 95 percent (Sec. XXI)."},
  {q:"What decides between a nasal cannula and a face mask?", lvl:1, opts:["The oxygen saturation that was measured on arrival", "The patient's ability to tolerate the device", "The age of the patient in years", "The drug being nebulized at the time"], a:1, r:"Mode of delivery: nasal cannula or mask, determined based on the patient's ability to tolerate such a device (Sec. XXI)."},
  {q:"Which flow is usually lower?", lvl:1, opts:["The face mask", "Both deliver identical flow", "The nasal cannula", "The oxygen-driven nebulizer"], a:2, r:"Usually, nasal cannula will deliver a lower flow than face mask (Sec. XXI)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why does a reliever alone leave asthma badly controlled over time?", lvl:3, opts:["It relaxes smooth muscle but does nothing to the underlying inflammation", "It is absorbed too slowly to reach the airway smooth muscle", "It raises cyclic GMP rather than cyclic AMP in the muscle cell", "It is cleared by first-pass metabolism before reaching the lung"], a:0, r:"Glucocorticoids do not relax airway smooth muscle directly, and beta agonists have sparse anti-inflammatory action. If there is consistent use of reliever, we have to use controller (Sec. VII and XIII)."},
  {q:"Why does a short-acting beta-2 agonist work in minutes while an inhaled steroid takes weeks?", lvl:3, opts:["One is inhaled and the other is swallowed before absorption", "One is more potent at its receptor than the other is at its own", "One relaxes muscle directly, the other must reverse cellular infiltration", "One acts on the airway and the other acts only systemically"], a:2, r:"SABA onset is 1 to 5 minutes inhaled; maximum improvement with inhaled steroids may require several weeks of treatment (Sec. VII and XIV)."},
  {q:"Why is a long-acting beta-2 agonist dangerous when used without a steroid?", lvl:3, opts:["Symptoms improve while the untreated inflammation continues to progress", "The drug directly worsens the inflammation of the airway wall", "The drug loses all bronchodilator effect within the first week", "The drug causes immediate candidiasis of the oropharynx"], a:0, r:"No anti-inflammatory action, hence not used for monotherapy, and desensitization occurs rapidly in mast cell and lymphocyte receptors (Sec. VIII)."},
  {q:"Why does tachyphylaxis affect the anti-inflammatory action more than the bronchodilator action?", lvl:3, opts:["Smooth muscle receptors are destroyed while immune receptors are spared", "The anti-inflammatory action is mediated by cyclic GMP, not cyclic AMP", "Mast cell and lymphocyte receptors desensitize rapidly after exposure", "The anti-inflammatory effect is dose-related and the bronchodilation is not"], a:2, r:"Does rapidly occur in receptors of mast cells and lymphocytes following exposure, which explains the sparse anti-inflammatory action of SABA and LABA (Sec. VIII)."},
  {q:"Why does inhaled salbutamol cause fewer systemic effects than oral salbutamol?", lvl:3, opts:["The inhaled fraction bypasses hepatic first-pass metabolism and acts topically", "The inhaled dose is a hundred times larger than the oral dose", "The inhaled drug is destroyed by esterases in the airway lining", "The oral drug is not absorbed from the gastrointestinal tract at all"], a:0, r:"Topical delivery, relatively few adverse effects at recommended doses, because the inhaled fraction of the dose does not pass through hepatic first-pass metabolism (Sec. VII)."},
  {q:"Why is an ideal inhaled drug either poorly absorbed from the gut or rapidly inactivated by the liver?", lvl:3, opts:["The lung cannot absorb a drug that is well absorbed from the gut", "Most of the dose is swallowed, so systemic exposure comes from the gut", "Hepatic metabolism converts the drug into its active bronchodilator form", "Gut absorption is the only route by which the drug reaches the airway"], a:1, r:"Most of the remainder is swallowed. To minimize side effects, an aerosol drug should either be poorly absorbed from the GI system after swallowing or rapidly inactivated via first-pass hepatic metabolism (Sec. IX)."},
  {q:"Why does particle size determine where an inhaled drug lands?", lvl:3, opts:["Large particles dissolve faster in the airway surface liquid", "Small particles are too heavy to reach the terminal bronchioles", "Particle size only affects the taste and not the deposition", "Large particles impact in the oropharynx and small ones are exhaled again"], a:3, r:"Optimal particle size is between 1 and 5 micrometres; particles larger than 5 tend to be deposited in the oropharynx, while those smaller than 1 are typically exhaled (Sec. IX)."},
  {q:"Why does a spacer improve delivery in a young child?", lvl:3, opts:["It increases the drug dose delivered per actuation of the canister", "It warms the aerosol so that it is more comfortable to inhale", "It slows the aerosol so actuation and inhalation need not be simultaneous", "It removes the need for the child to breathe in at all"], a:2, r:"A spacer extends the travel time of the aerosol so the patient has more time to do a slow and deep inhalation, and does not need a difficult technique (Sec. XV)."},
  {q:"Why is a face mask chosen over a mouthpiece despite delivering less drug?", lvl:3, opts:["A face mask always delivers considerably more aerosol to the lungs than any mouthpiece does", "A patient who cannot follow instructions gets more drug from a mask than from a misused mouthpiece", "A mouthpiece cannot be used with any of the available nebulizer solutions", "A face mask produces no spillage at all while a mouthpiece wastes a great deal of the dose"], a:1, r:"If the patient is non-compliant, use the face mask. It has a lot of spillage, but it is still better than the mouthpiece without inhaling or exhaling (Sec. XV)."},
  {q:"Why does the bronchoconstriction of an inhaled irritant respond to a muscarinic antagonist?", lvl:3, opts:["Irritants act directly on muscarinic receptors in the smooth muscle", "Muscarinic antagonists chemically neutralise the irritant within the airway lumen", "Irritants cause histamine release which muscarinic blockers prevent", "It is a vagal reflex whose motor limb releases acetylcholine onto the muscle"], a:3, r:"Afferent pathways in the vagus nerves travel to the CNS, efferent pathways travel back, and postganglionic fibres release ACh which binds muscarinic receptors on airway smooth muscle, provoking bronchoconstriction (Sec. X)."},
  {q:"Why do some patients respond better to salbutamol plus ipratropium than to salbutamol alone?", lvl:3, opts:["Their beta-2 receptors are congenitally absent from the airway", "Their parasympathetic tone and reflex cholinergic activation are stronger", "Ipratropium increases the absorption of salbutamol from the lung", "Salbutamol becomes inactive unless a muscarinic blocker is present"], a:1, r:"May reflect differences in strength of parasympathetic tone and degree of reflex activation of cholinergic system in generating symptoms; important to individualize treatment (Sec. XI)."},
  {q:"Why is the combination recommended in a moderate to severe exacerbation rather than more salbutamol?", lvl:3, opts:["The combination costs less than repeated doses of salbutamol", "Salbutamol becomes frankly toxic above three consecutive nebulized doses", "Ipratropium alone would be sufficient without any beta-2 agonist", "The combination is more effective than either agent alone or more SABA"], a:3, r:"In acute bronchoconstriction: more effective than either agent alone and than giving more SABA; thus recommended in moderate to severe acute exacerbations (Sec. XI)."},
  {q:"Why is dry mouth almost the only side effect of ipratropium?", lvl:3, opts:["It is given in such very small doses that no effect reaches the circulation", "It is inefficiently absorbed from the lungs and gut, so actions stay local", "It is destroyed by plasma esterases within seconds of absorption", "It binds only M3 receptors and these occur only in the mouth"], a:1, r:"Actions confined to mouth and airways; only frequent side-effect is dry mouth; inefficiently absorbed from lungs and GI tract (Sec. XI)."},
  {q:"Why does tiotropium have some degree of receptor selectivity?", lvl:3, opts:["It binds only the M3 receptor and no other muscarinic subtype", "It is excluded from all of the nerve endings where M2 receptors are found", "It is converted to a selective metabolite within the airway wall", "It dissociates most rapidly from M2 receptors while staying on M1 and M3"], a:3, r:"Like ipratropium, high affinity for all muscarinic receptor subtypes, but dissociates most rapidly from M2 receptors, giving some degree of receptor selectivity (Sec. XI)."},
  {q:"Why would blocking M2 receptors be counterproductive?", lvl:3, opts:["M2 receptors mediate the bronchodilation produced by the drug", "M2 receptors are the ones responsible for mucociliary clearance", "M2 receptors inhibit acetylcholine release, so blocking them increases it", "M2 receptors are entirely absent from the airway and only occur in the heart"], a:2, r:"M2 receptors on efferent nerve endings have an inhibitory effect on ACh release (Sec. XI)."},
  {q:"Why does theophylline reach the same endpoint as a beta-2 agonist by a different route?", lvl:3, opts:["Both raise cyclic AMP, one by making more and one by destroying less", "Both bind the beta-2 receptor on airway smooth muscle", "Both of them block acetylcholine at the muscarinic receptors in the airway", "Both inhibit the lipoxygenase pathway in the inflammatory cell"], a:0, r:"Cyclic AMP can be increased by beta-adrenoceptor agonists which increase synthesis, or by PDE inhibitors such as theophylline which slow degradation (Sec. IV and XII)."},
  {q:"Why does blocking adenosine receptors help in asthma?", lvl:3, opts:["Adenosine is the main bronchodilator that the asthmatic airway itself produces", "Adenosine receptors are the site of action of the inhaled steroids", "Adenosine constricts bronchi and potentiates mast cell mediator release", "Adenosine blocks the beta-2 receptor competitively in asthmatics"], a:2, r:"Adenosine causes bronchoconstriction in asthmatics and potentiates immunologically induced mediator release from lung mast cells (Sec. XII)."},
  {q:"Why does a narrow therapeutic index matter so much for theophylline?", lvl:3, opts:["Theophylline is completely ineffective below the toxic concentration", "Theophylline cannot be measured in blood at any concentration", "Seizures and arrhythmias appear at concentrations close to the useful range", "Theophylline is excreted unchanged so the dose can never be adjusted"], a:2, r:"Modest benefits, narrow therapeutic index, requires monitoring of drug levels; CNS effects occur in excessive serum concentrations (Sec. XII)."},
  {q:"Why might methylxanthines potentiate corticosteroid action in theory?", lvl:3, opts:["They increase the absorption of inhaled steroid from the airway", "They raise the plasma level of any corticosteroid given with them", "They activate histone deacetylases, lowering pro-inflammatory gene transcription", "They convert the inhaled steroid to a more potent metabolite"], a:2, r:"Ability to activate histone deacetylases in the nucleus; in theory the deacetylation of histones could decrease transcription of pro-inflammatory genes and potentiate the effect of corticosteroids (Sec. XII)."},
  {q:"Why is theophylline almost obsolete in asthma?", lvl:3, opts:["Theophylline has been withdrawn from the market worldwide", "Theophylline has no bronchodilator activity at any dose", "Inhaled beta-2 agonists and steroids are safer and need no level monitoring", "Theophylline is only available as an intravenous preparation"], a:2, r:"The efficacy and safety of other drugs, especially inhaled beta-2 agonists and inhaled corticosteroids, and the toxicities and need for monitoring of theophylline have made it almost obsolete (Sec. XII)."},
  {q:"Why are the central effects of methylxanthines more likely in children?", lvl:3, opts:["Children are never given any methylxanthine by a route other than the intravenous one", "Children metabolise theophylline faster than adults do", "Children have a higher seizure threshold than adults", "They are more likely in children than adults and through the intravenous route"], a:3, r:"More likely to occur in children than adults through the IV route (Sec. XII)."},
  {q:"Why does the urticaria of aminophylline not occur with plain theophylline?", lvl:3, opts:["It is a hypersensitivity to the ethylenediamine salt, not to theophylline", "Plain theophylline is never given in doses high enough to cause it", "Aminophylline is given orally and theophylline intravenously", "Theophylline is destroyed before it can reach the skin"], a:0, r:"Urticaria due to the hypersensitivity to the ethylenediamine salt in aminophylline (Sec. XII)."},
  {q:"Why does the glucocorticoid have no place as a rescue drug?", lvl:3, opts:["It is too expensive to be given in the emergency room setting", "It does not relax airway smooth muscle, so it cannot reverse bronchospasm", "It causes immediate candidiasis if given during an acute attack", "It has no anti-inflammatory action at the doses used acutely"], a:1, r:"They do not relax airway smooth muscle directly (Sec. XIII)."},
  {q:"Why does inhalation so greatly improve the therapeutic index of a steroid?", lvl:3, opts:["It allows a far larger total dose to be given each day", "It prevents the drug from reaching the inflammatory cells", "It targets the drug to the airway with minimal systemic absorption", "It converts the steroid into a much less potent form before absorption"], a:2, r:"Targets the drug directly to the site of inflammation; greatly enhances the therapeutic index because the side effects are minimal (Sec. XIV)."},
  {q:"Why does rinsing the mouth after an inhaled steroid matter?", lvl:3, opts:["Rinsing increases the amount of drug reaching the lungs", "Rinsing prevents the systemic absorption of the steroid", "Rinsing stops the hoarseness caused by the propellant", "Drug deposited in the oropharynx causes candidiasis"], a:3, r:"Candidiasis: incidence under 5 percent, reduced by use of spacer device, and always ask patient to do oral hygiene after using inhaled steroids (Sec. XVII)."},
  {q:"Why does ciclesonide cause less candidiasis than other inhaled steroids?", lvl:3, opts:["It is given in a very much smaller daily dose than any of the other inhaled steroid agents", "It is combined with a topical antifungal agent inside the same inhaler device", "It is entirely swallowed rather than being deposited anywhere in the oropharynx", "It is a prodrug activated only by bronchial esterases, so it is inactive in the mouth"], a:3, r:"Ciclesonide, a prodrug activated by bronchial esterases, is comparably effective to other inhaled corticosteroids and is associated with less frequent candidiasis (Sec. XIV)."},
  {q:"Why must oral steroid be tapered when inhaled therapy is started?", lvl:3, opts:["The inhaled steroid takes several months to begin working at all", "The suppressed adrenal axis cannot respond if oral cover stops abruptly", "The inhaled steroid blocks the absorption of the oral tablet", "Abrupt withdrawal causes immediate oropharyngeal candidiasis"], a:1, r:"One of the cautions in switching patients from chronic oral to ICS therapy is to taper oral therapy slowly to avoid precipitation of adrenal insufficiency (Sec. XIV)."},
  {q:"Why does a five to ten day steroid course rarely cause toxicity?", lvl:3, opts:["Adrenal suppression from a short course dissipates within one to two weeks", "Short courses never reach a pharmacologically active blood level", "The dose that is used in a short course is below the anti-inflammatory range", "Short courses are always given by the inhaled rather than oral route"], a:0, r:"Any suppression of adrenal function dissipates within 1 to 2 weeks; treatment of 5 to 10 days will rarely cause toxicity (Sec. XVI and XVII)."},
  {q:"Why does a more potent glucocorticoid have a smaller equivalent dose?", lvl:3, opts:["The more potent drug is absorbed less completely from the gut", "Potency and equivalent dose are inverse expressions of the same property", "The more potent drug has a shorter half life in the circulation", "Equivalent dose measures the mineralocorticoid rather than the glucocorticoid effect"], a:1, r:"Cortisol: equivalent dose 4 mg and potency 1; dexamethasone: equivalent dose 0.1 mg and potency 25 to 50 (Sec. XVI)."},
  {q:"Why is Figure No. 5 given as separate bands for adults and for children?", lvl:3, opts:["Children are never given inhaled corticosteroids at all", "The low, medium and high dose thresholds differ by age and by product", "Adults use nebulizers while children use metered-dose inhalers", "The figure applies only to beclomethasone in both groups"], a:1, r:"Figure No. 5 gives suggested values for low, medium and high daily doses of inhaled corticosteroids, separately for adults and adolescents and for children 6 to 11 (Sec. XIV)."},
  {q:"Why is a leukotriene receptor antagonist useless as a rescue medication?", lvl:3, opts:["It is only available as an intravenous preparation in hospital", "It is a controller and gives no rapid bronchodilation", "It worsens bronchospasm during an acute attack", "It takes several months before any effect appears"], a:1, r:"Not indicated for rapid bronchodilator therapy; the feeling of relief after taking montelukast is only anecdotal, and montelukast falls under controller rather than reliever (Sec. XVIII)."},
  {q:"Why do the leukotriene antagonists have so few systemic effects?", lvl:3, opts:["The drugs are completely destroyed before reaching the systemic circulation", "The drugs act only on the airway and are not absorbed at all", "Leukotrienes are produced predominantly at sites of inflammation", "Leukotriene receptors occur nowhere outside the bronchial wall"], a:2, r:"Few, because leukotriene production is limited predominantly to sites of inflammation (Sec. XIX)."},
  {q:"Why might the Churg-Strauss-like vasculitis appear when an LTRA is started?", lvl:3, opts:["It is often associated with a reduction in glucocorticoid therapy, unmasking existing disease", "The LTRA directly damages the small vessels of the lung", "The LTRA itself causes a dose-related proliferation of the eosinophil precursors within the bone marrow", "The LTRA is contaminated with a vasculitis-inducing impurity"], a:0, r:"Often associated with a reduction in glucocorticoid therapy, may represent the unmasking of a pre-existing disease (Sec. XIX)."},
  {q:"Why does zafirlukast prolong the prothrombin time in a patient on warfarin?", lvl:3, opts:["Because it binds directly to factor Xa in the circulation", "Because of its hepatotoxicity, which impairs clotting factor synthesis", "Because it competes with warfarin for the same receptor", "Because it increases the renal clearance of vitamin K"], a:1, r:"Zafirlukast may interact with warfarin and increase prothrombin time because of its hepatotoxicity (Sec. XIX)."},
  {q:"Why does the trans say to try an antihistamine before montelukast in allergic rhinitis?", lvl:3, opts:["Montelukast is not absorbed when the nose is congested", "Antihistamines are the only drugs licensed for allergic rhinitis", "Montelukast has no effect at all on nasal symptoms", "There are more effective antihistamines, and montelukast carries a boxed warning"], a:3, r:"For example, there are more effective antihistamines for allergic rhinitis before moving on to montelukast; the FDA required a boxed warning about serious mental health adverse effects (Sec. XIX)."},
  {q:"Why does omalizumab prevent the allergic reaction at a very early stage?", lvl:3, opts:["It destroys the mast cells before they can degranulate", "It blocks the CysLT1 leukotriene receptor on the airway smooth muscle", "It prevents the production of interleukin-5 by the circulating T cells", "IgE bound to omalizumab cannot bind IgE receptors on mast cells and basophils"], a:3, r:"IgE bound to omalizumab cannot bind to IgE receptors on mast cells and basophils, thereby preventing the allergic reaction at a very early stage (Sec. XX)."},
  {q:"Why is omalizumab reserved for a small group of patients?", lvl:3, opts:["It can only be used in children under twelve years of age", "It is for difficult-to-control asthma not responding to routine controllers", "It is effective only in patients with peripheral eosinophilia", "It is the first-line treatment for every acute exacerbation"], a:1, r:"Reserved for those who have really difficult-to-control asthma and are not responding to the routine anti-asthma controller medications (Sec. XX)."},
  {q:"Why must omalizumab never be used in status asthmaticus?", lvl:3, opts:["It causes anaphylaxis in every single patient given it acutely", "It must be given orally and the patient cannot swallow", "It only works once the patient is already in remission", "It is not an acute bronchodilator and has no rescue role"], a:3, r:"Not an acute bronchodilator and should not be used as a rescue medication or as a treatment of status asthmaticus (Sec. XX)."},
  {q:"Why do the anti-IL-5 agents need peripheral eosinophilia while dupilumab does not?", lvl:3, opts:["The anti-IL-5 agents act on the eosinophil itself, while IL-4 sits further upstream", "Dupilumab is given considerably more frequently than any one of the anti-IL-5 agents", "The anti-IL-5 agents are given by mouth while dupilumab has to be injected", "Peripheral eosinophilia makes dupilumab ineffective"], a:0, r:"Targets IL-5 and IL-5 receptor prevent exacerbations in patients with peripheral eosinophilia; targets IL-4, dupilumab, works with or without peripheral eosinophilia (Sec. XX)."},
  {q:"Why is oxygen given to all patients at risk of hypoxemia rather than only those who are hypoxemic?", lvl:3, opts:["The goal is to reach a saturation of at least `95%` before desaturation occurs", "Oxygen is itself a bronchodilator in acute asthma", "Oxygen entirely replaces the need for any short-acting beta-2 agonist", "Oxygen saturation cannot be measured reliably during any acute asthma attack at all"], a:0, r:"Should be administered initially to all patients at risk for hypoxemia, with the goal of achieving O2 saturation of at least 95 percent (Sec. XXI)."},
  {q:"Why would a toddler be given oxygen by face mask rather than nasal cannula?", lvl:3, opts:["A face mask always delivers a lower oxygen flow rate than a nasal cannula does", "A nasal cannula cannot be used in any patient under the age of five years", "A face mask is the only possible way to deliver a nebulized drug to a child", "Some infants and toddlers will not tolerate a cannula, and tolerance decides the device"], a:3, r:"Some infants or toddlers would be afraid of the nasal cannula, so you have to consider the use of a face mask if they tolerate it even better (Sec. XXI)."},
  {q:"Why is nebulization through an oxygen-driven system useful?", lvl:3, opts:["It increases the drug concentration in the nebulizer chamber", "It removes the need for any spacer or mask at all", "It delivers the nebulized drug and supplemental oxygen at the same time", "It converts the drug into smaller particles than air can"], a:2, r:"Nebulization may be given via an oxygen-driven system, delivering the nebulization drug through the face mask (Sec. XXI)."},
  {q:"Why does the trans call asthma heterogeneous?", lvl:3, opts:["Because the disease has many variations rather than a single mechanism", "Because every asthmatic has a different lung anatomy", "Because asthma can present at any age from infancy onwards", "Because the diagnosis requires more than one investigation"], a:0, r:"Asthma is a disease with many variations, heterogeneous, usually characterized by chronic airway inflammation (Sec. III)."},
  {q:"Why does Figure No. 1 show both the lumen and the wall?", lvl:3, opts:["The lumen and the wall are two different diseases", "Allergen enters the lumen but the inflammation changes the wall", "Only the lumen is affected in allergic asthma", "The figure is showing a normal airway for comparison"], a:1, r:"The most common type of asthma, allergic, is represented by the figure, showing how the allergens enter the airway, lumen above and wall below (Sec. III)."},
  {q:"Why does the trans list activation of parasympathetic and sensory nerves among the inflammatory changes?", lvl:3, opts:["Nerve activation is the only cause of asthma symptoms", "It explains the candidiasis seen with inhaled steroids", "It accounts for the tachyphylaxis that is seen with the beta agonists", "It links the inflammation to the cholinergic reflex that anticholinergics block"], a:3, r:"There is plasma leakage, edema, vasodilation, angiogenesis, and also activation of parasympathetic and sensory nerves (Sec. III), which connects to the vagal reflex of Figure No. 4 (Sec. X)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A 6-year-old has recurrent nocturnal cough and wheeze more than twice a week, two previous wheezing episodes, and parents with allergic rhinitis and childhood asthma. What is the diagnosis?", lvl:4, opts:["Acute bronchitis", "Bronchiolitis", "Asthma", "Influenza"], a:2, r:"Answer: C. Asthma, because the recurrence, the nocturnal symptoms and the family history fit nothing else (Sec. II)."},
  {q:"You are alone in the emergency room with that child in mild respiratory distress. Which drug class does the trans accept?", lvl:4, opts:["An inhaled corticosteroid given at high dose immediately", "A leukotriene receptor antagonist given by mouth", "An adrenergic receptor agonist: terbutaline, salbutamol or epinephrine", "An anti-IgE monoclonal antibody given subcutaneously"], a:2, r:"Answer: A, B or C. All three drugs are in the class adrenergic receptor agonists (Sec. V)."},
  {q:"How should salbutamol be delivered to that 6-year-old in the emergency room?", lvl:4, opts:["Nebulization, or a metered-dose inhaler with spacer if one is available", "Intravenously, for the fastest possible onset of action", "As an oral syrup, since the child can swallow", "By subcutaneous injection, as for terbutaline"], a:0, r:"Answer: D. Nebulization; metered-dose inhaler if available. Nebulization is most convenient for this age group and readily available in the ER, but an MDI with a dedicated spacer and appropriately sized mask is actually a better option because it takes less time (Sec. IX)."},
  {q:"After two puffs of salbutamol by MDI plus spacer the child is still tachypneic at `42` with a saturation of `92%` and only slight improvement in air entry. What next?", lvl:4, opts:["Another dose of salbutamol alone by nebulization", "Immediate intubation and mechanical ventilation", "Omalizumab given as a single subcutaneous injection", "Salbutamol plus ipratropium by metered-dose inhaler with spacer"], a:3, r:"Answer: C. Give salbutamol plus ipratropium via MDI plus spacer. There is a more moderate exacerbation if the oxygen saturation is low (Sec. XI)."},
  {q:"After two more combination nebulizations every `20 minutes` the saturation reaches `96%`, but `30 minutes` later air entry is tight again. What should be done?", lvl:4, opts:["Give inhaled budesonide alone as the only new treatment and then stop everything else", "Continue the bronchodilator and add oral prednisolone or intravenous hydrocortisone", "Stop all bronchodilator treatment and simply observe her for another full hour", "Start omalizumab in the emergency room and discharge the patient on it"], a:1, r:"Answer: A, B and C. Continue the bronchodilator; prednisolone by mouth if the patient can take syrup; intravenous hydrocortisone if not (Sec. XII)."},
  {q:"Why is inhaled budesonide not the practical choice in that emergency room moment?", lvl:4, opts:["It has no anti-inflammatory action at any dose that can safely be inhaled", "It is absolutely contraindicated in any child under the age of twelve years", "It would cause immediate adrenal insufficiency on the first inhaled dose", "It is given in high doses, is more expensive, and only applies to steroid-naive patients"], a:3, r:"D is not practical; given in the ER for exacerbations but in high doses, also more expensive. The latest guidelines consider inhaled steroids for exacerbations, but it only applies to patients naive to inhaled steroids (Sec. XII)."},
  {q:"At 24 hours the child is comfortable, off oxygen, with almost clear breath sounds. What maintenance medication on discharge?", lvl:4, opts:["Prednisolone for two weeks and then a taper", "Montelukast as the sole maintenance drug", "A fluticasone inhaler, or salmeterol plus fluticasone", "Salbutamol by metered-dose inhaler four times every day"], a:2, r:"Answer: A or B. Maya is someone you would want to put on controllers, and the drug of choice as a controller is an inhaled corticosteroid (Sec. XVII)."},
  {q:"Why would prednisolone not be used for maintenance in that child?", lvl:4, opts:["Because it has no effect on airway inflammation", "Because prednisolone cannot be given to children at any dose at all", "Because of its side effects on growth, bone, glucose and the adrenal axis", "Because prednisolone would interact with the inhaled salbutamol she is using"], a:2, r:"Would not use prednisolone for maintenance because of its side effects (Sec. XVII), which the trans lists as including osteoporosis, hyperglycemia, growth arrest and HPA suppression."},
  {q:"A patient using a reliever inhaler every day for a month comes for review. What does this signify?", lvl:4, opts:["The reliever dose should simply be doubled", "The patient should simply be switched over to a long-acting beta-2 agonist used alone", "A controller is needed, because consistent reliever use means untreated inflammation", "No change is needed if the reliever still works"], a:2, r:"We have to educate our patients that there are two anti-asthma drugs called reliever and controller, and if there is consistent use of reliever, we have to use controller (Sec. VII)."},
  {q:"A patient on a long-acting beta-2 agonist alone presents with a severe attack. What is the pharmacological explanation?", lvl:4, opts:["A LABA loses its bronchodilator action within a week of starting", "A LABA has no anti-inflammatory action, so the inflammation progressed unopposed", "A LABA directly damages the bronchial epithelium", "A LABA blocks the action of any rescue salbutamol given"], a:1, r:"No anti-inflammatory action, hence not used for monotherapy (Sec. VIII)."},
  {q:"An adult with asthma is also on warfarin and is started on an oral leukotriene drug. Which one would raise concern?", lvl:4, opts:["Montelukast, which has no interaction with warfarin", "Zileuton, which has no hepatic effect at all", "Neither, since no leukotriene drug interacts with warfarin", "Zafirlukast, which may increase the prothrombin time"], a:3, r:"Zafirlukast may interact with warfarin and increase prothrombin time because of its hepatotoxicity (Sec. XIX)."},
  {q:"A parent reports that their child has started having nightmares since beginning an asthma tablet. Which drug is implicated?", lvl:4, opts:["Theophylline, which causes only daytime drowsiness and lethargy", "Montelukast, which carries a boxed warning for neuropsychiatric events", "Fluticasone, which may cause dysphonia and oropharyngeal candidiasis", "Ipratropium, whose only side effect is dry mouth"], a:1, r:"Nightmares and behavioral problems in children; it can be stopped immediately if the patients report that there are nightmares or hyperactive behaviors (Sec. XIX)."},
  {q:"A patient on a high-dose inhaled steroid develops a sore white-coated tongue. What is the management?", lvl:4, opts:["Oral fluconazole for six weeks with steroid withdrawal", "Systemic amphotericin B given intravenously", "Immediate permanent cessation of all inhaled therapy", "Topical clotrimazole, with oral hygiene after each dose and a spacer"], a:3, r:"The candidiasis is easily treated with topical clotrimazole, and its incidence is reduced by use of a spacer device; always ask the patient to do oral hygiene after using inhaled steroids (Sec. XIV and XVII)."},
  {q:"A patient who has been on long-term oral prednisone is switched to an inhaled steroid. What must be done?", lvl:4, opts:["Stop the oral steroid on the very day that the inhaler is started", "Taper the oral therapy slowly to avoid precipitating adrenal insufficiency", "Double the oral dose for a week before stopping it", "Give intravenous hydrocortisone throughout the whole period of the changeover"], a:1, r:"One of the cautions in switching patients from chronic oral to ICS therapy is to taper oral therapy slowly to avoid precipitation of adrenal insufficiency (Sec. XIV)."},
  {q:"A 3-year-old cannot follow instructions for nebulization. What device should be used?", lvl:4, opts:["A mouthpiece, which delivers more aerosol in every patient", "No nebulization at all, since it would be wasted", "An MDI used alone without any spacer", "A face mask, which maximises the aerosol received despite the spillage"], a:3, r:"Give face mask when a patient, baby, toddler, or those with developmental delay, cannot follow instructions, to maximize the aerosols received (Sec. XV)."},
  {q:"A 5-year-old is prescribed an MDI. How should it be given?", lvl:4, opts:["Alone, actuating and inhaling at exactly the same moment", "With a nebulizer mask connected to the MDI canister", "With a spacer, slow deep inhalation and a `5 second` breath hold", "Only after the child reaches twelve years of age"], a:2, r:"A spacer is an extension device so the MDI technique is not difficult for younger patients; slow but deep inhalation, then a 5 second breath hold (Sec. XV)."},
  {q:"An infant with asthma needs an MDI dose. How is it delivered?", lvl:4, opts:["Through a mouthpiece with a single deep inhalation", "By direct actuation into the open mouth", "Through a spacer with a face mask, actuating then `5` to `10` regular breaths", "By nebulization alone, since a metered-dose inhaler is never used in any infant"], a:2, r:"There is also a spacer with a face mask, used for infantile asthma; make sure the mask seals the nose and mouth, then actuate with regular breaths, 5 to 10 breaths, to deliver the dose per puff (Sec. XV)."},
  {q:"A patient intolerant of beta-2 agonists needs a bronchodilator. What does the trans suggest?", lvl:4, opts:["Theophylline, prescribed as the first line therapy in this situation", "Ipratropium, which is useful in patients intolerant of beta-2 agonists", "Omalizumab, given by subcutaneous injection every two weeks", "Montelukast, used as a rescue bronchodilator"], a:1, r:"Also useful in patients intolerant of beta-2 agonists (Sec. XI)."},
  {q:"A patient with COPD needs long-term inhaled maintenance. Which muscarinic antagonists fit?", lvl:4, opts:["Ipratropium alone, given four times daily", "Atropine by nebulization twice daily", "Tiotropium or aclidinium, which are maintenance therapy for COPD", "None, since muscarinic antagonists have no role in COPD"], a:2, r:"Tiotropium bromide and aclidinium: longer duration of action, maintenance therapy for COPD (Sec. XI)."},
  {q:"A 4-year-old asthmatic is being considered for add-on tiotropium. Is this appropriate?", lvl:4, opts:["Yes, tiotropium is approved from birth onwards", "Yes, but only at double the usual adult dose", "No, because tiotropium is for asthma only in adults over `60`", "No, GINA excludes children `5` years old and below"], a:3, r:"Tiotropium: recently recommended as add-on controller for asthma, except 5 years old and below, GINA (Sec. XI)."},
  {q:"A patient with severe allergic asthma remains uncontrolled on maximal inhaled therapy and is 15 years old. What biologic fits?", lvl:4, opts:["Mepolizumab, given regardless of the measured peripheral eosinophil count", "Dupilumab, but only if the serum immunoglobulin E level is normal", "Omalizumab, for patients over `12` with allergies and moderate to severe persistent asthma", "None of them, since the biologics are licensed only for adults over `18`"], a:2, r:"Indicated for adults and adolescents over 12 years of age with allergies and moderate-to-severe persistent asthma (Sec. XX)."},
  {q:"A patient with severe asthma and a high peripheral eosinophil count needs a biologic. Which group fits?", lvl:4, opts:["Omalizumab used alone, whatever the measured serum IgE level", "Theophylline given by the intravenous route at a high dose", "The anti-IL-5 agents: mepolizumab, reslizumab or benralizumab", "Zileuton, if hepatic function is normal"], a:2, r:"Prevent exacerbations in asthmatic patients with peripheral eosinophilia: targets IL-5, mepolizumab and reslizumab; targets IL-5 receptor, benralizumab (Sec. XX)."},
  {q:"A patient with severe asthma has no peripheral eosinophilia but still exacerbates. Which biologic still applies?", lvl:4, opts:["Dupilumab, which works with or without peripheral eosinophilia", "Benralizumab, which needs an eosinophilic phenotype", "Reslizumab, which needs an eosinophilic phenotype", "None, since every biologic requires eosinophilia"], a:0, r:"Prevent exacerbations in asthmatic patients with or without peripheral eosinophilia: targets IL-4, dupilumab (Sec. XX)."},
  {q:"A child in an acute attack has a saturation of `90%` on room air. What is the oxygen target?", lvl:4, opts:["At least `90%` measured on room air", "At least `88%`", "At least `95%`", "Exactly `100%`"], a:2, r:"Goal of achieving O2 saturation of at least 95 percent (Sec. XXI)."},
  {q:"A patient has been on theophylline and develops restlessness and insomnia. What is the first step?", lvl:4, opts:["Stop the drug immediately and give a benzodiazepine", "Reduce the dose, and discontinue only if effects persist or become severe", "Increase the dose, since the symptoms indicate underdosing", "Change to aminophylline intravenously at the same dose"], a:1, r:"Reduction in dosage may eliminate CNS side effects, but if they continue or become severe, theophylline may have to be discontinued (Sec. XII)."},
  {q:"A patient with COPD has diaphragmatic fatigue. Which drug class has an effect there?", lvl:4, opts:["The methylxanthines, which improve skeletal muscle contractility", "The inhaled corticosteroids, which strengthen respiratory muscle", "The leukotriene receptor antagonists, which act on the diaphragm", "The anticholinergics, which increase diaphragmatic excursion"], a:0, r:"Improve contractility of skeletal muscle and reverse fatigue of the diaphragm in patients with COPD (Sec. XII)."},
  {q:"An asthmatic also has aspirin sensitivity. Which oral controller is specifically effective?", lvl:4, opts:["Theophylline given by mouth as a sustained-release tablet", "Oral prednisolone given on alternate days", "A leukotriene receptor antagonist such as montelukast", "Ephedrine given by mouth three times daily"], a:2, r:"Effectiveness in aspirin-induced asthma (Sec. XVIII)."},
  {q:"An asthmatic has exercise-induced symptoms and mild chronic asthma, and the parents refuse an inhaler. What alternative does the trans allow?", lvl:4, opts:["A long-acting beta-2 agonist prescribed on its own without a steroid", "Theophylline prescribed as the first line controller therapy", "Omalizumab given by subcutaneous injection once a month", "An LTRA, an alternative to low-dose inhaled steroids in mild chronic asthma"], a:3, r:"Alternatives to low-dose inhaled steroids for control of mild chronic asthma, and they reduce bronchoconstriction from exercise-induced asthma (Sec. XVIII)."},
  {q:"An adult is given beclomethasone `1800 ug` daily. What risk does the trans attach to that dose?", lvl:4, opts:["Hypothalamic-pituitary-adrenal axis suppression, which begins above `1500 ug/day`", "No risk at all, since inhaled steroids are always systemically safe", "Immediate cataract formation within the first month", "Certain growth retardation even in a fully grown adult"], a:0, r:"No significant risk until doses of budesonide or beclomethasone increased to above 1500 ug per day in adults (Sec. XVII)."},
  {q:"A child is given budesonide `600 ug` daily. Which risk does the trans flag at that dose?", lvl:4, opts:["HPA axis suppression, since the paediatric threshold is `400 ug/day`", "No risk, since the paediatric threshold is `1500 ug/day`", "Certain cataract formation within three months", "Dysphonia, which is dose-dependent above `500 ug/day`"], a:0, r:"Or above 400 ug per day in children (Sec. XVII)."},
  {q:"A patient needs a systemic steroid equivalent to `4 mg` of cortisol. How much prednisolone?", lvl:4, opts:["`4 mg`, since the doses are identical", "`1 mg`, since prednisolone has four times the potency", "`5 mg`, since prednisolone is less potent", "`0.1 mg`, since prednisolone is by far the most potent agent"], a:1, r:"Cortisol: equivalent dose 4 mg, potency 1. Prednisolone: equivalent dose 1 mg, potency 4 (Sec. XVI)."},
  {q:"A patient has a protracted asthma exacerbation needing more than ten days of steroid. How is it stopped?", lvl:4, opts:["Longer treatment with a slower taper, reducing every `2` weeks or `3` days", "Abrupt cessation of the steroid on the tenth day in every case", "Switching the patient immediately to an alternate-day regimen", "Replacement with a leukotriene receptor antagonist"], a:0, r:"More protracted bouts: longer treatment and slower tapering of the dose, every 2 weeks or 3 days reduce the dose (Sec. XVI)."},
  {q:"A patient with asthma uses an MDI but most of the drug stays in the mouth. What is the likely error?", lvl:4, opts:["Holding the breath for a full five seconds after each inhalation", "Using a canister whose particle size is far too small for deposition", "Failing to actuate at the same moment as the inhalation, with no spacer in use", "Using the inhaler while seated upright rather than while standing"], a:2, r:"MDI alone is difficult for most pediatric patients; if the patient cannot actuate at the same time with the pump, the drug will stay in the mouth, which is not ideal since the target is the lungs (Sec. XV)."},
  {q:"A patient on inhaled steroid develops persistent hoarseness. What is the cause?", lvl:4, opts:["Systemic absorption causing a recurrent laryngeal nerve palsy", "An allergic reaction to the propellant in the canister", "A direct local effect of the inhaled corticosteroid on the vocal cords", "An interaction between the steroid and the beta-2 agonist"], a:2, r:"Hoarseness can result from a direct local effect of inhaled corticosteroids on the vocal cords (Sec. XIV)."},
  {q:"A patient has been on inhaled corticosteroid for `12` weeks with good control. What does the trans suggest next?", lvl:4, opts:["Continue it unchanged for life without further review", "Double the dose to consolidate the improvement", "Withdraw it to determine whether more prolonged therapy is needed", "Switch permanently to a systemic steroid"], a:2, r:"This therapy is continued for 10 to 12 weeks and then withdrawn to determine whether more prolonged therapy is needed (Sec. XIV)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Reliever versus controller", pairs:[
    ["Short-acting beta-2 agonist","Reliever, for rapid symptomatic relief, prescribed as needed"],
    ["Long-acting beta-2 agonist","Controller add-on, never used as monotherapy"],
    ["Inhaled corticosteroid","Controller, and the drug of choice for asthma control"],
    ["Montelukast","Controller, not a reliever, despite the anecdotal feeling of relief"],
    ["Ipratropium","Added to a SABA in moderate to severe acute exacerbations"],
    ["Omalizumab","Never a rescue medication or a treatment of status asthmaticus"]
  ]},
  { key:"m2", label:"How each bronchodilator acts", pairs:[
    ["Beta-2 agonists","Stimulate adenylyl cyclase and raise cyclic AMP"],
    ["Theophylline","Inhibits phosphodiesterase and slows cyclic AMP degradation"],
    ["Muscarinic antagonists","Block acetylcholine at the airway muscarinic receptor"],
    ["Adenosine antagonism","A second mechanism of the methylxanthines"],
    ["Calcium-sensitive potassium channels","Opened by beta agonists, hyperpolarizing the membrane"]
  ]},
  { key:"m3", label:"Nonselective adrenergic agonists", pairs:[
    ["Epinephrine","Binds all adrenergic receptors; maximum effect in 15 minutes"],
    ["Isoproterenol","Potent beta-1 and beta-2 agent, obsolete after the 1960s mortality"],
    ["Ephedrine","Orally active, lower potency, pronounced central effects"],
    ["Beta-1 stimulation","Increases the rate and force of cardiac contraction"]
  ]},
  { key:"m4", label:"Beta-2 agonists", pairs:[
    ["Salbutamol","Also called albuterol, the most common SABA available"],
    ["Terbutaline","Bricanyl or Pulmoxcel; also given subcutaneously, IV and IM"],
    ["Salmeterol","A LABA, used with fluticasone for control"],
    ["Formoterol","A LABA, used with budesonide for control"],
    ["Clenbuterol","A LABA with high beta-2 selectivity"],
    ["Levalbuterol","A short-acting beta-2 agonist"]
  ]},
  { key:"m5", label:"Anticholinergic agents", pairs:[
    ["Atropine","The prototype, discovered from Datura stramonium"],
    ["Ipratropium bromide","Quaternary ammonium derivative of atropine, lasts up to 6 hours"],
    ["Tiotropium bromide","18 mcg once daily, 24 hour duration"],
    ["Aclidinium","400 mcg twice daily, 12 hour duration"],
    ["M2 receptor","On efferent nerve endings, inhibits acetylcholine release"],
    ["Dry mouth","The only frequent side effect of the class"]
  ]},
  { key:"m6", label:"Methylxanthines", pairs:[
    ["Theophylline","The most effective bronchodilator among the xanthines"],
    ["Aminophylline","Theophylline-ethylenediamine complex, used intravenously"],
    ["Caffeine","Causes mild cortical arousal with increased alertness"],
    ["Doxofylline","An oral syrup sometimes used for asthma"],
    ["Urticaria","From hypersensitivity to the ethylenediamine salt"],
    ["Histone deacetylase activation","Could potentiate the effect of corticosteroids"]
  ]},
  { key:"m7", label:"Inhaled corticosteroids", pairs:[
    ["Fluticasone","A main inhaled corticosteroid, paired with salmeterol"],
    ["Budesonide","A main inhaled corticosteroid, paired with formoterol"],
    ["Ciclesonide","Prodrug activated by bronchial esterases, less candidiasis"],
    ["Beclomethasone","Dose determined empirically"],
    ["Clotrimazole","Topical treatment for inhaled steroid candidiasis"],
    ["Dysphonia","Hoarseness from a direct effect on the vocal cords"]
  ]},
  { key:"m8", label:"Glucocorticoid potency", pairs:[
    ["Cortisol","Equivalent dose 4 mg, potency 1, the natural hormone"],
    ["Cortisone","Equivalent dose 5 mg, potency 0.8, the least potent"],
    ["Prednisolone","Equivalent dose 1 mg, potency 4"],
    ["Methylprednisolone","Equivalent dose 0.8 mg, potency 5"],
    ["Dexamethasone","Equivalent dose 0.1 mg, potency 25 to 50"],
    ["Betamethasone","Equivalent dose 0.12 mg, potency 25 to 50"]
  ]},
  { key:"m9", label:"Leukotriene pathway", pairs:[
    ["5-lipoxygenase","The enzyme zileuton inhibits"],
    ["CysLT1 receptor","Carries the bronchoconstrictor effect of leukotrienes"],
    ["Montelukast","Oral receptor antagonist with a 2020 boxed warning"],
    ["Zafirlukast","Oral receptor antagonist that interacts with warfarin"],
    ["Zileuton","Synthesis inhibitor, hepatotoxic and not locally available"],
    ["Leukotriene D4","About 1000 times more potent than histamine"]
  ]},
  { key:"m10", label:"Biologic therapy", pairs:[
    ["Omalizumab","Anti-IgE, the first biologic approved for asthma"],
    ["Mepolizumab","Targets interleukin-5"],
    ["Reslizumab","Targets interleukin-5"],
    ["Benralizumab","Targets the interleukin-5 receptor"],
    ["Dupilumab","Targets interleukin-4, with or without eosinophilia"],
    ["Peripheral eosinophilia","The phenotype the anti-IL-5 agents need"]
  ]},
  { key:"m11", label:"Delivery devices", pairs:[
    ["Mouthpiece","Delivers more aerosol when the patient can follow instructions"],
    ["Face mask","For babies, toddlers and anyone who cannot follow instructions"],
    ["Spacer","Extends aerosol travel time so actuation need not be simultaneous"],
    ["Spacer with face mask","5 to 10 regular breaths per puff for infantile asthma"],
    ["MDI alone","Actuate, inhale, then hold the breath for 5 seconds"],
    ["1 to 5 micrometres","The optimal particle size for small airway deposition"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m27", value:{title:"M27 Summary Tables", tables:[
 {title:"Reliever versus controller", head:["Feature","Reliever","Controller"], rows:[
  ["Core drugs","SABA, with ipratropium added in severe attacks","Inhaled corticosteroid, with LABA or LTRA added"],
  ["Speed","1 to 5 minutes inhaled","Several weeks for maximum improvement"],
  ["Prescribing","As needed","Regularly, and only works while taken"],
  ["Effect on inflammation","Sparse, and it fades with tachyphylaxis","The whole point of the drug"]
 ]},
 {title:"Where each bronchodilator acts", head:["Group","Action"], rows:[
  ["Beta agonists","Stimulate adenylyl cyclase, raising cyclic AMP"],
  ["Theophylline","Inhibits phosphodiesterase, sparing cyclic AMP"],
  ["Muscarinic antagonists","Block acetylcholine at the airway receptor"],
  ["Adenosine antagonists","Block a bronchoconstrictor autacoid"]
 ]},
 {title:"Nonselective adrenergic agonists", head:["Drug","Onset","Duration","Note"], rows:[
  ["Epinephrine","15 minutes inhaled","60 to 90 minutes","Alpha, beta-1 and beta-2; tachycardia and arrhythmia"],
  ["Isoproterenol","5 minutes","60 to 90 minutes","80 to 120 mcg aerosol; obsolete after 1960s UK mortality"],
  ["Ephedrine","Slower","Longer than epinephrine","Orally active, low potency, central effects"]
 ]},
 {title:"Inhaled versus oral SABA", head:["Property","Inhaled","Oral"], rows:[
  ["Onset","1 to 5 minutes","30 minutes"],
  ["Peak","60 minutes","2 to 3 hours"],
  ["Duration","4 to 6 hours","4 to 8 hours for terbutaline"],
  ["Adverse effects","Few at recommended doses","Tremulousness, cramps, arrhythmias, metabolic disturbance"]
 ]},
 {title:"Short-acting and long-acting beta-2 agonists", head:["Class","Members","Duration","Role"], rows:[
  ["SABA","Salbutamol, terbutaline, levalbuterol, metaproterenol, pirbuterol","4 to 6 hours","Reliever, as needed"],
  ["LABA","Salmeterol, formoterol, fenoterol, clenbuterol","12 hours","Controller add-on, never alone"]
 ]},
 {title:"Anticholinergic agents", head:["Drug","Dose","Duration","Main use"], rows:[
  ["Ipratropium","MDI or nebulizer solution","Up to 6 hours","With SABA in acute exacerbations"],
  ["Tiotropium","18 mcg once daily","24 hours","COPD maintenance, asthma add-on above 5 years"],
  ["Aclidinium","400 mcg twice daily","12 hours","COPD maintenance"],
  ["Atropine","Prototype only","Not used clinically here","Historical, from Datura stramonium"]
 ]},
 {title:"What anticholinergics block and do not block", head:["Mediator","Effect of blockade"], rows:[
  ["Methacholine","Sensitivity is lowered"],
  ["Histamine, bradykinin, prostaglandin F2 alpha","Only modest inhibition"],
  ["Leukotrienes and serotonin","Little protection"]
 ]},
 {title:"Methylxanthine toxicity", head:["System","Effect"], rows:[
  ["Central nervous system","Headache, anxiety, restlessness, agitation, insomnia, dizziness, seizures"],
  ["Cardiovascular","Positive chronotropic and inotropic effects"],
  ["Gastrointestinal","Stimulates gastric acid and digestive enzyme secretion"],
  ["Kidney","Weak diuresis"],
  ["Smooth muscle","Inhibits antigen-induced histamine release from lung"],
  ["Skeletal muscle","Improves contractility, reverses diaphragm fatigue in COPD"],
  ["Skin","Urticaria from the ethylenediamine salt in aminophylline"]
 ]},
 {title:"Disposition of an inhaled dose", head:["Point","Value"], rows:[
  ["Deposited in the lungs","2 to 10 percent"],
  ["Fate of the remainder","Mostly swallowed"],
  ["Optimal particle size","1 to 5 micrometres"],
  ["Over 5 micrometres","Deposits in the oropharynx"],
  ["Under 1 micrometre","Typically exhaled"],
  ["Breath hold","At least 5 seconds"]
 ]},
 {title:"Glucocorticoid anti-inflammatory actions", head:["Action","Detail"], rows:[
  ["Cytokines and chemokines","Production is modulated"],
  ["Eicosanoids","Synthesis is inhibited"],
  ["Cellular infiltration","Lymphocytes, eosinophils and mast cells are kept out; the most important action"],
  ["Vasculature","Permeability is decreased"]
 ]},
 {title:"Inhaled corticosteroids", head:["Group","Drugs"], rows:[
  ["Main list","Fluticasone, budesonide, betamethasone"],
  ["Additional","Beclomethasone, flunisolide, ciclesonide, triamcinolone, mometasone"],
  ["Combinations","Salmeterol plus fluticasone, formoterol plus budesonide"],
  ["Prodrug","Ciclesonide, activated by bronchial esterases"]
 ]},
 {title:"Glucocorticoid equivalence", head:["Drug","Equivalent dose in mg","Potency"], rows:[
  ["Cortisol","4","1"],["Cortisone","5","0.8"],["Prednisone","1","4"],["Prednisolone","1","4"],
  ["Methylprednisolone","0.8","5"],["Dexamethasone","0.1","25 to 50"],["Betamethasone","0.12","25 to 50"]
 ]},
 {title:"Systemic steroid dosing in exacerbations", head:["Group","Dose"], rows:[
  ["Adults","Prednisolone 40 to 60 mg per day"],
  ["Children","1 to 2 mg per kg per day"],
  ["Maximum duration","5 to 10 days"],
  ["Adrenal recovery","Within 1 to 2 weeks"]
 ]},
 {title:"Dose thresholds for inhaled steroid toxicity", head:["Effect","Threshold"], rows:[
  ["HPA suppression in adults","Above 1500 ug per day of budesonide or beclomethasone"],
  ["HPA suppression in children","Above 400 ug per day"],
  ["Bone resorption","Possibly as low as 500 ug per day"],
  ["Carbohydrate and lipid change","Beclomethasone above 1000 ug per day"],
  ["Skin thinning and purpura","Beclomethasone 400 to 2000 ug per day"],
  ["Candidiasis","Incidence under 5 percent"]
 ]},
 {title:"Leukotriene pathway drugs", head:["Drug","Target","Note"], rows:[
  ["Montelukast","CysLT1 receptor","Boxed warning for neuropsychiatric effects, March 2020"],
  ["Zafirlukast","CysLT1 receptor","Interacts with warfarin, raising the prothrombin time"],
  ["Zileuton","5-lipoxygenase","Hepatotoxic, not locally available"]
 ]},
 {title:"Biologic therapies", head:["Drug","Target","Who benefits"], rows:[
  ["Omalizumab","IgE","Over 12 years, allergic, moderate to severe persistent asthma"],
  ["Mepolizumab","Interleukin-5","Peripheral eosinophilia"],
  ["Reslizumab","Interleukin-5","Peripheral eosinophilia"],
  ["Benralizumab","Interleukin-5 receptor","Peripheral eosinophilia"],
  ["Dupilumab","Interleukin-4","With or without peripheral eosinophilia"]
 ]},
 {title:"Delivery device selection", head:["Situation","Device"], rows:[
  ["Patient can follow instructions","Nebulizer mouthpiece, or MDI with spacer"],
  ["Patient cannot follow instructions","Nebulizer face mask, or spacer with face mask"],
  ["Young child with an MDI","Spacer, with slow deep inhalation and 5 second hold"],
  ["Infant with an MDI","Spacer plus sealed face mask, 5 to 10 breaths per puff"]
 ]},
 {title:"Oxygen therapy", head:["Point","Detail"], rows:[
  ["Who","All patients at risk for hypoxemia"],
  ["Target","Saturation of at least 95 percent"],
  ["Devices","Nasal cannula or mask, by tolerance"],
  ["Flow","Nasal cannula usually lower than face mask"],
  ["Nebulization","May be oxygen-driven through the face mask"]
 ]},
 {title:"The six queries", head:["Query","Answer"], rows:[
  ["1. Diagnosis","Asthma"],
  ["2. Which drug","Terbutaline, salbutamol or epinephrine"],
  ["3. How to deliver it","Nebulization, or MDI with spacer"],
  ["4. Next action","Salbutamol plus ipratropium by MDI with spacer"],
  ["5. Air entry tightens again","Continue bronchodilator, add oral prednisolone or IV hydrocortisone"],
  ["6. Discharge maintenance","Fluticasone, or salmeterol plus fluticasone"]
 ]},
 {title:"Asthma drug classes in one view", head:["Class","Example","Role"], rows:[
  ["SABA","Salbutamol","Acute relief"],
  ["Anticholinergic","Ipratropium","Added in severe attacks"],
  ["Methylxanthine","Theophylline","Third or fourth line"],
  ["Inhaled glucocorticoid","Fluticasone","Drug of choice for control"],
  ["LABA","Salmeterol","Step-up add-on to inhaled steroid"],
  ["Systemic steroid","Prednisolone","Short course for severe exacerbations"],
  ["LTRA","Montelukast","Mild to moderate asthma, oral alternative"],
  ["Anti-IgE","Omalizumab","Difficult-to-control allergic asthma"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
