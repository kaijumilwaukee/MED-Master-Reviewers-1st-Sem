/* PATHO20 1st Sem Prelims · M4.1 Hemodynamic Disorders, Thromboembolic Disease and Shock (Part 1)
   Source: our batch's trans (Dr. Pierre G. Layson, July 20, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m3L", module:
{
  id: "m4.1",
  short: "M4.1 · Hemostasis, Thrombosis, Embolism, Infarction and Shock",
  meta: "Module 4.1 · Dr. Pierre G. Layson · July 20, 2026",
  look: "vivid",
  sections: [
    {
      id: "m4.1-s1",
      title: "I. Hemostasis",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Pierre G. Layson and Robbins, Cotran and Kumar, Pathologic Basis of Disease, 11th edition."},
        {t:"prose", text:"**Hemostasis** is the process by which blood clots form at sites of vascular injury: an orchestrated (orderly, step-by-step) process involving ==platelets, clotting factors and endothelium== that culminates in a blood clot, preventing or limiting bleeding. Platelets are activated by exposed subendothelial **collagen**, while the coagulation cascade is triggered by exposed **tissue factor**; both are normally hidden beneath the endothelium."},
        {t:"flow", label:"Diagram 1", title:"General sequence of hemostasis", nodes:[
          {t:"1. Vasoconstriction", sub:"Transient narrowing that lessens initial blood loss"},
          {t:"2. Primary hemostasis", sub:"Platelet plug formation: adhesion, activation, aggregation"},
          {t:"3. Secondary hemostasis", sub:"Coagulation cascade generates thrombin"},
          {t:"4. Fibrin clot", sub:"Final product: stable clot"}
        ]},
        {t:"figrow", figs:[
          {slot:"m4.1-f1", label:"Figure No. 1", caption:"Four steps in hemostasis.", describes:"Panels showing arteriolar vasoconstriction, platelet plug formation on exposed ECM, activation of the coagulation cascade by tissue factor, and the final stable fibrin clot."},
          {slot:"m4.1-f2", label:"Figure No. 2", caption:"Sequence of hemostasis.", describes:"Platelets adhering to subendothelial collagen and vWF, then a fibrin mesh reinforcing the plug."}
        ]},
        {t:"table", head:["Step","Key points"], rows:[
          ["**Vasoconstriction**","Occurs immediately after injury; primarily mediated by **endothelin** from endothelial cells; neural reflexes also contribute; the first step before the platelet plug"],
          ["**Primary hemostasis**","Adhesion, activation, aggregation; end product is the **platelet plug**"],
          ["**Secondary hemostasis**","A stable fibrin mesh reinforces the plug. Injury exposes **tissue factor (factor III)** and collagen; factors are activated sequentially; thrombin converts fibrinogen to fibrin; end product is the **fibrin clot**. Tissue factor binds factor VII, triggering a cascade that generates thrombin, which converts fibrinogen to fibrin and further activates platelets {BK}"],
          ["**Clot stabilization**","The temporary plug becomes a stable hemostatic clot: fibrin forms a meshwork; remodeling and resorption stabilize it; polymerized fibrin and platelet aggregates contract into a solid, permanent plug {BK}; prevents further blood loss while tissue repair occurs"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Once there is a break in the intimal lining, apart from collagen, what is exposed?", answer:"Tissue factor. Once it contacts factor VII, it activates the extrinsic pathway."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a clot not form inside normal vessels even though tissue factor exists? 2. Why is vasoconstriction alone not enough?", answer:"1. Tissue factor and collagen are hidden beneath the endothelium and are exposed only when the vessel is injured. 2. It is transient; the platelet plug and then fibrin are needed to seal the defect permanently."}
      ]
    },
    {
      id: "m4.1-s2",
      title: "II. Platelets",
      blocks: [
        {t:"list", items:[
          "Platelets form the primary plug that seals vascular defects and provide a surface that binds and concentrates activated coagulation factors, the foundation for the fibrin clot.",
          "Derived from the cytoplasm of **megakaryocytes**; **anucleated**. Their membrane glycoproteins (Gp) act as sensors or activators that trigger the cascade; every glycoprotein has a ligand."
        ]},
        {t:"table", title:"Platelet glycoproteins and their ligands", head:["Glycoprotein","Ligand","Deficiency"], rows:[
          ["**GpIb**","**von Willebrand factor (vWF)** in the subendothelial matrix (adhesion)","**Bernard-Soulier disease**: GpIb anchoring is deficient"],
          ["**GpIa/IIa and GpVI**","Exposed **collagen** (adhesion)","Not stated"],
          ["**GpIIb/IIIa**","**Fibrinogen** (aggregation)","**Glanzmann thrombasthenia**, a bleeding disorder"],
          ["(Ligand defect)","vWF itself","**von Willebrand disease**: genetic; too little vWF, so platelets are not activated and plug formation fails"]
        ], caption:"Ib binds vWF; IIb/IIIa binds fibrinogen."},
        {t:"case", label:"Question", kind:"question", prompt:"How do these adhesion defects manifest in blood parameters?", answer:"The platelet count is normal (adequate number), but quality-wise clotting is poor, which shows in clotting studies such as bleeding time and clotting time."},
        {t:"list", items:[
          "On activation, platelets change from smooth disks to spiky “**sea urchins**” with greatly increased surface area.",
          "GpIIb/IIIa changes conformation to increase its affinity for fibrinogen, and negatively charged phospholipids (particularly **phosphatidylserine**) move to the surface, where they bind calcium and serve as nucleation sites for coagulation factor complexes."
        ]},
        {t:"head", text:"Two types of cytoplasmic granules"},
        {t:"table", head:["Feature","Alpha granules","Dense granules"], rows:[
          ["Contents","Adhesion molecule **P-selectin** on their membranes; fibrinogen; coagulation factors V, XI and vWF; wound-healing proteins: fibronectin, platelet factor 4 (**PF4**, a heparin-binding chemokine), **PDGF** and **TGF-β**","**ADP, ATP, calcium, serotonin, histamine**"],
          ["Role","Adhesion, clotting, healing","Amplifies the response"]
        ]},
        {t:"head", text:"Formation of the platelet plug"},
        {t:"flow", label:"Diagram 2", title:"Adhesion, activation, aggregation", nodes:[
          {t:"Adhesion", sub:"GpIb to vWF; GpIa/IIa and GpVI to collagen"},
          {t:"Activation", sub:"Shape change and granule secretion, mainly by thrombin (PAR-1) and ADP (P2Y1, P2Y12); ADP recruits more platelets; thromboxane A2 (TxA2) strongly promotes aggregation"},
          {t:"Aggregation", sub:"GpIIb/IIIa binds fibrinogen, bridging platelets; first wave is reversible"},
          {t:"Thrombin stabilizes", sub:"Further activation, irreversible contraction, fibrinogen to fibrin: the secondary hemostatic plug"}
        ]},
        {t:"prose", text:"Final clots also contain RBCs and leukocytes, partly due to leukocyte adhesion to **P-selectin** on activated platelets."},
        {t:"note", label:"Links to", text:"PHARM20 antiplatelets: aspirin blocks thromboxane A2, clopidogrel blocks P2Y12, and GpIIb/IIIa inhibitors block aggregation."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does Glanzmann thrombasthenia bleed despite normal adhesion? 2. Why does aspirin reduce clotting?", answer:"1. Without GpIIb/IIIa, platelets cannot bind fibrinogen to bridge each other, so aggregation fails. 2. Activated platelets make thromboxane A2, a strong promoter of aggregation; blocking it weakens the plug."}
      ]
    },
    {
      id: "m4.1-s3",
      title: "III. Coagulation Cascade",
      blocks: [
        {t:"list", items:[
          "A series of amplifying enzymatic reactions leading to deposition of an insoluble fibrin clot. Mediated by **plasma proteins** made by the liver that circulate inactive and are activated during clotting {BK}; all stay inactive normally to prevent unwanted clotting, except tissue factor.",
          "**Tissue factor** acts as a ‘surveillance’ activator: present and ready, but hidden in subendothelial tissue and exposed only after injury (the trans says it is constitutively expressed on cells within blood vessels; see the note below).",
          "Each step involves an **enzyme** (active factor), a **substrate** (inactive proenzyme) and a **cofactor** (accelerator).",
          "Reactions occur on the negatively charged phospholipid surface of activated platelets and require calcium, which binds γ-carboxylated glutamic acid residues on factors **II, VII, IX and X** (vitamin K dependent; mnemonic `1972`). **Vitamin K** is essential for this γ-carboxylation; its inhibition by coumadin/warfarin produces an anticoagulant effect."
        ]},
        {t:"note", label:"AI suggests", text:"“Constitutively expressed on cells within blood vessels” conflicts with the next line (hidden in subendothelial tissue). Tissue factor is expressed constitutively on cells beneath the endothelium (subendothelial and adventitial cells), which is why it meets blood only after injury."},
        {t:"figure", slot:"m4.1-f3", label:"Figure No. 3", caption:"Coagulation factors.", describes:"A table of the clotting factors with molecular weight, description and function. Name and function are typed out below; the molecular weights are left in the image."},
        {t:"table", fromFig:"Figure No. 3", title:"Coagulation factors", head:["Factor","Function"], rows:[
          ["Fibrinogen (I)","Adhesive protein that forms the fibrin clot"],
          ["Prothrombin (II)","Active form is the main enzyme of coagulation (vitamin K-dependent serine protease)"],
          ["Tissue factor (III, thromboplastin)","Lipoprotein initiator of the extrinsic pathway"],
          ["Calcium (IV)","Metal cation necessary for coagulation reactions"],
          ["Labile factor (V)","Cofactor for activation of prothrombin to thrombin"],
          ["Proconvertin (VII)","With tissue factor, initiates the extrinsic pathway (vitamin K-dependent)"],
          ["Antihemophilic factor (VIII)","Cofactor for intrinsic activation of factor X"],
          ["Christmas factor (IX)","Activated form is the enzyme for intrinsic activation of factor X (vitamin K-dependent)"],
          ["Stuart-Prower factor (X)","Activated form is the enzyme for the final common pathway activation of prothrombin (vitamin K-dependent)"],
          ["Plasma thromboplastin antecedent (XI)","Activated form is the intrinsic activator of factor IX"],
          ["Hageman factor (XII)","Normally starts the aPTT-based intrinsic pathway"],
          ["Fibrin stabilizing factor (XIII)","Transamidase that cross-links the fibrin clot"],
          ["High molecular weight kininogen","Cofactor; circulates in a complex with factor XI"],
          ["Prekallikrein (Fletcher factor)","Participates at the beginning of the aPTT-based intrinsic pathway"]
        ]},
        {t:"figure", slot:"m4.1-f4", label:"Figure No. 4", caption:"In vitro and in vivo coagulation cascade.", describes:"The intrinsic (XII, XI, IX, VIII), extrinsic (tissue factor, VII) and common (X, V, II, fibrinogen) pathways as tested in vitro, beside the in vivo scheme where TF-VIIa activates IX and X."},
        {t:"table", title:"Table No. 1 · Coagulation Studies with PT and PTT", head:["Feature","Prothrombin time (PT)","Partial thromboplastin time (PTT)"], rows:[
          ["Pathway tested (key)","**Extrinsic + common**","**Intrinsic + common**"],
          ["Factors","VII, X, V, II","XII, XI, IX, VIII, X, V, II"],
          ["Activator","Tissue factor + phospholipids + calcium","Negatively charged particles + phospholipids + calcium"],
          ["Classical use","Monitors **warfarin** therapy, liver function, vitamin K status","Monitors **heparin** therapy; detects **hemophilia** (A, B, C)"]
        ], caption:"PTT detects hemophilia A, B and C because it sees deficiencies of factors VIII, IX and XI."},
        {t:"head", text:"In vivo cascade and thrombin"},
        {t:"list", items:[
          "In vivo, the **factor VIIa-tissue factor complex** is the key activator of factor IX, and the **IXa-VIIIa complex** is the main activator of factor X; VIIa-TF can also activate X directly. The complexes activate one another; coagulation is not one-way.",
          "The relatively **mild bleeding in factor XI deficiency** is explained by a feedback loop: thrombin activates factor XI (and V and VIII), amplifying the cascade. Thrombin (IIa) converts V to Va and VIII to VIIIa."
        ]},
        {t:"figure", slot:"m4.1-f5", label:"Figure No. 5", caption:"In vitro and in vivo coagulation cascade.", describes:"The in vivo cascade on a phospholipid surface: TF-VIIa activating IX and X, IXa-VIIIa activating X, Xa-Va converting prothrombin to thrombin, and thrombin feedback to XI, V and VIII."},
        {t:"table", title:"Roles of thrombin, the central coagulation factor", head:["Role","Detail"], rows:[
          ["**Fibrin formation and stabilization**","Converts fibrinogen to fibrin; activates V, VIII, XI (amplification) and **XIII** (cross-links fibrin)"],
          ["**Platelet activation**","Strong activator via **PAR-1**, linking coagulation with aggregation"],
          ["**Proinflammatory effects**","Through PARs on immune and endothelial cells: inflammation, tissue repair, angiogenesis"],
          ["**Anticoagulant effects**","On intact endothelium, thrombin switches roles to limit clot extension"]
        ]},
        {t:"figure", slot:"m4.1-f6", label:"Figure No. 6", caption:"Role of thrombin in hemostasis.", describes:"Thrombin at the center, linked to fibrin formation, platelet activation via PAR, inflammatory effects on leukocytes and endothelium, and anticoagulant effects via thrombomodulin."},
        {t:"head", text:"Factors that limit coagulation"},
        {t:"table", head:["Mechanism","How it keeps clotting local"], rows:[
          ["**Dilution and clearance**","Blood flow washes away activated factors, which are cleared by the liver, eliminating the chance to bind receptors"],
          ["**Surface requirement**","Complexes assemble only on negatively charged phospholipids of activated platelets at injury sites"],
          ["**Endothelial regulation**","Intact endothelium next to the injury provides anticoagulant signals"],
          ["**Fibrinolysis**","**Plasmin** degrades fibrin into fibrin split products (**D-dimers**); plasminogen is activated by the factor XII-dependent pathway or by **t-PA** from endothelium (most active bound to fibrin), a localized effect also used therapeutically"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans groups D-dimers with the factors that promote clotting. D-dimers are fibrin breakdown products used as indicators of thrombosis (a raised D-dimer suggests ongoing clot formation and lysis); they do not promote clotting."},
        {t:"figure", slot:"m4.1-f7", label:"Figure No. 7", caption:"Fibrinolysis.", describes:"Plasminogen activated by t-PA or urokinase to plasmin, which cleaves fibrin into degradation products; PAI and α2-antiplasmin act as brakes."},
        {t:"note", label:"Links to", text:"PHARM20 anticoagulants and thrombolytics: warfarin (vitamin K), heparin (antithrombin III) and t-PA for clots."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does warfarin prolong the PT first? 2. Why is factor XI deficiency milder than hemophilia A? 3. Why does a raised D-dimer suggest a recent clot?", answer:"1. Warfarin blocks vitamin K-dependent γ-carboxylation of II, VII, IX and X; factor VII is in the extrinsic pathway measured by PT. 2. Thrombin activates factor XI through a feedback loop, so XI's role can be partly bypassed, whereas VIII is needed in the IXa-VIIIa complex. 3. D-dimers come from plasmin breaking down cross-linked fibrin."}
      ]
    },
    {
      id: "m4.1-s4",
      title: "IV. Endothelium and Hemorrhagic Disorders",
      blocks: [
        {t:"prose", text:"Normal **endothelium** maintains an ==antithrombotic state== that confines hemostasis to injury sites. The balance between its anticoagulant and procoagulant activities often determines whether clot formation, propagation or dissolution occurs."},
        {t:"table", title:"Three antithrombotic activities of normal endothelium", head:["Activity","Mediators and effects"], rows:[
          ["**Platelet inhibition**","Blocks platelet contact with vWF and collagen; secretes **PGI2 (prostacyclin), NO** and adenosine diphosphatase, which suppress activation and aggregation"],
          ["**Anticoagulant effects**","**Thrombomodulin + EPCR** change thrombin's function so it activates **protein C**, which with **protein S** inactivates Va and VIIIa (protein S may also inhibit IX, support TFPI and reduce VIIIa). **Heparin-like molecules** activate **antithrombin III**, which inhibits thrombin and IXa, Xa, XIa, XIIa. **TFPI** (with protein S) inhibits the TF-VIIa complex"],
          ["**Fibrinolysis**","Secretes **t-PA**, promoting fibrin breakdown"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4.1-f8", label:"Figure No. 8", caption:"Anticoagulant properties of normal endothelium.", describes:"Intact endothelium releasing PGI2, NO and ADPase, expressing thrombomodulin, EPCR, heparin-like molecules and TFPI, and secreting t-PA."},
          {slot:"m4.1-f9", label:"Figure No. 9", caption:"Procoagulant properties of injured endothelium.", describes:"Injured endothelium exposing vWF and collagen, expressing tissue factor and PAI, promoting platelet adhesion and coagulation."}
        ]},
        {t:"head", text:"Hemorrhagic disorders"},
        {t:"list", items:[
          "Excessive bleeding because hemostatic mechanisms are blunted or insufficient: primary hemostasis (platelets) versus secondary hemostasis (coagulation factors).",
          "Clinical significance depends on the **volume, rate and location** of bleeding: losing `20%` of blood volume may have little impact in healthy adults, but bleeding trivial in subcutaneous tissue can cause death in the brain. Chronic or recurrent external blood loss can lead to **iron deficiency anemia**."
        ]},
        {t:"table", head:["Lesion","Size","Causes or setting"], rows:[
          ["**Petechiae**","Minute, `1-2 mm` (the summary line says less than `3 mm`)","Into skin, mucous membranes or serosa; thrombocytopenia, defective platelet function, loss of vascular wall support (vitamin C deficiency). Defect of **primary** hemostasis"],
          ["**Purpura**","Slightly larger, `3-5 mm` (summary line `3-10 mm`)","Same causes as petechiae plus trauma, vasculitis and increased vascular fragility"],
          ["**Hemarthrosis**","Bigger manifestations compared to primary hemostasis","Bleeding into the intrasynovial space; defects of **secondary** hemostasis manifest in soft tissues (tendons, muscles, nerves)"],
          ["**Ecchymoses** (pasa, bruise)","`1-2 cm` subcutaneous hematomas","Generalized defect involving small vessels; RBCs phagocytosed by macrophages; color changes as hemoglobin (red) becomes bilirubin then hemosiderin"]
        ], caption:"Petechiae and purpura are flat, non-blanching hemorrhages differing in size."},
        {t:"note", label:"Source note", text:"The trans gives two size ranges: petechiae `1-2 mm` and purpura `3-5 mm` in the body text, but less than 3 mm and `3-10 mm` in the summary line under Figure No. 11. Both are kept."},
        {t:"figrow", figs:[
          {slot:"m4.1-f10", label:"Figure No. 10", caption:"Punctate petechial hemorrhages of the colonic mucosa.", describes:"Colonic mucosa dotted with tiny red pinpoint hemorrhages."},
          {slot:"m4.1-f11", label:"Figure No. 11", caption:"Petechiae and purpura.", describes:"Skin with pinpoint petechiae and slightly larger purpuric spots."},
          {slot:"m4.1-f12", label:"Figure No. 12", caption:"Petechiae and purpura (as captioned; the section is hemarthrosis).", describes:"A swollen joint from bleeding into the joint space."},
          {slot:"m4.1-f13", label:"Figure No. 13", caption:"Ecchymoses.", describes:"A large bruise with purple, green and yellow color changes."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do platelet defects give petechiae while factor defects give hemarthrosis? 2. Why does a bruise change color?", answer:"1. Platelets seal tiny capillary breaks, so their failure shows as pinpoint skin and mucosal bleeds; coagulation factors stabilize larger bleeds with fibrin, so their failure causes deep bleeding into joints and soft tissue. 2. Macrophages break down RBC hemoglobin to bilirubin and then hemosiderin."}
      ]
    },
    {
      id: "m4.1-s5",
      title: "V. Thrombosis",
      blocks: [
        {t:"figtext", side:"right", fig:{slot:"m4.1-f14", label:"Figure No. 14", caption:"Virchow's triad.", describes:"A triangle with endothelial injury, abnormal blood flow (stasis or turbulence) and hypercoagulability at the corners, thrombosis in the center."},
          head:"Virchow's triad",
          paras:["The three corners of the triangle are the factors that raise the risk of thrombosis:","**Endothelial injury**, **stasis or turbulent flow**, and **hypercoagulability**."]},
        {t:"head", text:"Endothelial injury"},
        {t:"list", items:[
          "Endothelial injury triggers clot production and **platelet activation**. Cardiac and arterial clots are **platelet-rich**; evidence: aspirin and other platelet inhibitors work against them.",
          "**Procoagulant changes**: thrombomodulin downregulation; downregulation of protein inhibitors of coagulation.",
          "**Antifibrinolytic changes**: downregulation of tissue plasminogen activator. Together these favor thrombus formation."
        ]},
        {t:"figrow", figs:[
          {slot:"m4.1-f15", label:"Figure No. 15", caption:"Platelet plug formation.", describes:"Platelets adhering to an injured vessel wall and aggregating."},
          {slot:"m4.1-f16", label:"Figure No. 16", caption:"Endothelial dysfunction.", describes:"Dysfunctional endothelium shifting from anticoagulant to procoagulant, proinflammatory behavior."}
        ]},
        {t:"head", text:"Blood flow alteration"},
        {t:"list", items:[
          "**Turbulent flow** injures the endothelium (flow should be laminar); countercurrents from turbulence lead to stasis.",
          "**Stasis** is the ==major contributor to venous thrombi==: it promotes endothelial activation, disrupts laminar flow, and prevents washout and dilution of activated clotting factors, giving activators and receptors more chance to bind.",
          "Causes: **aneurysms** (stasis); **cardiac mural thrombi** from stasis with atrial dilatation; **hyperviscosity** from polycythemia vera (flow resistance and stasis); **sickle cell anemia**."
        ]},
        {t:"head", text:"Hypercoagulability"},
        {t:"prose", text:"**Hypercoagulability** is an alteration in coagulation factors, either **primary (genetic)** or **secondary (acquired)**."},
        {t:"figure", slot:"m4.1-f17", label:"Figure No. 17", caption:"Hypercoagulability states.", describes:"A table of primary (genetic) causes such as factor V Leiden, prothrombin mutation and antithrombin, protein C or S deficiency, and secondary (acquired) causes such as prolonged immobilization, myocardial infarction, atrial fibrillation, surgery, cancer, oral contraceptives, pregnancy, HIT and antiphospholipid syndrome."},
        {t:"table", head:["Disorder","Mechanism","Risk and notes"], rows:[
          ["**Factor V Leiden**","Mutation makes factor V resistant to cleavage and inactivation by protein C, so it stays active: **activated protein C resistance**","Homozygous `12x`, heterozygous `4-8x` thrombosis risk; autosomal dominant; European descent, rarely seen in the Philippines"],
          ["**Prothrombin gene mutation**","Single nucleotide change (**20210A**) in the 3′-untranslated region, raising prothrombin levels","Homozygous `7-fold`, heterozygous `2-4 fold`; rare in the Philippines"],
          ["**Homocysteinemia**","Inherited deficiency of **MTHFR** (methylenetetrahydrofolate reductase) and cystathionine beta-synthetase; homocysteine accumulates instead of becoming methionine","Damages endothelium (less NO: vasoconstriction, prothrombotic), generates ROS, promotes platelet aggregation and procoagulant release, enhances fibrin deposition, inhibits fibrinolysis, and causes intimal thickening and atherosclerosis"]
        ]},
        {t:"figure", slot:"m4.1-f18", label:"Figure No. 18", caption:"Protein C mechanism.", describes:"Thrombin bound to thrombomodulin activates protein C, which with protein S cleaves factors Va and VIIIa; factor V Leiden resists this cleavage."},
        {t:"head", text:"Hypercoagulability pointers", lvl:2},
        {t:"list", items:[
          "Most thrombophilic genotypes impart only a **moderately** increased risk; patients can live healthy lives but with increased risk, and most otherwise healthy carriers are free of thrombosis.",
          "Venous thrombosis is significantly more frequent when other **acquired** risk factors are added.",
          "Inherited causes must be considered in patients ==younger than 50 years== who present with thrombosis, even when acquired risk factors are present."
        ]},
        {t:"head", text:"Acquired immune hypercoagulable states"},
        {t:"table", head:["Disorder","Mechanism","Key points"], rows:[
          ["**Heparin-induced thrombocytopenia (HIT)**","After unfractionated heparin: antibodies recognize **heparin-PF4** complexes (a neoantigen); PF4-IgG complexes bind platelet Fc receptors and activate them; antibody-coated platelets are removed by macrophages","Potentially life threatening; rare now because unfractionated heparin is rarely used"],
          ["**Vaccine-induced thrombotic thrombocytopenia**","After adenoviral-vector COVID-19 vaccines (rarely): antibodies to PF4, made immunogenic by binding adenoviral proteins","Thrombosis of cerebral venous sinuses (with hemorrhage), leg deep veins, pulmonary arteries, splanchnic vessels; needs prompt diagnosis and treatment"],
          ["**Antiphospholipid antibody syndrome (APS)**","One or more antiphospholipid autoantibodies; anti-β2-glycoprotein antibodies activate endothelium, neutrophils, monocytes and platelets; complement activation; inhibited fibrinolysis; antibodies interfere with trophoblast growth, causing failed placentation","Venous or arterial thromboses; pregnancy complications (recurrent miscarriage, unexplained fetal death, premature birth, preeclampsia); “second hit” (infection, smoking, pregnancy) needed. **Prolongs the PTT in vitro**; false-positive syphilis test (cardiolipin antigen). Diagnosis by clinical features plus antibodies; therapy is anticoagulation"]
        ]},
        {t:"list", items:["APS has a **primary** form (only the hypercoagulable state, no other autoimmune disorder: recurrent thromboses, repeated miscarriages, cardiac valve vegetations, thrombocytopenia) and a **secondary** form with an underlying cause."]},
        {t:"figure", slot:"m4.1-f19", label:"Figure No. 19", caption:"HIT mechanism.", describes:"Heparin binds PF4 on platelets; IgG against the complex binds platelet Fc receptors, activating platelets and causing thrombosis while macrophages clear the coated platelets (thrombocytopenia)."},
        {t:"head", text:"Morphology of thrombi"},
        {t:"table", head:["Type","Features"], rows:[
          ["**Arterial or cardiac thrombi**","At sites of turbulence or endothelial injury; **retrograde** growth; occlusive; sites: coronary, cerebral, femoral"],
          ["**Venous thrombi** (red thrombi)","At sites of stasis; extend in the **direction of flow**; invariably occlusive. Sites: lower and upper extremities, periprostatic plexus, ovarian and periuterine veins, dural sinuses (the trans writes “uses”), portal and hepatic veins"],
          ["**Lines of Zahn**","Formed in flowing blood: mark an **antemortem** thrombus"],
          ["**Mural thrombi**","Arrhythmias, dilated cardiomyopathy, myocardial infarction, endomyocardial injury (myocarditis, catheter trauma)"],
          ["**Postmortem clots**","Gelatinous; yellow “chicken fat” upper portion and red dependent part"],
          ["**Cardiac vegetations**","On heart valves, infected or sterile: infective endocarditis, nonbacterial thrombotic endocarditis, Libman-Sacks endocarditis"]
        ], caption:"Lines of Zahn prove the clot formed before death."},
        {t:"checks", label:"Diagram 3", title:"Fate of a thrombus", tone:"accent", items:[
          {t:"Propagation", sub:"Enlarges with additional platelets and fibrin"},
          {t:"Embolization", sub:"Dislodges and travels to other sites"},
          {t:"Dissolution", sub:"Fibrinolysis"},
          {t:"Organization and recanalization", sub:"Ingrowth of endothelial cells, smooth muscle cells and fibroblasts; capillary channels form"}
        ]},
        {t:"head", text:"Clinical features"},
        {t:"table", head:["Feature","Venous thrombosis","Arterial and cardiac thrombosis"], rows:[
          ["Sites","Superficial (saphenous) or deep (popliteal, iliac, femoral veins of the legs)","Coronary, cerebral, femoral; emboli to brain, kidney and spleen"],
          ["Main drivers","Stasis and hypercoagulable states; about `50%` asymptomatic, recognized only after embolization","**Atherosclerosis** (major risk factor), myocardial infarction, rheumatic heart disease"],
          ["Predisposing factors","Bed rest, immobilization, congestive heart failure, trauma, surgery (bedridden post-op patients), burns, pregnancy, advanced age (elderly are encouraged to walk), tumor (**Trousseau syndrome**)","Not listed"]
        ]},
        {t:"figure", slot:"m4.1-f20", label:"Figure No. 20", caption:"Arterial thrombosis.", describes:"An artery with a dark red thrombus occluding its lumen."},
        {t:"head", text:"Disseminated intravascular coagulation (DIC)"},
        {t:"list", items:[
          "**DIC** is widespread thrombosis within the microcirculation, of sudden or insidious onset. It is ==not a specific disease but a complication== of many conditions with systemic activation of thrombin.",
          "Organ dysfunction, particularly of the brain, lungs, heart and kidney.",
          "**Consumptive coagulopathy**: platelets and clotting factors are consumed (thrombocytopenia and factor depletion), so it can evolve into a bleeding catastrophe such as hemorrhagic stroke or hypovolemic shock."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does factor V Leiden cause clots? 2. Why does HIT cause thrombosis even though platelets fall? 3. Why does DIC both clot and bleed?", answer:"1. Activated protein C cannot cleave the mutant factor V, so Va stays active and keeps generating thrombin. 2. Anti-PF4-heparin IgG binds platelet Fc receptors and activates the platelets, causing clots, while macrophages remove the coated platelets. 3. Systemic thrombin makes microthrombi everywhere, consuming platelets and factors until none are left to stop bleeding."},
        {t:"note", label:"Links to", text:"PHARM20 heparin and MED20 DVT: why HIT changes anticoagulant choice and why immobilized patients get prophylaxis."}
      ]
    },
    {
      id: "m4.1-s6",
      title: "VI. Embolism",
      blocks: [
        {t:"prose", text:"An **embolus** is a detached intravascular solid, liquid or gaseous mass carried by blood from its origin to a distant site, where it often obstructs flow and causes dysfunction or infarction. It may be a thrombus, fat droplets, air bubbles, atherosclerotic debris, tumor fragments, bone marrow elements or foreign bodies. Consequences depend on the size and position of the lodged embolus."},
        {t:"head", text:"Pulmonary embolism"},
        {t:"list", items:[
          "Incidence `60 to 120` per 100,000 (USA); `29 to 78` per 100,000 (PH).",
          "Originates from **leg DVT**: fragments travel through progressively larger veins and the right heart into the pulmonary arteries. They may occlude the main pulmonary artery, straddle the bifurcation (**saddle embolus**) or pass into smaller branches.",
          "**Paradoxical embolism** (rare): a DVT clot bypasses the pulmonary circulation through a **patent foramen ovale** and enters the systemic circulation (brain, organs)."
        ]},
        {t:"table", title:"Major functional consequences of pulmonary embolism", head:["Situation","Consequence"], rows:[
          ["Most emboli","Clinically silent"],
          ["Obstruction of `60%` or more of the pulmonary circulation","Sudden death, acute right heart failure (**cor pulmonale**) or cardiovascular collapse; blood is not oxygenated"],
          ["Medium-sized arteries with vascular rupture","Pulmonary hemorrhage"],
          ["Small end-arteriolar branches","Often produce hemorrhage or infarction"],
          ["Multiple emboli over time","Pulmonary hypertension and right ventricular failure"]
        ]},
        {t:"head", text:"Systemic thromboembolism"},
        {t:"list", items:[
          "`80%` arise from **intracardiac mural thrombi**: two-thirds with left ventricular wall infarcts, another one-fourth with left atrial dilation and fibrillation (turbulent flow).",
          "Others: aortic aneurysms, atherosclerotic plaques, valvular vegetations, venous thrombi (paradoxical emboli); `10% to 15%` of unknown origin.",
          "Most lodge in the **lower extremities (`75%`)** or **brain (`10%`)**, but also intestines, kidneys, spleen and upper extremities. Systemic means heart to aorta to brain or limbs, unlike PE from leg DVT to the lungs."
        ]},
        {t:"head", text:"Fat embolism"},
        {t:"list", items:[
          "Microscopic fat globules, sometimes with hematopoietic marrow, in the vasculature, typically after **long bone fractures** (usually femur), rarely soft tissue trauma and burns. Occurs in some `90%` of severe skeletal injuries.",
          "**Fat embolism syndrome**: pulmonary insufficiency, neurologic symptoms, anemia and thrombocytopenia; fatal in `5% to 15%`.",
          "Typically `1 to 3` days after injury: sudden tachypnea, dyspnea, tachycardia, irritability and restlessness, progressing to delirium or coma.",
          "Thrombocytopenia from platelet adhesion to fat globules and aggregation or splenic sequestration; anemia from red cell aggregation or hemolysis; a diffuse **petechial rash** (`20% to 50%`) is a useful diagnostic clue.",
          "Free fatty acids from the globules injure endothelium; platelet activation and granulocyte recruitment complete the vascular assault."
        ]},
        {t:"figrow", figs:[
          {slot:"m4.1-f21", label:"Figure No. 21", caption:"Fat embolism syndrome (histology): clear fat globules within blood vessels.", describes:"A lung vessel filled with round clear fat vacuoles."},
          {slot:"m4.1-f22", label:"Figure No. 22", caption:"Eyes and skin in fat embolism: (a) conjunctival hemorrhages, (b) petechial hemorrhages.", describes:"Red conjunctival bleeds and a circled patch of petechiae on the skin."},
          {slot:"m4.1-f23", label:"Figure No. 23", caption:"Brain in fat embolism: emboli shower (petechiae in the brain).", describes:"Cut brain with countless pinpoint hemorrhages in the white matter."}
        ]},
        {t:"head", text:"Air (gas) embolism"},
        {t:"note", label:"Source note", text:"The trans repeats the heading “Fat Embolism” over this part, but its content (gas bubbles, decompression sickness) is air embolism."},
        {t:"list", items:[
          "Gas bubbles coalesce into frothy masses that obstruct flow and cause distal ischemic injury; requires communication between vessels and outside air and a negative pressure gradient that “sucks” air in.",
          "More than `100 mL` of air is generally needed for a clinical effect in the pulmonary circulation {MK}; `300 to 500 mL` over several seconds may be fatal.",
          "Bubbles induce intense inflammation with cytokines that may injure alveoli; in the CNS they cause memory loss, ataxia, visual disturbances and sudden coma.",
          "**Decompression sickness**: sudden decrease in atmospheric pressure (scuba and deep-sea divers, underwater construction workers, unpressurized aircraft with rapid ascent; also rapid decompression in space travel {BK}). Breathing air at high pressure dissolves more gas, particularly **nitrogen**; rapid ascent lets nitrogen come out of solution in tissues and blood. {BK}",
          "A chronic form of decompression sickness is **caisson disease**."
        ]},
        {t:"figure", slot:"m4.1-f24", label:"Figure No. 24", caption:"Caisson disease.", describes:"Mottled skin rash on the trunk and a CT image with gas bubbles in tissues."},
        {t:"head", text:"Amniotic fluid embolism"},
        {t:"list", items:[
          "A sudden, unpredictable, often fatal obstetric complication of labor and the immediate postpartum period: amniotic fluid, fetal cells, hair or debris enter the maternal circulation through a tear in the placental membranes or rupture of uterine veins {BK}.",
          "Presentation: sudden severe dyspnea, cyanosis and shock, then neurologic impairment (headache to seizures and coma) and **DIC**.",
          "Mechanism: activation of coagulation and innate immunity and release of **vasoactive substances**, rather than mechanical obstruction; these cause acute pulmonary hypertension and right heart failure, leading to hypoxia, left heart failure, pulmonary edema and diffuse alveolar damage.",
          "Autopsy: squamous cells shed from fetal skin, **lanugo hair**, fat from **vernix caseosa** and mucin from the fetal respiratory or GI tract in the maternal pulmonary microvasculature."
        ]},
        {t:"figure", slot:"m4.1-f25", label:"Figure No. 25", caption:"Amniotic fluid embolism: pulmonary arteriole packed with laminated swirls of fetal squamous cells.", describes:"A small lung artery stuffed with layered squames, with a special stain highlighting them."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a leg DVT end up in the lung but a mural thrombus end up in the brain? 2. Why does fat embolism cause a petechial rash? 3. Why do divers get the bends on fast ascent?", answer:"1. Venous blood returns through the right heart to the pulmonary arteries, while a left heart thrombus is pumped into the aorta and systemic arteries. 2. Platelets adhere to fat globules and aggregate, causing rapid thrombocytopenia. 3. Nitrogen dissolved under high pressure comes out of solution as bubbles when pressure drops quickly."}
      ]
    },
    {
      id: "m4.1-s7",
      title: "VII. Infarction",
      blocks: [
        {t:"prose", text:"An **infarct** is an area of ischemic necrosis caused by occlusion of either the arterial supply or the venous drainage. Roughly `40%` of US deaths are from cardiovascular disease, mostly myocardial or cerebral infarction; pulmonary infarction is common, bowel infarction frequently fatal, and gangrene a serious problem in diabetics. {BK} Arterial thrombosis or embolism underlies most infarctions."},
        {t:"list", items:["Other causes: local vasospasm, hemorrhage into an atheromatous plaque, extrinsic vessel compression, torsion of a vessel, traumatic vascular rupture, vascular compromise by edema or entrapment.","Infarcts are classified by color and infection: **red (hemorrhagic)** or **white (anemic)**, and **septic** or **bland**. {BK}"]},
        {t:"table", head:["Feature","Red infarct","White infarct"], rows:[
          ["Occlusion","**Venous** (e.g., testicular torsion); or reperfusion of a previous arterial occlusion (e.g., after angioplasty)","**Arterial**"],
          ["Tissue (key)","**Loose, spongy** tissue where blood collects; **dual circulation** (lung, small intestine); tissue previously congested by sluggish venous outflow. Examples: lung, liver, brain, testes, ovaries, intestines","**Solid organs with end-arterial circulation** (heart, spleen, kidney): no collaterals; tissue density limits seepage of blood into the necrotic area"]
        ], caption:"Red where blood can get in; white where it cannot."},
        {t:"figrow", figs:[
          {slot:"m4.1-f26", label:"Figure No. 26", caption:"Red infarct histology.", describes:"A segment of bowel wall flooded with blood."},
          {slot:"m4.1-f27", label:"Figure No. 27", caption:"Red infarct: testicular torsion.", describes:"A dark, blood-filled testis at surgery."},
          {slot:"m4.1-f28", label:"Figure No. 28", caption:"Kidney (renal) infarct.", describes:"A pale, wedge-shaped infarct with its base at the capsule."},
          {slot:"m4.1-f29", label:"Figure No. 29", caption:"Kidney (renal) infarct, as captioned.", describes:"A cut organ with a pale infarcted area."},
          {slot:"m4.1-f30", label:"Figure No. 30", caption:"Splenic infarct.", describes:"Pale wedge-shaped infarcts in the spleen."}
        ]},
        {t:"head", text:"Morphology"},
        {t:"list", items:[
          "**Coagulative necrosis** is dominant. If occlusion occurred minutes to hours before death, histologic changes may be absent: it takes `4 to 12` hours for microscopic evidence of necrosis. {BK}",
          "Acute inflammation appears at the margins within a few hours, well defined within `1 to 2` days; a reparative response then begins at the preserved margins, and most infarcts are ultimately replaced by **scar**. {BK}",
          "**Liquefactive necrosis**: brain. **Septic infarctions**: microbes seed necrotic tissue (rare)."
        ]},
        {t:"figrow", figs:[
          {slot:"m4.1-f29-2", label:"Figure No. 29 (second)", caption:"Coagulative necrosis (infarcted renal tubules).", describes:"Ghost outlines of tubules without nuclei beside viable tubules."},
          {slot:"m4.1-f30-2", label:"Figure No. 30 (second)", caption:"Brain: liquefactive necrosis.", describes:"A cavitated brain infarct."},
          {slot:"m4.1-f30-3", label:"Figure No. 30 (third)", caption:"Normal brain versus liquefactive necrosis (histology).", describes:"Left: normal brain parenchyma. Right: necrotic brain with loss of structure."},
          {slot:"m4.1-f31", label:"Figure No. 31", caption:"Septic infarction.", describes:"Lung with infarcts containing abscess cavities."}
        ]},
        {t:"note", label:"Source note", text:"The trans reuses Figure No. 29 and No. 30 for the coagulative and liquefactive necrosis photos and has an unnumbered brain histology panel; they are labelled (second) and (third)."},
        {t:"head", text:"Factors that influence infarct development {OT}"},
        {t:"table", head:["Factor","Effect"], rows:[
          ["**Anatomy of the vascular supply**","Dual circulation (lungs, liver, hand and forearm) resists infarction; end-arterial supply (kidney, spleen) is prone"],
          ["**Rate of occlusion**","Slow occlusions rarely infarct because collaterals form; in the heart, small interarteriolar anastomoses enlarge if a coronary artery blocks gradually"],
          ["**Tissue vulnerability to hypoxia**","Neurons die after `3-4 minutes`, myocardial cells last `20-30 minutes`, cardiac fibroblasts survive many hours; brain and heart are most vulnerable"],
          ["**Hypoxemia**","Low blood oxygen content (any cause) increases the likelihood and extent of infarction"]
        ]},
        {t:"note", label:"Links to", text:"M2.2 Patterns of necrosis: coagulative everywhere solid except the brain, which liquefies."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is a lung infarct red but a kidney infarct white? 2. Why might a patient who died 1 hour after an MI show no necrosis on histology?", answer:"1. The lung is spongy with dual circulation, so blood seeps into the dead zone; the kidney is a dense end-arterial organ, so the infarct stays pale. 2. It takes 4 to 12 hours for dead tissue to show microscopic signs of necrosis."}
      ]
    },
    {
      id: "m4.1-s8",
      title: "VIII. Shock",
      blocks: [
        {t:"prose", text:"**Shock** is a state of circulatory failure that impairs tissue perfusion and leads to **cellular hypoxia**."},
        {t:"figure", slot:"m4.1-f32", label:"Figure No. 32", caption:"General categories of shock.", describes:"A table of cardiogenic, hypovolemic and shock associated with systemic inflammation, with examples and principal mechanisms."},
        {t:"table", title:"Types of shock", head:["Type","Main problem","Detail"], rows:[
          ["**Cardiogenic**","**Pump failure**","Low cardiac output from myocardial damage (infarction), ventricular arrhythmias, extrinsic compression (cardiac tamponade) or outflow obstruction (e.g., pulmonary embolism) {BK}"],
          ["**Hypovolemic**","**Low blood volume**","Massive hemorrhage or fluid loss from severe burns {BK}"],
          ["**Sepsis and septic shock**","**Infection**","Sepsis: life-threatening organ dysfunction from a dysregulated host response to infection. Septic shock: a subset with profound circulatory, cellular and metabolic abnormalities and higher mortality {BK}"],
          ["**SIRS**","Systemic inflammation","Sepsis-like, triggered by non-microbial insults: burns, trauma, pancreatitis"],
          ["**Neurogenic**","Spinal cord injury","Not detailed"],
          ["**Anaphylactic**","IgE-mediated hypersensitivity","Allergies (e.g., peanuts) or medication"],
          ["**Toxic shock syndrome**","**Superantigens**","Polyclonal T-cell activation and massive cytokine release: diffuse rash, vasodilation, hypotension, shock, death"]
        ]},
        {t:"head", text:"Pathogenesis of septic shock"},
        {t:"list", items:[
          "Triggers: **gram positive > gram negative > fungi** > emerging viruses. Microbial components: endotoxin, staphylococcal enterotoxin B, streptococcal M protein; recognized by macrophages, neutrophils, dendritic cells, endothelial cells and complement.",
          "Sepsis = **dysregulated host response**: normal infection control fails and inflammation becomes systemic, injuring remote tissues; intensity depends on host and pathogen factors."
        ]},
        {t:"table", title:"Major factors in the pathogenesis of septic shock", head:["Factor","Mechanisms"], rows:[
          ["**Inflammatory and counter-inflammatory responses**","Hyperinflammation: PAMPs and DAMPs recognized by TLRs, GPCRs, C-type lectin receptors; NF-κB upregulates TNF, IL-1, IL-2, IL-18, IFN-γ; release of HMGB1, CRP, procalcitonin, ROS, prostaglandin, PAF; endothelial activation; complement (C3a, C5a, C3b); coagulation activation. Counter-regulation: Th1 to Th2 shift, soluble TNF receptor, IL-1 receptor antagonist, IL-10, lymphocyte apoptosis and anergy; oscillation between hyperinflammatory and immunosuppressed states"],
          ["**Endothelial activation and injury**","Widespread leakage and protein-rich edema; impaired nutrient delivery; cytokines loosen tight junctions; **IV fluids can worsen edema**; NO, C3a, C5a and PAF cause vasodilation and systemic hypotension; heterogeneous capillary flow, loss of autoregulation, O2 supply-demand mismatch"],
          ["**Procoagulant state and DIC**","DIC in up to `50%` of septic patients: more tissue factor; less TFPI, thrombomodulin and protein C; more PAI-1 (less fibrinolysis); NETs activate coagulation; stasis and microthrombi cause ischemia; full DIC consumes factors and platelets, giving thrombosis plus bleeding"],
          ["**Metabolic abnormalities**","Hyperglycemia and insulin resistance (TNF, IL-1, glucagon, GH, glucocorticoids, catecholamines) raise glucose, triglycerides and lactate, reduce neutrophil killing and increase adhesion molecules; early glucocorticoid surge, later adrenal insufficiency or necrosis (DIC: **Waterhouse-Friderichsen syndrome**); **lactic acidosis** from impaired oxidative phosphorylation"],
          ["**Organ dysfunction**","Hypotension, edema, microthrombi reduce O2; mitochondrial damage impairs O2 use; cytokines depress myocardial contractility; endothelial leak causes **ARDS**; multiorgan failure (kidney, liver, lungs, heart) is the major cause of death"]
        ]},
        {t:"note", label:"AI suggests", text:"Three garbled terms in the trans's sepsis lines: “ILK-1” is **IL-1**, the complement list “C2a, C5a, C3b” likely means **C3a**, C5a, C3b (as written later under endothelial mediators), and “decrease GLU-1” likely refers to the insulin-responsive glucose transporter **GLUT4**."},
        {t:"list", items:[
          "**Outcome** depends on virulence (high virulence, high likelihood of shock and multiorgan failure), host immune status, comorbidities, and the pattern and level of mediators. Targeted therapies are often ineffective or harmful.",
          "Standard of care: **antibiotics**, IV fluids, vasopressors, oxygen support. Septic shock remains highly lethal despite best care."
        ]},
        {t:"head", text:"Stages of shock"},
        {t:"table", title:"Table No. 2 · Stages of Shock", head:["Stage","Features"], rows:[
          ["**Nonprogressive (compensated)**","Reflex compensation (increased SNS, RAAS, ADH) maintains perfusion to brain and heart; tachycardia, cool skin (except septic = warm)"],
          ["**Progressive**","Tissue hypoperfusion → anaerobic glycolysis → **lactic acidosis**; decreased vascular tone → pooling of blood; endothelial injury → DIC risk; organ dysfunction begins"],
          ["**Irreversible**","Widespread cell injury, lysosomal leakage; myocardial depression (increased NO); ischemic bowel → bacteremia; renal failure → death"]
        ]},
        {t:"head", text:"Clinical features and prognosis"},
        {t:"table", head:["Feature","Hypovolemic and cardiogenic","Septic"], rows:[
          ["Skin (key)","**Cool, clammy, cyanotic**","**Warm and flushed** (peripheral vasodilation)"],
          ["Other signs","Hypotension, weak rapid pulse, tachypnea","Not detailed"],
          ["Prognosis","Hypovolemic shock in young healthy patients: `90%` survival with management (blood transfusion)","Septic or cardiogenic: poorer outcomes even with advanced care"]
        ]},
        {t:"list", items:["Life-threatening factors: the primary event (MI, severe hemorrhage, infection); rapid involvement of heart, lungs and brain; if prolonged, worsening renal failure with progressive oliguria, metabolic acidosis and electrolyte imbalance. Prognosis depends on type, duration and cause."]},
        {t:"note", label:"Links to", text:"M3.1 Mediators: TNF, IL-1, NO, C3a and C5a reappear here as systemic drivers of septic shock."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is the septic patient warm while the hemorrhaging patient is cold? 2. Why does shock produce lactic acidosis? 3. Why can giving more IV fluid worsen a septic patient?", answer:"1. NO, C3a, C5a and PAF cause peripheral vasodilation in sepsis, while hypovolemic shock triggers sympathetic vasoconstriction that shunts blood away from the skin. 2. Hypoperfused cells switch to anaerobic glycolysis because oxidative phosphorylation fails. 3. Cytokines have loosened endothelial tight junctions, so fluid leaks out and worsens edema."}
      ]
    },
    {
      id: "m4.1-s9",
      title: "IX. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Hemostasis: vasoconstriction (endothelin) → platelet plug → coagulation → fibrin clot.",
          "GpIb-vWF (Bernard-Soulier, vWD), GpIIb/IIIa-fibrinogen (Glanzmann); alpha granules (P-selectin, fibrinogen, V, XI, vWF, PF4, PDGF, TGF-β) versus dense (ADP, ATP, Ca, serotonin, histamine).",
          "Vitamin K factors II, VII, IX, X (1972); PT = extrinsic (warfarin), PTT = intrinsic (heparin, hemophilia).",
          "Endothelium: PGI2, NO, thrombomodulin-protein C/S, antithrombin III, TFPI, t-PA.",
          "Virchow: endothelial injury, stasis/turbulence, hypercoagulability; factor V Leiden = APC resistance; HIT = anti-PF4-heparin; APS prolongs PTT.",
          "Lines of Zahn = antemortem; venous thrombi grow with flow, arterial retrograde.",
          "PE from leg DVT; saddle embolus; paradoxical via PFO; systemic emboli 80% from mural thrombi, 75% to legs.",
          "Fat embolism 1-3 days after long bone fracture with petechiae; air >100 mL {MK}; amniotic fluid embolism with DIC and fetal squames.",
          "Red infarct = venous, spongy, dual supply; white = arterial, solid end-arterial organ; necrosis visible after 4-12 h.",
          "Shock: cardiogenic (pump), hypovolemic (volume), septic (infection, warm skin); stages nonprogressive → progressive → irreversible."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Hemostasis",
    "**Hemostasis** → platelets, clotting factors, endothelium",
    "Vasoconstriction → endothelin, transient",
    "Primary → platelet plug, Secondary → fibrin clot",
    "Tissue factor (III) + VII → extrinsic pathway {BK}",
    "## II. Platelets",
    "Megakaryocyte-derived, anucleated",
    "GpIb → vWF, deficient in Bernard-Soulier",
    "GpIIb/IIIa → fibrinogen, deficient in Glanzmann thrombasthenia",
    "von Willebrand disease → low vWF, normal count, poor function",
    "Alpha granules → P-selectin, fibrinogen, V, XI, vWF, PF4, PDGF, TGF-β",
    "Dense granules → ADP, ATP, calcium, serotonin, histamine",
    "Activation → thrombin (PAR-1), ADP (P2Y1, P2Y12), TxA2",
    "## III. Coagulation Cascade",
    "Vitamin K → II, VII, IX, X (1972), blocked by warfarin",
    "PT → extrinsic plus common, warfarin, liver",
    "PTT → intrinsic plus common, heparin, hemophilia A, B, C",
    "In vivo → TF-VIIa activates IX, IXa-VIIIa activates X",
    "Factor XI deficiency mild → thrombin feedback",
    "Thrombin → fibrin, XIII cross-link, PAR-1, inflammation",
    "Limits → dilution, surface requirement, endothelium, fibrinolysis",
    "Plasmin → D-dimers, t-PA activates plasminogen",
    "## IV. Endothelium and Hemorrhagic Disorders",
    "Platelet inhibition → PGI2, NO, ADPase",
    "Thrombomodulin + EPCR → protein C with S inactivates Va, VIIIa",
    "Heparin-like molecules → antithrombin III",
    "TFPI → inhibits TF-VIIa",
    "Petechiae → `1-2 mm`, primary hemostasis",
    "Purpura → `3-5 mm`",
    "Hemarthrosis → secondary hemostasis",
    "Ecchymoses → `1-2 cm`, hemoglobin to bilirubin to hemosiderin",
    "## V. Thrombosis",
    "Virchow → endothelial injury, abnormal flow, hypercoagulability",
    "Stasis → major contributor to venous thrombi",
    "Factor V Leiden → APC resistance, `12x` homozygous, rare in PH",
    "Prothrombin 20210A → high prothrombin",
    "Homocysteinemia → MTHFR, endothelial damage",
    "Test inherited causes if under 50 years",
    "HIT → anti-heparin-PF4 IgG",
    "VITT → anti-PF4 after adenoviral vaccine",
    "APS → anti-β2-glycoprotein, miscarriage, prolonged PTT, false-positive syphilis",
    "Lines of Zahn → antemortem",
    "Postmortem clot → chicken fat",
    "Fate → propagation, embolization, dissolution, organization",
    "Trousseau syndrome → tumor-associated venous thrombosis",
    "DIC → consumptive coagulopathy, clot plus bleed",
    "## VI. Embolism",
    "PE → leg DVT, saddle embolus",
    "Paradoxical embolism → patent foramen ovale",
    "PE obstructing `60%` → cor pulmonale, sudden death",
    "Systemic emboli → `80%` mural thrombi, `75%` legs, `10%` brain",
    "Fat embolism → long bone fracture, `1 to 3` days, petechiae",
    "Air embolism → over `100 mL` {MK}, decompression sickness, caisson disease",
    "Amniotic fluid embolism → DIC, fetal squames, lanugo, vernix",
    "## VII. Infarction",
    "Red → venous occlusion, spongy, dual circulation, reperfusion",
    "White → arterial, end-arterial solid organ",
    "Necrosis visible after `4 to 12` hours {BK}",
    "Neurons `3-4 minutes`, myocytes `20-30 minutes`",
    "## VIII. Shock",
    "Cardiogenic → pump failure, Hypovolemic → volume loss",
    "Septic → dysregulated host response to infection",
    "Toxic shock → superantigens, polyclonal T cells",
    "Septic triggers → gram positive > gram negative > fungi",
    "DIC in up to `50%` of sepsis",
    "Waterhouse-Friderichsen → adrenal necrosis",
    "Stages → nonprogressive, progressive (lactic acidosis), irreversible",
    "Skin → cool and clammy in hypovolemic, warm in septic",
    "Hypovolemic young patients → `90%` survival",
    "## Commonly confused",
    "PT vs PTT → extrinsic/warfarin vs intrinsic/heparin",
    "Bernard-Soulier vs Glanzmann → GpIb vs GpIIb/IIIa",
    "Petechiae vs ecchymoses → millimeters vs centimeters",
    "Arterial vs venous thrombus → retrograde vs with flow",
    "Antemortem vs postmortem clot → lines of Zahn vs chicken fat",
    "Pulmonary vs systemic embolism → DVT to lung vs heart to legs",
    "Red vs white infarct → venous, spongy vs arterial, solid",
    "Hypovolemic vs septic shock → cold vs warm skin"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Vasoconstriction after vascular injury is mainly mediated by:", lvl:1, opts:["Endothelin from endothelium","Thromboxane from platelets","Histamine from mast cells","Nitric oxide from endothelium"], a:0, r:"Vasoconstriction is primarily mediated by **endothelin** from endothelial cells. (Sec. I)"},
      {q:"The end product of primary hemostasis is the:", lvl:1, opts:["Fibrin clot","Plasmin cleavage","Thrombin burst","Platelet plug"], a:3, r:"Primary hemostasis ends in the **platelet plug**. (Sec. I)"},
      {q:"Which platelet glycoprotein binds von Willebrand factor?", lvl:1, opts:["GpIIb/IIIa","GpVI","GpIb","GpIa/IIa"], a:2, r:"**GpIb** binds vWF; GpIIb/IIIa binds fibrinogen. (Sec. II)"},
      {q:"Deficiency of GpIIb/IIIa causes:", lvl:1, opts:["Bernard-Soulier disease","Type 1 von Willebrand disease","Hemophilia A","Glanzmann thrombasthenia"], a:3, r:"**Glanzmann thrombasthenia** is GpIIb/IIIa deficiency. (Sec. II)"},
      {q:"Which is found in dense granules?", lvl:1, opts:["ADP and serotonin","P-selectin and vWF","PDGF and TGF-β","Fibrinogen and factor V"], a:0, r:"Dense granules: **ADP, ATP, calcium, serotonin, histamine**. (Sec. II)"},
      {q:"ADP activates platelets through which receptors?", lvl:1, opts:["PAR-1 and PAR-4","TLR2 and TLR4","GpIb and GpVI","P2Y1 and P2Y12"], a:3, r:"ADP acts via **P2Y1, P2Y12**; thrombin via PAR-1. (Sec. II)"},
      {q:"Which factors are vitamin K dependent?", lvl:1, opts:["V, VIII, XI, XII","I, III, IV, XIII","II, VII, IX, X","VIII, IX, XI, XII"], a:2, r:"Mnemonic `1972`: II, VII, IX, X. (Sec. III)"},
      {q:"The PT monitors which therapy?", lvl:1, opts:["Heparin","Aspirin","Clopidogrel","Warfarin"], a:3, r:"**PT** (extrinsic + common) monitors warfarin. (Sec. III)"},
      {q:"Why does the PTT detect hemophilia A and B?", lvl:2, opts:["It measures factors VIII and IX","It measures factor VII and tissue factor","It measures platelet count","It measures fibrinolysis and plasmin"], a:0, r:"PTT tests the intrinsic pathway, including factors **VIII, IX** and XI. (Sec. III)"},
      {q:"In vivo, the main activator of factor X is the complex of:", lvl:2, opts:["IXa and VIIIa","XIIa and kininogen","Xa and Va","Thrombin and XIII"], a:0, r:"The **IXa-VIIIa** complex is the main activator of factor X in vivo. (Sec. III)"},
      {q:"Why is factor XI deficiency usually mild?", lvl:2, opts:["XI is supplied by platelet granules","XI is not needed at all","Thrombin activates XI by feedback","Factor XII directly replaces XI"], a:2, r:"A feedback loop where **thrombin activates factor XI** amplifies the cascade. (Sec. III)"},
      {q:"Which factor cross-links fibrin?", lvl:1, opts:["Factor V (labile factor)","Factor X (Stuart-Prower)","Factor XII (Hageman)","Factor XIII"], a:3, r:"Thrombin activates **factor XIII**, which cross-links fibrin. (Sec. III)"},
      {q:"D-dimers are products of:", lvl:1, opts:["Plasmin degrading fibrin","Thrombin cleaving fibrinogen","Platelet degranulation","Protein C cleaving Va"], a:0, r:"**Plasmin** degrades fibrin into split products (D-dimers). (Sec. III)"},
      {q:"Thrombomodulin enables thrombin to activate:", lvl:1, opts:["Factor XIII","Antithrombin III","Protein C","Plasminogen directly"], a:2, r:"Thrombomodulin + EPCR let thrombin activate **protein C**. (Sec. IV)"},
      {q:"Heparin-like molecules act by activating:", lvl:1, opts:["Protein S cofactor","Tissue factor pathway inhibitor","Antithrombin III","Tissue plasminogen activator"], a:2, r:"They activate **antithrombin III**, inhibiting thrombin, IXa, Xa, XIa, XIIa. (Sec. IV)"},
      {q:"Which endothelial products suppress platelet activation?", lvl:1, opts:["vWF and tissue factor","PAI-1 and collagen","Endothelin and thromboxane","PGI2, NO and ADPase"], a:3, r:"Endothelium secretes **PGI2 (prostacyclin), NO** and adenosine diphosphatase. (Sec. IV)"},
      {q:"Petechiae point to a defect of:", lvl:2, opts:["Primary hemostasis","Secondary hemostasis","Fibrinolysis","Venous return"], a:0, r:"Petechiae come from thrombocytopenia or platelet dysfunction: **primary** hemostasis. (Sec. IV)"},
      {q:"Hemarthrosis is typical of defects in:", lvl:1, opts:["Platelet number","Vitamin C","Vascular wall support","Secondary hemostasis"], a:3, r:"Bleeding into joints reflects **secondary** hemostasis (coagulation factor) defects. (Sec. IV)"},
      {q:"The three elements of Virchow's triad are:", lvl:1, opts:["Fever, rash, anemia and joint pain","Pain, pallor, pulselessness and paresthesia","Endothelial injury, abnormal flow, hypercoagulability","Hypoxia, acidosis, sepsis and hypothermia"], a:2, r:"**Endothelial injury**, **stasis or turbulent flow**, and **hypercoagulability**. (Sec. V)"},
      {q:"The major contributor to venous thrombi is:", lvl:1, opts:["Turbulence","Endothelial injury","Atherosclerosis","Stasis"], a:3, r:"**Stasis** is the major contributor to venous thrombi. (Sec. V)"},
      {q:"Factor V Leiden makes factor V resistant to:", lvl:1, opts:["Activated protein C","Antithrombin III and heparin","Plasmin","Thrombomodulin"], a:0, r:"Factor V Leiden = **activated protein C resistance**. (Sec. V)"},
      {q:"Heterozygous factor V Leiden raises thrombosis risk by about:", lvl:1, opts:["`4-8x`","`12x`","Less than `2x`","More than `20x`"], a:0, r:"Heterozygous `4-8x`; homozygous `12x`. (Sec. V)"},
      {q:"HIT antibodies recognize complexes of heparin and:", lvl:1, opts:["Fibrinogen bound to GpIIb/IIIa","Antithrombin","Platelet factor 4","Activated protein C"], a:2, r:"Antibodies recognize **heparin-PF4** complexes. (Sec. V)"},
      {q:"In vitro, antiphospholipid antibodies cause:", lvl:2, opts:["Shortened PT","Normal PTT","Low fibrinogen","Prolonged PTT"], a:3, r:"They interfere with phospholipids: **Prolongs the PTT in vitro**. (Sec. V)"},
      {q:"Lines of Zahn indicate a thrombus formed:", lvl:1, opts:["In flowing blood before death","After death, as blood settles","Inside a circulating fat embolus","Only within valve vegetations"], a:0, r:"**Lines of Zahn** form in flowing blood: antemortem. (Sec. V)"},
      {q:"Venous thrombi extend:", lvl:1, opts:["Retrograde toward the heart","Only in arteries","In the direction of flow","Only within valves"], a:2, r:"Venous thrombi extend **in the direction of flow**; arterial ones grow retrograde. (Sec. V)"},
      {q:"DIC is best described as:", lvl:2, opts:["A single inherited genetic disease","Localized arterial thrombosis","A consumptive coagulopathy complication","Isolated qualitative platelet dysfunction"], a:2, r:"DIC is a **complication** with widespread microthrombi and consumption of factors and platelets. (Sec. V)"},
      {q:"A saddle embolus lodges at the:", lvl:1, opts:["Carotid bifurcation","Aortic arch and its major branches","Common femoral artery","Pulmonary artery bifurcation"], a:3, r:"A **saddle embolus** straddles the pulmonary artery bifurcation. (Sec. VI)"},
      {q:"Paradoxical embolism requires:", lvl:1, opts:["A patent foramen ovale","A mural thrombus","Atrial fibrillation only","A fat globule"], a:0, r:"A DVT clot bypasses the lungs through a **patent foramen ovale**. (Sec. VI)"},
      {q:"Most systemic emboli arise from:", lvl:1, opts:["Deep veins of the legs","Valvular vegetations","Aortic aneurysms","Intracardiac mural thrombi"], a:3, r:"`80%` arise from **intracardiac mural thrombi**. (Sec. VI)"},
      {q:"Fat embolism syndrome typically appears:", lvl:1, opts:["Within the first few minutes of injury","After 2 weeks","1 to 3 days after injury","Only after surgery"], a:2, r:"Typically `1 to 3` days after injury. (Sec. VI)"},
      {q:"About how much air is generally needed for a clinical pulmonary effect?", lvl:1, opts:["Any amount, even `5 mL`","About `20 mL` or less","Exactly `50 mL`","More than `100 mL`"], a:3, r:"More than `100 mL`. {MK} (Sec. VI)"},
      {q:"White infarcts occur in:", lvl:1, opts:["Solid end-arterial organs","Spongy organs with dual blood supply","Venous occlusions","Reperfused tissue"], a:0, r:"**White** infarcts: arterial occlusion in solid end-arterial organs (heart, spleen, kidney). (Sec. VII)"},
      {q:"How long does it take for necrosis to be visible microscopically?", lvl:1, opts:["`4 to 12` hours","`1 to 2` minutes","`1 to 2` weeks","`30` days"], a:0, r:"It takes `4 to 12` hours. {BK} (Sec. VII)"},
      {q:"The main problem in cardiogenic shock is:", lvl:1, opts:["Low blood volume","Infection","Pump failure","IgE reaction"], a:2, r:"Cardiogenic shock: **pump failure**. (Sec. VIII)"},
      {q:"Septic shock patients may have skin that is:", lvl:1, opts:["Cold and clammy","Cyanotic and mottled","Pale and dry","Warm and flushed"], a:3, r:"Peripheral vasodilation makes septic skin **warm and flushed**. (Sec. VIII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A boy has easy mucosal bleeding; platelet count is normal but bleeding time is prolonged; his platelets lack GpIb. Diagnosis?", lvl:3, opts:["Glanzmann thrombasthenia","Hemophilia B","Bernard-Soulier disease","ITP"], a:2, r:"GpIb deficiency with normal count but poor function: **Bernard-Soulier**. (Sec. II)"},
      {q:"A boy has recurrent hemarthrosis; PT is normal, PTT prolonged. Most likely deficient factor group?", lvl:3, opts:["Factor VIII or IX","Factor VII of the extrinsic pathway","Fibrinogen","Platelet GpIb"], a:0, r:"Hemarthrosis with isolated prolonged **PTT**: hemophilia (VIII or IX). (Sec. III)"},
      {q:"A patient on warfarin has a markedly prolonged PT. Which mechanism?", lvl:3, opts:["Inhibition of platelet aggregation","Activation of antithrombin III","Impaired γ-carboxylation of II, VII, IX, X","Activation of plasmin and fibrinolysis"], a:2, r:"Warfarin blocks **vitamin K-dependent γ-carboxylation**. (Sec. III)"},
      {q:"A scurvy patient has perifollicular pinpoint skin bleeds. Which lesion and mechanism?", lvl:3, opts:["Hemarthrosis, factor loss","Ecchymosis, macrophage breakdown","Purpura, small vessel vasculitis","Petechiae, weak vessel wall support"], a:3, r:"**Petechiae** from loss of vascular wall support (vitamin C deficiency). (Sec. IV)"},
      {q:"A 30-year-old woman of European descent has a DVT on oral contraceptives; her mother had a PE. Best inherited cause to test?", lvl:3, opts:["Factor V Leiden","Hemophilia A","von Willebrand disease","Bernard-Soulier"], a:0, r:"Thrombosis under 50 with family history: test **factor V Leiden** (APC resistance). (Sec. V)"},
      {q:"Day 7 of unfractionated heparin: platelets drop by half and a new DVT forms. Diagnosis?", lvl:3, opts:["Disseminated intravascular coagulation","Inherited factor V Leiden","Immune thrombocytopenic purpura","Heparin-induced thrombocytopenia"], a:3, r:"Anti-heparin-PF4 antibodies activate platelets: **HIT**. (Sec. V)"},
      {q:"A woman with three miscarriages has a prolonged PTT and a false-positive syphilis test. Diagnosis?", lvl:3, opts:["Hemophilia C (factor XI deficiency)","Heterozygous factor V Leiden","Antiphospholipid antibody syndrome","Disseminated intravascular coagulation"], a:2, r:"Miscarriages, prolonged PTT and false-positive syphilis serology: **APS**. (Sec. V)"},
      {q:"At autopsy a clot in a vein has a yellow “chicken fat” top and red bottom, without lines of Zahn. What is it?", lvl:3, opts:["Antemortem thrombus","Mural thrombus","Vegetation","Postmortem clot"], a:3, r:"Gelatinous, chicken fat over red: **postmortem clot**. (Sec. V)"},
      {q:"A bedridden post-op patient collapses suddenly with acute right heart strain. A large clot is found at the pulmonary bifurcation. What happened?", lvl:3, opts:["Saddle pulmonary embolus from DVT","Fat embolism","Air embolism","Paradoxical embolism to brain"], a:0, r:"Leg DVT embolized and straddles the bifurcation (**saddle embolus**). (Sec. VI)"},
      {q:"A patient with a DVT and a patent foramen ovale has a sudden stroke. Mechanism?", lvl:4, opts:["Paradoxical embolism","Fat embolism","Left ventricular mural thrombus only","Air embolism"], a:0, r:"A venous clot crosses the **patent foramen ovale** into the systemic circulation. (Sec. VI)"},
      {q:"A patient with atrial fibrillation has sudden cold, pulseless leg. Source of embolus?", lvl:3, opts:["Leg deep vein thrombus","Pulmonary artery thrombus","Left atrial mural thrombus","Amniotic fluid debris"], a:2, r:"Systemic emboli mostly from **intracardiac mural thrombi** (left atrial dilation and fibrillation), most lodging in the legs. (Sec. VI)"},
      {q:"Two days after a femur fracture, a man becomes dyspneic and confused with a petechial rash. Diagnosis?", lvl:3, opts:["Pulmonary thromboembolism","Air embolism","DIC from sepsis","Fat embolism syndrome"], a:3, r:"Long bone fracture, `1 to 3` days, respiratory, neurologic signs and petechiae: **fat embolism syndrome**. (Sec. VI)"},
      {q:"A diver ascends rapidly and develops joint pain and confusion. Mechanism?", lvl:3, opts:["Nitrogen bubbles leaving solution","Oxygen toxicity in the brain","Fat globules from marrow","Thrombus from the leg veins"], a:0, r:"**Decompression sickness**: dissolved nitrogen comes out of solution on rapid ascent. {BK} (Sec. VI)"},
      {q:"During labor, a woman develops sudden dyspnea, cyanosis, shock, seizures and DIC; autopsy shows fetal squames in lung vessels. Diagnosis?", lvl:3, opts:["Pulmonary thromboembolism","Septic shock","Amniotic fluid embolism","Eclampsia"], a:2, r:"Fetal squames, lanugo and DIC: **amniotic fluid embolism**. (Sec. VI)"},
      {q:"A twisted testis is dark, swollen and blood-filled. Infarct type and mechanism?", lvl:3, opts:["White, arterial","Septic, bacterial","Red, venous occlusion","White, end-arterial occlusion"], a:2, r:"**Testicular torsion** gives a red infarct from venous occlusion. (Sec. VII)"},
      {q:"An embolus blocks a renal artery branch; a pale wedge-shaped infarct forms. Why pale?", lvl:3, opts:["Dual circulation","Venous congestion of the kidney","Reperfusion of the tissue","Dense end-arterial tissue"], a:3, r:"Solid end-arterial organ: **white** infarct; density limits seepage of blood. (Sec. VII)"},
      {q:"A trauma patient lost 2 L of blood; he is cold, clammy, tachycardic and hypotensive. Shock type and prognosis if young and treated?", lvl:3, opts:["Hypovolemic, about 90% survival","Septic, poor survival","Cardiogenic, poor survival despite care","Neurogenic, unknown"], a:0, r:"**Hypovolemic** shock; young healthy patients have `90%` survival with transfusion. (Sec. VIII)"},
      {q:"A septic patient's lactate rises, BP falls despite fluids, and platelets drop with oozing. Which stage and complication?", lvl:4, opts:["Nonprogressive, compensated","Compensated, no risk","Irreversible, recovery likely","Progressive, with DIC"], a:3, r:"Lactic acidosis, falling tone and endothelial injury with DIC: **progressive** shock. (Sec. VIII)"},
      {q:"A young woman using tampons develops fever, diffuse rash and hypotension. Mechanism?", lvl:3, opts:["IgE-mediated mast cell degranulation","Myocardial pump failure","Superantigen polyclonal T-cell activation","Spinal cord injury and loss of tone"], a:2, r:"**Toxic shock syndrome**: superantigens cause polyclonal T-cell activation and massive cytokines. (Sec. VIII)"},
      {q:"A child with meningococcemia dies with bilateral adrenal hemorrhage and DIC. Name the syndrome.", lvl:3, opts:["Trousseau migratory syndrome","Caisson disease","Bernard-Soulier syndrome","Waterhouse-Friderichsen syndrome"], a:3, r:"Adrenal necrosis from DIC in sepsis: **Waterhouse-Friderichsen syndrome**. (Sec. VIII)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A patient has mucosal bleeding, normal platelet count, prolonged bleeding time and normal PT. Ristocetin study shows low vWF. No GpIb defect. Which disorder is most directly responsible?", lvl:3, opts:["von Willebrand disease","Glanzmann thrombasthenia","Hemophilia A","Factor VII deficiency"], a:0, r:"Pattern: cause-directed. Low **vWF** with normal count: platelets cannot adhere via GpIb. (Sec. II)"},
      {q:"A drug blocks P2Y12. Which platelet step is most directly reduced?", lvl:3, opts:["ADP-driven activation and recruitment","Adhesion to exposed collagen","Secretion of vWF by endothelium","Cross-linking of fibrin strands"], a:0, r:"Pattern: interaction to consequence. ADP acts through **P2Y1, P2Y12** to activate and recruit platelets. Links to PHARM20 clopidogrel. (Sec. II)"},
      {q:"Two patients bleed: one lacks GpIb, the other GpIIb/IIIa. Which single feature discriminates them?", lvl:3, opts:["The platelet count on CBC","The bleeding time result","Which ligand fails: vWF vs fibrinogen","The prothrombin time result"], a:2, r:"Pattern: same class, one discriminator. GpIb binds **vWF** (adhesion); GpIIb/IIIa binds **fibrinogen** (aggregation). (Sec. II)"},
      {q:"A patient asks why his doctor checks his PT, not his platelet count, while on warfarin. Best answer?", lvl:3, opts:["Warfarin destroys platelets","The PTT is not widely available","PT shows vitamin K-dependent factors","PT is the heparin monitoring test"], a:2, r:"Pattern: counseling question. Warfarin blocks vitamin K-dependent factors; **PT** monitors warfarin. Links to PHARM20. (Sec. III)"},
      {q:"A patient on heparin has a very prolonged PTT and normal PT. Which test should be used to adjust the dose?", lvl:3, opts:["PT","D-dimer","Bleeding time","PTT"], a:3, r:"Pattern: safety and dose adjustment. **PTT** monitors heparin therapy. (Sec. III)"},
      {q:"A patient with liver cirrhosis bleeds; PT is prolonged. Which mechanism best explains it?", lvl:4, opts:["The liver makes too few clotting proteins","Platelets are destroyed peripherally","Antithrombin III is in excess","Fibrin cross-links too fast"], a:0, r:"Pattern: integration. The **liver** produces plasma clotting proteins; PT also reflects liver function. Links to MED20. (Sec. III)"},
      {q:"A patient's factor XI is 20% of normal, yet bleeding is mild. Why?", lvl:3, opts:["XI is not actually part of the cascade","Platelets make XI","Thrombin feeds back to activate XI","XII replaces XI"], a:2, r:"Pattern: barrier to response. A feedback loop where **thrombin activates factor XI**, amplifying coagulation. (Sec. III)"},
      {q:"A stroke patient receives t-PA. Which step is most directly enhanced?", lvl:3, opts:["Platelet adhesion","Factor XIII cross-linking activity","Thrombin generation","Plasminogen to plasmin"], a:3, r:"Pattern: cause-directed. **t-PA** activates plasminogen to plasmin, degrading fibrin. Links to PHARM20 thrombolytics. (Sec. III)"},
      {q:"An elderly patient with suspected PE has a normal D-dimer. What does a raised D-dimer reflect if present?", lvl:3, opts:["Platelet activation","Fibrin breakdown by plasmin","Vitamin K deficiency state","Factor V Leiden mutation"], a:1, r:"Pattern: test interpretation. D-dimers are **fibrin split products** from plasmin; they mark clot formation and lysis. (Sec. III)"},
      {q:"A patient lacks antithrombin III. Which anticoagulant would work poorly?", lvl:4, opts:["Warfarin","Heparin","Aspirin","t-PA"], a:1, r:"Pattern: barrier to response. Heparin-like molecules act by activating **antithrombin III**; heparin needs it. Links to PHARM20. (Sec. IV)"},
      {q:"A patient with protein C deficiency clots easily. Which factors escape inactivation?", lvl:3, opts:["II and VII","Va and VIIIa","IX and X of the tenase","XII and XI"], a:1, r:"Pattern: cause-directed. **Protein C** (with S) inactivates factors Va and VIIIa. (Sec. IV)"},
      {q:"A patient lost 15% of blood volume from a skin wound and is stable; another bled 30 mL into the brainstem and died. Which principle explains it?", lvl:3, opts:["Only the rate of bleeding matters","Location matters as much as volume","Only platelet function matters","Only the volume lost matters"], a:1, r:"Pattern: symptom to serious outcome. Significance depends on volume, rate and **location**; small brain bleeds can kill. (Sec. IV)"},
      {q:"A child has 1-2 mm red spots on the legs and mucosa; platelets are very low; PT and PTT are normal. Which hemostatic defect?", lvl:3, opts:["Secondary hemostasis","Primary hemostasis","Fibrinolysis excess","Vascular calcification"], a:1, r:"Pattern: same class, one discriminator. **Petechiae** with thrombocytopenia and normal clotting times: primary hemostasis. (Sec. IV)"},
      {q:"A patient with recurrent DVT has elevated homocysteine. Which enzyme deficiency is most likely?", lvl:3, opts:["MTHFR","Factor VIII","Glucose-6-phosphate dehydrogenase","Plasminogen"], a:0, r:"Pattern: cause-directed. Inherited **MTHFR** or cystathionine β-synthetase deficiency causes homocysteinemia. (Sec. V)"},
      {q:"A 35-year-old has a DVT after a long flight. He has no other illness. Should inherited thrombophilia be considered?", lvl:3, opts:["No, the flight explains it","Yes, he is under 50","Only if he is over 60","Only with a stroke"], a:1, r:"Pattern: safety. Inherited causes must be considered in patients **younger than 50**, even with acquired risk factors. (Sec. V)"},
      {q:"A Filipino patient asks whether factor V Leiden is likely her cause of DVT. Best answer?", lvl:3, opts:["Very likely, common in Asians","Possible but rare in the Philippines","Impossible because she is female","Only in children"], a:1, r:"Pattern: counseling question. Factor V Leiden is of European descent and **rarely seen in the Philippines**. (Sec. V)"},
      {q:"A patient on unfractionated heparin develops HIT. What is the next best step regarding heparin?", lvl:4, opts:["Increase the heparin dose to overcome it","Stop heparin and use a non-heparin anticoagulant","Give platelet transfusions and continue heparin","Switch to aspirin alone as prophylaxis"], a:1, r:"Pattern: safety and dose adjustment. HIT is driven by anti-heparin-PF4 antibodies; the culprit must be stopped. Links to PHARM20. (Sec. V)"},
      {q:"A week after an adenoviral-vector COVID-19 vaccine, a woman has a cerebral venous sinus thrombosis with low platelets. Which antibody target?", lvl:3, opts:["Phospholipid-binding proteins","Platelet factor 4","Factor VIII","GpIIb/IIIa"], a:1, r:"Pattern: less common indication. Vaccine-induced thrombotic thrombocytopenia: antibodies to **PF4** made immunogenic by adenoviral proteins. (Sec. V)"},
      {q:"An APS patient's PTT is prolonged in the lab, yet she clots. Explain the paradox.", lvl:4, opts:["She actually has a bleeding tendency","The antibodies interfere with phospholipids in vitro","Her intrinsic factors are absent","The laboratory made a sampling error"], a:1, r:"Pattern: test interpretation. aPL antibodies interfere with phospholipids: **Prolongs the PTT in vitro**, while being prothrombotic in vivo. (Sec. V)"},
      {q:"A cancer patient develops migratory venous thromboses. Which named association?", lvl:3, opts:["Waterhouse-Friderichsen","Trousseau syndrome","Caisson disease","Bernard-Soulier"], a:1, r:"Pattern: less common indication. Tumor-associated venous thrombosis: **Trousseau syndrome**. (Sec. V)"},
      {q:"At autopsy, a pathologist must decide if a pulmonary clot formed before death. Which feature decides?", lvl:3, opts:["Chicken fat layer","Lines of Zahn","Red color","Gelatinous texture"], a:1, r:"Pattern: same class, one discriminator. **Lines of Zahn** form in flowing blood (antemortem). (Sec. V)"},
      {q:"A septic patient bleeds from IV sites while microthrombi form in kidneys; platelets and fibrinogen are low. What links clotting and bleeding?", lvl:3, opts:["Excess vitamin K activity","Consumption of factors and platelets","Inherited factor V Leiden","Acquired hemophilia A"], a:1, r:"Pattern: interaction to consequence. **DIC** is a consumptive coagulopathy. (Sec. V)"},
      {q:"A small PE blocks a distal end-arteriolar branch. Which outcome is described?", lvl:3, opts:["Always silent","Often hemorrhage or infarction","Immediate cor pulmonale","Immediate severe pulmonary hypertension"], a:1, r:"Pattern: symptom to serious outcome. Obstruction of small end-arteriolar branches often produces **hemorrhage or infarction**. (Sec. VI)"},
      {q:"A patient has had many small PEs over years. Which long-term consequence?", lvl:3, opts:["Primary lung carcinoma","Pulmonary hypertension and RV failure","Emphysema with air trapping","Chronic asthma with remodeling"], a:1, r:"Pattern: symptom to serious outcome. Multiple emboli over time cause **pulmonary hypertension** and right ventricular failure. (Sec. VI)"},
      {q:"A patient asks why his doctor makes him walk the day after surgery. Best answer?", lvl:3, opts:["To build muscle","To prevent venous stasis and DVT","To lower blood sugar","To heal the surgical incision faster"], a:1, r:"Pattern: counseling question. Bed rest and immobilization cause **stasis**; walking prevents DVT and PE. (Sec. V)"},
      {q:"A central line is disconnected and the patient becomes acutely dyspneic and hypotensive. Which embolus and threshold?", lvl:3, opts:["Fat, any volume","Air, generally over 100 mL","Thrombus causing 60% obstruction","Amniotic fluid"], a:1, r:"Pattern: cause-directed. A negative pressure gradient sucks air in; over `100 mL` causes pulmonary effects. {MK} (Sec. VI)"},
      {q:"A fat embolism patient has low platelets. Which mechanism?", lvl:3, opts:["Bone marrow failure from the fracture","Platelet adhesion to fat globules and sequestration","Antibodies against heparin and PF4","Vitamin K deficiency from trauma"], a:1, r:"Pattern: adverse effect to culprit. **Platelet adhesion to fat globules**, aggregation or splenic sequestration. (Sec. VI)"},
      {q:"A lung infarct is hemorrhagic though its artery was blocked. Why red, not white?", lvl:3, opts:["Venous occlusion of the lung","Dual circulation lets blood seep in","Septic seeding by bacteria","Postmortem settling of blood"], a:1, r:"Pattern: same class, one discriminator. The lung's **dual circulation** and spongy tissue let blood into the necrotic zone. (Sec. VII)"},
      {q:"A coronary artery narrows slowly over years without infarction. Why?", lvl:3, opts:["Myocytes are resistant to hypoxia","Collaterals enlarge with slow occlusion","The heart has a dual supply","Fibroblasts replace myocytes"], a:1, r:"Pattern: barrier to infarction. With slow occlusion, **interarteriolar anastomoses** enlarge and maintain flow. {OT} (Sec. VII)"},
      {q:"Cardiac arrest lasts 5 minutes before ROSC. Which cells are most likely irreversibly injured?", lvl:3, opts:["Cardiac fibroblasts","Neurons","Myocardial cells","Hepatocytes"], a:1, r:"Pattern: tissue vulnerability. **Neurons** die after `3-4 minutes`; myocytes last `20-30 minutes`. {OT} (Sec. VII)"},
      {q:"A septic patient's BP falls after 6 L of IV fluid and his lungs fill. Which mechanism explains the edema?", lvl:4, opts:["Left heart failure from fluid","Cytokine-loosened tight junctions leak","Lymphatic obstruction in the lung","Low albumin and oncotic pressure"], a:1, r:"Pattern: adverse effect. Cytokines loosen tight junctions; **IV fluids can worsen edema** (ARDS). Links to MED20 sepsis. (Sec. VIII)"},
      {q:"A septic patient's glucose is high without diabetes. Which mediators drive it?", lvl:3, opts:["Insulin and glucagon only","TNF, IL-1, glucocorticoids, catecholamines","Histamine from mast cells","Vitamin K and coagulation factors"], a:1, r:"Pattern: cause-directed. **TNF, IL-1**, glucagon, GH, glucocorticoids and catecholamines cause hyperglycemia and insulin resistance. (Sec. VIII)"},
      {q:"Which organism class most often triggers septic shock per the trans?", lvl:3, opts:["Fungi such as Candida species","Gram positive bacteria","Emerging viruses","Protozoan parasites"], a:1, r:"Pattern: less common indication. Triggers: **gram positive > gram negative** > fungi > viruses. (Sec. VIII)"},
      {q:"A hypotensive patient is warm and flushed with fever; another is cold and clammy after an MI. Which discriminator separates their shock types?", lvl:3, opts:["Heart rate alone","Skin temperature from vasodilation","Pupil size and reactivity","Urine color and output"], a:1, r:"Pattern: same class, one discriminator. Septic shock has **warm and flushed** skin; cardiogenic and hypovolemic are cool and clammy. (Sec. VIII)"},
      {q:"A patient in shock now has ischemic bowel, bacteremia and renal failure unresponsive to treatment. Which stage?", lvl:3, opts:["Nonprogressive","Progressive","Irreversible","Compensated"], a:2, r:"Pattern: symptom to stage. Ischemic bowel with bacteremia and renal failure leading to death: **irreversible** shock. (Sec. VIII)"},
      {q:"A patient with an anterior MI becomes hypotensive with pulmonary edema. Which shock type and why is prognosis poor?", lvl:4, opts:["Hypovolemic, volume loss","Cardiogenic, pump failure","Septic, infection","Neurogenic, from spinal cord injury"], a:1, r:"Pattern: integration. **Cardiogenic** shock from myocardial damage; cardiogenic and septic shock have poorer outcomes. Links to MED20. (Sec. VIII)"}
    ]}
  ],
  match: [
    {id:"m4.1-match1", title:"Platelet disorder and defect", left:"Disorder", right:"Defect", pairs:[
      ["Bernard-Soulier disease","GpIb"],["Glanzmann thrombasthenia","GpIIb/IIIa"],["von Willebrand disease","Low vWF"],["HIT","Anti-heparin-PF4 IgG"]
    ], extra:["Factor VIII"]},
    {id:"m4.1-match2", title:"Coagulation test and use", left:"Test", right:"Use", pairs:[
      ["PT","Warfarin, liver function, vitamin K"],["PTT","Heparin, hemophilia A, B, C"],["D-dimer","Fibrin breakdown marker"]
    ]},
    {id:"m4.1-match3", title:"Endothelial anticoagulant and action", left:"Molecule", right:"Action", pairs:[
      ["Thrombomodulin","Lets thrombin activate protein C"],["Protein C with S","Inactivates Va and VIIIa"],["Antithrombin III","Inhibits thrombin, IXa, Xa"],["TFPI","Inhibits TF-VIIa"],["t-PA","Activates plasminogen"],["PGI2 and NO","Inhibit platelets"]
    ]},
    {id:"m4.1-match4", title:"Embolus type and clue", left:"Embolus", right:"Clue", pairs:[
      ["Pulmonary thromboembolism","Leg DVT, saddle embolus"],["Paradoxical embolism","Patent foramen ovale"],["Fat embolism","Long bone fracture, petechiae"],["Air embolism","Over 100 mL, decompression"],["Amniotic fluid embolism","Fetal squames, DIC in labor"]
    ]},
    {id:"m4.1-match5", title:"Shock type and main problem", left:"Shock", right:"Problem", pairs:[
      ["Cardiogenic","Pump failure"],["Hypovolemic","Low blood volume"],["Septic","Dysregulated response to infection"],["Anaphylactic","IgE-mediated"],["Toxic shock","Superantigens"],["Neurogenic","Spinal cord injury"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m4.1", value: {
  title: "M4.1 · Hemostasis, Thrombosis, Embolism, Infarction and Shock",
  tables: [
    {title: "Coagulation tests", head: ["Test", "Pathway", "Monitors"], rows: [
      ["PT", "Extrinsic + common (VII, X, V, II)", "Warfarin, liver"], ["PTT", "Intrinsic + common", "Heparin, hemophilia"]
    ]},
    {title: "Bleeding lesions", head: ["Lesion", "Size", "Defect"], rows: [
      ["Petechiae", "1-2 mm", "Primary"], ["Purpura", "3-5 mm", "Primary, vasculitis"], ["Ecchymosis", "1-2 cm", "Small vessels"], ["Hemarthrosis", "Joint", "Secondary"]
    ]},
    {title: "Hypercoagulable states", head: ["State", "Mechanism"], rows: [
      ["Factor V Leiden", "APC resistance"], ["Prothrombin 20210A", "High prothrombin"], ["Homocysteinemia", "MTHFR, endothelial damage"], ["HIT", "Anti-heparin-PF4"], ["VITT", "Anti-PF4 after adenoviral vaccine"], ["APS", "Antiphospholipid antibodies"]
    ]},
    {title: "Emboli", head: ["Type", "Source", "Hallmark"], rows: [
      ["Pulmonary", "Leg DVT", "Saddle embolus, cor pulmonale"], ["Systemic", "Mural thrombi (80%)", "Legs 75%, brain 10%"], ["Fat", "Long bone fracture", "1-3 days, petechiae"], ["Air", "Line or decompression", ">100 mL"], ["Amniotic fluid", "Labor", "Fetal squames, DIC"]
    ]},
    {title: "Infarcts", head: ["Type", "Occlusion", "Tissue"], rows: [
      ["Red", "Venous or reperfusion", "Spongy, dual supply"], ["White", "Arterial", "Solid, end-arterial"]
    ]},
    {title: "Shock", head: ["Type", "Problem", "Skin"], rows: [
      ["Cardiogenic", "Pump", "Cool, clammy"], ["Hypovolemic", "Volume", "Cool, clammy"], ["Septic", "Infection", "Warm, flushed"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
