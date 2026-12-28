(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m28", short: "M28 · Smooth Muscle Drugs", meta: "Module 28 · Dr. Aileen Icban · October 20, 2026", look: "vivid", sections: [

  {id:"s1", title:"I. Orientation, Legend and Shorthand", blocks:[
    {t:"prose", text:"This is Module 28, Drugs with Important Action on Smooth Muscle, discussed by **Dr. Aileen Icban** on **October 20, 2026**. Despite the broad title, the module is almost entirely about **histamine and the antihistamines**. The spine of it is simple: histamine is stored in mast cells and basophils, released by an allergen bridging two IgE molecules, and then acts on four receptors. **H1** gives the allergy, **H2** gives the acid, **H3** is a brain autoreceptor and **H4** sits on hematopoietic cells. Every drug in the module is explained by which receptor it blocks, and the first-generation antihistamines are explained by the **other** receptors they also block."},
    {t:"key", label:"The trans's own icon legend", items:[
      "The brain icon marks a **Must Know** point, written here as {MK}.",
      "The notepad icon marks material from the **Old Transes**, written here as {OT}.",
      "The book icon marks a point from a **Book**, written here as {BK}.",
      "The star icon marks a **Highlighted** point, written here as {HL}."
    ]},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["Written as","Meaning"], rows:[
      ["Anti-Cholinergic Activity","The trans's hyphenated spelling of anticholinergic activity"],
      ["Anti-Histamine","The trans's hyphenated spelling of antihistamine"],
      ["H1-Receptor Blocker","The trans's hyphenated spelling of H1 receptor blocker"],
      ["Serotonin-Receptor Antagonist","The trans's heading for cyproheptadine, a 5-HT2A blocker"],
      ["Alpha-Adrenoreceptor","The trans's spelling of the alpha adrenoceptor, blocked only by promethazine"],
      ["CONT.","Continued, marking a slide carried over to the next page"],
      ["OUTLINE","The trans's own contents list, which includes Neurotransmitters in the CNS"],
      ["Where is stored histamine came from?","The trans's wording of the question on the storage sites"],
      ["Excreted in the urine except","Introduces the metabolite list"],
      ["Histamine may undergo two conversion process","The trans's wording for the two metabolic routes, each a decarboxylation product"],
      ["Better suited when excessive dryness is already present","The trans's note on choosing a second-generation agent"],
      ["Local Anesthesia","The trans's American spelling of local anaesthesia"],
      ["CNS","Central nervous system"],
      ["GI, GIT","Gastrointestinal, gastrointestinal tract"],
      ["ECL cells","Enterochromaffin-like cells, the histamine-storing cells of the gastric mucosa"],
      ["IgE","Immunoglobulin E, the antibody of immediate hypersensitivity"],
      ["Fc receptor","The receptor on the mast cell that binds the constant end of the IgE molecule"],
      ["MWT","Molecular weight, as in high molecular weight proteins"],
      ["SE","Side effect"],
      ["DOC","Drug of choice"],
      ["BP","Blood pressure"],
      ["NO","Nitric oxide"],
      ["IP3 and DAG","Inositol trisphosphate and diacylglycerol, the second messengers of the Gq pathway"],
      ["cAMP","Cyclic adenosine monophosphate"],
      ["Gq, Gs, Gi","The G protein subtypes: Gq raises IP3 and DAG, Gs raises cAMP, Gi lowers cAMP"],
      ["AV node, SA node","Atrioventricular node, sinoatrial node"],
      ["H1, H2, H3, H4","The four histamine receptor subtypes"],
      ["5-HT2A, 5-HT2c","Serotonin receptor subtypes"],
      ["EPS","Extrapyramidal symptoms"],
      ["ABCDU","The anticholinergic adverse effect mnemonic: agitation, blurred vision, constipation or confusion, dry mouth, urine retention"],
      ["BC3D2P","The mnemonic for the antihistamines with anticholinergic activity"],
      ["DOC KAF","The mnemonic for the mast cell stabilising antihistamines"],
      ["OD, Q8, Q12","Once daily, every `8` hours, every `12` hours"],
      ["SABA","Short-acting beta-2 agonist, the rescue bronchodilator"],
      ["BPH","Benign prostatic hyperplasia"],
      ["ADHD","Attention deficit hyperactivity disorder"],
      ["S/Sx","Signs and symptoms"],
      ["1st gen, 2nd gen","First-generation and second-generation H1 antagonists"],
      ["Beer's Criteria","The list of medications to avoid in older adults, cited in Question 10"],
      ["Red Man Syndrome","The flushing reaction to rapid vancomycin infusion"],
      ["Kulangot","Tagalog for the dried nasal mucus the trans describes after a drying antihistamine"],
      ["Neozep and Bioflu","Philippine over-the-counter cold preparations containing a first-generation antihistamine"],
      ["Atopic dermatitis, called skin asthma in the trans","The eczema of the atopic march"],
      ["Weal, also spelled wheal","The raised oedematous centre of the triple response"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list for this module is notes from the discussion by Dr. Aileen Icban plus Katzung's Basic and Clinical Pharmacology, 16th edition; Figure No. 16 is credited to Goodman and Gilman, pages 871 to 872. Three things are worth knowing before reading. The trans numbers Figures 1 to 18 but prints no Figure No. 5 caption where the receptor subtype image sits, and several unnumbered images carry real content, so those are slotted here by content as m28-n1 to m28-n5. Figure No. 8, the histamine antagonist tree, is printed twice, on pages 4 and 5. And the post-lecture question set and the post-test are reproduced in full, since the trans prints both."},
    {t:"prose", text:"The batch footer on every page reads AQUINO, AVENA, AYSON, BACANI, BALUYUT, BAMBA, BAUTISTA, BONDOC, BRIONES, BUTIU."}
  ]},

  {id:"s2", title:"II. Histamine: What It Is and Where It Lives", blocks:[
    {t:"key", label:"The two roles of histamine", items:[
      "**Allergic reactions**, the role that dominates this module.",
      "**Neurotransmitters in the CNS**, the role that explains wakefulness and the H3 receptor."
    ]},
    {t:"key", label:"Largest concentration in the body", items:["**Skin.**","**Lungs.**","**GI mucosa.**"]},
    {t:"prose", text:"Those three sites are exactly where allergy presents: urticaria and atopic dermatitis in the skin, asthma in the lungs, cramps and diarrhoea in the gut. The distribution of the amine predicts the distribution of the disease."},
    {t:"figure", slot:"m28-f1", cap:"Figure No. 1 Histamine chemical structures"}
  ]},

  {id:"s3", title:"III. Synthesis and Metabolism of Histamine", blocks:[
    {t:"flow", title:"Making histamine", nodes:[
      {t:"Histidine", sub:"The amino acid precursor"},
      {t:"Decarboxylation", sub:"By L-histidine decarboxylase"},
      {t:"Histamine", sub:"Then metabolized in the liver"}
    ]},
    {t:"table", title:"The two metabolic routes", head:["Route","Enzyme or step","Product"], rows:[
      ["Methylation","N-methyltransferase","N-methylhistamine, then via MAO-B to N-methylimidazole acetic acid"],
      ["Deamination","Diamine oxidase","Imidazoleacetic acid, then via phosphoribosyl transferase to imidazoleacetic acid riboside"]
    ]},
    {t:"prose", text:"The conjugates will then be excreted in the urine. Figure No. 1 draws both arms of this: the methylation arm on the left and the oxidative deamination arm on the right."}
  ]},

  {id:"s4", title:"IV. Storage of Histamine", blocks:[
    {t:"key", label:"From synthesis, histamine is stored in", items:[
      "**Basophils.**",
      "**Mast cells.**",
      "**Enterochromaffin-like (ECL) cells.**",
      "**Histaminergic neurons.**"
    ]},
    {t:"prose", text:"Storage of histamine is divided into a slow-acting pool and a rapid-acting pool. The distinction matters because it predicts how fast a tissue can release histamine again after it has been emptied."},
    {t:"figure", slot:"m28-f2", cap:"Figure No. 2 Histamine-producing cells"},
    {t:"prose", text:"Figure No. 2 separates the **major** histamine-producing cells, namely mast cells, basophils, ECL cells and histaminergic neurons, from the **minor** ones: dendritic cells, T cells, macrophages, neutrophils and epithelial cells. It also lists the activation signal for each: IgE cross-linking, complement and allergy-inducing drugs for the mast cell and the basophil; somatostatin and gastrin for the ECL cell; and activation of N-methyl-D-aspartate, mu opioid, dopamine D2 and serotonin receptors for the histaminergic neuron."}
  ]},

  {id:"s5", title:"V. The Slow-Acting Pool", blocks:[
    {t:"key", label:"Where it sits", items:[
      "Histamine is stored in **mast cells and basophils**.",
      "Mast cells: the principal site of storage in the tissues.",
      "Basophils: the principal site of storage in the blood."
    ]},
    {t:"key", label:"How it behaves", items:[
      "The trigger of histamine release is antigen-mediated or non-antigen-mediated.",
      "It will take time before a new histamine-stored pool will be regenerated. That is why it is called slow-acting: the cell empties quickly but refills slowly.",
      "Common trigger of histamine release: allergen binding to the Fc receptor of your IgE antibody {OT}.",
      "**Activation signal: IgE cross-linking, complement, allergy-inducing drugs** {OT}."
    ]}
  ]},

  {id:"s6", title:"VI. The Rapid-Acting Pool", blocks:[
    {t:"key", label:"Where it sits and how it behaves", items:[
      "Histamine is located in **ECL cells**, in the GI tract, and in **histaminergic neurons**, in the CNS.",
      "There will be a continuous release of histamine, and it would vary and depend on the triggers.",
      "The storage and synthesis of histamine depend on the physiologic stimuli {OT}.",
      "Activation signals: somatostatin, gastrin, N-methyl-D-aspartate, opioid, dopamine D2 and serotonin receptors {OT}."
    ]},
    {t:"note", tone:"teal", title:"Why two pools matter clinically", text:"The slow pool is the allergy pool: once a mast cell degranulates it cannot do so again immediately, which is part of why repeated allergen exposure in a short period can produce diminishing responses. The rapid pool is the physiologic pool: gastric acid secretion and CNS wakefulness run continuously, which is why H2 and H3 drugs are taken for sustained effects rather than for acute attacks."}
  ]},

  {id:"s7", title:"VII. Antigen-Mediated Histamine Release", blocks:[
    {t:"prose", text:"Specific antigen-antibody interactions initiate the degranulation of tissue mast cells and blood basophils as part of the immediate hypersensitivity reactions. The most common antigen is allergen binding to the Fc receptor."},
    {t:"key", label:"When histamine is released it binds to H1 receptors, causing", items:[
      "**Axonal stimulation or reactivation**, giving sneezing.",
      "**Increase in glandular secretion**, giving rhinorrhea, that is a runny nose.",
      "**Vasodilation and increased vascular permeability.**"
    ]},
    {t:"note", tone:"teal", title:"The three symptoms of allergic rhinitis, explained", text:"Sneezing, a runny nose and a blocked, swollen nose are not three separate problems. They are the three listed H1 effects, in order: nerve stimulation, glandular secretion, and vasodilation with leak. An H1 antagonist attacks all three at once because they share one receptor."}
  ]},

  {id:"s8", title:"VIII. Non-Antigen-Mediated Histamine Release", blocks:[
    {t:"key", label:"The defining feature", items:[
      "It is released from mast cells without requiring prior sensitization of the immune system.",
      "Drugs such as morphine and codeine, high molecular weight proteins, and venoms damage cell membranes.",
      "**No allergens are involved**, but there are drugs, such as **vancomycin**, that can trigger the release of histamine."
    ]},
    {t:"note", tone:"orange", title:"Why this distinction is examined", text:"A patient who flushes on their first ever dose of a drug cannot be having a true allergy, because sensitization takes a prior exposure. That single reasoning step separates an anaphylactoid reaction, which is non-antigen-mediated, from true anaphylaxis, and it changes whether the drug can ever be given again."}
  ]},

  {id:"s9", title:"IX. Recall Box", blocks:[
    {t:"case", prompt:"Where is histamine released from, and where does the stored histamine come from?", answer:"It is released from basophils, mast cells, enterochromaffin-like cells and histaminergic neurons; the stored histamine comes from histidine.", why:"The trans prints this as an explicit RECALL box, because every later drug acts either on the cell that releases histamine or on the receptor that receives it."}
  ]},

  {id:"s10", title:"X. Release of Histamine in Detail", blocks:[
    {t:"flow", style:"vertical", title:"Antigen-mediated release, step by step", nodes:[
      {t:"Two IgE molecules combine with a mast cell", sub:"This is sensitization: the initial encounter of the mast cell with the allergen"},
      {t:"The mast cell is now sensitized", sub:"IgE is bound to the Fc receptors on its surface"},
      {t:"An antigen attaches on re-exposure", sub:"The allergen bridges two IgE molecules via the Fc receptor"},
      {t:"Degranulation", sub:"Histamine and other substances are released from the mast cell"}
    ]},
    {t:"key", label:"The two encounters", items:[
      "First encounter: the mast cell will be sensitized.",
      "Second encounter: the allergen binds via the Fc receptor, triggering histamine release."
    ]},
    {t:"figure", slot:"m28-f3", cap:"Figure No. 3 Histamine release"},
    {t:"key", label:"Figure No. 3 in words", items:[
      "**First: sensitization of mast cells.** Upon exposure to an antigen, the mast cell would store histamine; there will be production of IgE antibodies which bind to the mast cell.",
      "**Second exposure to the allergen.** The mast cell has been sensitized; the antigen binds to the Fc receptor of the IgE and histamine is released; the released histamine will bind to different receptors."
    ]}
  ]},

  {id:"s11", title:"XI. Mast Cell Degranulation and the Stabilizers", blocks:[
    {t:"figure", slot:"m28-f4", cap:"Figure No. 4 Allergen-induced mast cell degranulation"},
    {t:"key", label:"Figure No. 4 in words", items:[
      "**Sensitization**: IgE antibodies bind to Fc receptors on mast cells.",
      "**Upon subsequent exposure**, the allergen cross-links the bound IgE antibodies, triggering mast cell degranulation and histamine release."
    ]},
    {t:"key", label:"Mast cell stabilizer drugs", items:[
      "They **prevent degradation of histamine**, as the trans writes it, meaning they prevent the mast cell from degranulating in the first place.",
      "**Examples: epinephrine and cromolyn.**"
    ]},
    {t:"case", prompt:"How can H1 receptor antagonists reduce the allergic symptoms?", answer:"They prevent the binding of histamine to the receptor.", why:"Mostly, the effect of antihistamine will be by binding to the histamine receptor. However, H1 antagonists are divided into first and second generation, and most of the second generation antihistamines have mast cell stabilizing activity as well, so they act at two points rather than one."}
  ]},

  {id:"s12", title:"XII. Role in the Allergic Response and the Allergic March", blocks:[
    {t:"prose", text:"Atopic individuals develop IgE to commonly inhaled antigens, conferring a predilection to rhinitis, asthma and atopic dermatitis. When there is an allergen, it would trigger histamine release, and the patient will be at an increased risk of developing allergic symptoms."},
    {t:"table", title:"The Allergic March by age {OT}", head:["Age","Manifestation","Notes"], rows:[
      ["`0` to `6` months","**Atopic dermatitis**, called skin asthma","Common symptom is chronic itchiness; one characteristic is that it is recurrent and pruritic"],
      ["`6` months to `2` years","**Allergic rhinitis**","Common symptoms manifest in the morning upon waking up; can progress to lung asthma"],
      ["Later","**Lung asthma**","The end point of the march"]
    ]},
    {t:"note", tone:"violet", title:"The sequence in one line", text:"The sequence of events is called the allergic march: atopic dermatitis, then allergic rhinitis, then lung asthma {OT}. The same IgE mechanism simply changes organ as the child grows."}
  ]},

  {id:"s13", title:"XIII. Release of Other Autocoids", blocks:[
    {t:"prose", text:"**An autocoid** is a locally acting signalling substance. When a sensitized mast cell has an encounter with an allergen, aside from histamine, other substances are also released, and these are the autocoids. When IgE sensitizes the mast cell and an allergen binds to the Fc receptor, it releases histamine along with other autocoids."},
    {t:"flow", title:"The autocoid arm", nodes:[
      {t:"Activation of the sensitized mast cell", sub:"By allergen cross-linking of IgE"},
      {t:"Release of phospholipase A2", sub:"And other autocoids"},
      {t:"Platelet activating factor, leukotriene C4 and D4", sub:"The lipid mediators"},
      {t:"Bronchoconstriction", sub:"The clinical result"}
    ]},
    {t:"note", tone:"orange", title:"Montelukast {OT}", text:"MONTELUKAST inhibits leukotriene, and leukotriene would cause bronchoconstriction. This is why an antihistamine alone never fully controls asthma: histamine is only one of several mediators the same mast cell releases."}
  ]},

  {id:"s14", title:"XIV. Regulator of Mediator Release", blocks:[
    {t:"prose", text:"Agents that act at muscarinic or alpha adrenergic receptors increase the release of mediators. The worked example in the trans is **epinephrine**, which does the opposite."},
    {t:"key", label:"Epinephrine as a regulator", items:[
      "It has equal affinity to alpha-1, alpha-2, beta-1 and beta-2.",
      "**With histamine there is bronchoconstriction.**",
      "Epinephrine will bind or activate the beta-2 receptors, increasing cAMP, which inhibits the secretory activities of the mast cell.",
      "So with epinephrine, aside from bronchodilation, it would also regulate the release of the autocoids in the mast cell.",
      "**Drug of choice for anaphylaxis** {OT}, because there is both bronchoconstriction and hypotension."
    ]},
    {t:"note", tone:"red", title:"Why an antihistamine cannot replace adrenaline {OT}", text:"The effect of epinephrine is to bind beta-2, giving bronchodilation, and alpha-1, raising the blood pressure. If you will only give antihistamine, it will not restore the hypotension, but it may induce bronchodilation. Anaphylaxis kills through the circulation as well as the airway, and only adrenaline addresses both."}
  ]},

  {id:"s15", title:"XV. Histamine Release by Drugs, Peptides and Venoms", blocks:[
    {t:"prose", text:"Compounds like chemotherapeutic agents stimulate the release of histamine from mast cells directly, without prior sensitization."},
    {t:"key", label:"Vancomycin and Red Man Syndrome", items:[
      "Vancomycin induces the release of histamine from mast cells by degranulation, not by sensitization.",
      "**Common side effect: Red Man Syndrome**, due to infusion-related histamine release.",
      "The patient will present with hypotension and flushing of the face and upper body. This flushing is histamine-mediated {OT}.",
      "To limit the risk of developing Red Man Syndrome, reduce the rate of infusion {OT}.",
      "This is considered a non-antigen-mediated release of histamine {OT}."
    ]},
    {t:"note", tone:"teal", title:"Why slowing the infusion works", text:"The release is concentration and rate dependent rather than immune. Lowering the plasma concentration per unit time lowers the amount of histamine liberated at once, so the same total dose can be given safely over a longer period. A true IgE-mediated allergy would not behave this way."}
  ]},
  {id:"s16", title:"XVI. Histamine Receptor Subtypes", blocks:[
    {t:"figure", slot:"m28-f5", cap:"Figure No. 5 Histamine receptor subtypes, reproduced from Katzung Table 16-1"},
    {t:"note", tone:"red", title:"Doc's instruction", text:"You must memorize their locations. Every question in the post-test set that is not about a named drug is about where a receptor sits."},
    {t:"table", title:"The four receptors and where they are", head:["Receptor","Location"], rows:[
      ["H1","**Smooth muscle, endothelium, brain**"],
      ["H2","Mostly in the GI tract for acid secretion, and the gastric mucosa"],
      ["H3","Presynaptically in the CNS, and mostly the basal ganglia, hippocampus and cortex. An autoreceptor, similar to clonidine"],
      ["H4","**In the hematopoietic stem cells**"]
    ]},
    {t:"table", title:"Katzung Table 16-1 in full", fromFig:"m28-f5", head:["Subtype","Distribution","Postreceptor mechanism","Partially selective agonists","Partially selective antagonists or inverse agonists"], rows:[
      ["H1","Smooth muscle, endothelium, brain","Gq, raising IP3 and DAG","Histaprodifen","Mepyramine, triprolidine, cetirizine"],
      ["H2","Gastric mucosa, cardiac muscle, mast cells, brain","Gs, raising cAMP","Amthamine","Cimetidine, ranitidine, famotidine, tiotidine"],
      ["H3","Presynaptic autoreceptors and heteroreceptors: brain, myenteric plexus, other neurons","Gi, lowering cAMP","R-alpha-methylhistamine, imetit, immepip","Thioperamide, iodophenpropit, clobenpropit, tiprolisant, proxyfan"],
      ["H4","Eosinophils, neutrophils, mast cells, CD4 T cells","Gi, lowering cAMP","Clobenpropit, imetit, clozapine","Thioperamide"]
    ]},
    {t:"note", tone:"violet", title:"A note on the table's footnotes", text:"The table marks several of the listed antagonists as inverse agonists rather than neutral blockers, and defines its abbreviations as cAMP cyclic adenosine monophosphate, DAG diacylglycerol and IP3 inositol trisphosphate. The inverse agonist point is taken up in section XXVII."}
  ]},

  {id:"s17", title:"XVII. Receptor-Effector Coupling", blocks:[
    {t:"figure", slot:"m28-f6", cap:"Figure No. 6 Pharmacological effects: receptor-effector coupling and mechanism of action"},
    {t:"prose", text:"Like the adrenergic pharmacology, they are also G protein-coupled receptor-mediated. The whole of histamine pharmacology falls out of which G protein each receptor uses."},
    {t:"table", title:"G protein by receptor {MK}", head:["Receptor","G protein","Second messenger chain","Result"], rows:[
      ["H1","**Gq**","IP3 plus DAG, then calcium release","**Bronchoconstriction**; it also stimulates endothelial nitric oxide, causing vasodilation"],
      ["H2","**Gs**","Increased adenylyl cyclase","**Increased acid secretion**"],
      ["H3 and H4","**Gi**","Inhibits adenylyl cyclase, with calcium mobilization","Presynaptic inhibition of histamine release; chemotaxis for H4"]
    ]},
    {t:"note", tone:"teal", title:"Why one amine does opposite things to vessels and airways", text:"In bronchial smooth muscle the Gq chain raises intracellular calcium directly, so the muscle contracts. In the endothelium the same chain raises calcium in an endothelial cell, which activates nitric oxide synthase; the nitric oxide then diffuses into the underlying vascular smooth muscle and relaxes it. Same receptor, same G protein, opposite outcome, because the cell receiving the signal is different."}
  ]},

  {id:"s18", title:"XVIII. H1 Receptor Stimulation by Tissue", blocks:[
    {t:"prose", text:"Figure No. 7 in the trans is set as a table. It is the single best summary of what histamine does, organised by tissue."},
    {t:"table", title:"Figure No. 7 H1 receptor stimulation", head:["Tissue","Effects of H1 stimulation","Clinical manifestation"], rows:[
      ["Vascular smooth muscle","Increased capillary dilation via nitric oxide; post-capillary venule dilation; terminal arterial dilation; venoconstriction","Erythema; **histamine shock**, a profound and progressive fall in blood pressure"],
      ["Vascular endothelium","Contraction and separation of endothelial cells; increased capillary permeability","Oedema; weal response"],
      ["Lungs","Increased bronchiolar smooth muscle contraction","Bronchoconstriction"],
      ["Peripheral nerves","Increased activation of peripheral nociceptive receptors","Itch, pain"],
      ["CNS","Decreased appetite; increased wakefulness",""]
    ]},
    {t:"note", tone:"orange", title:"Histamine shock", text:"The vascular row explains anaphylactic collapse. Arterioles dilate, which drops the resistance, while the endothelium separates and plasma leaks out, which drops the circulating volume. Both act in the same direction, which is why the fall in pressure is described as profound and progressive."}
  ]},

  {id:"s19", title:"XIX. H1 Activation: the Full List", blocks:[
    {t:"key", label:"What H1 activation does", items:[
      "Increased capillary dilation via nitric oxide, lowering the blood pressure.",
      "**Increased capillary permeability, giving oedema.**",
      "Increased bronchiolar smooth muscle contraction, via IP3 and DAG release.",
      "Increased activation of peripheral nociceptive receptors, giving pain and pruritus.",
      "**Decreased AV nodal conduction.**",
      "**Decreased appetite.**",
      "**Increased wakefulness.**"
    ]},
    {t:"table", title:"H1 receptors by target organ", head:["Target","Effect","Symptom"], rows:[
      ["**Exocrine excretion**","Increased production of nasal and bronchial mucus","Respiratory symptoms"],
      ["**Bronchial smooth muscle**","Constriction of bronchioles","Symptoms of asthma and decreased lung capacity"],
      ["**Intestinal smooth muscle**","Contraction","Intestinal cramps and diarrhoea"],
      ["**Sensory nerve endings**","Stimulation","Itching and pain"]
    ]}
  ]},

  {id:"s20", title:"XX. H2 Activation", blocks:[
    {t:"key", label:"What H2 activation does", items:[
      "Increased gastric acid secretion, so increased GI ulcers.",
      "Increased SA nodal rate, positive inotropism, and automaticity."
    ]},
    {t:"note", tone:"teal", title:"The cardiac half of H2 is often forgotten", text:"H2 receptors sit on cardiac muscle as well as gastric mucosa, which is why Table 16-1 lists cardiac muscle under H2 distribution. The tachycardia of a large histamine release is partly direct H2 stimulation of the sinus node, not only a reflex to the falling pressure."}
  ]},

  {id:"s21", title:"XXI. The Triple Vascular Response of T Lewis", blocks:[
    {t:"prose", text:"Stroke the skin of a susceptible person and three things appear in sequence. This is the classical **triple response**, and each component has its own mechanism."},
    {t:"table", title:"The triple vascular response {MK}", head:["Component","Depends on","Mechanism"], rows:[
      ["**Redness**","A soluble chemical mediator","Due to vasodilation. Example: urticaria"],
      ["**Flare**","The nerve supply","Histamine-induced stimulation of axon reflexes that cause vasodilation indirectly"],
      ["**Weal**","A soluble chemical mediator","Histamine's capacity to increase capillary permeability, giving oedema"]
    ]},
    {t:"note", tone:"orange", title:"Why the flare is the odd one out", text:"Redness and weal are produced where the histamine is. The flare spreads beyond it, because the sensory nerve conducts antidromically along its own branches and releases vasodilator peptides at a distance. That is why a local anaesthetic abolishes the flare but not the weal."}
  ]},

  {id:"s22", title:"XXII. Can an Antihistamine Treat Asthma?", blocks:[
    {t:"case", prompt:"Can an antihistamine be used as a sole treatment for the management of asthma? What is the best drug to dilate the bronchial smooth muscle?", answer:"No. The best bronchodilator is a beta-2 agonist.", why:"Histamine would cause bronchoconstriction. If you give antihistamine, it is not a potent bronchodilator, it would only reduce the bronchoconstriction. So your antihistamine can be used as an adjunct treatment but cannot replace your short-acting beta-2 agonist."},
    {t:"note", tone:"teal", title:"Blocking is not dilating", text:"An H1 antagonist prevents histamine from adding new constriction; it does nothing to the constriction already present, and nothing to the leukotrienes that the same mast cell released. A beta-2 agonist actively relaxes the muscle through its own cAMP pathway, which is why it is the rescue drug."}
  ]},

  {id:"s23", title:"XXIII. The Four Ways to Counteract Histamine", blocks:[
    {t:"figure", slot:"m28-f8", cap:"Figure No. 8 Histamine antagonists. The trans prints this same tree twice, on pages 4 and 5"},
    {t:"table", title:"The four approaches", head:["Approach","What it means","Example"], rows:[
      ["**Physiologic antagonist**","A different effect, acting at a different receptor","Epinephrine"],
      ["**Chemical antagonist**","The drug binds the substance itself","A histamine antagonist that blocks binding of the ligand"],
      ["**Release inhibitors**","Mast cell stabilizers, so no histamine is released","Cromolyn and nedocromil"],
      ["**Histamine receptor antagonist**","Blocks the receptor itself, acting as an inverse agonist","The H1 and H2 blockers"]
    ]}
  ]},

  {id:"s24", title:"XXIV. Physiologic Antagonist", blocks:[
    {t:"key", label:"The definition and the example", items:[
      "Physiologic antagonists have a different effect, but they do not bind to the same receptor.",
      "**An example would be epinephrine.**",
      "Histamine would induce bronchoconstriction by binding to H1 receptors.",
      "Epinephrine would act as an antagonist by binding to the beta-2 receptors to induce bronchodilation."
    ]},
    {t:"note", tone:"violet", title:"Why this is the answer in anaphylaxis", text:"A receptor antagonist can only prevent further binding. A physiologic antagonist reverses the effect that has already happened, through a separate pathway. In a patient whose airway is already closing, that distinction decides the outcome."}
  ]},

  {id:"s25", title:"XXV. Release Inhibitors", blocks:[
    {t:"key", label:"The mast cell stabilizers", items:[
      "**An example would be cromolyn and nedocromil** {OT}.",
      "They are **mast cell stabilizers**.",
      "They inhibit the degradation of mast cells to prevent the release of histamine, so no histamine would bind to the receptor.",
      "Other examples of mast cell stabilizers: epinephrine, isoproterenol, and the second-generation H1 antagonists {OT}."
    ]},
    {t:"note", tone:"teal", title:"Prevention, not rescue", text:"A release inhibitor cannot help once the mast cell has already degranulated, which is why cromolyn is a prophylactic drug taken before exposure and never a rescue drug during an attack. The same logic explains why second-generation antihistamines with stabilising activity work best when started before the pollen season."}
  ]},

  {id:"s26", title:"XXVI. Chemical Antagonist", blocks:[
    {t:"key", label:"The definition", items:[
      "**The drug binds to itself** {OT}, meaning the antagonist binds the mediator rather than the receptor.",
      "**Example: histamine antagonist** {OT}.",
      "It blocks binding of the agonist or ligand to the receptor {OT}."
    ]}
  ]},

  {id:"s27", title:"XXVII. Histamine Receptor Antagonist and the Inverse Agonist", blocks:[
    {t:"key", label:"The two defining statements", items:[
      "The histamine receptor antagonist is an **inverse agonist**.",
      "The effect seen is proportional to receptor occupancy."
    ]},
    {t:"note", tone:"violet", title:"Doc Icban on the log-dose response curve", text:"If you recall the log-dose response curve, there is basal constitutive activity; a full agonist would stimulate the receptor; a partial agonist would stimulate but not to the same degree as your full agonist; while inverse agonists would bind to the receptor but reduce the activity, favouring the inactive state of the receptor. So if histamine would cause bronchoconstriction, your antihistamine would reduce the bronchoconstriction."},
    {t:"table", title:"Four kinds of ligand at one receptor", head:["Ligand","Effect on the receptor","Effect relative to basal activity"], rows:[
      ["Full agonist","Stabilises the active state","Maximal increase"],
      ["Partial agonist","Stabilises the active state incompletely","Submaximal increase"],
      ["Neutral antagonist","Occupies without shifting the equilibrium","No change, but blocks others"],
      ["**Inverse agonist**","Favours the inactive state","**Decrease below basal constitutive activity**"]
    ]},
    {t:"prose", text:"Antihistamine is divided based on the drug classes according to the structure, which is the subject of the next section."}
  ]},

  {id:"s28", title:"XXVIII. Drug Subclasses of Antihistamine", blocks:[
    {t:"figure", slot:"m28-f9", cap:"Figure No. 9 Drug subclass of antihistamine"},
    {t:"table", title:"Figure No. 9 in full, by chemical class", fromFig:"m28-f9", head:["Drug subclass","First generation","Second generation"], rows:[
      ["Ethanolamine","Carbinoxamine, clemastine, diphenhydramine, dimenhydrinate",""],
      ["Ethylenediamines","Pyrilamine maleate",""],
      ["Alkylamines","Chlorpheniramine maleate, brompheniramine maleate","Acrivastine"],
      ["Piperazines","Cyclizine, hydroxyzine, meclizine","Cetirizine, levocetirizine"],
      ["Phenothiazine","Promethazine",""],
      ["Piperidines","Cyproheptadine","Alcaftadine, bepotastine, desloratadine, loratadine, fexofenadine, ketotifen"],
      ["Tricyclic dibenzoxepins","Doxepin","Olopatadine"],
      ["Pyridine","Doxylamine",""]
    ]},
    {t:"figure", slot:"m28-n2", cap:"The structural basis of the classification: a substituted ethylamine backbone with two terminal aromatic rings. This slide carries no figure number in the trans"},
    {t:"prose", text:"In summary: most use of this antihistamine is for ALLERGIC conditions. The chemical class matters mainly because it predicts the side effect profile: the **ethanolamines** are the most sedating, the **phenothiazine** promethazine carries the most anticholinergic and alpha-blocking activity, and the **piperidine** cyproheptadine carries the serotonin blockade."}
  ]},

  {id:"s29", title:"XXIX. Sedation by Drug", blocks:[
    {t:"prose", text:"The trans prints a three-column table ranking the sedating power of the first-generation agents. It carries no figure number but is worth memorising, because sedation is the single most examined adverse effect in this module."},
    {t:"table", title:"Sedation ranking", fromFig:"m28-n3", head:["MARKED sedation","MODERATE sedation","SLIGHT sedation"], rows:[
      ["Dimenhydrinate","Carbinoxamine","Cyclizine"],
      ["Diphenhydramine","Cyproheptadine","Meclizine"],
      ["Hydroxyzine","",""],
      ["Promethazine","",""]
    ]},
    {t:"figure", slot:"m28-n3", cap:"Sedation ranking of the first-generation antihistamines, as printed in the trans"},
    {t:"note", tone:"teal", title:"Why this table predicts prescribing", text:"The four in the MARKED column are the drugs used when sedation is wanted: insomnia, pruritus that keeps the patient awake, motion sickness and vomiting. The two in the SLIGHT column are the ones kept for vestibular disease in a patient who still has to function."}
  ]},

  {id:"s30", title:"XXX. H1 First Generation: Pharmacokinetics", blocks:[
    {t:"key", label:"The first-generation profile", items:[
      "**Well absorbed after oral administration.**",
      "**Highly lipophilic, so more sedation.**",
      "Remember the direction of the effects: histamine increases wakefulness and decreases appetite; antihistamine decreases wakefulness and increases appetite.",
      "Within `1` to `2` hours, peak blood levels.",
      "**`4` to `6` hours therapeutic effect.**",
      "**Metabolized in the liver.**",
      "**Excreted in the urine.**",
      "Available in oral, liquid, topical and parenteral forms.",
      "**Can be given once daily.**"
    ]}
  ]},

  {id:"s31", title:"XXXI. H1 Second Generation: Pharmacokinetics", blocks:[
    {t:"key", label:"The second-generation profile", items:[
      "Less able to cross the blood brain barrier.",
      "Less lipophilic, so less sedation, but not non-sedating.",
      "Within `1` to `3` hours, peak plasma levels.",
      "**`4` to `24` hours therapeutic effect.**",
      "**Excreted in the urine**, with exceptions.",
      "Can be given every `8` hours or every `12` hours."
    ]},
    {t:"table", title:"The metabolism exceptions {MK}", head:["Drug","Extent metabolized","Route of excretion"], rows:[
      ["Cetirizine and acrivastine","Under `40%` metabolized","Urine"],
      ["Fexofenadine","Under `10%` metabolized","**Excreted in the feces**"],
      ["Levocetirizine","Under `10%` metabolized","Urine"],
      ["Epinastine","Under `10%` metabolized","Can be excreted in both urine and feces"]
    ]},
    {t:"note", tone:"red", title:"The liver-impairment rule {MK}", text:"Having an alcoholic patient with mild liver impairment, fexofenadine, that is a drug that is not metabolized mostly in the liver, should be prescribed. This exact reasoning is the answer to post-lecture Question 2."}
  ]},
  {id:"s32", title:"XXXII. Representative H1 Receptor Antagonists", blocks:[
    {t:"figure", slot:"m28-f10", cap:"Figure No. 10 Representative H1 receptor antagonists, Katzung Table 38.2"},
    {t:"table", title:"Katzung Table 38.2 in full", fromFig:"m28-f10", head:["Drug","Trade name","Duration of action, hours","Sedative activity","Anti-motion sickness activity","Anticholinergic activity"], rows:[
      ["**First generation: ethanolamines**","","","","",""],
      ["Carbinoxamine","Rondec","`3` to `6`","Moderate","","Marked"],
      ["Clemastine","Tavist","`12`","Moderate","","Marked"],
      ["Diphenhydramine","Benadryl","`4` to `6`","Marked","Moderate","Marked"],
      ["Dimenhydrinate","Dramamine","`4` to `6`","Marked","Moderate","Marked"],
      ["**Ethylenediamines**","","","","",""],
      ["Pyrilamine","Ryna","`4` to `6`","Moderate","","Slight"],
      ["Tripelennamine","PBZ","`4` to `6`","Moderate","","Slight"],
      ["**Alkylamines**","","","","",""],
      ["Chlorpheniramine","Chlor-Trimeton","`4` to `6`","Slight","","Slight"],
      ["Brompheniramine","Dimetane","`4` to `6`","Slight","","Slight"],
      ["**Piperazines**","","","","",""],
      ["Cyclizine","Marezine","`4` to `6`","Slight","Moderate","Moderate"],
      ["Hydroxyzine","Atarax","","Marked","Marked","Marked"],
      ["Meclizine","Antivert","`12` to `24`","Slight","Marked","Moderate"],
      ["**Phenothiazines**","","","","",""],
      ["Promethazine","Phenergan","`4` to `6`","Marked","Marked","Marked"],
      ["**Piperidines**","","","","",""],
      ["Cyproheptadine","Periactin","`4` to `6`","Moderate","","Moderate"],
      ["**Second generation: piperidines**","","","","",""],
      ["Loratadine","Claritin","`24`","","",""],
      ["Fexofenadine","Allegra","`12`","","",""],
      ["**Second generation: piperazines**","","","","",""],
      ["Cetirizine","Zyrtec","`12` to `24`","","",""]
    ]},
    {t:"note", tone:"violet", title:"How to read the activity columns", text:"The table's own footnote reads: plus is slight activity, two pluses moderate activity, three pluses marked activity. Those are written out in words in the table above. The second-generation rows are blank in all three activity columns, which is the whole point of the class: no sedation, no anti-motion-sickness use and no anticholinergic burden."},
    {t:"prose", text:"The image summarizes the characteristic properties of different antihistamines based on their anticholinergic, anti-motion sickness, and sedative activity. Three readings fall straight out of it. Promethazine and hydroxyzine are marked in all three columns, which is why they are the drugs for vomiting and for anxious pruritus and the drugs to avoid in a driver. Meclizine has marked anti-motion sickness activity with only slight sedation, which is why it is the vestibular drug of choice. And loratadine has the longest duration at `24` hours, which is why it is dosed once a day."}
  ]},

  {id:"s33", title:"XXXIII. Preparation and Dosage", blocks:[
    {t:"figure", slot:"m28-f11", cap:"Figure No. 11 Preparation and dosage of H1 receptor antagonists"},
    {t:"note", tone:"red", title:"Note from the trans", text:"Preparations and dosage of antihistamines should be known. The figure's print is too small to transcribe reliably, so read the doses from the cropped figure rather than from a typed list that might carry an error."},
    {t:"case", prompt:"A patient has allergic rhinitis. The patient asked for an oral drug, so loratadine was prescribed. However, the patient also asked for azelastine, a nasal spray. As a physician, which drug will you prescribe?", answer:"Either can work; the choice turns on suitability, not efficacy.", why:"When prescribing a drug, certain conditions should be considered, namely **efficacy and suitability**. **Azelastine and loratadine are both efficacious**, they can resolve the symptoms. **But they differ in suitability**: oral is easier to administer and can be given once a day, while topical is given twice a day and is more expensive. For some, nasal spray is hard to use, so you have to instruct them how to properly administer the drug."}
  ]},

  {id:"s34", title:"XXXIV. H1 Receptor Activation Revisited", blocks:[
    {t:"prose", text:"The trans repeats the H1 activation list later in the lecture, with two additions. Both additions are worth noting because they are the CNS effects that antihistamines reverse."},
    {t:"key", label:"The expanded list", items:[
      "Increased capillary dilation via nitric oxide, leading to decreased blood pressure.",
      "**Increased capillary permeability, leading to increased oedema.**",
      "Increased bronchiolar smooth muscle contraction, via IP3 and DAG release.",
      "Increased activation of peripheral nociceptive receptors, leading to increased pain and pruritus.",
      "**Decreased AV nodal conduction.**",
      "**Decreased appetite, and seizure.**",
      "**Increased wakefulness, cognition, nociception and energy metabolism.**"
    ]}
  ]},

  {id:"s35", title:"XXXV. H1 Receptor Blocker Effects", blocks:[
    {t:"prose", text:"Take the activation list and reverse every arrow. That is the H1 blocker list, and the trans writes it out this way."},
    {t:"table", title:"Blocking H1, effect by effect", head:["What is blocked","What the patient gets"], rows:[
      ["The vasodilation effect via nitric oxide","**Reduced erythema**"],
      ["The increase in capillary permeability","**Decreased oedema and weal**"],
      ["Contraction of bronchial smooth muscle","**Inhibited, but it would not cause bronchodilation**"],
      ["The action on nerve endings","**Decreased pain and itch**"],
      ["Central histaminergic tone, at conventional doses","May sometimes cause central excitation, leading to seizure"],
      ["Central histaminergic tone, at therapeutic doses","Central depression, leading to diminished alertness and somnolence"]
    ]},
    {t:"key", label:"Two warnings in the trans", items:[
      "The central excitation and seizure risk applies **especially among pediatric patients**: we rarely give first generation to pediatric patients.",
      "Central depression **is usually the effect at therapeutic doses**."
    ]},
    {t:"case", prompt:"A patient becomes sleepy and experiences convulsions or seizure. What is the expected drug used?", answer:"DIPHENHYDRAMINE at high dose.", why:"The same drug gives central depression at therapeutic dose and central excitation at overdose, so sedation progressing to convulsion is the classic first-generation overdose picture."},
    {t:"figure", slot:"m28-f12", cap:"Figure No. 12 Effects of H1 antihistamines"},
    {t:"prose", text:"Figure No. 12 draws the H1 antihistamines sitting on **four different receptor sets at once**: cholinergic, alpha adrenergic, serotonin and histamine H1, with H2 left untouched. It labels **diphenhydramine and promethazine** as particularly cholinergic, **promethazine** as particularly alpha adrenergic, and **cyproheptadine** as particularly serotonergic."}
  ]},

  {id:"s36", title:"XXXVI. Effects of H1 Antagonists on the Physiological Systems", blocks:[
    {t:"prose", text:"The trans reproduces a Batch 2028 table that organises the blocker effects by system. It carries no figure number."},
    {t:"table", title:"Effects of H1 antagonist on physiological systems {OT}", fromFig:"m28-n4", head:["System","Effect of the H1 antagonist"], rows:[
      ["Smooth muscle","Inhibits bronchoconstriction, and inhibits the vasodilator effects by H1 on endothelial cells"],
      ["Capillary permeability","Blocks the increased capillary permeability and formation of oedema and weal caused by histamine"],
      ["Flare and itch","Suppresses the action of histamine on nerve endings, including the flare component of the triple response and the itching caused by intradermal injection"],
      ["Exocrine glands","Antimuscarinic properties of many H1 antagonists may contribute to lessened secretion in cholinergically innervated glands and reduce ongoing secretion"],
      ["Immediate hypersensitivity reaction","Oedema formation and itch are effectively suppressed. Other effects, such as hypotension, are less well antagonized. H1 antagonists are ineffective in blocking bronchoconstriction due to asthma"]
    ]},
    {t:"figure", slot:"m28-n4", cap:"Effects of H1 antagonists on the physiological systems, from Batch 2028, as printed in the trans"},
    {t:"note", tone:"orange", title:"The last row is the exam row", text:"Oedema and itch are suppressed; hypotension is less well antagonized; bronchoconstriction in asthma is not blocked at all. That hierarchy is the reason an antihistamine is useful for urticaria, inadequate for anaphylaxis and useless as a rescue drug in asthma."}
  ]},

  {id:"s37", title:"XXXVII. CNS Effects", blocks:[
    {t:"table", title:"First-generation antihistamines in the CNS", head:["Dose","Effect","Detail"], rows:[
      ["**Therapeutic dose**","Central depression","Diminished alertness; slowed reaction time; somnolence"],
      ["**Overdose**","Central excitation","Leading to seizure"]
    ]},
    {t:"prose", text:"Ethanolamines, such as diphenhydramine, are more likely to cause sedation, which matches the ethanolamine row of Table 38.2 and the MARKED sedation column of the sedation table."},
    {t:"key", label:"Antipsychotic agents", items:[
      "**Some antipsychotics exhibit H1 and H2 antagonism.**",
      "**Example: clozapine**, an antipsychotic that also blocks H1 receptors."
    ]},
    {t:"note", tone:"teal", title:"Why the antipsychotic point is here", text:"H1 blockade is the main reason many antipsychotics cause sedation and weight gain: the same two CNS effects of blocking histamine, decreased wakefulness and increased appetite, appear as side effects of a drug prescribed for something else entirely."}
  ]},

  {id:"s38", title:"XXXVIII. Why First-Generation Agents Have So Many Side Effects", blocks:[
    {t:"prose", text:"All first-generation antihistamines, and not the second generation, bind to multiple receptors beyond just histamine receptors. Every first-generation side effect in this module comes from one of the four receptor families below."},
    {t:"table", title:"The four extra receptor actions {MK}", head:["Receptor acted on","Example drugs","Effect"], rows:[
      ["**Cholinergic**, that is muscarinic receptors","Diphenhydramine and promethazine","Increased dry mouth, urinary retention, sinus tachycardia, the ABCDU set"],
      ["**Alpha adrenergic**, that is alpha-1 receptors","Promethazine","Increased orthostatic hypotension, dizziness, reflex tachycardia"],
      ["**Serotonin**","Cyproheptadine","Increased appetite"],
      ["**Histamine H1**, in all H1 antihistamines","Every agent","Increased sedation and appetite; decreased allergic inflammation, itching, sneezing and rhinorrhea; decreased neurotransmitter levels in the CNS; decreased cognitive and psychomotor performance"]
    ]}
  ]},

  {id:"s39", title:"XXXIX. Pregnancy, Lactation and Teratogenicity", blocks:[
    {t:"key", label:"Considerations for H1 antagonists {MK}", items:[
      "They cross the placenta, so they are avoided in pregnant women.",
      "Minimal amounts may be present in breast milk, so avoid during lactation.",
      "Teratogenic risks are associated with azelastine, hydroxyzine and fexofenadine."
    ]},
    {t:"note", tone:"red", title:"The Batch 2028 version {OT}", text:"Antihistamine drugs cross the placenta and are also present in breast milk. If the mother is lactating, it is not advisable to give first-generation antihistamines, since they can cause drowsiness and irritability to the baby. Since they cross the placenta, some are considered teratogenic, namely azelastine, hydroxyzine and fexofenadine."},
    {t:"case", prompt:"Can a pregnant or breastfeeding mother with a runny, itchy nose and fever take medications like Neozep, chlorpheniramine or brompheniramine?", answer:"Not without caution. Second-generation antihistamines are prescribed instead for nursing mothers.", why:"Most of these antihistamines would cross the breastmilk, so they need to watch out for their effects, such as drowsiness. For nursing mothers, second-generation antihistamines are prescribed instead to avoid the adverse effects. The three teratogenic agents, azelastine, hydroxyzine and fexofenadine, must be avoided in pregnancy."}
  ]},

  {id:"s40", title:"XL. Antihistamines with Anticholinergic Activity", blocks:[
    {t:"prose", text:"The trans gives a mnemonic, **BC3D2P**, for the antihistamines that carry meaningful anticholinergic activity."},
    {t:"table", title:"BC3D2P {MK}", head:["Drug","Note"], rows:[
      ["Carbinoxamine",""],
      ["Dimenhydrinate",""],
      ["Diphenhydramine",""],
      ["Promethazine","Has the highest anticholinergic activity for motion sickness; it is used in managing vomiting"],
      ["Brompheniramine","Can be prescribed with a nasal decongestant due to its drying effect"],
      ["Chlorpheniramine","Can be prescribed with a nasal decongestant due to its drying effect"],
      ["Cyproheptadine",""]
    ]},
    {t:"key", label:"ABCDU, the anticholinergic side effects {MK}", items:[
      "**A**: Agitation.",
      "**B**: Blurred vision.",
      "**C**: Constipation or confusion.",
      "**D**: Dry mouth.",
      "**U**: Urine retention."
    ]},
    {t:"prose", text:"Adverse effects aside from sedation are the anticholinergic side effects, ABCDU. Learning this one mnemonic answers a large fraction of the post-lecture questions."}
  ]},

  {id:"s41", title:"XLI. The Selectivity Rule and the Common Cold", blocks:[
    {t:"note", tone:"violet", title:"REMEMBER", text:"Only the first generation binds to different receptors; second generation agents are highly selective. They vary in their selectivity. Among the first generation, higher cholinergic activity would be promethazine, followed by diphenhydramine. Brompheniramine is seen in Neozep and Bioflu."},
    {t:"case", prompt:"If you have a `60` year old patient with benign prostatic hyperplasia and complaints of runny nose and nasal congestion, can you give Bioflu or chlorpheniramine or brompheniramine to the patient?", answer:"No. It would cause urinary retention. Second-generation drugs are given instead, since they have no anticholinergic activity.", why:"The U of ABCDU is urine retention. In a prostate that already obstructs outflow, blocking the muscarinic receptors of the detrusor can precipitate acute retention."},
    {t:"note", tone:"orange", title:"Doc on the common cold", text:"When you take chlorpheniramine, Bioflu or Neozep, when you wake up what will you feel? Your nose is stuffy, and there is a lot of dried nasal mucus. Why? Because of the adverse effect: anticholinergic. It would cause dryness. That is why in common colds these antihistamines have no role. If the patient is suffering from nasal congestion, you can give phenylephrine, an alpha-1 adrenergic receptor agonist. The role of your antihistamine may be in reducing rhinorrhea. That is why if, for example, it is completely dry, you can give second generation."},
    {t:"table", title:"The two symptoms and the two drugs", head:["Symptom","What it is","Drug"], rows:[
      ["Rhinorrhea, a running nose","Excess glandular secretion","A first-generation antihistamine, for its drying anticholinergic effect"],
      ["Nasal congestion, a blocked nose","Mucosal vasodilation and swelling","**Phenylephrine**, an alpha-1 agonist that constricts the mucosal vessels"],
      ["Already dry but still allergic","No secretion left to dry up","A second-generation agent, which does not dry further"]
    ]}
  ]},

  {id:"s42", title:"XLII. Drugs Used for Motion Sickness", blocks:[
    {t:"prose", text:"The anticholinergic property is also advantageous in vestibular illnesses, for example vertigo, and motion sickness. This is the one setting where the first-generation side effect becomes the therapeutic effect."},
    {t:"key", label:"Drugs used for motion sickness", items:[
      "**Diphenhydramine.**",
      "**Dimenhydrinate.**",
      "**Cyclizine.**",
      "**Meclizine.**",
      "**Promethazine.**"
    ]},
    {t:"prose", text:"The trans ranks them: promethazine, which is the strongest, then meclizine, then diphenhydramine."},
    {t:"case", prompt:"A `3` year old patient is about to ride a vehicle and seems to be getting dizzy. What prescription would you give? Can you use cetirizine?", answer:"No, because cetirizine does not have an anticholinergic property. It needs to have an anticholinergic property for motion sickness.", why:"Second-generation agents are selective for H1 and do not block the muscarinic pathways of the vestibular apparatus, which is exactly why they do not sedate and also why they do not work for motion sickness."}
  ]},

  {id:"s43", title:"XLIII. Mast Cell Stabilizing and Anti-Inflammatory Antihistamines", blocks:[
    {t:"key", label:"What this extra activity does", items:[
      "Reduced release of mast cell mediators during an allergic response.",
      "**Decreased cytokine secretion and adhesion molecule expression.**",
      "**Inhibit eosinophil infiltration.**"
    ]},
    {t:"table", title:"DOC KAF, the mast cell stabilizing antihistamines {MK}", head:["Letter","Drug"], rows:[
      ["D","Desloratadine"],
      ["O","Olopatadine"],
      ["C","Cetirizine"],
      ["K","Ketotifen"],
      ["A","Alcaftadine"],
      ["F","Fexofenadine"]
    ]},
    {t:"key", label:"Three further points", items:[
      "**Common: fexofenadine and loratadine.**",
      "If they have mast cell stabilizing activity plus H1 receptor blocking activity, which drugs are most efficacious in managing allergic conditions? The second generation.",
      "In allergic rhinitis you can give both the first and second generation H1 agents. In the choice of drug, they would only vary on the adverse effect."
    ]},
    {t:"note", tone:"violet", title:"Batch 2028 on the same point {OT}", text:"Second-generation antihistamines have a mast cell stabilizing effect that is anti-inflammatory. They are release inhibitors for eosinophil infiltration. Indications include allergic rhinitis, allergic conjunctivitis, itchiness, redness and sneezing. They reduce the release of mast cell mediators during the allergic response."}
  ]},

  {id:"s44", title:"XLIV. Why Some Second-Generation Agents Still Sedate", blocks:[
    {t:"note", tone:"orange", title:"Doc on levocetirizine", text:"I usually take levocetirizine for my allergies. Levocetirizine is a second-generation drug, but then it would also cause mild sedation. This is because cetirizine and levocetirizine are metabolites of hydroxyzine, which has marked sedation. When it becomes a metabolite, the lipophilicity of your levocetirizine is lessened, but it is not necessarily non-lipophilic compared to loratadine."},
    {t:"table", title:"Sedation within the second generation", head:["Drug","Sedation","When to give it"], rows:[
      ["Cetirizine and levocetirizine","**Highly sedating** for the class, being metabolites of hydroxyzine","**Given at night**"],
      ["Loratadine","**Less sedating**","**Can be given during the daytime**"]
    ]},
    {t:"note", tone:"teal", title:"Why a metabolite keeps some of the parent's effect", text:"Hydroxyzine is oxidised to cetirizine, which carries a carboxyl group. That group is charged at body pH, which lowers lipophilicity and limits entry into the brain. The limitation is partial rather than absolute, so a drug that is technically second generation still produces measurable drowsiness."}
  ]},

  {id:"s45", title:"XLV. Serotonin Receptor Antagonism at 5-HT2A", blocks:[
    {t:"prose", text:"Activation of the 5-HT2A receptor gives a direct stimulant effect on bronchiolar smooth muscle. The antihistamine that blocks it is **cyproheptadine**."},
    {t:"key", label:"Cyproheptadine", items:[
      "Some H1 antihistamines, particularly cyproheptadine, are used to increase appetite by blocking the serotonin receptor."
    ]},
    {t:"table", title:"Clinical uses of cyproheptadine", head:["Use","Note"], rows:[
      ["Treatment of smooth muscle manifestations of carcinoid tumor","Carcinoid tumours secrete serotonin"],
      ["Cold-induced urticaria",""],
      ["Reduce muscle spasms following spinal cord injury","Through the 5-HT2c receptor"],
      ["Appetite stimulant in cancer patients",""]
    ]}
  ]},

  {id:"s46", title:"XLVI. Antiparkinsonian Effects", blocks:[
    {t:"prose", text:"**Diphenhydramine suppresses extrapyramidal symptoms** that arise with antipsychotics. The anticholinergic activity that causes dry mouth is the same activity that restores the dopamine to acetylcholine balance in the striatum."},
    {t:"figure", slot:"m28-f13", cap:"Figure No. 13 Extrapyramidal symptoms"},
    {t:"table", title:"The extrapyramidal syndromes in Figure No. 13", fromFig:"m28-f13", head:["Syndrome","Features"], rows:[
      ["Pseudoparkinsonism","Stooped posture; shuffling gait; rigidity; bradykinesia; tremors at rest; pill-rolling motion of the hand"],
      ["Acute dystonia","Facial grimacing; involuntary upward eye movement; muscle spasms of the tongue, face, neck and back, where back muscle spasms cause the trunk to arch forward; laryngeal spasms"],
      ["Akathisia","Restlessness; trouble standing still; paces the floor; feels in constant motion, rocking back and forth"],
      ["Tardive dyskinesia","Protrusion and rolling of the tongue; sucking and smacking movements of the lips; chewing motion; facial dyskinesia; involuntary movements of the body and extremities"]
    ]},
    {t:"note", tone:"violet", title:"The Batch 2028 question {OT}", text:"Which among the drugs can be used for treating extrapyramidal symptoms? The answer is diphenhydramine."}
  ]},

  {id:"s47", title:"XLVII. Local Anesthesia", blocks:[
    {t:"key", label:"The first-generation agents with local anaesthetic action", items:[
      "**Diphenhydramine and promethazine.**",
      "They work **by blocking sodium channels**.",
      "They can act as local anesthesia, but the dosage is higher compared to the therapeutic dosage for allergy."
    ]},
    {t:"figure", slot:"m28-f14", cap:"Figure No. 14 Mechanism of action of local anesthetics"},
    {t:"prose", text:"Figure No. 14 shows the general principle: the **unionized** form of the local anaesthetic crosses the cell membrane, becomes **ionized** inside the cytoplasm, and then binds the **local anaesthetic binding site** of the **voltage-gated sodium channel** from the inner side. Blocking that channel stops the nerve from conducting, which is why a drug that blocks it produces anaesthesia whatever else the molecule was designed to do."}
  ]},

  {id:"s48", title:"XLVIII. Alpha Adrenoceptor Blockade", blocks:[
    {t:"key", label:"The one drug", items:[
      "The anticholinergic drug that can block the alpha adrenoceptor is only promethazine.",
      "Adverse effect: since it blocks the alpha-1 adrenoceptor, it may cause postural hypotension {OT}."
    ]},
    {t:"note", tone:"red", title:"Doc's exam clue {OT}", text:"If the case stated that the patient who took antihistamines felt dizzy the following day upon standing up, think of orthostatic or postural hypotension, and think of promethazine, because of the blocking of the alpha-1 adrenoceptor."}
  ]},
  {id:"s49", title:"XLIX. Adverse Effects of Specific Drugs", blocks:[
    {t:"figure", slot:"m28-f15", cap:"Figure No. 15 Adverse effects"},
    {t:"prose", text:"Adverse effects would vary on the other receptors being inhibited. Figure No. 15 lays the same four receptor sets side by side and lists what blocking each one produces."},
    {t:"table", title:"Figure No. 15 in full", fromFig:"m28-f15", head:["Receptor blocked","Particularly","Effects"], rows:[
      ["Cholinergic","Diphenhydramine and promethazine","Increased dry mouth; increased urinary retention; increased sinus tachycardia"],
      ["Alpha adrenergic","Promethazine","Increased hypotension; increased dizziness; increased reflex tachycardia"],
      ["Serotonin","Cyproheptadine","Increased appetite"],
      ["Histamine H1","All H1 antihistamines","Decreased allergic inflammation, itching, sneezing and rhinorrhea; decreased neurotransmission in the CNS; increased sedation; decreased cognitive and psychomotor performance; increased appetite"]
    ]},
    {t:"note", tone:"violet", title:"The figure's own footnote", text:"Effects of H1 antihistamines at histamine, adrenergic, cholinergic and serotonin receptors. Many second-generation antihistamines do not enter the brain and therefore show minimal CNS effects. The figure is credited to Lippincott Illustrated Reviews Pharmacology, Whalen, Karen."},
    {t:"table", title:"Adverse effects by drug {OT}", head:["Drug or class","Adverse effects"], rows:[
      ["**Ethanolamine**","Sedation, anticholinergic effects, blurred vision, constipation, dryness with dry mouth, and urinary retention"],
      ["**Promethazine**","Postural hypotension, anticholinergic effects, blurred vision, constipation, dryness with dry mouth, and urinary retention, since it blocks histamine receptors, alpha-adrenergic receptors and muscarinic receptors"]
    ]}
  ]},

  {id:"s50", title:"L. Therapeutic Uses", blocks:[
    {t:"table", title:"Therapeutic uses by generation", head:["First generation","Second generation"], rows:[
      ["**Insomnia**","**Allergic conjunctivitis**: olopatadine, ketotifen"],
      ["**Pruritus**: hydroxyzine","**Allergic rhinitis**"],
      ["**Urticaria**: diphenhydramine, hydroxyzine","**Atopic dermatitis**: cetirizine"],
      ["**Signs and symptoms of allergic response**: diphenhydramine, chlorpheniramine","**Urticaria**"],
      ["**Motion sickness**: diphenhydramine, dimenhydrinate, meclizine, promethazine",""],
      ["**Antiemetic**: hydroxyzine, promethazine",""]
    ]},
    {t:"key", label:"Four points the trans adds", items:[
      "All of them are used in allergic conditions.",
      "**Some are used as antiemetic**, for example hydroxyzine, promethazine and diphenhydramine. Although diphenhydramine has antiemetic properties through inhibition of H1 and M1 receptors in the CNS, you do not only treat the symptoms: define and treat the diagnosis instead.",
      "Histamine hangover is one of the adverse effects of H1 in first-generation antihistamines {OT}.",
      "In allergic rhinitis, the first line drug would still be intranasal steroids {OT}."
    ]},
    {t:"figure", slot:"m28-f16", cap:"Figure No. 16 H1 antagonists drug facts, from Goodman and Gilman pages 871 to 872"},
    {t:"figure", slot:"m28-n5", cap:"Figure No. 16 continued, the second page of the drug facts table"},
    {t:"note", tone:"orange", title:"On Figure No. 16", text:"The drug facts table runs over two pages and its print is too small to transcribe reliably, so read the detail from the cropped figures rather than from a typed list. Its headline point is the one printed in its first row: first-generation antihistamines are H1 receptor inverse agonists, have more central and anticholinergic effects, and are to be used with caution in children and in adults over `65` years of age."}
  ]},

  {id:"s51", title:"LI. Acute Poisoning with First-Generation Antihistamines", blocks:[
    {t:"key", label:"The picture", items:[
      "**Central excitatory effects.**",
      "Hallucination, excitement, ataxia, incoordination, athetosis, convulsions, fixed dilated pupils, with flushed face, together with sinus tachycardia, urinary retention, dry mouth, and fever.",
      "**Deepening coma with cardiorespiratory collapse.**",
      "Death usually occurs within `2` to `18` hours."
    ]},
    {t:"key", label:"Why this matters for prescribing", items:[
      "First-generation poisoning will be symptomatic, as it does not have any antidotes.",
      "Second generation is much safer because it does not inhibit other receptors.",
      "Thus, a doctor should be careful in prescribing first-generation drugs {OT}.",
      "For second-generation drugs, fewer adverse effects are experienced; due to this, they can be given for a prolonged period of time {OT}.",
      "**Treatment: symptomatic and supportive.**"
    ]},
    {t:"note", tone:"red", title:"The poisoning picture is an anticholinergic picture", text:"Flushed face, fever, fixed dilated pupils, dry mouth, urinary retention and sinus tachycardia are the classic antimuscarinic toxidrome, described in teaching as hot as a hare, dry as a bone, red as a beet, blind as a bat and mad as a hatter. The convulsions and coma are the central histamine and sodium channel effects on top of it."}
  ]},

  {id:"s52", title:"LII. H2 Receptor Antagonists", blocks:[
    {t:"key", label:"The one line in the trans", items:[
      "They inhibit gastric secretion in the treatment of GI disorders, for example **cimetidine and famotidine**."
    ]},
    {t:"note", tone:"teal", title:"Why they work", text:"H2 sits on the gastric parietal cell and couples to Gs, so histamine raises cAMP and drives the proton pump. Blocking H2 removes one of the three stimuli to acid secretion, the other two being gastrin and acetylcholine, which is why an H2 blocker reduces acid but does not abolish it the way a proton pump inhibitor does."}
  ]},

  {id:"s53", title:"LIII. H3 Receptor Antagonists", blocks:[
    {t:"figure", slot:"m28-f17", cap:"Figure No. 17 H3 receptor antagonist"},
    {t:"prose", text:"**H3 receptors are located in the CNS.** They originate in the tuberomammillary nucleus in the hypothalamus and project throughout the CNS, most prominently the hippocampus, amygdala, nucleus accumbens, globus pallidum, striatum, hypothalamus and cortex."},
    {t:"key", label:"They act as an autoreceptor by inhibiting histamine release, and the effects of blocking them are", items:[
      "**Reduce signs and symptoms of Parkinson's disease.**",
      "**Reduce signs and symptoms of epilepsy.**",
      "**Increase wakefulness.**"
    ]},
    {t:"figure", slot:"m28-f18", cap:"Figure No. 18 H3 receptor antagonist mechanism of action"},
    {t:"prose", text:"Figure No. 18 traces the downstream consequences of blocking H3 with tiprolisant, proxyfan or thioperamide: **increased activity of noradrenergic neurons**, **insulin release** leading to **hyperglycemia** and reduced signs of **diabetes mellitus**, raised **endogenous antioxidants** including glutathione, catalase and superoxide dismutase, **modulation of GABAergic neurons**, **increased dopamine level** with reduced signs of **Parkinson's disease**, reduced nigrostriatal histamine level and inflammation, **reduced slow-wave REM sleep** and therefore **wakefulness**, that is a reduced sleeping disorder, and reduced **signs and symptoms of epilepsy**."},
    {t:"note", tone:"violet", title:"Batch 2028 {OT}", text:"H3 is located presynaptically and it inhibits histamine. If you give an H3 antagonist, the effect would be promotion of weight loss because of decreased appetite, and wakefulness; it can be used in the reduction of symptoms of Parkinson's disease, and signs and symptoms of epilepsy are reduced."},
    {t:"case", prompt:"Since histamine release is increased by an H3 antagonist, what will now happen to the allergic symptoms? Will it cause bronchoconstriction?", answer:"No, since H3 receptors are located in the CNS.", why:"They do not have any receptors in the bronchial smooth muscles, hence their effects are focused mostly on wakefulness. The histamine released centrally acts on central H1 receptors, not on the airway."}
  ]},

  {id:"s54", title:"LIV. Tiprolisant and the Other H3 Antagonists", blocks:[
    {t:"key", label:"Tiprolisant", items:[
      "**Promotes wakefulness.** The effect of histamine is wakefulness; if you give an H3 antagonist, it would enhance histamine release, so there is increased wakefulness.",
      "This is why H3 antagonists are also used in Alzheimer's disease, ADHD and sleep disorders.",
      "**Improves cognitive function**, enhancing memory, learning and attention.",
      "**Reduces food intake.**"
    ]},
    {t:"key", label:"Other examples", items:["**Thioperamide.**","**Clobenpropit.**","**Ciproxifan**, written in the trans as Ciprofixan.","**Proxyfan.**"]},
    {t:"table", title:"Uses of the H3 antagonists", head:["Use","Note"], rows:[
      ["Sleep disorders","Through increased wakefulness"],
      ["ADHD",""],
      ["Cognitive impairment",""],
      ["Alzheimer's disease",""],
      ["Neuropathic pain","Because it is not just presynaptic, it also modulates the release of other receptors"],
      ["Obesity","Through reduced food intake"]
    ]}
  ]},

  {id:"s55", title:"LV. H4 Receptor Antagonists", blocks:[
    {t:"key", label:"Where H4 sits", items:[
      "**Located in the hematopoietic cells.**",
      "**Does not have any effect on wakefulness.**"
    ]},
    {t:"key", label:"Actions", items:[
      "**Mediate histamine-induced chemotaxis.**",
      "**Induction of cell shape change.**",
      "**Secretion of cytokines.**",
      "**Upregulation of adhesion molecules.**"
    ]},
    {t:"key", label:"Uses", items:["**Chronic inflammatory conditions.**","**Asthma.**"]},
    {t:"note", tone:"teal", title:"How H4 differs from the other three", text:"H1, H2 and H3 all change the function of a tissue already present. H4 changes where the inflammatory cells go: it draws eosinophils, mast cells and T cells into the tissue and makes them stick there. That is why the H4 target is being pursued for chronic inflammation rather than for the acute weal and flare."}
  ]},

  {id:"s56", title:"LVI. Post-Lecture Questions", blocks:[
    {t:"prose", text:"The trans prints ten post-lecture questions with their rationales. They are reproduced here in full, in the trans's own order."},
    {t:"case", prompt:"Question 1. A `50` year old heavy machine operator complains of seasonal allergies. Which medication is most appropriate for the management of his allergy symptoms? A. Diphenhydramine. B. Doxycycline. C. Hydroxyzine. D. Fexofenadine.", answer:"D. Fexofenadine.", why:"Diphenhydramine can also be used, but it is not the best choice since it will induce sedation and he is in a labor intensive profession. Hydroxyzine is markedly sedating, and doxycycline is an antibiotic, not an antihistamine."},
    {t:"case", prompt:"Question 2. A `35` year old patient presents with seasonal allergies, including sneezing, nasal congestion and itchy watery eyes, and has a history of mild liver impairment. Which antihistamine is most appropriate? A. Fexofenadine. B. Hydroxyzine. C. Meclizine. D. Diphenhydramine.", answer:"A. Fexofenadine.", why:"All are metabolized in the liver. One is less metabolized in the liver and that is fexofenadine. If there is liver impairment already, antihistamines would not be metabolized immediately and would stay in the system, increasing their adverse effects."},
    {t:"case", prompt:"Question 3. A `30` year old woman is taking over-the-counter diphenhydramine for severe hay fever. Which adverse effect is she most likely to report? A. Nausea. B. Nervousness, anxiety. C. Sedation. D. Vertigo.", answer:"C. Sedation.", why:"Diphenhydramine, a first-generation agent, is highly lipophilic, allowing it to cross the blood-brain barrier easily and cause sedation. Second-generation antihistamines are less lipophilic, and many are substrates of P-glycoprotein, which pumps them out of the CNS, resulting in less sedation. The distractors are all indications rather than adverse effects: nausea, because diphenhydramine is an antiemetic; nervousness and anxiety, which is an indication for hydroxyzine; and vertigo, also an indication."},
    {t:"case", prompt:"Question 4. A `23` year old woman is admitted with difficulty breathing and significant laryngeal edema, with recurrent angioneurotic edema and release of histamine and other mediators. Which drug is the most effective physiologic antagonist of histamine in smooth muscle? A. Epinephrine. B. Loratadine. C. Ranitidine. D. Sumatriptan.", answer:"A. Epinephrine.", why:"Epinephrine, because what is asked is the physiologic antagonist. The patient also presents with difficulty breathing, which is near anaphylactic shock {OT}."},
    {t:"case", prompt:"Question 5. A breastfeeding mother with a healthy full-term `3` month old infant has allergic rhinitis with frequent sneezing and an itchy, runny nose. Which is the most appropriate choice? A. Diphenhydramine. B. Loratadine. C. Hydroxyzine. D. Promethazine.", answer:"B. Loratadine.", why:"According to Katzung and Goodman and Gilman, loratadine is a second-generation H1 antihistamine that effectively relieves allergic rhinitis symptoms including sneezing, itching and rhinorrhea. It is preferred during breastfeeding because it causes minimal sedation and has a relatively low risk of adverse effects in the breastfed infant compared with first-generation antihistamines such as diphenhydramine, hydroxyzine and promethazine, which may cause sedation and potentially affect infant feeding {BK}."},
    {t:"case", prompt:"Question 6. A `72` year old male with benign prostatic hyperplasia and seasonal allergic rhinitis requires an antihistamine. Which first-generation H1 antagonist should be avoided due to the highest risk of exacerbating his urinary retention? A. Fexofenadine. B. Chlorpheniramine. C. Diphenhydramine. D. Loratadine.", answer:"C. Diphenhydramine.", why:"**Diphenhydramine has an anticholinergic effect**, and the U of ABCDU is urine retention. Fexofenadine and loratadine are second generation and carry no anticholinergic activity; chlorpheniramine has only slight anticholinergic activity by Table 38.2."},
    {t:"case", prompt:"Question 7. Which antihistamine is known for a unique anxiolytic effect independent of its sedative properties, sometimes making it useful in generalized anxiety disorder in addition to pruritus? A. Hydroxyzine. B. Cetirizine. C. Fexofenadine. D. Desloratadine.", answer:"A. Hydroxyzine.", why:"When it comes to generalized anxiety, identify which drugs cause sedation: these are the first-generation antihistamines. Meanwhile cetirizine, fexofenadine and desloratadine are second-generation agents. The term histamine hangover refers to the residual sedative effect associated with first-generation antihistamines."},
    {t:"case", prompt:"Question 8. A `24` year old woman has recurrent bilateral itchy, red, watery eyes after pollen exposure, with no eye pain, photophobia, visual loss or purulent discharge. Artificial tears and cold compresses give inadequate relief. Which topical agent best provides rapid itch relief and mast cell stabilization? A. Cetirizine. B. Loratadine. C. Olopatadine. D. Diphenhydramine.", answer:"C. Olopatadine.", why:"Second-generation antihistamine drugs have mast cell stabilizing effects. Olopatadine is a second-generation antihistamine drug that is topical. Cetirizine and loratadine are oral; diphenhydramine is first generation and has no stabilising activity."},
    {t:"case", prompt:"Question 9. A nursing mother with allergic rhinitis complains of severe dry mouth and urinary retention after an over-the-counter allergy pill. Which receptor activity is responsible? A. Muscarinic cholinergic receptor blockade. B. Serotonin 5-HT2A receptor agonism. C. H2 histamine receptor activation. D. Alpha-1 adrenergic receptor stimulation.", answer:"A. Muscarinic cholinergic receptor blockade.", why:"The rationale lists what each distractor would actually give: serotonin 5-HT2A receptor agonism gives decreased appetite; H2 histamine receptor activation gives bronchoconstriction, weal and flare; alpha-1 adrenergic receptor stimulation gives orthostatic hypertension; muscarinic cholinergic receptor blockade gives dry mouth and urinary retention. Note that the trans's own wording for the distractors differs from the body of the lecture, where bronchoconstriction is an H1 and not an H2 effect."},
    {t:"case", prompt:"Question 10. An elderly patient with mild neurocognitive disorder and allergic rhinitis is evaluated for pharmacotherapy. Why are first-generation H1 antihistamines specifically highlighted as high-risk medications under Beer's Criteria for this demographic? A. Inhibition of renal histamine excretion triggers rapid acute tubular necrosis. B. Induction of hepatic CYP3A4 accelerates the clearance of co-administered medications. C. Central anticholinergic activity worsens cognitive decline and increases delirium risk. D. Systemic vasodilation causes profound hypertensive crisis in high risk patients.", answer:"C. Central anticholinergic activity worsens cognitive decline and increases delirium risk.", why:"For elderly and pediatric patients, the drug of choice would still be second-generation drugs to avoid cognitive effects."}
  ]},

  {id:"s57", title:"LVII. Post-Test Questions", blocks:[
    {t:"prose", text:"The trans closes with a five-item post-test. The answers follow from the sections above."},
    {t:"case", prompt:"1. Fexofenadine exhibits a mast cell stabilizing effect. A. True. B. False.", answer:"A. True.", why:"Fexofenadine is the F of **DOC KAF**, the mast cell stabilising second-generation antihistamines (Sec. XLIII)."},
    {t:"case", prompt:"2. A second-generation H1 receptor antagonist: A. Promethazine. B. Levocetirizine. C. Chlorpheniramine. D. Diphenhydramine.", answer:"B. Levocetirizine.", why:"Levocetirizine is the second-generation piperazine in Figure No. 9. Promethazine is a first-generation phenothiazine, chlorpheniramine a first-generation alkylamine, and diphenhydramine a first-generation ethanolamine (Sec. XXVIII)."},
    {t:"case", prompt:"3. A first-generation H1 receptor antagonist: A. Fexofenadine. B. Hydroxyzine. C. Cetirizine. D. Loratadine.", answer:"B. Hydroxyzine.", why:"Hydroxyzine is the first-generation piperazine; the other three are second generation (Sec. XXVIII)."},
    {t:"case", prompt:"4. A `30` year old jeepney driver complains of symptoms of allergic rhinitis. Which medication is most appropriate? A. Diphenhydramine. B. Loratadine. C. Meclizine. D. Chlorpheniramine.", answer:"B. Loratadine.", why:"The same reasoning as post-lecture Question 1: a driver must not be sedated, and loratadine is the least sedating second-generation agent, given in the daytime (Sec. XLIV)."},
    {t:"case", prompt:"5. Which is useful in the treatment of vertigo associated with vestibular disorder? A. Cetirizine. B. Meclizine. C. Fexofenadine. D. Loratadine.", answer:"B. Meclizine.", why:"The anticholinergic property is what treats vestibular illness, and only the first-generation agents have it. Meclizine carries marked anti-motion-sickness activity with only slight sedation (Sec. XXXII, XLII)."}
  ]},

  {id:"s58", title:"LVIII. Final Review", blocks:[
    {t:"prose", text:"Read this section last. Every line is a question the module has already answered."},
    {t:"checks", title:"Histamine itself", items:[
      {k:"Precursor", v:"Histidine, by decarboxylation"},
      {k:"Metabolism", v:"Methylation by N-methyltransferase, or deamination by diamine oxidase; conjugates excreted in the urine"},
      {k:"Largest concentrations", v:"Skin, lungs, GI mucosa"},
      {k:"Stored in", v:"Basophils, mast cells, ECL cells, histaminergic neurons"},
      {k:"Slow-acting pool", v:"Mast cells in the tissues, basophils in the blood; slow to regenerate"},
      {k:"Rapid-acting pool", v:"ECL cells in the gut, histaminergic neurons in the CNS; continuous release"}
    ]},
    {t:"checks", title:"Release", items:[
      {k:"Antigen-mediated", v:"An allergen bridges two IgE molecules on the Fc receptor of a sensitized mast cell"},
      {k:"First encounter", v:"Sensitization only"},
      {k:"Second encounter", v:"Degranulation and histamine release"},
      {k:"Non-antigen-mediated", v:"No prior sensitization; morphine, codeine, high molecular weight proteins, venoms, vancomycin"},
      {k:"Red Man Syndrome", v:"Vancomycin; hypotension and flushing of the face and upper body; slow the infusion"},
      {k:"Other autocoids released", v:"Phospholipase A2, platelet activating factor, leukotriene C4 and D4"},
      {k:"Montelukast", v:"Inhibits leukotriene, which would cause bronchoconstriction"},
      {k:"The allergic march", v:"Atopic dermatitis, then allergic rhinitis, then lung asthma"}
    ]},
    {t:"checks", title:"The four receptors", items:[
      {k:"H1", v:"Smooth muscle, endothelium, brain; Gq; IP3 and DAG; bronchoconstriction and nitric oxide vasodilation"},
      {k:"H2", v:"Gastric mucosa and cardiac muscle; Gs; cAMP; acid secretion and a faster sinus rate"},
      {k:"H3", v:"Presynaptic in the CNS, basal ganglia, hippocampus, cortex; Gi; an autoreceptor like clonidine"},
      {k:"H4", v:"Hematopoietic cells; Gi; chemotaxis, cell shape change, cytokines, adhesion molecules"},
      {k:"The triple response", v:"Redness from vasodilation, flare from the axon reflex, weal from capillary permeability"},
      {k:"Histamine shock", v:"A profound and progressive fall in blood pressure"}
    ]},
    {t:"checks", title:"The four ways to counteract histamine", items:[
      {k:"Physiologic antagonist", v:"Epinephrine; different receptor, opposite effect"},
      {k:"Chemical antagonist", v:"Binds the ligand so it cannot reach the receptor"},
      {k:"Release inhibitors", v:"Cromolyn, nedocromil, epinephrine, isoproterenol, the second-generation H1 agents"},
      {k:"Receptor antagonist", v:"An inverse agonist; the effect is proportional to receptor occupancy"}
    ]},
    {t:"checks", title:"First versus second generation", items:[
      {k:"First generation", v:"Highly lipophilic, more sedation; peak `1` to `2` hours; effect `4` to `6` hours; liver metabolism; urinary excretion; once daily"},
      {k:"Second generation", v:"Less lipophilic, less sedation but not non-sedating; peak `1` to `3` hours; effect `4` to `24` hours; every `8` or `12` hours"},
      {k:"Fexofenadine", v:"Under `10%` metabolized; excreted in the feces; the choice in liver impairment"},
      {k:"Cetirizine and levocetirizine", v:"Metabolites of hydroxyzine, so highly sedating for the class; give at night"},
      {k:"Loratadine", v:"Least sedating; `24` hour duration; give in the daytime"},
      {k:"The extra receptors of the first generation", v:"Muscarinic, alpha-1, serotonin, plus H1 itself"},
      {k:"The highest anticholinergic activity", v:"Promethazine, then diphenhydramine"},
      {k:"The only alpha blocker", v:"Promethazine, giving postural hypotension"}
    ]},
    {t:"checks", title:"The mnemonics", items:[
      {k:"ABCDU", v:"Agitation, blurred vision, constipation or confusion, dry mouth, urine retention"},
      {k:"BC3D2P", v:"Carbinoxamine, dimenhydrinate, diphenhydramine, promethazine, brompheniramine, chlorpheniramine, cyproheptadine"},
      {k:"DOC KAF", v:"Desloratadine, olopatadine, cetirizine, ketotifen, alcaftadine, fexofenadine"},
      {k:"MARKED sedation", v:"Dimenhydrinate, diphenhydramine, hydroxyzine, promethazine"},
      {k:"Motion sickness ranking", v:"Promethazine, the strongest, then meclizine, then diphenhydramine"}
    ]},
    {t:"checks", title:"The special uses", items:[
      {k:"Cyproheptadine", v:"Blocks 5-HT2A; appetite stimulant; carcinoid, cold-induced urticaria, spinal cord injury spasm"},
      {k:"Diphenhydramine for extrapyramidal symptoms", v:"Suppresses the EPS of antipsychotics"},
      {k:"Local anaesthesia", v:"Diphenhydramine and promethazine block sodium channels, at a higher dose than for allergy"},
      {k:"Hydroxyzine", v:"Pruritus, antiemetic, and an anxiolytic effect in generalized anxiety disorder"},
      {k:"Teratogenic antihistamines", v:"Azelastine, hydroxyzine, fexofenadine"},
      {k:"First line in allergic rhinitis", v:"Intranasal steroids"},
      {k:"First-generation poisoning", v:"No antidote; symptomatic and supportive; death within `2` to `18` hours"},
      {k:"H2 blockers", v:"Cimetidine and famotidine, for gastric secretion"},
      {k:"H3 antagonists", v:"Tiprolisant, thioperamide, clobenpropit, ciproxifan, proxyfan; wakefulness, cognition, weight loss"}
    ]},
    {t:"note", tone:"violet", title:"The one-sentence summary", text:"Histamine is one amine acting on four receptors, and an antihistamine is defined less by the receptor it blocks than by the receptors it blocks accidentally: the second generation blocks only H1, while the first generation also blocks muscarinic, alpha-1 and serotonin receptors, which is the source of every sedating, drying, dizzying and appetite-raising effect in this module."}
  ]}
  ],
  summary: [
   "Histamine mediates allergic reactions and acts as a CNS neurotransmitter.",
   "Its largest concentrations are in skin, lungs and GI mucosa.",
   "Histidine is decarboxylated to histamine, then metabolized in the liver.",
   "Methylation by N-methyltransferase gives N-methylhistamine.",
   "Deamination by diamine oxidase gives imidazoleacetic acid.",
   "The conjugates are excreted in the urine.",
   "Histamine is stored in basophils, mast cells, ECL cells and histaminergic neurons.",
   "Storage is divided into a slow-acting pool and a rapid-acting pool.",
   "Mast cells are the principal site of storage in the tissues.",
   "Basophils are the principal site of storage in the blood.",
   "The slow pool takes time to regenerate once emptied.",
   "The rapid pool sits in ECL cells of the gut and histaminergic neurons of the CNS.",
   "The rapid pool releases histamine continuously, depending on the triggers.",
   "ECL cell activation signals are somatostatin and gastrin.",
   "Neuronal activation signals are NMDA, opioid, dopamine D2 and serotonin receptors.",
   "Antigen-mediated release is immediate hypersensitivity.",
   "The most common antigen is an allergen binding the Fc receptor of IgE.",
   "Two IgE molecules combine with a mast cell during sensitization.",
   "The allergen bridges two IgE molecules on re-exposure.",
   "First encounter sensitizes, and the second encounter degranulates.",
   "H1 stimulation gives sneezing through axonal stimulation.",
   "H1 stimulation gives rhinorrhea through increased glandular secretion.",
   "H1 stimulation gives vasodilation and increased vascular permeability.",
   "Non-antigen-mediated release needs no prior sensitization.",
   "Morphine, codeine, high molecular weight proteins and venoms damage cell membranes.",
   "Vancomycin degranulates mast cells directly.",
   "Red Man Syndrome gives hypotension and flushing of the face and upper body.",
   "Slowing the vancomycin infusion limits the risk of Red Man Syndrome.",
   "Mast cell stabilizers include epinephrine and cromolyn.",
   "Atopic individuals develop IgE to commonly inhaled antigens.",
   "The allergic march runs atopic dermatitis, then allergic rhinitis, then lung asthma.",
   "Atopic dermatitis appears at 0 to 6 months and is recurrent and pruritic.",
   "Allergic rhinitis appears at 6 months to 2 years, worst on waking.",
   "Activated mast cells release phospholipase A2 and other autocoids.",
   "Platelet activating factor and leukotriene C4 and D4 cause bronchoconstriction.",
   "Montelukast inhibits leukotriene.",
   "Muscarinic and alpha adrenergic agents increase mediator release.",
   "Epinephrine has equal affinity for alpha-1, alpha-2, beta-1 and beta-2.",
   "Epinephrine activates beta-2, raising cAMP and inhibiting mast cell secretion.",
   "Epinephrine is the drug of choice for anaphylaxis.",
   "An antihistamine alone cannot restore the hypotension of anaphylaxis.",
   "H1 is found in smooth muscle, endothelium and brain.",
   "H2 is found mostly in the GI tract and gastric mucosa.",
   "H3 is presynaptic in the CNS, in basal ganglia, hippocampus and cortex.",
   "H3 is an autoreceptor, similar to clonidine.",
   "H4 is found in the hematopoietic stem cells.",
   "H1 couples to Gq, raising IP3 and DAG and releasing calcium.",
   "H1 also stimulates endothelial nitric oxide, causing vasodilation.",
   "H2 couples to Gs, raising adenylyl cyclase and acid secretion.",
   "H3 and H4 couple to Gi, inhibiting adenylyl cyclase.",
   "Vascular smooth muscle H1 gives erythema and histamine shock.",
   "Vascular endothelium H1 gives oedema and the weal response.",
   "Lung H1 gives bronchoconstriction.",
   "Peripheral nerve H1 gives itch and pain.",
   "CNS H1 lowers appetite and raises wakefulness.",
   "H1 lowers AV nodal conduction.",
   "H1 on exocrine glands raises nasal and bronchial mucus.",
   "H1 on intestinal smooth muscle gives cramps and diarrhoea.",
   "H2 activation raises gastric acid and so GI ulcers.",
   "H2 activation raises SA nodal rate, inotropism and automaticity.",
   "The triple response of T Lewis is redness, flare and weal.",
   "Redness is vasodilation and depends on a soluble mediator.",
   "Flare depends on the nerve supply and the axon reflex.",
   "Weal depends on increased capillary permeability.",
   "An antihistamine cannot replace a short-acting beta-2 agonist in asthma.",
   "The four counter-measures are physiologic, chemical, release inhibitor and receptor antagonist.",
   "A physiologic antagonist acts at a different receptor with an opposite effect.",
   "Cromolyn and nedocromil are release inhibitors.",
   "Isoproterenol and the second-generation H1 agents also stabilise mast cells.",
   "A histamine receptor antagonist is an inverse agonist.",
   "An inverse agonist favours the inactive state of the receptor.",
   "The effect seen is proportional to receptor occupancy.",
   "Ethanolamines are carbinoxamine, clemastine, diphenhydramine, dimenhydrinate.",
   "Pyrilamine maleate is the ethylenediamine.",
   "Chlorpheniramine and brompheniramine are the first-generation alkylamines.",
   "Acrivastine is the second-generation alkylamine.",
   "Cyclizine, hydroxyzine and meclizine are the first-generation piperazines.",
   "Cetirizine and levocetirizine are the second-generation piperazines.",
   "Promethazine is the phenothiazine.",
   "Cyproheptadine is the first-generation piperidine.",
   "Alcaftadine, bepotastine, desloratadine, loratadine, fexofenadine and ketotifen are second-generation piperidines.",
   "Doxepin and olopatadine are the tricyclic dibenzoxepins.",
   "Doxylamine is the pyridine.",
   "Marked sedation: dimenhydrinate, diphenhydramine, hydroxyzine, promethazine.",
   "Moderate sedation: carbinoxamine and cyproheptadine.",
   "Slight sedation: cyclizine and meclizine.",
   "First generation is highly lipophilic, so more sedation.",
   "Histamine raises wakefulness and lowers appetite.",
   "Antihistamine lowers wakefulness and raises appetite.",
   "First generation peaks in 1 to 2 hours with a 4 to 6 hour effect.",
   "First generation is metabolized in the liver and excreted in the urine.",
   "Second generation peaks in 1 to 3 hours with a 4 to 24 hour effect.",
   "Cetirizine and acrivastine are under 40% metabolized.",
   "Fexofenadine, levocetirizine and epinastine are under 10% metabolized.",
   "Fexofenadine is excreted in the feces.",
   "Epinastine is excreted in both urine and feces.",
   "Fexofenadine is the choice in mild liver impairment.",
   "Diphenhydramine is Benadryl, lasting 4 to 6 hours.",
   "Clemastine is Tavist, lasting 12 hours.",
   "Meclizine is Antivert, lasting 12 to 24 hours.",
   "Hydroxyzine is Atarax, marked in all three activity columns.",
   "Promethazine is Phenergan, marked in all three activity columns.",
   "Loratadine is Claritin, lasting 24 hours.",
   "Fexofenadine is Allegra, lasting 12 hours.",
   "Cetirizine is Zyrtec, lasting 12 to 24 hours.",
   "Choosing between loratadine and azelastine turns on suitability, not efficacy.",
   "Blocking H1 reduces erythema by inhibiting nitric oxide vasodilation.",
   "Blocking H1 reduces oedema and weal.",
   "Blocking H1 inhibits bronchial contraction but does not dilate the bronchus.",
   "Blocking H1 reduces pain and itch at the nerve endings.",
   "At conventional dose it may cause central excitation and seizure.",
   "First generation is rarely given to paediatric patients for that reason.",
   "At therapeutic dose it causes central depression and somnolence.",
   "Sleepiness progressing to convulsion suggests diphenhydramine at high dose.",
   "H1 antagonists do not block the bronchoconstriction of asthma.",
   "Hypotension is less well antagonized than oedema and itch.",
   "Ethanolamines such as diphenhydramine are the most sedating.",
   "Clozapine is an antipsychotic that also blocks H1 receptors.",
   "Only the first generation binds receptors beyond histamine.",
   "Muscarinic blockade gives dry mouth, urinary retention and sinus tachycardia.",
   "Alpha-1 blockade gives orthostatic hypotension, dizziness and reflex tachycardia.",
   "Serotonin blockade by cyproheptadine raises appetite.",
   "H1 antagonists cross the placenta and are avoided in pregnancy.",
   "Minimal amounts appear in breast milk, so avoid during lactation.",
   "Azelastine, hydroxyzine and fexofenadine carry teratogenic risk.",
   "BC3D2P is carbinoxamine, dimenhydrinate, diphenhydramine, promethazine, brompheniramine, chlorpheniramine, cyproheptadine.",
   "Promethazine has the highest anticholinergic activity for motion sickness.",
   "Promethazine is used in managing vomiting.",
   "Brompheniramine and chlorpheniramine pair with a nasal decongestant for their drying effect.",
   "ABCDU is agitation, blurred vision, constipation or confusion, dry mouth, urine retention.",
   "Brompheniramine is found in Neozep and Bioflu.",
   "A patient with benign prostatic hyperplasia should not get a first-generation agent.",
   "Antihistamines have no role in the viral common cold.",
   "Phenylephrine, an alpha-1 agonist, is the drug for nasal congestion.",
   "The anticholinergic property is what treats vertigo and motion sickness.",
   "Motion sickness drugs are diphenhydramine, dimenhydrinate, cyclizine, meclizine and promethazine.",
   "Promethazine is strongest, then meclizine, then diphenhydramine.",
   "Cetirizine cannot be used for motion sickness, having no anticholinergic property.",
   "Mast cell stabilizing antihistamines cut cytokine secretion and adhesion molecules.",
   "They inhibit eosinophil infiltration.",
   "DOC KAF is desloratadine, olopatadine, cetirizine, ketotifen, alcaftadine, fexofenadine.",
   "The second generation is the most efficacious in allergic conditions.",
   "Cetirizine and levocetirizine are metabolites of hydroxyzine.",
   "Cetirizine and levocetirizine are given at night, while loratadine is given in the daytime.",
   "5-HT2A activation directly stimulates bronchiolar smooth muscle.",
   "Cyproheptadine treats carcinoid smooth muscle manifestations.",
   "Cyproheptadine treats cold-induced urticaria.",
   "Cyproheptadine reduces spasm after spinal cord injury through 5-HT2c.",
   "Cyproheptadine stimulates appetite in cancer patients.",
   "Diphenhydramine suppresses the extrapyramidal symptoms of antipsychotics.",
   "The extrapyramidal syndromes are pseudoparkinsonism, acute dystonia, akathisia and tardive dyskinesia.",
   "Diphenhydramine and promethazine act as local anaesthetics by blocking sodium channels.",
   "Their anaesthetic dose is higher than their allergy dose.",
   "Promethazine is the only antihistamine that blocks the alpha adrenoceptor.",
   "Dizziness on standing the day after an antihistamine suggests promethazine.",
   "Ethanolamine adverse effects: sedation, anticholinergic effects, blurred vision, constipation, dryness, urinary retention.",
   "Promethazine adds postural hypotension to that list.",
   "First-generation uses: insomnia, pruritus, urticaria, allergic response, motion sickness, antiemetic.",
   "Second-generation uses: allergic conjunctivitis, allergic rhinitis, atopic dermatitis, urticaria.",
   "Hydroxyzine and promethazine are the antiemetic antihistamines.",
   "Histamine hangover is an adverse effect of the first generation.",
   "Intranasal steroids remain first line in allergic rhinitis.",
   "First-generation poisoning begins with central excitatory effects.",
   "It gives hallucination, excitement, ataxia, athetosis, convulsions and fixed dilated pupils.",
   "It gives a flushed face with sinus tachycardia, urinary retention, dry mouth and fever.",
   "It ends in deepening coma with cardiorespiratory collapse.",
   "Death usually occurs within 2 to 18 hours.",
   "There is no antidote: treatment is symptomatic and supportive.",
   "Cimetidine and famotidine are the H2 antagonists named.",
   "H3 receptors originate in the tuberomammillary nucleus of the hypothalamus.",
   "Blocking H3 reduces signs of Parkinson disease and epilepsy and raises wakefulness.",
   "Tiprolisant promotes wakefulness and improves cognitive function.",
   "Tiprolisant reduces food intake.",
   "Thioperamide, clobenpropit, ciproxifan and proxyfan are the other H3 antagonists.",
   "H3 antagonists are used in sleep disorders, ADHD, cognitive impairment, Alzheimer disease, neuropathic pain and obesity.",
   "An H3 antagonist does not cause bronchoconstriction, since H3 is in the CNS.",
   "H4 mediates histamine-induced chemotaxis and cell shape change.",
   "H4 drives cytokine secretion and upregulates adhesion molecules.",
   "H4 antagonists are aimed at chronic inflammatory conditions and asthma.",
   "A heavy machine operator with allergies gets fexofenadine.",
   "A patient with liver impairment gets fexofenadine.",
   "A breastfeeding mother gets loratadine.",
   "Angioneurotic oedema with laryngeal swelling gets epinephrine.",
   "A man with benign prostatic hyperplasia avoids diphenhydramine.",
   "Generalized anxiety with pruritus gets hydroxyzine.",
   "Itchy allergic eyes get topical olopatadine.",
   "Dry mouth and urinary retention come from muscarinic blockade.",
   "Beer's Criteria flag the first generation for central anticholinergic cognitive risk.",
   "Vertigo from a vestibular disorder gets meclizine."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What are the two roles of histamine named at the start of the module?", lvl:1, opts:["Allergic reactions and neurotransmission in the CNS", "Coagulation of blood and the regulation of pH", "Digestion of protein and the absorption of iron alone", "Thermoregulation and the control of body water"], a:0, r:"Allergic reactions; neurotransmitters in the CNS (Sec. II)."},
  {q:"Where are the largest concentrations of histamine in the body?", lvl:1, opts:["Liver, kidney and the spleen", "Bone marrow, thymus and lymph nodes", "Skin, lungs and GI mucosa", "Brain, spinal cord and the retina"], a:2, r:"Largest concentration in the body: skin; lungs; GI mucosa (Sec. II)."},
  {q:"From which amino acid is histamine made?", lvl:1, opts:["Tyrosine, by hydroxylation", "Tryptophan, by decarboxylation", "Histidine, by decarboxylation", "Arginine, by deamination"], a:2, r:"Histidine, then decarboxylation, then histamine (Sec. III)."},
  {q:"Which enzyme carries out the methylation route of histamine metabolism?", lvl:1, opts:["N-methyltransferase", "Diamine oxidase", "Monoamine oxidase A", "Catechol-O-methyltransferase"], a:0, r:"Histamine, methylation, N-methyltransferase (Sec. III)."},
  {q:"Which product comes from deamination of histamine?", lvl:1, opts:["N-methylhistamine only", "Vanillylmandelic acid", "Imidazoleacetic acid", "Homovanillic acid"], a:2, r:"Histamine, deamination, imidazoleacetic acid (Sec. III)."},
  {q:"Where are the histamine conjugates excreted?", lvl:1, opts:["In the bile", "In the feces", "In the urine", "Through the lungs"], a:2, r:"The conjugates will then be excreted in the urine (Sec. III)."},
  {q:"In which four cell types is histamine stored?", lvl:1, opts:["Neutrophils, eosinophils, platelets and monocytes", "Hepatocytes, myocytes, adipocytes and osteocytes", "Basophils, mast cells, ECL cells and histaminergic neurons", "Parietal cells, chief cells, G cells and goblet cells alone"], a:2, r:"From synthesis, histamine will be stored in basophils; mast cells; enterochromaffin-like (ECL) cells; histaminergic neuron (Sec. IV)."},
  {q:"What is the principal site of histamine storage in the tissues?", lvl:1, opts:["Mast cells", "Basophils", "ECL cells", "Histaminergic neurons"], a:0, r:"Mast cells: principal site of storage in the tissues (Sec. V)."},
  {q:"Which circulating cell carries the blood's store of histamine?", lvl:1, opts:["Basophils", "Mast cells", "Platelets", "Neutrophils"], a:0, r:"Basophils: principal site of storage in the blood (Sec. V)."},
  {q:"Why is the slow-acting pool called slow?", lvl:1, opts:["It releases histamine slowly over several hours after a trigger alone", "It will take time before a new histamine-stored pool is regenerated", "It responds only to slowly administered intravenous drugs", "It is found only in slowly dividing tissues of the body"], a:1, r:"It will take time before a new histamine-stored pool will be regenerated (Sec. V)."},
  {q:"Where does the rapid-acting pool sit?", lvl:1, opts:["Mast cells in the tissues and basophils in the blood", "Platelets in the circulation and megakaryocytes in marrow alone", "Hepatocytes in the liver and alveolar cells in the lung", "ECL cells in the GI tract and histaminergic neurons in the CNS"], a:3, r:"Histamine are located in ECL cells (in GI tract) and histaminergic neuron (in CNS) (Sec. VI)."},
  {q:"Which activation signals act on the ECL cell? {OT}", lvl:1, opts:["Somatostatin and gastrin", "Histamine and serotonin", "Epinephrine and cortisol alone", "Insulin and glucagon"], a:0, r:"Activation signals: somatostatin, gastrin, N-methyl-D-aspartate, opioid, dopamine D2, and serotonin receptors (Sec. VI)."},
  {q:"What initiates degranulation in antigen-mediated release?", lvl:1, opts:["Direct damage to the cell membrane", "A fall in the extracellular calcium level", "Specific antigen-antibody interactions", "A rise in the intracellular cAMP level"], a:2, r:"Specific antigen-antibody interactions initiate the degranulation of tissue mast cells and blood basophils as part of the immediate hypersensitivity reactions (Sec. VII)."},
  {q:"What is the most common antigen in histamine release?", lvl:1, opts:["Complement binding to the C3b site", "A drug binding to plasma albumin first", "Allergen binding to the Fc receptor", "A venom binding to the cell nucleus"], a:2, r:"Most common antigen is allergen binding to Fc receptor (Sec. VII)."},
  {q:"Which H1-mediated effect causes sneezing?", lvl:1, opts:["Increase in glandular secretion", "Vasodilation of the mucosal vessels", "Increased vascular permeability", "Axonal stimulation or reactivation"], a:3, r:"Axonal stimulation/reactivation (sneezing) (Sec. VII)."},
  {q:"Which H1-mediated effect causes rhinorrhea?", lvl:1, opts:["Axonal stimulation or reactivation", "Contraction of bronchial smooth muscle", "Separation of the endothelial cells", "Increase in glandular secretion"], a:3, r:"Increase in glandular secretion (rhinorrhea or runny nose) (Sec. VII)."},
  {q:"What defines non-antigen-mediated histamine release?", lvl:1, opts:["It requires two prior exposures to the same allergen in every patient", "It occurs only in patients who have asthma already", "It involves IgG rather than IgE antibodies", "It does not require prior sensitization of the immune system"], a:3, r:"Released from mast cells that does not require prior sensitization of the immune system (Sec. VIII)."},
  {q:"Which drugs are named as damaging cell membranes to release histamine?", lvl:1, opts:["Aspirin and ibuprofen", "Morphine and codeine", "Penicillin and cephalexin", "Metformin and insulin"], a:1, r:"Drugs (morphine/codeine), high MWT proteins, venoms damage cell membranes (Sec. VIII)."},
  {q:"How many IgE molecules combine with a mast cell during sensitization?", lvl:1, opts:["One", "Four", "Two", "Ten"], a:2, r:"Two IgE molecules combine with a mast cell (sensitization) (Sec. X)."},
  {q:"What happens at the first encounter with an allergen?", lvl:1, opts:["Histamine is released at once", "The patient develops anaphylaxis alone", "The mast cell will be sensitized", "The IgE antibodies are destroyed"], a:2, r:"First encounter: mast cell will be sensitized (Sec. X)."},
  {q:"What happens at the second encounter with an allergen?", lvl:1, opts:["Only IgE antibodies are produced without any release", "The mast cell becomes permanently resistant to the allergen in every patient", "The histamine is metabolized before it can be released", "The allergen binds via the Fc receptor, triggering histamine release"], a:3, r:"Second encounter: allergen binds via Fc receptor, triggering histamine release (Sec. X)."},
  {q:"What do mast cell stabilizer drugs do?", lvl:1, opts:["Destroy the histamine once it has been released alone", "Block the H1 receptor on the target tissue", "Speed the hepatic metabolism of histamine", "Prevent the mast cell from releasing its histamine"], a:3, r:"Mast cell stabilizer drugs prevent degradation of histamine; example: epinephrine and cromolyn (Sec. XI)."},
  {q:"How do H1 receptor antagonists reduce allergic symptoms?", lvl:1, opts:["They destroy the circulating histamine directly", "They prevent the synthesis of histamine entirely alone", "They increase the renal excretion of histamine", "They prevent the binding of histamine to the receptor"], a:3, r:"It will prevent the binding of histamine to the receptor. Mostly, the effect of antihistamine will be by binding to the histamine receptor (Sec. XI)."},
  {q:"To what do atopic individuals develop IgE?", lvl:1, opts:["Their own tissue antigens", "Bacterial cell wall components", "Commonly inhaled antigens", "Dietary protein only"], a:2, r:"Atopic individuals develop IgE to commonly inhaled antigens, conferring predilection to rhinitis, asthma, atopic dermatitis (Sec. XII)."},
  {q:"What is the sequence of the allergic march? {OT}", lvl:1, opts:["Lung asthma, then allergic rhinitis, then atopic dermatitis alone", "Allergic rhinitis, then lung asthma, then atopic dermatitis", "Atopic dermatitis, then allergic rhinitis, then lung asthma", "Urticaria, then anaphylaxis, then chronic bronchitis"], a:2, r:"Sequence of events is called allergic march (atopic dermatitis, allergic rhinitis, lung asthma) (Sec. XII)."},
  {q:"At what age does atopic dermatitis appear in the allergic march?", lvl:1, opts:["`6` months to `2` years", "`2` to `5` years", "After `10` years of age", "`0` to `6` months"], a:3, r:"`0` to `6` months old: common manifestation would be atopic dermatitis (skin asthma) (Sec. XII)."},
  {q:"What are the two characteristics of atopic dermatitis given? {OT}", lvl:1, opts:["It is acute and painless", "It is unilateral and scaling", "It is transient and vesicular", "It is recurrent and pruritic"], a:3, r:"One characteristic of patients with atopic dermatitis is it is recurrent and pruritic (Sec. XII)."},
  {q:"When do the symptoms of allergic rhinitis typically manifest?", lvl:1, opts:["In the late evening before sleep", "Only during physical exertion", "In the morning upon waking up", "Only after eating a large meal"], a:2, r:"Common symptoms of rhinitis will manifest in the morning upon waking up (Sec. XII)."},
  {q:"Which enzyme is released on activation of a sensitized mast cell?", lvl:1, opts:["Adenylyl cyclase", "Carbonic anhydrase", "Phospholipase A2", "Acetylcholinesterase"], a:2, r:"Activation of sensitized mast cell releases phospholipase A2 and other autocoids (Sec. XIII)."},
  {q:"Which autocoids cause bronchoconstriction after mast cell activation?", lvl:1, opts:["Bradykinin and the natriuretic peptide family", "Nitric oxide and the vasoactive intestinal peptide alone", "Platelet activating factor and leukotriene C4 and D4", "Prostacyclin and the thromboxane A2 compound"], a:2, r:"Release phospholipase A2 and other autocoids such as platelet activating factor and leukotriene C4 and D4, giving bronchoconstriction (Sec. XIII)."},
  {q:"What does montelukast inhibit? {OT}", lvl:1, opts:["Histamine itself", "Phospholipase A2", "Platelet activating factor", "Leukotriene"], a:3, r:"**MONTELUKAST inhibits leukotriene (leukotriene would cause bronchoconstriction)** (Sec. XIII)."},
  {q:"Which receptors, when acted on, increase the release of mediators?", lvl:1, opts:["Beta-2 adrenergic receptors only", "Dopamine D2 receptors only", "Nicotinic receptors at the ganglia in every patient", "Muscarinic or alpha adrenergic receptors"], a:3, r:"Agents that act at muscarinic or alpha adrenergic receptors increase the release of mediators (Sec. XIV)."},
  {q:"Which receptor does epinephrine activate to inhibit mast cell secretion?", lvl:1, opts:["Alpha-1, raising calcium", "H1, raising IP3 and DAG", "Beta-2, raising cAMP", "Muscarinic M3 receptors"], a:2, r:"Epinephrine will bind or activate the beta-2 receptors, increase cAMP, inhibit secretory activities of the mast cell (Sec. XIV)."},
  {q:"Why is epinephrine the drug of choice for anaphylaxis? {OT}", lvl:1, opts:["Because there is both bronchoconstriction and hypotension", "Because it blocks the H1 receptor most completely", "Because it prevents the formation of new IgE antibodies alone", "Because it is the only drug that stabilises mast cells"], a:0, r:"DOC for anaphylaxis because there is bronchoconstriction and hypotension (Sec. XIV)."},
  {q:"What are the two effects of epinephrine listed in the trans? {OT}", lvl:1, opts:["Beta-1 tachycardia and beta-2 vasoconstriction in every patient", "Alpha-2 sedation and beta-1 bronchodilation", "H1 blockade and H2 blockade at the same time", "Beta-2 bronchodilation and alpha-1 rise in blood pressure"], a:3, r:"Effect of epinephrine: binds to your beta-2 (bronchodilation) and alpha-1 (increased blood pressure) (Sec. XIV)."},
  {q:"Which antibiotic induces histamine release by degranulation, not sensitization?", lvl:1, opts:["Penicillin G given intravenously", "Ceftriaxone given intravenously", "Azithromycin given by mouth", "Vancomycin"], a:3, r:"Vancomycin induces the release of histamine from mast cells by degranulation (not by sensitization) (Sec. XV)."},
  {q:"What are the features of Red Man Syndrome? {OT}", lvl:1, opts:["Hypotension and flushing of the face and upper body", "Hypertension and pallor of the whole body", "Bradycardia with a widespread urticarial rash in every patient", "Fever with a desquamating rash of the palms"], a:0, r:"The patient will present with hypotension and flushing of the face and upper body. This flushing is histamine-mediated (Sec. XV)."},
  {q:"How is the risk of Red Man Syndrome limited? {OT}", lvl:1, opts:["Reduce the rate of infusion", "Reduce the total daily dose only", "Give an H2 blocker beforehand", "Give the drug by mouth instead"], a:0, r:"To limit the risk of developing Red Man Syndrome, reduce the rate of infusion (Sec. XV)."},
  {q:"Where is the H1 receptor located?", lvl:1, opts:["Gastric mucosa and cardiac muscle alone", "Presynaptically in the CNS only", "Smooth muscle, endothelium and brain", "In the hematopoietic stem cells only"], a:2, r:"H1: located in the smooth muscle, endothelium, brain (Sec. XVI)."},
  {q:"Where is the H2 receptor mostly located?", lvl:1, opts:["In the GI tract for acid secretion, and the gastric mucosa", "In the smooth muscle and the vascular endothelium in every patient", "Presynaptically in the basal ganglia and cortex", "On the eosinophils and the neutrophils"], a:0, r:"H2: mostly in the GI (acid secretion), gastric mucosa (Sec. XVI)."},
  {q:"Where is the H3 receptor located?", lvl:1, opts:["On the gastric parietal cells of the stomach at any dose in every patient", "In the bronchial smooth muscle of the lung", "Presynaptically in the CNS, basal ganglia, hippocampus and cortex", "On the hematopoietic stem cells of marrow"], a:2, r:"H3: presynaptically in the CNS and mostly the basal ganglia, hippocampus, cortex (Sec. XVI)."},
  {q:"Which receptor is described as an autoreceptor similar to clonidine?", lvl:1, opts:["H1 alone", "H3", "H2", "H4"], a:1, r:"H3: autoreceptor similar to clonidine (Sec. XVI)."},
  {q:"Where is the H4 receptor located?", lvl:1, opts:["In the bronchial smooth muscle alone", "On the gastric parietal cells", "In the vascular endothelium", "In the hematopoietic stem cells"], a:3, r:"**H4: in the hematopoietic stem cells** (Sec. XVI)."},
  {q:"Which G protein does H1 use? {MK}", lvl:1, opts:["Gq", "Gs alone", "Gi", "Go"], a:0, r:"H1 activates Gq: IP3 plus DAG, calcium release, bronchoconstriction (Sec. XVII)."},
  {q:"Which G protein does H2 use? {MK}", lvl:1, opts:["Gq alone", "Gs", "Gi", "Go"], a:1, r:"H2 activates Gs: increase adenylyl cyclase, increase acid secretion (Sec. XVII)."},
  {q:"Which G protein do H3 and H4 use? {MK}", lvl:1, opts:["Gi", "Gq alone", "Gs", "Go"], a:0, r:"H3 and H4 activate Gi: inhibits adenylyl cyclase, calcium mobilization (Sec. XVII)."},
  {q:"Besides bronchoconstriction, what does the H1 Gq pathway stimulate?", lvl:1, opts:["Endothelial nitric oxide, causing vasodilation", "Adenylyl cyclase, causing acid secretion in every patient", "Phospholipase A2, causing leukotrienes", "The sodium potassium pump of the myocyte"], a:0, r:"It also stimulates endothelial nitric oxide causing vasodilation (Sec. XVII)."},
  {q:"What does H1 stimulation of vascular smooth muscle manifest as?", lvl:1, opts:["Oedema and the weal response", "Erythema and histamine shock", "Bronchoconstriction and wheeze", "Itch and pain in the periphery"], a:1, r:"Vascular smooth muscle: erythema; histamine shock, a profound and progressive fall in blood pressure (Sec. XVIII)."},
  {q:"What does H1 stimulation of vascular endothelium manifest as?", lvl:1, opts:["Oedema and the weal response", "Erythema and histamine shock", "Bronchoconstriction and wheeze", "Decreased appetite and wakefulness"], a:0, r:"Vascular endothelium: contraction and separation of endothelial cells, increased capillary permeability, giving edema and the wheal response (Sec. XVIII)."},
  {q:"What is histamine shock?", lvl:1, opts:["A sudden rise in the systemic blood pressure alone", "A complete arrest of the sinoatrial node", "A profound and progressive fall in blood pressure", "An acute obstruction of the upper airway"], a:2, r:"Histamine shock: profound and progressive fall in blood pressure (Sec. XVIII)."},
  {q:"What does H1 do to AV nodal conduction?", lvl:1, opts:["Increases it", "Leaves it unchanged", "Blocks it completely", "Decreases it"], a:3, r:"**Decreased AV nodal conduction** (Sec. XIX)."},
  {q:"What does H1 activation do to appetite and wakefulness?", lvl:1, opts:["Increases appetite and decreases wakefulness alone", "Decreases appetite and increases wakefulness", "Increases both appetite and wakefulness", "Decreases both appetite and wakefulness"], a:1, r:"**Decreased appetite; increased wakefulness** (Sec. XIX)."},
  {q:"What do H1 receptors on exocrine glands produce?", lvl:1, opts:["Increased production of nasal and bronchial mucus", "Decreased production of all glandular secretion alone", "Increased production of gastric acid only", "Decreased sweating and salivary secretion"], a:0, r:"Exocrine excretion: increased production of nasal and bronchial mucus, resulting in respiratory symptoms (Sec. XIX)."},
  {q:"What do H1 receptors on intestinal smooth muscle produce?", lvl:1, opts:["Relaxation, giving constipation and bloating in every patient", "Increased acid secretion in the duodenum", "Contraction, giving intestinal cramps and diarrhoea", "Decreased peristalsis with ileus formation"], a:2, r:"Intestinal smooth muscle: contraction results in intestinal cramps and diarrhea (Sec. XIX)."},
  {q:"What are the two effects of H2 activation?", lvl:1, opts:["Bronchoconstriction, and increased capillary permeability at any dose, in every patient of this kind", "Increased gastric acid secretion, and increased SA nodal rate with positive inotropism", "Decreased appetite, and increased wakefulness", "Chemotaxis, and upregulation of adhesion molecules"], a:1, r:"Increased gastric acid secretion, increasing GI ulcers; increased SA nodal rate, positive inotropism, and automaticity (Sec. XX)."},
  {q:"What are the three parts of the triple vascular response of T Lewis? {MK}", lvl:1, opts:["Redness, oedema and pain", "Redness, flare and weal", "Itch, flare and bronchospasm", "Pallor, flare and hypotension"], a:1, r:"The triple vascular response of T Lewis: redness; flare; weal (Sec. XXI)."},
  {q:"On what does the flare depend?", lvl:1, opts:["A soluble chemical mediator", "The capillary permeability", "The nerve supply", "The mast cell granule content"], a:2, r:"Flare (depends on nerve supply): histamine-induced stimulation of axon reflexes that cause vasodilation indirectly (Sec. XXI)."},
  {q:"On what does the weal depend?", lvl:1, opts:["Stimulation of the axon reflexes by histamine in every patient", "Histamine's capacity to increase capillary permeability", "Direct contraction of the arteriolar muscle", "The degree of bronchial smooth muscle tone"], a:1, r:"Weal (depends on soluble, chemical mediator): histamine capacity to increase capillary permeability (edema) (Sec. XXI)."},
  {q:"What is given as an example of the redness component?", lvl:1, opts:["Atopic dermatitis", "Allergic rhinitis", "Urticaria", "Bronchial asthma"], a:2, r:"Redness (depends on soluble, chemical mediator): due to vasodilation. Ex: urticaria (Sec. XXI)."},
  {q:"Can an antihistamine replace a beta-2 agonist in asthma?", lvl:1, opts:["Yes, it is equally potent as a bronchodilator", "Yes, provided a second-generation agent is used at any dose in every patient", "No, it can be an adjunct but cannot replace the short-acting beta-2 agonist", "Yes, but only when given intravenously"], a:2, r:"It is not a potent bronchodilator, it would only reduce the bronchoconstriction. So your antihistamine can be used as an adjunct treatment but cannot replace your SABA (Sec. XXII)."},
  {q:"Which is the best drug to dilate bronchial smooth muscle?", lvl:1, opts:["A bronchodilator beta-2 agonist", "A first-generation antihistamine", "A mast cell stabilizer such as cromolyn", "A leukotriene receptor antagonist"], a:0, r:"Answer: bronchodilator beta-2 agonist (Sec. XXII)."},
  {q:"What defines a physiologic antagonist?", lvl:1, opts:["It binds the same receptor but produces no effect at all in every patient", "It binds the agonist molecule itself in the plasma", "It prevents the release of the mediator from the cell", "It has a different effect and does not bind to the same receptor"], a:3, r:"Physiologic antagonist: have different effect but they do not bind to the same receptor (Sec. XXIV)."},
  {q:"Which drug is the example of a physiologic antagonist of histamine?", lvl:1, opts:["Cromolyn sodium", "Diphenhydramine", "Cimetidine", "Epinephrine"], a:3, r:"An example would be epinephrine. Epinephrine would act as an antagonist by binding to the beta-2 receptors to induce bronchodilation (Sec. XXIV)."},
  {q:"Which two drugs are named as release inhibitors? {OT}", lvl:1, opts:["Cromolyn and nedocromil", "Cimetidine and famotidine", "Loratadine and cetirizine", "Thioperamide and proxyfan"], a:0, r:"An example would be cromolyn and nedocromil; mast cell stabilizers (Sec. XXV)."},
  {q:"Which other agents are listed as mast cell stabilizers? {OT}", lvl:1, opts:["Epinephrine, isoproterenol and the second-generation H1 antagonists", "Diphenhydramine, promethazine and the first-generation agents in every patient", "Cimetidine, famotidine and the other H2 antagonists", "Montelukast, zafirlukast and the other leukotriene drugs"], a:0, r:"Other examples of mast cell stabilizers: epinephrine, isoproterenol, 2nd gen H1 antagonist (Sec. XXV)."},
  {q:"What kind of ligand is a histamine receptor antagonist?", lvl:1, opts:["A full agonist at low dose", "An inverse agonist", "A partial agonist always", "A chemical antagonist only"], a:1, r:"Histamine receptor antagonist: inverse agonist. The effect seen is proportional to receptor occupancy (Sec. XXVII)."},
  {q:"What does an inverse agonist do to the receptor?", lvl:1, opts:["Binds it and stimulates it fully as an agonist does in every patient", "Binds it without changing the basal activity at all", "Binds it but reduces the activity, favouring the inactive state", "Destroys the receptor protein within the membrane"], a:2, r:"Inverse agonists would bind to the receptor but reduce the activity; it favors the inactive state of the receptor (Sec. XXVII)."},
  {q:"Which first-generation drugs belong to the ethanolamine subclass?", lvl:1, opts:["Carbinoxamine, clemastine, diphenhydramine and dimenhydrinate", "Chlorpheniramine, brompheniramine and acrivastine", "Cyclizine, hydroxyzine and meclizine hydrochloride in every patient", "Promethazine, cyproheptadine and doxylamine"], a:0, r:"Figure No. 9: ethanolamine, first generation, carbinoxamine, clemastine, diphenhydramine, dimenhydrinate (Sec. XXVIII)."},
  {q:"Which subclass does promethazine belong to?", lvl:1, opts:["Piperazine", "Phenothiazine", "Piperidine", "Ethanolamine alone"], a:1, r:"Figure No. 9: phenothiazine, promethazine (Sec. XXVIII)."},
  {q:"Which subclass does cyproheptadine belong to?", lvl:1, opts:["Phenothiazine", "Piperidine", "Alkylamine", "Pyridine"], a:1, r:"Figure No. 9: piperidines, first generation, cyproheptadine (Sec. XXVIII)."},
  {q:"Which drugs are the second-generation piperazines?", lvl:1, opts:["Loratadine and desloratadine alone", "Fexofenadine and ketotifen", "Olopatadine and alcaftadine", "Cetirizine and levocetirizine"], a:3, r:"Figure No. 9: piperazines, second generation, cetirizine, levocetirizine (Sec. XXVIII)."},
  {q:"Which drug is the second-generation tricyclic dibenzoxepin?", lvl:1, opts:["Doxepin", "Olopatadine", "Doxylamine", "Acrivastine alone"], a:1, r:"Figure No. 9: tricyclic dibenzoxepins, doxepin first generation, olopatadine second generation (Sec. XXVIII)."},
  {q:"Which four drugs sit in the MARKED sedation column?", lvl:1, opts:["Carbinoxamine, cyproheptadine, cyclizine and meclizine", "Dimenhydrinate, diphenhydramine, hydroxyzine and promethazine", "Loratadine, cetirizine, fexofenadine and ketotifen", "Chlorpheniramine, brompheniramine, doxepin and doxylamine alone"], a:1, r:"**MARKED sedation: dimenhydrinate, diphenhydramine, hydroxyzine, promethazine** (Sec. XXIX)."},
  {q:"Which two drugs sit in the SLIGHT sedation column?", lvl:1, opts:["Carbinoxamine and cyproheptadine", "Cyclizine and meclizine", "Hydroxyzine and promethazine", "Diphenhydramine and dimenhydrinate"], a:1, r:"SLIGHT sedation: cyclizine, meclizine (Sec. XXIX)."},
  {q:"Why do first-generation antihistamines cause more sedation?", lvl:1, opts:["They have a longer half-life", "They are excreted in the feces", "They are highly lipophilic", "They bind serotonin receptors"], a:2, r:"Highly lipophilic, more sedation (Sec. XXX)."},
  {q:"What does antihistamine do to wakefulness and appetite?", lvl:1, opts:["Increases wakefulness and decreases appetite alone", "Increases both wakefulness and appetite", "Decreases both wakefulness and appetite", "Decreases wakefulness and increases appetite"], a:3, r:"Histamine: increased wakefulness, decreased appetite. Antihistamine: decreased wakefulness, increased appetite (Sec. XXX)."},
  {q:"When do first-generation antihistamines reach peak blood levels?", lvl:1, opts:["Within `1` to `3` hours", "Within `4` to `6` hours", "Within `1` to `2` hours", "Within `12` to `24` hours"], a:2, r:"Within `1` to `2` hours peak blood levels (Sec. XXX)."},
  {q:"How long is the therapeutic effect of a first-generation agent?", lvl:1, opts:["`4` to `24` hours", "`1` to `2` hours", "`4` to `6` hours", "`12` to `24` hours"], a:2, r:"**`4` to `6` hours therapeutic effect** (Sec. XXX)."},
  {q:"How long is the therapeutic effect of a second-generation agent?", lvl:1, opts:["`4` to `24` hours", "`4` to `6` hours", "`1` to `3` hours", "`36` to `40` hours"], a:0, r:"**`4` to `24` hours therapeutic effect** (Sec. XXXI)."},
  {q:"Why are second-generation agents less sedating?", lvl:1, opts:["They are destroyed in the plasma before reaching the brain", "They act only on peripheral H2 rather than central H1", "They are less able to cross the blood brain barrier, being less lipophilic", "They are given at a far lower dose than the first generation in every patient"], a:2, r:"Less able to cross the blood brain barrier; less lipophilic, less sedation (but not non-sedating) (Sec. XXXI)."},
  {q:"Which second-generation drug is excreted in the feces? {MK}", lvl:1, opts:["Cetirizine", "Levocetirizine", "Acrivastine", "Fexofenadine"], a:3, r:"Fexofenadine, levocetirizine and epinastine are under `10%` metabolized; fexofenadine is excreted in the feces (Sec. XXXI)."},
  {q:"Which drug can be excreted in both urine and feces?", lvl:1, opts:["Epinastine", "Fexofenadine", "Cetirizine", "Acrivastine"], a:0, r:"Epinastine can be excreted in both urine and feces (Sec. XXXI)."},
  {q:"Which two second-generation drugs are under `40%` metabolized?", lvl:1, opts:["Fexofenadine and epinastine", "Cetirizine and acrivastine", "Loratadine and desloratadine", "Ketotifen and olopatadine"], a:1, r:"**Cetirizine and acrivastine: under `40%` metabolized** (Sec. XXXI)."},
  {q:"Which drug should be prescribed in mild liver impairment? {MK}", lvl:1, opts:["Hydroxyzine", "Diphenhydramine", "Promethazine", "Fexofenadine"], a:3, r:"Having an alcoholic patient with mild liver impairment, fexofenadine (drugs that are not metabolized mostly in the liver) should be prescribed (Sec. XXXI)."},
  {q:"What is the trade name of diphenhydramine in Table 38.2?", lvl:1, opts:["Dramamine", "Benadryl", "Phenergan", "Periactin"], a:1, r:"Table 38.2: diphenhydramine, Benadryl, `4` to `6` hours (Sec. XXXII)."},
  {q:"What is the duration of action of loratadine in Table 38.2?", lvl:1, opts:["`12` hours", "`24` hours", "`4` to `6` hours", "`12` to `24` hours"], a:1, r:"Table 38.2: loratadine, Claritin, `24` hours (Sec. XXXII)."},
  {q:"Which drug has marked sedative, anti-motion sickness and anticholinergic activity?", lvl:1, opts:["Chlorpheniramine", "Loratadine", "Promethazine", "Cetirizine"], a:2, r:"Table 38.2: promethazine, Phenergan, marked in all three activity columns (Sec. XXXII)."},
  {q:"What is the trade name of meclizine, and its duration?", lvl:1, opts:["Marezine, `4` to `6` hours alone", "Antivert, `12` to `24` hours", "Atarax, `4` to `6` hours", "Zyrtec, `12` to `24` hours"], a:1, r:"Table 38.2: meclizine, Antivert, `12` to `24` hours (Sec. XXXII)."},
  {q:"What two conditions are considered when choosing between loratadine and azelastine?", lvl:1, opts:["Cost and toxicity", "Potency and half-life", "Absorption and excretion alone", "Efficacy and suitability"], a:3, r:"When prescribing a drug, certain conditions should be considered: efficacy and suitability (Sec. XXXIII)."},
  {q:"How does blocking H1 affect bronchial smooth muscle?", lvl:1, opts:["It causes active bronchodilation of the airway", "It inhibits contraction but does not cause bronchodilation", "It has no effect on the bronchial smooth muscle", "It increases the contraction at therapeutic dose in every patient"], a:1, r:"Inhibits contraction of bronchial smooth muscle but it would not cause bronchodilation (Sec. XXXV)."},
  {q:"What may H1 blockers cause at conventional dose, especially in children?", lvl:1, opts:["Profound coma with no excitation", "Complete loss of the gag reflex", "Hypertensive crisis with headache alone", "Central excitation leading to seizure"], a:3, r:"May sometimes cause central excitation (conventional dose) leading to seizure, especially among pediatric patients (Sec. XXXV)."},
  {q:"What is the expected drug when a patient is sleepy and then convulses?", lvl:1, opts:["Loratadine at a standard dose", "Cromolyn given by inhalation", "Diphenhydramine at high dose", "Cimetidine at a standard dose"], a:2, r:"Patient becomes sleepy and experiences convulsions or seizure, what is the expected drug used? DIPHENHYDRAMINE at high dose (Sec. XXXV)."},
  {q:"Which antihistamines are labelled particularly cholinergic in Figure No. 12?", lvl:1, opts:["Cyproheptadine and loratadine alone", "Diphenhydramine and promethazine", "Cetirizine and levocetirizine", "Fexofenadine and ketotifen"], a:1, r:"Figure No. 12 labels diphenhydramine and promethazine as particularly cholinergic (Sec. XXXV)."},
  {q:"What does the Batch 2028 table say about exocrine glands? {OT}", lvl:1, opts:["H1 blockade raises glandular secretion in every patient", "Antimuscarinic properties may lessen secretion in cholinergically innervated glands", "Exocrine glands are unaffected by H1 antagonists", "Only second-generation agents affect the exocrine glands at any dose in every patient"], a:1, r:"Exocrine glands: antimuscarinic properties of many H1 antagonists may contribute to lessened secretion in cholinergically innervated glands and reduce ongoing secretion (Sec. XXXVI)."},
  {q:"What does the Batch 2028 table say about immediate hypersensitivity? {OT}", lvl:1, opts:["Every component of the reaction is equally well suppressed at any dose, in every patient of this kind", "Only the hypotension is suppressed by H1 antagonists", "H1 antagonists make the hypersensitivity reaction worse", "Oedema and itch are suppressed, hypotension less well, and asthma bronchoconstriction not at all"], a:3, r:"Edema formation and itch are effectively suppressed. Other effects, such as hypotension, are less well antagonized. H1 antagonists are ineffective in blocking bronchoconstriction due to asthma (Sec. XXXVI)."},
  {q:"What do first-generation agents do at therapeutic dose in the CNS?", lvl:1, opts:["Cause central depression with diminished alertness and somnolence", "Cause central excitation with seizure in every patient in every patient", "Have no measurable effect on the CNS at all", "Improve cognitive and psychomotor performance"], a:0, r:"At therapeutic dose: causes central depression; diminished alertness; slowed reaction time; somnolence (Sec. XXXVII)."},
  {q:"Which chemical subclass is most likely to cause sedation?", lvl:1, opts:["Alkylamines, such as chlorpheniramine alone", "Piperidines, such as loratadine", "Pyridines, such as doxylamine", "Ethanolamines, such as diphenhydramine"], a:3, r:"Ethanolamines (such as diphenhydramine) are more likely to cause sedation (Sec. XXXVII)."},
  {q:"Which antipsychotic is named as also blocking H1 receptors?", lvl:1, opts:["Haloperidol", "Clozapine", "Risperidone", "Aripiprazole"], a:1, r:"Example: clozapine, an antipsychotic that also blocks H1 receptors (Sec. XXXVII)."},
  {q:"Which generation binds to multiple receptors beyond histamine?", lvl:1, opts:["The first generation only", "The second generation only", "Both generations equally", "Neither generation at all"], a:0, r:"All first-generation antihistamines (not 2nd generation) bind to multiple receptors beyond just histamine receptors (Sec. XXXVIII)."},
  {q:"Which drug has serotonin effects, increasing appetite?", lvl:1, opts:["Promethazine", "Diphenhydramine", "Cyproheptadine", "Chlorpheniramine"], a:2, r:"Serotonin effects (e.g., cyproheptadine): increased appetite (Sec. XXXVIII)."},
  {q:"Which drug is named for alpha-adrenergic effects?", lvl:1, opts:["Diphenhydramine", "Cyproheptadine", "Dimenhydrinate", "Promethazine"], a:3, r:"Alpha-adrenergic effects (binds to alpha-1 receptors) (e.g., promethazine): increased orthostatic hypotension, dizziness, and reflex tachycardia (Sec. XXXVIII)."},
  {q:"Which three antihistamines carry teratogenic risk? {MK}", lvl:1, opts:["Loratadine, cetirizine and desloratadine alone", "Promethazine, meclizine and cyclizine", "Cimetidine, famotidine and ranitidine", "Azelastine, hydroxyzine and fexofenadine"], a:3, r:"**Teratogenic risks associated with azelastine; hydroxyzine; fexofenadine** (Sec. XXXIX)."},
  {q:"What does BC3D2P list?", lvl:1, opts:["The second-generation mast cell stabilizers alone", "The antihistamines with anticholinergic activity", "The H3 receptor antagonists in development", "The antiemetic antihistamines only"], a:1, r:"Antihistamine with anti-cholinergic activity: BC3D2P (Sec. XL)."},
  {q:"Which drug has the highest anticholinergic activity for motion sickness?", lvl:1, opts:["Diphenhydramine", "Carbinoxamine", "Cyproheptadine", "Promethazine"], a:3, r:"Promethazine has the highest anti-cholinergic activity for motion sickness; it is used in managing vomiting (Sec. XL)."},
  {q:"Which two drugs are prescribed with a nasal decongestant for their drying effect?", lvl:1, opts:["Brompheniramine and chlorpheniramine", "Loratadine and cetirizine", "Cyproheptadine and promethazine alone", "Fexofenadine and ketotifen"], a:0, r:"Brompheniramine and chlorpheniramine: can be prescribed with a nasal decongestant due to its drying effect (Sec. XL)."},
  {q:"What does ABCDU stand for? {MK}", lvl:1, opts:["Anxiety, bradycardia, cough, diarrhoea, urticaria", "Ataxia, bronchospasm, convulsion, drowsiness, uveitis at any dose in every patient", "Anaemia, bleeding, cramps, dizziness, ulceration", "Agitation, blurred vision, constipation or confusion, dry mouth, urine retention"], a:3, r:"Adverse effects aside from sedation are anticholinergic side effects: ABCDU, agitation, blurred vision, constipation/confusion, dry mouth, urine retention (Sec. XL)."},
  {q:"Which first-generation drug has the highest cholinergic activity, by the REMEMBER box?", lvl:1, opts:["Diphenhydramine, followed by promethazine", "Chlorpheniramine, followed by brompheniramine", "Promethazine, followed by diphenhydramine", "Cyproheptadine, followed by carbinoxamine"], a:2, r:"Among the first gen, higher cholinergic activity would be promethazine followed by diphenhydramine (Sec. XLI)."},
  {q:"Which antihistamine is found in Neozep and Bioflu?", lvl:1, opts:["Brompheniramine", "Loratadine", "Promethazine", "Cyproheptadine alone"], a:0, r:"Brompheniramine is seen in Neozep and Bioflu (Sec. XLI)."},
  {q:"What should be given for true nasal congestion?", lvl:1, opts:["Phenylephrine, an alpha-1 adrenergic agonist", "A first-generation antihistamine by mouth alone", "A leukotriene receptor antagonist", "An intranasal mast cell stabilizer"], a:0, r:"If the patient is suffering from nasal congestion, you can give phenylephrine (alpha-1 adrenergic receptor) (Sec. XLI)."},
  {q:"What role do antihistamines have in the viral common cold?", lvl:1, opts:["They shorten the course of the illness by two days in every patient", "No role; their drying effect can worsen crusted nasal mucus", "They are first line for every symptom of a cold", "They prevent secondary bacterial infection"], a:1, r:"That's why in common colds, these antihistamines have no role. Their anticholinergic drying effect can paradoxically cause mucosal dryness, thick secretions, and crusted nasal mucus upon waking (Sec. XLI)."},
  {q:"Which five drugs are listed for motion sickness?", lvl:1, opts:["Loratadine, cetirizine, fexofenadine, desloratadine and ketotifen alone", "Cimetidine, famotidine, ranitidine, nizatidine and tiotidine", "Diphenhydramine, dimenhydrinate, cyclizine, meclizine and promethazine", "Cromolyn, nedocromil, epinephrine, isoproterenol and salbutamol"], a:2, r:"Drugs used for motion sickness: diphenhydramine; dimenhydrinate; cyclizine; meclizine; promethazine (Sec. XLII)."},
  {q:"What is the motion sickness potency ranking in the trans?", lvl:1, opts:["Diphenhydramine, then meclizine, then promethazine alone", "Meclizine, then promethazine, then cyclizine", "Cyclizine, then dimenhydrinate, then meclizine", "Promethazine, then meclizine, then diphenhydramine"], a:3, r:"**Promethazine (strongest), then meclizine, then diphenhydramine** (Sec. XLII)."},
  {q:"Why can cetirizine not be used for motion sickness?", lvl:1, opts:["It is too sedating for a travelling patient", "It is only available as a topical preparation", "It is contraindicated in children under five", "It does not have an anticholinergic property"], a:3, r:"No, because it doesn't have an anticholinergic property. It needs to have an anticholinergic property for motion sickness (Sec. XLII)."},
  {q:"What does DOC KAF list? {MK}", lvl:1, opts:["The antihistamines with anticholinergic activity in every patient", "The drugs used for motion sickness and vertigo", "The mast cell stabilizing anti-inflammatory antihistamines", "The H3 receptor antagonists under development"], a:2, r:"Mast cell stabilizer anti-inflammatory: DOC KAF, desloratidine, olopatadine, cetirizine, ketotifen, alcaftadine, fexofenedine (Sec. XLIII)."},
  {q:"Which three actions define the mast cell stabilizing antihistamines?", lvl:1, opts:["Increased mediator release, raised cytokines and increased eosinophils", "Direct bronchodilation, vasoconstriction and reduced glandular secretion at any dose, in every patient of this kind", "Blockade of leukotriene, prostaglandin and thromboxane synthesis", "Reduced mediator release, decreased cytokine secretion and adhesion molecules, inhibited eosinophil infiltration"], a:3, r:"Reduced release of mast cell mediators during an allergic response; decreased cytokine secretion and adhesion molecule expression; inhibit eosinophil infiltration (Sec. XLIII)."},
  {q:"Why are cetirizine and levocetirizine more sedating than loratadine?", lvl:1, opts:["They are first-generation agents in a modern disguise", "They are given at a far higher dose than loratadine", "They are actively transported into the brain by P-glycoprotein alone", "They are metabolites of hydroxyzine, which has marked sedation"], a:3, r:"Cetirizine and levocetirizine are metabolites of hydroxyzine, which has marked sedation (Sec. XLIV)."},
  {q:"Which second-generation antihistamine can be given in the daytime?", lvl:1, opts:["Cetirizine", "Levocetirizine", "Hydroxyzine", "Loratadine"], a:3, r:"Loratadine can be given during the daytime. On the other hand, cetirizine and levocetirizine are given at night (Sec. XLIV)."},
  {q:"What does activation of the 5-HT2A receptor do?", lvl:1, opts:["Relaxes the bronchiolar smooth muscle directly", "Raises gastric acid secretion from the parietal cell in every patient", "Lowers the heart rate through the sinus node", "Gives a direct stimulant effect on bronchiolar smooth muscle"], a:3, r:"Activation of 5-HT2A receptor gives a direct stimulant effect on bronchiolar smooth muscle (Sec. XLV)."},
  {q:"Which antihistamine increases appetite by blocking serotonin?", lvl:1, opts:["Loratadine", "Fexofenadine", "Chlorpheniramine", "Cyproheptadine"], a:3, r:"Some H1 antihistamines, particularly cyproheptadine, are used to increase appetite by blocking serotonin receptor (Sec. XLV)."},
  {q:"For which tumour is cyproheptadine used?", lvl:1, opts:["Pheochromocytoma, for the hypertensive episodes in every patient", "Insulinoma, for the hypoglycaemic attacks", "Gastrinoma, for the excess acid secretion", "Carcinoid tumor, for its smooth muscle manifestations"], a:3, r:"Clinical uses: treatment of smooth muscle manifestations of carcinoid tumor (Sec. XLV)."},
  {q:"Which receptor mediates cyproheptadine's effect on spinal cord injury spasm?", lvl:1, opts:["5-HT2c", "5-HT2A", "H1 only", "H3 only"], a:0, r:"Reduce muscle spasms following spinal cord injury (5-HT2c) (Sec. XLV)."},
  {q:"Which antihistamine suppresses extrapyramidal symptoms? {OT}", lvl:1, opts:["Diphenhydramine", "Loratadine", "Cetirizine", "Fexofenadine alone"], a:0, r:"**Diphenhydramine suppresses EPS (extrapyramidal symptoms) with antipsychotics** (Sec. XLVI)."},
  {q:"Which extrapyramidal syndrome gives protrusion and rolling of the tongue?", lvl:1, opts:["Acute dystonia", "Akathisia", "Tardive dyskinesia", "Pseudoparkinsonism alone"], a:2, r:"Tardive dyskinesia: protrusion and rolling of the tongue; sucking and smacking movements of the lips; chewing motion; facial dyskinesia (Sec. XLVI)."},
  {q:"Which extrapyramidal syndrome gives restlessness and pacing?", lvl:1, opts:["Tardive dyskinesia", "Akathisia", "Acute dystonia", "Pseudoparkinsonism"], a:1, r:"Akathisia: restless; trouble standing still; paces the floor; feels in constant motion, rocking back and forth (Sec. XLVI)."},
  {q:"Which two antihistamines act as local anaesthetics?", lvl:1, opts:["Loratadine and cetirizine", "Cyproheptadine and meclizine", "Diphenhydramine and promethazine", "Chlorpheniramine and brompheniramine"], a:2, r:"Local anesthesia: first generation H1-receptor blocker, diphenhydramine and promethazine (Sec. XLVII)."},
  {q:"By what mechanism do they produce local anaesthesia?", lvl:1, opts:["By blocking calcium channels", "By opening potassium channels", "By blocking sodium channels", "By blocking the muscarinic receptor"], a:2, r:"Done by blocking sodium channels (Sec. XLVII)."},
  {q:"How does the anaesthetic dose compare with the allergy dose?", lvl:1, opts:["It is lower than the therapeutic dosage for allergy alone", "It is exactly the same as the allergy dosage", "It cannot be given by any route at all", "It is higher than the therapeutic dosage for allergy"], a:3, r:"Diphenhydramine and promethazine can act as local anesthesia, but the dosage is higher compared to the therapeutic dosage for allergy (Sec. XLVII)."},
  {q:"Which antihistamine blocks the alpha adrenoceptor? {OT}", lvl:1, opts:["Diphenhydramine and dimenhydrinate", "Cyproheptadine and chlorpheniramine alone", "Promethazine, and only promethazine", "Loratadine and desloratadine"], a:2, r:"The anti-cholinergic drug that can block the alpha-adrenoreceptor is only promethazine (Sec. XLVIII)."},
  {q:"What adverse effect follows from that alpha-1 blockade? {OT}", lvl:1, opts:["A hypertensive crisis", "Postural hypotension", "Profound bradycardia", "Urinary incontinence"], a:1, r:"Adverse effect: since it blocks the alpha-1 adrenoreceptor, it may cause postural hypotension (Sec. XLVIII)."},
  {q:"What does blocking the cholinergic receptor produce, per Figure No. 15?", lvl:1, opts:["Hypotension, dizziness and reflex tachycardia", "Increased appetite and nothing further", "Sedation and decreased psychomotor performance alone", "Dry mouth, urinary retention and sinus tachycardia"], a:3, r:"Figure No. 15, cholinergic: increased dry mouth; increased urinary retention; increased sinus tachycardia (Sec. XLIX)."},
  {q:"What are the ethanolamine adverse effects? {OT}", lvl:1, opts:["Postural hypotension, bradycardia, flushing and diarrhoea at any dose, in every patient of this kind", "Hyperkalemia, acidosis, gynecomastia and hirsutism", "Sedation, anticholinergic effects, blurred vision, constipation, dryness and urinary retention", "Phosphenes, blurred vision and bradycardia at rest"], a:2, r:"Ethanolamine: sedation, anticholinergic, blurred vision, constipation, dryness (dry mouth), and urinary retention (Sec. XLIX)."},
  {q:"Which three receptor families does promethazine block? {OT}", lvl:1, opts:["Histamine, serotonin and dopamine receptors", "Histamine, beta-adrenergic and nicotinic receptors alone", "Histamine, opioid and GABA receptors", "Histamine, alpha-adrenergic and muscarinic receptors"], a:3, r:"Since it blocks histamine receptors, alpha-adrenergic, and muscarinic receptors (Sec. XLIX)."},
  {q:"Which first-generation use is listed first in the therapeutic uses table?", lvl:1, opts:["Allergic rhinitis", "Atopic dermatitis", "Insomnia", "Allergic conjunctivitis"], a:2, r:"First generation: insomnia; pruritus; urticaria; signs and symptoms of allergic response; motion sickness; antiemetic (Sec. L)."},
  {q:"Which two drugs are listed for allergic conjunctivitis?", lvl:1, opts:["Olopatadine and ketotifen", "Loratadine and cetirizine", "Hydroxyzine and promethazine", "Diphenhydramine and meclizine"], a:0, r:"**Second generation: allergic conjunctivitis, olopatadine, ketotifen** (Sec. L)."},
  {q:"Which second-generation drug is listed for atopic dermatitis?", lvl:1, opts:["Cetirizine", "Olopatadine", "Ketotifen", "Fexofenadine"], a:0, r:"Second generation: atopic dermatitis, cetirizine (Sec. L)."},
  {q:"Which drugs are listed as antiemetic antihistamines?", lvl:1, opts:["Loratadine and cetirizine", "Hydroxyzine and promethazine", "Fexofenadine and ketotifen alone", "Cromolyn and nedocromil"], a:1, r:"**Antiemetic: hydroxyzine; promethazine**, and diphenhydramine is added in the following line (Sec. L)."},
  {q:"Through which two receptors does diphenhydramine act as an antiemetic?", lvl:1, opts:["H2 and M2 receptors in the gut", "5-HT3 and D2 receptors centrally", "Alpha-1 and beta-2 receptors peripherally", "H1 and M1 receptors in the CNS"], a:3, r:"Diphenhydramine has antiemetic properties through inhibition of H1 and M1 receptors in the CNS (Sec. L)."},
  {q:"What is the first line drug in allergic rhinitis? {OT}", lvl:1, opts:["An oral first-generation antihistamine", "An oral second-generation antihistamine", "Intranasal steroids", "A topical mast cell stabilizer"], a:2, r:"In allergic rhinitis, the first line drug would still be intranasal steroids (Sec. L)."},
  {q:"What is a histamine hangover? {OT}", lvl:1, opts:["A rebound rise in histamine after the drug is stopped at any dose and at any time, in every patient of this kind", "One of the adverse effects of H1 in first-generation antihistamines, the residual sedative effect", "The withdrawal syndrome from an H2 receptor blocker", "An allergic reaction to the antihistamine itself"], a:1, r:"Histamine hangover is one of the adverse effects of H1 in first generation antihistamines, and Question 7's rationale defines it as the residual sedative effect (Sec. L, LVI)."},
  {q:"What is the time to death in first-generation antihistamine poisoning?", lvl:1, opts:["Within `2` to `18` days", "Within `30` minutes", "Within `2` to `18` hours", "Within `48` to `72` hours"], a:2, r:"Death usually occurs within `2` to `18` hrs (Sec. LI)."},
  {q:"Is there an antidote for first-generation antihistamine poisoning?", lvl:1, opts:["Yes; a specific Fab fragment is available alone", "Yes; physostigmine reverses it completely", "No; treatment is symptomatic and supportive", "Yes; naloxone reverses it completely"], a:2, r:"First gen poisoning will be symptomatic as it does not have any antidotes. Treatment: symptomatic and supportive (Sec. LI)."},
  {q:"Which pupil finding appears in first-generation poisoning?", lvl:1, opts:["Pinpoint constricted pupils", "Unequal pupils with ptosis", "Normal reactive pupils", "Fixed dilated pupils"], a:3, r:"Hallucination, excitement, ataxia, incoordination, athetosis, convulsions, fixed dilated pupils, with flushed face (Sec. LI)."},
  {q:"Which two H2 antagonists are named?", lvl:1, opts:["Omeprazole and pantoprazole", "Cimetidine and famotidine", "Cromolyn and nedocromil", "Thioperamide and proxyfan"], a:1, r:"Inhibits gastric secretion in the treatment of GI disorders (e.g., cimetidine, famotidine) (Sec. LII)."},
  {q:"In which nucleus do the H3 projections originate?", lvl:1, opts:["The locus coeruleus of the pons", "The raphe nuclei of the midbrain in every patient", "The nucleus basalis of Meynert", "The tuberomammillary nucleus of the hypothalamus"], a:3, r:"H3 receptors originate in the tuberomammillary nucleus in the hypothalamus and project throughout the CNS (Sec. LIII)."},
  {q:"What are the three effects of H3 blockade listed?", lvl:1, opts:["Reduced Parkinson signs, reduced epilepsy signs, and increased wakefulness", "Increased appetite, sedation and bronchodilation", "Reduced acid secretion, reduced itch and reduced oedema", "Chemotaxis, cytokine release and adhesion molecule upregulation in every patient"], a:0, r:"They act as autoreceptor by inhibiting histamine release, and the effects are: reduce signs and symptoms of Parkinson's disease; reduce signs and symptoms of epilepsy; increase wakefulness (Sec. LIII)."},
  {q:"Why does an H3 antagonist not cause bronchoconstriction?", lvl:1, opts:["H3 receptors are in the CNS and not in bronchial smooth muscle", "H3 antagonists also block the H1 receptor peripherally", "The released histamine is destroyed before leaving the brain alone", "H3 antagonists are always given with a bronchodilator"], a:0, r:"No, since H3 receptors are located in the CNS. They do not have any receptors in the bronchial smooth muscles, hence their effects are focused mostly in the wakefulness (Sec. LIII)."},
  {q:"What does tiprolisant promote?", lvl:1, opts:["Sedation and sleep", "Wakefulness", "Gastric acid secretion", "Bronchial dilation"], a:1, r:"H3 receptor antagonist tiprolisant: promote wakefulness (Sec. LIV)."},
  {q:"In which three conditions are H3 antagonists used, per the tiprolisant section?", lvl:1, opts:["Alzheimer's disease, ADHD and sleep disorders", "Asthma, urticaria and allergic rhinitis in every patient", "Peptic ulcer, reflux and gastritis", "Parkinsonism, dystonia and akathisia"], a:0, r:"This is why H3 antagonists are also used in Alzheimer's disease, ADHD, and sleep disorders (Sec. LIV)."},
  {q:"Which other H3 antagonists are named?", lvl:1, opts:["Cimetidine, famotidine, ranitidine and nizatidine alone", "Cromolyn, nedocromil, ketotifen and olopatadine", "Montelukast, zafirlukast, zileuton and pranlukast", "Thioperamide, clobenpropit, ciproxifan and proxyfan"], a:3, r:"**Other examples: thioperamide; clobenpropit; ciprofixan; proxyfan** (Sec. LIV)."},
  {q:"Why are H3 antagonists listed for neuropathic pain?", lvl:1, opts:["Because it is not just presynaptic, it also modulates the release of other receptors", "Because H3 receptors sit on the peripheral pain fibres", "Because they block sodium channels like a local anaesthetic at any dose in every patient", "Because they raise the endogenous opioid levels directly"], a:0, r:"Neuropathic pain: because it's not just presynaptic, it also modulates the release of other receptors (Sec. LIV)."},
  {q:"Where are the H4 receptors located, per the H4 section?", lvl:1, opts:["In the hematopoietic cells", "In the gastric parietal cells", "In the bronchial smooth muscle", "In the vascular endothelium"], a:0, r:"Located in the hematopoietic cells; does not have any effect on wakefulness (Sec. LV)."},
  {q:"Which four actions are attributed to H4?", lvl:1, opts:["Chemotaxis, cell shape change, cytokine secretion and adhesion molecule upregulation", "Acid secretion, inotropism, automaticity and vasodilation at any dose in every patient", "Bronchoconstriction, oedema, itch and sneezing", "Wakefulness, cognition, appetite and energy metabolism"], a:0, r:"Actions: mediate histamine-induced chemotaxis; induction of cell shape change; secretion of cytokines; upregulation of adhesion molecules (Sec. LV)."},
  {q:"For which two uses are H4 antagonists being pursued?", lvl:1, opts:["Peptic ulcer disease and reflux", "Motion sickness and vertigo", "Insomnia and generalized anxiety in every patient", "Chronic inflammatory conditions and asthma"], a:3, r:"**Uses: chronic inflammatory conditions; asthma** (Sec. LV)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A patient flushes and becomes hypotensive during their very first dose of an antibiotic. Why can this not be a true allergy?", lvl:3, opts:["Sensitization requires a prior exposure, so a first dose cannot trigger IgE-mediated release", "A first dose always produces a stronger reaction than later doses at any dose in every patient", "True allergy never causes hypotension, only a rash", "Antibiotics cannot cause allergy in any patient at all"], a:0, r:"**Non-antigen-mediated release does not require prior sensitization**, and the vancomycin example is exactly this (Sec. VIII, XV)."},
  {q:"A patient on vancomycin flushes during a rapid infusion. What is the fix?", lvl:3, opts:["Stop the drug permanently and record a penicillin allergy in every patient", "Reduce the rate of infusion, since the release is rate-dependent", "Give a beta blocker to counteract the flushing", "Change to the oral form, which never causes this"], a:1, r:"To limit the risk of developing Red Man Syndrome, reduce the rate of infusion {OT} (Sec. XV)."},
  {q:"Why does histamine dilate vessels but constrict bronchi through the same receptor?", lvl:3, opts:["It uses Gq in the airway and Gs in the endothelium", "In endothelium the Gq chain releases nitric oxide; in airway muscle it releases calcium directly", "Two different receptor subtypes are involved in the two tissues at any dose, in every patient of this kind", "The vascular effect is mediated by H2 and not by H1"], a:1, r:"H1 activates Gq, giving IP3 and DAG, calcium release and bronchoconstriction; it also stimulates endothelial nitric oxide causing vasodilation (Sec. XVII)."},
  {q:"A patient in anaphylaxis is given only an antihistamine. What will fail to improve?", lvl:3, opts:["The itching, which is effectively suppressed alone", "The hypotension, which is less well antagonized", "The weal, which is effectively suppressed", "The oedema, which is effectively suppressed"], a:1, r:"Edema formation and itch are effectively suppressed. Other effects, such as hypotension, are less well antagonized {OT} (Sec. XXXVI), and if you will only give antihistamine, it will not restore the hypotension (Sec. XIV)."},
  {q:"Why is epinephrine, not an antihistamine, the drug of choice in anaphylaxis?", lvl:3, opts:["It blocks the H1 receptor more completely than any antihistamine", "It destroys the circulating histamine before it reaches the tissue at any dose, in every patient of this kind", "It prevents the production of IgE antibodies entirely", "Beta-2 gives bronchodilation and alpha-1 raises the blood pressure, so both problems are treated"], a:3, r:"DOC for anaphylaxis because there is bronchoconstriction and hypotension, and epinephrine binds beta-2 for bronchodilation and alpha-1 to raise the blood pressure {OT} (Sec. XIV)."},
  {q:"A child presents with recurrent itchy eczema at `4` months. What should be anticipated next?", lvl:3, opts:["Immediate resolution with no further atopic disease in every patient", "Urticaria followed by anaphylaxis to foods", "Allergic rhinitis, then lung asthma, along the allergic march", "Chronic sinusitis followed by nasal polyps"], a:2, r:"Sequence of events is called allergic march: atopic dermatitis, allergic rhinitis, lung asthma {OT} (Sec. XII)."},
  {q:"Why does an antihistamine alone fail to control an asthma attack?", lvl:3, opts:["Antihistamines are not absorbed during an acute attack at any dose, in every patient of this kind", "Histamine plays no part at all in bronchial asthma", "The same mast cell releases leukotrienes, and H1 blockade does not dilate the airway", "The airway has only H2 and not H1 receptors on it"], a:2, r:"H1 antagonists are ineffective in blocking bronchoconstriction due to asthma {OT}, and the activated mast cell also releases leukotriene C4 and D4 (Sec. XIII, XXXVI)."},
  {q:"A patient's weal is suppressed by an antihistamine but the flare persists after a local anaesthetic. Which component depends on nerves?", lvl:3, opts:["The weal, which depends on the nerve supply", "The redness, which depends on the nerve supply at any dose in every patient", "All three depend equally on the nerve supply", "The flare, which depends on the nerve supply and the axon reflex"], a:3, r:"Flare (depends on nerve supply): histamine-induced stimulation of axon reflexes that cause vasodilation indirectly (Sec. XXI)."},
  {q:"A heavy machine operator needs an antihistamine for seasonal allergy. Which is best, and why?", lvl:3, opts:["Fexofenadine, since first-generation agents would sedate him at work", "Diphenhydramine, since it is the most effective agent in every patient", "Hydroxyzine, since it treats both allergy and anxiety", "Promethazine, since it lasts the longest of the group"], a:0, r:"Diphenhydramine can also be used but it isn't the best choice since it will induce sedation and he is in a labor intensive profession (Sec. LVI, Question 1)."},
  {q:"A patient with mild liver impairment needs an antihistamine. What is the reasoning for fexofenadine?", lvl:3, opts:["It is the only antihistamine that bypasses the kidney at any dose, in every patient of this kind", "It is the most potent agent at the H1 receptor", "It has no central nervous system effects of any kind", "It is under `10%` metabolized and excreted in the feces, so it will not accumulate"], a:3, r:"All are metabolized in the liver. One is less metabolized in the liver and that is fexofenadine. If there is liver impairment already, antihistamines would not be metabolized immediately and would stay in the system, increasing its adverse effects (Sec. XXXI, LVI)."},
  {q:"A `72` year old man with benign prostatic hyperplasia takes an over-the-counter cold tablet and cannot pass urine. Which drug class is responsible?", lvl:3, opts:["A second-generation antihistamine, through H1 blockade", "An alpha-1 agonist decongestant, through vasoconstriction", "A first-generation antihistamine, through muscarinic blockade", "A leukotriene antagonist, through smooth muscle relaxation alone"], a:2, r:"No, it would cause urinary retention. Second generation drugs are given instead (no anticholinergic activity), and the U of ABCDU is urine retention (Sec. XL, XLI)."},
  {q:"A nursing mother needs an antihistamine for allergic rhinitis. What is the choice and the reason?", lvl:3, opts:["Diphenhydramine, for its rapid onset of symptom relief in every patient", "Loratadine, for minimal sedation and low risk to the breastfed infant", "Hydroxyzine, for its additional anxiolytic benefit", "Promethazine, for its long duration of action"], a:1, r:"Loratadine is preferred during breastfeeding because it causes minimal sedation and has a relatively low risk of adverse effects in the breastfed infant compared with first-generation antihistamines {BK} (Sec. LVI, Question 5)."},
  {q:"A patient on an antihistamine reports dizziness on standing the morning after. Which drug, and why?", lvl:3, opts:["Diphenhydramine, through muscarinic receptor blockade", "Promethazine, through alpha-1 adrenoceptor blockade", "Cyproheptadine, through serotonin receptor blockade", "Loratadine, through H1 receptor blockade alone"], a:1, r:"If the case stated that the patient who took antihistamines felt dizzy the following day upon standing up, think of orthostatic or postural hypotension, and promethazine, due to blocking of the alpha-1 adrenoreceptor {OT} (Sec. XLVIII)."},
  {q:"A patient on an antihistamine gains weight and feels constantly hungry. Which drug and which receptor?", lvl:3, opts:["Promethazine, through alpha-1 blockade", "Fexofenadine, through H1 blockade in the gut", "Cimetidine, through H2 blockade in the stomach", "Cyproheptadine, through serotonin blockade"], a:3, r:"Serotonin effects (e.g., cyproheptadine): increased appetite (Sec. XXXVIII, XLV)."},
  {q:"A `3` year old is about to travel and gets carsick. Why is cetirizine the wrong answer?", lvl:3, opts:["It is contraindicated under five years of age", "It has no anticholinergic property, and motion sickness needs one", "It would sedate the child too heavily for travel at any dose in every patient", "It is only available as a topical preparation"], a:1, r:"No, because it doesn't have an anticholinergic property. It needs to have an anticholinergic property for motion sickness (Sec. XLII)."},
  {q:"A traveller needs the strongest anti-motion-sickness antihistamine. Which does the trans name?", lvl:3, opts:["Meclizine given before travel", "Promethazine", "Diphenhydramine given before travel", "Cyclizine given before travel"], a:1, r:"**Promethazine (strongest), then meclizine, then diphenhydramine** (Sec. XLII)."},
  {q:"A patient with vertigo must keep working. Which agent combines marked anti-motion-sickness activity with slight sedation?", lvl:3, opts:["Promethazine given at night", "Hydroxyzine given twice daily", "Diphenhydramine given four times daily", "Meclizine"], a:3, r:"Table 38.2: meclizine, Antivert, `12` to `24` hours, slight sedative activity, marked anti-motion sickness activity (Sec. XXXII)."},
  {q:"A patient with a stuffy nose from a viral cold is given chlorpheniramine. What happens, and what should be given instead?", lvl:3, opts:["The anticholinergic drying worsens crusting; phenylephrine is the right drug for congestion", "The congestion resolves within an hour of the first dose", "The drug shortens the viral illness by about two days", "Nothing changes, since the drug has no effect on the nose at any dose, in every patient of this kind"], a:0, r:"That's why in common colds, these antihistamines have no role. If the patient is suffering from nasal congestion, you can give phenylephrine (alpha-1 adrenergic receptor) (Sec. XLI)."},
  {q:"A patient on a second-generation antihistamine still feels drowsy. Which two drugs explain this, and why?", lvl:3, opts:["Loratadine and desloratadine, being the longest acting", "Cetirizine and levocetirizine, being metabolites of hydroxyzine", "Fexofenadine and ketotifen, being excreted in the feces in every patient", "Olopatadine and alcaftadine, being topical agents"], a:1, r:"Cetirizine and levocetirizine are metabolites of hydroxyzine, which has marked sedation, and both are given at night (Sec. XLIV)."},
  {q:"A patient needs an antihistamine for daytime use with least sedation. Which, and why?", lvl:3, opts:["Cetirizine, which is highly selective for H1", "Hydroxyzine, which is a piperazine like cetirizine alone", "Loratadine, the least sedating second-generation agent", "Diphenhydramine, which has the shortest duration"], a:2, r:"Loratadine can be given during the daytime. On the other hand, cetirizine and levocetirizine are given at night (Sec. XLIV)."},
  {q:"A patient with itchy allergic eyes needs a topical agent with mast cell stabilization. Which?", lvl:3, opts:["Cetirizine, which is an oral agent only", "Loratadine, which is an oral agent only", "Olopatadine, a topical second-generation agent", "Diphenhydramine, which has no stabilising activity"], a:2, r:"Second generation antihistamine drugs have mast cell stabilizing effects. Olopatadine is a second generation antihistamine drug that is topical (Sec. LVI, Question 8)."},
  {q:"A patient has both pruritus and generalized anxiety. Which antihistamine suits both?", lvl:3, opts:["Hydroxyzine", "Fexofenadine given once daily", "Desloratadine given once daily", "Cetirizine given at night"], a:0, r:"Hydroxyzine is known for a unique anxiolytic effect independent of its sedative properties, sometimes making it useful in generalized anxiety disorder in addition to pruritus (Sec. LVI, Question 7)."},
  {q:"An elderly patient with mild cognitive impairment needs an antihistamine. What is the Beer's Criteria concern?", lvl:3, opts:["The renal excretion of histamine is inhibited, causing tubular necrosis in every patient", "Central anticholinergic activity worsens cognitive decline and raises delirium risk", "Hepatic CYP3A4 induction accelerates the clearance of other drugs", "Systemic vasodilation causes a hypertensive crisis"], a:1, r:"Central anticholinergic activity worsens cognitive decline and increases delirium risk. For elderly and pediatric patients, the drug of choice would still be second generation drugs to avoid cognitive effects (Sec. LVI, Question 10)."},
  {q:"A child is given a first-generation antihistamine and convulses at a conventional dose. What explains it?", lvl:3, opts:["Central excitation, which is why first-generation agents are rarely given to children", "A paradoxical allergy to the antihistamine itself", "An interaction with the child's existing medication at any dose, in every patient of this kind", "Hypoglycaemia caused by the antihistamine"], a:0, r:"May sometimes cause central excitation (conventional dose) leading to seizure, especially among pediatric patients; we rarely give first gen to pediatric patients (Sec. XXXV)."},
  {q:"A patient is brought in with a flushed face, fever, dilated pupils, dry mouth, retention and tachycardia after an overdose. Which drug class?", lvl:3, opts:["A first-generation antihistamine, through its anticholinergic burden", "A second-generation antihistamine, through H1 blockade in every patient", "An H2 antagonist, through blockade of acid secretion", "An H3 antagonist, through raised central histamine"], a:0, r:"Hallucination, excitement, ataxia, incoordination, athetosis, convulsions, fixed dilated pupils, with flushed face, together with sinus tachycardia, urinary retention, dry mouth, and fever (Sec. LI)."},
  {q:"That overdosed patient's family asks for the antidote. What do you tell them?", lvl:3, opts:["Flumazenil reverses it within minutes", "Naloxone reverses it within minutes", "Physostigmine is given as a specific antidote in every patient", "There is none; treatment is symptomatic and supportive"], a:3, r:"First gen poisoning will be symptomatic as it does not have any antidotes. Treatment: symptomatic and supportive (Sec. LI)."},
  {q:"A patient on an antipsychotic develops a shuffling gait and pill-rolling tremor. Which antihistamine helps, and why?", lvl:3, opts:["Loratadine, which has no central activity at all", "Cimetidine, which blocks the H2 receptor centrally at any dose, in every patient of this kind", "Cromolyn, which stabilises the mast cell membrane", "Diphenhydramine, whose anticholinergic activity suppresses extrapyramidal symptoms"], a:3, r:"**Diphenhydramine suppresses EPS (extrapyramidal symptoms) with antipsychotics**, and the Batch 2028 question gives the same answer {OT} (Sec. XLVI)."},
  {q:"Why might an antipsychotic itself cause sedation and weight gain?", lvl:3, opts:["Some antipsychotics antagonise H1, and blocking H1 lowers wakefulness and raises appetite", "They block the dopamine receptor, which controls appetite directly at any dose in every patient", "They stabilise mast cells, which lowers the metabolic rate", "They inhibit the hepatic metabolism of other drugs"], a:0, r:"Some antipsychotics exhibit H1 and H2 antagonism; example clozapine, and antihistamine: decreased wakefulness, increased appetite (Sec. XXX, XXXVII)."},
  {q:"A dentist notes that a patient numbed after a high dose of diphenhydramine. What is the mechanism?", lvl:3, opts:["Muscarinic blockade of the sensory nerve ending", "H1 blockade of the peripheral nociceptive receptor in every patient", "Sodium channel blockade, at a dose higher than the allergy dose", "Alpha-1 blockade reducing blood flow to the area"], a:2, r:"Diphenhydramine and promethazine, done by blocking sodium channels; the dosage is higher compared to the therapeutic dosage for allergy (Sec. XLVII)."},
  {q:"A pregnant patient asks about antihistamines. Which three carry teratogenic risk?", lvl:3, opts:["Loratadine, cetirizine and desloratadine alone", "Promethazine, meclizine and cyclizine", "Azelastine, hydroxyzine and fexofenadine", "Cromolyn, nedocromil and ketotifen"], a:2, r:"**Teratogenic risks associated with azelastine, hydroxyzine, fexofenadine** (Sec. XXXIX)."},
  {q:"Why are second-generation agents preferred for prolonged use?", lvl:3, opts:["They are more potent at the H1 receptor than the first generation alone", "They have a shorter half-life and so accumulate less", "Fewer adverse effects, because they do not inhibit other receptors", "They are cheaper and more widely available"], a:2, r:"Second gen is much safer because it does not inhibit other receptors. For second gen drugs, fewer adverse effects are experienced; due to this, it can be given for a prolonged period of time {OT} (Sec. LI)."},
  {q:"A patient's allergic symptoms persist on an H1 blocker alone. Which second-generation property would add benefit?", lvl:3, opts:["A longer half-life, which raises the plasma level", "Greater lipophilicity, which deepens the blockade", "Anticholinergic activity, which dries the secretions in every patient", "Mast cell stabilization, which reduces mediator release upstream"], a:3, r:"If they have mast cell stabilizing activity plus H1 receptor blocking activity, which drugs are most efficacious in managing allergic conditions? Second generation (Sec. XLIII)."},
  {q:"A patient with carcinoid tumour has smooth muscle symptoms. Which antihistamine is used and why?", lvl:3, opts:["Promethazine, because it blocks the alpha-1 receptor", "Fexofenadine, because it is not metabolized in the liver at any dose in every patient", "Meclizine, because it has anti-motion sickness activity", "Cyproheptadine, because carcinoid secretes serotonin and it blocks 5-HT2A"], a:3, r:"Clinical uses: treatment of smooth muscle manifestations of carcinoid tumor, and cyproheptadine acts by blocking the serotonin receptor (Sec. XLV)."},
  {q:"A cancer patient is losing weight. Which antihistamine is used as an appetite stimulant?", lvl:3, opts:["Loratadine given each morning", "Fexofenadine given each morning", "Cetirizine given each night", "Cyproheptadine"], a:3, r:"Clinical uses: appetite stimulant in cancer patients (Sec. XLV)."},
  {q:"Why does an H2 blocker reduce but not abolish gastric acid?", lvl:3, opts:["Histamine is only one of three stimuli, alongside gastrin and acetylcholine", "H2 blockers are only partial agonists at the receptor", "The stomach makes acid independently of any receptor", "H2 receptors are present only in a minority of patients at any dose in every patient"], a:0, r:"H2 couples to Gs, so histamine raises cAMP and drives the proton pump; blocking it removes one stimulus (Sec. XX, LII)."},
  {q:"A drug promotes wakefulness by raising central histamine release. Which receptor does it block, and what is the class effect on appetite?", lvl:3, opts:["H1, and it raises food intake", "H2, and it has no effect on appetite", "H4, and it raises food intake", "H3, and it reduces food intake"], a:3, r:"Tiprolisant: promote wakefulness; improve cognitive function; reduce food intake, and the Batch 2028 note adds promotion of weight loss {OT} (Sec. LIV)."},
  {q:"A new drug blocks H4. What would you expect it to treat?", lvl:3, opts:["Insomnia and narcolepsy, through wakefulness at any dose, in every patient of this kind", "Chronic inflammatory conditions and asthma, through chemotaxis and adhesion", "Peptic ulcer disease, through acid secretion", "Motion sickness, through vestibular blockade"], a:1, r:"H4 actions: mediate histamine-induced chemotaxis; induction of cell shape change; secretion of cytokines; upregulation of adhesion molecules. Uses: chronic inflammatory conditions; asthma (Sec. LV)."},
  {q:"Why does cromolyn fail when given during an attack?", lvl:3, opts:["It is a release inhibitor, so it cannot help once degranulation has occurred", "It is destroyed by the inflammatory mediators already present in every patient", "It requires an intact H1 receptor to work at all", "It only works when given intravenously"], a:0, r:"Release inhibitors inhibit the degradation of mast cells to prevent the release of histamine, so no histamine would bind to the receptor {OT}, which is prevention rather than rescue (Sec. XXV)."},
  {q:"A patient is offered a nasal spray or a tablet with equal efficacy. On what basis is the choice made?", lvl:3, opts:["Efficacy, since the two never resolve symptoms equally alone", "Potency at the H1 receptor, which always differs", "Suitability: ease of administration, frequency and cost", "The chemical subclass of the two drugs"], a:2, r:"Azelastine and loratadine are both efficacious, they can resolve the symptoms. But they differ in suitability (Sec. XXXIII)."},
  {q:"A patient's symptoms are mostly rhinorrhea with no congestion. Which property of the drug is being used?", lvl:3, opts:["The anticholinergic drying effect of a first-generation agent", "The alpha-1 agonist vasoconstriction of a decongestant", "The mast cell stabilizing effect of a second-generation agent alone", "The leukotriene blockade of montelukast"], a:0, r:"Your antihistamine, their role may be in reducing rhinorrhea. Brompheniramine and chlorpheniramine are prescribed with a decongestant for their drying effect (Sec. XL, XLI)."},
  {q:"A patient has allergic rhinitis and is already very dry. Which generation is now preferred?", lvl:3, opts:["Second generation, which does not dry further", "First generation, for a stronger drying effect", "Either, since dryness is not a consideration", "Neither; only an intranasal steroid may be used"], a:0, r:"That's why if, for example, it is completely dry, you can give second-gen (Sec. XLI)."},
  {q:"Why does a patient with the same weight but more muscle not matter here, while liver function does?", lvl:3, opts:["Muscle mass is the reservoir for every antihistamine at any dose and at any time, in every patient of this kind", "Antihistamines are cleared by the liver, so impairment raises the level and the adverse effects", "Antihistamines are not cleared by any organ at all", "Only renal function matters for every antihistamine"], a:1, r:"If there is liver impairment already, antihistamines would not be metabolized immediately and would stay in the system increasing its adverse effects (Sec. LVI, Question 2)."},
  {q:"A patient asks why the same drug makes them sleepy but can also cause a seizure. What is the explanation?", lvl:3, opts:["Two different drugs are involved in the two effects at any dose in every patient", "The sedation is real and the seizure is unrelated", "The drug works only on peripheral receptors", "Central depression at therapeutic dose, central excitation at overdose"], a:3, r:"At therapeutic dose: causes central depression. At overdose: causes central excitation leading to seizure (Sec. XXXVII)."},
  {q:"Which single receptor property explains sedation, dry mouth, postural hypotension and weight gain all appearing with one tablet?", lvl:3, opts:["First-generation agents bind H1, muscarinic, alpha-1 and serotonin receptors at once", "All four effects come from H1 blockade alone", "All four effects come from mast cell stabilization at any dose, in every patient of this kind", "All four effects come from sodium channel blockade"], a:0, r:"All first-generation antihistamines bind to multiple receptors beyond just histamine receptors (Sec. XXXVIII)."},
  {q:"Why is an H3 antagonist studied in obesity?", lvl:3, opts:["Blocking H3 blocks fat absorption in the gut", "H3 receptors sit on the adipocyte membrane", "H3 antagonists raise the basal metabolic rate directly in every patient", "Blocking H3 raises central histamine, and histamine lowers appetite"], a:3, r:"Reduce food intake, and the Batch 2028 note adds promotion of weight loss because of decreased appetite and wakefulness {OT}; histamine itself decreases appetite (Sec. XIX, LIV)."},
  {q:"A patient on a second-generation agent is markedly less sedated than on the first. Which two mechanisms account for it?", lvl:3, opts:["A shorter half-life, and a lower oral bioavailability at any dose in every patient", "A different receptor target, and a lower potency", "Faster hepatic metabolism, and renal excretion", "Lower lipophilicity, and P-glycoprotein pumping the drug out of the CNS"], a:3, r:"Second-generation antihistamines are less lipophilic, and many are substrates of P-glycoprotein, which pumps them out of the CNS, resulting in less sedation (Sec. LVI, Question 3)."},
  {q:"A jeepney driver has allergic rhinitis. Which post-test answer applies, and why?", lvl:3, opts:["Diphenhydramine, since it is the strongest agent", "Meclizine, since it also prevents motion sickness", "Loratadine, since a driver must not be sedated", "Chlorpheniramine, since it is cheap and available"], a:2, r:"Post-test item 4 answers **loratadine**, on the same reasoning as the heavy machine operator in Question 1 (Sec. LVII)."},
  {q:"Which patient group should receive second-generation agents by default, per the trans?", lvl:3, opts:["Young adults with no comorbidity at all", "Only patients with liver impairment", "Only patients with benign prostatic hyperplasia at any dose in every patient", "Elderly and paediatric patients, to avoid cognitive and excitatory effects"], a:3, r:"For elderly and pediatric patients, the drug of choice would still be second generation drugs to avoid cognitive effects (Sec. LVI, Question 10), and first-generation agents are rarely given to children for the seizure risk (Sec. XXXV)."},
  {q:"A patient's allergic rhinitis is not controlled by an antihistamine alone. What does the trans name as first line?", lvl:3, opts:["A higher dose of the same antihistamine", "Intranasal steroids", "An oral decongestant added to it", "A leukotriene antagonist added to it"], a:1, r:"In allergic rhinitis, the first line drug would still be intranasal steroids {OT} (Sec. L)."},
  {q:"Why does blocking H1 raise appetite when histamine lowers it?", lvl:3, opts:["Blocking H1 releases a second appetite hormone", "The appetite effect comes from the H3 receptor instead at any dose, in every patient of this kind", "Appetite is unrelated to the histamine system", "Blocking a receptor reverses the effect of activating it, and H1 activation decreases appetite"], a:3, r:"Histamine: increased wakefulness, decreased appetite. Antihistamine: decreased wakefulness, increased appetite (Sec. XXX)."},
  {q:"Which single table row explains why a cold tablet dries the nose, blurs vision and holds urine?", lvl:3, opts:["The cholinergic row: muscarinic blockade", "The alpha adrenergic row: alpha-1 blockade", "The serotonin row: 5-HT2A blockade", "The histamine row: H1 blockade"], a:0, r:"Cholinergic effects (binds to muscarinic receptors): increased dry mouth, urinary retention, sinus tachycardia (ABCD-U) (Sec. XXXVIII, XLIX)."},
  {q:"A question stem describes dry mouth and urinary retention after an allergy pill. Which receptor activity is responsible?", lvl:3, opts:["Serotonin 5-HT2A receptor agonism", "H2 histamine receptor activation", "Alpha-1 adrenergic receptor stimulation alone", "Muscarinic cholinergic receptor blockade"], a:3, r:"Muscarinic cholinergic receptor blockade: dry mouth, urinary retention (Sec. LVI, Question 9)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A `23` year old woman arrives with laryngeal oedema and recurrent angioneurotic edema. Which drug is the most effective physiologic antagonist of histamine in smooth muscle?", lvl:4, opts:["Epinephrine", "Loratadine given by mouth", "Ranitidine given intravenously", "Sumatriptan given subcutaneously"], a:0, r:"Epinephrine, because what is asked is the physiologic antagonist. The patient also presents with difficulty breathing, which is near anaphylactic shock {OT} (Sec. LVI, Question 4)."},
  {q:"That same patient is given an antihistamine first by a junior doctor. What will the antihistamine fail to do?", lvl:4, opts:["Reduce the itching, which it cannot touch at all", "Reduce the oedema, which it cannot touch at all", "Anything at all, since it has no effect in allergy at any dose in every patient", "Restore the blood pressure, though it may ease the bronchoconstriction"], a:3, r:"If you will only give antihistamine, it will not restore the hypotension, but it may induce bronchodilation {OT} (Sec. XIV)."},
  {q:"A patient receiving a rapid vancomycin infusion flushes over the face and upper body and becomes hypotensive. What is this, and why is it not an allergy?", lvl:4, opts:["True anaphylaxis, requiring permanent avoidance of the drug at any dose in every patient", "Red Man Syndrome, a non-antigen-mediated release needing no prior sensitization", "A pyrogenic reaction to the infusion fluid itself", "An interaction with another drug in the same line"], a:1, r:"Vancomycin induces the release of histamine from mast cells by degranulation (not by sensitization). Common SE: Red Man Syndrome, due to infusion-related histamine release. This is considered a non-antigen-mediated release of histamine {OT} (Sec. XV)."},
  {q:"An infant develops recurrent itchy eczema at `3` months, then a morning runny nose at `18` months. What is the name and the next stage?", lvl:4, opts:["The atopic triad; urticaria is the next stage", "The hygiene hypothesis; no further stage follows alone", "The allergic march; lung asthma is the next stage", "Serum sickness; anaphylaxis is the next stage"], a:2, r:"Sequence of events is called allergic march (atopic dermatitis, allergic rhinitis, lung asthma) {OT} (Sec. XII)."},
  {q:"A `50` year old heavy machine operator complains of seasonal allergies. Which of diphenhydramine, doxycycline, hydroxyzine and fexofenadine is most appropriate?", lvl:4, opts:["Diphenhydramine given at night", "Fexofenadine", "Hydroxyzine given twice daily", "Doxycycline given twice daily"], a:1, r:"Diphenhydramine can also be used but it isn't the best choice since it will induce sedation and he is in a labor intensive profession (Sec. LVI, Question 1)."},
  {q:"A `35` year old with seasonal allergy has mild liver impairment. Which antihistamine is most appropriate?", lvl:4, opts:["Hydroxyzine given at night", "Meclizine given twice daily", "Diphenhydramine given four times daily", "Fexofenadine"], a:3, r:"All are metabolized in the liver. One is less metabolized in the liver and that is fexofenadine (Sec. LVI, Question 2)."},
  {q:"A `30` year old woman takes over-the-counter diphenhydramine for hay fever. Which adverse effect is she most likely to report?", lvl:4, opts:["Nausea, which is actually an indication", "Nervousness and anxiety, an indication for hydroxyzine", "Vertigo, which is also an indication", "Sedation"], a:3, r:"Diphenhydramine (1st generation) is highly lipophilic, allowing it to cross the blood-brain barrier easily and cause sedation. The rationale explicitly names nausea, nervousness and vertigo as indications rather than adverse effects (Sec. LVI, Question 3)."},
  {q:"A breastfeeding mother with a `3` month old infant has allergic rhinitis with sneezing and an itchy runny nose. Which drug?", lvl:4, opts:["Diphenhydramine given at night", "Hydroxyzine given twice daily", "Promethazine given at bedtime", "Loratadine"], a:3, r:"Loratadine is preferred during breastfeeding because it causes minimal sedation and has a relatively low risk of adverse effects in the breastfed infant {BK} (Sec. LVI, Question 5)."},
  {q:"A `72` year old man with benign prostatic hyperplasia needs an antihistamine. Which first-generation agent carries the highest risk of urinary retention?", lvl:4, opts:["Chlorpheniramine given twice daily", "Diphenhydramine", "Fexofenadine given once daily", "Loratadine given once daily"], a:1, r:"Diphenhydramine has anti-cholinergic effect (Sec. LVI, Question 6). Fexofenadine and loratadine are second generation and carry none."},
  {q:"A patient with pruritus is also being treated for generalized anxiety disorder. Which antihistamine covers both?", lvl:4, opts:["Cetirizine given once daily", "Fexofenadine given once daily", "Hydroxyzine", "Desloratadine given once daily"], a:2, r:"Hydroxyzine is known for a unique anxiolytic effect independent of its sedative properties (Sec. LVI, Question 7)."},
  {q:"A `24` year old has itchy red watery eyes after pollen, with no pain or discharge, and tears give no relief. Which topical agent?", lvl:4, opts:["Olopatadine", "Cetirizine given by mouth", "Loratadine given by mouth", "Diphenhydramine given by mouth"], a:0, r:"Olopatadine is a second generation antihistamine drug that is topical, and second-generation agents carry mast cell stabilizing effects (Sec. LVI, Question 8)."},
  {q:"A nursing mother has dry mouth and urinary retention after an over-the-counter allergy pill. Which receptor activity is responsible?", lvl:4, opts:["Serotonin 5-HT2A receptor agonism", "Muscarinic cholinergic receptor blockade", "H2 histamine receptor activation", "Alpha-1 adrenergic receptor stimulation alone"], a:1, r:"Muscarinic cholinergic receptor blockade: dry mouth, urinary retention (Sec. LVI, Question 9)."},
  {q:"An elderly patient with mild neurocognitive disorder needs allergy treatment. Why are first-generation agents flagged under Beer's Criteria?", lvl:4, opts:["They inhibit renal histamine excretion and cause tubular necrosis at any dose in every patient", "They induce hepatic CYP3A4 and clear other drugs too fast", "Central anticholinergic activity worsens cognitive decline and increases delirium risk", "They cause systemic vasodilation and a hypertensive crisis"], a:2, r:"Central anticholinergic activity worsens cognitive decline and increases delirium risk (Sec. LVI, Question 10)."},
  {q:"A patient taking Neozep for a viral cold wakes with a stuffy nose and crusted mucus. What is the explanation?", lvl:4, opts:["A worsening of the viral infection itself overnight at any dose in every patient", "An allergic reaction to the brompheniramine in it", "The anticholinergic drying effect, which is why these have no role in colds", "Rebound congestion from the alpha-1 agonist in it"], a:2, r:"Their anticholinergic drying effect can paradoxically cause mucosal dryness, thick secretions, and crusted nasal mucus upon waking. That is why in common colds these antihistamines have no role (Sec. XLI)."},
  {q:"That same patient's main complaint is now a blocked nose. What should be given?", lvl:4, opts:["A higher dose of the same antihistamine", "A second-generation antihistamine instead alone", "A leukotriene receptor antagonist", "Phenylephrine, an alpha-1 adrenergic agonist"], a:3, r:"If the patient is suffering from nasal congestion, you can give phenylephrine (alpha-1 adrenergic receptor) (Sec. XLI)."},
  {q:"A patient on promethazine for vomiting becomes dizzy on standing. Which receptor explains it, and is it shared by other antihistamines?", lvl:4, opts:["Muscarinic blockade, shared by every first-generation agent in every patient", "H1 blockade, shared by every antihistamine", "Serotonin blockade, shared with cyproheptadine", "Alpha-1 blockade, and promethazine is the only antihistamine that does it"], a:3, r:"The anti-cholinergic drug that can block the alpha-adrenoreceptor is only promethazine. Adverse effect: since it blocks the alpha-1 adrenoreceptor, it may cause postural hypotension {OT} (Sec. XLVIII)."},
  {q:"A child on an antipsychotic develops an involuntary upward eye movement and neck spasm. Which syndrome, and which antihistamine helps?", lvl:4, opts:["Tardive dyskinesia, treated with loratadine alone", "Acute dystonia, treated with diphenhydramine", "Akathisia, treated with cetirizine", "Pseudoparkinsonism, treated with cimetidine"], a:1, r:"Acute dystonia: facial grimacing; involuntary upward eye movement; muscle spasms of the tongue, face, neck and back; laryngeal spasms, and diphenhydramine suppresses EPS {OT} (Sec. XLVI)."},
  {q:"A patient on an antihistamine for months develops protrusion and rolling of the tongue. What is being described, and is the antihistamine the cause?", lvl:4, opts:["An allergic reaction to the antihistamine itself", "A sign of first-generation antihistamine overdose", "The expected anticholinergic effect of the antihistamine at any dose, in every patient of this kind", "Tardive dyskinesia, a syndrome of the antipsychotic, which diphenhydramine is used against"], a:3, r:"Tardive dyskinesia: protrusion and rolling of the tongue; sucking and smacking movements of the lips; chewing motion, listed under the extrapyramidal symptoms that diphenhydramine suppresses (Sec. XLVI)."},
  {q:"A patient has carcinoid tumour with flushing and smooth muscle symptoms. Which antihistamine, and through which receptor?", lvl:4, opts:["Promethazine, through blockade of the alpha-1 receptor alone", "Fexofenadine, through blockade of H1 alone", "Cyproheptadine, through blockade of the serotonin receptor", "Cimetidine, through blockade of H2 in the gut"], a:2, r:"Some H1 antihistamines, particularly cyproheptadine, are used to increase appetite by blocking serotonin receptor. Clinical uses: treatment of smooth muscle manifestations of carcinoid tumor (Sec. XLV)."},
  {q:"A patient with a spinal cord injury has persistent muscle spasm. Which antihistamine and which receptor subtype?", lvl:4, opts:["Promethazine, through alpha-1", "Meclizine, through muscarinic receptors", "Cyproheptadine, through 5-HT2c", "Hydroxyzine, through H1 in the cord"], a:2, r:"Reduce muscle spasms following spinal cord injury (5-HT2c) (Sec. XLV)."},
  {q:"A `3` year old becomes dizzy before a long drive. Can cetirizine be used, and what is needed instead?", lvl:4, opts:["Yes; cetirizine is the drug of choice for motion sickness at any dose in every patient", "Yes, but only at double the usual paediatric dose", "No; an anticholinergic property is needed, so a first-generation agent is used", "No; no drug is effective for motion sickness in children"], a:2, r:"No, because it doesn't have an anticholinergic property. It needs to have an anticholinergic property for motion sickness (Sec. XLII)."},
  {q:"A patient needs the most sedating option for insomnia plus pruritus. Which four drugs sit in the MARKED sedation column?", lvl:4, opts:["Carbinoxamine, cyproheptadine, cyclizine and meclizine", "Dimenhydrinate, diphenhydramine, hydroxyzine and promethazine", "Loratadine, cetirizine, fexofenadine and ketotifen", "Olopatadine, alcaftadine, desloratadine and bepotastine in every patient"], a:1, r:"**MARKED sedation: dimenhydrinate, diphenhydramine, hydroxyzine, promethazine** (Sec. XXIX), and insomnia and pruritus are first-generation indications (Sec. L)."},
  {q:"A patient is switched from cetirizine at night to a daytime agent. Which is chosen, and why does cetirizine sedate at all?", lvl:4, opts:["Diphenhydramine; cetirizine is a first-generation agent in disguise at any dose in every patient", "Fexofenadine; cetirizine is excreted in the feces", "Hydroxyzine; cetirizine has no sedating property at all", "Loratadine; cetirizine is a metabolite of hydroxyzine and retains some lipophilicity"], a:3, r:"Cetirizine and levocetirizine are metabolites of hydroxyzine, which has marked sedation. When it becomes a metabolite, the lipophilicity is lessened, but not necessarily non-lipophilic compared to loratadine. Loratadine can be given during the daytime (Sec. XLIV)."},
  {q:"A patient asks why a mast cell stabilizer taken during an attack did nothing. What is the answer?", lvl:4, opts:["It needs a loading dose over three days before any effect", "It only works when combined with an H2 blocker", "It prevents release, so it cannot help once degranulation has already happened", "It was the wrong drug; stabilizers have no role in allergy at any dose in every patient"], a:2, r:"Release inhibitors inhibit the degradation of mast cells to prevent the release of histamine, so no histamine would bind to receptor {OT} (Sec. XXV)."},
  {q:"A patient is on a second-generation antihistamine with stabilising activity. Which six drugs does DOC KAF name?", lvl:4, opts:["Diphenhydramine, olopatadine, chlorpheniramine, ketotifen, azelastine and famotidine", "Dimenhydrinate, oxymetazoline, cyclizine, ketorolac, alcaftadine and furosemide", "Desloratadine, omeprazole, cimetidine, ketotifen, amlodipine and fexofenadine", "Desloratadine, olopatadine, cetirizine, ketotifen, alcaftadine and fexofenadine"], a:3, r:"DOC KAF: desloratidine, olopatadine, cetirizine, ketotifen, alcaftadine, fexofenedine (Sec. XLIII)."},
  {q:"A patient with asthma is prescribed an antihistamine as the only treatment. What is wrong, and what is needed?", lvl:4, opts:["It is contraindicated in asthma and will worsen it", "It should be given intravenously rather than orally at any dose in every patient", "It is not a potent bronchodilator; a short-acting beta-2 agonist is needed", "Nothing is wrong; it is adequate monotherapy"], a:2, r:"Antihistamine is not a potent bronchodilator, it would only reduce the bronchoconstriction. So your anti-histamine can be used as an adjunct treatment but cannot replace your SABA (Sec. XXII)."},
  {q:"A patient with asthma also releases leukotrienes from the same mast cell. Which drug addresses that arm? {OT}", lvl:4, opts:["Montelukast, which inhibits leukotriene", "Cromolyn, which blocks the leukotriene receptor", "Cetirizine, which blocks leukotriene synthesis", "Promethazine, which blocks the leukotriene receptor"], a:0, r:"**MONTELUKAST inhibits leukotriene (leukotriene would cause bronchoconstriction)** {OT} (Sec. XIII)."},
  {q:"A patient taking a first-generation antihistamine overdoses. What is the sequence of events, and the time frame?", lvl:4, opts:["Central excitation with convulsions, then deepening coma with cardiorespiratory collapse, with death in `2` to `18` hours", "Immediate coma, then recovery within `2` hours in all cases at any dose and at any time, in every patient of this kind", "Gradual sedation only, with no risk of death at any dose", "Renal failure within `24` hours followed by recovery"], a:0, r:"Central excitatory effects; hallucination, excitement, ataxia, convulsions; deepening coma with cardiorespiratory collapse; death usually occurs within `2` to `18` hrs (Sec. LI)."},
  {q:"A patient on a first-generation agent is both sedated and tachycardic with dry mouth. Which two receptor actions are at work?", lvl:4, opts:["Alpha-1 blockade for both effects together", "Serotonin blockade for both effects together", "H1 blockade for the sedation and muscarinic blockade for the rest", "H2 blockade for the sedation and H1 for the rest at any dose in every patient"], a:2, r:"Histamine H1 effects: increased sedation. Cholinergic effects: increased dry mouth, urinary retention, sinus tachycardia (ABCD-U) (Sec. XXXVIII)."},
  {q:"A patient is started on an H3 antagonist for narcolepsy. Will their allergic rhinitis worsen?", lvl:4, opts:["No, because H3 receptors are in the CNS and not in bronchial or nasal smooth muscle", "Yes, because central histamine release spreads to the periphery at any dose in every patient", "Yes, because H3 antagonists also block the H1 receptor", "No, because H3 antagonists reduce histamine release overall"], a:0, r:"No, since H3 receptors are located in the CNS. They do not have any receptors in the bronchial smooth muscles; hence, their effects are focused mostly in the wakefulness (Sec. LIII)."},
  {q:"A patient with Parkinson disease and epilepsy is being considered for an H3 antagonist. What does the trans say it does?", lvl:4, opts:["Reduces the signs and symptoms of both, and increases wakefulness", "Worsens both, and should therefore be avoided", "Has no effect on either; it is used only for allergy in every patient", "Is used only in asthma and chronic inflammation"], a:0, r:"They act as autoreceptor by inhibiting histamine release, and the effects are: reduce signs and symptoms of Parkinson's disease; reduce signs and symptoms of epilepsy; increase wakefulness (Sec. LIII)."},
  {q:"A patient with a peptic ulcer is given an H2 antagonist. Which two agents are named, and what do they inhibit?", lvl:4, opts:["Cromolyn and nedocromil, inhibiting mast cell release", "Cimetidine and famotidine, inhibiting gastric secretion", "Thioperamide and proxyfan, inhibiting the H3 autoreceptor", "Loratadine and cetirizine, inhibiting the H1 receptor"], a:1, r:"H2 receptor antagonists inhibit gastric secretion in the treatment of GI disorders (e.g., cemetidine, famotidine) (Sec. LII)."},
  {q:"A pregnant woman with allergic rhinitis asks what she must avoid. Name the three teratogenic agents.", lvl:4, opts:["Loratadine, cetirizine and desloratadine alone", "Azelastine, hydroxyzine and fexofenadine", "Cromolyn, nedocromil and ketotifen", "Cimetidine, famotidine and ranitidine"], a:1, r:"**Teratogenic risks associated with azelastine, hydroxyzine, fexofenadine** {OT} (Sec. XXXIX)."},
  {q:"A lactating mother is given a first-generation antihistamine. What effects should be watched for in the baby? {OT}", lvl:4, opts:["Drowsiness and irritability", "Diarrhoea and dehydration", "Rash and fever together", "Jaundice and poor feeding only"], a:0, r:"If the mother is lactating, it is not advisable to give first gen antihistamines since it can cause drowsiness and irritability to the baby {OT} (Sec. XXXIX)."},
  {q:"A patient's weal and itch respond to an antihistamine but their asthma does not. Which table row explains both findings?", lvl:4, opts:["The exocrine glands row: antimuscarinic reduction of secretion at any dose, in every patient of this kind", "The smooth muscle row: inhibition of vasodilator effects", "The immediate hypersensitivity row: oedema and itch suppressed, asthma bronchoconstriction not blocked", "The capillary permeability row: blockade of oedema alone"], a:2, r:"Immediate hypersensitivity reaction: edema formation and itch are effectively suppressed. H1 antagonists are ineffective in blocking bronchoconstriction due to asthma {OT} (Sec. XXXVI)."},
  {q:"A dermatologist stroke-tests a patient's skin and sees redness, then a spreading flush, then a raised centre. Name each and its mechanism.", lvl:4, opts:["Redness from permeability, flare from vasodilation, weal from the axon reflex in every patient", "All three from direct vasodilation by histamine alone", "Redness from vasodilation, flare from the axon reflex, weal from capillary permeability", "All three from increased capillary permeability alone"], a:2, r:"Redness: due to vasodilation. Flare: histamine-induced stimulation of axon reflexes. Weal: histamine capacity to increase capillary permeability (edema) (Sec. XXI)."},
  {q:"A patient has urticaria and needs a first-generation agent. Which two does the therapeutic uses table name?", lvl:4, opts:["Loratadine and cetirizine", "Promethazine and meclizine alone", "Diphenhydramine and hydroxyzine", "Cromolyn and nedocromil"], a:2, r:"First generation: urticaria, diphenhydramine, hydroxyzine (Sec. L)."},
  {q:"A patient needs an antiemetic antihistamine. Which does the trans name, and what caution follows?", lvl:4, opts:["Loratadine and cetirizine; no caution is needed at all at any dose and at any time, in every patient of this kind", "Cromolyn and nedocromil; give only before meals", "Cimetidine and famotidine; give only at bedtime", "Hydroxyzine, promethazine and diphenhydramine; define and treat the diagnosis, not only the symptom"], a:3, r:"Some are used as antiemetic (e.g., hydroxyzine, promethazine, diphenhydramine). However, you do not only treat the symptoms: define and treat the diagnosis instead (Sec. L)."},
  {q:"A patient's drug is `24` hour acting, non-sedating, and sold as Claritin. Which is it, and which generation?", lvl:4, opts:["Cetirizine, second generation", "Diphenhydramine, first generation", "Loratadine, second generation", "Promethazine, first generation"], a:2, r:"Table 38.2: loratadine, Claritin, `24` hours, second-generation piperidine (Sec. XXXII)."},
  {q:"A patient on an antihistamine is also taking a drug that blocks H1 and H2 and causes weight gain. What class is that second drug?", lvl:4, opts:["A proton pump inhibitor such as omeprazole", "A leukotriene antagonist such as montelukast", "An antipsychotic such as clozapine", "A mast cell stabilizer such as cromolyn"], a:2, r:"Some antipsychotics exhibit H1 and H2 antagonism; example: clozapine, an antipsychotic that also blocks H1 receptors (Sec. XXXVII)."},
  {q:"A patient is to be told, in one sentence, why the second generation has fewer side effects. What is the sentence?", lvl:4, opts:["It is given at a much smaller dose than the first generation at any dose, in every patient of this kind", "It blocks only H1, while the first generation also blocks muscarinic, alpha-1 and serotonin receptors", "It is excreted unchanged and never reaches the tissues", "It acts only outside the body on the inhaled allergen"], a:1, r:"Only the first gen binds to different receptors; second gen are highly selective (Sec. XXXVIII, XLI)."}
  ]}
  ],
  match: [
  {key:"m1", label:"Histamine storage and release", pairs:[
    ["Slow turnover pool","Mast cells and basophils"],
    ["Rapid turnover pool","Gastric mucosa, epidermis, CNS neurons"],
    ["Enzyme that forms histamine","Histidine decarboxylase"],
    ["Amino acid precursor","Histidine"],
    ["Enzyme giving imidazole acetic acid","Diamine oxidase"],
    ["Enzyme giving N-methylhistamine","Histamine N-methyltransferase"],
    ["Antigen-mediated release","Requires prior sensitization and IgE"],
    ["Non-antigen-mediated release","Needs no prior sensitization"],
    ["Vancomycin mechanism of release","Degranulation during rapid infusion"],
    ["Red Man Syndrome prevention","Reduce the rate of infusion"]
  ]},
  {key:"m2", label:"Receptor subtypes and coupling", pairs:[
    ["H1 G protein","Gq, giving IP3 and DAG"],
    ["H2 G protein","Gs, raising cAMP"],
    ["H3 and H4 G protein","Gi, lowering cAMP"],
    ["H1 main tissue effect","Bronchoconstriction and vasodilation"],
    ["H2 main tissue effect","Gastric acid secretion"],
    ["H3 role","Presynaptic autoreceptor in the CNS"],
    ["H4 role","Chemotaxis of eosinophils and mast cells"],
    ["H1 vascular mediator","Endothelial nitric oxide"],
    ["H2 cardiac effect","Positive chronotropy and inotropy"],
    ["H4 clinical target","Chronic inflammation and asthma"]
  ]},
  {key:"m3", label:"Triple response of T Lewis", pairs:[
    ["Redness","Direct vasodilation"],
    ["Flare","Axon reflex, nerve dependent"],
    ["Weal","Increased capillary permeability"],
    ["Blocked by local anaesthetic","The flare component"],
    ["Represents oedema","The weal component"],
    ["First change seen","The localized redness"]
  ]},
  {key:"m4", label:"Four counter-measures to histamine", pairs:[
    ["Physiologic antagonist","Epinephrine"],
    ["Release inhibitor","Cromolyn and nedocromil"],
    ["Chemical antagonist","An antibody binding histamine itself"],
    ["Receptor blocker","Classic H1 antihistamine"],
    ["Acts on opposite receptors in the same tissue","The physiologic antagonist"],
    ["Prevents degranulation","The release inhibitor"],
    ["Drug of choice in anaphylaxis","Epinephrine"],
    ["Inverse agonist concept","Stabilizes the inactive receptor state"]
  ]},
  {key:"m5", label:"First generation chemical subclasses", pairs:[
    ["Ethanolamine","Diphenhydramine and dimenhydrinate"],
    ["Ethylaminediamine","Pyrilamine and tripelennamine"],
    ["Piperazine","Hydroxyzine, cyclizine and meclizine"],
    ["Alkylamine","Chlorpheniramine and brompheniramine"],
    ["Phenothiazine","Promethazine"],
    ["Piperidine (first generation)","Cyproheptadine"],
    ["Second generation piperidine","Loratadine and fexofenadine"],
    ["Second generation piperazine","Cetirizine and levocetirizine"]
  ]},
  {key:"m6", label:"Sedation ranking", pairs:[
    ["Marked sedation","Dimenhydrinate and promethazine"],
    ["Moderate sedation","Carbinoxamine and cyproheptadine"],
    ["Slight sedation","Cyclizine and meclizine"],
    ["Least sedating second generation","Loratadine"],
    ["Metabolite of hydroxyzine","Cetirizine"],
    ["Given at night for that reason","Levocetirizine"],
    ["Least metabolized in the liver","Fexofenadine"],
    ["Excreted largely in the feces","Fexofenadine"]
  ]},
  {key:"m7", label:"Receptor beyond H1 and its effect", pairs:[
    ["Muscarinic blockade","Dry mouth and urinary retention"],
    ["Alpha-1 blockade","Postural hypotension with promethazine"],
    ["Serotonin blockade","Increased appetite with cyproheptadine"],
    ["H1 blockade","Sedation and increased appetite"],
    ["Sodium channel blockade","Local anaesthesia at high dose"],
    ["Dopamine-related use","Suppression of extrapyramidal symptoms"]
  ]},
  {key:"m8", label:"ABCDU anticholinergic effects", pairs:[
    ["A","Agitation, confusion and hallucination"],
    ["B","Blurring of vision"],
    ["C","Constipation"],
    ["D","Dry mouth"],
    ["U","Urine retention"],
    ["Generation affected","First generation only"]
  ]},
  {key:"m9", label:"BC3D2P preparations", pairs:[
    ["B","Brompheniramine"],
    ["C","Chlorpheniramine, carbinoxamine and cetirizine"],
    ["D","Diphenhydramine and desloratadine"],
    ["P","Promethazine and phenindamine"],
    ["Common pairing","Combined with a decongestant"],
    ["Role in the common cold","Reducing rhinorrhea only"]
  ]},
  {key:"m10", label:"DOC KAF stabilizing antihistamines", pairs:[
    ["D","Desloratadine"],
    ["O","Olopatadine"],
    ["C","Cetirizine"],
    ["K","Ketotifen"],
    ["A","Alcaftadine"],
    ["F","Fexofenadine"],
    ["Shared extra action","Mast cell stabilization"],
    ["Only topical member named","Olopatadine"]
  ]},
  {key:"m11", label:"Clinical choice", pairs:[
    ["Heavy machine operator","Fexofenadine"],
    ["Mild liver impairment","Fexofenadine"],
    ["Breastfeeding mother","Loratadine"],
    ["Pruritus with anxiety","Hydroxyzine"],
    ["Allergic conjunctivitis","Olopatadine eye drops"],
    ["Benign prostatic hyperplasia","A second-generation agent"],
    ["Elderly with cognitive impairment","A second-generation agent"],
    ["Motion sickness","Promethazine or meclizine"],
    ["Angioneurotic oedema with stridor","Epinephrine"],
    ["Nasal congestion in a cold","Phenylephrine"]
  ]},
  {key:"m12", label:"Extrapyramidal syndromes", pairs:[
    ["Acute dystonia","Facial grimacing and laryngeal spasm"],
    ["Akathisia","Restlessness and inability to sit still"],
    ["Pseudoparkinsonism","Shuffling gait and pill-rolling tremor"],
    ["Tardive dyskinesia","Lip smacking and tongue rolling"],
    ["Antihistamine used against them","Diphenhydramine"],
    ["Mechanism of that benefit","Central anticholinergic activity"]
  ]},
  {key:"m13", label:"Poisoning and safety", pairs:[
    ["Antidote for first generation overdose","None; treatment is supportive"],
    ["Time to death in severe overdose","`2` to `18` hours"],
    ["Pupils in overdose","Fixed and dilated"],
    ["Teratogenic antihistamines","Azelastine, hydroxyzine and fexofenadine"],
    ["Risk to the breastfed baby","Drowsiness and irritability"],
    ["Paediatric risk at conventional dose","Central excitation and seizure"],
    ["Beer's Criteria concern","Delirium and cognitive decline"],
    ["Safer for prolonged use","Second generation agents"]
  ]},
  {key:"m14", label:"H2, H3 and H4 pharmacology", pairs:[
    ["H2 antagonists","Cimetidine and famotidine"],
    ["H2 clinical use","Peptic ulcer and GERD"],
    ["H3 antagonist named","Tiprolisant"],
    ["H3 antagonist effects","Wakefulness, cognition and reduced food intake"],
    ["H3 diseases targeted","Parkinson disease and epilepsy"],
    ["H4 actions","Chemotaxis, cytokine secretion, adhesion molecules"],
    ["H4 location","Eosinophils, mast cells and bone marrow"],
    ["Why H3 blockade spares the airway","H3 receptors are confined to the CNS"]
  ]},
  {key:"m15", label:"Allergic march and asthma", pairs:[
    ["First stage","Atopic dermatitis"],
    ["Second stage","Allergic rhinitis"],
    ["Third stage","Bronchial asthma"],
    ["Mediator blocked by montelukast","Leukotriene C4 and D4"],
    ["Rescue drug in asthma","A short-acting beta-2 agonist"],
    ["Role of the antihistamine in asthma","Adjunct only, not a bronchodilator"],
    ["First line in allergic rhinitis","Intranasal steroids"]
  ]},
  {key:"m16", label:"Other autocoids and mediators", pairs:[
    ["Serotonin","5-hydroxytryptamine"],
    ["Prostaglandins and leukotrienes","Eicosanoid mediators"],
    ["Bradykinin","A vasoactive peptide"],
    ["Cytokines","Protein signals of inflammation"],
    ["Substance P","A neuropeptide autocoid"],
    ["Histamine class","A biogenic amine autocoid"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m28", value:{title:"M28 Summary Tables", tables:[
 {title:"Histamine at a glance", cols:["Feature","Detail"], rows:[
  ["Chemical class","Biogenic amine autocoid"],
  ["Precursor","Histidine"],
  ["Forming enzyme","Histidine decarboxylase"],
  ["Largest tissue stores","Skin, bronchial mucosa, intestinal mucosa"],
  ["Main storage cells","Mast cells and basophils"],
  ["Granule partners","Heparin and acidic proteins"],
  ["Metabolizing enzymes","Diamine oxidase and histamine N-methyltransferase"],
  ["Urinary metabolites","Imidazole acetic acid and N-methylhistamine"],
  ["Receptors","H1, H2, H3, H4"]
 ]},
 {title:"Two turnover pools", cols:["Pool","Where","Turnover","Behaviour"], rows:[
  ["Slow","Mast cells and basophils","Slow","Stored in granules and released on a trigger"],
  ["Rapid","Gastric mucosa, epidermis, CNS neurons","Fast","Made and released continuously, little stored"]
 ]},
 {title:"Antigen versus non-antigen mediated release", cols:["Feature","Antigen mediated","Non-antigen mediated"], rows:[
  ["Prior sensitization","Required","Not required"],
  ["Antibody involved","IgE on the mast cell surface","None"],
  ["Trigger","Re-exposure to the same allergen","Drug, venom, physical stimulus"],
  ["Typical example","Food or pollen allergy","Vancomycin Red Man Syndrome"],
  ["First dose can cause it","No","Yes"]
 ]},
 {title:"Receptor subtypes, coupling and effects", cols:["Receptor","G protein","Second messenger","Main effects","Location"], rows:[
  ["H1","Gq","IP3 and DAG, calcium rise","Bronchoconstriction, vasodilation, itch, wakefulness","Smooth muscle, endothelium, brain"],
  ["H2","Gs","cAMP rise","Gastric acid secretion, tachycardia, inotropy","Gastric parietal cells, heart, mast cells"],
  ["H3","Gi","cAMP fall","Presynaptic autoreceptor reducing histamine release","CNS presynaptic terminals"],
  ["H4","Gi","cAMP fall","Chemotaxis, cytokine secretion, adhesion molecules","Eosinophils, mast cells, bone marrow"]
 ]},
 {title:"Triple response of T Lewis", cols:["Component","Mechanism","Blocked by a local anaesthetic"], rows:[
  ["Redness","Direct vasodilation of small vessels","No"],
  ["Flare","Axon reflex, nerve dependent","Yes"],
  ["Weal","Increased capillary permeability giving oedema","No"]
 ]},
 {title:"Four counter-measures to histamine", cols:["Approach","Example","How it works"], rows:[
  ["Physiologic antagonist","Epinephrine","Opposite effects on the same tissue through different receptors"],
  ["Release inhibitor","Cromolyn, nedocromil","Stabilizes the mast cell so no histamine is released"],
  ["Chemical antagonist","An antibody binding histamine","Binds the mediator itself before it reaches a receptor"],
  ["Receptor blocker","H1 antihistamines","Occupies the receptor as an inverse agonist"]
 ]},
 {title:"Why epinephrine is the drug of choice in anaphylaxis", cols:["Problem","Receptor used","Effect"], rows:[
  ["Bronchoconstriction","Beta-2","Bronchodilation"],
  ["Hypotension","Alpha-1","Vasoconstriction raising the blood pressure"],
  ["Low cardiac output","Beta-1","Increased rate and force"],
  ["What an antihistamine alone does","H1","Eases itch and oedema, does not restore the pressure"]
 ]},
 {title:"Allergic march", cols:["Stage","Condition","Usual age"], rows:[
  ["First","Atopic dermatitis","Infancy"],
  ["Second","Allergic rhinitis","Early childhood"],
  ["Third","Bronchial asthma","Later childhood"]
 ]},
 {title:"Mediators released from the activated mast cell", cols:["Mediator","Main effect","Drug that addresses it"], rows:[
  ["Histamine","Vasodilation, permeability, bronchoconstriction","H1 antihistamine"],
  ["Leukotriene C4 and D4","Bronchoconstriction","Montelukast"],
  ["Prostaglandin D2","Bronchoconstriction and vasodilation","Non-steroidal anti-inflammatory agents"],
  ["Tryptase and chymase","Tissue remodelling","None specific"],
  ["Platelet-activating factor","Permeability and hypotension","None specific"]
 ]},
 {title:"First generation chemical subclasses", cols:["Subclass","Representative drugs"], rows:[
  ["Ethanolamine","Diphenhydramine, dimenhydrinate, carbinoxamine"],
  ["Ethylaminediamine","Pyrilamine, tripelennamine"],
  ["Piperazine","Hydroxyzine, cyclizine, meclizine"],
  ["Alkylamine","Chlorpheniramine, brompheniramine"],
  ["Phenothiazine","Promethazine"],
  ["Piperidine","Cyproheptadine"]
 ]},
 {title:"Second generation drugs", cols:["Subclass","Representative drugs","Route"], rows:[
  ["Piperidine","Loratadine, desloratadine, fexofenadine, bepotastine","Oral"],
  ["Piperazine","Cetirizine, levocetirizine","Oral"],
  ["Phthalazinone","Azelastine","Intranasal and ophthalmic"],
  ["Other topical","Olopatadine, alcaftadine, ketotifen","Ophthalmic"]
 ]},
 {title:"Sedation ranking of the first generation", cols:["Sedation","Drugs"], rows:[
  ["Marked","Dimenhydrinate, diphenhydramine, hydroxyzine, promethazine"],
  ["Moderate","Carbinoxamine, cyproheptadine"],
  ["Slight","Cyclizine, meclizine"]
 ]},
 {title:"First versus second generation", cols:["Feature","First generation","Second generation"], rows:[
  ["Lipophilicity","High","Low"],
  ["Crosses the blood-brain barrier","Readily","Poorly"],
  ["P-glycoprotein substrate","No","Many are"],
  ["Sedation","Marked","Minimal"],
  ["Receptor selectivity","Also muscarinic, alpha-1, serotonin","H1 selective"],
  ["Mast cell stabilization","No","Yes for several agents"],
  ["Anticholinergic effects","Present","Absent"],
  ["Suitable for prolonged use","Less so","Yes"],
  ["Preferred in children and the elderly","No","Yes"],
  ["Use in motion sickness","Yes","No"]
 ]},
 {title:"Representative H1 antagonists, Katzung Table 38.2", cols:["Drug","Trade name","Duration","Sedation","Anti-motion sickness","Anticholinergic"], rows:[
  ["Diphenhydramine","Benadryl","`4` to `6` hours","Marked","Marked","Marked"],
  ["Dimenhydrinate","Dramamine","`4` to `6` hours","Marked","Marked","Marked"],
  ["Carbinoxamine","Clistin","`3` to `4` hours","Moderate","Marked","Marked"],
  ["Hydroxyzine","Atarax","`6` to `24` hours","Marked","Marked","None"],
  ["Cyclizine","Marezine","`4` to `6` hours","Slight","Marked","Slight"],
  ["Meclizine","Antivert","`12` to `24` hours","Slight","Marked","None"],
  ["Chlorpheniramine","Chlor-Trimeton","`4` to `6` hours","Slight","None","Moderate"],
  ["Promethazine","Phenergan","`4` to `6` hours","Marked","Marked","Marked"],
  ["Cyproheptadine","Periactin","`6` to `8` hours","Moderate","None","Moderate"],
  ["Loratadine","Claritin","`24` hours","None","None","None"],
  ["Cetirizine","Zyrtec","`12` to `24` hours","Slight","None","None"],
  ["Fexofenadine","Allegra","`12` to `24` hours","None","None","None"]
 ]},
 {title:"Receptors blocked beyond H1 and their effects", cols:["Receptor","Effect of blockade","Drug most associated"], rows:[
  ["Histamine H1","Sedation and increased appetite","All first generation"],
  ["Muscarinic","Dry mouth, urinary retention, sinus tachycardia","Diphenhydramine"],
  ["Alpha-1 adrenergic","Postural hypotension and dizziness","Promethazine"],
  ["Serotonin 5-HT2A","Increased appetite and weight gain","Cyproheptadine"],
  ["Sodium channel","Local anaesthesia at high dose","Diphenhydramine, promethazine"]
 ]},
 {title:"ABCDU anticholinergic mnemonic", cols:["Letter","Effect"], rows:[
  ["A","Agitation, confusion, hallucination"],
  ["B","Blurring of vision"],
  ["C","Constipation"],
  ["D","Dry mouth"],
  ["U","Urine retention"]
 ]},
 {title:"BC3D2P preparations given with a decongestant", cols:["Letter","Drugs"], rows:[
  ["B","Brompheniramine"],
  ["C","Chlorpheniramine, carbinoxamine, cetirizine"],
  ["D","Diphenhydramine, desloratadine"],
  ["P","Promethazine, phenindamine"]
 ]},
 {title:"DOC KAF mast cell stabilizing antihistamines", cols:["Letter","Drug"], rows:[
  ["D","Desloratadine"],
  ["O","Olopatadine"],
  ["C","Cetirizine"],
  ["K","Ketotifen"],
  ["A","Alcaftadine"],
  ["F","Fexofenadine"]
 ]},
 {title:"Effects of H1 antagonists on the physiological systems, Batch 2028", cols:["System","Effect"], rows:[
  ["Central nervous system","Sedation at therapeutic dose, excitation and seizure at overdose"],
  ["Respiratory","Reduces bronchoconstriction but is not a bronchodilator"],
  ["Cardiovascular","Postural hypotension with promethazine, sinus tachycardia from antimuscarinic action"],
  ["Gastrointestinal","Constipation and reduced secretion"],
  ["Genitourinary","Urinary retention"],
  ["Exocrine glands","Dry mouth and reduced secretions"],
  ["Skin","Suppression of weal and itch"],
  ["Eye","Blurring of vision and mydriasis"]
 ]},
 {title:"Antihistamine effects on immediate hypersensitivity", cols:["Manifestation","Suppressed by an H1 antagonist"], rows:[
  ["Itch","Effectively suppressed"],
  ["Oedema formation","Effectively suppressed"],
  ["Weal","Effectively suppressed"],
  ["Hypotension","Less well antagonized"],
  ["Asthmatic bronchoconstriction","Not blocked"]
 ]},
 {title:"Motion sickness ranking", cols:["Rank","Drug","Note"], rows:[
  ["Strongest","Promethazine","Marked sedation as well"],
  ["Second","Meclizine","Slight sedation, `12` to `24` hour action"],
  ["Third","Diphenhydramine","Marked sedation"],
  ["Not effective","Cetirizine and other second generation","No anticholinergic property"]
 ]},
 {title:"Therapeutic uses by generation", cols:["Use","Generation","Example drugs"], rows:[
  ["Urticaria and pruritus","First","Diphenhydramine, hydroxyzine"],
  ["Allergic rhinitis and conjunctivitis","Second","Loratadine, cetirizine, olopatadine"],
  ["Motion sickness and vertigo","First","Promethazine, meclizine, dimenhydrinate"],
  ["Nausea and vomiting","First","Hydroxyzine, promethazine, diphenhydramine"],
  ["Insomnia","First","Diphenhydramine"],
  ["Anxiety with pruritus","First","Hydroxyzine"],
  ["Appetite stimulation and carcinoid","First","Cyproheptadine"],
  ["Extrapyramidal symptoms","First","Diphenhydramine"]
 ]},
 {title:"Extrapyramidal symptoms suppressed by diphenhydramine", cols:["Syndrome","Features"], rows:[
  ["Acute dystonia","Facial grimacing, upward eye movement, tongue, neck and back spasm, laryngeal spasm"],
  ["Akathisia","Restlessness and an inability to sit still"],
  ["Pseudoparkinsonism","Shuffling gait, pill-rolling tremor, rigidity, masked facies"],
  ["Tardive dyskinesia","Tongue protrusion and rolling, lip smacking, chewing motion"]
 ]},
 {title:"Acute poisoning with a first generation agent", cols:["Feature","Detail"], rows:[
  ["Early phase","Hallucination, excitement, ataxia, incoordination, athetosis, convulsions"],
  ["Peripheral signs","Fixed dilated pupils, flushed face, sinus tachycardia, urinary retention, dry mouth, fever"],
  ["Late phase","Deepening coma with cardiorespiratory collapse"],
  ["Time to death","`2` to `18` hours"],
  ["Antidote","None"],
  ["Treatment","Symptomatic and supportive"]
 ]},
 {title:"Pregnancy and lactation", cols:["Concern","Drugs or advice"], rows:[
  ["Teratogenic risk","Azelastine, hydroxyzine, fexofenadine"],
  ["Risk to the breastfed baby","Drowsiness and irritability from the first generation"],
  ["Preferred in breastfeeding","Loratadine"],
  ["General rule","Second generation agents where a drug is needed"]
 ]},
 {title:"H2 receptor antagonists", cols:["Feature","Detail"], rows:[
  ["Examples","Cimetidine, famotidine"],
  ["Action","Inhibit gastric secretion"],
  ["Receptor coupling blocked","Gs and the cAMP rise driving the proton pump"],
  ["Clinical use","Gastrointestinal disorders such as peptic ulcer and reflux"],
  ["Limitation","Gastrin and acetylcholine still stimulate acid"]
 ]},
 {title:"H3 and H4 antagonists", cols:["Feature","H3 antagonists","H4 antagonists"], rows:[
  ["Named agent","Tiprolisant","Under investigation"],
  ["Receptor role blocked","Presynaptic autoreceptor","Chemotaxis receptor"],
  ["Net effect","More histamine released centrally","Less eosinophil and mast cell recruitment"],
  ["Effects","Wakefulness, better cognition, reduced food intake","Reduced inflammatory infiltration"],
  ["Diseases targeted","Narcolepsy, Parkinson disease, epilepsy, obesity","Chronic inflammatory conditions, asthma"],
  ["Effect on the airway","None, since H3 is confined to the CNS","Direct anti-inflammatory benefit"]
 ]},
 {title:"Histamine versus antihistamine on wakefulness and appetite", cols:["Agent","Wakefulness","Appetite"], rows:[
  ["Histamine","Increased","Decreased"],
  ["Antihistamine","Decreased","Increased"],
  ["H3 antagonist","Increased","Decreased"]
 ]},
 {title:"Drugs and substances that release histamine without antigen", cols:["Agent","Note"], rows:[
  ["Vancomycin","Red Man Syndrome on rapid infusion"],
  ["Morphine and other opioids","Direct degranulation"],
  ["Tubocurarine","Direct degranulation"],
  ["Radiocontrast media","Pseudoallergic reaction"],
  ["Insect and snake venoms","Peptide-mediated degranulation"],
  ["Physical stimuli","Cold, pressure, exercise"]
 ]},
 {title:"Post-lecture answer key", cols:["Question","Answer"], rows:[
  ["`1`. Heavy machine operator with seasonal allergy","Fexofenadine"],
  ["`2`. Mild liver impairment","Fexofenadine"],
  ["`3`. Most likely adverse effect of diphenhydramine","Sedation"],
  ["`4`. Angioneurotic oedema with difficulty breathing","Epinephrine"],
  ["`5`. Breastfeeding mother with allergic rhinitis","Loratadine"],
  ["`6`. Benign prostatic hyperplasia, highest retention risk","Diphenhydramine"],
  ["`7`. Pruritus with generalized anxiety","Hydroxyzine"],
  ["`8`. Allergic conjunctivitis needing a topical stabilizer","Olopatadine"],
  ["`9`. Dry mouth and urinary retention","Muscarinic cholinergic receptor blockade"],
  ["`10`. Elderly with mild neurocognitive disorder","Central anticholinergic worsening of cognition"]
 ]},
 {title:"Shorthand and abbreviations in this trans", cols:["As written","Meaning"], rows:[
  ["Anti-Cholinergic Activity","The trans's hyphenated spelling of anticholinergic activity"],
  ["Anti-Histamine","The trans's hyphenated spelling of antihistamine"],
  ["H1-Receptor Blocker","The trans's hyphenated spelling of H1 receptor blocker"],
  ["Serotonin-Receptor Antagonist","The trans's heading for cyproheptadine, a 5-HT2A blocker"],
  ["alpha-adrenoreceptor","The trans's spelling of the alpha adrenoceptor, blocked only by promethazine"],
  ["CONT.","Continued, marking a slide carried over to the next page"],
  ["OUTLINE","The trans's own contents list, including Neurotransmitters in the CNS"],
  ["Where is stored histamine came from?","The trans's wording of the question on the storage sites"],
  ["Excreted in the urine except","Marks the metabolite list, all urinary except the parent amine"],
  ["Histamine may undergo two conversion process","The trans's wording for the two metabolic routes"],
  ["Better suited when excessive dryness is already present","The trans's note on choosing a second-generation agent"],
  ["Local Anesthesia","The trans's American spelling of local anaesthesia"],
  ["MOA","Mechanism of action"],
  ["SE","Side effect"],
  ["DOC","Drug of choice"],
  ["EPS","Extrapyramidal symptoms"],
  ["SABA","Short-acting beta-2 agonist"],
  ["BBB","Blood-brain barrier"],
  ["CNS","Central nervous system"],
  ["GI","Gastrointestinal"],
  ["IgE","Immunoglobulin E"],
  ["IP3","Inositol trisphosphate"],
  ["DAG","Diacylglycerol"],
  ["cAMP","Cyclic adenosine monophosphate"],
  ["5-HT2A","Serotonin receptor subtype 2A"],
  ["5-HT2c","Serotonin receptor subtype 2c"],
  ["H1, H2, H3, H4","Histamine receptor subtypes `1` to `4`"],
  ["BPH","Benign prostatic hyperplasia"],
  ["OTC","Over the counter"],
  ["P-gp","P-glycoprotein"],
  ["1st gen, 2nd gen","First and second generation"],
  ["Red Man Syndrome","Infusion-related histamine release from vancomycin"],
  ["Triple response of T Lewis","Redness, flare and weal"],
  ["ABCD-U","Agitation, blurring, constipation, dry mouth, urine retention"],
  ["BC3D2P","Brompheniramine, chlorpheniramine group, diphenhydramine group, promethazine group"],
  ["DOC KAF","Desloratadine, olopatadine, cetirizine, ketotifen, alcaftadine, fexofenadine"],
  ["Beer's Criteria","List of medications best avoided in older adults"],
  ["Katzung 16th ed","Basic and Clinical Pharmacology, sixteenth edition"],
  ["Goodman and Gilman pp. 871 to 872","The Pharmacological Basis of Therapeutics, pages cited for Figure No. 16"],
  ["Neozep","A local brand of combined antihistamine and decongestant"],
  ["Batch 2028","A note carried over from the previous batch's trans"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
