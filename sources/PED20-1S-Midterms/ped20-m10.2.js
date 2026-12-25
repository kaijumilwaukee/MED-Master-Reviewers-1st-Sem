// PED20 M10.2 · Hematology 2
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m10.2", short: "M10.2 · Hematology 2", meta: "Module 10.2 · Dr. Maria Rosequiel Villena · September 3, 2026", look: "vivid", sections: [
  {id: "m10.2-s1", title: "I. Von Willebrand Disease: Types", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Maria Rosequiel Villena, with notes from Batches 2027 and 2028. Tables pasted as pictures were typed out. Figures No. 23 and 24 are title pages of articles and are summarized in the text."},
    {t: "prose", text: "**Von Willebrand disease (vWD)** is the **most common hereditary bleeding disorder**, found in about 2% of the population. It is caused by a defect or deficiency of ~~von Willebrand factor (vWF)~~."},
    {t: "list", items: ["Prevalence is 1:100 to 1:10,000, depending on the criteria: United States 1 in 1,500, Europe 1 in 2,000, Japan 1 in 4,000, Taiwan 1 in 10,000.", "**vWF antigen below 30 IU/dL** is needed for the diagnosis.", "Family history is the leading risk factor. Males and females are equally affected. Race plays no role."]},
    {t: "table", title: "Quantitative vs qualitative vWD", head: ["Feature", "Quantitative", "Qualitative"], rows: [
      ["Types (key)", "**1 and 3**", "2 (A, B, M, N)"],
      ["Problem", "Too little vWF", "vWF that works poorly"]
    ]},
    {t: "table", title: "Types of von Willebrand disease", head: ["Type", "Defect", "Points to remember"], rows: [
      ["1", "**Partial** deficiency", "Mildest and most common, 60 to 80%. Factor VIII may be low"],
      ["1C", "Increased **clearance** of vWF", "**Desmopressin may fail**, since released vWF is quickly removed. Give a vWF product"],
      ["**2A**", "**Loss of high molecular weight multimers**", "Platelets cannot clump. Low activity"],
      ["**2B**", "**Gain of function**: binds platelets too well", "vWF and platelets are both cleared, so platelets are low. **Desmopressin is contraindicated**"],
      ["2M", "Poor binding to platelet GPIb or collagen", "**Multimers are normal**"],
      ["**2N**", "Cannot bind **factor VIII**", "**Mistaken for mild hemophilia A**. Suspect if there is low factor VIII with no family history of it"],
      ["3", "**Virtually absent** vWF", "Severe. Factor VIII often below 10%. Bleeds like hemophilia"]
    ], noFolders: true, widths: [10, 38, 52], pad: "snug", minW: 540},
    {t: "prose", text: "**Platelet-type (pseudo) vWD** resembles type 2B, but the mutation is in the **platelet GPIb receptor**, which binds normal vWF too strongly."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is factor VIII low in severe vWD? 2. Why does a gain of function cause bleeding? 3. How do you separate type 2N from hemophilia A?", answer: "1. vWF carries factor VIII and protects it from breakdown. Without the carrier, factor VIII is lost within an hour or two. 2. Large multimers stick to platelets in the circulation, and both are swept away before they are needed. 3. Type 2N is autosomal recessive, so girls can be affected. The factor VIII binding assay is abnormal."}
  ]},
  {id: "m10.2-s2", title: "II. Von Willebrand Factor and Inheritance", blocks: [
    {t: "flow", title: "Role of vWF in primary hemostasis", nodes: [
      {t: "Vessel injury", sub: "Collagen is exposed"},
      {t: "vWF binds collagen", sub: "It uncoils under flow"},
      {t: "Platelet GPIb binds vWF", sub: "Adhesion"},
      {t: "Platelets aggregate", sub: "Plug forms"}
    ]},
    {t: "prose", text: "vWF is the **bridge** between platelets and the injured subendothelium. It also **stabilizes factor VIII**. If it is deficient or dysfunctional, adhesion and plug formation fail."},
    {t: "figure", slot: "m10.2-f1", label: "Figure No. 1", caption: "Plasma vWF immobilized on the matrix and forming strings.", describes: "Platelets roll along vWF strings attached to collagen fibrils."},
    {t: "head", text: "Inheritance", lvl: 1},
    {t: "table", title: "Autosomal dominant vs autosomal recessive vWD", head: ["Feature", "Autosomal dominant", "Autosomal recessive"], rows: [
      ["Types (key)", "**1 and most of type 2**", "**3 and 2N**"],
      ["Usual parents", "One affected", "Two healthy **carriers**"]
    ]},
    {t: "table", title: "Chances for each child", head: ["Parents", "Outcome"], rows: [
      ["## Dominant"],
      ["One parent with vWD", "50% with vWD, 50% unaffected"],
      ["Both with vWD", "25% **severe**, 50% vWD, 25% unaffected. So 75% have the disease"],
      ["One parent with severe type 1", "**All** have mild or moderate vWD"],
      ["## Recessive"],
      ["Both carriers", "25% with type 3 or 2N, 50% carriers, 25% free of the allele"],
      ["One parent with type 3 or 2N", "**All are carriers**, none has the disease"]
    ], noFolders: true, widths: [44, 56], pad: "snug", fromFig: "Figures No. 2 to 6"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are sons and daughters equally affected? 2. Why do women seem to have more vWD?", answer: "1. The gene is on chromosome 12, not on the X. 2. Menstruation and childbirth reveal the bleeding tendency."}
  ]},
  {id: "m10.2-s3", title: "III. Von Willebrand Disease: Clinical Picture", blocks: [
    {t: "prose", text: "The most common sign is **abnormal bleeding, mostly mucocutaneous**: nose, mouth, skin."},
    {t: "list", items: ["**Epistaxis** or mouth bleeding that does not stop within **10 minutes**.", "Excessive bleeding after injury, surgery, delivery or dental work.", "Easy or lumpy bruises.", "**Menorrhagia**: heavy or long menses, **8 days or more**.", "Joint or muscle bleeding, in severe disease."]},
    {t: "prose", text: "**vWF is an acute phase protein.** Stress and pregnancy raise it. The patient may not bleed in an appendectomy or childbirth but bleeds in a small **cosmetic or mucosal** procedure. Bruising diminishes in pregnancy. {OT}"},
    {t: "prose", text: "In **type 3**, bleeding is profound, found early in life, and epistaxis or menorrhagia may lead to **shock**."},
    {t: "figure", slot: "m10.2-f7", label: "Figure No. 7", caption: "Von Willebrand disease.", describes: "vWF links two platelets. Gum bleeding, epistaxis and bruises are typical."},
    {t: "head", text: "Approach to bleeding", lvl: 1},
    {t: "prose", text: "**History is the most important part.** A detailed history gives the diagnosis 80 to 90% of the time."},
    {t: "figure", slot: "m10.2-f8", label: "Figure No. 8", caption: "Bleeding algorithm.", describes: "Superficial bleeding: bleeding time, then platelet count. Deep bleeding: PTT, PT and INR."},
    {t: "table", title: "Causes of bleeding by pattern", head: ["Pattern", "Test", "Causes"], rows: [
      ["**Superficial, low platelets**", "Long bleeding time", "**ITP, TTP, HUS, DIC**"],
      ["**Superficial, normal platelets, reversible**", "Long bleeding time", "Uremia, NSAIDs, aspirin, ADP blockers (clopidogrel, ticlopidine), abciximab"],
      ["**Superficial, normal platelets, irreversible**", "Long bleeding time", "**vWD (long PTT, normal PT)**, Bernard-Soulier (GPIb defect), Glanzmann thrombasthenia (GPIIb/IIIa defect)"],
      ["**Deep**", "PTT, PT, INR", "**Hemophilia A (most common)**, B, C"]
    ], noFolders: true, widths: [32, 22, 46], pad: "snug", minW: 540},
    {t: "note", label: "AI explains", text: "ITP is immune thrombocytopenic purpura. TTP is thrombotic thrombocytopenic purpura, from antibodies against ADAMTS13. HUS is hemolytic uremic syndrome, after enterohemorrhagic E. coli O157:H7. DIC is disseminated intravascular coagulation. INR is the international normalized ratio."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can a normal vWF level not exclude vWD? 2. How do you tell Bernard-Soulier from Glanzmann?", answer: "1. The test may have been done during fever, stress or pregnancy, when the level rises. Repeat it when the child is well. 2. Bernard-Soulier has giant platelets and fails with ristocetin. Glanzmann has normal platelets and responds only to ristocetin."}
  ]},
  {id: "m10.2-s4", title: "IV. Von Willebrand Disease: Laboratory", blocks: [
    {t: "table", title: "Laboratory findings by type", head: ["Test", "Type 1", "Type 2A", "Type 2B", "Type 3"], rows: [
      ["vWF activity", "Low", "Low", "Low", "Very low or absent"],
      ["vWF antigen", "**Low**", "Normal or slightly reduced", "Normal or slightly reduced", "**Very low or absent**"],
      ["Activity to antigen ratio", "**Above 0.5**", "**Below 0.5**", "**Below 0.5**", "Not applicable"],
      ["Platelet count", "Normal", "Normal", "**Decreased**", "Normal"],
      ["PTT", "Normal to slightly long", "Normal", "Normal", "**Prolonged**"],
      ["**RIPA**", "Decreased", "Decreased", "**Increased**", "Absent"],
      ["Factor VIII", "Mildly low", "Normal", "Normal", "**Below 5%**"],
      ["Multimers", "Normal pattern", "Large and intermediate absent", "Large absent", "All absent"]
    ], noFolders: true, widths: [24, 18, 21, 20, 17], pad: "snug", minW: 640, fromFig: "Figure No. 1, second"},
    {t: "prose", text: "**RIPA** is ristocetin-induced platelet aggregometry with 1 mg/mL ristocetin. vWF activity is measured by ristocetin cofactor, collagen binding or immunoactivity assay."},
    {t: "note", label: "Source note", text: "The laboratory table is also labeled Figure No. 1 in the trans."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does an activity to antigen ratio below 0.5 mean? 2. Why is RIPA increased in type 2B?", answer: "1. There is enough protein but it works poorly: a type 2 defect. 2. The overactive vWF binds platelets at a dose of ristocetin too low to affect normal blood."}
  ]},
  {id: "m10.2-s5", title: "V. Von Willebrand Disease: Treatment", blocks: [
    {t: "prose", text: "**Goals**: raise vWF and factor VIII, and prevent further bleeding. Begin with **local measures**: compression and local pressure."},
    {t: "table", title: "Drugs for von Willebrand disease", head: ["Item", "Tranexamic acid", "Desmopressin (DDAVP)", "vWF/factor VIII concentrate"], rows: [
      ["Class", "**Antifibrinolytic**", "Synthetic **vasopressin**", "Plasma-derived. Biostate has vWF to factor VIII of **2:1**"],
      ["Mechanism", "Binds **plasminogen** at its lysine site, so it cannot attach to fibrin", "Releases stored vWF, factor VIII and t-PA, a 2 to 6-fold rise", "Replaces the missing factors"],
      ["Use", "Alone or combined. Mucosal bleeding. Oral, IV or mouthwash", "**Type 1**, minor bleeding", "Major trauma or surgery, most type 2, type 3"],
      ["Dose", "Oral 25 mg/kg, IV 10 mg/kg, 3 to 4 times a day for 5 to 10 days", "**0.3 mcg/kg IV or SC**. Nasal 300 mcg, or 150 mcg below 30 kg", "Based on factor VIII need"],
      ["Avoid", "**Hematuria**", "**Type 2B, type 3**, below 2 years, elderly, heart disease, stroke, epilepsy, life-threatening bleeding", "Not stated"],
      ["Adverse effects", "Gut upset, rash", "Flushing, headache, low blood pressure with fast pulse, **hyponatremia and seizure**", "Not stated"]
    ], noFolders: true, widths: [13, 27, 32, 28], pad: "snug", minW: 760},
    {t: "note", label: "AI suggests", text: "The trans prints the tranexamic acid doses without per kg. The usual doses are 25 mg/kg orally and 10 mg/kg IV. Biostate and Wilate are products used in Australia, printed as Austria."},
    {t: "figure", slot: "m10.2-f10", label: "Figure No. 10", caption: "Mechanism of tranexamic acid.", describes: "Panel A: plasminogen binds fibrin and is turned into plasmin by t-PA. Panel B: tranexamic acid occupies the lysine site, so fibrin is not cut."},
    {t: "head", text: "Desmopressin in practice", lvl: 1},
    {t: "list", items: ["**Trial dose first**: infusion in 50 to 100 mL saline over 30 minutes. Measure aPTT, factor VIII and vWF before, and at **1 and 4 hours**.", "Desmopressin is a synthetic version of vasopressin, first used for diabetes insipidus (inability to retain water in the body). The peak of factor VIII and vWF is observed at **60 minutes**. SC has a slower onset of action.", "Children are usually tested only from 4 years.", "**Not more than 3 doses** as a rule. Monitor serum sodium and restrict fluids, since repeated doses cause water intoxication.", "Check whether the level reached is enough for the procedure, and for how long."]},
    {t: "prose", text: "Do not use desmopressin for life-threatening bleeding due to major trauma: give the concentrate. Address ongoing bleeding first through compression and application of local pressure."},
    {t: "prose", text: "**Estrogen in birth control pills** raises vWF and factor VIII, so it is used for menorrhagia."},
    {t: "prose", text: "History of treatment: cryoprecipitate (1960s), intermediate concentrates (1970s), desmopressin (1980s), high-purity concentrate (2000s), recombinant vWF (2010s). Future: gene therapy, gene editing, emicizumab, and drugs that slow vWF breakdown."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is desmopressin useless in type 3? 2. Why is it dangerous in type 2B? 3. Why does tranexamic acid worsen hematuria?", answer: "1. It empties the stores of the endothelium. In type 3 the stores are empty. 2. It releases more of the overactive vWF, which clears platelets and drops the count further. 3. Clots that cannot dissolve may block the ureter."}
  ]},
  {id: "m10.2-s6", title: "VI. Immune Thrombocytopenic Purpura", blocks: [
    {t: "prose", text: "**Idiopathic (autoimmune) thrombocytopenic purpura (ITP)** is the most common cause of acute thrombocytopenia in an otherwise well child."},
    {t: "list", items: ["Appears 1 to 4 weeks after a common viral infection, in 50 to 60%. The mother often recalls cough and colds a month before.", "Males and females are equally affected in childhood.", "More frequent in late winter and spring."]},
    {t: "flow", title: "Pathogenesis of ITP", nodes: [
      {t: "Virus", sub: "Immune trigger"},
      {t: "Autoantibody", sub: "Against the platelet surface"},
      {t: "Fc receptor", sub: "Splenic macrophages bind coated platelets"},
      {t: "Platelets destroyed", sub: "In the spleen"},
      {t: "Vicious cycle", sub: "Macrophage shows peptide to helper T cells, which activate B cells"}
    ]},
    {t: "figure", slot: "m10.2-f12", label: "Figure No. 12", caption: "Pathophysiology of ITP.", describes: "Antibodies coat platelets and megakaryocytes. Splenic macrophages, T cells and B cells sustain the process while regulatory T cells fail."},
    {t: "list", items: ["Circulating antibody-coated (opsonized) platelets are recognized by the **Fc receptor on splenic macrophages**, ingested and destroyed. Peptide fragments on MHC class II then stimulate helper T cells and autoreactive B cells.", "Impaired **regulatory T cells** fail to suppress this vicious cycle.", "Autoantibodies also **suppress megakaryocytes**, and cytotoxic T cells may destroy both.", "~~Thrombopoietin~~-receptor agonists stimulate megakaryocytes. Rituximab targets B cells."]},
    {t: "case", label: "Question", prompt: "Why are only the platelets low in ITP?", answer: "The autoantibody is directed **only against the platelet surface**. Red and white cells are not attacked.", rationale: "If another line is low, look for another disease."},
    {t: "head", text: "Clinical manifestations", lvl: 1},
    {t: "prose", text: "A previously well child has a sudden onset of generalized petechiae and purpura. Some bleed from the gums and mucosa, especially with platelets below 10 x 10⁹/L. **Splenomegaly is rare.** In **70 to 80%**, it resolves within **6 months**."},
    {t: "figrow", figs: [
      {slot: "m10.2-f13", label: "Figure No. 13", caption: "Petechiae and purpura in ITP.", describes: "Many small, flat red to purple spots on the foot and leg."},
      {slot: "m10.2-f14", label: "Figure No. 14", caption: "Mucosal bleeding in ITP.", describes: "Hemorrhagic spots on the inner lower lip."}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a palpable spleen argue against ITP? 2. Why do these children bleed less than those with leukemia at the same count?", answer: "1. The spleen works in ITP but does not grow. A large spleen suggests leukemia, lupus, or portal hypertension. 2. Their platelets are young, large and active."}
  ]},
  {id: "m10.2-s7", title: "VII. ITP: Laboratory and Differential", blocks: [
    {t: "table", title: "Laboratory findings in ITP", head: ["Test", "Finding"], rows: [
      ["**Platelets**", "Often **below 20 x 10⁹/L**"],
      ["Hemoglobin, white cells, differential", "**Normal**"],
      ["Peripheral smear", "Platelets normal or **large**, from fast turnover"],
      ["Bone marrow", "Normal red and white series, **normal or increased immature megakaryocytes**"],
      ["Antinuclear antibody (ANA)", "More often positive in adolescents, and suggests chronic ITP"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "table", title: "Differential diagnosis: what to ask", head: ["Question", "Points to"], rows: [
      ["Any new drug?", "Drug-dependent antibodies: NSAIDs, penicillin"],
      ["Signs of portal hypertension?", "**Splenic sequestration**"],
      ["Short, thumb anomaly?", "Fanconi anemia"],
      ["Ill, with kidney failure or bleeding sites?", "**HUS or DIC**"],
      ["Adolescent with rash or joint pain?", "Systemic lupus erythematosus (SLE)"],
      ["Risk of infection?", "HIV"],
      ["Nodes, weight loss?", "Lymphoma"],
      ["**Boy with eczema and infections?**", "**Wiskott-Aldrich syndrome**"]
    ], noFolders: true, widths: [46, 54], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. When is a marrow examination needed in suspected ITP? 2. What do small platelets suggest?", answer: "1. If another cell line is low, the spleen or nodes are enlarged, blasts are seen, or there is no response to treatment. 2. Wiskott-Aldrich syndrome. ITP platelets are large."}
  ]},
  {id: "m10.2-s8", title: "VIII. ITP: Treatment", blocks: [
    {t: "table", title: "Treatment options", head: ["Item", "IVIG", "Prednisone", "Anti-D"], rows: [
      ["Dose", "0.8 to 1 g/kg/day for 1 to 2 days", "See the note", "See the note"],
      ["Effect", "Fast rise in **95% within 48 hours**", "Platelets above 20 within 2 days", "Similar rise, seldom used"],
      ["Caution", "Headache, vomiting: **aseptic meningitis**. Costly: about 25,000 pesos for a 5 g vial", "**Rule out leukemia first**", "Low clinical relevance"],
      ["Use", "First choice if affordable", "If IVIG is not available", "Rarely"]
    ], noFolders: true, widths: [14, 32, 30, 24], pad: "snug", minW: 580},
    {t: "note", label: "AI suggests", text: "The trans appears to have swapped two doses. The printed prednisone dose of 50 mcg/kg is that of **anti-D** (50 to 75 mcg/kg IV, Rh-positive patients only), and the printed anti-D dose is that of IVIG. The usual prednisone dose is 1 to 4 mg/kg/day. Current guidelines advise observation alone for children with no or mild bleeding."},
    {t: "prose", text: "**IVIG** is intravenous immunoglobulin. **Platelet transfusion does not help**: the antibodies coat the new platelets, and macrophages remove them."},
    {t: "case", label: "Question", prompt: "How much IVIG is needed for a 15-kg child at 1 g/kg for one day, and at what cost?", answer: "15 g, or three 5 g vials, about 75,000 pesos.", rationale: "15 x 1 = 15 g. 3 x 25,000 = 75,000."},
    {t: "head", text: "Newer drugs", lvl: 1},
    {t: "list", items: ["**Eltrombopag**: oral, nonpeptide thrombopoietin-receptor **agonist** for chronic ITP. 25 mg once a day at 1 to 5 years, 50 mg from 6 years.", "**Rituximab**: monoclonal antibody against **CD20** on B cells, used in lymphoma, under trial for ITP."]},
    {t: "note", label: "Source note", text: "The trans prints eltrombopag as an antagonist and rituximab as targeting CD2. These are slips."},
    {t: "head", text: "Splenectomy", lvl: 1},
    {t: "prose", text: "A **last resort**, after oral and IV treatment: a child **above 4 years** with severe ITP of **more than a year** that is not controlled, or acute ITP with **intracranial hemorrhage**."},
    {t: "prose", text: "**Chronic ITP** affects **10 to 20%**: thrombocytopenia for more than 12 months. Re-evaluate for SLE, HIV and X-linked thrombocytopenia. Splenectomy gives complete remission in **64 to 88%**."},
    {t: "prose", text: "The price is a lifelong risk of **overwhelming postsplenectomy infection** by encapsulated organisms: ~~Streptococcus pneumoniae~~, ~~Haemophilus influenzae~~ type b, and ~~Neisseria meningitidis~~. Influenza vaccine is also given."},
    {t: "table", title: "Vaccines and splenectomy", head: ["Situation", "When"], rows: [
      ["**Elective**", "**At least 14 days before**"],
      ["**Emergency**", "**On or after day 14** postoperatively"],
      ["Nonfunctional spleen", "As soon as diagnosed"],
      ["Children", "By age, following the PIDSP schedule. Special care below 2 years"]
    ], noFolders: true, widths: [36, 64], pad: "snug", fromFig: "Figure No. 15"},
    {t: "table", title: "Adult postsplenectomy vaccines", head: ["Vaccine", "Route", "Repeat"], rows: [
      ["Polyvalent pneumococcal (23-valent)", "SC", "Every 6 years"],
      ["Meningococcal conjugate, 16 to 55 years", "IM", "Every 3 to 5 years"],
      ["Meningococcal polysaccharide, above 55 years", "SC", "Every 3 to 5 years"],
      ["Hib conjugate", "IM", "None"]
    ], noFolders: true, widths: [56, 16, 28], pad: "snug", caption: "Each dose is 0.5 mL."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must leukemia be excluded before prednisone? 2. How does IVIG work? 3. Why vaccinate 14 days before surgery?", answer: "1. The steroid kills lymphoblasts, so the diagnosis is masked and resistant cells survive. 2. It floods the Fc receptors of macrophages, so coated platelets pass through the spleen. 3. The spleen makes antibodies to polysaccharides. The response needs two weeks while the spleen is still there."}
  ]},
  {id: "m10.2-s9", title: "IX. Thalassemia: Basics", blocks: [
    {t: "prose", text: "**Thalassemia** is the **most common genetic disorder worldwide**. The name comes from thalassa, Greek for sea. Red cells live shorter, have more HbF, and are more sensitive to oxidative stress."},
    {t: "list", items: ["There are more than 200 mutations of beta-thalassemia, mostly rare. About 3% of the world carries one.", "In parts of Southeast Asia such as the Philippines, up to 40% have one or more thalassemia genes.", "Two carrier parents: 25% major, 50% minor, 25% normal for each child.", "The combination of genes gives thalassemia **major, minor or intermedia**."]},
    {t: "table", title: "Normal hemoglobins", head: ["Type", "Chains", "Amount"], rows: [
      ["**HbA**", "2 alpha, 2 beta", "97% of adult hemoglobin. Replaces HbF by 6 months"],
      ["**HbA2**", "2 alpha, 2 **delta**", "1.5 to 3%"],
      ["**HbF**", "2 alpha, 2 **gamma**", "1% in adults, 70 to 90% at term"]
    ], noFolders: true, widths: [18, 34, 48], pad: "snug", fromFig: "Figure No. 17"},
    {t: "head", text: "Pathophysiology of beta-thalassemia", lvl: 1},
    {t: "flow", title: "From gene to disease", nodes: [
      {t: "Little beta-globin", sub: "Excess alpha chains"},
      {t: "Alpha tetramers precipitate", sub: "They damage the red cell membrane"},
      {t: "Precursors die in the marrow", sub: "Ineffective erythropoiesis"},
      {t: "Survivors die in the spleen", sub: "Hemolysis"},
      {t: "Anemia", sub: "High EPO, marrow expands"},
      {t: "Bone changes and iron absorption", sub: "Deformity and iron overload"}
    ]},
    {t: "figure", slot: "m10.2-f18", label: "Figure No. 18", caption: "Pathogenesis of beta-thalassemia major.", describes: "Two routes to iron overload: more absorption from the gut, and transfusion."},
    {t: "prose", text: "The alpha-globin tetrameric inclusions interact with the red cell membrane and shorten red cell survival. The anemia then raises erythroid production. The marrow is hyperactive, yet there are **relatively few reticulocytes** for the severity of the anemia."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the reticulocyte count lower than expected? 2. Why does iron accumulate even without transfusion? 3. Why is alpha thalassemia seen at birth but beta only later?", answer: "1. Most precursors die in the marrow before they reach the reticulocyte stage. 2. Ineffective erythropoiesis lowers hepcidin, so the gut keeps absorbing iron. 3. Alpha chains are in HbF and HbA, so the fetus needs them. Beta chains matter only after 6 months."}
  ]},
  {id: "m10.2-s10", title: "X. Beta-Thalassemia Major", blocks: [
    {t: "prose", text: "**Homozygous beta-thalassemia (thalassemia major, Cooley anemia)** becomes symptomatic in the **second 6 months of life**, with progressive hemolytic anemia, profound weakness and cardiac decompensation at hemoglobin of 1 to 6 g/dL. Murmurs are heard below **5 g/dL**."},
    {t: "list", items: ["Fatigue, poor appetite, lethargy, pallor, jaundice.", "**Thalassemic facies**: frontal bossing, mandibular malocclusion, prominent malar eminence (chipmunk-like), from extramedullary hematopoiesis.", "**Marked hepatosplenomegaly**, from extramedullary hematopoiesis and hemosiderosis.", "**Pathologic fractures.**", "Older children: hypersplenism, growth retardation, **delayed or absent puberty**."]},
    {t: "figrow", figs: [
      {slot: "m10.2-f19", label: "Figure No. 19", caption: "Thalassemic facies, skull and smear.", describes: "Malar prominence and maxillary overgrowth, hair-on-end skull, and small bizarre cells."},
      {slot: "m10.2-f21", label: "Figure No. 21", caption: "Bone changes.", describes: "Wide marrow, thin cortex and coarse trabeculae in long bones."}
    ]},
    {t: "head", text: "Laboratory", lvl: 1},
    {t: "list", items: ["Severe hypochromia and microcytosis, **bizarre poikilocytes, target cells**.", "Many **nucleated red cells**. Hemoglobin below 5 g/dL.", "High bilirubin, ferritin and transferrin saturation.", "**Very high HbF on electrophoresis.**", "Marrow hyperplasia on radiographs."]},
    {t: "figure", slot: "m10.2-f22", label: "Figure No. 22", caption: "Poikilocytes of beta-thalassemia.", describes: "Elliptocytes, schistocytes, target cells, tear drops, spherocytes and hypochromic cells, with nucleated red cells."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "table", title: "Treatment of thalassemia major", head: ["Treatment", "Details"], rows: [
      ["**Regular transfusion**", "Keep hemoglobin **above 10 g/dL**. Babies every 3 to 6 months, later monthly"],
      ["**Chelation: deferoxamine**", "SC over **8 to 12 hours** during sleep, 5 to 6 nights a week. Start at ferritin **1,000 ng/mL**. Without it, iron in the heart is fatal"],
      ["**Splenectomy**", "Intermedia with falling hemoglobin, or rising transfusion needs"],
      ["**Bone marrow transplant**", "Best below 15 years, no iron overload, no hepatomegaly, HLA-matched sibling"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "table", title: "Complications of long-term transfusion", head: ["Problem", "Effect"], rows: [
      ["## Iron deposition, the most important"],
      ["**Heart**", "Cardiomyopathy, arrhythmia, myocarditis, intractable failure"],
      ["Liver", "Fibrosis, cirrhosis"],
      ["Pancreas", "Diabetes mellitus"],
      ["Pituitary", "Delayed growth and puberty"],
      ["Skin", "Hyperpigmentation"],
      ["## Others"],
      ["Antibodies (10%)", "Compatible blood becomes hard to find"],
      ["Infection (below 10%)", "Hepatitis A, B, C, HIV, malaria, prions"],
      ["Venous access", "Traumatic. Central lines may be infected"],
      ["Reactions", "TRALI (lung injury), TACO (circulatory overload), febrile non-hemolytic reaction"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 20"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does transfusion prevent the facial changes? 2. What is the hair-on-end skull? 3. How much iron is in one bag?", answer: "1. It lowers EPO, so the marrow stops expanding. 2. New bone forms in vertical spicules as the marrow pushes the outer table outward. 3. About 200 to 250 mg, and the body has no way to excrete it. This is the reason for chelation."}
  ]},
  {id: "m10.2-s11", title: "XI. Other Thalassemias", blocks: [
    {t: "table", title: "Forms of beta-thalassemia", head: ["Form", "Hemoglobin", "Features"], rows: [
      ["**Major**", "Below 5 g/dL", "Needs regular transfusion"],
      ["**Intermedia**", "**Above 7 g/dL**", "Growth failure, hepatomegaly, hyperbilirubinemia. Facies at 2 to 5 years"],
      ["Minima and minor", "Between the two", "More severe than trait, less than intermedia"],
      ["**Trait**", "**9 to 12 g/dL**", "Microcytosis with **high RBC count**. **HbA2 and HbF raised**"]
    ], noFolders: true, widths: [24, 24, 52], pad: "snug"},
    {t: "note", label: "AI suggests", text: "Most books use thalassemia minor and trait as synonyms, and minima for the silent carrier. The trans prints the hemoglobin of trait in mg/dL, which should be g/dL."},
    {t: "prose", text: "**Alpha-thalassemia** is most common in **Southeast Asia**, and is also seen in Africa and the Mediterranean. There are **4 alpha genes** and 4 phenotypes. It is identified at birth by **Hb Bart (gamma 4)**."},
    {t: "table", title: "Alpha-thalassemia by number of genes deleted", head: ["Deleted", "Name", "Picture"], rows: [
      ["1", "**Silent carrier**", "Normal, or mild microcytosis"],
      ["2", "**Trait**", "Mild microcytic anemia"],
      ["3", "**HbH disease**", "Moderate microcytic anemia, splenomegaly, jaundice"],
      ["4", "**Alpha-thalassemia major**", "**Hydrops fetalis**, usually fatal in utero or shortly after birth"]
    ], noFolders: true, widths: [16, 34, 50], pad: "snug", align: ["center", "left", "left"]},
    {t: "table", title: "Thalassemia trait vs iron deficiency", head: ["Feature", "Thalassemia trait", "Iron deficiency"], rows: [
      ["RBC count (key)", "**High**", "Low"],
      ["Ferritin", "Normal or high", "**Low**"],
      ["HbA2", "**High** in beta trait", "Normal or low"],
      ["Response to iron", "None", "Good"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does electrophoresis look normal in alpha trait? 2. What are HbH and Hb Bart?", answer: "1. All hemoglobins contain alpha chains, so all fall together and the proportions stay normal. DNA testing is needed. 2. Leftover chains: four beta (HbH) after birth, four gamma (Bart) in the fetus. Both hold oxygen too tightly to be useful."}
  ]},
  {id: "m10.2-s12", title: "XII. G6PD Deficiency: Mechanism", blocks: [
    {t: "prose", text: "**Glucose-6-phosphate dehydrogenase (G6PD) deficiency** is the most important disease of the **hexose monophosphate (pentose phosphate) pathway**. It is **X-linked** and affects more than 200 million people."},
    {t: "columns", head: ["Two clinical syndromes"], cols: [
      ["**Episodic hemolytic anemia**, induced by infection or drugs", "Spontaneous chronic **nonspherocytic** hemolytic anemia"]
    ]},
    {t: "prose", text: "It is a **balanced polymorphism**: heterozygous females resist falciparum malaria."},
    {t: "flow", title: "Why red cells break", nodes: [
      {t: "Low G6PD", sub: "Glucose-6-phosphate is not converted"},
      {t: "Low NADPH", sub: "NADP cannot be reduced"},
      {t: "Low reduced glutathione", sub: "Free radicals are not neutralized"},
      {t: "Oxidized hemoglobin", sub: "Heinz bodies"},
      {t: "Spleen bites them out", sub: "Bite cells"},
      {t: "Hemolysis", sub: "Anemia, jaundice, dark urine"}
    ]},
    {t: "prose", text: "G6PD is the key enzyme and the first step of the **pentose phosphate pathway**. It converts glucose-6-phosphate into 6-phosphogluconolactone and reduces NADP+ to **NADPH**. NADPH keeps **glutathione** reduced, and glutathione peroxidase uses it to neutralize reactive oxygen species. Mutated genes lower the production or stability of the enzyme."},
    {t: "figure", slot: "m10.2-f25", label: "Figure No. 25", caption: "Mechanism of G6PD deficiency.", describes: "G6PD normally makes NADPH, which keeps glutathione reduced and protects the red cell membrane."},
    {t: "head", text: "Philippine studies", lvl: 1},
    {t: "table", title: "Local studies on G6PD deficiency", head: ["Study", "Findings"], rows: [
      ["Motulsky, Stransky and Fraser", "6.6% of 407 Filipino males are deficient. May be more frequent in the North-Western provinces. Severe, like the Mediterranean type. At least 5 of 403 healthy adults had thalassemia trait. No HbE in 515 screened. In 7 children with severe splenomegalic anemia, thalassemia played an important role"],
      ["Silao, David-Padilla, Uy and delos Reyes, UP-PGH", "**17 of 102 (16.7%)** jaundiced neonates were deficient, with no other cause of hyperbilirubinemia"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "prose", text: "This work helped form the basis of the **Newborn Screening Act of 2004**. Early detection prevents kernicterus and long hospital stay through counseling."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the red cell suffer and not the liver? 2. Why may the enzyme test be normal during a crisis?", answer: "1. The red cell has no mitochondria, so the pentose pathway is its only source of NADPH. It also has no nucleus to replace the unstable enzyme. 2. The old, deficient cells have been destroyed. Reticulocytes have more enzyme. Repeat after 2 to 3 months."}
  ]},
  {id: "m10.2-s13", title: "XIII. G6PD Deficiency: Clinical Picture and Triggers", blocks: [
    {t: "prose", text: "Most patients are asymptomatic. Symptoms begin **24 to 48 hours** after an oxidant."},
    {t: "list", items: ["**Prolonged neonatal jaundice**, possibly **kernicterus**, the most serious complication.", "**Hemolytic crisis** from infection (especially viral), drugs, chemicals, **fava beans** (as in some snack mixes, where glucosides of the bean are metabolized into free radicals that cause intravascular and extravascular lysis), or diabetic ketoacidosis.", "Very severe crisis: **acute renal failure**.", "The lecturer recalled a patient with almost black urine from severe hemolysis after an infection. This is uncommon."]},
    {t: "table", title: "Drugs and chemicals to avoid", head: ["Group", "Agents"], rows: [
      ["**Antibacterials**", "**Sulfonamides, trimethoprim-sulfamethoxazole**, nalidixic acid, chloramphenicol, **nitrofurantoin**"],
      ["**Antimalarials**", "**Primaquine**, pamaquine, chloroquine"],
      ["Analgesics", "**Aspirin**, phenazopyridine, acetanilide"],
      ["Others", "Thiazolesulfone, **methylene blue**, vitamin K analogs"],
      ["**Chemicals**", "**Naphthalene (moth balls)**, benzene, phenylhydrazine"],
      ["Illness", "Diabetic acidosis, hepatitis"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "head", text: "Laboratory", lvl: 1},
    {t: "table", title: "Laboratory findings in G6PD hemolysis", head: ["Test", "Finding"], rows: [
      ["CBC, reticulocytes", "Anemia with **high reticulocytes**"],
      ["**Smear**", "**Heinz bodies, bite cells**"],
      ["Haptoglobin", "**Low**"],
      ["Lactate dehydrogenase", "High, a marker of severity"],
      ["**Direct antiglobulin (Coombs) test**", "**Negative**, since it is not immune"],
      ["Liver enzymes", "To exclude other causes of jaundice"],
      ["G6PD level", "Low, or normal in a crisis"]
    ], noFolders: true, widths: [42, 58], pad: "snug"},
    {t: "figure", slot: "m10.2-f26", label: "Figure No. 26", caption: "Bite cells (left) and Heinz bodies (right).", describes: "Arrows show cells with a piece missing. The dots on the right are precipitated hemoglobin."},
    {t: "prose", text: "**Newborn screening** is the easiest way to diagnose."},
    {t: "prose", text: "**Prevention and treatment**: avoid triggers, keep hydrated, transfuse red cells when necessary, and vaccinate against hepatitis A and B."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does hemolysis stop even if the drug continues in mild types? 2. Why avoid methylene blue? 3. Why keep the child hydrated?", answer: "1. Only old cells are deficient enough to break. The young ones survive for a while. 2. It needs NADPH to work against methemoglobin. Without NADPH it acts as an oxidant. 3. Free hemoglobin in urine is toxic to the tubules. Good flow protects the kidney."}
  ]},
  {id: "m10.2-s14", title: "XIV. Vitamin K Deficiency Bleeding", blocks: [
    {t: "prose", text: "**Vitamin K deficiency bleeding (VKDB)**, formerly **hemorrhagic disease of the newborn**, is different from **hemolytic** disease of the newborn. The discovery of vitamin K led to a Nobel Prize for Dam and Doisy in 1943."},
    {t: "prose", text: "The vitamin K-dependent factors are **II, VII, IX and X**. Newborns who did not receive the injection may develop severe transient deficiencies of these factors. Preterm infants are potentially at greatest risk because of hematologic and hepatic immaturity and lack of adequate gut microbial colonization. Breast milk is very low in vitamin K."},
    {t: "table", title: "Prophylaxis (AAP)", head: ["Infant", "Dose"], rows: [
      ["**Above 1,500 g**", "1 mg IM once, within 6 hours of birth"],
      ["**1,500 g or less**", "**0.3 to 0.5 mg/kg IM once**. A single IV dose is not recommended for prophylaxis"]
    ], noFolders: true, widths: [34, 66], pad: "snug", caption: "AAP is the American Academy of Pediatrics. Recommended since 1961, reaffirmed in 2003, and mandatory in the Philippines."},
    {t: "prose", text: "Consider VKDB in any bleeding in the **first 6 months**, even after prophylaxis, especially if exclusively breastfed. Tell parents the risks of refusal."},
    {t: "table", title: "Forms of vitamin K deficiency bleeding", head: ["Item", "Early", "Classic", "Late"], rows: [
      ["Age", "**0 to 24 hours**", "**2 to 7 days**", "**1 to 6 months**"],
      ["Sites", "Cephalhematoma, intracranial, gut, umbilicus, intra-abdominal", "ENT-mucosal, intracranial, **gut**, circumcision, injection sites, skin", "**Intracranial**, gut, ENT-mucosal, injection sites, skin, thoracic"],
      ["Cause", "**Maternal drugs**: phenobarbital, phenytoin, warfarin, rifampin, isoniazid. Inherited coagulopathy", "Vitamin K deficiency, **breastfeeding**", "**Cholestasis** (biliary atresia, cystic fibrosis, hepatitis), abetalipoprotein deficiency, idiopathic in Asian breastfed infants, warfarin"],
      ["Prevention", "Vitamin K at birth, or 20 mg to the mother before. Avoid risky drugs", "Parenteral vitamin K at birth", "Parenteral and high-dose oral during malabsorption or cholestasis"],
      ["Incidence", "Very rare", "About 2% if not given", "Depends on the primary disease"]
    ], noFolders: true, widths: [13, 29, 28, 30], pad: "snug", minW: 680},
    {t: "prose", text: "**Laboratory**: prolonged PT, PTT and clotting time, with low factors II, VII, IX and X. The analyzer may show an error because the blood does not clot."},
    {t: "table", title: "Hemorrhagic vs hemolytic disease of the newborn", head: ["Feature", "Hemorrhagic", "Hemolytic"], rows: [
      ["Cause (key)", "**Vitamin K** lack", "Maternal **antibodies** (Rh, ABO)"],
      ["Main sign", "Bleeding", "Jaundice, anemia"],
      ["Test", "Long PT", "Positive Coombs"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which test rises first? 2. Why does biliary atresia cause late bleeding? 3. Why is platelet count useful here?", answer: "1. PT. Factor VII has the shortest half-life, about 6 hours. 2. Without bile, fat-soluble vitamins are not absorbed. An intracranial bleed may be the first sign, so look for pale stools. 3. It is normal in VKDB and low in DIC."}
  ]},
  {id: "m10.2-s15", title: "XV. Disseminated Intravascular Coagulation", blocks: [
    {t: "prose", text: "Disseminated intravascular coagulation (DIC) is a **secondary process**: systemic activation of coagulation by tissue damage from another disease, mainly **sepsis, trauma and malignancy**."},
    {t: "flow", title: "Pathophysiology of DIC", nodes: [
      {t: "Procoagulants released", sub: "From damaged tissue"},
      {t: "Tissue factor and factor VII", sub: "Fibrin forms in small vessels"},
      {t: "Fibrinolysis", sub: "Plasmin cuts fibrin and fibrinogen into FDPs"},
      {t: "Consumption", sub: "Factors and platelets run out"},
      {t: "Bleeding", sub: "FDPs also block platelets and fibrin"},
      {t: "Ischemia and hemolysis", sub: "Organ damage, sheared red cells"}
    ]},
    {t: "prose", text: "**Fibrin degradation products (FDPs)** interfere with fibrin polymerization and platelet aggregation. Fibrin strands shear red cells: **microangiopathic hemolytic anemia (MAHA)**."},
    {t: "list", items: ["**Exposure to procoagulants**: tissue damage from the primary disease releases them into the blood.", "**Fibrin formation**: tissue factor with factor VII deposits fibrin in the microcirculation.", "**Fibrinolysis**: plasmin cleaves fibrinogen and fibrin and generates FDPs.", "**Depletion**: ongoing activation consumes clotting factors and platelets.", "**End-organ damage**: fibrin in the vessels of organs causes ischemia."]},
    {t: "prose", text: "**Clinical**: critically ill, bleeding from **venipuncture sites** and incisions, petechiae, ecchymoses, tissue necrosis and infarction, anemia from hemolysis."},
    {t: "figure", slot: "m10.2-f27", label: "Figure No. 27 (left panel)", caption: "Purpura and digital necrosis in DIC.", describes: "Dark, ischemic fingers with hemorrhage on the back of the hand."},
    {t: "table", title: "Laboratory findings in DIC", head: ["Test", "Finding"], rows: [
      ["PT, PTT", "**Prolonged**"],
      ["Platelets", "**Low**"],
      ["Smear", "**Schistocytes**: fragmented, burr and helmet cells"],
      ["FDPs, **D-dimer**", "**Positive**"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "**Treatment**: reverse the trigger. Treat infection, shock, acidosis and hypoxia promptly and vigorously. Give replacement if necessary, and heparin in selected cases. The lecturer recalled that DIC is nicknamed death is coming, because of its high mortality."},
    {t: "table", title: "Comparing the bleeding disorders", head: ["Item", "ITP", "vWD", "Hemophilia A", "VKDB", "DIC"], rows: [
      ["Platelets", "**Low**", "Normal (low in 2B)", "Normal", "Normal", "**Low**"],
      ["PT", "Normal", "Normal", "Normal", "**Long**", "**Long**"],
      ["PTT", "Normal", "Normal or long", "**Long**", "Long", "**Long**"],
      ["Clue", "Well child, petechiae", "Mucosal, family history", "Hemarthrosis", "Neonate, no injection", "Critically ill, D-dimer"]
    ], noFolders: true, widths: [14, 17, 18, 17, 17, 17], pad: "snug", minW: 660},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a patient with DIC clot and bleed at once? 2. Why is fibrinogen the better marker of severity?", answer: "1. Small vessels fill with fibrin while the factors for real wounds are used up. 2. It falls as it is consumed. A normal level in a septic child may already be low, since fibrinogen should be high in inflammation."}
  ]},
  {id: "m10.2-s16", title: "XVI. COVID-19: Coagulopathy", blocks: [
    {t: "prose", text: "COVID-19 causes both **microvascular and macrovascular thrombosis**: pulmonary embolism (PE), deep vein thrombosis (DVT) and arterial events. Together, PE and DVT are **venous thromboembolism (VTE)**."},
    {t: "table", title: "Incidence of thrombosis in COVID-19", head: ["Study", "Finding"], rows: [
      ["China, 81 patients", "VTE in 20 (25%)"],
      ["Italy, cohort of 388 patients: 61 (16%) in ICU, 327 (84%) in wards, 78% on thromboprophylaxis", "Cumulative thromboembolic events 21%"],
      ["Netherlands, 184 ICU patients on prophylaxis", "31%. **PE was the most frequent (81%)**"],
      ["Netherlands, 75 ICU patients", "35 (46.6%)"],
      ["Autopsy, 12 patients", "DVT 58%, PE 33%, with microthrombi in small lung arteries"],
      ["Autopsy, 21 patients", "PE in 4, alveolar microthrombi in 5 of 11 (45%)"]
    ], noFolders: true, widths: [48, 52], pad: "snug"},
    {t: "prose", text: "PE is subtle: without suspicion, the patient may die from late treatment."},
    {t: "flow", title: "Pathogenesis of the coagulopathy", nodes: [
      {t: "SARS-CoV-2 binds ACE-2", sub: "Lung, heart, gut, lymphocytes"},
      {t: "Endothelium activated", sub: "Chemokines, late interferon"},
      {t: "Macrophages", sub: "Cytokine storm: IL-6, TNF, IL-8"},
      {t: "Tissue factor, NETs, vWF", sub: "Extrinsic and intrinsic pathways"},
      {t: "Less nitric oxide", sub: "Vasoconstriction and stasis"},
      {t: "Thrombus", sub: "DIC, VTE, organ failure"}
    ]},
    {t: "figure", slot: "m10.2-f28", label: "Figure No. 28", caption: "Pathogenesis of COVID-19 coagulopathy.", describes: "Virus, monocyte and endothelium act together to activate both pathways and the platelets."},
    {t: "list", items: ["The activated endothelium releases chemoattractants (CCL2, CCL7) with **delayed type 1 interferon** release. This leads to sustained recruitment of monocytes, and their macrophages release IL-6, TNF, IL-8, IL-10 and IL-1RA (**cytokine storm**).", "P-selectin recruits NETs, which activate the **intrinsic** pathway. Tissue factor on the membrane and monocyte-derived microvesicles activate the **extrinsic** pathway.", "Reduced nitric oxide (NO) production causes vasoconstriction.", "**vWF** is released from Weibel-Palade bodies.", "Higher angiotensin II raises **plasminogen activator inhibitor 1 (PAI-1)**, which reduces fibrinolysis.", "Natural anticoagulants fall: tissue factor pathway inhibitor, antithrombin, protein C.", "NETs are neutrophil extracellular traps."]},
    {t: "table", title: "Blood cell changes in COVID-19", head: ["Finding", "Mechanism"], rows: [
      ["**Lymphopenia**", "Virus lyses lymphocytes with ACE-2, cytokines cause apoptosis, lymphoid organs atrophy. Loss of CD4+ T cells worsens inflammation"],
      ["**Neutrophilia**", "Immune dysregulation makes neutrophils while lymphocytes undergo apoptosis, so it coincides with lymphopenia. May also be secondary to a superimposed bacterial infection"],
      ["**Thrombocytopenia**", "Normal or slightly high in mild disease, low in severe. Over fivefold higher risk of severe disease, in a meta-analysis of 1,779 patients"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "table", title: "COVID-19 coagulopathy vs acute DIC", head: ["Feature", "COVID-19", "Acute DIC"], rows: [
      ["Main event (key)", "**Clotting**", "**Bleeding**"],
      ["Fibrinogen", "**High**", "**Very low**"],
      ["Platelets", "Mildly low", "Very low"],
      ["Similar to", "Chronic, compensated DIC", "Classic DIC"]
    ]},
    {t: "prose", text: "Risk is higher in old age and comorbidity (liver disease, chronic kidney disease, chronic lung disease, heart failure). **Pregnancy is itself a hypercoagulable state.**"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the virus favor clots and not bleeding? 2. Why is lymphopenia a marker of severity?", answer: "1. Inflammation raises fibrinogen, vWF and PAI-1 while platelets are only mildly used, so clots form and stay. 2. It shows a high viral effect and loss of the T cells that would switch the inflammation off."}
  ]},
  {id: "m10.2-s17", title: "XVII. COVID-19: Children, Biomarkers and Treatment", blocks: [
    {t: "table", title: "Hematologic findings in children", head: ["Group", "Finding"], rows: [
      ["Neonates and infants", "**Lymphocytosis** is the most common abnormality"],
      ["Most children", "Normal leukocyte count. The most common white cell abnormality is **leukopenia**"],
      ["Lymphopenia", "Rarer than in adults"],
      ["**MIS-C**", "Anemia and **hypercoagulability**"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "prose", text: "**Multisystem inflammatory syndrome in children (MIS-C)** is a complication of SARS-CoV-2. It has a poor prognosis if untreated. A child looks well, then deteriorates with **dengue-like symptoms**. Patients not responding to dengue treatment were screened for it."},
    {t: "table", title: "Biomarkers of severe disease", head: ["Group", "Changes"], rows: [
      ["**Hematologic**", "Lymphopenia, thrombocytopenia, neutrophilia"],
      ["**Coagulation**", "High PT, aPTT, **D-dimer** and **fibrinogen**"],
      ["**Inflammatory**", "High erythrocyte sedimentation rate (ESR), C-reactive protein (CRP), serum **ferritin**, cytokines (IL-2, IL-6, IL-8, IL-10)"],
      ["**Biochemical**", "High cardiac enzymes (troponin, creatine kinase), liver enzymes (aspartate and alanine aminotransferases), total bilirubin, blood urea nitrogen, creatinine"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "flow", title: "Algorithm for critically ill patients", nodes: [
      {t: "Confirmed by PCR", sub: "Watch breathing rate, oxygen, CBC, D-dimer, PT, aPTT, liver, kidney"},
      {t: "Prophylaxis for all critically ill", sub: "LMWH, fondaparinux or UFH"},
      {t: "Suspect VTE", sub: "Sudden worsening, instability, dead space, leg signs"},
      {t: "Confirmed VTE", sub: "Therapeutic dose"},
      {t: "3 months", sub: "Direct oral anticoagulant, watch kidney and interactions"}
    ]},
    {t: "prose", text: "**LMWH** is low molecular weight heparin, and **UFH** is unfractionated heparin."},
    {t: "table", title: "Prophylactic anticoagulation in children (PPS and PIDSP)", head: ["Item", "Details"], rows: [
      ["Who", "Hospitalized, symptomatic, with **D-dimer 5 times the upper limit** or at least one clinical risk factor for VTE, with hematology"],
      ["**Stable**", "**Enoxaparin** 0.5 to 0.75 mg/kg SC every 12 hours above 2 months (maximum 30 mg). From 18 years: 40 mg every 24 hours"],
      ["**Unstable**", "**Heparin** 10 to 15 units/kg/hour IV, no loading dose"],
      ["Absolute contraindication", "**Active bleeding**"],
      ["Relative", "Platelets below 20,000 to 50,000/uL, fibrinogen below 100 mg/dL, recent major bleeding, aspirin above 5 mg/kg/day"],
      ["Adverse effects", "Bleeding, high AST and ALT, fever, local reaction, thrombocytopenia, anemia, ecchymosis"],
      ["Treatment dose", "Only with a diagnosis of thrombosis"]
    ], noFolders: true, widths: [28, 72], pad: "snug", fromFig: "Figure No. 30"},
    {t: "prose", text: "Clinical risk factors include age above 12 years, obesity, malignancy, nephrotic syndrome, cardiac disease, splenectomy, thrombophilia, central line, ventilation, immobility, long stay, previous or family VTE, and estrogen pills."},
    {t: "table", title: "Blood products in COVID-19 DIC", head: ["Product", "When"], rows: [
      ["**Platelets**", "Active bleeding: keep **above 50 x 10⁹/L**. High risk or procedure: above 20 x 10⁹/L"],
      ["**Fresh frozen plasma (FFP)**", "Active bleeding with prolonged PT or aPTT"],
      ["**Cryoprecipitate**", "Active bleeding with severe **hypofibrinogenemia**"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "Management of DIC centers on the **underlying condition**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why cryoprecipitate and not plasma for low fibrinogen? 2. Why use heparin and not enoxaparin in an unstable child?", answer: "1. It has far more fibrinogen in a small volume, so it does not overload the child. 2. Heparin has a short half-life, can be stopped at once, and is reversed by protamine. It does not depend on the kidney."}
  ]},
  {id: "m10.2-final", title: "XVIII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["vWD: most common inherited bleeding disorder; type 1 is common, type 3 severe.", "2B has low platelets and high RIPA; no desmopressin.", "ITP: well child, petechiae after a virus, only platelets low.", "Rule out leukemia before prednisone; platelets do not help.", "Beta major: after 6 months, high HbF, transfuse above 10 g/dL, chelate at ferritin 1,000.", "Alpha genes lost: 1 silent, 2 trait, 3 HbH, 4 hydrops.", "G6PD: X-linked, low NADPH, Heinz bodies, bite cells, negative Coombs.", "Vitamin K: 1 mg IM within 6 hours; II, VII, IX, X.", "DIC: long PT and PTT, low platelets, D-dimer; COVID clots with high fibrinogen."]}
  ]}
], summary: ["## I. vWD types", "1 partial, 2 qualitative, 3 absent", "2A no large multimers, 2B binds too much", "2M normal multimers, 2N low factor VIII", "## II. vWF", "Bridge collagen to GPIb", "Dominant → 1 and 2, recessive → 3 and 2N", "## III. Picture", "Epistaxis over 10 minutes, menses 8 days", "Stress and pregnancy raise vWF", "## IV. Laboratory", "Ratio below 0.5 → type 2", "RIPA high → 2B", "## V. Treatment", "Tranexamic acid → plasminogen", "Desmopressin 0.3 mcg/kg → watch sodium", "Type 3 → concentrate", "## VI. ITP", "1 to 4 weeks after virus", "70 to 80% resolve in 6 months", "Spleen not enlarged", "## VII. Tests", "Large platelets, more megakaryocytes", "Eczema in a boy → Wiskott-Aldrich", "## VIII. ITP care", "IVIG 0.8 to 1 g/kg", "Eltrombopag → TPO agonist", "Vaccinate 14 days before splenectomy", "## IX. Thalassemia", "Excess alpha chains → ineffective erythropoiesis", "HbA2 → delta, HbF → gamma", "## X. Beta major", "Chipmunk face, hair on end", "Heart iron kills", "Deferoxamine at night", "## XI. Others", "Trait → high RBC, high HbA2", "4 genes → hydrops, Hb Bart", "## XII. G6PD", "NADPH → glutathione", "6.6% of Filipino males", "## XIII. Triggers", "Sulfa, primaquine, nitrofurantoin, moth balls, fava", "Starts in 24 to 48 hours", "Coombs negative", "## XIV. Vitamin K", "Early 24 hours → maternal drugs", "Classic 2 to 7 days → no injection", "Late 1 to 6 months → cholestasis", "## XV. DIC", "Sepsis, trauma, malignancy", "Schistocytes, D-dimer", "Treat the cause", "## XVI. COVID clotting", "ACE-2 → endothelium → cytokines", "PE most frequent", "## XVII. COVID in children", "Infants → lymphocytosis", "MIS-C → looks like dengue", "Enoxaparin stable, heparin unstable", "## Commonly confused", "Hemorrhagic disease lacks vitamin K, hemolytic disease has antibodies", "ITP has normal PT, DIC has long PT", "vWD affects both sexes, hemophilia mainly boys"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What is the most common hereditary bleeding disorder?", lvl: 1, opts: ["Von Willebrand disease", "Hemophilia A", "Hemophilia B", "Bernard-Soulier disease"], a: 0, r: "**Type 1** is the most common form. (Sec. I)", w: ["", "X-linked and rarer.", "Rarer still.", "Very rare."]},
    {q: "Which vWD type may be mistaken for mild hemophilia A?", lvl: 2, opts: ["Type 2N", "Type 2A", "Type 2B", "Type 2M"], a: 0, r: "It cannot bind **factor VIII**. (Sec. I)", w: ["", "Lacks large multimers.", "Low platelets.", "Poor platelet binding."]},
    {q: "Which platelet receptor binds vWF in adhesion?", lvl: 1, opts: ["Fc receptor", "P2Y12", "GPIb", "CD20"], a: 2, r: "**GPIIb/IIIa** is for aggregation. (Sec. II)", w: ["On macrophages.", "The ADP receptor.", "", "On B cells."]},
    {q: "Which state raises vWF and hides the disease?", lvl: 2, opts: ["Fasting", "Pregnancy", "Sleep", "Blood group O"], a: 1, r: "It is an **acute phase** protein. (Sec. III)", w: ["No such effect.", "", "No such effect.", "Has lower levels."]},
    {q: "Which laboratory finding is typical of type 2B?", lvl: 2, opts: ["Normal platelet count", "Increased RIPA", "Absent vWF antigen", "Ratio above 0.5"], a: 1, r: "With a decreased platelet count. (Sec. IV)", w: ["Seen in the other types.", "", "Type 3.", "Type 1."]},
    {q: "What serious adverse effect follows repeated desmopressin?", lvl: 1, opts: ["Hyperkalemia", "Hypocalcemia", "Hypernatremia", "Hyponatremia"], a: 3, r: "It may cause **seizure**. (Sec. V)", w: ["Not expected.", "From citrate in blood products.", "The opposite.", ""]},
    {q: "When does ITP usually appear after a viral infection?", lvl: 1, opts: ["1 to 2 days", "3 to 6 months", "1 year or more", "1 to 4 weeks"], a: 3, r: "In a **well** child. (Sec. VI)", w: ["Too soon.", "Too late.", "Too late.", ""]},
    {q: "What does the marrow show in ITP?", lvl: 1, opts: ["Fatty, empty marrow", "More than 25% lymphoblasts", "More immature megakaryocytes", "Iron-laden ring cells"], a: 2, r: "The other series are **normal**. (Sec. VII)", w: ["Aplastic anemia.", "Leukemia.", "", "Sideroblastic anemia."]},
    {q: "What is the dose of IVIG in ITP?", lvl: 1, opts: ["2 to 4 mg/kg/day", "0.8 to 1 g/kg/day", "50 to 75 mcg/kg", "5 to 10 g/kg/day"], a: 1, r: "For **1 to 2 days**. (Sec. VIII)", w: ["The range of a steroid.", "", "Anti-D.", "Too high."]},
    {q: "When is vaccination given for an elective splenectomy?", lvl: 2, opts: ["On the day of surgery", "1 day after", "1 year after", "14 days before"], a: 3, r: "The **spleen** must still be there. (Sec. VIII)", w: ["Too late to respond.", "Poor response.", "Leaves the child exposed.", ""]},
    {q: "Which chain is in excess in beta-thalassemia?", lvl: 1, opts: ["Beta", "Delta", "Alpha", "Gamma"], a: 2, r: "It precipitates in precursors. (Sec. IX)", w: ["Deficient.", "In HbA2.", "", "Raised as compensation."]},
    {q: "At what ferritin is chelation started?", lvl: 1, opts: ["100 ng/mL", "300 ng/mL", "1,000 ng/mL", "10,000 ng/mL"], a: 2, r: "With **deferoxamine**. (Sec. X)", w: ["Normal range.", "Too early.", "", "Too late."]},
    {q: "What is the main cause of death from iron overload?", lvl: 1, opts: ["Diabetes mellitus", "Cardiac failure", "Skin pigmentation", "Renal stones"], a: 1, r: "Iron in the **heart**. (Sec. X)", w: ["A complication, less often fatal.", "", "Harmless.", "Not typical."]},
    {q: "Deletion of how many alpha genes causes hydrops fetalis?", lvl: 1, opts: ["Four", "One", "Two", "Three"], a: 0, r: "With **Hb Bart**. (Sec. XI)", w: ["", "Silent.", "Trait.", "HbH disease."]},
    {q: "How is G6PD deficiency inherited?", lvl: 1, opts: ["Autosomal dominant", "Autosomal recessive", "Mitochondrial", "X-linked"], a: 3, r: "Heterozygous females resist **malaria**. (Sec. XII)", w: ["vWD type 1.", "Thalassemia.", "Not this disease.", ""]},
    {q: "Which smear finding is typical of G6PD hemolysis?", lvl: 1, opts: ["Target cells, nucleated cells", "Sickle cells, target cells", "Heinz bodies, bite cells", "Spherocytes, positive Coombs"], a: 2, r: "The **Coombs** test is negative. (Sec. XIII)", w: ["Thalassemia.", "Sickle cell disease.", "", "Immune hemolysis."]},
    {q: "What is the vitamin K dose for a 3-kg newborn?", lvl: 1, opts: ["0.3 mg IV once", "1 mg IM once", "10 mg IM once", "1 mg IM weekly"], a: 1, r: "Within **6 hours** of birth. (Sec. XIV)", w: ["IV is not for prophylaxis.", "", "Ten times too high.", "Given once."]},
    {q: "Which are the vitamin K-dependent factors?", lvl: 2, opts: ["I, V, VIII, XIII", "VIII, IX, XI, XII", "II, V, VIII, X", "II, VII, IX, X"], a: 3, r: "**Factor VII** falls first. (Sec. XIV)", w: ["Not vitamin K-dependent.", "Intrinsic pathway.", "Only two of these.", ""]},
    {q: "Which finding supports DIC over vitamin K deficiency?", lvl: 1, opts: ["Prolonged PT, prolonged PTT", "Bleeding from the gut and skin", "Low platelets, positive D-dimer", "Low levels of factor VII and IX"], a: 2, r: "VKDB has **normal** platelets. (Sec. XV)", w: ["Seen in both.", "Seen in both.", "", "Seen in both."]},
    {q: "Which finding separates COVID-19 coagulopathy from acute DIC?", lvl: 2, opts: ["High D-dimer", "Low platelets", "High fibrinogen", "Long PT"], a: 2, r: "**Clotting** predominates. (Sec. XVI)", w: ["Seen in both.", "Seen in both.", "", "May be in both."]},
    {q: "Which is an absolute contraindication to prophylactic anticoagulation?", lvl: 1, opts: ["Active bleeding", "Platelets of 45,000", "Age of 5 years", "High D-dimer"], a: 0, r: "**Low platelets** are a relative one. (Sec. XVII)", w: ["", "Relative.", "Not a contraindication.", "An indication."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 14-year-old girl has menses for 10 days since menarche and frequent nosebleeds. Her father bruises easily. Platelets and PT are normal, PTT is slightly long. What is most likely?", lvl: 3, opts: ["Von Willebrand disease", "Hemophilia A", "Chronic ITP", "Vitamin K deficiency"], a: 0, r: "Mucosal bleeding with **dominant** inheritance. (Sec. III)", w: ["", "A girl is rarely affected.", "Platelets would be low.", "PT would be long."]},
    {q: "A 10-year-old with type 3 vWD needs an emergency laparotomy. What is given?", lvl: 4, opts: ["Intranasal desmopressin spray", "Tranexamic acid mouthwash", "vWF/factor VIII concentrate", "Platelet concentrate alone"], a: 2, r: "There are no stores to release. (Sec. V)", w: ["Useless in type 3.", "For minor mucosal bleeding.", "", "Platelets are normal."]},
    {q: "A playful 4-year-old wakes up with petechiae all over, 3 weeks after a cold. Platelets are 14,000. Hemoglobin and white cells are normal, and the spleen is not felt. What is the mechanism?", lvl: 3, opts: ["Marrow replaced by blasts", "Antibody-coated platelets removed", "Consumption of clotting factors", "Deficient platelet GPIIb/IIIa"], a: 1, r: "By **splenic macrophages**. (Sec. VI)", w: ["Leukemia affects other lines.", "", "DIC, in a sick child.", "Count is normal in Glanzmann."]},
    {q: "A child with ITP and platelets of 9,000 is given a unit of platelets. An hour later the count is 10,000. Why?", lvl: 3, opts: ["The unit was too old", "New platelets are destroyed too", "The marrow stopped working", "The bleeding used them all up"], a: 1, r: "The same **autoantibody** coats them. (Sec. VIII)", w: ["Would not explain it alone.", "", "It is normal in ITP.", "Bleeding was not severe."]},
    {q: "A 9-month-old from Pampanga is pale with a large spleen. Hemoglobin is 5, with target cells and nucleated red cells. Which electrophoresis result do you expect?", lvl: 3, opts: ["High HbS", "Normal pattern", "Only Hb Bart", "Very high HbF"], a: 3, r: "**Beta-thalassemia major**. (Sec. X)", w: ["Sickle cell disease.", "Alpha trait.", "Fetal, 4 genes lost.", ""]},
    {q: "A healthy 6-year-old has MCV 64, hemoglobin 11, RBC 5.8 million and normal ferritin. What do you advise?", lvl: 4, opts: ["Give iron for 3 months", "Transfuse red cells monthly", "Schedule a splenectomy", "Counsel as carrier, no iron"], a: 3, r: "**Thalassemia trait** needs genetic counseling only. (Sec. XI)", w: ["Ferritin is normal.", "For major.", "Not needed.", ""]},
    {q: "A 5-year-old boy was given cotrimoxazole for a urinary infection. Two days later he is pale, jaundiced, with tea-colored urine. Coombs is negative. What is the cause?", lvl: 3, opts: ["Autoimmune hemolysis", "Acute viral hepatitis", "Oxidant hemolysis", "Glomerulonephritis"], a: 2, r: "Low NADPH in G6PD deficiency. (Sec. XIII)", w: ["Coombs would be positive.", "No anemia this sudden.", "", "No jaundice."]},
    {q: "A 6-week-old exclusively breastfed infant has a seizure and bulging fontanel. The stools are pale. PT is very long, platelets normal. What is the underlying problem?", lvl: 3, opts: ["Cholestasis", "Maternal phenytoin use", "Factor VIII deficiency", "Neonatal sepsis with DIC"], a: 0, r: "**Late** vitamin K deficiency bleeding. (Sec. XIV)", w: ["", "Early form, first day.", "PT would be normal.", "Platelets would be low."]},
    {q: "A 2-year-old with meningococcemia bleeds from the IV sites and has black fingertips. Platelets are 25,000 and PT and PTT are long. What is the priority?", lvl: 4, opts: ["Treat sepsis and shock", "Give vitamin K and wait", "Start warfarin", "Do a splenectomy"], a: 0, r: "DIC stops only if the **trigger** is reversed. (Sec. XV)", w: ["", "Not the cause.", "Worsens bleeding.", "No role."]},
    {q: "An 8-year-old, treated as dengue, has fever for 5 days, rash, red eyes and shock with high ferritin and D-dimer. COVID-19 occurred at home 4 weeks ago. What must be considered?", lvl: 3, opts: ["Chronic ITP", "G6PD crisis", "MIS-C", "Hemophilia A"], a: 2, r: "It mimics dengue. (Sec. XVII)", w: ["No shock or fever.", "No hemolysis.", "", "No joint bleeding."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A man with type 3 vWD marries an unaffected non-carrier. What will their children be?", lvl: 3, opts: ["Half affected", "A quarter affected", "All carriers", "All mildly affected"], a: 2, r: "Pattern: recessive cross. No child has the disease. (Sec. II)", w: ["If one parent has dominant vWD.", "If both are carriers.", "", "If a parent has severe type 1."]},
    {q: "What is the IV dose of desmopressin for a 20-kg child?", lvl: 3, opts: ["60 mcg", "6 mcg", "150 mcg", "0.6 mcg"], a: 1, r: "Pattern: calculation. 0.3 x 20. (Sec. V)", w: ["Ten times too high.", "", "The nasal dose below 30 kg.", "Ten times too low."]},
    {q: "All findings fit ITP EXCEPT:", lvl: 3, opts: ["Large platelets on smear", "Normal white cell count", "Recent viral infection", "Marked splenomegaly"], a: 3, r: "Pattern: NOT item. Suspect leukemia or hypersplenism. (Sec. VII)", w: ["Fast turnover.", "Expected.", "Expected.", ""]},
    {q: "Two parents have thalassemia minor. What is the chance that a healthy-looking (not major) child is a carrier?", lvl: 3, opts: ["1/2", "1/4", "3/4", "2/3"], a: 3, r: "Pattern: conditional chance. Of 3 non-major children, 2 are carriers. (Sec. IX)", w: ["Among all children.", "Chance of major or of normal.", "Chance of not having major.", ""]},
    {q: "In the UP-PGH study, 17 of 102 jaundiced neonates had G6PD deficiency. How does this compare with 6.6% of males?", lvl: 3, opts: ["About equal", "About 2.5 times higher", "About 10 times higher", "About half"], a: 1, r: "Pattern: ratio. 16.7 / 6.6. (Sec. XII)", w: ["16.7 against 6.6.", "", "Would need 66%.", "The reverse."]},
    {q: "The G6PD assay of a boy in a hemolytic crisis is normal. What is the best next step?", lvl: 4, opts: ["Exclude the disease for good", "Repeat after 2 to 3 months", "Challenge with primaquine", "Do a bone marrow study"], a: 1, r: "Pattern: false negative. **Reticulocytes** have more enzyme. (Sec. XIII)", w: ["The result may be false.", "", "Dangerous.", "Not needed."]},
    {q: "Serial patient: Baby Lia weighs 1,200 g at birth. What vitamin K dose is correct?", lvl: 3, opts: ["1 mg IM", "0.36 to 0.6 mg IV", "1.2 to 2.4 mg IM", "0.36 to 0.6 mg IM"], a: 3, r: "Pattern: calculation. **0.3 to 0.5 mg/kg** x 1.2. (Sec. XIV)", w: ["Above 1,500 g.", "A single IV dose is not advised.", "Used 1 to 2 mg/kg.", ""]},
    {q: "Lia's mother refused the injection. Lia, now 4 days old and breastfed, has bloody stools. Which form is this?", lvl: 4, opts: ["Early", "Late", "Hemolytic disease", "Classic"], a: 3, r: "Pattern: age to form. **2 to 7 days**. (Sec. XIV)", w: ["First 24 hours.", "1 to 6 months.", "Causes jaundice, not bleeding.", ""]},
    {q: "Which laboratory set belongs to DIC?", lvl: 3, opts: ["Low platelets, normal PT and PTT", "Normal platelets, long PT and PTT", "Low platelets, long PT, long PTT", "Normal platelets, normal PT, long PTT"], a: 2, r: "Pattern: series item. **ITP** has only low platelets. (Sec. XV)", w: ["ITP.", "VKDB.", "", "Hemophilia."]},
    {q: "A 10-kg stable infant with COVID-19 qualifies for prophylaxis. What is the enoxaparin dose at 0.5 mg/kg?", lvl: 4, opts: ["5 mg every 12 hours", "40 mg every 24 hours", "30 mg every 12 hours", "5 mg every 24 hours"], a: 0, r: "Pattern: calculation. 0.5 x 10. (Sec. XVII)", w: ["", "From 18 years.", "The maximum dose.", "Wrong interval."]}
  ]}
], match: [
  {id: "m10.2-match1", title: "Receptor or factor and disease", left: "Defect", right: "Disease", pairs: [
    ["GPIb on platelets", "Bernard-Soulier disease"],
    ["GPIIb/IIIa", "Glanzmann thrombasthenia"],
    ["von Willebrand factor", "vWD"],
    ["Factor VIII gene", "Hemophilia A"],
    ["ADAMTS13", "TTP"]
  ], extra: ["G6PD deficiency"]},
  {id: "m10.2-match2", title: "Hemoglobin and chains", left: "Hemoglobin", right: "Chains", pairs: [
    ["HbA", "Two alpha, two beta"],
    ["HbA2", "Two alpha, two delta"],
    ["HbF", "Two alpha, two gamma"],
    ["Hb Bart", "Four gamma"],
    ["HbH", "Four beta"]
  ], extra: ["Four alpha"]},
  {id: "m10.2-match3", title: "Drug and target", left: "Drug", right: "Target", pairs: [
    ["Tranexamic acid", "Plasminogen"],
    ["Desmopressin", "Endothelial vWF stores"],
    ["Eltrombopag", "Thrombopoietin receptor"],
    ["Rituximab", "CD20 on B cells"],
    ["Deferoxamine", "Iron"]
  ], extra: ["Vitamin K"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m10.2", value: {title: "M10.2 · Hematology 2", tables: [
  {title: "vWD at a glance", head: ["Type", "Key"], rows: [
    ["1", "Partial, common"],
    ["2A", "No large multimers"],
    ["2B", "Low platelets"],
    ["2M", "Normal multimers"],
    ["2N", "Low factor VIII"],
    ["3", "Absent"]
  ]},
  {title: "Alpha genes", head: ["Deleted", "Result"], rows: [
    ["1", "Silent"],
    ["2", "Trait"],
    ["3", "HbH"],
    ["4", "Hydrops"]
  ]},
  {title: "Vitamin K bleeding", head: ["Form", "Age", "Cause"], rows: [
    ["Early", "0 to 24 hours", "Maternal drugs"],
    ["Classic", "2 to 7 days", "No vitamin K, breast milk"],
    ["Late", "1 to 6 months", "Cholestasis"]
  ]},
  {title: "Laboratory pattern", head: ["Disease", "Platelets", "PT", "PTT"], rows: [
    ["ITP", "Low", "Normal", "Normal"],
    ["vWD", "Normal", "Normal", "Normal or long"],
    ["Hemophilia", "Normal", "Normal", "Long"],
    ["VKDB", "Normal", "Long", "Long"],
    ["DIC", "Low", "Long", "Long"]
  ]},
  {title: "G6PD triggers", head: ["Group", "Example"], rows: [
    ["Antibiotic", "Sulfonamide, nitrofurantoin"],
    ["Antimalarial", "Primaquine"],
    ["Chemical", "Naphthalene"],
    ["Food", "Fava beans"],
    ["Illness", "Viral infection"]
  ]},
  {title: "Numbers", head: ["Item", "Value"], rows: [
    ["vWF for diagnosis", "Below 30 IU/dL"],
    ["Desmopressin", "0.3 mcg/kg"],
    ["Transfusion goal in thalassemia", "Above 10 g/dL"],
    ["Start chelation", "Ferritin 1,000"],
    ["Vitamin K", "1 mg IM"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
