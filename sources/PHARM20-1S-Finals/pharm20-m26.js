// PHARM20 1st Sem Finals · M26 Drugs Used in Disorders of Blood Coagulation
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m26", short: "M26 · Drugs Used in Disorders of Blood Coagulation",
  meta: "Module 26 · Dr. Venus Anne Visda · October 22, 2026",
  look: "vivid", sections: [

  {id:"m26-s1", num:"I", title:"Orientation: What This Module Covers", look:"plain", blocks:[
    {t:"prose", text:"**Hemostasis** is the body's regulated way of stopping blood loss from an injured vessel without letting the clot spread far enough to block flow. This module follows that process in its natural order, and at each step names the drugs that act there. **Primary hemostasis** builds the platelet plug and is the target of the **antiplatelet drugs**. **Secondary hemostasis** runs the coagulation cascade and lays down fibrin, and is the target of the **anticoagulants**. **Fibrinolysis** digests the clot once the vessel has healed, and is what the **thrombolytic drugs** accelerate. A last group reverses the whole system for patients who bleed rather than clot."},
    {t:"key", label:"How the trans is organised", items:[
      "**I. Hemostasis**: the four mechanisms of blood coagulation, arterial versus venous thrombi, the ADP pathway and the thromboxane A2 pathway.",
      "**II. Antiplatelet drugs**: aspirin, the thienopyridines (ticlopidine, clopidogrel, prasugrel), ticagrelor, cangrelor, vorapaxar, the glycoprotein IIb/IIIa antagonists and the phosphodiesterase inhibitors.",
      "**III. Secondary hemostasis**: the coagulation factors and the extrinsic, intrinsic and common pathways of the cascade.",
      "**IV. Anticoagulants**: the indirect thrombin inhibitors (unfractionated heparin, low molecular weight heparin, fondaparinux and warfarin), the oral direct factor Xa inhibitors, and the direct thrombin inhibitors.",
      "**V. Fibrinolytic drugs**: streptokinase, urokinase and the recombinant tissue plasminogen activators, with their indications and toxicity.",
      "**VI. Drugs used in bleeding disorders**: vitamin K, aminocaproic acid, tranexamic acid and the orphan drugs.",
      "**VII. Diagnosis**: the opening case worked through to its answer."
    ]},
    {t:"table", title:"The trans legend, mapped to this reviewer's pills", head:["Trans icon","Meaning","Pill used here"], rows:[
      ["Brain","Must Know","{MK}"],
      ["Notepad","Old Transes","{OT}"],
      ["Book","Book","{BK}"],
      ["Star","Highlighted","{HL}"]
    ]},
    {t:"table", title:"Spelling in the trans, and the standard form", head:["As printed in the trans","Standard form","Note"], rows:[
      ["Plasugrel","Prasugrel","The outline and one heading both print it this way."],
      ["Dypiridamole","Dipyridamole","The outline prints Dipyiridamole, the heading Dypiridamole."],
      ["Cimitedine","Cimetidine","Table No. 4, the enzyme inhibitor that raises prothrombin time."],
      ["Ricaroxaban","Rivaroxaban","Table No. 5, in the list of drugs that raise prothrombin time."],
      ["Cryoprecitate","Cryoprecipitate","Table No. 8, the replacement source for fibrinogen."],
      ["Prothombin","Prothrombin","Table No. 8, factor II deficiency state."],
      ["Stuart-Prower defect","Stuart-Prower factor deficiency","Table No. 8, factor X."],
      ["CYP290","CYP2C9","The warfarin pharmacokinetics bullet; CYP2C9 is the enzyme that clears S-warfarin."],
      ["DVY/PE","DVT/PE","Table No. 7, the treatment of venous thromboembolism row."],
      ["y-carboxylation","gamma-carboxylation","The warfarin mechanism bullet."],
      ["1 to 4 patients","1% to 4% of patients","The incidence of heparin-induced thrombocytopenia."],
      ["Glanzmann's Thrombasthenia","Glanzmann thrombasthenia","Both spellings are in use."]
    ]},
    {t:"table", title:"Shorthand and abbreviations used in the trans", head:["As written","What it means"], rows:[
      ["UTZ","Ultrasound"],
      ["LLE","Left lower extremity"],
      ["OPD","Outpatient department"],
      ["CTPA","CT pulmonary angiography, for the location of emboli"],
      ["PCI","Percutaneous coronary intervention; a PCI capable centre is one that can perform it"],
      ["ACS","Acute coronary syndrome"],
      ["SVC syndrome","Superior vena cava syndrome, given as an example of severe deep venous thrombosis"],
      ["AMI","Acute myocardial infarct"],
      ["FFP","Fresh frozen plasma"],
      ["4F PCC","Four-factor prothrombin complex concentrate"],
      ["AHF","Antihemophilic factor, the synonym for factor VIII"],
      ["DDAVP","Desmopressin acetate"],
      ["UFH and HMW","Unfractionated heparin, also written high molecular weight heparin"],
      ["LMWH","Low molecular weight heparin"],
      ["COX-1","Cyclooxygenase-1"],
      ["TXA2","Thromboxane A2"],
      ["cAMP and cGMP","Cyclic AMP and cyclic GMP"],
      ["PAR-1","Protease-activated receptor 1"],
      ["HIT","Heparin-induced thrombocytopenia"],
      ["DOAC","Direct oral anticoagulant"],
      ["NVAF","Non-valvular atrial fibrillation"],
      ["CAD and PAD","Coronary artery disease and peripheral artery disease"],
      ["CV events","Cardiovascular events"],
      ["VTE","Venous thromboembolism"],
      ["DVT and PE","Deep vein thrombosis and pulmonary embolism"],
      ["eGFR and Scr","Estimated glomerular filtration rate and serum creatinine"],
      ["OD, BID, QID","Once daily, twice daily, four times daily"],
      ["q12","Every twelve hours"],
      ["LD","Loading dose"],
      ["SC and IV","Subcutaneous and intravenous"],
      ["PT and INR","Prothrombin time and international normalised ratio"],
      ["aPTT","Activated partial thromboplastin time"],
      ["VKORC1","The gene coding vitamin K epoxide reductase"],
      ["Heparin disaccharide units","Repeating sulfated units that consist of D-glucosamine with L-iduronic acid, and D-glucosamine with D-glucuronic acid"],
      ["RGD","The arginine-glycine-aspartate sequence motif"],
      ["Stuart-Prower","The eponym for factor X, whose deficiency is the Stuart-Prower defect"],
      ["Fibrin-stabilizing factor","Factor XIII, which stabilizes the fibrin clot"],
      ["25 y/o female","A 25 year old female patient, the subject of the opening case"]
    ]},
    {t:"table", title:"The lecturer's Filipino asides, translated", head:["As said in the lecture","What it means"], rows:[
      ["Dumating yung patient sumasaket saket ung calf muscles","A patient comes in whose calf muscles keep hurting"],
      ["Tapos nag venous ultrasound ka","Then you do a venous ultrasound"],
      ["Nag papalatada sila, holding the bricks together","They plaster over, holding the bricks together (the fibrin mesh over the platelet plug)"],
      ["Wala ng mag coconvert ng fibrinogen to fibrin clot","There is nothing left to convert fibrinogen into a fibrin clot"],
      ["Don't usually use it locally, pasadahan pa rin daw sabi ni doc","We do not usually use it here, but the lecturer says to go over it anyway"],
      ["Matagal ung effect niya resulting to mas problematic case","Its effect lasts a long time, which makes the situation more difficult"],
      ["For some reason if need siya i-anticoagulate","If for some reason the patient has to be anticoagulated"]
    ]},
    {t:"note", tone:"teal", title:"Source note", text:"Built from our batch's trans for Module 26, Pharmacology, First Semester, Dr. Venus Anne G. Visda, October 22, 2026. The trans cites notes from the discussion by Dr. Venus Anne G. Visda, Katzung's Basic and Clinical Pharmacology 16th edition chapter 34 on drugs used in disorders of coagulation, the 2019 ESC guidelines on the diagnosis and management of acute pulmonary embolism, and notes from batch 28. Figures keep the trans's own numbering. Figure No. 7 in the trans reuses the same platelet adhesion and activation graphic as Figure No. 2, and both are kept here as printed."}
  ]},

  {id:"m26-s2", num:"II", title:"The Case That Opens the Module", look:"plain", blocks:[
    {t:"case", label:"Case", prompt:"A 25-year-old woman presents with the acute onset of shortness of breath and pleuritic chest pain. She gives a two-day history of a swollen, erythematous left leg. She takes an oral contraceptive, and several relatives on her mother's side have had blood clots. Her vital signs are stable but she is hypoxemic, with an oxygen saturation of `87%` on room air. Her D-dimer is elevated. Ultrasound shows a deep vein thrombosis in the left lower extremity, and chest CT shows pulmonary emboli. What is the diagnosis, and how is she treated?"},
    {t:"figrow", figs:[
      {slot:"m26-n1", caption:"The presenting complaint: acute shortness of breath with pleuritic chest pain."},
      {slot:"m26-n2", caption:"The swollen, erythematous left leg of two days' duration."}
    ]},
    {t:"key", label:"What each finding is pointing at", items:[
      "**Pleuritic chest pain with acute dyspnea** places the problem in the pulmonary vasculature rather than the airways.",
      "**A unilateral swollen, erythematous leg** is the classic surface sign of a deep vein thrombosis, the source of the emboli.",
      "**Oral contraceptive use** is an acquired hypercoagulable state: estrogen raises the hepatic synthesis of clotting factors and lowers protein S.",
      "**A maternal family history of clots** raises the possibility of an inherited thrombophilia layered under the acquired risk.",
      "An oxygen saturation of `87%` on room air with stable blood pressure is hypoxemia without hemodynamic instability, which matters when choosing between thrombolysis and anticoagulation alone.",
      "**An elevated D-dimer** reflects ongoing fibrin breakdown. The trans is explicit that it is a screening test used in the outpatient setting to rule pulmonary embolism out, not to rule it in.",
      "**Ultrasound and chest CT** confirm the clot and locate it. CT pulmonary angiography is for the location of the emboli."
    ]},
    {t:"note", tone:"violet", title:"The answer, given in the trans", text:"Acute pulmonary embolism secondary to deep vein thrombosis, probably secondary to the oral contraceptive use. Section XXXI works through the treatment options the trans gives."}
  ]},

  {id:"m26-s3", num:"III", title:"Hemostasis and Its Four Mechanisms", look:"plain", blocks:[
    {t:"prose", text:"The trans defines **hemostasis** as the finely regulated dynamic process of maintaining the fluidity of the blood, repairing vascular injury and limiting blood loss, while avoiding both vessel occlusion and inadequate perfusion. Every clause in that definition is a constraint the body has to satisfy at once: stop the bleeding quickly, keep the clot where the injury is, and do not block flow anywhere else."},
    {t:"figure", slot:"m26-f1", num:"Figure No. 1", caption:"Mechanisms of blood coagulation: vasoconstriction, primary hemostasis, secondary hemostasis and fibrinolysis, in sequence."},
    {t:"table", title:"The four mechanisms, and what acts on each", head:["Mechanism","What happens","Drug class that targets it"], rows:[
      ["Vasoconstriction","The damaged vessel narrows to slow the blood flow","None directly"],
      ["Primary hemostasis","The platelet plug forms","Antiplatelet drugs"],
      ["Secondary hemostasis","The coagulation cascade produces fibrin, which reinforces and stabilises the platelet plug","Anticoagulants"],
      ["Fibrinolysis","Once the vessel heals, the enzyme plasmin dissolves the clot and normal flow is restored","Thrombolytic drugs promote this"]
    ]},
    {t:"key", label:"Three requirements the body has to meet when a vessel is injured", items:[
      "The body must **stop bleeding quickly**.",
      "**Clot formation must remain localized** to the site of injury.",
      "The clot must not obstruct blood flow elsewhere in the circulation."
    ]},
    {t:"note", tone:"orange", title:"Why this ordering matters for the drugs", text:"Antiplatelet drugs, anticoagulants and thrombolytics each attack a different mechanism, so they are not interchangeable. The arterial clot that antiplatelet drugs are good against is built mostly of platelets; the venous clot that anticoagulants are good against is built mostly of fibrin."}
  ]},

  {id:"m26-s4", num:"IV", title:"When Hemostasis Is Dysregulated", look:"plain", blocks:[
    {t:"key", label:"Causes of dysregulated hemostasis", items:[
      "**Hereditary defects**, such as the inherited factor deficiencies in Section XXX.",
      "**Acquired defects**, for example prolonged immobility after surgery or estrogen therapy.",
      "**Secondary effects of infection or cancer**."
    ]},
    {t:"table", title:"Defects in primary versus secondary hemostasis", head:["Feature","Primary hemostasis defect","Secondary hemostasis defect"], rows:[
      ["Where the bleeding is","Mucocutaneous, at surface sites","Deep tissue and joints"],
      ["Typical sites","Gingiva, skin, heavy menses","Joints, muscle, retroperitoneum"],
      ["Relation to injury","Usually there is an inciting injury","Occurs without an inciting event"],
      ["What is failing","The platelet plug does not form properly","Fibrin is not laid down to stabilise the plug"]
    ]},
    {t:"note", tone:"teal", title:"Reading the bleeding pattern as a clue", text:"The site of bleeding tells you which half of hemostasis is broken before any laboratory result does. Gum bleeding and heavy menses after a minor injury point at platelets or von Willebrand factor; a spontaneous hemarthrosis points at a clotting factor, and hemophilia A and B are the usual culprits."}
  ]},

  {id:"m26-s5", num:"V", title:"Arterial Versus Venous Thrombosis", look:"plain", blocks:[
    {t:"key", label:"Arterial thrombi", items:[
      "**Platelet-rich**, and classically called **white thrombi**.",
      "They form in the high flow rate and high shear force environment of arteries.",
      "**Antiplatelet therapy** often has a central role in their management."
    ]},
    {t:"key", label:"Venous thrombi", items:[
      "**Fibrin-rich with trapped red cells**, and so called **red thrombi**.",
      "They arise from **stasis and coagulation** rather than shear.",
      "**Anticoagulants** have a central role in deep vein thrombosis and pulmonary embolism.",
      "The trans calls pulmonary embolism the **most feared complication**."
    ]},
    {t:"table", title:"Table No. 1 Arterial Thrombosis versus Venous Thrombosis", head:["Feature","Arterial thrombosis","Venous thrombosis"], rows:[
      ["Main driver","Atherosclerotic plaque rupture","Virchow's triad: stasis, endothelial injury, hypercoagulability"],
      ["Clot composition","Platelet-rich, appears white","Fibrin and red cell rich, appears red"],
      ["Typical location","Coronary, cerebral and peripheral arteries","Deep leg veins, and pulmonary arteries from an embolized DVT"],
      ["Consequences","Heart attack, ischemic stroke, limb ischemia","DVT, pulmonary embolism, post-thrombotic syndrome"],
      ["Main treatment","Antiplatelet drugs, thrombolysis, revascularization","Anticoagulation, with DOACs first-line for most patients"]
    ]},
    {t:"note", tone:"violet", title:"Why shear force decides the composition", text:"Under the high shear of an artery, von Willebrand factor unfolds and grips platelets through GPIb, so platelets dominate the growing clot. In a slow-moving vein there is no such shear; instead, stagnant blood lets activated clotting factors accumulate locally, so fibrin dominates and red cells are trapped in the mesh. The composition is what makes an antiplatelet drug the right tool in one bed and an anticoagulant the right tool in the other."}
  ]},

  {id:"m26-s6", num:"VI", title:"The Healthy Endothelium Is Actively Antithrombotic", look:"plain", blocks:[
    {t:"prose", text:"Blood vessels are lined by **endothelial cells**, and the trans stresses that the endothelium is not simply a passive covering. It actively prevents unnecessary clot formation by producing substances that inhibit platelet activation and coagulation."},
    {t:"table", title:"The four endothelial antithrombotic substances", head:["Substance","Second messenger or partner","What it does"], rows:[
      ["Prostacyclin","Raises intracellular cyclic AMP","Inhibits platelet activation and aggregation, and promotes vasodilation"],
      ["Nitric oxide","Raises intracellular cyclic GMP","Inhibits platelet activation and promotes vasodilation"],
      ["Thrombomodulin","Binds thrombin and promotes protein C activation","Activated protein C with protein S inactivates factors Va and VIIIa, preventing excessive coagulation"],
      ["Tissue factor pathway inhibitor","Acts through factor Xa","Inhibits the tissue factor and factor VIIa pathway, helping regulate coagulation"]
    ]},
    {t:"checks", items:[
      {k:"Endothelium healthy and intact", v:"Platelet activation is inhibited and unnecessary clot formation is prevented"},
      {k:"Vessel damaged", v:"The underlying subendothelial matrix becomes exposed, and platelets begin to adhere and activate"}
    ]},
    {t:"ai", title:"See AI explanation: why cAMP and cGMP switch platelets off", items:[
      {p:"The trans states that prostacyclin raises cyclic AMP and nitric oxide raises cyclic GMP, and that both inhibit platelet activation. The step-by-step reasoning below is added here to make the later drug mechanisms, especially the P2Y12 receptor and the phosphodiesterase inhibitors, follow logically."},
      {h:"Cyclic nucleotides are the platelet's brake"},
      {why:[
        {icon:"1", tone:"teal", title:"Raised cyclic AMP keeps calcium low", text:"Cyclic AMP activates protein kinase A, which pumps calcium back into the dense tubular system.", why:"Platelet shape change, granule release and GPIIb/IIIa activation all need a rise in cytosolic calcium, so holding calcium down holds the platelet in its resting disc shape."},
        {icon:"2", tone:"teal", title:"Raised cyclic GMP works in parallel", text:"Nitric oxide activates soluble guanylyl cyclase, raising cyclic GMP and activating protein kinase G.", why:"Protein kinase G phosphorylates the same kind of targets, which is why nitric oxide both relaxes smooth muscle and quietens platelets."},
        {icon:"3", tone:"orange", title:"Anything that lowers cyclic AMP releases the brake", text:"ADP acting at the P2Y12 receptor inhibits adenylyl cyclase, so cyclic AMP falls.", why:"This is exactly the step clopidogrel, prasugrel, ticagrelor and cangrelor block, and it is why the trans describes cyclic AMP as the intracellular brake on platelet activation."},
        {icon:"4", tone:"violet", title:"Blocking the enzyme that destroys cyclic AMP does the same job from the other end", text:"Phosphodiesterase normally breaks cyclic AMP down to AMP.", why:"Dipyridamole and cilostazol inhibit that enzyme, so cyclic AMP accumulates, the brake stays on, and the vessel dilates at the same time."}
      ]}
    ]}
  ]},

  {id:"m26-s7", num:"VII", title:"Primary Hemostasis Step 1: Platelet Adhesion", look:"plain", blocks:[
    {t:"figure", slot:"m26-f2", num:"Figure No. 2", caption:"Platelet adhesion, activation and aggregation in hemostasis, with the ADP and thromboxane A2 pathways and the GPIIb/IIIa receptor."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Vessel injury", sub:"The subendothelial matrix proteins become exposed"},
      {t:"Collagen and von Willebrand factor exposed", sub:"These are the two proteins the trans names"},
      {t:"vWF binds exposed collagen", sub:"It anchors itself to the injured wall"},
      {t:"vWF interacts with GPIb-IX-V", sub:"The platelet receptor complex grips the anchored vWF"},
      {t:"Platelet adhesion", sub:"The platelet is now attached to the injured vessel wall"}
    ]},
    {t:"note", tone:"red", title:"The mnemonic the trans gives", text:"von Willebrand factor plus GPIb equals platelet adhesion. Keep it separate from fibrinogen plus GPIIb/IIIa, which equals platelet aggregation. Adhesion sticks the platelet to the wall; aggregation sticks platelets to each other."},
    {t:"prose", text:"**von Willebrand factor** is the bridge: it helps platelets attach to the injured vessel wall by binding exposed **collagen** on one side and the platelet **GPIb-IX-V receptor complex** on the other. This process is what the trans calls **platelet adhesion**."}
  ]},

  {id:"m26-s8", num:"VIII", title:"Primary Hemostasis Step 2: Platelet Activation", look:"plain", blocks:[
    {t:"prose", text:"After adhering to the injured vessel, platelets become **activated**. Activated platelets undergo conformational or shape changes, release substances that recruit additional platelets, activate nearby platelets, and promote platelet aggregation."},
    {t:"table", title:"The important mediators released by activated platelets", head:["Mediator","What it does"], rows:[
      ["ADP","Promotes platelet activation and recruits additional platelets"],
      ["Thromboxane A2","Promotes platelet activation and aggregation, and causes vasoconstriction"],
      ["Serotonin","Contributes to vasoconstriction"]
    ]},
    {t:"key", label:"Why this becomes self-amplifying", items:[
      "Activated platelets release mediators that recruit and activate more platelets.",
      "This creates a **positive feedback mechanism**, resulting in increased platelet aggregation.",
      "Two of these mediator routes are the ones **targeted by antiplatelet drugs**: the ADP pathway and the thromboxane A2 pathway."
    ]}
  ]},

  {id:"m26-s9", num:"IX", title:"The ADP Pathway and the P2Y12 Receptor", look:"plain", blocks:[
    {t:"flow", style:"vertical", nodes:[
      {t:"ADP binds the P2Y12 receptor", sub:"P2Y12 is a Gi protein-coupled receptor on the platelet"},
      {t:"Adenylyl cyclase is inhibited", sub:"The Gi subunit switches the enzyme off"},
      {t:"Intracellular cyclic AMP falls", sub:"Normally cyclic AMP inhibits platelet activation"},
      {t:"The inhibitory brake is reduced", sub:"Platelet activation increases"},
      {t:"GPIIb/IIIa activation", sub:"ADP and P2Y12 signaling promotes activation of these receptors"},
      {t:"Fibrinogen binding", sub:"Fibrinogen bridges adjacent platelets"},
      {t:"Platelet aggregation", sub:"The primary platelet plug forms"}
    ]},
    {t:"prose", text:"The trans sets this out twice, once as a mechanism and once as a bare sequence. **P2Y12** is a **Gi protein-coupled receptor**, and the Gi designation is the whole point: Gi inhibits adenylyl cyclase, so the second messenger that normally restrains the platelet is removed."},
    {t:"key", label:"The ADP pathway sequence, as the trans lists it", items:[
      "**ADP binds the P2Y12 receptor**.",
      "**Adenylyl cyclase activity falls**.",
      "**Cyclic AMP falls**.",
      "**Platelet activation rises**.",
      "**GPIIb/IIIa activation rises**.",
      "**Fibrinogen binding rises**.",
      "**Platelet aggregation rises**."
    ]},
    {t:"table", title:"Drugs targeting the ADP pathway", head:["Drug","Action at P2Y12","Effect"], rows:[
      ["Clopidogrel","Irreversibly inhibits P2Y12 receptors","Prevents ADP-mediated platelet activation and decreases platelet aggregation"],
      ["Prasugrel","Irreversibly inhibits P2Y12 receptors","Prevents ADP-mediated platelet activation and aggregation"],
      ["Ticagrelor","Reversibly inhibits P2Y12 receptors","Prevents ADP-mediated platelet activation and aggregation"]
    ]}
  ]},

  {id:"m26-s10", num:"X", title:"GPIIb/IIIa Activation and the Primary Platelet Plug", look:"plain", blocks:[
    {t:"key", label:"How aggregation is completed", items:[
      "ADP and P2Y12 signaling promotes activation of GPIIb/IIIa receptors.",
      "**Activated GPIIb/IIIa receptors bind fibrinogen**.",
      "**Fibrinogen acts as a bridge** between adjacent platelets.",
      "**This promotes platelet aggregation**.",
      "**Platelets become connected**, forming the primary platelet plug."
    ]},
    {t:"note", tone:"violet", title:"Two receptors, two different jobs", text:"GPIb-IX-V binds von Willebrand factor and sticks the platelet to the wall. GPIIb/IIIa binds fibrinogen and sticks platelets to one another. The congenital absence of GPIIb/IIIa is Glanzmann thrombasthenia, which Section XVI returns to, and it produces a bleeding disorder because platelets can adhere but cannot aggregate."}
  ]},

  {id:"m26-s11", num:"XI", title:"The Thromboxane A2 Pathway", look:"plain", blocks:[
    {t:"prose", text:"**Thromboxane A2** amplifies platelet activation and promotes platelet aggregation. It is made inside the activated platelet itself, from the fatty acids of its own membrane, which is why a drug that blocks one enzyme in that chain can switch the pathway off for the platelet's whole life."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Membrane phospholipids", sub:"The starting material, in the platelet membrane"},
      {t:"Phospholipase A2", sub:"Releases arachidonic acid from the membrane phospholipids"},
      {t:"Arachidonic acid", sub:"The substrate for the next enzyme"},
      {t:"Cyclooxygenase-1", sub:"Converts arachidonic acid into prostaglandin intermediates"},
      {t:"Prostaglandin intermediates", sub:"Converted onwards by the next enzyme"},
      {t:"Thromboxane synthase", sub:"Converts the intermediates into thromboxane A2"},
      {t:"Thromboxane A2", sub:"The amplifying mediator"}
    ]},
    {t:"key", label:"Functions of thromboxane A2", items:[
      "**Amplifies platelet activation**.",
      "**Promotes platelet aggregation**.",
      "**Causes vasoconstriction**.",
      "**Recruits additional platelets** and activates more platelets at the injured site.",
      "Helps form and strengthen the primary platelet plug."
    ]},
    {t:"table", title:"Aspirin, the drug targeting the thromboxane pathway", head:["Point","Detail"], rows:[
      ["What it is","Acetylsalicylic acid"],
      ["Action","Irreversibly inhibits cyclooxygenase-1 in platelets"],
      ["Immediate consequence","Decreases thromboxane A2 production"],
      ["Downstream result","Less platelet activation, less recruitment of additional platelets, less platelet aggregation"],
      ["Duration","The antiplatelet effect persists throughout the platelet lifespan, roughly `7` to `10` days"],
      ["Why it lasts that long","Platelets cannot synthesise new cyclooxygenase-1"]
    ]},
    {t:"ai", title:"See AI explanation: why irreversible inhibition of an anucleate cell lasts a week", items:[
      {p:"The trans states that aspirin's effect lasts the platelet's lifespan because platelets cannot make new COX-1. The reasoning below is added here to explain the clinical consequences that follow from that single fact."},
      {h:"One acetylation, one platelet, ten days"},
      {why:[
        {icon:"1", tone:"violet", title:"Aspirin acetylates a serine in the COX-1 active site", text:"The bond is covalent, so the enzyme is permanently out of action.", why:"A reversible inhibitor would wash out as plasma levels fall; a covalent one does not, so the enzyme stays dead even after the drug is cleared."},
        {icon:"2", tone:"orange", title:"A platelet has no nucleus", text:"It cannot transcribe new COX-1 messenger RNA, so it cannot replace the enzyme.", why:"The endothelium can, which is why low-dose aspirin suppresses platelet thromboxane far more than it suppresses endothelial prostacyclin."},
        {icon:"3", tone:"teal", title:"Recovery depends on new platelets from the marrow", text:"Roughly one tenth of the platelet pool is replaced each day.", why:"This is why the trans gives a `7` to `10` day effect, and why elective surgery is commonly planned about a week after the last dose."},
        {icon:"4", tone:"red", title:"The same logic sets the bleeding risk", text:"There is no antidote that restores COX-1 activity.", why:"Reversal means waiting for new platelets or transfusing them, which is why aspirin is held before high-bleeding-risk procedures rather than reversed."}
      ]}
    ]}
  ]},

  {id:"m26-s12", num:"XII", title:"Antiplatelet Drugs: Aspirin in Clinical Use", look:"plain", blocks:[
    {t:"prose", text:"**Aspirin** inhibits the synthesis of thromboxane A2 by **irreversible acetylation** of the enzyme cyclooxygenase. This interferes with platelet aggregation in vitro and prolongs the bleeding time in vivo."},
    {t:"table", title:"Aspirin indications, as the trans gives them", head:["Setting","Who it is for"], rows:[
      ["Primary prophylaxis","Adults `40` to `70` years old with a high risk of atherosclerotic cardiovascular disease and a low bleeding risk"],
      ["Secondary prevention","Patients with a history of vascular events, to prevent further vascular events"]
    ]},
    {t:"key", label:"Aspirin resistance", items:[
      "Defined as recurrent thrombosis while on antiplatelet therapy in a compliant patient.",
      "The trans gives an incidence of `5%` to `75%`, the same wide range it quotes for clopidogrel resistance.",
      "The word **compliant** does the work in the definition: non-adherence has to be excluded before resistance can be called."
    ]},
    {t:"note", tone:"orange", title:"Why the age window for primary prophylaxis", text:"Below `40` the absolute risk of an atherosclerotic event is usually too low for aspirin's bleeding risk to be worth it, and above `70` the bleeding risk itself climbs steeply. The benefit and the harm cross over outside that window, which is why the trans attaches both an age band and a low bleeding risk to the primary prophylaxis indication but attaches neither to secondary prevention."}
  ]},

  {id:"m26-s13", num:"XIII", title:"The Thienopyridines: Ticlopidine, Clopidogrel and Prasugrel", look:"plain", blocks:[
    {t:"key", label:"What defines the class", items:[
      "They **irreversibly block the ADP P2Y12 receptor** on platelets.",
      "They have **no effect on prostaglandin metabolism**, which is what separates them from aspirin."
    ]},
    {t:"table", title:"Ticlopidine", head:["Point","Detail"], rows:[
      ["Indication","Prevention of stroke in patients with a history of transient ischemic attack or thrombotic stroke"],
      ["Second indication","With aspirin, for prevention of coronary stent thrombosis in patients intolerant of or failing aspirin therapy"],
      ["Adverse effects","Nausea, dyspepsia, diarrhea, hemorrhage, leukopenia, thrombotic thrombocytopenic purpura"],
      ["Dose","`250 mg` once daily"]
    ]},
    {t:"table", title:"Clopidogrel", head:["Point","Detail"], rows:[
      ["Indications","Acute coronary syndrome in combination with aspirin, stroke, and established peripheral artery disease"],
      ["Why preferred over ticlopidine","Fewer side effects and a simpler dosing requirement"],
      ["Dose in acute coronary syndrome","`300 mg` loading dose then `75 mg` daily, with aspirin `75` to `325 mg` daily"],
      ["Dose in stroke and peripheral artery disease","`75 mg` once daily"],
      ["Onset","Dose-dependent antithrombotic effect, with `80%` of platelet inhibition within `5 hours` of a `300 mg` oral loading dose"],
      ["Duration","Antiplatelet effect lasts `7` to `10` days"],
      ["Activation","A prodrug requiring activation by the cytochrome P450 isoform CYP2C19"],
      ["Interaction caution","Use with caution alongside drugs that impair CYP2C19, for example omeprazole"],
      ["Resistance","Recurrent thrombosis on therapy in `5%` to `75%` of patients"]
    ]},
    {t:"table", title:"Prasugrel", head:["Point","Detail"], rows:[
      ["Indication","Acute coronary syndrome in combination with aspirin"],
      ["Dose","`60 mg` loading dose then `10 mg` once daily, with aspirin"],
      ["Potency","More potent than clopidogrel in reducing major adverse cardiovascular events"],
      ["Trade-off","Increased major and minor bleeding"],
      ["Contraindication","A history of transient ischemic attack or stroke"],
      ["Metabolism","No cytochrome P450 interactions"]
    ]},
    {t:"note", tone:"red", title:"The prasugrel contraindication is the exam point", text:"Clopidogrel is indicated in stroke; prasugrel is contraindicated after a transient ischemic attack or stroke. Two drugs at the same receptor part company on exactly this point, because prasugrel's greater potency translates into intracranial bleeding in patients whose cerebral vessels have already shown themselves to be fragile."},
    {t:"ai", title:"See AI explanation: why clopidogrel needs CYP2C19 and prasugrel does not", items:[
      {p:"The trans states that clopidogrel is a prodrug activated by CYP2C19 and that prasugrel has no cytochrome P450 interactions. The reasoning below is added here to explain why the same chemical class behaves so differently."},
      {h:"Two activation routes, two reliability profiles"},
      {why:[
        {icon:"1", tone:"orange", title:"Clopidogrel needs two hepatic oxidation steps", text:"Only a small fraction of an absorbed dose reaches the active thiol metabolite, and CYP2C19 performs a step in both oxidations.", why:"Anything that reduces CYP2C19 activity, whether a loss-of-function genotype or a proton pump inhibitor such as omeprazole, reduces the amount of active drug formed, which is one explanation for the resistance the trans describes."},
        {icon:"2", tone:"teal", title:"Prasugrel is hydrolysed by plasma and intestinal esterases first", text:"That first step is not cytochrome-dependent, and the single oxidation that follows is handled by several enzymes.", why:"Activation is therefore faster and far less variable between patients, which is why prasugrel inhibits platelets more consistently and more deeply."},
        {icon:"3", tone:"red", title:"More consistent inhibition means more bleeding", text:"The same reliability that lowers the rate of stent thrombosis raises the rate of major and minor bleeding.", why:"This is the direct mechanistic reason for the contraindication after stroke or transient ischemic attack."}
      ]}
    ]}
  ]},

  {id:"m26-s14", num:"XIV", title:"Ticagrelor, Cangrelor and Vorapaxar", look:"plain", blocks:[
    {t:"table", title:"Ticagrelor", head:["Point","Detail"], rows:[
      ["Class","A newer type of ADP inhibitor, and the one P2Y12 blocker the trans calls reversible"],
      ["Indication","Acute coronary syndrome in combination with aspirin"],
      ["Dose","`180 mg` loading dose then `90 mg` twice daily"],
      ["Potency","More potent than clopidogrel"],
      ["Trade-off","Increased bleeding risk"]
    ]},
    {t:"table", title:"Cangrelor", head:["Point","Detail"], rows:[
      ["Route","Parenteral, approved for intravenous use"],
      ["Indication","Coronary interventions in patients without previous ADP P2Y12 inhibitor therapy"],
      ["Where it fits","It covers the gap in the catheterisation laboratory when an oral agent has not yet been loaded or cannot be absorbed"]
    ]},
    {t:"table", title:"Vorapaxar", head:["Point","Detail"], rows:[
      ["Mechanism","Platelet protease-activated receptor 1 antagonist, a target outside both the ADP and thromboxane pathways"],
      ["Indication","Reduction of recurrent events in patients with a history of myocardial infarction or peripheral arterial disease"],
      ["Half life","Long, with `50%` inhibition of platelet aggregation still present `1 month` after therapy stops"],
      ["Dose","`2.08 mg` once daily"],
      ["Peak","`1` to `2 hours`"]
    ]},
    {t:"note", tone:"orange", title:"Why a one-month tail matters", text:"Vorapaxar's inhibition persists for about a month after the last dose, so it cannot be stopped in time for urgent surgery and there is no reversal agent. The lecturer makes the same point in Section XXIII about fondaparinux: a long half-life is an advantage for convenience and a liability the moment the patient bleeds."},
    {t:"key", label:"The four receptor targets on a platelet, side by side", items:[
      "**GPIb-IX-V** binds von Willebrand factor and mediates adhesion; no drug in this module targets it.",
      "**P2Y12** binds ADP; blocked by clopidogrel, prasugrel, ticagrelor and cangrelor.",
      "**PAR-1** binds thrombin; blocked by vorapaxar.",
      "**GPIIb/IIIa** binds fibrinogen and mediates aggregation; blocked by abciximab, eptifibatide and tirofiban."
    ]}
  ]},

  {id:"m26-s15", num:"XV", title:"Glycoprotein IIb/IIIa Antagonists", look:"plain", blocks:[
    {t:"key", label:"The class", items:[
      "They bind to glycoprotein IIb/IIIa on the platelet surface and prevent the binding of fibrinogen to activated platelets.",
      "**Glanzmann thrombasthenia** is the bleeding disorder caused by a lack of this receptor, and is the natural experiment these drugs imitate.",
      "They are used in **acute coronary syndrome for percutaneous coronary intervention**, in combination with aspirin and heparin."
    ]},
    {t:"table", title:"The three agents", head:["Drug","What it is","Notes"], rows:[
      ["Abciximab","The first agent approved in this class, a chimeric monoclonal antibody","It carries a non-RGD motif, unlike the other two"],
      ["Eptifibatide","A cyclic peptide derived from rattlesnake venom","Contains the RGD motif; short half life, given by continuous infusion"],
      ["Tirofiban","A peptidomimetic inhibitor","Contains the RGD sequence motif; short half life, given by continuous infusion"]
    ]},
    {t:"note", tone:"teal", title:"What the lecturer said in practice", text:"These can be used in acute coronary syndrome, and for those undergoing angioplasty in combination with aspirin and heparin. Locally, tirofiban is the one usually used. The drug is injected into the vessel supplying the artery and is given by continuous infusion."},
    {t:"prose", text:"**RGD** stands for the arginine-glycine-aspartate sequence, the short peptide motif that fibrinogen and other adhesive proteins use to dock onto GPIIb/IIIa. Eptifibatide and tirofiban work by presenting a counterfeit RGD motif that occupies the site; abciximab instead covers the receptor with an antibody fragment, which is why the trans flags it as the non-RGD member of the class."}
  ]},

  {id:"m26-s16", num:"XVI", title:"Antiplatelet Drugs: The Phosphodiesterase Inhibitors", look:"plain", blocks:[
    {t:"flow", style:"vertical", nodes:[
      {t:"Cyclic AMP is the intracellular brake", sub:"When cyclic AMP levels rise, platelet activation and aggregation are inhibited"},
      {t:"Phosphodiesterase breaks cyclic AMP down", sub:"It converts cyclic AMP into AMP, releasing the brake"},
      {t:"A PDE inhibitor blocks that breakdown", sub:"Cyclic AMP degradation is inhibited"},
      {t:"Cyclic AMP levels rise", sub:"Platelet activation falls"},
      {t:"Vasodilation as well", sub:"The same rise relaxes vascular smooth muscle"}
    ]},
    {t:"table", title:"Dipyridamole", head:["Point","Detail"], rows:[
      ["What it is","A vasodilator that inhibits platelet function"],
      ["Mechanism","Inhibits adenosine uptake and cyclic GMP phosphodiesterase activity"],
      ["Effect alone","Little or no beneficial effect"],
      ["Use with aspirin","To prevent cerebrovascular ischemia"],
      ["Use with warfarin","Primary prophylaxis of thromboemboli in patients with prosthetic heart valves"]
    ]},
    {t:"table", title:"Cilostazol", head:["Point","Detail"], rows:[
      ["Mechanism","A phosphodiesterase inhibitor that promotes vasodilation and inhibits platelet aggregation"],
      ["How often it is used","More commonly used in clinics than dipyridamole"],
      ["Main use","Intermittent claudication in peripheral artery disease"],
      ["Contraindication","It cannot be used in patients with heart failure"]
    ]},
    {t:"note", tone:"red", title:"What the lecturer said about cilostazol", text:"A patient comes in whose calf muscles keep hurting. You do a venous ultrasound, there is peripheral artery disease, and you can use this one to decrease the intermittent claudication. However, it cannot be used in patients with heart failure."}
  ]},

  {id:"m26-s17", num:"XVII", title:"Secondary Hemostasis: Why a Platelet Plug Is Not Enough", look:"plain", blocks:[
    {t:"figure", slot:"m26-f3", num:"Figure No. 3", caption:"Secondary hemostasis: the coagulation cascade converging on thrombin and fibrin, downstream of the platelet plug."},
    {t:"key", label:"The problem secondary hemostasis solves", items:[
      "**A platelet plug has already formed** in primary hemostasis.",
      "It is not strong enough to withstand the pressure of the circulating blood.",
      "The cascade therefore lays down **fibrin** to reinforce and stabilise it."
    ]},
    {t:"note", tone:"teal", title:"The lecturer's brick wall analogy", text:"Imagine the platelet plug is a pile of bricks. When the bricks sit next to each other, that is platelet adhesion. In between there is fibrinogen, like the cement, which causes aggregation. Then they plaster over it, holding the bricks together and creating a stable clot, which is the fibrin-stabilised clot."}
  ]},

  {id:"m26-s18", num:"XVIII", title:"The Coagulation Factors", look:"plain", blocks:[
    {t:"table", title:"Table No. 2 Coagulation Factors", head:["Factor","Common synonym","Target for the action of"], rows:[
      ["I","Fibrinogen","None listed"],
      ["II","Prothrombin","Heparin and dabigatran act on IIa; warfarin blocks its synthesis"],
      ["III","Tissue thromboplastin","None listed"],
      ["IV","Calcium","None listed"],
      ["V","Proaccelerin","None listed"],
      ["VII","Proconvertin","Warfarin blocks its synthesis"],
      ["VIII","Antihemophilic factor","None listed"],
      ["IX","Christmas factor, plasma thromboplastin component","Warfarin blocks its synthesis"],
      ["X","Stuart Prower factor","Heparin, rivaroxaban, apixaban and edoxaban act on Xa; warfarin blocks its synthesis"],
      ["XI","Plasma thromboplastin antecedent","None listed"],
      ["XII","Hageman factor","None listed"],
      ["XIII","Fibrin stabilizing factor","None listed"],
      ["Protein C and S","None","Warfarin blocks their synthesis"],
      ["Plasminogen","None","Thrombolytic enzymes and aminocaproic acid"]
    ]},
    {t:"key", label:"Reading the third column as a drug map", items:[
      "**Warfarin** appears beside II, VII, IX, X and proteins C and S, because it blocks the synthesis of exactly those six.",
      "**Heparin** appears beside both II and X, because antithrombin inactivates several proteases at once.",
      "**Dabigatran** appears only beside IIa, because it binds thrombin directly.",
      "**Rivaroxaban, apixaban and edoxaban** appear only beside Xa, the single step they occupy.",
      "**Aminocaproic acid** appears beside plasminogen, on the opposite side of the balance: it stops clot breakdown rather than clot formation."
    ]},
    {t:"note", tone:"orange", title:"There is no factor VI", text:"Factor VI was removed from the numbering when it turned out to be activated factor V rather than a separate protein, which is why Table No. 2 steps from V straight to VII."}
  ]},

  {id:"m26-s19", num:"XIX", title:"The Blood Coagulation Cascade", look:"plain", blocks:[
    {t:"figure", slot:"m26-f4", num:"Figure No. 4", caption:"The coagulation cascade: the intrinsic pathway measured by PTT, the extrinsic pathway measured by PT, and the common pathway ending in the fibrin clot."},
    {t:"key", label:"What the cascade is doing", items:[
      "It is **a series of enzyme activations** with the ultimate goal of converting fibrinogen into a stable fibrin clot.",
      "At each step, **a clotting factor zymogen undergoes limited proteolysis** and becomes an active protease, for example XII to XIIa and XI to XIa.",
      "**Surface contact** route: `12` then `11` then `9` then `8` then `10`.",
      "**Tissue damage** route: `7` then `10`.",
      "**Common** route: `10` then `5` then `2` then `1` then `13`."
    ]},
    {t:"table", title:"The three pathways side by side", head:["Pathway","What triggers it","Key steps","Laboratory test"], rows:[
      ["Extrinsic","Tissue factor III becomes exposed after vascular injury","Tissue factor plus factor VIIa forms the tissue factor VIIa complex, which activates factor X to Xa","Prothrombin time"],
      ["Intrinsic","Any contact with the surface of the blood vessel","Factor IXa with VIIIa forms the tenase complex, converting factor X to Xa","Partial thromboplastin time"],
      ["Common","Reached once factor X is activated","Xa complexes with factor Va, prothrombin becomes thrombin, thrombin converts fibrinogen to fibrin, and factor XIII stabilises it","Both"]
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Factor X becomes Xa", sub:"Reached from either the extrinsic or the intrinsic pathway"},
      {t:"Xa complexes with factor Va", sub:"The prothrombinase complex"},
      {t:"Prothrombin becomes thrombin", sub:"Thrombin is factor IIa, the central enzyme"},
      {t:"Fibrinogen becomes fibrin", sub:"Thrombin performs this conversion"},
      {t:"Factor XIII cross-links the fibrin", sub:"The fibrin-stabilizing factor gives the stable fibrin clot"}
    ]},
    {t:"prose", text:"**Thrombin**, or factor IIa, is described by the trans as the central enzyme of the cascade. Every anticoagulant in this module is positioned relative to it: the oral factor Xa inhibitors act just upstream, the direct thrombin inhibitors act on thrombin itself, heparin acts through antithrombin on thrombin and several other proteases at once, and warfarin acts further back still, on the hepatic synthesis of the precursors."}
  ]},

  {id:"m26-s20", num:"XX", title:"Basic Pharmacology of the Anticoagulant Drugs: The Map", look:"plain", blocks:[
    {t:"table", title:"The three anticoagulant classes", head:["Class","Members","Where they act"], rows:[
      ["Indirect thrombin inhibitors","Unfractionated heparin, low molecular weight heparin, fondaparinux, and warfarin as the trans groups it","Heparins act via antithrombin, which inactivates proteases IIa, IXa, Xa, XIa and XIIa, inhibiting the cascade at multiple levels"],
      ["Oral direct factor Xa inhibitors","Rivaroxaban, apixaban, edoxaban, betrixaban","They inhibit factor Xa and halt the cascade at that level, decreasing thrombin generation"],
      ["Direct thrombin inhibitors","Parenteral: hirudin and lepirudin, bivalirudin, argatroban. Oral: dabigatran","They block thrombin directly, reducing fibrin formation and thrombin-mediated platelet activation and amplification"]
    ]},
    {t:"note", tone:"red", title:"Where warfarin really belongs", text:"The trans lists warfarin under indirect thrombin inhibitors in one place and then corrects itself in the margin notes: warfarin is not an indirect thrombin inhibitor. It is a vitamin K antagonist that blocks hepatic gamma-carboxylation and does not act through antithrombin. The correction in the margin is the version to carry into an exam."},
    {t:"key", label:"The lecturer's summary of how anticoagulants work", items:[
      "**Apixaban, rivaroxaban, betrixaban and edoxaban** inhibit factor Xa and halt the cascade at that level.",
      "Acting there **decreases thrombin generation**, so there is nothing left to convert fibrinogen into a fibrin clot.",
      "**Dabigatran, bivalirudin and argatroban** block thrombin directly, reducing fibrin formation and thrombin-mediated platelet activation and amplification.",
      "**Heparin and low molecular weight heparin** act via antithrombin, which inactivates the activated factors IIa, IXa, Xa and XIIa, inhibiting the cascade at multiple levels.",
      "**Warfarin** inhibits vitamin K epoxide reductase and reduces the functional synthesis of factors II, VII, IX and X, remembered as `1972`, plus proteins C and S."
    ]},
    {t:"note", tone:"teal", title:"A note from the trans", text:"The lecturer skipped the overview list in the lecture itself because the same material had already been discussed earlier in the session."}
  ]},

  {id:"m26-s21", num:"XXI", title:"Indirect Thrombin Inhibitors and Unfractionated Heparin", look:"plain", blocks:[
    {t:"key", label:"Why the class is called indirect", items:[
      "The members are unfractionated heparin, low molecular weight heparin and fondaparinux.",
      "They are indirect because their antithrombotic effect is exerted by their interaction with antithrombin, not by binding a clotting factor themselves.",
      "**Antithrombin** is an endogenous anticoagulant of the serine protease inhibitor family, which inactivates the proteases IIa, IXa, Xa, XIa and XIIa.",
      "These drugs bind antithrombin and enhance the inactivation of factor Xa.",
      "Their catalytic action is **about `1000`-fold**, and they are potent because they act at multiple levels."
    ]},
    {t:"figure", slot:"m26-f5", num:"Figure No. 5", caption:"Mechanism of action of the heparins: unfractionated heparin bridges antithrombin to thrombin, while low molecular weight heparin acts mainly on factor Xa."},
    {t:"table", title:"Unfractionated heparin", head:["Point","Detail"], rows:[
      ["Mechanism","Biologic activity depends on antithrombin, whose inhibition of clotting proteases heparin accelerates about `1000`-fold"],
      ["Catalytic role","It functions as a cofactor for the antithrombin and protease reaction without being consumed"],
      ["Structure","It consists of repeating sulfated disaccharide units. Each unit is composed of a glucosamine sugar paired with either an iduronic acid or a glucuronic acid residue, written in the trans as D glucosamine L Iduronic acid and D glucosamine D glucuronic acid"],
      ["Indications","Venous thromboembolic disease, arterial thrombosis, and prevention of thrombosis in arterial or cardiac surgery, usually in acute conditions"],
      ["Monitoring","Activated partial thromboplastin time, protamine titration, or anti-Xa units"],
      ["Practical note on monitoring","Protamine titration and anti-Xa units are not available in hospitals locally, so aPTT is what is used"],
      ["Dose","`80` to `100 units/kg` loading dose, then `15` to `22 units/kg` by continuous infusion"],
      ["Protocol","Every hospital has a heparin infusion protocol that adjusts the rate each time an aPTT result falls out of range"],
      ["Therapeutic range","aPTT `1.5` to `2.5` times baseline, or protamine titration `0.2` to `0.4 unit/mL`, or anti-Xa units `0.3` to `0.7 unit/mL`"],
      ["Reversal","Protamine sulfate `1 mg` intravenously for every `100 units` of heparin"]
    ]},
    {t:"key", label:"Toxicity of unfractionated heparin", items:[
      "**Bleeding**.",
      "**Heparin-induced thrombocytopenia**, the one the trans calls it notorious for.",
      "**Reversible alopecia**.",
      "**Allergy**.",
      "**Osteoporosis and spontaneous fractures**.",
      "**Mineralocorticoid deficiency**."
    ]},
    {t:"table", title:"Heparin-induced thrombocytopenia", head:["Point","Detail"], rows:[
      ["What it is","A systemic hypercoagulable state"],
      ["Frequency","Occurs in about `1%` to `4%` of patients"],
      ["How it shows","A fall in platelet count after `3` to `5` days of starting heparin, with no other identifiable cause for the thrombocytopenia"],
      ["The paradox","Despite the low platelet count the patient clots rather than bleeds, which is why the drugs of choice become argatroban or bivalirudin"]
    ]},
    {t:"key", label:"Contraindications to unfractionated heparin", items:[
      "**Heparin-induced thrombocytopenia** and **hypersensitivity** to the drug.",
      "**Active bleeding, hemophilia, significant thrombocytopenia and purpura**.",
      "**Severe hypertensive intracranial hemorrhage** and **infective endocarditis**.",
      "**Active tuberculous ulcers**, **threatened abortion**, **visceral carcinoma** and **advanced hepatic disease**.",
      "Recent surgery in the brain, spinal cord or eye, and **lumbar puncture or regional anesthetic block**."
    ]}
  ]},

  {id:"m26-s22", num:"XXII", title:"Low Molecular Weight Heparin and Fondaparinux", look:"plain", blocks:[
    {t:"table", title:"Low molecular weight heparin", head:["Point","Detail"], rows:[
      ["Members","Enoxaparin, dalteparin, tinzaparin"],
      ["Mechanism","Inhibits factor X but has less effect on thrombin than unfractionated heparin"],
      ["Efficacy","Equal efficacy with unfractionated heparin"],
      ["Advantages","Increased bioavailability from the subcutaneous site of injection, and less frequent dosing"],
      ["Monitoring","Not needed, except in renal insufficiency, obesity and pregnancy"],
      ["Heparin-induced thrombocytopenia","Lower incidence than with unfractionated heparin"],
      ["Therapeutic dose","`1 mg/kg` subcutaneously every `12 hours`"],
      ["Prophylactic dose","`30 mg` twice daily or `40 mg` once daily subcutaneously, adjusted for renal function and body weight"]
    ]},
    {t:"table", title:"Dalteparin dosing, given separately in the trans", head:["Indication","Dose"], rows:[
      ["Venous disease","`200 units/kg` once daily"],
      ["Acute coronary syndrome","`120 units/kg` every `12 hours`"],
      ["Prophylaxis","`5000 units` subcutaneously once daily"],
      ["Local practice","Not usually used here, but the lecturer went over it anyway"]
    ]},
    {t:"table", title:"Fondaparinux", head:["Point","Detail"], rows:[
      ["Mechanism","Binds antithrombin with high specificity, giving efficient inactivation of factor Xa"],
      ["Half life","Long, at `15 hours`, and given once daily subcutaneously"],
      ["Indications","Prevention and treatment of venous thromboembolism"],
      ["Heparin-induced thrombocytopenia","No cross reaction with pathologic HIT"],
      ["Reversal","Protamine is not effective in reversing its activity"]
    ]},
    {t:"note", tone:"orange", title:"What the lecturer said about long half lives", text:"Sometimes you do not want a drug to have a long half life, because once you need to stop it, or the patient develops a bleeding problem, the effect lasts a long time and the situation becomes more difficult. This is why short half life agents are preferred."},
    {t:"ai", title:"See AI explanation: why chain length decides whether a heparin hits thrombin", items:[
      {p:"The trans states that low molecular weight heparin inhibits factor X but has less effect on thrombin than unfractionated heparin, and that protamine does not reverse fondaparinux. The reasoning below is added here to connect those two facts to one structural idea."},
      {h:"A bridge versus a wedge"},
      {why:[
        {icon:"1", tone:"teal", title:"Inactivating factor Xa needs only the pentasaccharide", text:"A five-sugar sequence binds antithrombin and changes its shape so that it traps Xa.", why:"Every member of the family carries that pentasaccharide, which is why they all inhibit Xa, fondaparinux being the isolated pentasaccharide itself."},
        {icon:"2", tone:"orange", title:"Inactivating thrombin needs a long enough chain to bridge both proteins", text:"Antithrombin and thrombin must be held together on the same heparin molecule, which takes roughly eighteen sugar units or more.", why:"Unfractionated heparin has such chains, low molecular weight heparin mostly does not, and fondaparinux never does, which is exactly the gradient of anti-thrombin activity the trans describes."},
        {icon:"3", tone:"violet", title:"The same chain length decides monitoring", text:"Unfractionated heparin's effect on thrombin is what the aPTT measures.", why:"Low molecular weight heparin barely moves the aPTT, so it is monitored, where monitoring is needed at all, by anti-Xa levels instead."},
        {icon:"4", tone:"red", title:"And it decides reversal", text:"Protamine is a positively charged protein that neutralises long, highly negatively charged heparin chains.", why:"There is too little charge on a pentasaccharide for protamine to grip, which is why the trans says protamine does not reverse fondaparinux."}
      ]}
    ]}
  ]},

  {id:"m26-s23", num:"XXIII", title:"Warfarin: Mechanism and Onset", look:"plain", blocks:[
    {t:"key", label:"Mechanism of action", items:[
      "It **blocks the gamma-carboxylation of glutamate residues** in prothrombin and factors VII, IX and X, and in proteins C and S.",
      "It **inhibits vitamin K epoxide reductase**, the enzyme coded by VKORC1, preventing the reduction of vitamin K epoxide back to active vitamin K."
    ]},
    {t:"table", title:"Warfarin pharmacokinetic properties", head:["Property","Detail"], rows:[
      ["Formulation","Generally administered as the sodium salt, with `100%` oral bioavailability"],
      ["Protein binding","Highly bound to plasma albumin, giving a small volume of distribution, a long half life of `36 hours`, and no urinary excretion of unchanged drug"],
      ["Stereochemistry","Equal amounts of S-warfarin, which is `4` times more potent, and R-warfarin"],
      ["Pregnancy","Crosses the placenta and is contraindicated in pregnancy, especially the first trimester"]
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Warfarin started", sub:"Clotting factors already in the circulation are unaffected"},
      {t:"Protein C and factor VII fall first", sub:"Both have short half lives"},
      {t:"Transient hypercoagulable state", sub:"The anticoagulant protein C is gone before the procoagulants are"},
      {t:"Heparin bridging", sub:"Needed in an active hypercoagulable state to cover this window"},
      {t:"Procoagulant factors fall", sub:"Full anticoagulation is reached in `5` to `7` days"}
    ]},
    {t:"prose", text:"The trans gives an `8` to `12 hour` delay in onset of action leading to a transient hypercoagulable state, and this is the reason for heparin bridging. The early effect is a fall in the anticoagulant **protein C** and in the procoagulant **factor VII**; the late effect is the fall in the remaining procoagulants, giving full anticoagulation in `5` to `7` days."},
    {t:"table", title:"Table No. 3 Half-Life of Circulating Clotting Factors Affected by Warfarin", head:["Group","Factor","Half life"], rows:[
      ["Procoagulants","Factor VII","`6 hours`"],
      ["Procoagulants","Factor IX","`24 hours`"],
      ["Procoagulants","Factor X","`40 hours`"],
      ["Procoagulants","Factor II","`60 hours`"],
      ["Anticoagulants","Protein C","`4` to `6 hours`"],
      ["Anticoagulants","Protein S","`30 hours`"]
    ]},
    {t:"note", tone:"red", title:"Read Table No. 3 as the explanation of the transient hypercoagulable state", text:"Protein C has the shortest half life in the table, shorter even than factor VII, so it disappears first. For a short period the patient has lost an anticoagulant while still holding most of their procoagulants, which is why warfarin alone can precipitate thrombosis and skin necrosis at the start of therapy. Factors X and II have the longest half lives, which is why full anticoagulation takes days rather than hours."}
  ]},

  {id:"m26-s24", num:"XXIV", title:"Warfarin: Interactions, Monitoring and Reversal", look:"plain", blocks:[
    {t:"key", label:"Pharmacokinetic basis of the interactions", items:[
      "The trans calls warfarin **not an ideal drug**, because of its many interactions and the body factors that influence them.",
      "The interactions mainly involve cytochrome P450 enzyme induction, enzyme inhibition, and reduced plasma protein binding."
    ]},
    {t:"table", title:"Table No. 4 Pharmacokinetic Drug and Body Interactions with Oral Anticoagulants", head:["Increased prothrombin time","Decreased prothrombin time"], rows:[
      ["Amiodarone","Barbiturates"],
      ["Cimetidine","Cholestyramine"],
      ["Disulfiram","Rifampin"],
      ["Fluconazole","None listed"],
      ["Metronidazole","None listed"],
      ["Phenylbutazone","None listed"],
      ["Trimethoprim-sulfamethoxazole","None listed"]
    ]},
    {t:"table", title:"Table No. 5 Pharmacodynamic Drug and Body Interactions with Oral Anticoagulants", head:["Type","Increased prothrombin time","Decreased prothrombin time"], rows:[
      ["Drugs","Aspirin in high dose","Diuretics"],
      ["Drugs","Third generation cephalosporins","Vitamin K"],
      ["Drugs","Heparin, argatroban, dabigatran, rivaroxaban, apixaban","None listed"],
      ["Body factors","Hepatic disease","Hereditary resistance"],
      ["Body factors","Hyperthyroidism","Hypothyroidism"]
    ]},
    {t:"key", label:"What the pharmacodynamic interactions involve", items:[
      "**Synergism**, through impaired hemostasis and reduced clotting factor synthesis.",
      "**Competitive antagonism**, in the case of vitamin K.",
      "An altered physiologic control loop for vitamin K, which is the hereditary resistance to oral anticoagulation.",
      "The trans stresses that the most serious interactions are those that increase the anticoagulant effect, because those carry the higher risk of bleeding.",
      "**Amiodarone** matters in practice because many of these patients have atrial fibrillation, new or established, and are on both drugs.",
      "The other interactions the lecturer singled out are metronidazole, aspirin and the third generation cephalosporins, and the body factors **liver disease and hyperthyroidism**."
    ]},
    {t:"table", title:"Warfarin toxicity, dosing, monitoring and reversal", head:["Point","Detail"], rows:[
      ["Toxicity","Hemorrhagic disorder in the fetus, abnormal bone formation, cutaneous necrosis, and frank infarction of breast, fatty tissues, intestine and extremities"],
      ["Dose","`5` to `10 mg` once daily, adjusted to the goal INR"],
      ["Monitoring","Prothrombin time, reported as the INR"],
      ["Therapeutic INR `2` to `3`","Prophylaxis and treatment of thrombotic disease"],
      ["Therapeutic INR `2.5` to `3.5`","Artificial heart valves, and medical conditions with increased thrombotic risk"],
      ["Warfarin resistance","Progression of a thrombotic event while in the therapeutic range, most commonly in patients with advanced cancers, which is Trousseau syndrome"],
      ["Reversal","Oral or parenteral vitamin K1 (phytonadione), fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa, or four-factor prothrombin complex concentrate"]
    ]},
    {t:"note", tone:"teal", title:"What the lecturer added about warfarin in practice", text:"In chronic kidney disease, if the patient has to be anticoagulated, warfarin is still the best option and the drug of choice; the problem is that it has to be monitored frequently. In practice many use direct oral anticoagulants, specifically apixaban, which carries an indication in chronic kidney disease, but warfarin remains the safest for the kidneys. Because warfarin is teratogenic, if it is really required, for example in a patient with a mechanical heart valve, it can be resumed during the second trimester at the lowest possible dose and must be stopped at least two weeks before the planned delivery, bridging with heparin. At the time warfarin is started the clotting factors are already present in the circulation, and factors X and II have long half lives, which is why there is an `8` to `12 hour` delay in onset and a transient hypercoagulable state that calls for heparin."}
  ]},

  {id:"m26-s25", num:"XXV", title:"Oral Direct Factor Xa Inhibitors", look:"plain", blocks:[
    {t:"key", label:"The class", items:[
      "The members are **rivaroxaban, apixaban, edoxaban and betrixaban**.",
      "They are the newer class of anticoagulant drugs that require no monitoring.",
      "They are **increasingly used in antithrombotic pharmacotherapy**.",
      "They have a rapid onset of action and shorter half lives than warfarin."
    ]},
    {t:"table", title:"Table No. 6 Summary of Oral Direct Factor Xa Inhibitors", head:["Property","Rivaroxaban","Apixaban","Edoxaban","Betrixaban"], rows:[
      ["Brand name","Xarelto","Eliquis","Savaysa","None listed"],
      ["Oral availability","High","`50%`","`62%`","`34%`"],
      ["Peak plasma level","`2` to `4 hours`","Not listed","`1` to `2 hours`","`3` to `4 hours`, reduced if taken with food"],
      ["Half life","`5` to `9 hours`","`12 hours`","`10` to `14 hours`","`19` to `27 hours`"],
      ["Drug interaction","CYP3A4 and P-glycoprotein inhibitors increase the effect","CYP3A4 and P-glycoprotein inhibitors increase the effect","Not listed","P-glycoprotein inhibitors increase the effect"],
      ["Excretion","Urine and feces","Urine and feces","Urine","Liver"],
      ["Administration","With food","With or without food","With or without food","With food"]
    ]},
    {t:"table", title:"Table No. 7 Indications and Doses", head:["Indication","Rivaroxaban","Apixaban","Edoxaban","Betrixaban"], rows:[
      ["Prevention of VTE after replacement surgery","`10 mg` once daily for `35` days after hip, or `12` days after knee","`2.5 mg` twice daily for `35` days after hip, or `12` days after knee","Not indicated","`160 mg` loading dose then `80 mg` once daily for `35` to `42` days"],
      ["Treatment of VTE in DVT or PE","`15 mg` twice daily for `3` weeks, then `20 mg` once daily","`10 mg` twice daily for `1` week, then `5 mg` twice daily","`60 mg` once daily","Not indicated"],
      ["Risk reduction of cardiovascular events in coronary and peripheral artery disease","`2.5 mg` twice daily with aspirin `70` to `100 mg` once daily","Not indicated","Not indicated","Not indicated"],
      ["Prevention of stroke in non-valvular atrial fibrillation","`20 mg` once daily","`5 mg` once daily","`60 mg` once daily","Not indicated"],
      ["Dose adjustment","eGFR `15` to `50 mL/min` in atrial fibrillation; `15 mg` once daily if eGFR under `15 mL/min`","If two of the following are present, age `80` years, weight `60 kg`, serum creatinine `1.5 mg/dL`, reduce to `2.5 mg` twice daily","eGFR `15` to `50`, give `30 mg` once daily; contraindicated above eGFR `95` in atrial fibrillation","Not listed"],
      ["Reversal agent","Andexanet, or four-factor prothrombin complex concentrate","Andexanet, or four-factor prothrombin complex concentrate","Not listed","Not listed"]
    ]},
    {t:"note", tone:"orange", title:"The edoxaban renal paradox", text:"Edoxaban is dose-reduced for a low eGFR, as the others are, but it is contraindicated when eGFR is above `95` in atrial fibrillation. Very rapid renal clearance lowers drug exposure enough that stroke protection suffers, so the restriction sits at the top of the renal range rather than the bottom. It is a favourite examination point because it inverts the usual rule."}
  ]},

  {id:"m26-s26", num:"XXVI", title:"Direct Thrombin Inhibitors", look:"plain", blocks:[
    {t:"key", label:"Mechanism and structural classes", items:[
      "They directly bind the active site of thrombin, inhibiting thrombin's downstream effects.",
      "**Hirudin and bivalirudin** are large bivalent inhibitors binding both at the catalytic or active site and at a substrate recognition site.",
      "**Argatroban and melagatran** are small molecules that bind only at the thrombin active site.",
      "**Dabigatran** is the only direct oral thrombin inhibitor."
    ]},
    {t:"table", title:"Bivalirudin", head:["Point","Detail"], rows:[
      ["Type","A bivalent inhibitor of thrombin"],
      ["Administration","Intravenous, with rapid onset and offset of action"],
      ["Half life","Short, with clearance `20%` renal and the remainder metabolic"],
      ["Approved use","Percutaneous coronary angioplasty, and patients with heparin-induced thrombocytopenia who require coronary interventions"]
    ]},
    {t:"table", title:"Argatroban", head:["Point","Detail"], rows:[
      ["Type","A small molecule thrombin inhibitor"],
      ["Approved use","Patients with heparin-induced thrombocytopenia with or without thrombosis, and coronary angioplasty in patients with HIT"],
      ["Half life","Short"],
      ["Administration","Continuous intravenous infusion"],
      ["Monitoring","Activated partial thromboplastin time"],
      ["Clearance","Not affected by renal disease but dependent on liver function, so the dose is reduced in liver disease"],
      ["Practical problem","Patients on argatroban show elevated INRs, which makes the transition to warfarin difficult, because the INR reflects contributions from both drugs"]
    ]},
    {t:"table", title:"Hirudin and lepirudin", head:["Point","Detail"], rows:[
      ["Origin","A specific, irreversible thrombin inhibitor from leech saliva, available for a time in recombinant form as lepirudin"],
      ["Independence","Its action is independent of antithrombin"],
      ["Platelets","Little effect on platelets or on the bleeding time"],
      ["Status","Discontinued in `2012` due to life-threatening anaphylactic reactions"]
    ]},
    {t:"table", title:"Dabigatran", head:["Point","Detail"], rows:[
      ["Advantages","Predictable pharmacokinetics and bioavailability, allowing fixed dosing and a predictable anticoagulant response, so routine coagulation monitoring is unnecessary"],
      ["Oral bioavailability","`3%` to `7%`"],
      ["Half life","`12` to `17 hours`"],
      ["Clearance","Renal"],
      ["Transport","A substrate for the P-glycoprotein efflux pump, so P-glycoprotein inhibitors such as ketoconazole should be avoided in patients with impaired renal function"],
      ["Reversal agent","Idarucizumab `5 g` intravenously, with a further dose if bleeding recurs"],
      ["What idarucizumab is","A humanized monoclonal antibody Fab fragment that binds dabigatran and reverses its anticoagulant effect"]
    ]},
    {t:"note", tone:"red", title:"Why the direct thrombin inhibitors matter most in HIT", text:"Bivalirudin and argatroban are both approved specifically for patients with heparin-induced thrombocytopenia who need coronary intervention. In HIT the patient must stay anticoagulated but cannot receive any heparin, and because these drugs bind thrombin itself they work without antithrombin and without any heparin exposure."}
  ]},

  {id:"m26-s27", num:"XXVII", title:"Fibrinolytic Drugs", look:"plain", blocks:[
    {t:"figure", slot:"m26-f6", num:"Figure No. 6", caption:"The fibrinolytic system: plasminogen activation to plasmin, the activators that drive it, and the antiactivators and aminocaproic acid that oppose it."},
    {t:"key", label:"The physiology the drugs borrow", items:[
      "**Fibrinolysis** is the process of fibrin digestion by the fibrin-specific protease **plasmin**.",
      "**Plasmin** is the active fibrinolytic enzyme.",
      "In response to injury, endothelial cells synthesise and release tissue plasminogen activator, which converts plasminogen to plasmin.",
      "At **physiologic levels** both plasminogen and plasmin show clot specificity.",
      "At **pharmacologic levels** clot specificity is lost, a systemic lytic state is created, and bleeding risk rises.",
      "Fibrinolytics are useful in acute myocardial infarction where percutaneous coronary intervention is not readily available."
    ]},
    {t:"note", tone:"red", title:"Disseminated intravascular coagulation", text:"If the coagulation and fibrinolytic systems are both pathologically activated, the hemostatic system may be out of control, leading to generalized intravascular clotting and bleeding. This is disseminated intravascular coagulation, and it may follow massive tissue injury, advanced cancers, obstetric emergencies such as abruptio placentae or retained products of conception, or bacterial sepsis. The treatment is to control the underlying disease process, and if that is not possible, DIC is often fatal."},
    {t:"table", title:"The fibrinolytic agents", head:["Drug","What it is","How it acts"], rows:[
      ["Streptokinase","A protein synthesised by streptococci","Combines with the proactivator plasminogen to form an enzymatic complex that catalyses the conversion of inactive plasminogen to active plasmin"],
      ["Urokinase","A human enzyme synthesised by the kidney","Directly converts plasminogen to active plasmin"],
      ["Recombinant tissue plasminogen activator","Alteplase, reteplase, tenecteplase","Preferentially activate plasminogen that is bound to fibrin, confining fibrinolysis to the formed thrombus and avoiding systemic activation"]
    ]},
    {t:"key", label:"Indications for fibrinolytic drugs", items:[
      "**Acute myocardial infarction**.",
      "**Massive pulmonary embolism**.",
      "**Acute ischemic stroke**, where alteplase is the agent named.",
      "**Severe deep venous thrombosis**, for example superior vena cava syndrome.",
      "**Ascending thrombophlebitis of the iliofemoral vein** with severe lower extremity edema."
    ]},
    {t:"key", label:"Toxicity", items:[
      "**Bleeding**.",
      "**Intracranial hemorrhage**, the complication that limits their use most."
    ]},
    {t:"note", tone:"orange", title:"The time windows the lecturer gave", text:"The fibrinolytic drugs are compartmentalised by time. In acute coronary syndrome there is a golden period of `3 hours`; between `3` and `6 hours`, in a patient with hemodynamic instability, the guidelines still allow their use, but it is much better to send that patient to a PCI-capable centre. For stroke the window is ideally `4` to `5 hours`. Always consider the bleeding risk."},
    {t:"figure", slot:"m26-f7", num:"Figure No. 7", caption:"Platelet adhesion and activation, reprinted at this point in the trans using the same graphic as Figure No. 2."}
  ]},

  {id:"m26-s28", num:"XXVIII", title:"Drugs Used in Bleeding Disorders: Vitamin K", look:"plain", blocks:[
    {t:"key", label:"Vitamin K", items:[
      "It confers biologic activity on factors II, VII, IX and X by participating in their postribosomal modification.",
      "It is **fat soluble** and found primarily in leafy green vegetables.",
      "The dietary requirement is low because it is **also synthesised by intestinal bacteria**.",
      "**Vitamin K1, phytonadione**, is the form found in food.",
      "**Vitamin K2, menaquinone**, is found in human tissues and synthesised by intestinal bacteria."
    ]},
    {t:"table", title:"Vitamin K1 in clinical use", head:["Point","Detail"], rows:[
      ["Forms","Available clinically in oral and parenteral forms"],
      ["Onset","`6 hours`"],
      ["Full effect","Complete by `24 hours` when treating decreased prothrombin activity from excess warfarin or vitamin K deficiency"],
      ["Caution","Intravenous administration should be slow, since rapid infusion may cause dyspnea, chest and back pain, and even death"]
    ]},
    {t:"note", tone:"violet", title:"Why vitamin K takes hours and not minutes", text:"Vitamin K does not neutralise warfarin in the plasma. It restores the hepatocyte's ability to gamma-carboxylate new factors, and those factors then have to be synthesised and released. That is why the onset is `6 hours` and the effect is complete at `24 hours`, and why a patient who is actively bleeding is given fresh frozen plasma or prothrombin complex concentrate, which supply finished factors at once, alongside vitamin K for the durable correction."}
  ]},

  {id:"m26-s29", num:"XXIX", title:"Antifibrinolytics: Aminocaproic Acid and Tranexamic Acid", look:"plain", blocks:[
    {t:"table", title:"Aminocaproic acid", head:["Point","Detail"], rows:[
      ["What it is","Similar to lysine, and a synthetic inhibitor of fibrinolysis"],
      ["Mechanism","Competitively inhibits plasminogen activation"],
      ["Pharmacokinetics","Rapidly absorbed orally and renally cleared"],
      ["Oral dose","`6 g` four times daily"],
      ["Intravenous dose","`5 g` loading dose over `30 minutes`, to avoid hypotension"]
    ]},
    {t:"table", title:"Tranexamic acid", head:["Point","Detail"], rows:[
      ["What it is","An analog of aminocaproic acid with the same properties"],
      ["Indications","Adjunctive therapy in hemophilia, bleeding from fibrinolytic therapy, prophylaxis for rebleeding from intracranial aneurysms, postsurgical gastrointestinal bleeding, post-prostatectomy bleeding, and bladder hemorrhage secondary to radiation or drug-induced cystitis"],
      ["Adverse effects","Intravascular thrombosis, hypotension, myopathy, abdominal discomfort, diarrhea and nasal stuffiness"],
      ["Contraindication","Must not be used in disseminated intravascular coagulation or genitourinary bleeding, because of the risk of excessive clotting"]
    ]},
    {t:"note", tone:"red", title:"Why genitourinary bleeding is singled out", text:"Urine carries urokinase, which is why clots in the urinary tract normally dissolve on their own. Block fibrinolysis there and the clot persists, obstructs the ureter or bladder outlet, and turns a bleeding problem into an obstructive one. In DIC the reason is different: fibrin is already being deposited throughout the microvasculature, and removing the body's only way of clearing it makes the ischemic organ damage worse."}
  ]},

  {id:"m26-s30", num:"XXX", title:"Orphan Drugs for Bleeding Disorders", look:"plain", blocks:[
    {t:"table", title:"The orphan drugs, as the trans lists them", head:["Agent","What it is or does","Use"], rows:[
      ["Desmopressin acetate","Raises factor VIII activity","Mild hemophilia A or von Willebrand disease, in preparation for minor surgery such as a tooth extraction"],
      ["Cryoprecipitate","A plasma protein fraction from whole blood","Deficiencies of fibrinogen, as in DIC and liver disease, factor VIII deficiency, and von Willebrand disease"],
      ["Recombinant factor VIIa","A recombinant activated factor","Inherited or acquired hemophilia A or B with inhibitors, bleeding with invasive procedures in acquired or congenital hemophilia, factor VII deficiency, and Glanzmann thrombasthenia"],
      ["Factor X concentrate","Concentrated factor X","Control of bleeding in factor X deficiency, and perioperative management of mild factor X deficiency"],
      ["Protein C concentrate","Concentrated anticoagulant protein C","Life-threatening thrombosis or purpura fulminans"],
      ["Recombinant antithrombin","Recombinant endogenous anticoagulant","Prevention of perioperative and peripartum thromboembolic events in hereditary antithrombin deficiency"],
      ["Emicizumab","A novel bispecific monoclonal antibody to factor IXa and factor X that replaces factor VIII","Preventing the frequency of bleeding episodes in adult and pediatric patients with hemophilia A"]
    ]},
    {t:"note", tone:"violet", title:"What emicizumab is actually doing", text:"Factor VIII is not an enzyme. Its job in the tenase complex is simply to hold factor IXa and factor X next to one another so that IXa can cleave X. Emicizumab has one arm that grips IXa and another that grips X, so it performs that bridging job without being factor VIII at all. This is why it works even in patients who have developed inhibitors against factor VIII."}
  ]},

  {id:"m26-s31", num:"XXXI", title:"Factor Deficiencies and Their Replacement", look:"plain", blocks:[
    {t:"key", label:"The general rules the trans gives", items:[
      "Deficiencies in plasma coagulation factors can cause bleeding.",
      "Spontaneous bleeding occurs when factor activity is less than `5%` to `10%` of normal.",
      "**Factor VIII deficiency**, classic hemophilia or hemophilia A, and **factor IX deficiency**, Christmas disease or hemophilia B, account for most of the heritable coagulation defects.",
      "Concentrated plasma fractions and recombinant protein preparations are available for the treatment of these deficiencies."
    ]},
    {t:"table", title:"Table No. 8 Factor Deficiencies, part one", head:["Factor","Deficiency state","Hemostatic level","Half life of infused factor","Replacement source"], rows:[
      ["I","Hypofibrinogenemia","`1 g/dL`","`4` days","Cryoprecipitate, fresh frozen plasma"],
      ["II","Prothrombin deficiency","`30%` to `40%`","`3` days","Prothrombin complex concentrates, that is intermediate purity factor IX concentrates"],
      ["V","Factor V deficiency","`20%`","`1` day","Fresh frozen plasma"],
      ["VII","Factor VII deficiency","`30%`","`4` to `6 hours`","Fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa"],
      ["VIII","Hemophilia A","`30%` to `50%`, and `100%` for major bleeding or trauma","`12 hours`","Recombinant factor VIII products, plasma-derived high purity concentrates, cryoprecipitate; some patients with mild deficiency respond to DDAVP"],
      ["IX","Hemophilia B, Christmas disease","`30%` to `50%`, and `100%` for major bleeding or trauma","`24 hours`","Recombinant factor IX products, plasma-derived high purity concentrates"],
      ["X","Stuart-Prower defect","`25%`","`36 hours`","Fresh frozen plasma, prothrombin complex concentrates"]
    ]},
    {t:"table", title:"Table No. 8 Factor Deficiencies, part two", head:["Factor","Deficiency state","Hemostatic level","Half life of infused factor","Replacement source"], rows:[
      ["XI","Hemophilia C","`30%` to `50%`","`3` days","Fresh frozen plasma"],
      ["XII","Hageman defect","Not required","Not listed","Treatment not necessary"],
      ["von Willebrand factor","von Willebrand disease","`30%`","Approximately `10` hours","Intermediate purity factor VIII concentrates containing von Willebrand factor; type I patients respond to DDAVP; cryoprecipitate"],
      ["XIII","Factor XIII deficiency","`5%`","`6` days","Fresh frozen plasma, cryoprecipitate"]
    ]},
    {t:"note", tone:"teal", title:"Why factor XII deficiency needs no treatment", text:"Hageman factor deficiency prolongs the partial thromboplastin time dramatically in the test tube and causes no bleeding at all in the patient. The contact activation pathway matters for the laboratory assay but is not how coagulation is initiated in vivo; tissue factor is. This is the cleanest demonstration in the module that the cascade diagram is a laboratory model rather than a literal description of physiology."}
  ]},

  {id:"m26-s32", num:"XXXII", title:"Diagnosis: Working the Case to Its Answer", look:"plain", blocks:[
    {t:"prose", text:"The trans closes by returning to the opening case and naming the diagnosis as acute pulmonary embolism secondary to a deep vein thrombosis, probably secondary to the oral contraceptive use."},
    {t:"figure", slot:"m26-f8", num:"Figure No. 8", caption:"Treatment algorithm for a patient with suspected pulmonary embolism, branching on hemodynamic stability."},
    {t:"key", label:"Treatment options the trans gives", items:[
      "Unfractionated heparin or low molecular weight heparin followed by warfarin, with an INR goal of `2` to `3`.",
      "Parenteral anticoagulation for `5` to `7` days followed by a direct oral anticoagulant.",
      "**Rivaroxaban, apixaban or edoxaban alone**, without monitoring.",
      "**Duration of therapy `3` to `6` months**, because this was a provoked event, the provoking factor being the contraceptive use."
    ]},
    {t:"key", label:"The two diagnostic points the lecturer stressed", items:[
      "**The D-dimer test is a screening test** used in the outpatient department to rule pulmonary embolism out, not to confirm it.",
      "CT pulmonary angiography is for the location of the emboli, once the clinical suspicion is high enough."
    ]},
    {t:"note", tone:"orange", title:"Why the duration is 3 to 6 months and not lifelong", text:"A provoked venous thromboembolism is one with an identifiable, removable trigger. Stop the oral contraceptive and the hypercoagulable state largely resolves, so the risk of recurrence after a finite course is low. An unprovoked event, or one on a background of active cancer or a strong inherited thrombophilia, is the situation in which indefinite anticoagulation is considered instead."}
  ]}

  ],
  summary: [
    "Hemostasis is the regulated process of keeping blood fluid, repairing vascular injury and limiting blood loss, without occluding the vessel.",
    "Four mechanisms: vasoconstriction, primary hemostasis, secondary hemostasis, fibrinolysis.",
    "Vasoconstriction narrows the damaged vessel to slow blood flow.",
    "Primary hemostasis forms the platelet plug and is targeted by antiplatelet drugs.",
    "Secondary hemostasis runs the coagulation cascade to make fibrin and is targeted by anticoagulants.",
    "Fibrinolysis is plasmin dissolving the clot once the vessel heals, and is promoted by thrombolytic drugs.",
    "Three requirements after injury: stop bleeding fast, keep the clot local, do not obstruct flow elsewhere.",
    "Dysregulated hemostasis comes from hereditary defects, acquired defects, or the effects of infection or cancer.",
    "Acquired examples: prolonged immobility after surgery, and estrogen therapy.",
    "Primary hemostasis defects cause mucocutaneous bleeding with injury, at gingiva and skin, with heavy menses.",
    "Secondary hemostasis defects cause deep tissue and joint bleeding without an inciting event.",
    "Arterial thrombi are platelet-rich white thrombi forming under high flow and high shear.",
    "Antiplatelet therapy has the central role in arterial thrombosis.",
    "Venous thrombi are fibrin-rich red thrombi with trapped red cells, from stasis and coagulation.",
    "Anticoagulants have the central role in DVT and PE, and pulmonary embolism is the most feared complication.",
    "Arterial thrombosis is driven by atherosclerotic plaque rupture.",
    "Venous thrombosis is driven by Virchow's triad of stasis, endothelial injury and hypercoagulability.",
    "DOACs are first-line for most patients with venous thrombosis.",
    "The healthy endothelium actively prevents clotting rather than passively lining the vessel.",
    "Prostacyclin raises cyclic AMP, inhibits platelet activation and aggregation, and promotes vasodilation.",
    "Nitric oxide raises cyclic GMP, inhibits platelet activation and promotes vasodilation.",
    "Thrombomodulin binds thrombin and promotes protein C activation.",
    "Activated protein C with protein S inactivates factors Va and VIIIa.",
    "Tissue factor pathway inhibitor blocks the tissue factor and factor VIIa pathway through factor Xa.",
    "Platelet adhesion: von Willebrand factor binds exposed collagen and the GPIb-IX-V complex.",
    "von Willebrand factor plus GPIb equals platelet adhesion.",
    "Activated platelets change shape, release recruiting substances and promote aggregation.",
    "ADP promotes platelet activation and recruits more platelets.",
    "Thromboxane A2 promotes activation and aggregation and causes vasoconstriction.",
    "Serotonin contributes to vasoconstriction.",
    "P2Y12 is a Gi protein-coupled receptor for ADP.",
    "P2Y12 activation inhibits adenylyl cyclase and lowers cyclic AMP.",
    "Lower cyclic AMP removes the brake, so platelet activation rises.",
    "ADP and P2Y12 signaling activates GPIIb/IIIa, which binds fibrinogen.",
    "Fibrinogen bridges adjacent platelets, giving the primary platelet plug.",
    "Clopidogrel and prasugrel irreversibly inhibit P2Y12.",
    "Ticagrelor inhibits P2Y12 reversibly.",
    "Thromboxane synthesis: membrane phospholipids, phospholipase A2, arachidonic acid, COX-1, prostaglandin intermediates, thromboxane synthase, thromboxane A2.",
    "Aspirin irreversibly inhibits COX-1 in platelets and lowers thromboxane A2.",
    "Aspirin's effect lasts the platelet lifespan of 7 to 10 days because platelets cannot make new COX-1.",
    "Aspirin primary prophylaxis is for adults 40 to 70 at high atherosclerotic risk with low bleeding risk.",
    "Aspirin secondary prevention is for patients with a history of vascular events.",
    "Aspirin resistance is recurrent thrombosis on therapy in a compliant patient, incidence 5 to 75 percent.",
    "Thienopyridines irreversibly block ADP P2Y12 with no effect on prostaglandin metabolism.",
    "Ticlopidine prevents stroke after TIA or thrombotic stroke, and with aspirin prevents stent thrombosis.",
    "Ticlopidine adverse effects: nausea, dyspepsia, diarrhea, hemorrhage, leukopenia, thrombotic thrombocytopenic purpura.",
    "Ticlopidine dose is 250 mg once daily.",
    "Clopidogrel is for ACS with aspirin, stroke, and established peripheral artery disease.",
    "Clopidogrel is preferred over ticlopidine for fewer side effects and simpler dosing.",
    "Clopidogrel in ACS: 300 mg loading dose then 75 mg daily, with aspirin 75 to 325 mg daily.",
    "Clopidogrel gives 80 percent platelet inhibition within 5 hours of a 300 mg load.",
    "Clopidogrel is a prodrug activated by CYP2C19, so omeprazole is used with caution.",
    "Prasugrel is for ACS with aspirin, 60 mg load then 10 mg daily.",
    "Prasugrel is more potent than clopidogrel but causes more bleeding.",
    "Prasugrel is contraindicated after a TIA or stroke, and has no CYP450 interactions.",
    "Ticagrelor is 180 mg load then 90 mg twice daily, more potent than clopidogrel with more bleeding.",
    "Cangrelor is a parenteral P2Y12 inhibitor for coronary interventions in P2Y12-naive patients.",
    "Vorapaxar is a PAR-1 antagonist for recurrent events after MI or in peripheral arterial disease.",
    "Vorapaxar still gives 50 percent platelet inhibition one month after stopping.",
    "The vorapaxar dose is 2.08 mg daily with a peak at 1 to 2 hours.",
    "GPIIb/IIIa antagonists prevent fibrinogen binding to activated platelets.",
    "Glanzmann thrombasthenia is the bleeding disorder from lack of the GPIIb/IIIa receptor.",
    "GPIIb/IIIa antagonists are used in ACS for PCI, with aspirin and heparin.",
    "Abciximab is the first in class, a chimeric monoclonal antibody with a non-RGD motif.",
    "Eptifibatide is a cyclic peptide from rattlesnake venom with an RGD motif, short half life, continuous infusion.",
    "Tirofiban is a peptidomimetic with an RGD motif, short half life, continuous infusion, and the one used locally.",
    "Phosphodiesterase breaks cyclic AMP down to AMP, so PDE inhibitors raise cyclic AMP.",
    "Dipyridamole inhibits adenosine uptake and cyclic GMP phosphodiesterase, with little benefit alone.",
    "Dipyridamole is used with aspirin for cerebrovascular ischemia and with warfarin for prosthetic valves.",
    "Cilostazol treats intermittent claudication in peripheral artery disease and is contraindicated in heart failure.",
    "The platelet plug alone cannot withstand the pressure of circulating blood, so fibrin is needed.",
    "Factor I is fibrinogen and factor II is prothrombin.",
    "Factor III is tissue thromboplastin and factor IV is calcium.",
    "Factor V is proaccelerin and factor VII is proconvertin.",
    "Factor VIII is antihemophilic factor and factor IX is Christmas factor.",
    "Factor X is Stuart-Prower factor and factor XI is plasma thromboplastin antecedent.",
    "Factor XII is Hageman factor and factor XIII is fibrin-stabilizing factor.",
    "Heparin and dabigatran target factor IIa, and warfarin blocks factor II synthesis.",
    "Rivaroxaban, apixaban and edoxaban target factor Xa.",
    "Warfarin blocks the synthesis of factors II, VII, IX, X and proteins C and S.",
    "Plasminogen is the target of thrombolytic enzymes and of aminocaproic acid.",
    "Surface contact sequence is 12, 11, 9, 8, 10.",
    "Tissue damage sequence is 7 then 10.",
    "Common pathway sequence is 10, 5, 2, 1, 13.",
    "The extrinsic pathway begins when tissue factor III is exposed after vascular injury.",
    "Tissue factor plus factor VIIa forms the tissue factor VIIa complex, which activates factor X.",
    "The intrinsic pathway is triggered by contact with the vessel surface.",
    "The tenase complex is factor IXa with factor VIIIa, and it converts X to Xa.",
    "In the common pathway Xa complexes with Va and prothrombin becomes thrombin.",
    "Thrombin, factor IIa, is the central enzyme converting fibrinogen to fibrin.",
    "Factor XIII cross-links fibrin into a stable clot.",
    "Antithrombin is a serine protease inhibitor that inactivates IIa, IXa, Xa, XIa and XIIa.",
    "Heparins are indirect because they work through antithrombin, accelerating it about 1000-fold.",
    "Warfarin is not an indirect thrombin inhibitor.",
    "Warfarin is a vitamin K antagonist blocking hepatic gamma-carboxylation.",
    "Unfractionated heparin is a cofactor for the antithrombin and protease reaction and is not consumed.",
    "Unfractionated heparin is sulfated disaccharide units of D-glucosamine with L-iduronic and D-glucuronic acid.",
    "Heparin indications: venous thromboembolic disease, arterial thrombosis, prevention in arterial or cardiac surgery.",
    "Heparin monitoring is by aPTT, protamine titration or anti-Xa units.",
    "Heparin dose is 80 to 100 units per kg loading then 15 to 22 units per kg by infusion.",
    "Therapeutic aPTT is 1.5 to 2.5 times baseline.",
    "Protamine titration range is 0.2 to 0.4 unit per mL and anti-Xa range is 0.3 to 0.7 unit per mL.",
    "Heparin toxicity: bleeding, HIT, reversible alopecia, allergy, osteoporosis, mineralocorticoid deficiency.",
    "HIT is a systemic hypercoagulable state in 1 to 4 percent of patients.",
    "HIT shows as a falling platelet count 3 to 5 days after starting heparin, with no other cause.",
    "Heparin reversal is protamine sulfate 1 mg IV per 100 units of heparin.",
    "LMWH members are enoxaparin, dalteparin and tinzaparin.",
    "LMWH inhibits factor X with less effect on thrombin, with equal efficacy to UFH.",
    "LMWH has better subcutaneous bioavailability, less frequent dosing and a lower incidence of HIT.",
    "LMWH needs no monitoring except in renal insufficiency, obesity and pregnancy.",
    "LMWH therapeutic dose is 1 mg per kg subcutaneously every 12 hours.",
    "LMWH prophylaxis is 30 mg twice daily or 40 mg once daily subcutaneously.",
    "Dalteparin is 200 units per kg daily for venous disease, or 120 units per kg every 12 hours for ACS.",
    "Fondaparinux binds antithrombin with high specificity and inactivates factor Xa.",
    "Fondaparinux has a 15 hour half life, is given once daily subcutaneously, and has no HIT cross reaction.",
    "Protamine does not reverse fondaparinux.",
    "Warfarin blocks gamma-carboxylation of glutamate residues and inhibits vitamin K epoxide reductase.",
    "Warfarin has 100 percent oral bioavailability and is highly albumin bound with a 36 hour half life.",
    "S-warfarin is 4 times more potent than R-warfarin.",
    "Warfarin crosses the placenta and is contraindicated in pregnancy, especially the first trimester.",
    "Warfarin has an 8 to 12 hour delay in onset and a transient hypercoagulable state, so heparin bridging is used.",
    "The early warfarin effect is loss of protein C and factor VII.",
    "Full warfarin anticoagulation takes 5 to 7 days.",
    "Factor half lives: VII is 6 hours, IX is 24, X is 40, II is 60.",
    "Protein C half life is 4 to 6 hours and protein S is 30 hours.",
    "Drugs raising prothrombin time by pharmacokinetics: amiodarone, cimetidine, disulfiram, fluconazole.",
    "Also metronidazole, phenylbutazone and trimethoprim-sulfamethoxazole.",
    "Drugs lowering prothrombin time by pharmacokinetics: barbiturates, cholestyramine, rifampin.",
    "Pharmacodynamic increases: high dose aspirin, third generation cephalosporins, heparin and the direct anticoagulants.",
    "Pharmacodynamic decreases: diuretics and vitamin K.",
    "Body factors raising prothrombin time: hepatic disease and hyperthyroidism.",
    "Body factors lowering it: hereditary resistance and hypothyroidism.",
    "Warfarin toxicity includes fetal hemorrhage, abnormal bone formation and cutaneous necrosis.",
    "Warfarin dose is 5 to 10 mg daily adjusted to INR, monitored by prothrombin time as INR.",
    "INR 2 to 3 is for prophylaxis and treatment of thrombotic disease.",
    "INR 2.5 to 3.5 is for artificial heart valves and high thrombotic risk.",
    "Warfarin resistance is thrombosis while in range, most often with advanced cancer, called Trousseau syndrome.",
    "Warfarin reversal: vitamin K1, fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa, 4F PCC.",
    "Warfarin remains the drug of choice in chronic kidney disease although it needs frequent monitoring.",
    "Oral direct factor Xa inhibitors are rivaroxaban, apixaban, edoxaban and betrixaban, and need no monitoring.",
    "Rivaroxaban is Xarelto, half life 5 to 9 hours, peak 2 to 4 hours, taken with food.",
    "Apixaban is Eliquis, oral availability 50 percent, half life 12 hours, with or without food.",
    "Edoxaban is Savaysa, oral availability 62 percent, half life 10 to 14 hours, excreted in urine.",
    "Betrixaban has 34 percent availability, a 19 to 27 hour half life, liver excretion, taken with food.",
    "Andexanet and 4F PCC reverse rivaroxaban and apixaban.",
    "Rivaroxaban for stroke prevention in non-valvular AF is 20 mg once daily.",
    "Apixaban for stroke prevention in non-valvular AF is 5 mg once daily.",
    "Apixaban is reduced to 2.5 mg twice daily if two of age 80, weight 60 kg or creatinine 1.5 mg per dL are present.",
    "Edoxaban is contraindicated when eGFR is above 95 in atrial fibrillation.",
    "Direct thrombin inhibitors bind the active site of thrombin.",
    "Hirudin and bivalirudin are bivalent, binding the active site and a substrate recognition site.",
    "Argatroban and melagatran are small molecules binding only the active site.",
    "Dabigatran is the only direct oral thrombin inhibitor.",
    "Bivalirudin is intravenous with rapid onset and offset and 20 percent renal clearance.",
    "Bivalirudin is approved for coronary angioplasty and for HIT patients needing coronary intervention.",
    "Argatroban is approved for HIT with or without thrombosis, is monitored by aPTT, and depends on liver function.",
    "Argatroban elevates the INR, which complicates the transition to warfarin.",
    "Hirudin and lepirudin come from leech saliva, act independently of antithrombin, and were discontinued in 2012.",
    "Dabigatran has 3 to 7 percent oral bioavailability, a 12 to 17 hour half life and renal clearance.",
    "Dabigatran is a P-glycoprotein substrate, so ketoconazole is avoided in impaired renal function.",
    "Idarucizumab 5 g IV reverses dabigatran and is a humanized monoclonal antibody Fab fragment.",
    "Fibrinolysis is fibrin digestion by plasmin, the active fibrinolytic enzyme.",
    "Endothelial cells release tissue plasminogen activator, which converts plasminogen to plasmin.",
    "At pharmacologic levels clot specificity is lost and a systemic lytic state raises bleeding risk.",
    "DIC is pathologic activation of both coagulation and fibrinolysis, treated by controlling the underlying disease.",
    "DIC follows massive tissue injury, advanced cancer, obstetric emergencies or bacterial sepsis.",
    "Streptokinase is a streptococcal protein forming a complex with plasminogen.",
    "Urokinase is a human kidney enzyme that directly converts plasminogen to plasmin.",
    "Alteplase, reteplase and tenecteplase preferentially activate fibrin-bound plasminogen.",
    "Fibrinolytic indications: acute MI, massive PE, acute ischemic stroke with alteplase, severe DVT.",
    "Also ascending thrombophlebitis of the iliofemoral vein with severe lower extremity edema.",
    "Fibrinolytic toxicity is bleeding and intracranial hemorrhage.",
    "The golden period in acute coronary syndrome is 3 hours, extendable to 6 with hemodynamic instability.",
    "The stroke window is ideally 4 to 5 hours.",
    "Vitamin K confers activity on factors II, VII, IX and X by postribosomal modification.",
    "Vitamin K1 is phytonadione from food and vitamin K2 is menaquinone from tissues and gut bacteria.",
    "Vitamin K1 onset is 6 hours with complete effect by 24 hours.",
    "Rapid intravenous vitamin K may cause dyspnea, chest and back pain, and even death.",
    "Aminocaproic acid resembles lysine and competitively inhibits plasminogen activation.",
    "Aminocaproic acid is 6 g four times daily orally, or 5 g IV loading over 30 minutes.",
    "Tranexamic acid is an analog of aminocaproic acid with the same properties.",
    "Tranexamic acid treats hemophilia adjunctively, bleeding from fibrinolytic therapy and aneurysm rebleeding.",
    "Tranexamic acid must not be used in DIC or genitourinary bleeding.",
    "Desmopressin raises factor VIII activity in mild hemophilia A or von Willebrand disease before minor surgery.",
    "Cryoprecipitate treats fibrinogen deficiency, factor VIII deficiency and von Willebrand disease.",
    "Recombinant factor VIIa treats hemophilia with inhibitors, factor VII deficiency and Glanzmann thrombasthenia.",
    "Protein C concentrate treats life-threatening thrombosis or purpura fulminans.",
    "Recombinant antithrombin prevents events in hereditary antithrombin deficiency.",
    "Emicizumab is a bispecific antibody to factor IXa and factor X replacing factor VIII in hemophilia A.",
    "Spontaneous bleeding occurs when factor activity is below 5 to 10 percent of normal.",
    "Hemophilia A and hemophilia B account for most heritable coagulation defects.",
    "Factor XII deficiency, Hageman defect, needs no treatment.",
    "Factor XIII deficiency has the lowest hemostatic level required, at 5 percent.",
    "The case diagnosis is acute pulmonary embolism secondary to DVT, probably from oral contraceptive use.",
    "D-dimer is a screening test in the outpatient setting to rule out pulmonary embolism.",
    "CT pulmonary angiography locates the emboli.",
    "Treatment duration for this provoked event is 3 to 6 months."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"How does the trans define hemostasis?", lvl:1, opts:["A passive clotting reaction that begins whenever blood leaves the vessel lumen", "A purely platelet-driven response to any change in circulating blood pressure", "A finely regulated dynamic process maintaining blood fluidity and repairing vascular injury", "An immune reaction that seals vessels after white cells reach the wound"], a:2, r:"Finely regulated dynamic process of maintaining fluidity of the blood, repairing vascular injury, and limiting blood loss (Sec. III)."},
  {q:"Which mechanism narrows the damaged vessel to slow blood flow?", lvl:1, opts:["Fibrinolysis, the dissolving of the formed clot", "Primary hemostasis, the building of a platelet plug", "Secondary hemostasis, the laying down of fibrin", "Vasoconstriction, the first of the four mechanisms"], a:3, r:"Vasoconstriction: damaged vessels narrow to slow the blood flow (Sec. III)."},
  {q:"Which mechanism forms the platelet plug?", lvl:1, opts:["Fibrinolysis, driven by the enzyme plasmin", "Vasoconstriction of the injured vessel wall", "Secondary hemostasis, targeted by anticoagulant drugs", "Primary hemostasis, targeted by antiplatelet drugs"], a:3, r:"Primary hemostasis forms the platelet plug (Sec. III)."},
  {q:"What does secondary hemostasis produce?", lvl:1, opts:["Serotonin that narrows the injured arterial segment", "Plasmin that digests the fibrin mesh once the healing has started", "Fibrin, which reinforces and stabilises the platelet plug", "Prostacyclin that keeps nearby platelets inactive"], a:2, r:"The coagulation cascade produces fibrin which reinforces and stabilizes the platelet plug (Sec. III)."},
  {q:"Which enzyme dissolves the clot during fibrinolysis?", lvl:1, opts:["Thrombin, the central enzyme of the cascade", "Thromboxane synthase, acting on the intermediates", "Cyclooxygenase-1, the enzyme aspirin acetylates", "Plasmin, the active fibrinolytic enzyme"], a:3, r:"**The enzyme plasmin dissolves the clot** (Sec. III)."},
  {q:"Which drug class promotes fibrinolysis?", lvl:1, opts:["The antiplatelet drugs used in arterial disease", "The thrombolytic drugs, which break down the fibrin clot", "The anticoagulants used in venous thromboembolism", "The antifibrinolytic drugs that are used in bleeding disorders"], a:1, r:"Breakdown of the fibrin clot, promoted by thrombolytic drugs (Sec. III)."},
  {q:"Which of the following is an acquired cause of dysregulated hemostasis?", lvl:1, opts:["Inherited deficiency of the Hageman factor", "Congenital absence of the platelet GPIIb/IIIa receptor", "Prolonged immobility after a surgical procedure", "Hereditary resistance to oral anticoagulation"], a:2, r:"Acquired defects, for example prolonged immobility after surgery and estrogen therapy (Sec. IV)."},
  {q:"Where does bleeding occur in a defect of primary hemostasis?", lvl:1, opts:["At mucocutaneous surface sites such as the gingiva and skin", "In deep tissues and joints, without any inciting event", "Exclusively within the retroperitoneal compartment", "Only into the muscles of the lower extremities"], a:0, r:"Mucocutaneous bleeding with injury, usually at surface sites such as gingiva and skin (Sec. IV)."},
  {q:"What is characteristic of bleeding in a secondary hemostasis defect?", lvl:1, opts:["Surface bleeding that always follows an obvious injury", "Bleeding confined to the gums and the nasal mucosa", "Bleeding seen only in patients who are taking antiplatelet drugs", "Deep tissue and joint bleeding without an inciting event"], a:3, r:"Deep tissue and joint bleeding without an inciting event (Sec. IV)."},
  {q:"What is the composition of an arterial thrombus?", lvl:1, opts:["Platelet-rich, and classically called a white thrombus", "Fibrin-rich with many trapped circulating red cells", "Mostly white cells recruited by the damaged endothelium", "Mostly plasma protein with very little cellular content"], a:0, r:"Platelet-rich; classically white thrombi (Sec. V)."},
  {q:"In what environment do arterial thrombi form?", lvl:1, opts:["A low flow environment created by venous stasis", "An environment of normal flow with raised plasma viscosity", "A high flow rate and high shear force environment", "Any environment where the vessel wall remains intact"], a:2, r:"Forms in high flow rate and high shear force environment of arteries (Sec. V)."},
  {q:"What is the main driver of venous thrombosis?", lvl:1, opts:["Rupture of an established atherosclerotic plaque", "Virchow's triad of stasis, endothelial injury and hypercoagulability", "High shear force acting on the vessel endothelium", "Loss of the glycoprotein IIb/IIIa receptor from platelets"], a:1, r:"**Virchow's triad: stasis, endothelial injury, hypercoagulability** (Sec. V)."},
  {q:"Which complication of venous thrombosis does the trans call the most feared?", lvl:1, opts:["Post-thrombotic syndrome of the affected lower limb", "Chronic venous insufficiency with recurrent skin ulcers", "Pulmonary embolism arising from the embolized clot", "Superficial thrombophlebitis of the saphenous vein"], a:2, r:"Most feared complication is pulmonary embolism (Sec. V)."},
  {q:"Which treatment has the central role in arterial thrombosis?", lvl:1, opts:["Antiplatelet drugs, thrombolysis and revascularization", "Anticoagulation with a direct oral anticoagulant alone", "Antifibrinolytic therapy with tranexamic acid", "Vitamin K supplementation with fresh frozen plasma"], a:0, r:"**Antiplatelet drugs, thrombolysis, revascularization** (Sec. V)."},
  {q:"Which endothelial substance raises intracellular cyclic AMP?", lvl:1, opts:["Nitric oxide released from the healthy endothelium", "Prostacyclin, which also promotes vasodilation", "Thrombomodulin bound to circulating thrombin", "Tissue factor pathway inhibitor acting on factor Xa"], a:1, r:"Prostacyclin increases intracellular cyclic AMP, inhibits platelet activation and aggregation, and promotes vasodilation (Sec. VI)."},
  {q:"Which endothelial substance raises intracellular cyclic GMP?", lvl:1, opts:["Nitric oxide, which also promotes vasodilation", "Prostacyclin made by the endothelial cells", "Thrombomodulin on the endothelial surface", "Von Willebrand factor stored in Weibel-Palade bodies"], a:0, r:"Nitric oxide increases intracellular cyclic GMP and inhibits platelet activation (Sec. VI)."},
  {q:"What does thrombomodulin do?", lvl:1, opts:["It binds thrombin and promotes the activation of protein C", "It directly inhibits the activated form of factor X", "It raises cyclic AMP inside the circulating platelet", "It converts plasminogen into its active form, plasmin"], a:0, r:"Thrombomodulin binds thrombin and promotes protein C activation (Sec. VI)."},
  {q:"Which factors do activated protein C and protein S inactivate?", lvl:1, opts:["Factors IXa and XIa of the intrinsic coagulation pathway", "Factors Va and VIIIa, preventing excessive coagulation", "Factors VIIa and Xa of the extrinsic coagulation pathway", "Factors XIIa and XIIIa at each end of the cascade"], a:1, r:"Activated protein C, together with protein S, inactivates factors Va and VIIIa (Sec. VI)."},
  {q:"How does tissue factor pathway inhibitor act?", lvl:1, opts:["By raising cyclic GMP inside the vascular smooth muscle of the vessel wall", "By binding thrombin at both its catalytic and substrate recognition sites", "By inhibiting the tissue factor and factor VIIa pathway through factor Xa", "By accelerating the conversion of circulating plasminogen into active plasmin"], a:2, r:"Inhibits the tissue factor and factor VIIa pathway through factor Xa (Sec. VI)."},
  {q:"Which two subendothelial proteins are exposed when a vessel is injured?", lvl:1, opts:["Collagen and von Willebrand factor", "Fibrinogen and the fibrin-stabilizing factor XIII", "Thrombomodulin and tissue factor pathway inhibitor", "Prostacyclin and the endothelial nitric oxide synthase"], a:0, r:"These include collagen and von Willebrand factor (Sec. VII)."},
  {q:"Which platelet receptor complex does von Willebrand factor bind?", lvl:1, opts:["The GPIIb/IIIa receptor that normally binds fibrinogen", "The GPIb-IX-V receptor complex on the platelet surface", "The P2Y12 receptor coupled to the Gi protein", "The protease-activated receptor 1 that thrombin cleaves"], a:1, r:"vWF binds to exposed collagen and interacts with the platelet GPIb-IX-V receptor complex (Sec. VII)."},
  {q:"Which process does von Willebrand factor plus GPIb produce?", lvl:1, opts:["Platelet aggregation between adjacent platelets", "Release of thromboxane A2 from the platelet", "Platelet adhesion to the injured vessel wall", "Conversion of fibrinogen into a stable fibrin clot"], a:2, r:"Remember: vWF plus GPIb equals platelet adhesion (Sec. VII)."},
  {q:"Which mediator released by activated platelets contributes only to vasoconstriction?", lvl:1, opts:["Adenosine diphosphate acting at the P2Y12 receptor", "Serotonin, listed for its vasoconstricting contribution", "Thromboxane A2 generated from arachidonic acid", "Fibrinogen bridging between the adjacent activated platelets"], a:1, r:"**Serotonin contributes to vasoconstriction** (Sec. VIII)."},
  {q:"Which receptor does ADP bind on the platelet?", lvl:1, opts:["The GPIb-IX-V complex that grips von Willebrand factor", "The glycoprotein IIb/IIIa fibrinogen receptor", "The protease-activated receptor that vorapaxar blocks", "The P2Y12 receptor, a Gi protein-coupled receptor"], a:3, r:"ADP binds to the P2Y12 receptor on platelets, a Gi protein-coupled receptor (Sec. IX)."},
  {q:"What happens to adenylyl cyclase when P2Y12 is activated?", lvl:1, opts:["It is activated, so cyclic AMP levels inside the platelet rise", "It is converted into the enzyme guanylyl cyclase", "It is inhibited, so intracellular cyclic AMP falls", "It is unaffected, because the signal uses calcium instead"], a:2, r:"Activation of P2Y12 inhibits adenylyl cyclase and decreases intracellular cAMP (Sec. IX)."},
  {q:"What is the normal effect of cyclic AMP on the platelet?", lvl:1, opts:["It inhibits platelet activation, acting as the brake", "It promotes platelet activation and granule release", "It triggers the synthesis of fresh cyclooxygenase-1", "It converts the GPIIb/IIIa receptor to its active form"], a:0, r:"Normally, cAMP inhibits platelet activation (Sec. IX)."},
  {q:"What does activated GPIIb/IIIa bind?", lvl:1, opts:["Collagen exposed in the subendothelial matrix", "Fibrinogen, which bridges adjacent platelets", "Von Willebrand factor anchored to the vessel wall", "Thrombin released from the coagulation cascade"], a:1, r:"Activated GPIIb/IIIa receptors bind fibrinogen, which acts as a bridge between adjacent platelets (Sec. X)."},
  {q:"Which enzyme releases arachidonic acid from membrane phospholipids?", lvl:1, opts:["Phospholipase A2 within the activated platelet", "Cyclooxygenase-1, the enzyme aspirin inactivates", "Thromboxane synthase acting on the intermediates", "Adenylyl cyclase coupled to the P2Y12 receptor"], a:0, r:"Phospholipase A2 helps release arachidonic acid from membrane phospholipids (Sec. XI)."},
  {q:"Which enzyme converts arachidonic acid into prostaglandin intermediates?", lvl:1, opts:["Cyclooxygenase-1, abbreviated COX-1", "Thromboxane synthase, the final enzyme of the pathway", "Phospholipase A2 acting on the membrane lipids", "Vitamin K epoxide reductase in the hepatocyte"], a:0, r:"Arachidonic acid is converted by cyclooxygenase-1 into prostaglandin intermediates (Sec. XI)."},
  {q:"Which enzyme makes thromboxane A2 from the prostaglandin intermediates?", lvl:1, opts:["Cyclooxygenase-1 in a second catalytic step", "Phospholipase A2 released on platelet activation", "Plasmin generated from circulating plasminogen", "Thromboxane synthase, completing the pathway"], a:3, r:"These intermediates are subsequently converted into thromboxane A2 by thromboxane synthase (Sec. XI)."},
  {q:"Which is NOT a listed function of thromboxane A2?", lvl:1, opts:["Amplification of the activation of the platelet", "Promotion of aggregation between the platelets", "Vasodilation of the injured arterial segment", "Recruitment of additional platelets to the site"], a:2, r:"Thromboxane A2 causes vasoconstriction, not vasodilation (Sec. XI)."},
  {q:"How does aspirin inhibit cyclooxygenase-1?", lvl:1, opts:["Reversibly, by competing with the arachidonic acid", "Irreversibly, by acetylating the platelet enzyme", "Indirectly, by acting through the protein antithrombin", "Allosterically, by raising the platelet cyclic AMP"], a:1, r:"Irreversibly inhibits COX-1 in platelets by irreversible acetylation (Sec. XI)."},
  {q:"How long does aspirin's antiplatelet effect last?", lvl:1, opts:["Approximately `24` hours after the final oral dose", "Approximately `36` hours, matching the drug's half life", "Approximately `7` to `10` days, the platelet lifespan", "Approximately `1` month after therapy is discontinued"], a:2, r:"The effect persists throughout the platelet lifespan, approximately 7 to 10 days (Sec. XI)."},
  {q:"Why does the aspirin effect last that long?", lvl:1, opts:["Because the drug accumulates in the platelet granules", "Because aspirin is slowly released from its binding to plasma albumin", "Because the bone marrow stops producing new platelets", "Because platelets cannot synthesise new cyclooxygenase-1"], a:3, r:"Because platelets cannot synthesize new COX-1 (Sec. XI)."},
  {q:"For whom is aspirin primary prophylaxis indicated?", lvl:1, opts:["Any adult over the age of `70` whatever the bleeding risk", "All patients with a previous vascular event of any kind", "Adults `40` to `70` at high atherosclerotic risk with low bleeding risk", "Any patient who has previously tolerated aspirin therapy"], a:2, r:"Primary prophylaxis in adults 40 to 70 years old with high atherosclerotic cardiovascular risk and low bleeding risk (Sec. XII)."},
  {q:"How is aspirin resistance defined?", lvl:1, opts:["Failure of the bleeding time to lengthen after a single dose", "Any gastrointestinal intolerance that forces the drug to be withdrawn early", "Recurrent thrombosis on antiplatelet therapy in a compliant patient", "An allergic reaction occurring within hours of the first dose"], a:2, r:"Recurrent thrombosis while on antiplatelet therapy in a compliant patient (Sec. XII)."},
  {q:"What incidence does the trans give for aspirin resistance?", lvl:1, opts:["`1%` to `4%` of all patients receiving the drug", "`30%` to `40%` of patients in the quoted studies", "Less than `1%` of the patients treated with aspirin", "`5%` to `75%`, a notably wide quoted range"], a:3, r:"Incidence: 5 to 75 percent (Sec. XII)."},
  {q:"What do the thienopyridines block?", lvl:1, opts:["The glycoprotein IIb/IIIa fibrinogen receptor", "The ADP P2Y12 receptor, irreversibly", "The platelet enzyme cyclooxygenase-1", "The protease-activated receptor 1 on the platelet"], a:1, r:"Irreversibly block the ADP P2Y12 receptor on platelets (Sec. XIII)."},
  {q:"What effect do thienopyridines have on prostaglandin metabolism?", lvl:1, opts:["They inhibit it as strongly as aspirin does", "They have no effect on prostaglandin metabolism", "They increase prostaglandin production in the platelet", "They inhibit it only at the higher therapeutic doses"], a:1, r:"**No effect on prostaglandin metabolism** (Sec. XIII)."},
  {q:"What is the dose of ticlopidine?", lvl:1, opts:["`75 mg` once daily", "`180 mg` as a single loading dose", "`2.08 mg` once daily", "`250 mg` once daily"], a:3, r:"**Dose: 250 mg once daily** (Sec. XIII)."},
  {q:"Which adverse effect is listed for ticlopidine?", lvl:1, opts:["Reversible alopecia with long-term administration", "Thrombotic thrombocytopenic purpura", "Mineralocorticoid deficiency and hyperkalemia", "Osteoporosis with spontaneous bone fractures"], a:1, r:"Adverse effects: nausea, dyspepsia, diarrhea, hemorrhage, leukopenia, thrombotic thrombocytopenic purpura (Sec. XIII)."},
  {q:"Which cytochrome enzyme activates clopidogrel?", lvl:1, opts:["CYP3A4, which also handles the factor Xa inhibitors", "CYP2C19, the isoform named in the trans", "CYP2D6, the enzyme with the common poor metaboliser phenotype", "CYP1A2, the enzyme induced by cigarette smoking"], a:1, r:"A prodrug that requires activation via the cytochrome P450 enzyme isoform CYP2C19 (Sec. XIII)."},
  {q:"Which drug should be used with caution alongside clopidogrel?", lvl:1, opts:["Amiodarone, used for rate control in atrial fibrillation", "Rifampin, a potent inducer of hepatic enzymes", "Omeprazole, which impairs the activating enzyme", "Cholestyramine, which binds drugs in the intestinal lumen"], a:2, r:"Used with caution with drugs that impair CYP2C19, for example omeprazole (Sec. XIII)."},
  {q:"What is the clopidogrel loading dose in acute coronary syndrome?", lvl:1, opts:["`300 mg`, followed by `75 mg` daily", "`600 mg`, followed by `150 mg` daily", "`180 mg`, followed by `90 mg` twice daily", "`60 mg`, followed by `10 mg` once daily"], a:0, r:"ACS: 300 mg loading dose then 75 mg per day (Sec. XIII)."},
  {q:"How quickly does a 300 mg clopidogrel load give 80 percent platelet inhibition?", lvl:1, opts:["Within `30 minutes` of the oral loading dose", "Within `5 hours` of the oral loading dose", "Within `24 hours` of the oral loading dose", "Within `3` to `5` days of continuous treatment"], a:1, r:"80 percent of platelet inhibition within 5 hours after a 300 mg oral loading dose (Sec. XIII)."},
  {q:"Why is clopidogrel preferred over ticlopidine?", lvl:1, opts:["It has fewer side effects and a simpler dosing requirement", "It produces a deeper degree of platelet inhibition", "It acts at a different platelet receptor altogether", "It can be given safely to patients after a stroke"], a:0, r:"Preferred over ticlopidine due to fewer side effects and dosing requirement (Sec. XIII)."},
  {q:"What is the prasugrel regimen in acute coronary syndrome?", lvl:1, opts:["`60 mg` loading dose then `10 mg` once daily", "`300 mg` loading dose then `75 mg` once daily", "`180 mg` loading dose then `90 mg` twice daily", "`250 mg` twice daily without a loading dose"], a:0, r:"ACS: 60 mg loading dose then 10 mg once daily with aspirin (Sec. XIII)."},
  {q:"What is the contraindication to prasugrel?", lvl:1, opts:["A history of transient ischemic attack or stroke", "Concurrent therapy with any proton pump inhibitor such as omeprazole", "Any degree of chronic kidney disease", "A previous percutaneous coronary intervention"], a:0, r:"Contraindication: history of TIA or stroke (Sec. XIII)."},
  {q:"How does prasugrel compare with clopidogrel?", lvl:1, opts:["Less potent, but with a considerably lower risk of serious bleeding", "Equally potent, with an identical adverse effect profile", "More potent, but with increased major and minor bleeding", "Less potent, and dependent on the same activating enzyme"], a:2, r:"More potent than clopidogrel in reducing major adverse cardiovascular events but with increased major and minor bleeding (Sec. XIII)."},
  {q:"Which P2Y12 inhibitor is reversible?", lvl:1, opts:["Clopidogrel, the prodrug activated by CYP2C19", "Prasugrel, which has no cytochrome P450 interactions", "Ticlopidine, the oldest member of the group", "Ticagrelor, described as a reversible inhibitor"], a:3, r:"**Ticagrelor reversibly inhibits P2Y12 receptors** (Sec. IX)."},
  {q:"What is the ticagrelor maintenance dose?", lvl:1, opts:["`10 mg` once daily after a `60 mg` loading dose", "`90 mg` twice daily after a `180 mg` loading dose", "`75 mg` once daily after a `300 mg` oral loading dose", "`250 mg` once daily without any loading dose"], a:1, r:"Dose: 180 mg loading dose then 90 mg twice daily (Sec. XIV)."},
  {q:"Which P2Y12 inhibitor is given parenterally?", lvl:1, opts:["Ticagrelor, which is taken orally twice each day", "Prasugrel, taken orally once each day", "Cangrelor, approved for intravenous use", "Clopidogrel, taken orally once each day"], a:2, r:"Cangrelor is a parenteral P2Y12 inhibitor approved for IV use (Sec. XIV)."},
  {q:"Who is cangrelor indicated for?", lvl:1, opts:["Patients undergoing coronary intervention without previous P2Y12 therapy", "Patients with heparin-induced thrombocytopenia needing intervention", "Patients with a mechanical heart valve requiring bridging", "Patients with hemophilia A who need a dental extraction"], a:0, r:"Approved for IV use in coronary interventions in patients without previous ADP P2Y12 inhibitor therapy (Sec. XIV)."},
  {q:"What receptor does vorapaxar antagonise?", lvl:1, opts:["The platelet protease-activated receptor 1", "The ADP P2Y12 receptor coupled to the Gi protein", "The glycoprotein IIb/IIIa fibrinogen receptor", "The GPIb-IX-V von Willebrand factor receptor"], a:0, r:"Platelet protease receptor 1 antagonist (Sec. XIV)."},
  {q:"How long after stopping vorapaxar does 50 percent platelet inhibition remain?", lvl:1, opts:["Seven to ten days after the final dose", "One month after cessation of the therapy", "Twenty-four hours after the final dose", "Three to five days after the last dose was taken"], a:1, r:"50 percent inhibition of platelet aggregation remaining after 1 month after cessation of therapy (Sec. XIV)."},
  {q:"What is the dose of vorapaxar?", lvl:1, opts:["`2.08 mg` once daily", "`20.8 mg` once daily", "`2.08 mg` twice daily", "`208 mg` once daily"], a:0, r:"**Dose: 2.08 mg once daily** (Sec. XIV)."},
  {q:"What do the glycoprotein IIb/IIIa antagonists prevent?", lvl:1, opts:["The binding of von Willebrand factor to exposed collagen", "The binding of fibrinogen to the activated platelets", "The release of thromboxane A2 from the platelet", "The conversion of prothrombin into active thrombin"], a:1, r:"Prevent binding of fibrinogen to activated platelets (Sec. XV)."},
  {q:"Which disorder results from a lack of the GPIIb/IIIa receptor?", lvl:1, opts:["Bernard-Soulier syndrome of giant platelets", "Von Willebrand disease, the commonest inherited bleed", "Christmas disease, also known as hemophilia B", "Glanzmann thrombasthenia, a bleeding disorder"], a:3, r:"Glanzmann's thrombasthenia is a bleeding disorder due to lack of this receptor (Sec. XV)."},
  {q:"Which GPIIb/IIIa antagonist is a chimeric monoclonal antibody?", lvl:1, opts:["Eptifibatide, which is derived from a rattlesnake venom", "Abciximab, the first agent approved in the class", "Tirofiban, the peptidomimetic used locally", "Cangrelor, the parenteral P2Y12 inhibitor"], a:1, r:"Abciximab: first agent approved in this class, a chimeric monoclonal antibody with a non-RGD motif (Sec. XV)."},
  {q:"Which GPIIb/IIIa antagonist is derived from rattlesnake venom?", lvl:1, opts:["Abciximab, an antibody with a non-RGD motif", "Tirofiban, a peptidomimetic carrying an RGD sequence motif", "Bivalirudin, a bivalent inhibitor of thrombin", "Eptifibatide, a cyclic peptide with an RGD motif"], a:3, r:"Eptifibatide: cyclic peptide derived from rattlesnake venom containing an RGD motif (Sec. XV)."},
  {q:"Which GPIIb/IIIa antagonist did the lecturer say is usually used locally?", lvl:1, opts:["Abciximab, given as a single bolus before the procedure", "Tirofiban, injected and given by continuous infusion", "Eptifibatide, given with heparin in the catheter laboratory", "Cangrelor, given before any oral agent is loaded"], a:1, r:"Locally, Tirofiban is usually used (Sec. XV)."},
  {q:"What does cyclic AMP act as inside the platelet?", lvl:1, opts:["The second messenger that triggers the shape change", "The substrate that phosphodiesterase manufactures", "The direct ligand for the GPIIb/IIIa receptor", "An intracellular brake on platelet activation"], a:3, r:"Cyclic AMP acts as an intracellular brake in platelet activation (Sec. XVI)."},
  {q:"What do phosphodiesterase enzymes normally do?", lvl:1, opts:["Synthesise cyclic AMP from adenosine triphosphate", "Convert arachidonic acid into thromboxane A2", "Activate the GPIIb/IIIa receptor on the platelet", "Break cyclic AMP down into AMP"], a:3, r:"PDE enzymes normally break down cyclic AMP into AMP (Sec. XVI)."},
  {q:"How does dipyridamole inhibit platelet function?", lvl:1, opts:["By irreversibly acetylating platelet cyclooxygenase-1", "By antagonising the protease-activated receptor 1", "By inhibiting adenosine uptake and cyclic GMP phosphodiesterase", "By blocking the ADP P2Y12 receptor reversibly"], a:2, r:"Inhibits platelet function by inhibiting adenosine uptake and cGMP phosphodiesterase activity (Sec. XVI)."},
  {q:"What is cilostazol used primarily to treat?", lvl:1, opts:["Intermittent claudication in peripheral artery disease", "Acute coronary syndrome during angioplasty", "Stroke prevention in patients with non-valvular atrial fibrillation", "Deep vein thrombosis of the lower extremity"], a:0, r:"Used primarily to treat intermittent claudication in PAD (Sec. XVI)."},
  {q:"In which condition must cilostazol not be used?", lvl:1, opts:["Chronic kidney disease of any stage", "Peripheral artery disease with claudication", "Heart failure, which the lecturer named explicitly", "A previous transient ischemic attack"], a:2, r:"It cannot be used in patients with heart failure (Sec. XVI)."},
  {q:"Why is secondary hemostasis necessary?", lvl:1, opts:["The platelet plug forms too slowly to stop any bleeding", "Platelets cannot adhere without a fibrin scaffold first", "Vasoconstriction alone cannot narrow the injured vessel", "The platelet plug cannot withstand circulating blood pressure"], a:3, r:"The platelet plug is not strong enough to withstand the pressure of circulating blood (Sec. XVII)."},
  {q:"What is the common synonym for factor I?", lvl:1, opts:["Prothrombin, the precursor of active thrombin", "Tissue thromboplastin released at the injury", "Proaccelerin in the common coagulation pathway", "Fibrinogen, the precursor of the fibrin clot"], a:3, r:"Factor I is fibrinogen (Sec. XVIII)."},
  {q:"What is the common synonym for factor III?", lvl:1, opts:["Calcium, the divalent cation of the cascade", "Proconvertin of the extrinsic pathway", "Antihemophilic factor of the intrinsic pathway", "Tissue thromboplastin, the tissue factor"], a:3, r:"Factor III is tissue thromboplastin (Sec. XVIII)."},
  {q:"Which coagulation factor is calcium?", lvl:1, opts:["Factor IV in the numbered series", "Factor III in the numbered series", "Factor V in the numbered series", "Factor II in the numbered series"], a:0, r:"Factor IV is calcium (Sec. XVIII)."},
  {q:"What is the common synonym for factor IX?", lvl:1, opts:["Stuart-Prower factor of the common pathway", "Christmas factor, or plasma thromboplastin component", "Plasma thromboplastin antecedent, factor XI", "Hageman factor, the contact activation factor"], a:1, r:"Factor IX is Christmas factor, plasma thromboplastin component (Sec. XVIII)."},
  {q:"What is the common synonym for factor X?", lvl:1, opts:["Christmas factor of the intrinsic pathway", "Stuart-Prower factor of the common pathway", "Proconvertin of the extrinsic pathway", "Fibrin-stabilizing factor at the end of the cascade"], a:1, r:"Factor X is Stuart-Prower factor (Sec. XVIII)."},
  {q:"What is the common synonym for factor XIII?", lvl:1, opts:["Hageman factor, which starts contact activation", "Plasma thromboplastin antecedent, factor XI", "Antihemophilic factor of the tenase complex", "Fibrin-stabilizing factor, which cross-links the clot"], a:3, r:"Factor XIII is fibrin-stabilizing factor (Sec. XVIII)."},
  {q:"Which factors does warfarin block the synthesis of?", lvl:1, opts:["Factors V, VIII, XI and XII of the intrinsic pathway", "Factors II, VII, IX and X, plus proteins C and S", "Factors I, III, IV and XIII alone", "Only factors II and X of the common pathway"], a:1, r:"Warfarin blocks the synthesis of II, VII, IX, X and proteins C and S (Sec. XVIII)."},
  {q:"Which factor is the target of dabigatran?", lvl:1, opts:["Factor Xa in the common pathway", "Factor VIIa complexed with tissue factor", "Factor XIIIa at the end of the cascade", "Factor IIa, that is thrombin itself"], a:3, r:"**Heparin and dabigatran act on IIa** (Sec. XVIII)."},
  {q:"What is the surface contact sequence of the cascade?", lvl:1, opts:["`12` then `11` then `9` then `8` then `10`", "`7` then `10` then `5` then `2` then `1`", "`10` then `5` then `2` then `1` then `13`", "`11` then `12` then `8` then `9` then `10`"], a:0, r:"Surface contact: 12, 11, 9, 8, 10 (Sec. XIX)."},
  {q:"What is the tissue damage sequence of the cascade?", lvl:1, opts:["`12` then `11`", "`10` then `5`", "`9` then `8`", "`7` then `10`"], a:3, r:"Tissue damage: 7 then 10 (Sec. XIX)."},
  {q:"What is the common pathway sequence?", lvl:1, opts:["`10` then `5` then `2` then `1` then `13`", "`12` then `11` then `9` then `8` then `10`", "`7` then `10` then `9` then `8` then `1`", "`1` then `2` then `5` then `10` then `13`"], a:0, r:"Common: 10, 5, 2, 1, 13 (Sec. XIX)."},
  {q:"What triggers the extrinsic pathway?", lvl:1, opts:["Contact with the inner surface of the injured blood vessel", "Activation of factor X by the tenase complex", "Binding of von Willebrand factor to platelet GPIb", "Exposure of tissue factor III after a vascular injury"], a:3, r:"Begins when tissue factor III becomes exposed after a vascular injury (Sec. XIX)."},
  {q:"What forms the tenase complex?", lvl:1, opts:["Factor Xa together with factor Va", "Factor IXa together with factor VIIIa", "Tissue factor together with factor VIIa", "Thrombin together with thrombomodulin"], a:1, r:"Tenase complex: IXa with VIIIa (Sec. XIX)."},
  {q:"Which enzyme converts fibrinogen to fibrin?", lvl:1, opts:["Plasmin, the fibrinolytic enzyme", "Factor Xa of the common pathway", "Thrombin, that is factor IIa", "Factor XIIIa, the stabilizing factor"], a:2, r:"Thrombin, or factor IIa, is the central enzyme which converts fibrinogen to fibrin clot (Sec. XIX)."},
  {q:"What does antithrombin inactivate?", lvl:1, opts:["Only factor Xa of the common pathway", "Only thrombin among all the proteases", "Factors Va and VIIIa of the two cofactor steps", "Proteases IIa, IXa, Xa, XIa and XIIa"], a:3, r:"Antithrombin inactivates proteases IIa, IXa, Xa, XIa and XIIa (Sec. XXI)."},
  {q:"By how much do the heparins accelerate antithrombin?", lvl:1, opts:["About `1000`-fold", "About `100`-fold", "About `10`-fold", "About `10000`-fold"], a:0, r:"The catalytic action of these drugs is 1000-fold (Sec. XXI)."},
  {q:"What is the loading dose of unfractionated heparin?", lvl:1, opts:["`15` to `22 units/kg`", "`200 units/kg` once daily", "`5000 units` subcutaneously", "`80` to `100 units/kg`"], a:3, r:"80 to 100 units per kg loading dose (Sec. XXI)."},
  {q:"What is the therapeutic aPTT range for unfractionated heparin?", lvl:1, opts:["`2` to `3` times the baseline value", "`0.3` to `0.7` times the baseline aPTT value", "`2.5` to `3.5` times the baseline value", "`1.5` to `2.5` times the baseline value"], a:3, r:"Therapeutic range: aPTT 1.5 to 2.5 times the baseline (Sec. XXI)."},
  {q:"How is heparin reversed?", lvl:1, opts:["Vitamin K1 given slowly by the intravenous route", "Idarucizumab `5 g` given intravenously", "Protamine sulfate `1 mg` IV per `100 units` of heparin", "Andexanet alfa or four-factor prothrombin complex"], a:2, r:"Reversal: protamine sulfate 1 mg IV for every 100 units heparin (Sec. XXI)."},
  {q:"When does heparin-induced thrombocytopenia typically appear?", lvl:1, opts:["Within the first hour of the loading dose", "After `3` to `6` months of continuous therapy", "Only after a second exposure years later", "After `3` to `5` days of heparin, with no other cause"], a:3, r:"Manifests as a decrease in platelet count after 3 to 5 days of initiation of heparin (Sec. XXI)."},
  {q:"Which toxicity of unfractionated heparin is reversible on stopping it?", lvl:1, opts:["Osteoporosis with spontaneous fractures", "Heparin-induced thrombocytopenia with thrombosis", "Alopecia, which the trans lists as reversible", "Mineralocorticoid deficiency from adrenal suppression"], a:2, r:"Toxicity: bleeding, HIT, reversible alopecia, allergy, osteoporosis and spontaneous fractures, mineralocorticoid deficiency (Sec. XXI)."},
  {q:"Which drugs belong to the low molecular weight heparin group?", lvl:1, opts:["Enoxaparin, dalteparin and tinzaparin", "Fondaparinux, bivalirudin and argatroban", "Rivaroxaban, apixaban and edoxaban", "Alteplase, reteplase and tenecteplase"], a:0, r:"**Enoxaparin, dalteparin, tinzaparin** (Sec. XXII)."},
  {q:"What is the therapeutic dose of low molecular weight heparin?", lvl:1, opts:["`40 mg` subcutaneously once each day", "`80` to `100 units/kg` as a loading dose", "`5000 units` given subcutaneously once each day", "`1 mg/kg` subcutaneously every `12 hours`"], a:3, r:"Therapeutic dose: 1 mg per kg subcutaneously every 12 hours (Sec. XXII)."},
  {q:"When does low molecular weight heparin need monitoring?", lvl:1, opts:["In every patient, by the aPTT, as with heparin", "In renal insufficiency, obesity and pregnancy", "Only in patients over the age of `80`", "Only in patients also taking an antiplatelet drug"], a:1, r:"No monitoring except in renal insufficiency, obesity and pregnancy (Sec. XXII)."},
  {q:"What is the half life of fondaparinux?", lvl:1, opts:["`36 hours`, like that of warfarin", "`5` to `9 hours`, like that of rivaroxaban", "`12` to `17 hours`, like that of dabigatran", "`15 hours`, allowing once daily dosing"], a:3, r:"Long half life: 15 hours, given once daily subcutaneously (Sec. XXII)."},
  {q:"Does protamine reverse fondaparinux?", lvl:1, opts:["Yes, at the same dose used for unfractionated heparin", "Yes, but only at twice the usual protamine dose", "Yes, but only within one hour of the injection", "No, protamine is not effective against fondaparinux"], a:3, r:"Protamine is not effective in reversing the activity of fondaparinux (Sec. XXII)."},
  {q:"Which enzyme does warfarin inhibit?", lvl:1, opts:["Cyclooxygenase-1 in the circulating platelet", "Thrombin, the central enzyme of the cascade", "Vitamin K epoxide reductase, coded by VKORC1", "Plasminogen activator released by the endothelium"], a:2, r:"Inhibits vitamin K epoxide reductase, preventing reduction of vitamin K epoxide back to active vitamin K (Sec. XXIII)."},
  {q:"What is the half life of warfarin?", lvl:1, opts:["`12 hours`", "`36 hours`", "`6 hours`", "`60 hours`"], a:1, r:"**Long half life of 36 hours** (Sec. XXIII)."},
  {q:"Which warfarin enantiomer is more potent?", lvl:1, opts:["R-warfarin, about `4` times more potent", "They are of exactly equal potency", "Potency depends only on the albumin binding", "S-warfarin, about `4` times more potent"], a:3, r:"Composed of equal amounts of S-warfarin, which is 4 times more potent, and R-warfarin (Sec. XXIII)."},
  {q:"Which clotting factor has the shortest half life?", lvl:1, opts:["Factor IX, at `24 hours`, the next shortest", "Factor X, at `40 hours`", "Factor II, at `60 hours`", "Factor VII, at `6 hours`"], a:3, r:"Factor VII half life is 6 hours (Sec. XXIII)."},
  {q:"What is the half life of protein C?", lvl:1, opts:["`30 hours`, which is the half life given for protein S", "`60 hours`, which is the half life given for factor II", "`4` to `6 hours`, the shortest in Table No. 3", "`24 hours`, which is the half life given for factor IX"], a:2, r:"Protein C half life is 4 to 6 hours (Sec. XXIII)."},
  {q:"How long does full anticoagulation with warfarin take?", lvl:1, opts:["`5` to `7` days, after the procoagulants fall", "`8` to `12 hours`, the delay in onset of action", "`24 hours`, once the first dose is absorbed", "`3` to `5` days, the same as for heparin"], a:0, r:"Late effect: decrease in procoagulant giving full anticoagulation in 5 to 7 days (Sec. XXIII)."},
  {q:"Which drug increases the prothrombin time by a pharmacokinetic mechanism?", lvl:1, opts:["Amiodarone, listed first in Table No. 4", "Rifampin, a potent enzyme inducer", "Cholestyramine, which binds drugs in the gut", "Barbiturates, which induce hepatic enzymes"], a:0, r:"Table No. 4: amiodarone increases prothrombin time (Sec. XXIV)."},
  {q:"Which drug decreases the prothrombin time?", lvl:1, opts:["Fluconazole, by inhibiting hepatic enzymes", "Metronidazole, by inhibiting warfarin metabolism", "Trimethoprim-sulfamethoxazole, by the same route", "Rifampin, by inducing hepatic enzymes"], a:3, r:"Table No. 4: rifampin decreases prothrombin time (Sec. XXIV)."},
  {q:"Which body factor increases the prothrombin time?", lvl:1, opts:["Hypothyroidism, which slows metabolism", "Hyperthyroidism, listed in Table No. 5", "Hereditary resistance to oral anticoagulation", "Chronic kidney disease of any stage"], a:1, r:"Table No. 5 body factors: hepatic disease and hyperthyroidism increase prothrombin time (Sec. XXIV)."},
  {q:"What is the therapeutic INR for prophylaxis and treatment of thrombotic disease?", lvl:1, opts:["`2.5` to `3.5`", "`1.5` to `2.5`", "`2` to `3`", "`3` to `4`"], a:2, r:"INR 2 to 3 for prophylaxis and treatment of thrombotic disease (Sec. XXIV)."},
  {q:"What is the therapeutic INR for artificial heart valves?", lvl:1, opts:["`2` to `3`", "`2.5` to `3.5`", "`1.5` to `2.5`", "`4` to `5`"], a:1, r:"INR 2.5 to 3.5 for artificial heart valves and conditions with increased thrombotic risk (Sec. XXIV)."},
  {q:"What is warfarin resistance most commonly associated with?", lvl:1, opts:["Chronic kidney disease requiring dialysis", "Concurrent treatment with a proton pump inhibitor", "Advanced cancers, that is Trousseau syndrome", "Pregnancy, especially in the first trimester"], a:2, r:"Warfarin resistance most commonly seen in patients with advanced cancers, Trousseau syndrome (Sec. XXIV)."},
  {q:"Which drugs are the oral direct factor Xa inhibitors?", lvl:1, opts:["Rivaroxaban, apixaban, edoxaban and betrixaban", "Dabigatran, bivalirudin, argatroban and hirudin", "Enoxaparin, dalteparin, tinzaparin and fondaparinux", "Alteplase, reteplase, tenecteplase and urokinase"], a:0, r:"**Rivaroxaban, apixaban, edoxaban, betrixaban** (Sec. XXV)."},
  {q:"What is the brand name of rivaroxaban?", lvl:1, opts:["Eliquis", "Savaysa", "Xarelto", "Pradaxa"], a:2, r:"Rivaroxaban brand name: Xarelto (Sec. XXV)."},
  {q:"What is the brand name of apixaban?", lvl:1, opts:["Eliquis", "Xarelto", "Savaysa", "Coumadin"], a:0, r:"Apixaban brand name: Eliquis (Sec. XXV)."},
  {q:"What is the half life of rivaroxaban?", lvl:1, opts:["`12 hours`", "`5` to `9 hours`", "`10` to `14 hours`", "`19` to `27 hours`"], a:1, r:"Rivaroxaban half life: 5 to 9 hours (Sec. XXV)."},
  {q:"Which factor Xa inhibitor is excreted by the liver?", lvl:1, opts:["Betrixaban, the only one with liver excretion listed", "Edoxaban, which is excreted in the urine", "Rivaroxaban, excreted in urine and feces", "Apixaban, excreted in urine and feces"], a:0, r:"Betrixaban excretion: liver (Sec. XXV)."},
  {q:"What is the reversal agent for rivaroxaban and apixaban?", lvl:1, opts:["Andexanet, or four-factor prothrombin complex concentrate", "Idarucizumab, a monoclonal antibody Fab fragment", "Protamine sulfate given by the intravenous route", "Vitamin K1 given orally or by slow infusion"], a:0, r:"Reversal agent: andexanet; 4F PCC (Sec. XXV)."},
  {q:"Which is the only direct oral thrombin inhibitor?", lvl:1, opts:["Argatroban", "Dabigatran", "Bivalirudin", "Rivaroxaban"], a:1, r:"Dabigatran: only direct oral thrombin inhibitor (Sec. XXVI)."},
  {q:"Which direct thrombin inhibitors are bivalent?", lvl:1, opts:["Argatroban and melagatran", "Dabigatran and rivaroxaban", "Hirudin and bivalirudin", "Fondaparinux and enoxaparin"], a:2, r:"Hirudin and bivalirudin are large bivalent DTIs (Sec. XXVI)."},
  {q:"How is argatroban monitored?", lvl:1, opts:["By the activated partial thromboplastin time", "By the international normalised ratio", "By anti-Xa units measured in plasma", "By the platelet count alone"], a:0, r:"Monitored by aPTT (Sec. XXVI)."},
  {q:"What limits argatroban clearance?", lvl:1, opts:["Renal function, so the dose is reduced in kidney disease", "Plasma albumin concentration", "Liver function, so the dose is reduced in liver disease", "The activity of the P-glycoprotein pump"], a:2, r:"Its clearance is not affected by renal disease but is dependent on liver function (Sec. XXVI)."},
  {q:"Where does hirudin come from?", lvl:1, opts:["Rattlesnake venom, as a cyclic peptide carrying an RGD motif", "Streptococcal culture, as a bacterial protein that complexes plasminogen", "Leech saliva, available for a time as recombinant lepirudin", "Human kidney tissue, as a native enzyme acting on plasminogen"], a:2, r:"**Specific, irreversible thrombin inhibitor from leech saliva** (Sec. XXVI)."},
  {q:"What is the oral bioavailability of dabigatran?", lvl:1, opts:["`3%` to `7%`", "`34%`", "`50%`", "`100%`"], a:0, r:"Oral bioavailability: 3 to 7 percent (Sec. XXVI)."},
  {q:"What is the reversal agent for dabigatran?", lvl:1, opts:["Andexanet alfa given intravenously", "Protamine sulfate titrated against the last dose given", "Idarucizumab `5 g` given intravenously", "Vitamin K1 with fresh frozen plasma"], a:2, r:"Reversal agent: idarucizumab 5 g IV (Sec. XXVI)."},
  {q:"What is idarucizumab?", lvl:1, opts:["A humanized monoclonal antibody Fab fragment", "A recombinant decoy factor Xa molecule", "A positively charged protein from fish sperm", "A plasma-derived concentrate of clotting factors"], a:0, r:"A humanized monoclonal antibody Fab fragment that binds to dabigatran (Sec. XXVI)."},
  {q:"What is the active fibrinolytic enzyme?", lvl:1, opts:["Plasmin, derived from circulating plasminogen", "Thrombin, derived from circulating prothrombin", "Urokinase, synthesised by the human kidney", "Tissue plasminogen activator from the endothelium"], a:0, r:"**Plasmin is the active fibrinolytic enzyme** (Sec. XXVII)."},
  {q:"What happens at pharmacologic levels of plasminogen activation?", lvl:1, opts:["Clot specificity improves and bleeding risk falls", "Fibrinolysis stops completely until the drug is cleared", "Clot specificity is lost and a systemic lytic state develops", "Only venous clots are dissolved, sparing arterial clots"], a:2, r:"At pharmacologic levels, clot specificity is lost and a systemic lytic state is created, causing increased bleeding risk (Sec. XXVII)."},
  {q:"What is streptokinase?", lvl:1, opts:["A human enzyme synthesised by the kidney", "A protein synthesised by streptococci", "A recombinant tissue plasminogen activator", "A synthetic lysine analog that blocks plasminogen"], a:1, r:"Protein synthesized by streptococci (Sec. XXVII)."},
  {q:"What does urokinase do?", lvl:1, opts:["Directly converts plasminogen to active plasmin", "Forms a complex with plasminogen before acting", "Preferentially activates fibrin-bound plasminogen", "Competitively inhibits plasminogen activation"], a:0, r:"Human enzyme synthesized by the kidney that directly converts plasminogen to active plasmin (Sec. XXVII)."},
  {q:"Which agents are the recombinant tissue plasminogen activators?", lvl:1, opts:["Streptokinase, urokinase and anistreplase", "Alteplase, reteplase and tenecteplase", "Aminocaproic acid and tranexamic acid", "Andexanet, idarucizumab and protamine"], a:1, r:"**Alteplase, reteplase, tenecteplase** (Sec. XXVII)."},
  {q:"Which fibrinolytic is named for acute ischemic stroke?", lvl:1, opts:["Alteplase", "Streptokinase", "Urokinase", "Tenecteplase"], a:0, r:"Acute ischemic stroke (alteplase) (Sec. XXVII)."},
  {q:"Which vitamin K form is found in food?", lvl:1, opts:["Vitamin K2, menaquinone", "Vitamin K3, menadione", "Vitamin K1, phytonadione", "Vitamin K4, menadiol"], a:2, r:"Vitamin K1 (phytonadione) found in food (Sec. XXVIII)."},
  {q:"What is the onset of vitamin K1?", lvl:1, opts:["`30 minutes`, with full effect by `6 hours`", "`6 hours`, with full effect by `24 hours`", "`24 hours`, with full effect by `3` days", "`12 hours`, with full effect by `48 hours`"], a:1, r:"Onset: 6 hours; effect complete by 24 hours (Sec. XXVIII)."},
  {q:"What is the oral dose of aminocaproic acid?", lvl:1, opts:["`5 g` as a single loading dose", "`1 g` three times daily", "`250 mg` once daily", "`6 g` four times daily"], a:3, r:"Dose: oral 6 g four times daily (Sec. XXIX)."},
  {q:"In which situation must tranexamic acid not be used?", lvl:1, opts:["Adjunctive therapy given to a patient who has hemophilia and is bleeding", "Bleeding that follows the administration of fibrinolytic therapy", "Postsurgical gastrointestinal bleeding after an abdominal operation", "Disseminated intravascular coagulation or genitourinary bleeding"], a:3, r:"Must not be used in DIC or genitourinary bleeding due to risk of excessive clotting (Sec. XXIX)."},
  {q:"What does desmopressin acetate increase?", lvl:1, opts:["Factor IX activity in Christmas disease", "Fibrinogen levels in hypofibrinogenemia", "Factor VIII activity in mild hemophilia A or von Willebrand disease", "Platelet count in patients with immune thrombocytopenic purpura"], a:2, r:"Increases factor VIII activity in mild hemophilia A or von Willebrand disease (Sec. XXX)."},
  {q:"What is emicizumab?", lvl:1, opts:["A bispecific monoclonal antibody to factor IXa and factor X", "A recombinant form of activated factor VII", "A plasma fraction containing fibrinogen and factor VIII", "A monoclonal antibody Fab fragment binding dabigatran"], a:0, r:"Novel bispecific monoclonal antibody to factor IXa and factor X that replaces factor VIII (Sec. XXX)."},
  {q:"At what factor activity does spontaneous bleeding occur?", lvl:1, opts:["Less than `5%` to `10%` of normal activity", "Less than `30%` to `50%` of normal activity", "Less than `60%` of normal activity", "Less than `80%` of normal activity"], a:0, r:"Spontaneous bleeding occurs when factor activity is less than 5 to 10 percent of normal (Sec. XXXI)."},
  {q:"Which deficiency needs no treatment at all?", lvl:1, opts:["Factor XI deficiency, hemophilia C", "Factor XII deficiency, the Hageman defect", "Factor XIII deficiency", "Factor V deficiency"], a:1, r:"Factor XII Hageman defect: treatment not necessary (Sec. XXXI)."},
  {q:"What is the hemostatic level required for factor XIII?", lvl:1, opts:["`5%`, the lowest in Table No. 8", "`20%`, the same as factor V", "`25%`, the same as factor X", "`30%`, the same as von Willebrand factor"], a:0, r:"Factor XIII hemostatic level: 5 percent (Sec. XXXI)."},
  {q:"What is the role of the D-dimer test according to the lecturer?", lvl:1, opts:["A confirmatory test that establishes a pulmonary embolism", "A test that locates the emboli within the pulmonary arteries", "A screening test in the outpatient setting to rule out pulmonary embolism", "A test used to monitor the response to anticoagulation"], a:2, r:"D-dimer test is just a screening test in the OPD to rule out your pulmonary embolism (Sec. XXXII)."},
  {q:"What is CT pulmonary angiography used for?", lvl:1, opts:["Locating the emboli within the pulmonary circulation", "Screening low-risk outpatients for pulmonary embolism", "Measuring the degree of anticoagulation achieved", "Detecting a deep vein thrombosis in the calf"], a:0, r:"CTPA is for the location of emboli (Sec. XXXII)."},
  {q:"What duration of therapy does the trans give for this provoked event?", lvl:1, opts:["`5` to `7` days", "`12` months at minimum", "`3` to `6` months", "Lifelong anticoagulation"], a:2, r:"Duration of therapy: 3 to 6 months, provoked event from contraceptive use (Sec. XXXII)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why does a defect in primary hemostasis produce surface rather than deep bleeding?", lvl:3, opts:["Because fibrin is produced only in the deeper muscular compartments", "Because the coagulation cascade never operates in mucosal tissue at all", "Because the platelet plug is what seals the small mucosal and cutaneous vessels", "Because surface vessels contain no von Willebrand factor to begin with"], a:2, r:"Defects in primary hemostasis cause mucocutaneous bleeding with injury (Sec. IV)."},
  {q:"Why is antiplatelet therapy central in arterial but not venous thrombosis?", lvl:3, opts:["Because platelets are present only within the arterial circulation", "Because the arterial clot is platelet-rich while the venous clot is fibrin-rich", "Because anticoagulants cannot reach the high pressure arterial bed", "Because arterial clots form more slowly and allow time for the drug"], a:1, r:"Arterial thrombi are platelet-rich; venous thrombi are fibrin-rich with trapped red cells (Sec. V)."},
  {q:"Why does a healthy endothelium prevent clotting rather than simply not cause it?", lvl:3, opts:["It forms a physical barrier that platelets are unable to cross", "It continuously releases plasmin into the circulating blood", "It absorbs the circulating clotting factors before they can be activated", "It actively makes prostacyclin, nitric oxide, thrombomodulin and TFPI"], a:3, r:"The endothelium is not simply a passive covering; it actively prevents unnecessary clot formation (Sec. VI)."},
  {q:"How does the Gi coupling of P2Y12 explain the effect of ADP on platelets?", lvl:3, opts:["Gi activates adenylyl cyclase, so cyclic AMP rises and platelet activation follows", "Gi raises cyclic GMP, which directly opens the GPIIb/IIIa receptor", "Gi inhibits adenylyl cyclase, so cyclic AMP falls and the brake is released", "Gi releases calcium from the dense tubular system without a messenger"], a:2, r:"Activation of P2Y12 inhibits adenylyl cyclase and decreases cAMP, reducing its inhibitory effect (Sec. IX)."},
  {q:"Why do PDE inhibitors and P2Y12 blockers converge on the same outcome?", lvl:3, opts:["Both act directly on the GPIIb/IIIa receptor and block the binding of fibrinogen to it", "Both raise intracellular cyclic AMP, one by sparing it and one by preserving its synthesis", "Both irreversibly acetylate cyclooxygenase-1 inside the circulating platelet", "Both work through antithrombin to inhibit several of the clotting proteases at once"], a:1, r:"Cyclic AMP is the intracellular brake; PDE inhibitors prevent its degradation while P2Y12 blockade prevents its fall (Sec. XVI)."},
  {q:"Why does aspirin given once daily suppress platelets for a whole week?", lvl:3, opts:["The inhibition is irreversible and the anucleate platelet cannot replace COX-1", "The drug has a plasma half life of several days at low doses", "Aspirin is stored in the platelet alpha granules and released slowly", "Aspirin suppresses the marrow production of new platelets as well"], a:0, r:"Its antiplatelet effect persists throughout the platelet lifespan because platelets cannot synthesize new COX-1 (Sec. XI)."},
  {q:"Why is clopidogrel's effect variable between patients while prasugrel's is not?", lvl:3, opts:["Clopidogrel activation depends on CYP2C19, which prasugrel does not require", "Clopidogrel binds the receptor reversibly while prasugrel binds irreversibly", "Clopidogrel acts on GPIIb/IIIa while prasugrel acts on P2Y12", "Clopidogrel is cleared renally while prasugrel is cleared hepatically"], a:0, r:"Clopidogrel is a prodrug requiring CYP2C19; prasugrel has no CYP450 interactions (Sec. XIII)."},
  {q:"Why is omeprazole singled out as a caution with clopidogrel?", lvl:3, opts:["It displaces clopidogrel from its binding sites on plasma albumin", "It accelerates the renal clearance of the active metabolite", "It directly blocks the P2Y12 receptor and competes with the drug", "It impairs CYP2C19 and so reduces the formation of active clopidogrel"], a:3, r:"Used with caution with drugs that impair CYP2C19, for example omeprazole (Sec. XIII)."},
  {q:"Why is prasugrel contraindicated after a stroke while clopidogrel is indicated for it?", lvl:3, opts:["Prasugrel does not cross into the cerebral circulation at all", "Prasugrel's greater potency raises bleeding risk in already vulnerable vessels", "Clopidogrel acts on a different platelet receptor from prasugrel", "Prasugrel is cleared too slowly to be stopped before surgery"], a:1, r:"Prasugrel is more potent but with increased major and minor bleeding; contraindicated with a history of TIA or stroke (Sec. XIII)."},
  {q:"Why does vorapaxar pose a particular problem before urgent surgery?", lvl:3, opts:["It must be reversed with idarucizumab, which is rarely stocked", "Half of its platelet inhibition is still present a month after stopping it", "It cannot be combined with aspirin in the perioperative period", "It raises the INR and so masks the true coagulation status"], a:1, r:"Long half life with 50 percent inhibition of platelet aggregation remaining after 1 month after cessation (Sec. XIV)."},
  {q:"Why does abciximab differ structurally from eptifibatide and tirofiban?", lvl:3, opts:["It binds the P2Y12 receptor rather than glycoprotein IIb/IIIa", "It is given orally while the other two are given intravenously", "It raises cyclic AMP rather than blocking a surface receptor", "It is an antibody with a non-RGD motif rather than an RGD-containing molecule"], a:3, r:"Abciximab is a chimeric monoclonal antibody with a non-RGD motif (Sec. XV)."},
  {q:"Why is Glanzmann thrombasthenia the natural model for the GPIIb/IIIa drugs?", lvl:3, opts:["The disorder is caused by a failure of von Willebrand factor binding", "The disorder is the congenital absence of exactly the receptor those drugs block", "The disorder arises from an inability to make thromboxane A2", "The disorder results from a deficiency of the fibrin-stabilizing factor"], a:1, r:"Glanzmann's thrombasthenia is a bleeding disorder due to lack of this receptor (Sec. XV)."},
  {q:"Why are two separate adhesive steps needed for a platelet plug?", lvl:3, opts:["Adhesion occurs in arteries and aggregation occurs only in veins", "Adhesion anchors platelets to the wall and aggregation links them to each other", "Adhesion requires calcium while aggregation requires magnesium", "Adhesion is reversible and aggregation is the irreversible repeat of it"], a:1, r:"vWF plus GPIb gives adhesion; fibrinogen bridging GPIIb/IIIa gives aggregation (Sec. VII and X)."},
  {q:"Why is the platelet plug alone insufficient to stop bleeding?", lvl:3, opts:["It cannot withstand the pressure of circulating blood without fibrin reinforcement", "It forms only in veins and not in the higher pressure arteries", "It dissolves immediately because plasmin is always present in plasma", "It cannot form at all until thrombin has already been generated"], a:0, r:"Not strong enough to withstand the pressure of your circulating blood (Sec. XVII)."},
  {q:"Why do both the intrinsic and extrinsic pathways converge on factor X?", lvl:3, opts:["Factor Xa with Va converts prothrombin to thrombin, the shared final step", "Factor X is the only factor that calcium is able to activate", "Factor X is the only vitamin K dependent factor in the cascade", "Factor X is the direct substrate of the fibrin-stabilizing factor"], a:0, r:"Once it reaches factor X, the common pathway is activated and forms a complex with factor Va, converting prothrombin to thrombin (Sec. XIX)."},
  {q:"Why is thrombin called the central enzyme of the cascade?", lvl:3, opts:["It is the only factor that the liver synthesises using vitamin K", "It is the enzyme that initiates the extrinsic pathway after injury", "It is the enzyme that digests fibrin once the vessel has healed", "It converts fibrinogen to fibrin and is the convergence point of every pathway"], a:3, r:"Thrombin, or factor IIa, is the central enzyme which converts fibrinogen to fibrin clot (Sec. XIX)."},
  {q:"Why are the heparins called indirect inhibitors?", lvl:3, opts:["They must be converted to an active metabolite in the liver first", "They act on the hepatic synthesis of the clotting factors rather than on the factors", "Their antithrombotic effect is exerted through their interaction with antithrombin", "They work only after the fibrin clot has already been formed"], a:2, r:"Indirect because their antithrombotic effect is exerted by their interaction with antithrombin (Sec. XXI)."},
  {q:"Why is heparin described as a catalyst rather than a stoichiometric drug?", lvl:3, opts:["It is a cofactor for the antithrombin and protease reaction and is not consumed", "It is destroyed by every protease that it helps antithrombin to inactivate", "It binds irreversibly to thrombin and remains bound until cleared", "It is consumed at a fixed ratio of one molecule per factor inactivated"], a:0, r:"Functions as a cofactor for the antithrombin and protease reaction without being consumed (Sec. XXI)."},
  {q:"Why is heparin-induced thrombocytopenia paradoxical?", lvl:3, opts:["It causes bleeding despite the drug being given to prevent bleeding", "It appears only after the heparin has already been discontinued", "It is reversed by giving more heparin at a lower infusion rate", "Despite a falling platelet count it produces a systemic hypercoagulable state"], a:3, r:"HIT is a systemic hypercoagulable state occurring in 1 to 4 percent of patients (Sec. XXI)."},
  {q:"Why does low molecular weight heparin affect thrombin less than UFH does?", lvl:3, opts:["Its molecules are too large to reach the thrombin active site", "Its shorter chains cannot bridge antithrombin and thrombin together", "It binds a completely different plasma protein from antithrombin altogether", "It is given subcutaneously rather than by continuous infusion"], a:1, r:"LMWH inhibits factor X but has less effect on thrombin than UFH (Sec. XXII)."},
  {q:"Why does LMWH usually need no laboratory monitoring?", lvl:3, opts:["It has no anticoagulant effect that any laboratory test can detect", "Its subcutaneous bioavailability is high and its response predictable", "It is used only for short courses of less than three days", "Its effect is reversed immediately by protamine if needed"], a:1, r:"Increased bioavailability from the subcutaneous site, less frequent dosing, and no monitoring except in renal insufficiency, obesity and pregnancy (Sec. XXII)."},
  {q:"Why is protamine ineffective against fondaparinux?", lvl:3, opts:["Fondaparinux does not act through antithrombin as heparin does", "Fondaparinux is too small for protamine's charge-based neutralisation to grip", "Protamine is inactivated by the long half life of fondaparinux", "Fondaparinux binds irreversibly to factor Xa and cannot be displaced"], a:1, r:"Protamine is not effective in reversing the activity of fondaparinux (Sec. XXII)."},
  {q:"Why does the lecturer prefer short half life anticoagulants?", lvl:3, opts:["Because when the drug must be stopped or bleeding occurs, the effect fades faster", "Because a short half life produces a deeper degree of anticoagulation", "Because short half life drugs require no laboratory monitoring at all", "Because they can be given once daily rather than twice daily"], a:0, r:"Once you need to discontinue them or you have a bleeding problem, a long effect makes the case more problematic, so short half life agents are preferred (Sec. XXII)."},
  {q:"Why does warfarin produce a transient hypercoagulable state at the start?", lvl:3, opts:["Warfarin directly activates factor X before it inhibits its synthesis", "Warfarin stimulates platelet aggregation during the first `24 hours`", "Vitamin K accumulates in the liver for the first two days of therapy", "Protein C has a shorter half life than the procoagulant factors it restrains"], a:3, r:"Early effect: decrease in anticoagulant protein C and procoagulant factor VII giving a transient hypercoagulable state (Sec. XXIII)."},
  {q:"Why does full warfarin anticoagulation take 5 to 7 days?", lvl:3, opts:["The drug accumulates slowly because of its binding to plasma albumin", "Vitamin K epoxide reductase recovers between each daily dose", "The intestinal bacteria continue making vitamin K for several days", "The long half lives of factors X and II mean existing factors must clear first"], a:3, r:"Factors X and II have long half lives, which is why there is a delay in onset (Sec. XXIII and XXIV)."},
  {q:"Why is heparin bridging used when warfarin is started?", lvl:3, opts:["To raise the INR into the therapeutic range more rapidly", "To cover the `8` to `12 hour` delay and the transient hypercoagulable state", "To prevent the cutaneous necrosis caused by the heparin itself", "To allow a lower warfarin dose to be used in the long term"], a:1, r:"8 to 12 hour delay in onset leading to a transient hypercoagulable state, so heparin bridging is used (Sec. XXIII)."},
  {q:"Why does rifampin lower the prothrombin time in a warfarin patient?", lvl:3, opts:["It binds warfarin in the intestine and prevents its absorption", "It supplies additional vitamin K from intestinal bacteria", "It displaces warfarin from albumin and raises the free fraction", "It induces the hepatic enzymes that clear warfarin, lowering its levels"], a:3, r:"Table No. 4: rifampin decreases prothrombin time through enzyme induction (Sec. XXIV)."},
  {q:"Why is amiodarone a particularly common warfarin interaction in practice?", lvl:3, opts:["Amiodarone is the only antiarrhythmic that affects the prothrombin time", "Many of these patients have atrial fibrillation and take both drugs", "Amiodarone is given with warfarin to prevent the hypercoagulable state", "Amiodarone is used routinely in every patient on an anticoagulant"], a:1, r:"Amiodarone: some patients have atrial fibrillation or new onset atrial fibrillation (Sec. XXIV)."},
  {q:"Why do hepatic disease and hyperthyroidism raise the prothrombin time?", lvl:3, opts:["Both inhibit the cytochrome enzymes that metabolise warfarin", "Both reduce the effective availability of functional clotting factors", "Both increase the intestinal synthesis of vitamin K", "Both reduce the plasma albumin available to bind warfarin"], a:1, r:"Body factors: liver diseases and hyperthyroidism increase prothrombin time, through synergism and reduced clotting factor synthesis (Sec. XXIV)."},
  {q:"Why is vitamin K called a competitive antagonist of warfarin?", lvl:3, opts:["Vitamin K binds warfarin directly and inactivates it in the plasma", "Vitamin K speeds the renal excretion of unchanged warfarin", "Vitamin K prevents warfarin from binding to plasma albumin", "Supplying vitamin K overcomes the block at vitamin K epoxide reductase"], a:3, r:"Pharmacodynamic interactions involve competitive antagonism by vitamin K (Sec. XXIV)."},
  {q:"Why is warfarin still the drug of choice in chronic kidney disease?", lvl:3, opts:["It is cleared entirely by the kidney, so the dose self-adjusts", "It has no interactions at all with the drugs commonly used in kidney disease", "It requires no monitoring once the patient reaches a stable dose", "It is the safest for the kidneys, though it needs frequent monitoring"], a:3, r:"Warfarin is still the best option and drug of choice in CKD; the problem is frequent monitoring. Warfarin is the safest for the kidneys (Sec. XXIV)."},
  {q:"Why is warfarin resumed only in the second trimester when it is unavoidable?", lvl:3, opts:["Warfarin cannot cross the placenta after the first trimester", "Heparin becomes ineffective after the first trimester of pregnancy", "The maternal clotting factors are already suppressed by then", "The teratogenic risk is greatest in the first trimester"], a:3, r:"Warfarin is contraindicated in pregnancy especially in the first trimester; if required it can be resumed in the second trimester at the lowest possible dose (Sec. XXIII and XXIV)."},
  {q:"Why must warfarin be stopped two weeks before a planned delivery?", lvl:3, opts:["To let the fetal bone formation abnormalities resolve before birth", "To allow the INR to rise into the range needed for the delivery", "To allow the clotting factors to recover before the bleeding risk of delivery", "To prevent the transient hypercoagulable state at the time of birth"], a:2, r:"It must be discontinued at least 2 weeks before your planned delivery, bridging warfarin with heparin (Sec. XXIV)."},
  {q:"Why do the oral factor Xa inhibitors need no routine monitoring?", lvl:3, opts:["They have rapid onset and predictable pharmacokinetics with shorter half lives", "They have no measurable effect on any coagulation parameter", "They are given only for short courses after orthopaedic surgery", "Their effect is identical in every patient regardless of renal function"], a:0, r:"The newer class of anticoagulant drugs that require no monitoring, with rapid onset and shorter half lives than warfarin (Sec. XXV)."},
  {q:"Why is edoxaban contraindicated when the eGFR is above 95 in atrial fibrillation?", lvl:3, opts:["Very high renal function causes the drug to accumulate dangerously", "Very rapid renal clearance lowers exposure and weakens stroke protection", "The drug becomes hepatotoxic when renal clearance is unusually high", "The reversal agent becomes ineffective at high glomerular filtration rates"], a:1, r:"Contraindicated: eGFR above 95 with AF (Sec. XXV)."},
  {q:"Why is apixaban dose-reduced using a combination of criteria?", lvl:3, opts:["Any single one of the three criteria is enough to require a dose change", "Two of age `80`, weight `60 kg` or creatinine `1.5 mg/dL` together signal higher exposure", "The criteria apply only to patients undergoing joint replacement", "The dose reduction applies only when the drug is combined with aspirin"], a:1, r:"If 2 of the following are present, age 80, weight 60 kg, serum creatinine 1.5 mg/dL, decrease the dose to 2.5 mg twice daily (Sec. XXV)."},
  {q:"Why is the direct thrombin inhibitor class the answer in HIT?", lvl:3, opts:["They anticoagulate without any heparin exposure and without needing antithrombin", "They are the only anticoagulants that raise the platelet count", "They reverse the antibodies that cause the thrombocytopenia", "They are the only drugs that can be monitored by the aPTT"], a:0, r:"Bivalirudin and argatroban are FDA approved for patients with HIT requiring coronary interventions (Sec. XXVI)."},
  {q:"Why is the transition from argatroban to warfarin difficult?", lvl:3, opts:["Argatroban blocks the absorption of warfarin from the intestine", "Argatroban and warfarin act at exactly the same enzyme target", "Argatroban itself elevates the INR, so the INR reflects both drugs", "Argatroban must be stopped for a week before warfarin can begin"], a:2, r:"Patients on argatroban will demonstrate elevated INRs, rendering the transition to warfarin challenging (Sec. XXVI)."},
  {q:"Why is argatroban rather than bivalirudin chosen in renal failure?", lvl:3, opts:["Argatroban clearance depends on liver function, not on the kidney", "Argatroban is the only direct thrombin inhibitor given orally", "Argatroban has a much longer half life suited to dialysis patients", "Argatroban does not require any laboratory monitoring at all"], a:0, r:"Its clearance is not affected by renal disease but is dependent on liver function (Sec. XXVI)."},
  {q:"Why must ketoconazole be avoided with dabigatran in renal impairment?", lvl:3, opts:["Ketoconazole blocks the renal tubular secretion of the drug", "Ketoconazole converts dabigatran to a more potent active metabolite", "Dabigatran is a P-glycoprotein substrate and the inhibitor raises its levels", "Ketoconazole prevents the absorption of dabigatran from the stomach"], a:2, r:"A substrate for P-glycoprotein efflux pump; P-glycoprotein inhibitors such as ketoconazole should be avoided in patients with impaired renal function (Sec. XXVI)."},
  {q:"Why do the recombinant tissue plasminogen activators cause less systemic lysis?", lvl:3, opts:["They preferentially activate plasminogen that is already bound to fibrin", "They are cleared from the plasma within seconds of administration", "They act only on venous clots and spare the arterial circulation", "They require an endothelial cofactor that is present only at the clot"], a:0, r:"Preferentially activate plasminogen that is bound to fibrin, confining fibrinolysis to the formed thrombus (Sec. XXVII)."},
  {q:"Why does DIC cause both clotting and bleeding at the same time?", lvl:3, opts:["The clotting factors are made in excess while platelets are destroyed", "The liver fails to clear activated factors while making extra fibrinogen", "Both coagulation and fibrinolysis are pathologically activated and uncontrolled", "Fibrinolysis is completely suppressed while coagulation continues"], a:2, r:"If the coagulation and fibrinolytic systems are pathologically activated, the hemostatic system may be out of control, leading to generalized intravascular clotting and bleeding (Sec. XXVII)."},
  {q:"Why is the treatment of DIC aimed at the underlying disease?", lvl:3, opts:["Because no anticoagulant has ever been given to a patient with DIC", "Because fresh frozen plasma is contraindicated in every case of DIC", "Because the hemostatic derangement persists until the trigger is removed", "Because the fibrinolytic system recovers spontaneously within hours"], a:2, r:"The treatment of DIC is to control the underlying disease process; if this is not possible, DIC is often fatal (Sec. XXVII)."},
  {q:"Why is the fibrinolytic window shorter for stroke than for myocardial infarction?", lvl:3, opts:["The cerebral clot is composed of platelets rather than of fibrin", "Streptokinase cannot cross the blood brain barrier after `3 hours`", "Cerebral vessels recanalise spontaneously after `4` to `5 hours`", "The ischemic brain carries a far higher risk of intracranial hemorrhage"], a:3, r:"ACS has a golden period of 3 hours, extendable to 6 with hemodynamic instability; stroke is ideally for 4 to 5 hours. Always consider bleeding risk (Sec. XXVII)."},
  {q:"Why does vitamin K take hours rather than minutes to reverse warfarin?", lvl:3, opts:["New functional factors must be synthesised after carboxylation resumes", "Vitamin K must first be absorbed from the intestinal bacteria", "Vitamin K binds warfarin slowly in the plasma compartment", "Vitamin K must be converted to menaquinone in the liver first"], a:0, r:"Onset 6 hours; effect complete by 24 hours when treating decreased prothrombin activity caused by excess warfarin (Sec. XXVIII)."},
  {q:"Why is fresh frozen plasma given alongside vitamin K in active bleeding?", lvl:3, opts:["It supplies finished clotting factors at once while vitamin K works slowly", "It prevents the anaphylaxis caused by intravenous vitamin K", "It is the only way to reverse the direct oral anticoagulants", "It lowers the INR by diluting the circulating warfarin"], a:0, r:"Reversal of effect: oral or parenteral vitamin K1, fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa, 4F PCC (Sec. XXIV and XXVIII)."},
  {q:"Why must intravenous vitamin K be given slowly?", lvl:3, opts:["Rapid infusion destroys the clotting factors that are already in circulation", "Rapid infusion may cause dyspnea, chest and back pain, and even death", "Rapid infusion causes immediate and irreversible thrombosis", "Rapid infusion prevents the vitamin from reaching the liver"], a:1, r:"IV administration should be slow as rapid infusion may cause dyspnea, chest and back pain and even death (Sec. XXVIII)."},
  {q:"Why is aminocaproic acid loaded over 30 minutes intravenously?", lvl:3, opts:["To allow the renal clearance to keep pace with the infusion", "To prevent the intravascular thrombosis seen with tranexamic acid", "To give the competitive inhibition time to reach the fibrin clot", "To avoid the hypotension that a rapid loading dose would cause"], a:3, r:"IV: 5 g loading dose over 30 minutes to avoid hypotension (Sec. XXIX)."},
  {q:"Why is an antifibrinolytic dangerous in genitourinary bleeding?", lvl:3, opts:["The bladder mucosa absorbs the drug far too rapidly", "Renal clearance of the drug is impossible when the tract bleeds", "Clots in the urinary tract persist and can obstruct the outflow", "The drug is converted to an active thrombotic metabolite in urine"], a:2, r:"Must not be used in DIC or genitourinary bleeding due to the risk of excessive clotting (Sec. XXIX)."},
  {q:"Why does emicizumab work in hemophilia A patients who have inhibitors?", lvl:3, opts:["It destroys the inhibitory antibodies circulating in the plasma", "It replaces factor IX rather than the missing factor VIII", "It bridges factor IXa to factor X without being factor VIII at all", "It bypasses the cascade by acting directly on fibrinogen"], a:2, r:"Novel bispecific monoclonal antibody to factor IXa and factor X that replaces factor VIII (Sec. XXX)."},
  {q:"Why does factor XII deficiency need no treatment despite a long aPTT?", lvl:3, opts:["Factor XII is replaced automatically by factor XI in the same pathway", "The deficiency is always partial and never clinically significant", "Contact activation matters for the laboratory assay but not for hemostasis in vivo", "Patients compensate by producing more factor VIII and factor IX"], a:2, r:"Factor XII Hageman defect: hemostatic level not required, treatment not necessary (Sec. XXXI)."},
  {q:"Why does hemophilia A respond to DDAVP in mild cases only?", lvl:3, opts:["DDAVP works only in patients who also have von Willebrand disease", "DDAVP is too weak to be given to severe cases by the oral route", "DDAVP releases stored factor VIII, which needs some residual production", "DDAVP acts on factor IX rather than on factor VIII"], a:2, r:"Some patients with mild deficiency will respond to DDAVP; desmopressin increases factor VIII activity in mild hemophilia A (Sec. XXX and XXXI)."},
  {q:"Why does D-dimer rule pulmonary embolism out rather than in?", lvl:3, opts:["It rises in many conditions, so a positive result is not specific", "It is only measurable once the clot has completely dissolved", "It becomes negative in the presence of a large embolus", "It is measured only after CT angiography has been performed"], a:0, r:"D-dimer test is just a screening test in the OPD to rule out your pulmonary embolism (Sec. XXXII)."},
  {q:"Why is this patient's venous thromboembolism called provoked?", lvl:3, opts:["There is a confirmed inherited thrombophilia in the family history", "The clot was found in the lower extremity rather than the pelvis", "The patient presented with hypoxemia but remained hemodynamically stable", "There is an identifiable and removable trigger in the contraceptive use"], a:3, r:"Duration of therapy: 3 to 6 months for a provoked event, the contraceptive use (Sec. XXXII)."},
  {q:"Why is parenteral anticoagulation given for 5 to 7 days before some DOACs?", lvl:3, opts:["It is required because DOACs cannot be given in the acute phase at all", "It covers the patient immediately while the chosen oral agent is established", "It allows the INR to be brought into the therapeutic range first", "It prevents the heparin-induced thrombocytopenia that DOACs cause"], a:1, r:"Parenteral anticoagulation for 5 to 7 days followed by DOACs is one of the listed treatment options (Sec. XXXII)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A 25-year-old woman on an oral contraceptive has a swollen left leg, pleuritic pain, oxygen saturation of `87%` and CT-proven pulmonary emboli. What is the diagnosis?", lvl:4, opts:["Acute pulmonary embolism secondary to deep vein thrombosis", "Acute coronary syndrome with a secondary left pleural effusion", "Community-acquired pneumonia with septic emboli", "Spontaneous pneumothorax of the left hemithorax"], a:0, r:"Acute pulmonary embolism secondary to deep vein thrombosis, probably secondary to oral contraceptive use (Sec. XXXII)."},
  {q:"For that same patient, which single-drug option does the trans list?", lvl:4, opts:["Warfarin alone started at `5 mg` with no bridging", "Aspirin with clopidogrel for a period of three months", "Tranexamic acid to prevent extension of the clot", "Rivaroxaban, apixaban or edoxaban alone without monitoring"], a:3, r:"**Rivaroxaban, apixaban or edoxaban alone without monitoring** (Sec. XXXII)."},
  {q:"A patient with acute coronary syndrome presents `2 hours` after symptom onset at a centre with no PCI capability. What does the lecturer favour?", lvl:4, opts:["Immediate transfer regardless of the delay involved", "Aspirin and clopidogrel alone until a catheter laboratory is free", "Tranexamic acid followed by heparin infusion", "A fibrinolytic drug, since the golden period is `3 hours`"], a:3, r:"ACS has a golden period of 3 hours, and fibrinolytics are useful where PCI is not readily available (Sec. XXVII)."},
  {q:"The same patient arrives instead `4 hours` after onset and is hemodynamically unstable. What applies?", lvl:4, opts:["Fibrinolysis is absolutely contraindicated after `3 hours`", "Only aspirin may be given until `6 hours` have elapsed", "Thrombolysis is replaced by immediate warfarin loading", "Fibrinolysis is still allowed, but transfer to a PCI centre is better"], a:3, r:"If more than 3 hours to 6 hours but with hemodynamic instability you can still use it, but it is much better to send them to a PCI capable center (Sec. XXVII)."},
  {q:"A patient on heparin for `4` days has a falling platelet count with no other cause. What is happening?", lvl:4, opts:["A dilutional thrombocytopenia caused by the intravenous fluids", "An allergic reaction to the protamine used for reversal", "Heparin-induced thrombocytopenia, a hypercoagulable state", "Bone marrow suppression from the heparin infusion"], a:2, r:"HIT manifests as a decrease in platelet count after 3 to 5 days of initiation of heparin without any other identifiable cause (Sec. XXI)."},
  {q:"That patient now needs coronary intervention. Which anticoagulant is appropriate?", lvl:4, opts:["A higher dose of unfractionated heparin with closer monitoring", "Enoxaparin, since low molecular weight heparin is safe in HIT", "Fondaparinux at the therapeutic rather than prophylactic dose", "Bivalirudin, approved for HIT patients needing coronary interventions"], a:3, r:"Bivalirudin is FDA approved for use in percutaneous coronary angioplasty and in patients with HIT who require coronary interventions (Sec. XXVI)."},
  {q:"A HIT patient has severe renal impairment and needs a parenteral thrombin inhibitor. Which fits best?", lvl:4, opts:["Bivalirudin, which is cleared predominantly by the kidney", "Dabigatran, which has renal clearance and oral dosing", "Argatroban, whose clearance depends on liver rather than kidney function", "Fondaparinux, which is given once daily subcutaneously"], a:2, r:"Argatroban clearance is not affected by renal disease but is dependent on liver function (Sec. XXVI)."},
  {q:"A patient on argatroban is being transitioned to warfarin and the INR is already `3.2`. How should this be read?", lvl:4, opts:["The INR reflects both argatroban and warfarin, so it overstates the warfarin effect", "The warfarin dose is clearly excessive and must be halved at once", "The argatroban has failed and should be replaced with heparin", "The INR is unaffected by argatroban and can be acted on directly"], a:0, r:"Patients on argatroban will demonstrate elevated INRs, so the INR reflects contributions from both warfarin and argatroban (Sec. XXVI)."},
  {q:"A patient on dabigatran arrives with life-threatening bleeding. What is given?", lvl:4, opts:["Andexanet alfa by intravenous bolus and infusion", "Protamine sulfate titrated against the last dose", "Vitamin K1 together with four-factor prothrombin complex concentrate", "Idarucizumab `5 g` intravenously, repeated if bleeding recurs"], a:3, r:"Reversal agent: idarucizumab 5 g IV, and if bleeding recurs you can give another (Sec. XXVI)."},
  {q:"A patient on rivaroxaban has major bleeding. What is the reversal option?", lvl:4, opts:["Idarucizumab, the dabigatran-specific antibody fragment", "Protamine sulfate at `1 mg` per `100 units` of drug", "Andexanet, or four-factor prothrombin complex concentrate", "Desmopressin acetate given before any invasive surgical procedure"], a:2, r:"Reversal agent for rivaroxaban and apixaban: andexanet; 4F PCC (Sec. XXV)."},
  {q:"An `82`-year-old on apixaban weighs `58 kg` with a creatinine of `1.6 mg/dL`. What dose applies?", lvl:4, opts:["`2.5 mg` twice daily, since all three criteria are met", "`5 mg` twice daily, since the criteria apply only to renal failure", "`10 mg` twice daily for one week, then reassess the dose", "`20 mg` once daily, matching the rivaroxaban regimen"], a:0, r:"If 2 of age 80, weight 60 kg, serum creatinine 1.5 mg/dL are present, decrease the dose to 2.5 mg twice daily (Sec. XXV)."},
  {q:"A patient with atrial fibrillation has an eGFR of `110`. Which drug is contraindicated?", lvl:4, opts:["Edoxaban, contraindicated when eGFR exceeds `95` in atrial fibrillation", "Apixaban, contraindicated at any eGFR above `95`", "Rivaroxaban, which requires an eGFR below `50`", "Warfarin, which cannot be used at high glomerular filtration rates"], a:0, r:"Edoxaban: contraindicated eGFR above 95 with AF (Sec. XXV)."},
  {q:"A patient needs anticoagulation for stroke prevention in non-valvular atrial fibrillation on rivaroxaban. What is the dose?", lvl:4, opts:["`15 mg` twice daily for three weeks", "`2.5 mg` twice daily with aspirin", "`20 mg` once daily", "`10 mg` once daily for `35` days"], a:2, r:"Prevention of stroke in NVAF: rivaroxaban 20 mg once daily (Sec. XXV)."},
  {q:"A patient starts treatment for an acute DVT on rivaroxaban. What is the regimen?", lvl:4, opts:["`20 mg` once daily from the first day of treatment", "`15 mg` twice daily for `3` weeks, then `20 mg` once daily", "`10 mg` once daily for `35` days after the diagnosis", "`2.5 mg` twice daily with aspirin for `12` days"], a:1, r:"Treatment of VTE in DVT or PE: rivaroxaban 15 mg twice daily for 3 weeks then 20 mg once daily (Sec. XXV)."},
  {q:"A patient on warfarin develops skin necrosis `3` days after starting it with no heparin cover. What explains it?", lvl:4, opts:["The warfarin dose was far too low to achieve any anticoagulation", "The patient has an unrecognised allergy to the warfarin tablet", "Protein C fell before the procoagulants did, giving a hypercoagulable state", "Vitamin K accumulated in the skin and caused local thrombosis"], a:2, r:"Early effect: decrease in anticoagulant protein C and procoagulant factor VII, giving a transient hypercoagulable state; toxicity includes cutaneous necrosis (Sec. XXIII and XXIV)."},
  {q:"A pregnant patient with a mechanical heart valve must stay anticoagulated. What does the lecturer advise?", lvl:4, opts:["Continue warfarin at the unchanged dose throughout all three trimesters of pregnancy", "Resume warfarin in the second trimester at the lowest dose, stopping `2` weeks before delivery", "Avoid every form of anticoagulation until after the delivery has been completed", "Use a direct oral anticoagulant for the whole of the pregnancy and the puerperium"], a:1, r:"If really required, warfarin can be resumed during the second trimester at the lowest dose possible and must be discontinued at least 2 weeks before planned delivery, bridging with heparin (Sec. XXIV)."},
  {q:"A patient on stable warfarin starts rifampin for tuberculosis. What happens to the INR?", lvl:4, opts:["It rises, because rifampin inhibits the warfarin metabolism", "It is unchanged, because rifampin acts only on the kidney", "It rises, because rifampin displaces warfarin from albumin", "It falls, because rifampin induces the enzymes clearing warfarin"], a:3, r:"Table No. 4: rifampin decreases prothrombin time (Sec. XXIV)."},
  {q:"A patient on warfarin is given metronidazole for a dental abscess. What is the risk?", lvl:4, opts:["The prothrombin time falls, raising the risk of thrombosis", "The prothrombin time rises, raising the risk of bleeding", "There is no interaction between the two drugs at all", "The warfarin is rendered completely ineffective within hours"], a:1, r:"Table No. 4 lists metronidazole among the drugs that increase prothrombin time, and the most serious interactions are those that increase the anticoagulant effect (Sec. XXIV)."},
  {q:"A patient with advanced gastric cancer clots despite an INR of `2.6`. What is this called?", lvl:4, opts:["Warfarin resistance, seen in advanced cancer as Trousseau syndrome", "Heparin-induced thrombocytopenia with secondary thrombosis", "Aspirin resistance, which is defined by thrombosis in a compliant patient", "Disseminated intravascular coagulation from the malignancy"], a:0, r:"Warfarin resistance: progression of a thrombotic event while in the therapeutic range, most commonly seen in patients with advanced cancers, Trousseau syndrome (Sec. XXIV)."},
  {q:"A patient on warfarin has an INR of `8` with no bleeding. Which reversal options are listed?", lvl:4, opts:["Protamine sulfate given at `1 mg` for every `100 units` of the drug received", "Idarucizumab given as a `5 g` intravenous dose, repeated if bleeding recurs", "Andexanet alfa together with a four-factor prothrombin complex concentrate", "Vitamin K1, fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa, 4F PCC"], a:3, r:"Reversal of effect: oral or parenteral vitamin K1, fresh frozen plasma, prothrombin complex concentrates, recombinant factor VIIa, 4F PCC (Sec. XXIV)."},
  {q:"A patient receiving a heparin infusion has an aPTT of `1.2` times baseline. What should happen?", lvl:4, opts:["The infusion is stopped and protamine is given at once", "The rate is increased, since the target is `1.5` to `2.5` times baseline", "The rate is halved, since the patient is over-anticoagulated", "The aPTT is ignored and anti-Xa levels are used instead"], a:1, r:"Therapeutic range: aPTT 1.5 to 2.5 times the baseline, with a hospital protocol adjusting the rate each time results are out (Sec. XXI)."},
  {q:"A patient who received `5000 units` of heparin needs immediate reversal. What dose of protamine?", lvl:4, opts:["`5 mg` intravenously, at `1 mg` per `1000 units`", "`500 mg` intravenously, at `10 mg` per `100 units`", "`50 mg` intravenously, at `1 mg` per `100 units`", "Protamine is not effective and vitamin K is used"], a:2, r:"Protamine sulfate 1 mg IV for every 100 units heparin (Sec. XXI)."},
  {q:"A `70 kg` patient needs therapeutic low molecular weight heparin. What is the dose?", lvl:4, opts:["`70 mg` subcutaneously once each day", "`40 mg` subcutaneously every `12 hours`", "`70 mg` subcutaneously every `12 hours`", "`7000 units` by continuous intravenous infusion"], a:2, r:"LMWH therapeutic dose: 1 mg per kg subcutaneously every 12 hours (Sec. XXII)."},
  {q:"A patient with a history of HIT needs venous thromboembolism prophylaxis. Which agent has no cross reaction?", lvl:4, opts:["Enoxaparin, which carries a lower incidence of HIT than plain heparin", "Unfractionated heparin at the prophylactic dose only", "Fondaparinux, which has no cross reaction with pathologic HIT", "Dalteparin given as `5000 units` once each day"], a:2, r:"Fondaparinux: no cross reaction with pathologic HIT (Sec. XXII)."},
  {q:"A patient on clopidogrel after a stent is started on omeprazole for reflux. What is the concern?", lvl:4, opts:["Increased clopidogrel levels with a higher risk of bleeding", "Displacement of clopidogrel from its plasma protein binding", "Reduced CYP2C19 activation of clopidogrel and so less platelet inhibition", "Accelerated renal clearance of the active clopidogrel metabolite"], a:2, r:"A prodrug requiring CYP2C19, so it is used with caution with drugs that impair CYP2C19, for example omeprazole (Sec. XIII)."},
  {q:"A patient with a previous stroke needs a P2Y12 inhibitor with acute coronary syndrome. Which is unsuitable?", lvl:4, opts:["Clopidogrel, which is indicated for stroke as well as ACS", "Ticagrelor, which is approved for ACS with aspirin", "Cangrelor, used in patients not yet loaded with a P2Y12 inhibitor", "Prasugrel, contraindicated with a history of TIA or stroke"], a:3, r:"Prasugrel contraindication: history of TIA or stroke (Sec. XIII)."},
  {q:"A patient arrives for primary PCI having had no oral P2Y12 inhibitor. Which agent fits?", lvl:4, opts:["Vorapaxar, the protease-activated receptor 1 antagonist", "Ticlopidine, at `250 mg` once daily", "Dipyridamole, combined with aspirin for the procedure", "Cangrelor, approved for coronary intervention in P2Y12-naive patients"], a:3, r:"Cangrelor is approved for IV use in coronary interventions in patients without previous ADP P2Y12 inhibitor therapy (Sec. XIV)."},
  {q:"A patient with peripheral artery disease has calf pain on walking and also has heart failure. What should be avoided?", lvl:4, opts:["Clopidogrel, indicated in established peripheral artery disease", "Aspirin, used in secondary prevention of vascular events", "Dipyridamole, used with warfarin for prosthetic valves", "Cilostazol, which cannot be used in heart failure"], a:3, r:"Cilostazol can be used to decrease intermittent claudication, however it cannot be used in patients with heart failure (Sec. XVI)."},
  {q:"A patient with a prosthetic heart valve needs antiplatelet cover alongside warfarin. Which agent is named?", lvl:4, opts:["Dipyridamole, used with warfarin for prophylaxis in prosthetic valves", "Cilostazol, used for intermittent claudication in PAD", "Vorapaxar, used after myocardial infarction", "Eptifibatide, given by continuous intravenous infusion"], a:0, r:"Dipyridamole is used with warfarin for primary prophylaxis of thromboemboli in patients with prosthetic heart valves (Sec. XVI)."},
  {q:"A patient with mild hemophilia A needs a tooth extraction. What is used?", lvl:4, opts:["Recombinant factor VIIa, reserved for inhibitor patients", "Protein C concentrate, used in purpura fulminans", "Desmopressin acetate, which raises factor VIII activity", "Recombinant antithrombin, used in hereditary deficiency"], a:2, r:"Desmopressin acetate increases factor VIII activity in mild hemophilia A or von Willebrand disease in preparation for minor surgery such as tooth extraction (Sec. XXX)."},
  {q:"A patient has hemophilia A with inhibitors and is bleeding after a procedure. What is indicated?", lvl:4, opts:["Cryoprecipitate alone, at a higher than usual volume", "Recombinant factor VIIa, which bypasses the inhibitor", "Desmopressin acetate, which releases stored factor VIII", "Factor X concentrate given before the next procedure"], a:1, r:"Recombinant factor VIIa: treatment of inherited or acquired hemophilia A or B with inhibitors, and bleeding associated with invasive procedures (Sec. XXX)."},
  {q:"A patient with DIC and a low fibrinogen is bleeding. Which product replaces fibrinogen?", lvl:4, opts:["Cryoprecipitate, used for fibrinogen deficiency in DIC and liver disease", "Tranexamic acid, which competitively blocks the activation of plasminogen", "Protein C concentrate, used in purpura fulminans and life-threatening thrombosis", "Recombinant antithrombin, used in hereditary deficiency"], a:0, r:"Cryoprecipitate: plasma protein fraction used to treat deficiencies of fibrinogen such as in DIC and liver disease (Sec. XXX)."},
  {q:"That same DIC patient is also bleeding briskly. Why is tranexamic acid avoided?", lvl:4, opts:["Tranexamic acid cannot be given to any patient with liver disease", "Tranexamic acid worsens the hypofibrinogenemia even further", "Tranexamic acid interacts with the cryoprecipitate being given", "Blocking fibrinolysis in DIC risks excessive and widespread clotting"], a:3, r:"Must not be used in DIC or genitourinary bleeding due to risk of excessive clotting (Sec. XXIX)."},
  {q:"A patient with factor X deficiency needs perioperative management. What is used?", lvl:4, opts:["Recombinant factor VIII products given with cryoprecipitate", "Emicizumab to bridge factor IXa and factor X", "Fresh frozen plasma or prothrombin complex concentrates", "Desmopressin acetate to raise the factor level"], a:2, r:"Factor X: FFP, prothrombin complex concentrates; and factor X concentrate controls bleeding in factor X deficiency (Sec. XXX and XXXI)."},
  {q:"A patient with hemophilia B has major trauma. What hemostatic level is targeted?", lvl:4, opts:["`30%`, the level used for routine minor bleeding", "`5%`, the threshold below which spontaneous bleeding occurs", "`25%`, the level listed for the Stuart-Prower factor", "`100%`, since major bleeding or trauma requires full correction"], a:3, r:"Factor IX hemophilia B: 30 to 50 percent, and 100 percent for major bleeding or trauma (Sec. XXXI)."}
  ]}
  ],
  match: [
  { key:"m1", label:"The four mechanisms of hemostasis", pairs:[
    ["Vasoconstriction","Damaged vessels narrow to slow the blood flow"],
    ["Primary hemostasis","Forms the platelet plug, targeted by antiplatelet drugs"],
    ["Secondary hemostasis","Produces fibrin that reinforces the platelet plug"],
    ["Fibrinolysis","Plasmin dissolves the clot once the vessel heals"],
    ["Thrombolytic drugs","Promote the breakdown of the formed fibrin clot"]
  ]},
  { key:"m2", label:"Endothelial antithrombotic substances", pairs:[
    ["Prostacyclin","Raises cyclic AMP and promotes vasodilation"],
    ["Nitric oxide","Raises cyclic GMP and inhibits platelet activation"],
    ["Thrombomodulin","Binds thrombin and promotes protein C activation"],
    ["Tissue factor pathway inhibitor","Blocks the tissue factor and factor VIIa pathway through Xa"],
    ["Activated protein C with protein S","Inactivates factors Va and VIIIa"]
  ]},
  { key:"m3", label:"Platelet receptors and their ligands", pairs:[
    ["GPIb-IX-V","Binds von Willebrand factor and mediates adhesion"],
    ["GPIIb/IIIa","Binds fibrinogen and mediates aggregation"],
    ["P2Y12","A Gi protein-coupled receptor for adenosine diphosphate"],
    ["Protease-activated receptor 1","The thrombin receptor that vorapaxar antagonises"],
    ["Glanzmann thrombasthenia","Bleeding disorder from lack of the fibrinogen receptor"]
  ]},
  { key:"m4", label:"Antiplatelet drugs and their targets", pairs:[
    ["Aspirin","Irreversibly acetylates platelet cyclooxygenase-1"],
    ["Clopidogrel","Irreversible P2Y12 blocker activated by CYP2C19"],
    ["Prasugrel","Irreversible P2Y12 blocker with no CYP450 interactions"],
    ["Ticagrelor","Reversible P2Y12 blocker given twice daily"],
    ["Cangrelor","Parenteral P2Y12 inhibitor for coronary intervention"],
    ["Vorapaxar","Protease-activated receptor 1 antagonist"],
    ["Abciximab","Chimeric monoclonal antibody with a non-RGD motif"],
    ["Eptifibatide","Cyclic peptide from rattlesnake venom with an RGD motif"],
    ["Tirofiban","Peptidomimetic with an RGD motif, used locally"],
    ["Cilostazol","Phosphodiesterase inhibitor for intermittent claudication"]
  ]},
  { key:"m5", label:"Coagulation factors and their synonyms", pairs:[
    ["Factor I","Fibrinogen"],
    ["Factor II","Prothrombin"],
    ["Factor III","Tissue thromboplastin"],
    ["Factor IV","Calcium"],
    ["Factor V","Proaccelerin"],
    ["Factor VII","Proconvertin"],
    ["Factor VIII","Antihemophilic factor"],
    ["Factor IX","Christmas factor"],
    ["Factor X","Stuart-Prower factor"],
    ["Factor XII","Hageman factor"],
    ["Factor XIII","Fibrin-stabilizing factor"]
  ]},
  { key:"m6", label:"Anticoagulants and their mechanisms", pairs:[
    ["Unfractionated heparin","Accelerates antithrombin about 1000-fold"],
    ["Low molecular weight heparin","Inhibits factor X with less effect on thrombin"],
    ["Fondaparinux","Binds antithrombin with high specificity for factor Xa"],
    ["Warfarin","Inhibits vitamin K epoxide reductase in the liver"],
    ["Rivaroxaban","Oral direct factor Xa inhibitor sold as Xarelto"],
    ["Dabigatran","The only direct oral thrombin inhibitor"],
    ["Bivalirudin","Bivalent thrombin inhibitor used in angioplasty"],
    ["Argatroban","Small molecule thrombin inhibitor cleared by the liver"],
    ["Hirudin","Irreversible thrombin inhibitor from leech saliva"]
  ]},
  { key:"m7", label:"Reversal agents", pairs:[
    ["Unfractionated heparin","Protamine sulfate at 1 mg per 100 units"],
    ["Warfarin","Vitamin K1, fresh frozen plasma or prothrombin complex"],
    ["Dabigatran","Idarucizumab 5 g intravenously"],
    ["Rivaroxaban and apixaban","Andexanet or four-factor prothrombin complex"],
    ["Fondaparinux","No effective reversal with protamine"]
  ]},
  { key:"m8", label:"Fibrinolytics and antifibrinolytics", pairs:[
    ["Streptokinase","Streptococcal protein forming a complex with plasminogen"],
    ["Urokinase","Human kidney enzyme converting plasminogen directly"],
    ["Alteplase","Recombinant activator named for acute ischemic stroke"],
    ["Aminocaproic acid","Lysine analog competitively inhibiting plasminogen activation"],
    ["Tranexamic acid","Analog of aminocaproic acid, avoided in DIC"],
    ["Plasmin","The active fibrinolytic enzyme that digests fibrin"]
  ]},
  { key:"m9", label:"Factor deficiencies and their names", pairs:[
    ["Factor VIII deficiency","Hemophilia A, or classic hemophilia"],
    ["Factor IX deficiency","Hemophilia B, or Christmas disease"],
    ["Factor XI deficiency","Hemophilia C"],
    ["Factor XII deficiency","Hageman defect, needing no treatment"],
    ["Factor I deficiency","Hypofibrinogenemia, treated with cryoprecipitate"],
    ["Factor X deficiency","Stuart-Prower defect"]
  ]},
  { key:"m10", label:"Drug interactions with warfarin", pairs:[
    ["Amiodarone","Raises prothrombin time, common in atrial fibrillation"],
    ["Rifampin","Lowers prothrombin time by enzyme induction"],
    ["Cholestyramine","Lowers prothrombin time by binding in the gut"],
    ["High dose aspirin","Raises prothrombin time by a pharmacodynamic effect"],
    ["Hyperthyroidism","A body factor that raises prothrombin time"],
    ["Hypothyroidism","A body factor that lowers prothrombin time"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m26", value:{title:"M26 Summary Tables", tables:[
 {title:"The four mechanisms and their drug classes", head:["Mechanism","What it does","Drugs"], rows:[
  ["Vasoconstriction","Narrows the damaged vessel","None"],
  ["Primary hemostasis","Builds the platelet plug","Antiplatelet drugs"],
  ["Secondary hemostasis","Lays down fibrin","Anticoagulants"],
  ["Fibrinolysis","Plasmin dissolves the clot","Thrombolytics promote it"]
 ]},
 {title:"Arterial versus venous thrombosis", head:["Feature","Arterial","Venous"], rows:[
  ["Driver","Plaque rupture","Virchow's triad"],
  ["Composition","Platelet-rich, white","Fibrin-rich, red"],
  ["Location","Coronary, cerebral, peripheral arteries","Deep leg veins, pulmonary arteries"],
  ["Consequence","MI, ischemic stroke, limb ischemia","DVT, PE, post-thrombotic syndrome"],
  ["Treatment","Antiplatelets, thrombolysis, revascularization","Anticoagulation, DOACs first-line"]
 ]},
 {title:"Platelet receptors", head:["Receptor","Ligand","Function","Blocked by"], rows:[
  ["GPIb-IX-V","von Willebrand factor","Adhesion","No drug in this module"],
  ["P2Y12","ADP","Activation","Clopidogrel, prasugrel, ticagrelor, cangrelor"],
  ["PAR-1","Thrombin","Activation","Vorapaxar"],
  ["GPIIb/IIIa","Fibrinogen","Aggregation","Abciximab, eptifibatide, tirofiban"]
 ]},
 {title:"The thromboxane pathway", head:["Step","Enzyme or product"], rows:[
  ["Start","Membrane phospholipids"],
  ["Enzyme 1","Phospholipase A2"],
  ["Product","Arachidonic acid"],
  ["Enzyme 2","Cyclooxygenase-1, the aspirin target"],
  ["Product","Prostaglandin intermediates"],
  ["Enzyme 3","Thromboxane synthase"],
  ["End","Thromboxane A2"]
 ]},
 {title:"P2Y12 inhibitors compared", head:["Drug","Reversible","Route","Loading","Maintenance"], rows:[
  ["Clopidogrel","No","Oral","300 mg","75 mg daily"],
  ["Prasugrel","No","Oral","60 mg","10 mg daily"],
  ["Ticagrelor","Yes","Oral","180 mg","90 mg twice daily"],
  ["Cangrelor","Yes","Intravenous","Not listed","Infusion during PCI"],
  ["Ticlopidine","No","Oral","None","250 mg daily"]
 ]},
 {title:"GPIIb/IIIa antagonists", head:["Drug","Type","Motif","Administration"], rows:[
  ["Abciximab","Chimeric monoclonal antibody","Non-RGD","First in class"],
  ["Eptifibatide","Cyclic peptide from rattlesnake venom","RGD","Continuous infusion"],
  ["Tirofiban","Peptidomimetic","RGD","Continuous infusion, used locally"]
 ]},
 {title:"Coagulation factor synonyms", head:["Factor","Synonym"], rows:[
  ["I","Fibrinogen"],["II","Prothrombin"],["III","Tissue thromboplastin"],["IV","Calcium"],
  ["V","Proaccelerin"],["VII","Proconvertin"],["VIII","Antihemophilic factor"],
  ["IX","Christmas factor"],["X","Stuart-Prower factor"],["XI","Plasma thromboplastin antecedent"],
  ["XII","Hageman factor"],["XIII","Fibrin-stabilizing factor"]
 ]},
 {title:"The three cascade pathways", head:["Pathway","Trigger","Sequence"], rows:[
  ["Intrinsic","Surface contact","12, 11, 9, 8, 10"],
  ["Extrinsic","Tissue damage exposing tissue factor","7, 10"],
  ["Common","Factor X activation","10, 5, 2, 1, 13"]
 ]},
 {title:"Unfractionated heparin at a glance", head:["Point","Value"], rows:[
  ["Mechanism","Accelerates antithrombin about 1000-fold"],
  ["Loading dose","80 to 100 units per kg"],
  ["Infusion","15 to 22 units per kg"],
  ["Monitoring","aPTT 1.5 to 2.5 times baseline"],
  ["Anti-Xa range","0.3 to 0.7 unit per mL"],
  ["Protamine titration range","0.2 to 0.4 unit per mL"],
  ["Reversal","Protamine 1 mg per 100 units"]
 ]},
 {title:"Heparin family compared", head:["Agent","Target","Monitoring","HIT risk","Protamine"], rows:[
  ["Unfractionated heparin","IIa and Xa equally","aPTT","Highest","Effective"],
  ["Low molecular weight heparin","Mainly Xa","Usually none","Lower","Partially effective"],
  ["Fondaparinux","Xa only","None","No cross reaction","Not effective"]
 ]},
 {title:"Warfarin at a glance", head:["Point","Value"], rows:[
  ["Mechanism","Inhibits vitamin K epoxide reductase"],
  ["Factors affected","II, VII, IX, X, proteins C and S"],
  ["Bioavailability","100 percent oral"],
  ["Half life","36 hours"],
  ["Potent enantiomer","S-warfarin, 4 times more potent"],
  ["Onset delay","8 to 12 hours"],
  ["Full effect","5 to 7 days"],
  ["Dose","5 to 10 mg daily to goal INR"],
  ["Target INR","2 to 3, or 2.5 to 3.5 for valves"]
 ]},
 {title:"Clotting factor half lives", head:["Factor","Half life"], rows:[
  ["Factor VII","6 hours"],["Factor IX","24 hours"],["Factor X","40 hours"],["Factor II","60 hours"],
  ["Protein C","4 to 6 hours"],["Protein S","30 hours"]
 ]},
 {title:"Warfarin interactions", head:["Direction","Pharmacokinetic","Pharmacodynamic"], rows:[
  ["Raises PT","Amiodarone, cimetidine, disulfiram, fluconazole, metronidazole, phenylbutazone, cotrimoxazole","High dose aspirin, third generation cephalosporins, heparin and the direct anticoagulants"],
  ["Lowers PT","Barbiturates, cholestyramine, rifampin","Diuretics, vitamin K"],
  ["Body factors raising PT","Not listed","Hepatic disease, hyperthyroidism"],
  ["Body factors lowering PT","Not listed","Hereditary resistance, hypothyroidism"]
 ]},
 {title:"Oral direct factor Xa inhibitors", head:["Drug","Brand","Availability","Half life","Excretion"], rows:[
  ["Rivaroxaban","Xarelto","High","5 to 9 hours","Urine and feces"],
  ["Apixaban","Eliquis","50 percent","12 hours","Urine and feces"],
  ["Edoxaban","Savaysa","62 percent","10 to 14 hours","Urine"],
  ["Betrixaban","None listed","34 percent","19 to 27 hours","Liver"]
 ]},
 {title:"Direct thrombin inhibitors", head:["Drug","Route","Binding","Clearance","Monitoring"], rows:[
  ["Bivalirudin","Intravenous","Bivalent","20 percent renal","Used in PCI and HIT"],
  ["Argatroban","Intravenous infusion","Active site only","Hepatic","aPTT"],
  ["Hirudin or lepirudin","Parenteral","Bivalent","Discontinued in 2012","Antithrombin independent"],
  ["Dabigatran","Oral","Active site only","Renal","None needed"]
 ]},
 {title:"Reversal agents", head:["Drug","Reversal"], rows:[
  ["Unfractionated heparin","Protamine sulfate"],
  ["Warfarin","Vitamin K1, FFP, PCC, recombinant factor VIIa, 4F PCC"],
  ["Dabigatran","Idarucizumab 5 g IV"],
  ["Rivaroxaban and apixaban","Andexanet, 4F PCC"],
  ["Fondaparinux","None effective"]
 ]},
 {title:"Fibrinolytics", head:["Drug","Origin","Action"], rows:[
  ["Streptokinase","Streptococci","Complexes with plasminogen"],
  ["Urokinase","Human kidney","Directly converts plasminogen"],
  ["Alteplase, reteplase, tenecteplase","Recombinant","Activate fibrin-bound plasminogen"]
 ]},
 {title:"Time windows for fibrinolysis", head:["Setting","Window"], rows:[
  ["Acute coronary syndrome","3 hours golden period"],
  ["ACS with hemodynamic instability","3 to 6 hours, but PCI is better"],
  ["Acute ischemic stroke","Ideally 4 to 5 hours"]
 ]},
 {title:"Factor deficiencies and replacement", head:["Factor","Deficiency","Hemostatic level","Replacement"], rows:[
  ["I","Hypofibrinogenemia","1 g/dL","Cryoprecipitate, FFP"],
  ["II","Prothrombin deficiency","30 to 40 percent","Prothrombin complex concentrates"],
  ["V","Factor V deficiency","20 percent","FFP"],
  ["VII","Factor VII deficiency","30 percent","FFP, PCC, recombinant factor VIIa"],
  ["VIII","Hemophilia A","30 to 50 percent","Recombinant factor VIII, cryoprecipitate, DDAVP"],
  ["IX","Hemophilia B","30 to 50 percent","Recombinant factor IX"],
  ["X","Stuart-Prower defect","25 percent","FFP, PCC"],
  ["XI","Hemophilia C","30 to 50 percent","FFP"],
  ["XII","Hageman defect","Not required","None needed"],
  ["von Willebrand factor","von Willebrand disease","30 percent","Intermediate purity factor VIII, DDAVP"],
  ["XIII","Factor XIII deficiency","5 percent","FFP, cryoprecipitate"]
 ]},
 {title:"Orphan drugs for bleeding", head:["Agent","Use"], rows:[
  ["Desmopressin acetate","Mild hemophilia A or von Willebrand disease before minor surgery"],
  ["Cryoprecipitate","Fibrinogen deficiency, factor VIII deficiency, von Willebrand disease"],
  ["Recombinant factor VIIa","Hemophilia with inhibitors, factor VII deficiency, Glanzmann thrombasthenia"],
  ["Factor X concentrate","Factor X deficiency"],
  ["Protein C concentrate","Life-threatening thrombosis or purpura fulminans"],
  ["Recombinant antithrombin","Hereditary antithrombin deficiency"],
  ["Emicizumab","Prevention of bleeding in hemophilia A"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
