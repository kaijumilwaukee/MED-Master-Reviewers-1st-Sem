/* PHARM20 1st Sem Prelims · M4 Pharmacokinetics
   Source: our batch's trans (Dr. Brian Tiopengco, July 9, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m3", module:
{
  id: "m4",
  short: "M4 · Pharmacokinetics",
  meta: "Module 4 · Dr. Brian Tiopengco · July 9, 2026",
  look: "vivid",
  sections: [
    {
      id: "m4-s1",
      title: "I. Pharmacokinetics and Its Component Processes",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Brian Tiopengco, and Vanderah, T. W. (Ed.). (2024). Katzung's Basic & Clinical Pharmacology (16th ed.). McGraw Hill. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}. Figures keep the numbers the trans prints. The trans uses the label Figure No. 8 twice: for the routes diagram (Section II) and for the typed first-order vs zero-order table (Section VII). The post-lecture data tables and the Batch 2028 half-life table carry no number."},
        {t:"prose", text:"**Pharmacokinetics (PK)** comes from \"**pharmakon**\" (drugs) and \"**kinesis**\" (movement). It is the movement of drugs in the body and what the body does to the drug as it enters the site of administration."},
        {t:"list", items:[
          "Study of the time course of drug **Absorption**, **Distribution**, **Metabolism** and **Excretion** (**ADME**).",
          "==\"What the body does to the drug\"==.",
          "**Clinical pharmacokinetics**: application of pharmacokinetic principles to the safe and effective therapeutic management of drugs in an individual patient."
        ]},
        {t:"figure", slot:"m4-f1", label:"Figure 1", caption:"The ADME process.", describes:"Drug administration splits into oral and intravenous. Oral drugs pass through absorption (gastrointestinal transport, gastrointestinal metabolism, hepatic first-pass effect) before distribution; IV drugs go straight to distribution (intravascular space, extravascular space, protein binding). Metabolism (liver, Phase I and Phase II) follows, then excretion: biliary (fecal), intestinal, and renal (glomerular filtration, tubular secretion, tubular reabsorption)."},
        {t:"table", title:"Component processes", head:["Process","Trans definition","Note"], rows:[
          ["**Absorption**","Entry of the drug into the plasma from the site of administration to the site where the drug is actually measured","Most of the time in the systemic circulation"],
          ["**Distribution**","Movement of drug from administration to tissues, either interstitial or intracellular fluids",""],
          ["**Metabolism**","Biotransformation by the liver or other tissues",""],
          ["**Excretion**","Drugs and metabolites in the urine, feces and bile","Very important, since without it, it can lead to **bioaccumulation**"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans defines metabolism as biotransformation by the liver \"of\" other tissues; the intended wording is liver **or** other tissues."},
        {t:"head", text:"Objectives of pharmacokinetics"},
        {t:"list", items:[
          "The **prediction of therapeutic doses** and a suitable regimen. There should be a basis or computation for the drug you give to your patients.",
          "The adjustment of the individual **drug dosage form** for optimal efficacy and safety.",
          "The **correlation between the therapeutic blood concentration** of the drug and its pharmacologic effects. At a certain drug concentration, it can predict whether there would be a therapeutic effect or a toxic effect.",
          "Using pharmacokinetic parameters, clinicians can design an optimal drug regimen: the ==route of administration, the dose, the frequency and the duration== of treatment."
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M1 Introduction to Pharmacology introduced pharmacokinetics versus pharmacodynamics and membrane transport; M5 Pharmacodynamics covers \"what the drug does to the body\"; M6 Biotransformation expands the metabolism section here."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is excretion called very important in the trans? 2. Why does pharmacokinetics matter when choosing a dose?", answer:"1. Without excretion, the drug can bioaccumulate. 2. It gives the basis or computation for the dose, the frequency, the route and the duration, and links the blood concentration to a therapeutic or toxic effect."}
      ]
    },
    {
      id: "m4-s2",
      title: "II. Absorption and Routes of Administration",
      blocks: [
        {t:"prose", text:"**Absorption** is the process by which the ==unchanged drug== proceeds from the site of administration to the site of measurement (**plasma**)."},
        {t:"head", text:"Factors that influence absorption"},
        {t:"list", items:[
          "**Physical state** of the drug (e.g. tablet).",
          "**Route of administration**.",
          "**Blood flow** to the absorption site (factors affecting GI absorption).",
          "**Total surface area** available (factors affecting GI absorption).",
          "**Contact time** at the absorption surface (factors affecting GI absorption).",
          "Expression of **permeability glycoprotein** (P-glycoprotein, P-gp, Pgp)."
        ]},
        {t:"head", text:"Physical state"},
        {t:"list", items:[
          "Solid dosage form, solution, or suspension.",
          "Drug in product → (**Dissolution**) → Drug in solution → (**Absorption**) → Absorbed drug.",
          "Fastest to slowest absorption: ==Solution/liquid > Suspension > Solid forms==.",
          "A drug in solid dosage form needs to undergo **disintegration** into smaller components (still not readily absorbable in its disintegrated form). It needs to undergo further **dissolution**."
        ]},
        {t:"head", text:"Route of administration"},
        {t:"prose", text:"The route is determined by the properties of the drug (water or lipid soluble) and by the therapeutic objectives (rapid onset, need for long-term treatment, restriction of delivery to a local site)."},
        {t:"figure", slot:"m4-f2", label:"Figure 2", caption:"Route of drug delivery.", describes:"A mind map of routes of drug delivery: intravenous (100% bioavailability), intramuscular, subcutaneous, oral (portal circulation to the liver, 50% first-pass metabolism), rectal (50% first-pass), sublingual (rapid, no first-pass), inhalation (rapid, targeted), intrathecal (CSF), topical (local effect), transdermal (sustained effect)."},
        {t:"head", text:"1. Enteral route (oral)"},
        {t:"list", items:[
          "Most common method.",
          "Safest, most convenient.",
          "Most economical.",
          "Limitations: **limited absorption**, **emesis**, digestive enzymes and low gastric pH, presence of food and other drugs in the GIT.",
          "**First-pass effect**: metabolism of a drug prior to the drug being distributed and prior to the drug exerting its specific action."
        ]},
        {t:"figure", slot:"m4-f3", label:"Figure 3", caption:"Oral route.", describes:"Three photos: oral administration (the dosage form is placed in the mouth and swallowed), sublingual administration (the dosage form is placed under the tongue) and buccal administration (the dosage form is placed between the cheek and gum)."},
        {t:"head", text:"Factors affecting GI absorption"},
        {t:"table", title:"Factors affecting GI absorption", head:["Factor","What the trans says"], rows:[
          ["**Surface area for absorption**","With a surface rich in brush borders containing **microvilli**, the intestine has a surface area about `1000`-fold that of the stomach, making absorption across the intestine more efficient. Microvilli increase the surface area, so absorption is greater than in the stomach."],
          ["**Blood flow to the site**","The intestine receives much more blood flow than the stomach, so absorption from the intestine is favored. The majority of absorption occurs in the **small intestine** because its anatomy confers greater absorption capacity."],
          ["**Contact time at the absorption surface**","Depends on gastric motility. Faster motility = less absorption (less contact time), e.g. a patient with diarrhea, `4-10x` bowel movements a day, gets a lesser effect from oral medication. Slow gastric emptying = less absorption: drugs stay longer in the stomach, so there is less time to absorb in the small intestine, and drug-drug or drug-food interaction may inactivate the drug due to gastric secretions."],
          ["**Physical state of the drug**","See the physical state list above."],
          ["**Concentration at the site of absorption**","Listed by the trans without further text."]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Which of the following anatomical areas has the greater absorption capacity? {OT}", answer:"Small intestine.", rationale:"It has a greater absorption rate than the stomach because of the greater surface area brought about by the presence of **microvilli** across the lining epithelium."},
        {t:"head", text:"2. Sublingual and 3. buccal administration"},
        {t:"table", title:"Sublingual vs buccal", head:["Route","Site","Advantage"], rows:[
          ["**Sublingual**","Under the tongue; the drug diffuses into the capillary network and enters the systemic circulation directly","Bypasses hepatic metabolism and digestive enzymes, so less drug-to-drug or drug-to-food interaction"],
          ["**Buccal**","Between the cheek and gum","Faster absorption, bypasses hepatic metabolism and digestive enzymes"]
        ]},
        {t:"list", items:["Advantages of sublingual and buccal administration: ease of administration, rapid absorption, ==no first-pass effect==."]},
        {t:"head", text:"4. Rectal route"},
        {t:"list", items:[
          "Irregular and incomplete absorption.",
          "Can cause irritation of the rectal mucosa.",
          "Inconvenient.",
          "`50%` of the drug bypasses the liver, reducing hepatic first-pass metabolism (depends on where you administer the drug)."
        ]},
        {t:"figure", slot:"m4-f4", label:"Figure 4", caption:"Drainage of the rectum.", describes:"Venous drainage of the rectum: the superior rectal vein drains to the inferior mesenteric vein and the portal system; the middle and inferior rectal veins drain to the internal iliac and internal pudendal veins and on to the inferior vena cava."},
        {t:"case", label:"Question", kind:"question", prompt:"What is the drainage of the proximal third of the rectum, and of the distal third? {OT}", answer:"Proximal third: superior rectal → inferior mesenteric → portal veins → liver. Distal third: inferior rectal → internal pudendal → internal iliac → common iliac → inferior vena cava → right atrium."},
        {t:"list", items:[
          "Drugs administered in the ==upper one-third== of the rectum may undergo first-pass metabolism because they drain into the portal vein and pass through the liver first.",
          "This can reduce the amount of drug reaching the systemic circulation.",
          "To bypass first-pass metabolism, administer the drug in the ==lower one-third== of the rectum, which drains directly into the systemic circulation."
        ]},
        {t:"head", text:"Hepatic first-pass metabolism"},
        {t:"list", items:[
          "When a drug is absorbed from the GI tract, it enters the **portal circulation** before entering the systemic circulation.",
          "If the drug is rapidly metabolized in the **liver or gut wall** during this initial passage, the amount of unchanged drug entering the systemic circulation is decreased.",
          "Only a small amount of the drug gets into the systemic circulation.",
          "For example, if `500mg` of the drug undergoes hepatic metabolism, then less than `100%` of the drug is available for distribution into the systemic circulation."
        ]},
        {t:"figure", slot:"m4-f5", label:"Figure 5", caption:"Hepatic first-pass metabolism.", describes:"A drug swallowed passes from the gut through the portal vein into the liver, where part is metabolized; a smaller amount continues into the systemic circulation, shown as reduced bioavailability."},
        {t:"head", text:"5. Parenteral route"},
        {t:"list", items:[
          "Administration directly into the systemic circulation.",
          "Used for drugs that are **poorly absorbed** from the GI tract, **unstable** in the GI tract, or for patients **unable to take oral medications**.",
          "Rapid onset of action.",
          "==Highest bioavailability==.",
          "No first-pass effect. Provides the most control over the actual dose of the drug.",
          "The amount of drug administered is the same amount that reaches the systemic circulation. {OT}"
        ]},
        {t:"table", title:"Parenteral routes", head:["Route","Points in the trans"], rows:[
          ["**Intravenous (IV)**","Most common parenteral route. Rapid onset. Administers the drug directly into the systemic circulation. Maximum degree of control over the amount of drug delivered, gives the most accurate dose. Better control: to stop, just stop the infusion pump."],
          ["**Intramuscular (IM)**","Injected into the muscles. **Aqueous solution** = rapidly absorbed. **Depot preparations** = slow absorption, used for longer duration of effect."],
          ["**Subcutaneous (SC, SQ)**","Absorption via **simple diffusion**, slower than IV. Provides constant, slow and sustained effects. Examples: **insulin**, vaccines (e.g. **MMR vaccine**)."]
        ]},
        {t:"figure", slot:"m4-f12", label:"Figure 12", caption:"Administration of parenteral medications.", describes:"Needle angles for injections: intramuscular at 90°, subcutaneous at 45°, intravenous at 25°, intradermal at 10° to 15°, shown against the layers epidermis, dermis, subcutaneous tissue and muscle."},
        {t:"head", text:"6. to 10. Other routes"},
        {t:"table", title:"Inhalational, intrathecal, topical and transdermal routes", head:["Route","Points in the trans","Example"], rows:[
          ["**Oral inhalational**","Rapid delivery across the large surface area of the mucous membrane of the respiratory tract and pulmonary epithelium. Rapid onset. Effective and convenient for patients with respiratory disorders because the drug goes directly to the organ that needs it.","**Salbutamol**"],
          ["**Nasal inhalational**","Administration of drug directly into the nose.","**Oxymetazoline**"],
          ["**Intrathecal / intraventricular**","Administration of drug directly into the **CSF**.","Anesthetic agents, epidural, spinal anesthesia"],
          ["**Topical**","Used when a local effect is desired. Some topical medications get absorbed into the systemic circulation and may produce systemic effects and systemic toxicity.",""],
          ["**Transdermal**","Application of drugs to the skin via a transdermal patch. Rate of absorption depends on the physical characteristics of the skin at the site and the lipid solubility of the drug. Used for **sustained delivery**. Common for pain medications and anti-inflammatories.","**Salonpas**"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4-f6", label:"Figure 6", caption:"Oral inhalational.", describes:"An inhaler delivering drug to the airways and lungs, with the drug crossing the alveolar epithelium into the blood."},
          {slot:"m4-f8", label:"Figure 8", caption:"Different medicament administration routes.", describes:"A block diagram: oral and rectal routes pass the gut and liver before the central blood compartment; IV, IM, SC, inhalation (lungs) and transdermal routes enter the blood more directly; the blood supplies the tissues and heart."}
        ]},
        {t:"figtext", fig:{slot:"m4-f7", label:"Figure 7", caption:"Diagram of TTDS (transdermal therapeutic delivery system).", describes:"Cross-section of a patch from top to bottom: backing, reservoir of drug, microporous membrane, contact adhesive, then the stratum corneum, epidermis and dermis with capillaries taking up the drug."}, head:"Transdermal patch parts", paras:["A **backing** and a **reservoir** inside, a **microporous membrane**, and a **contact adhesive** applied directly to the stratum corneum.","Issues: presence of **hair**, **oil** in the area and **particles** on the skin may hinder absorption across that area."]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does diarrhea reduce the effect of an oral drug? 2. Why is a suppository better placed in the lower third of the rectum? 3. Why do sublingual drugs avoid first-pass metabolism?", answer:"1. Faster motility shortens contact time at the absorption surface. 2. The lower third drains through the inferior rectal veins to the systemic circulation, not to the portal vein and liver. 3. They diffuse into the capillary network under the tongue and enter the systemic circulation directly."}
      ]
    },
    {
      id: "m4-s3",
      title: "III. P-Glycoprotein and Mechanisms of Absorption",
      blocks: [
        {t:"head", text:"Expression of P-glycoprotein"},
        {t:"list", items:[
          "**P-glycoprotein** is a transmembrane transporter protein responsible for transporting various molecules, including drugs, across cell membranes.",
          "It is expressed in tissues throughout the body: the **liver, kidneys, placenta, intestines, brain capillaries**, and is involved in transporting drugs from tissues to blood.",
          "Thus, in areas of high expression, ==P-glycoprotein reduces drug absorption==."
        ]},
        {t:"head", text:"Mechanisms of absorption (Table 1)"},
        {t:"table", title:"Table 1 · Mechanisms of absorption", head:["Mechanism","Gradient and energy","Other features"], rows:[
          ["**Passive diffusion**","Concentration gradient across a membrane, high to low","Not saturable. Low structural specificity."],
          ["**Facilitated diffusion**","Across a concentration gradient. Does not require energy","Specialised transmembrane carrier proteins that facilitate the passage of large molecules. Can be saturated. Inhibited by compounds that compete for the carrier."],
          ["**Active transport**","Against the concentration gradient. Energy-dependent, driven by the hydrolysis of ATP","Specific proteins that span the membrane. Saturable. Selective and may be competitively inhibited by other cotransport substances."],
          ["**Endocytosis and exocytosis**","Engulfment of a drug by the cell membrane and transport into the cell by pinching off the drug-filled vesicle","**Vitamin B12** is transported across the gut wall by endocytosis. **Neurotransmitters** are stored in intracellular vesicles in the nerve terminal and released by exocytosis."]
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M1 Section V covers the same transport mechanisms with the Fick's law and aqueous diffusion detail; M7 Introduction to ANS returns to vesicle release of neurotransmitters."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can facilitated diffusion and active transport be saturated, while passive diffusion cannot? 2. Why does high P-gp expression in the gut lower absorption?", answer:"1. Both depend on a limited number of carrier proteins; passive diffusion uses no carrier. 2. P-gp transports drug back out of the cells, opposing entry, so less drug is absorbed."}
      ]
    },
    {
      id: "m4-s4",
      title: "IV. Bioavailability",
      blocks: [
        {t:"list", items:[
          "**Bioavailability**: fraction of ==unchanged drug== reaching the systemic circulation following administration by any route.",
          "It reflects the **rate and extent** of absorption.",
          "For an IV dose, bioavailability is assumed to be equal to **unity**.",
          "For orally administered drugs, bioavailability may be less than `100%` because of incomplete extent of absorption across the gut wall and first-pass elimination by the liver."
        ]},
        {t:"head", text:"Determination of bioavailability"},
        {t:"list", items:[
          "By plotting the plasma concentrations of the drug versus time, the **area under the curve (AUC)** can be measured.",
          "Bioavailability = ratio of the AUC following a route of administration to the AUC following IV administration. It compares plasma levels of a drug after a particular route with the levels achieved by the IV route.",
          "The total AUC reflects the ==extent of absorption== of the drug. {MK}",
          "IV = `100%` of drug enters the systemic circulation. {MK}",
          "Oral = only part (`5` to less than `100%`) of the drug reaches the plasma. {MK}"
        ]},
        {t:"table", title:"Dr. Tiopengco on the IV and oral curves", head:["Route","Explanation"], rows:[
          ["**IV**","Whatever drug is given, oral or parenteral, you always compare it with the IV, because whatever drug you inject reaches the systemic circulation. Right after IV administration the concentration is high (`100%`); as time passes, part of the drug is metabolised and eliminated."],
          ["**Oral**","It takes some time before the plasma level rises because of disintegration, dissolution, absorption across the lining epithelium and other factors that influence the amount and extent of absorption (blood flow, area available for absorption, first-pass hepatic metabolism). Thus, you expect a lower AUC."]
        ]},
        {t:"figure", slot:"m4-f9", label:"Figure 9", caption:"Determination of bioavailability.", describes:"Plasma concentration of drug versus time after an IV injection and after oral administration. The IV curve starts high and falls; the oral curve rises then falls. Bioavailability = (AUC oral / AUC injected) x 100. The oral AUC represents the extent of absorption following the oral and IV route."},
        {t:"head", text:"Types of bioavailability (Table 2)"},
        {t:"prose", text:"Dr. Tiopengco: distinguish the ==types of bioavailability== and the route of administration as part of the exam."},
        {t:"table", title:"Table 2 · Absolute vs relative bioavailability", head:["Type","Comparison","When used"], rows:[
          ["**Absolute bioavailability**","Bioavailability after an extravascular administration compared to IV administration, which by definition has `100%`","When you have data for the IV route. If your reference is the IV data, you are computing for the absolute bioavailability. {MK}"],
          ["**Relative bioavailability**","Compares different dosage forms, routes of administration, or conditions affecting bioavailability {MK}","When there are no IV data. E.g. tablet vs capsule, tablet vs elixir, capsule vs suspension, transdermal vs oral"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4-f10", label:"Figure 10", caption:"Absolute bioavailability. {MK}", describes:"Plasma concentration curves for the same dose given IV and orally. F = (AUC oral x Dose IV) / (AUC IV x Dose oral). The oral (extravascular) AUC is compared with the IV AUC, which is 100%."},
          {slot:"m4-f11", label:"Figure 11", caption:"Relative bioavailability.", describes:"Plasma concentration curves of two non-IV formulations, A and B. Relative F = (AUC A x Dose B) / (AUC B x Dose A) x 100, with no IV reference."}
        ]},
        {t:"head", text:"Route, bioavailability and characteristics (Table 3)"},
        {t:"table", title:"Table 3 · Summary of route of administration, bioavailability and general characteristics {MK}", head:["Route","Bioavailability (%)","Characteristics"], rows:[
          ["**Intravenous (IV)**","`100`","Most rapid onset"],
          ["**Transdermal**","`80 - 100`","Usually very slow absorption; used for lack of first-pass effect"],
          ["**Intramuscular (IM)**","`75 - <100`","Large volumes often feasible; may be painful"],
          ["**Subcutaneous (SC)**","`75 - 100`","Smaller volume than IM; may be painful; slower onset; has wide range"],
          ["**Rectal**","`30 - <100`","Less first-pass effect than oral"],
          ["**Oral (PO)**","`5 - <100`","Most convenient; first-pass effect may be significant; has wide range"]
        ]},
        {t:"head", text:"Factors that influence bioavailability (Table 4)"},
        {t:"table", title:"Table 4 · Factors that influence bioavailability", head:["Factor","What the trans says"], rows:[
          ["**First-pass hepatic metabolism**","The fraction of orally administered drug that passes through the gut lumen and gut wall is taken via the hepatic portal vein to the liver, where metabolism by enzymes may take place. {MK}"],
          ["**Solubility of the drug**","Imbalance in polarity causes poor bioavailability. Too **hydrophilic** = poorly absorbed, cannot cross the lipid bilayer. Too **lipophilic** = poorly absorbed, insoluble in aqueous body fluid."],
          ["**Chemical instability**","Involves drug-to-drug interaction, or digestive enzymes may inactivate the drug or interact with it even before it is absorbed across the intestinal lining. Some drugs are unstable in gastric pH (e.g. **Pen G**), while some are destroyed in the GIT by degradative enzymes (e.g. **insulin**)."],
          ["**Nature of drug formulation**","**Particle size**, **salt form** (ester, amide, etc.), **polymorphism** (amorphous or crystalline), **enteric coating** (extended release, sustained release, etc.) and **excipients** influence the ease of dissolution and so the rate of absorption across the GIT. Key terms: disintegration and dissolution, because it is the drug in solution that is actually absorbed."]
        ]},
        {t:"prose", text:"Dr. Tiopengco: **iron** is absorbed most efficiently in an acidic gastric environment. This is why physicians advise taking iron supplements on an empty stomach or with **ascorbic acid**, which lowers gastric pH. In such an environment, **ferrous sulfate** is absorbed more effectively."},
        {t:"head", text:"Bioequivalence"},
        {t:"list", items:[
          "Two pharmaceutically equivalent drug products are **bioequivalent** when the ==rates and extents of bioavailability== of the active ingredient are not significantly different under suitable and identical test conditions.",
          "Always consider the bioavailability of different preparations when prescribing. Make sure that they are bioequivalent.",
          "Compare the bioavailability of the **\"me-too\" drug** to that of the **innovator drug**: there should be no statistically significant difference.",
          "Being pharmaceutically equivalent does not make drugs automatically bioequivalent. **Pharmaceutical equivalence** only deals with the physical characteristics of the drug."
        ]},
        {t:"columns", head:["Drugs that may require a tighter limit on permissible difference in bioavailability","Low oral bioavailability may be due to"], cols:[
          ["Narrow margin of safety","Known serious dose-related toxicity","Steep dose-response curve","Non-linear pharmacokinetics within the therapeutic dosage range"],
          ["Poor absorption","Poorly formulated dosage form that fails to disintegrate and dissolve in GIT fluids","Interaction between drugs in the GIT","Metabolism of drugs in the GIT","Hepatic extraction","Competing reactions"]
        ]},
        {t:"ai", title:"Foundation: reading an AUC calculation", items:[
          {p:"From the trans: absolute bioavailability compares an extravascular AUC with the IV AUC, and relative bioavailability compares two non-IV products. The rest of this box is an AI walk-through of the arithmetic."},
          {p:"AUC is proportional to dose, so the two AUCs must be put on the same dose before they are compared. Divide each AUC by its own dose, then take the ratio: F = (AUC oral / Dose oral) ÷ (AUC IV / Dose IV). If the doses are equal, F is simply AUC oral ÷ AUC IV."},
          {p:"Worked with the trans's post-lecture data: oral solution `200 mg` gives AUC `80`, IV bolus `50 mg` gives AUC `40`. Per mg, the solution gives `0.4` and the IV gives `0.8`, so F = `0.4 ÷ 0.8` = `50%`."},
          {trick:"Same dose, same footing: always correct each AUC for its dose before dividing.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is IV the reference for absolute bioavailability? 2. Why are a generic and an innovator product with the same tablet strength not automatically interchangeable? 3. Why is iron taken with ascorbic acid?", answer:"1. All of an IV dose reaches the systemic circulation, so its bioavailability is unity (`100%`). 2. Pharmaceutical equivalence covers only physical characteristics; bioequivalence needs the rate and extent of bioavailability to be not significantly different. 3. Ascorbic acid lowers gastric pH, and iron (ferrous sulfate) is absorbed best in an acidic environment."}
      ]
    },
    {
      id: "m4-s5",
      title: "V. Distribution",
      blocks: [
        {t:"list", items:[
          "**Distribution**: process by which a drug ==reversibly leaves the bloodstream== and enters the interstitium (extracellular fluid) and the tissue.",
          "Remember: absorption is from the site of administration to the site of measurement, which is the plasma or the systemic circulation.",
          "Factors that influence the rate of distribution: blood flow (to the site or tissues), capillary permeability, drug binding to plasma proteins and tissues, lipophilicity, volume of distribution."
        ]},
        {t:"table", title:"Factors that influence distribution", head:["Factor","What the trans says"], rows:[
          ["**Blood flow**","Rate of blood flow to tissue capillaries varies widely. **Brain, liver, kidneys** = greater blood flow than skeletal muscle (receive most of the drug). **Adipose tissue, skin and viscera** = lower rates of blood flow (slower distribution)."],
          ["**Capillary permeability**","Determined by capillary structure and by the chemical nature of the drug."],
          ["**Binding to plasma proteins**","Reversible binding sequesters drugs in a **nondiffusible form** and slows their transfer out of the vascular compartment. A drug highly bound to plasma proteins has a low rate of distribution. **Albumin** = major carrier of ==acidic drugs==. **Alpha-1-acid glycoprotein** = major carrier of ==basic drugs==."],
          ["**Binding to tissue proteins**","Many drugs accumulate in tissues at higher concentrations than in extracellular fluids and blood. Binding to lipids, proteins, nucleic acids. Prolongs drug action. Local drug toxicity."],
          ["**Lipophilicity**","Lipophilic drugs readily move across most biologic membranes: they dissolve in the lipid membranes and penetrate the entire cell surface."]
        ]},
        {t:"list", items:[
          "Greater **tissue protein binding** capacity = greater unloading = greater distribution of the drug into the tissues.",
          "Greater **plasma protein binding** capacity = lesser unloading = lesser distribution of the drug into the tissues."
        ]},
        {t:"figure", slot:"m4-f14", label:"Figure 14", caption:"Relationship of tissue binding capacity and plasma protein binding capacity.", describes:"Three rows of blood and tissue boxes. (a) Drug stays mainly in blood: blood concentration high, VD small. (b) Drug distributes evenly: moderate blood concentration, VD medium. (c) Drug binds strongly into tissues: low blood concentration, VD very large."},
        {t:"head", text:"Volume of distribution"},
        {t:"list", items:[
          "**Volume of distribution (Vd)**: the fluid volume that is required to contain the entire drug in the body at the same concentration measured in the plasma.",
          "A **theoretical concept**: most of the time the computed volume is much larger than the actual blood volume of the patient. Average total volume of blood in a human = `5 L`.",
          "It relates the amount of drug in the body to the concentration of drug in the blood or plasma.",
          "It reflects the extent of drug movement out of the blood into the tissues."
        ]},
        {t:"prose", text:"Formula: ==Vd = Dose (mg) ÷ Plasma concentration (mg/L)==. Example: total drug in the body `1000 mg`, plasma drug concentration `50 mg/L` → Vd = `1000 ÷ 50` = `20 L`. As a theoretical concept, most of the time the answers are larger than the actual volume of the blood (`5 L`)."},
        {t:"table", title:"Terms in the Vd formula", head:["Term","Meaning"], rows:[["**Vd**","Fluid volume required to contain the drug in the body at the same concentration as the plasma; it is just a theoretical or hypothetical term {OT}"],["**Dose (mg)**","Amount of drug administered"],["**Plasma conc (mg/L)**","Measured plasma drug concentration"]]},
        {t:"figrow", figs:[
          {slot:"m4-f13", label:"Figure 13", caption:"Volume of distribution.", describes:"A blood bag holding total drug in the body = 1000 mg; plasma drug concentration = 50 mg/L; V = 1000/50 = 20 L."},
          {slot:"m4-f15", label:"Figure 15", caption:"Volume of distribution sample.", describes:"Three beakers with the same amount of drug: one with drug mostly in the fluid (small Vd), one with drug partly taken up by a sponge-like tissue, one with drug mostly bound in the tissue so the fluid concentration is low (large Vd)."}
        ]},
        {t:"table", title:"Small vs large volume of distribution", head:["Feature","Drug stays mainly in the blood (vascular compartment)","Greater tissue protein binding capacity"], rows:[
          ["Blood concentration","High","Low"],
          ["Unloading into the extravascular compartment","Less","Greater"],
          ["Amount distributed into the tissue","Low","High"],
          ["Volume of distribution","==Small==","==Large=="]
        ]},
        {t:"list", items:[
          "==Plasma concentration is inversely proportional== to the volume of distribution: the greater the plasma concentration of the drug, the lower the volume of distribution. {OT}",
          "Vd is useful in estimating the plasma concentration when a known amount of drug is in the body, or conversely, in estimating the dose required to achieve a given plasma concentration.",
          "Vd is a direct measure of the extent of distribution. It rarely, however, corresponds to a real volume.",
          "Drug distribution may be to any one or a combination of the tissues and fluids of the body.",
          "Binding to tissue components may be so great that the volume of distribution is many times greater than the total body size.",
          "The volume of distribution of **acetaminophen/paracetamol** is `67 L`, versus the blood volume of the average individual of only `5 L`."
        ]},
        {t:"table", title:"Table 5 · PK parameters for selected drugs, part 1 (see Speight & Holford, 1997)", head:["Drug","Oral bioavailability F (%)","Urinary excretion (%)","Bound in plasma (%)","Clearance (L/h/70 kg)"], rows:[
          ["**Acetaminophen**","`88`","`3`","`0`","`21`"],
          ["**Acyclovir**","`23`","`75`","`15`","`19.8`"],
          ["**Amikacin**","…","`98`","`4`","`5.46`"],
          ["**Amoxicillin**","`93`","`86`","`18`","`10.8`"],
          ["**Amphotericin**","…","`4`","`90`","`1.92`"]
        ]},
        {t:"table", title:"Table 5 · PK parameters for selected drugs, part 2", head:["Drug","Volume of distribution (L/70 kg)","Half-life (h)","Target concentration","Toxic concentration"], rows:[
          ["**Acetaminophen**","`67`","`2`","`15 mg/L`","`>300 mg/L`"],
          ["**Acyclovir**","`48`","`2.4`","…","…"],
          ["**Amikacin**","`19`","`2.3`","`10 mg/L`","…"],
          ["**Amoxicillin**","`15`","`1.7`","…","…"],
          ["**Amphotericin**","`53`","`18`","…","…"]
        ]},
        {t:"ai", title:"Foundation: why protein binding shrinks Vd", items:[
          {p:"From the trans: high plasma protein binding means less unloading and a small Vd; high tissue binding means more unloading and a large Vd. The rest of this box is an AI explanation."},
          {p:"Only free (unbound) drug crosses capillary walls. A drug held on albumin stays in the plasma, so the measured plasma concentration stays high; dividing the dose by a high concentration gives a small number. A drug that leaves the blood and binds in the tissues leaves very little behind in the plasma; dividing the same dose by a tiny concentration gives a number that can exceed the whole body volume, as with paracetamol's `67 L` against `5 L` of blood."},
          {trick:"Vd tells you where the drug hides: small Vd hides in the blood, large Vd hides in the tissues.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a highly albumin-bound drug have a low rate of distribution? 2. Why can Vd be larger than the body itself? 3. Why do brain, liver and kidneys receive most of a drug early?", answer:"1. Binding keeps the drug in a nondiffusible form inside the vascular compartment, so less unloads into the tissues. 2. Vd is theoretical: strong tissue binding leaves a very low plasma concentration, and dose ÷ low concentration gives a very large volume. 3. They have greater blood flow than skeletal muscle, adipose tissue, skin and viscera."}
      ]
    },
    {
      id: "m4-s6",
      title: "VI. Metabolism",
      blocks: [
        {t:"list", items:[
          "**Metabolism**: conversion of one chemical species to another.",
          "Metabolism of drugs and other **xenobiotics** into more **hydrophilic metabolites** is essential for their renal elimination from the body, as well as for termination of their biological and pharmacological activity."
        ]},
        {t:"figure", slot:"m4-f16", label:"Figure 16", caption:"Drug metabolism.", describes:"Drug metabolism branches into zero-order kinetics (constant amount per unit time is metabolized, rate does not increase as drug concentration increases) and first-order kinetics (constant fraction per unit time is metabolized, rate increases as drug concentration increases)."},
        {t:"table", title:"First-order vs zero-order metabolism", head:["Feature","First-order kinetics (linear)","Zero-order kinetics (nonlinear)"], rows:[
          ["Amount metabolized per unit time","Proportional to the plasma concentration of the drug","A **constant amount**, regardless of the initial or previous concentration"],
          ["What stays constant","The **fraction** removed. Mnemonic: Constant Fraction = First-Order","The **amount** removed"],
          ["Mechanism","Not saturated","Mechanism for elimination becomes **saturated**"],
          ["Clearance","Constant","Becomes variable"],
          ["Concentration over time","Falls **exponentially**; the fraction remaining at a given time is independent of the initial concentration","The rate of drug transfer or loss is constant and independent of concentration"],
          ["Doc's example","Variable elimination depending on the dose {OT}","**Ethanol**: a constant amount is eliminated regardless of its concentration {OT}"]
        ]},
        {t:"list", items:[
          "In first-order kinetics, a constant fraction is metabolized per unit time, and that time corresponds to the ==half-life== of the specific drug.",
          "Doc: in first order, expect the decline in concentration to be exponential. Example: ingest `10,000 mg`; after 1 cycle of metabolism `5000`, after another cycle `50%` of that is `2500`, then `1250`, half each time.",
          "Doc (zero order): a naive drinker taking alcohol such as Smirnoff or vodka (`40%` alcohol), whether one, two or three bottles, eliminates a constant amount, ==`13 to 15 mg` per dL per hour==. However many bottles, after 1 hour the same amount is metabolized."
        ]},
        {t:"head", text:"Reactions of metabolism"},
        {t:"list", items:[
          "The kidneys cannot efficiently eliminate **lipophilic drugs** that readily cross cell membranes and are reabsorbed in the distal convoluted tubules.",
          "Therefore, lipid-soluble agents are first metabolized into more polar substances in the liver via two general sets of reactions: **Phase I** and **Phase II**."
        ]},
        {t:"head", text:"Phase I"},
        {t:"list", items:[
          "Converts lipophilic drugs into more polar molecules by **introducing or unmasking a polar functional group** such as -OH or -NH2.",
          "Reactions: **reduction, oxidation, hydrolysis**.",
          "May increase, decrease, or have no effect on pharmacologic activity.",
          "Doc: not all Phase I metabolism yields a nontoxic metabolite. **Malathion**, already a toxic organophosphate, is converted by Phase I into **malaoxon**, ==even more toxic== than the parent drug.",
          "Doc: clinically significant conversion to an active form is used by **prodrugs**, given in the inactive form. **Enalapril**, an ACE inhibitor for hypertension, is converted to **enalaprilat**, the active metabolite responsible for its mechanism of action.",
          "Mostly catalyzed by the **microsomal mixed function oxidase system** (cytochrome P450 system): a superfamily of heme-containing isoenzymes located in most cells, but primarily in the **liver and GI tract**.",
          "`12` CYP gene families; most drug-metabolizing enzymes are in **CYP 1, 2 and 3**. ==CYP1A2, CYP3A4, CYP2C== account for `50%` of the metabolism of drugs."
        ]},
        {t:"columns", head:["CYP 450 dependent reactions","Non-CYP reactions"], cols:[
          ["Aromatic oxidation","Aliphatic hydroxylation","Epoxidation","Oxidative dealkylation","Oxidative deamination","Dehalogenation","N-oxidation","S-oxidation","Desulfuration"],
          ["Hydrolysis","Reduction","Oxidation","Flavine monooxygenase","Monoamine oxidases","Alcohol and aldehyde dehydrogenases"]
        ], caption:"Table 6 · Phase I reactions (skipped by Doc)."},
        {t:"figrow", figs:[
          {slot:"m4-f17", label:"Figure 17", caption:"Human liver P450s (CYPs), and some of the drugs metabolized (substrates), inducers, and selective inhibitors (Katzung Table 4-2).", describes:"A table listing CYP1A2, 2A6, 2B6, 2C8, 2C9, 2C18, 2C19 and 2D6 with their substrates (e.g. caffeine and theophylline for 1A2, warfarin for 2C9, codeine for 2D6), inducers (e.g. smoking and charcoal-broiled foods for 1A2, rifampin, phenobarbital) and inhibitors."},
          {slot:"m4-f17b", label:"Figure 17 (continued)", caption:"Continuation of the CYP table: CYP2E1 and CYP3A4/5.", describes:"CYP2E1 substrates such as acetaminophen, chlorzoxazone and ethanol, induced by ethanol and isoniazid, inhibited by disulfiram; CYP3A4/5 substrates such as many drugs including cyclosporine, lovastatin and midazolam, induced by rifampin, carbamazepine and St John's wort, inhibited by azole antifungals, macrolides and grapefruit juice."}
        ]},
        {t:"head", text:"Phase II"},
        {t:"list", items:[
          "Consists of **conjugation reactions**.",
          "Many Phase I metabolites are still too lipophilic to be excreted.",
          "A subsequent conjugation with an **endogenous substrate** (glucuronic acid, sulfuric acid, acetic acid, or an amino acid) results in polar, usually more water-soluble compounds that are often **therapeutically inactive**.",
          "The highly polar drug conjugates are then excreted by the **kidneys or in bile**.",
          "Basically, most of the enzymes are ==transferase enzymes==, responsible for conjugation."
        ]},
        {t:"table", title:"Table 7 · Phase II reactions", head:["Conjugation","Endogenous reactant","Transferase (location)","Types of substrate","Examples"], rows:[
          ["**Glucuronidation**","UDP glucuronic acid","UDP glucuronosyltransferase (microsomes)","Phenols, alcohols, carboxylic acids, hydroxylamines, sulfonamides","Nitrophenol, morphine, acetaminophen, diazepam, N-hydroxydapsone, sulfathiazole, meprobamate, digitoxin, digoxin"],
          ["**Acetylation**","Acetyl-CoA","N-Acetyltransferase (cytosol)","Amines","Sulfonamides, isoniazid, clonazepam, dapsone, mescaline"],
          ["**Glutathione conjugation**","Glutathione (GSH)","GSH-S-transferase (cytosol, microsomes)","Epoxides, arene oxides, nitro groups, hydroxylamines","Acetaminophen, ethacrynic acid, bromobenzene"],
          ["**Glycine conjugation**","Glycine","Acyl-CoA glycinetransferase (mitochondria)","Acyl-CoA derivatives of carboxylic acids","Salicylic acid, benzoic acid, nicotinic acid, cinnamic acid, cholic acid, deoxycholic acid"],
          ["**Sulfation**","Phosphoadenosyl phosphosulfate","Sulfotransferase (cytosol)","Phenols, alcohols, aromatic amines","Estrone, aniline, phenol, 3-hydroxycoumarin, acetaminophen, methyldopa"],
          ["**Methylation**","S-Adenosylmethionine","Transmethylases (cytosol)","Catecholamines, phenols, amines","Dopamine, epinephrine, pyridine, histamine, thiouracil"],
          ["**Water conjugation**","Water","Epoxide hydrolase (microsomes)","Arene oxides, cis-disubstituted and monosubstituted oxiranes","Benzopyrene 7,8-epoxide, styrene 1,2-oxide, carbamazepine epoxide"]
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M6 Biotransformation expands Phase I, Phase II, CYP induction and inhibition; M1 Section I covered acetylator status (isoniazid) and codeine metabolizers."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why must lipophilic drugs be metabolized before renal elimination? 2. Why is ethanol's elimination called zero order? 3. Why is enalapril called a prodrug?", answer:"1. Lipophilic drugs cross membranes and are reabsorbed in the distal convoluted tubule, so the kidney cannot eliminate them efficiently until they are made more polar. 2. Its elimination mechanism is saturated, so a constant amount (`13 to 15 mg` per dL per hour) is removed regardless of concentration. 3. It is given inactive and Phase I metabolism converts it to the active enalaprilat."}
      ]
    },
    {
      id: "m4-s7",
      title: "VII. Elimination",
      blocks: [
        {t:"list", items:[
          "Drugs must be ==sufficiently polar== to be eliminated from the body.",
          "Doc: there should be mechanisms by which our body eliminates the drug; otherwise we might go into significant toxicity.",
          "The most important route is elimination through the **kidneys into the urine**.",
          "Although there are other routes of elimination, the most common are **renal and hepatic**."
        ]},
        {t:"figure", slot:"m4-f18", label:"Figure 18", caption:"Routes of drug elimination.", describes:"A body outline with routes: hair, saliva, sweat, milk (breast), lungs (gases, alcohol), biliary (glycosides, steroids), renal (polar compounds), and feces (unabsorbed drug)."},
        {t:"head", text:"Renal elimination"},
        {t:"figtext", fig:{slot:"m4-f19", label:"Figure 19", caption:"Renal elimination.", describes:"A nephron showing glomerular filtration of free drug into Bowman's space, active tubular secretion of anions and cations in the proximal tubule, and passive tubular reabsorption of uncharged drug in the distal tubule."}, head:"Three processes", paras:["**Glomerular filtration**","**Active tubular secretion**","**Passive tubular reabsorption**"]},
        {t:"table", title:"The three renal processes", head:["Process","Where","What happens"], rows:[
          ["**Glomerular filtration**","Glomerulus","==Free drug== (not bound to albumin) flows through the capillary slits into the **Bowman space** as part of the glomerular filtrate."],
          ["**Proximal tubular secretion**","Proximal tubule","Drugs not transferred into the filtrate leave the glomeruli through **efferent arterioles**, which form a capillary plexus around the nephric lumen. Secretion uses ==two energy-requiring active transport systems==: one for **anions** and one for **cations**."],
          ["**Distal tubular reabsorption**","Distal convoluted tubule","As the drug moves toward the distal convoluted tubule, its concentration increases and exceeds that of the perivascular space. If **uncharged**, it may diffuse out of the nephric lumen back into the systemic circulation."]
        ]},
        {t:"head", text:"Drug elimination based on pH {OT}"},
        {t:"list", items:[
          "Two processes: **urinary acidification** = enhances the elimination of ==weak bases==, and **urinary alkalinization** = enhances the elimination of ==weak acids==.",
          "These influence the rate of reabsorption in the distal tubule by virtue of **ion trapping**. {OT}"
        ]},
        {t:"table", title:"Acidification vs alkalinization", head:["Feature","Acidification = weak bases","Alkalinization = weak acids"], rows:[
          ["Example drug","**Methamphetamine** (amine compounds = weakly basic)","**Isonicotinic acid hydrazide**, **acetylsalicylic acid (aspirin)** {OT}"],
          ["Form in that urine","Polar, ionized form","Ionized, more polar form {OT}"],
          ["Result","Not reabsorbed in the distal tubule; stays in the lumen. Being water soluble, it cannot easily cross back into the bloodstream and stays trapped in the nephric lumen, so it is eliminated through urine.","The more alkaline the urine, the greater the ionization of the weak acid, the more polar and water soluble, so it is not reabsorbed and elimination is enhanced. {OT}"],
          ["Clinical use","Hastens the elimination of a weakly basic drug by ion trapping","Used in **aspirin poisoning**; **sodium bicarbonate** is used for urine alkalinization {OT}"]
        ]},
        {t:"note", label:"AI suggests", text:"One trans line says alkalinization enhances the elimination of a weakly basic drug. The rest of the trans and Katzung agree that alkalinization enhances the elimination of **weak acids** (aspirin), and acidification does it for weak bases. Learn alkalinization = weak acids."},
        {t:"note", label:"AI suggests", text:"The trans gives **isonicotinic acid hydrazide** (isoniazid) as a weak acid. Despite \"acid\" in its name, isoniazid is usually classed as a weak base. The trans's other example, **aspirin**, is the standard weak acid for urinary alkalinization."},
        {t:"head", text:"Clearance by other routes"},
        {t:"list", items:["Intestines, bile, lungs, breast milk, feces."]},
        {t:"head", text:"Clearance"},
        {t:"prose", text:"**Clearance** = factor that predicts the rate of elimination in relation to the drug concentration. Formula: ==Clearance = Elimination rate ÷ Concentration==."},
        {t:"table", title:"Units in the clearance formula", head:["Term","Unit"], rows:[["Clearance","L/hr"],["Elimination rate","mg/hr"],["Concentration","Plasma drug concentration in mg/L"]]},
        {t:"list", items:[
          "For a single dose of a drug with complete bioavailability and first-order kinetics of elimination, clearance may be determined using the **area under the curve (AUC)**.",
          "For drugs that undergo first-order elimination, clearance may be determined using an **elimination rate constant**: ke = `0.693` ÷ t½, so ==Clearance = Vd x ke = Vd x `0.693` ÷ t½==."
        ]},
        {t:"head", text:"Total body clearance"},
        {t:"list", items:[
          "The **sum of all clearances** from the drug-metabolizing and drug-eliminating organs: CL total = CL hepatic + CL renal + CL pulmonary + CL others.",
          "The **kidney** is often the major organ of elimination.",
          "The **liver** also contributes to drug clearance through metabolism and/or excretion into the bile."
        ]},
        {t:"figure", slot:"m4-f20", label:"Figure 20", caption:"Types of clearance.", describes:"A pie of hepatic, renal and metabolic clearance. Total clearance is the total of every individual organ clearance; organ clearance cannot be routinely determined independently in humans, except renal clearance, which is the only organ clearance that can determine an elimination rate. Renal clearance is the fraction of total clearance removed from the blood by renal excretion. Cl total = Cl renal + Cl non-renal."},
        {t:"head", text:"Kinetics of elimination"},
        {t:"table", title:"Figure No. 8 · Kinetics of elimination (a typed table in the trans)", head:["Feature","First order","Zero order"], rows:[
          ["Drug eliminated in unit time","Constant fraction","Constant amount"],
          ["Nature","Elimination proportional to drug concentration","Elimination saturates at higher concentration"],
          ["Plasma concentration-time curve","Exponential decay","Linear decay"],
          ["On log scale","Linear","Non-linear"],
          ["Kinetics","Linear kinetics","Non-linear kinetics"],
          ["Drugs","Most drugs (`95%`)","Alcohol, warfarin, aspirin, theophylline"]
        ]},
        {t:"list", items:[
          "1st order elimination = ==constant fraction==. {OT}",
          "Zero order elimination = ==constant amount==, regardless of the concentration administered. {OT}",
          "**Aspirin** = mixed kinetics. {OT}"
        ]},
        {t:"head", text:"Michaelis-Menten kinetics (mixed order kinetics)"},
        {t:"list", items:[
          "**Dose-dependent kinetics**: smaller doses follow first-order kinetics, higher doses follow zero-order kinetics.",
          "Drugs: **phenytoin**, **digoxin**, **warfarin**, **tolbutamide**, ==aspirin (high doses)==. {HL}"
        ]},
        {t:"note", label:"AI suggests", text:"Katzung's classic capacity-limited (Michaelis-Menten) drugs are **phenytoin**, **ethanol** and high-dose **aspirin**. **Digoxin** is normally eliminated by first-order kinetics through the kidneys; keep it in the list for the exam only because the trans lists it."},
        {t:"note", label:"AI suggests", text:"The trans outline lists first order, second order and Michaelis-Menten under kinetics of elimination; the body text and figures compare first order with zero order, so the outline's second order is read as zero order."},
        {t:"figrow", figs:[
          {slot:"m4-f21", label:"Figure 21", caption:"Drug elimination (skipped by Doc).", describes:"Two plasma concentration versus time graphs: zero-order elimination falls in a straight line with the same units eliminated each interval; first-order elimination falls in a curve with progressively smaller amounts eliminated."},
          {slot:"m4-f22", label:"Figure 22", caption:"First order vs zero order elimination.", describes:"First-order elimination: 5 units/h, then 2.5 units/h, then 1.25 units/h as concentration falls. Zero-order elimination: 2.5 units/h at every step."},
          {slot:"m4-f23", label:"Figure 23", caption:"First order vs zero order elimination.", describes:"Plasma fall-out curves: on a linear scale first order is curvilinear and zero order linear; on a log plasma concentration scale first order becomes linear and zero order curves."}
        ]},
        {t:"ai", title:"Foundation: why first order is a straight line on a log scale", items:[
          {p:"From the trans: first order removes a constant fraction and is linear on a log scale; zero order removes a constant amount and is linear on an ordinary scale. The rest of this box is an AI explanation."},
          {p:"Halving at fixed intervals (`100`, `50`, `25`, `12.5`) is exponential decay. Taking the logarithm turns each halving into the same fixed step down, so the points line up. A zero-order drug drops by the same amount each hour, so it is already a straight line on an ordinary scale and bends when logged."},
          {trick:"First order: constant Fraction, curved on Plain paper. Zero order: constant amount, straight on plain paper.", label:"Memory trick"}
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M1 Section VI covers ion trapping and the Henderson-Hasselbalch logic used in urinary acidification and alkalinization; PATHO20 and physiology cover glomerular filtration and tubular function."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is aspirin poisoning treated with sodium bicarbonate? 2. Why does plasma protein binding slow elimination by glomerular filtration? 3. Why can phenytoin levels rise sharply after a small dose increase?", answer:"1. Bicarbonate alkalinizes the urine; aspirin, a weak acid, becomes ionized and polar, is trapped in the nephric lumen and excreted. 2. Only free drug passes the capillary slits into Bowman's space. 3. It follows Michaelis-Menten kinetics: at higher doses elimination saturates and becomes zero order."}
      ]
    },
    {
      id: "m4-s8",
      title: "VIII. Half-Life, Steady State, Loading and Maintenance Dose",
      blocks: [
        {t:"head", text:"Half-life"},
        {t:"list", items:[
          "**Half-life (t½)**: the time required to change the amount of drug in the body by ==one-half== during elimination (or during a constant infusion).",
          "Half-life is the time taken for the blood concentration to decline to one-half of its present value.",
          "Formula: ==t½ = `0.693` x Vd ÷ CL==, where t½ = half-life, `0.693` = logarithm of 2, Vd = volume of distribution, CL = clearance.",
          "Characteristic range of values for each drug. {OT}",
          "Long-acting drugs have a long half-life. {OT}"
        ]},
        {t:"figrow", figs:[
          {slot:"m4-f24", label:"Figure 24", caption:"Residual dose vs time.", describes:"Half-life graph: dose at time zero = 16; the residual dose halves with each half-life (16, 8, 4, 2, 1) along a curve, plotted against time after dose in hours."},
          {slot:"m4-f25", label:"Figure 25", caption:"Steady state.", describes:"Concentration versus time in multiples of the elimination half-life with repeated doses: the sawtooth curve rises and levels off. Steady state is attained after approximately four half-lives, and the time to steady state is independent of dosage."}
        ]},
        {t:"head", text:"Steady state and total elimination"},
        {t:"list", items:[
          "**Steady state** is attained after approximately ==four half-lives== (t½). {OT}",
          "For a drug to be totally cleared: ==six to seven half-lives==. {OT}",
          "Remember: steady state concentration is achieved after `4` half-lives, but more than `90%` of the drug has been eliminated after `6` half-lives."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Notes from Batch 2028 {OT}: 1. How many half-lives are required to achieve a steady state? 2. How many half-lives are required to totally eliminate paracetamol `500mg` per tablet with a half-life of `4hrs`?", answer:"1. `4` t½, the time to steady state concentration. 2. `6-7` t½."},
        {t:"figure", slot:"m4-hl", label:"Batch 2028 table", caption:"Paracetamol 500 mg: percent remaining and eliminated after each half-life.", describes:"A table of half-lives 0 to 7th with percent remaining and percent eliminated for a 500 mg dose, typed out below."},
        {t:"table", title:"Paracetamol `500 mg` after each half-life (Batch 2028 notes)", fromFig:"Batch 2028 table", head:["Half-life","% remaining","% eliminated"], rows:[
          ["0","`0 (500 mg)` as printed","`0`"],
          ["1st","`50 (250 mg)`","`50 (250 mg)`"],
          ["2nd","`25 (125 mg)`","`75 (375 mg)`"],
          ["3rd","`12.5 (62.5 mg)`","`87.5 (437.5 mg)`"],
          ["4th","`6.25 (31.25 mg)`","`93.75 (468.75 mg)`"],
          ["5th","`3.125 (15.625 mg)`","`96.875 (484.375 mg)`"],
          ["6th","`1.5625 (7.8125 mg)`","`98.4375 (492.1875 mg)`"],
          ["7th","`0.78125 (3.9063 mg)`","`99.21875 (496.09375 mg)`"]
        ]},
        {t:"note", label:"AI suggests", text:"The table's first column is headed hours, but its rows count half-lives (1st, 2nd and so on, `4 hrs` each for paracetamol). Its first row prints `0 (500 mg)` remaining; at time zero `100%` (`500 mg`) remains."},
        {t:"head", text:"Loading dose"},
        {t:"list", items:[
          "Sometimes, rapid attainment of the desired plasma level is needed.",
          "Therefore, a **loading dose** is administered to achieve the desired plasma level rapidly, followed by a **maintenance dose** to maintain the steady state.",
          "Formula: ==Loading dose = Vd x Cp== (Cp = target plasma concentration).",
          "To achieve a target plasma concentration enough to produce a significant clinical effect, look at the volume of distribution of the drug, then multiply it by the target plasma concentration. It gives the dose required to achieve that concentration.",
          "Can be given as a single dose or a series of doses.",
          "Cons: increased risk of drug **toxicity**, and a longer time for the plasma concentration to fall if an excess level occurs."
        ]},
        {t:"head", text:"Maintenance dose"},
        {t:"list", items:[
          "**Maintenance dose**: dose required to maintain the steady state concentration.",
          "Maintenance dose (IV) = TCp x CL.",
          "Maintenance dose (oral) = (TCp x CL) ÷ F. For oral administration, take note of the ==bioavailability==.",
          "Where: TC = target plasma concentration, CL = clearance of the drug, F = bioavailability."
        ]},
        {t:"ai", title:"Foundation: why steady state takes about 4 half-lives", items:[
          {p:"From the trans: steady state is reached after about four half-lives regardless of dosage, and a loading dose shortcuts the wait. The rest of this box is an AI explanation."},
          {p:"With regular dosing, each half-life closes half of the remaining gap to the steady state level: `50%` after one, `75%` after two, `87.5%` after three, `93.75%` after four. That is the same arithmetic as elimination, run in reverse. The dose size changes the height of the plateau, not how fast you reach it, which is why the time to steady state is independent of dosage."},
          {p:"A loading dose fills the volume of distribution at once (Vd x Cp), so the target level is reached immediately; the maintenance dose then replaces only what clearance removes (CL x Cp per unit time, divided by F if oral)."},
          {trick:"Loading fills the tank (Vd). Maintenance replaces the leak (CL).", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does the loading dose use Vd while the maintenance dose uses clearance? 2. Why is the oral maintenance dose divided by F? 3. Why is a loading dose riskier?", answer:"1. The loading dose must fill the whole apparent volume to reach the target concentration; the maintenance dose only replaces what is cleared. 2. Only the fraction F of an oral dose reaches the systemic circulation. 3. It raises the risk of toxicity, and an excess level takes longer to fall."}
      ]
    },
    {
      id: "m4-s9",
      title: "IX. Post-Lecture Questions",
      blocks: [
        {t:"case", label:"Question", kind:"question", prompt:"1. Which drug is the most extensively sequestered in the tissues? A. Drug U: Vd `1L`, plasma protein binding `90%`. B. Drug S: Vd `5L`, binding `80%`. C. Drug T: Vd `30L`, binding `10%`. D. Drug V: Vd `22L`, binding `25%`.", answer:"Drug T: Vd `30L`, plasma protein binding `10%`.", rationale:"Drug T has the highest volume of distribution and plasma protein binding of only `10%`. A highly protein-bound drug remains inside the circulation longer, so there is less unloading at the tissues."},
        {t:"note", label:"AI suggests", text:"The trans prints the answer letter as D, but Drug T is option **C** in its own list. The drug (Drug T) is right; the letter is C."},
        {t:"case", label:"Question", kind:"question", prompt:"2. Which of the following describes the first-pass effect? A. Metabolism of drug given orally before reaching the circulation. B. Redistribution of the drug from the site of action to other tissues. C. Inactivation of the drug in the stomach due to gastric acid. D. Absorption of the drug in the duodenum.", answer:"A. Metabolism of drug given orally before reaching the circulation."},
        {t:"case", label:"Question", kind:"question", prompt:"3. Given the apparent volume of distribution of a drug, the total drug in the body at any time after administration may be determined by measuring the drug's: A. Bioavailability. B. Concentration in the plasma. C. Half-life. D. Clearance.", answer:"B. Concentration in the plasma.", rationale:"Vd = dose of drug administered ÷ plasma concentration, so amount in the body = Vd x plasma concentration."},
        {t:"case", label:"Question", kind:"question", prompt:"4. If the drug is given at a dosage interval equal to the half-life, how many doses are required to reach `90%` of the steady state concentration? A. 1. B. 2. C. 3. D. 4.", answer:"D. 4.", rationale:"Steady state concentration is usually achieved after `4` t½. To totally eliminate the drug, `6-7` half-lives. In cases of overdose, we follow `3 and 1/2` half-lives: you expect the plasma concentration to be above the therapeutic range in an overdose. Basically, most of the time, `3` half-lives are needed."},
        {t:"case", label:"Question", kind:"question", prompt:"5. The bioavailability of a new investigational drug was studied (data below). What is the absolute bioavailability of the drug from the solution? A. `150%`. B. `80%`. C. `50%`. D. `100%`.", answer:"C. `50%`.", rationale:"Formula: (AUC oral solution ÷ AUC IV) x (Dose of IV ÷ Dose of solution) x `100`. Solution: (`80 ÷ 40`) x (`50 ÷ 200`) x `100` = `50`."},
        {t:"figtext", fig:{slot:"m4-q5", label:"Question 5 data", caption:"Bioavailability study data for Question 5.", describes:"Oral tablet: dose 200 mg, AUC 100 mcg-hr/mL. Oral solution: dose 200 mg, AUC 80. IV bolus injection: dose 50 mg, AUC 40."}, head:"Question 5 data", paras:["**Oral tablet**: dose `200 mg`, AUC `100` mcg-hr/mL.","**Oral solution**: dose `200 mg`, AUC `80`.","**IV bolus injection**: dose `50 mg`, AUC `40`."]},
        {t:"case", label:"Question", kind:"question", prompt:"6. Volume of distribution reflects a balance between: A. Clearance and half-life. B. Plasma protein binding and tissue binding. C. Site of administration and transfer to blood. D. Metabolic processes and elimination.", answer:"B. Plasma protein binding and tissue binding."},
        {t:"case", label:"Question", kind:"question", prompt:"7. This will provide the best measure of the extent of absorption: A. AUC. B. Blood concentration-time curve. C. Cmax. D. Tmax.", answer:"A. AUC."},
        {t:"case", label:"Question", kind:"question", prompt:"8. Drug A has reached its target concentration of `300 mg/mL`. After `30` days, the drug concentration was `75 mg/mL`. Assuming first-order kinetics, when will the drug decline to one-half of the target concentration? A. `15` days. B. `45` days. C. `60` days. D. `10` days.", answer:"A. `15` days.", rationale:"Starting at `300 mg/mL` and following first-order kinetics, after `15` days the concentration becomes `150 mg/mL`, and after `30` days `75 mg/mL`."},
        {t:"case", label:"Question", kind:"question", prompt:"9. Plasma protein binding will prolong the renal clearance of a drug that is excreted primarily by: A. Filtration and secretion. B. Filtration and reabsorption. C. Glomerular filtration. D. Tubular secretion.", answer:"C. Glomerular filtration.", rationale:"Unbound (free) drug flows through the capillary slits into the Bowman space as part of the glomerular filtrate. A protein-bound drug will not pass through the capillary slits and will not be part of the filtrate to be excreted."},
        {t:"case", label:"Question", kind:"question", prompt:"10. A single bolus injection of `500mg` of drug X is given to an adult weighing `50kg`. If Vd is `0.1L/kg`, elimination half-life is `1.5hrs`, and it is eliminated by first-order kinetics, the plasma concentration is: A. `100mg/L`. B. `25mg/L`. C. `0.01mg/L`. D. `2.5mg/L`.", answer:"A. `100mg/L`.", rationale:"Derived formula: plasma conc. = dose administered ÷ Vd. Remember to adjust the Vd to the actual weight of the patient by multiplying the given Vd by the weight: `500mg ÷ (0.1L/kg x 50kg)` = `100mg/L`."},
        {t:"note", label:"AI suggests", text:"The trans prints the answer as \"A.) 100%\"; the option and the worked solution are `100 mg/L`, a concentration, not a percent."},
        {t:"case", label:"Question", kind:"question", prompt:"11. Same drug X (`500mg` bolus, `50kg`, Vd `0.1L/kg`, half-life `1.5hrs`, first order). The fraction of drug X eliminated `6` hours after the dose is: A. `12.5%`. B. `94%`. C. `97%`. D. `6%`.", answer:"B. `94%` (calculated: `93.75%`).", rationale:"Number of half-lives n = total time ÷ half-life = `6 ÷ 1.5` = `4`. Remaining: 1 half-life (`1.5 hrs`) `50%`, 2 (`3 hrs`) `25%`, 3 (`4.5 hrs`) `12.5%`, 4 (`6 hrs`) `6.25%`. Fraction eliminated = `100% - 6.25%` = `93.75%`."},
        {t:"case", label:"Question", kind:"question", prompt:"12. Drug A has a Vd = `1.5 L/kg`. To achieve a plasma concentration of `10 mg/L`, the amount of drug in the body should be: A. `15 mg`. B. `6.67 mg`. C. `46.67 mg`. D. `0.15 mg`.", answer:"A. `15 mg`.", rationale:"Derived formula: dose = Vd x plasma conc. = `1.5 L/kg x 10 mg/L` = `15 mg`."},
        {t:"note", label:"AI suggests", text:"Strictly, `1.5 L/kg x 10 mg/L` gives `15 mg` **per kg** of body weight. The question gives no weight, so the keyed `15 mg` is the per-kg amount; for a real patient, multiply by the weight as in Questions 10 and 14."},
        {t:"head", text:"Question 13: four drugs and their PK properties"},
        {t:"figure", slot:"m4-q13", label:"Question 13 data", caption:"Four drugs with oral bioavailability, Vd and half-life.", describes:"Drug A: oral bioavailability 88%, Vd 67 L/70 kg, t½ 2 h. Drug B: 100%, 38 L, 98 h. Drug C: 26%, 270 L, 3.9 h. Drug D: 100%, 9.1 L, 14 h."},
        {t:"table", title:"Question 13 drugs", fromFig:"Question 13 data", head:["Drug","Oral bioavailability (%)","Vd (L/70 kg)","T½ (hrs)"], rows:[
          ["A","`88`","`67`","`2`"],
          ["B","`100`","`38`","`98`"],
          ["C","`26`","`270`","`3.9`"],
          ["D","`100`","`9.1`","`14`"]
        ]},
        {t:"table", title:"Question 13 answers in the trans", head:["Question","Trans answer","Trans reason"], rows:[
          ["Q1: Which drug most likely has a significant first-pass effect?","**Drug C**","It has the lowest oral bioavailability: much of the drug has been metabolized in the liver before reaching the systemic circulation."],
          ["Q2: Which drug most likely has the highest plasma protein binding?","**Drug D**","The higher the plasma protein binding, the lower the volume of distribution."],
          ["Q3: If plasma concentration is the same in all drugs, which needs the highest loading dose?","**Drug C**","It has the lowest oral bioavailability; you need a higher loading dose to reach the target plasma concentration."],
          ["Q4: Which drug most likely has the highest clearance (first-order kinetics)?","**Drug A**","It has the shortest half-life; it takes only `2` hours before `50%` of the drug is eliminated."]
        ]},
        {t:"note", label:"AI suggests", text:"Q3: Drug C is right, but the main reason is its **largest Vd** (`270 L`), since loading dose = Vd x Cp; its low oral F raises an oral loading dose further. Q4: half-life alone does not give clearance. Using CL = `0.693` x Vd ÷ t½: A ≈ `23 L/h`, B ≈ `0.27 L/h`, C ≈ `48 L/h`, D ≈ `0.45 L/h`, so **Drug C** has the highest clearance. Ask your lecturer which answer the exam keys."},
        {t:"case", label:"Question", kind:"question", prompt:"14. Compute the loading dose of phenobarbital for a 5-year-old male with a known seizure disorder: weight `15kg`, desired level `15mg/L`, Vd of Pb `0.5 L/kg`. {OT}", answer:"`112.5 mg`.", rationale:"Loading dose = Vd x Cp = (`0.5 L/kg x 15 kg`) x `15 mg/L` = `7.5 L x 15 mg/L` = `112.5 mg`."},
        {t:"note", label:"AI suggests", text:"The trans writes the middle step as `7.4 L`; `0.5 x 15` = `7.5 L`, which gives its final `112.5 mg`."},
        {t:"case", label:"Question", kind:"question", prompt:"15. Compute the maintenance dose if the drug (phenobarbital, from Question 14) is given every `12` hours with an oral bioavailability of `100` and a t½ of `98` hours. {OT}", answer:"`9.45 mg`.", rationale:"Maintenance dose = (Cp x CL x time interval) ÷ F. Clearance = Vd x ke = Vd x `0.693` ÷ t½ = `7.5 x 0.693 ÷ 98` = `0.0525 L/hr`. Maintenance dose = `15 mg/L x 0.0525 L/hr x 12 hr ÷ 1` = `9.45 mg`."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does Question 10 multiply Vd by body weight first? 2. Why is `6` hours four half-lives in Question 11?", answer:"1. Vd is given per kg (`0.1 L/kg`), so the patient's actual volume is `0.1 x 50` = `5 L` before dividing the dose. 2. `6 ÷ 1.5` = `4`; each `1.5`-hour half-life halves what remains."}
      ]
    },
    {
      id: "m4-s10",
      title: "X. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "ADME → what the body does to the drug.",
          "Absolute bioavailability → compared with IV (`100%`); relative → no IV data, two products compared.",
          "AUC → extent of absorption; IV `100`, oral `5 - <100`, transdermal `80 - 100`.",
          "Vd = dose ÷ plasma conc; high plasma protein binding → small Vd, high tissue binding → large Vd.",
          "First order → constant fraction (most drugs), zero order → constant amount (ethanol `13 to 15 mg` per dL per hour).",
          "Acidify urine for weak bases (methamphetamine), alkalinize for weak acids (aspirin, sodium bicarbonate).",
          "t½ = `0.693` x Vd ÷ CL; steady state ≈ `4` t½, total elimination `6-7` t½.",
          "Loading dose = Vd x Cp; maintenance = TCp x CL (÷ F if oral)."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Pharmacokinetics",
    "Pharmakon (drugs) + kinesis (movement) → what the body does to the drug",
    "ADME → absorption, distribution, metabolism, excretion",
    "Clinical PK → PK principles applied to one patient",
    "No excretion → bioaccumulation",
    "Objectives → route, dose, frequency, duration of the regimen",
    "## II. Absorption and Routes",
    "Absorption → unchanged drug from site of administration to plasma",
    "Solution > suspension > solid → disintegration then dissolution",
    "Oral → safest, most convenient, most economical, first-pass effect",
    "Small intestine → microvilli, `1000`-fold surface, more blood flow",
    "Diarrhea → less contact time → less absorption",
    "Sublingual and buccal → rapid, no first-pass effect",
    "Rectal → `50%` bypasses the liver",
    "- Upper third → portal vein → first-pass",
    "- Lower third → inferior rectal → systemic circulation",
    "IV → highest bioavailability, most accurate dose",
    "IM depot → slow absorption, longer effect",
    "SC → insulin, MMR vaccine",
    "Salbutamol inhaled, oxymetazoline nasal, Salonpas transdermal",
    "## III. P-gp and Transport",
    "P-glycoprotein → pumps drug out, reduces absorption",
    "Passive diffusion → down the gradient, not saturable",
    "Facilitated diffusion → carrier, no energy, saturable",
    "Active transport → ATP, against the gradient, saturable",
    "Endocytosis → vitamin B12",
    "## IV. Bioavailability",
    "Fraction of unchanged drug reaching the systemic circulation",
    "IV → unity (`100%`)",
    "Total AUC → extent of absorption",
    "Absolute → reference is IV data",
    "Relative → no IV data, compare two products",
    "Oral `5 - <100`, rectal `30 - <100`, IM `75 - <100`, SC `75 - 100`, transdermal `80 - 100`",
    "Pen G → unstable in gastric pH, insulin → destroyed by enzymes",
    "Iron + ascorbic acid → acidic stomach → better absorption",
    "Bioequivalent → same rate and extent of bioavailability",
    "Pharmaceutical equivalence → physical characteristics only",
    "## V. Distribution",
    "Brain, liver, kidneys → greatest blood flow",
    "Albumin → acidic drugs, alpha-1-acid glycoprotein → basic drugs",
    "High plasma protein binding → small Vd",
    "High tissue binding → large Vd",
    "Vd = dose ÷ plasma conc → `1000 ÷ 50` = `20 L`",
    "Blood volume `5 L`, paracetamol Vd `67 L`",
    "## VI. Metabolism",
    "First order → constant fraction, exponential fall",
    "Zero order → constant amount, saturated, ethanol `13 to 15 mg` per dL per hour",
    "Phase I → oxidation, reduction, hydrolysis, adds or unmasks -OH or -NH2",
    "Malathion → malaoxon (more toxic)",
    "Enalapril → enalaprilat (prodrug)",
    "CYP 1, 2, 3 → CYP1A2, CYP3A4, CYP2C → `50%` of drug metabolism",
    "Phase II → conjugation by transferases → polar, often inactive",
    "Acetylation → isoniazid, glucuronidation → morphine",
    "## VII. Elimination",
    "Kidney → most important route",
    "Glomerular filtration → free drug only",
    "Proximal secretion → two active carriers, anions and cations",
    "Distal reabsorption → uncharged drug diffuses back",
    "Acidify → weak bases (methamphetamine)",
    "Alkalinize → weak acids (aspirin), sodium bicarbonate",
    "Clearance = elimination rate ÷ concentration",
    "Clearance = Vd x `0.693` ÷ t½",
    "CL total = hepatic + renal + pulmonary + others",
    "Michaelis-Menten → phenytoin, digoxin, warfarin, tolbutamide, high-dose aspirin",
    "## VIII. Half-Life and Dosing",
    "t½ = `0.693` x Vd ÷ CL",
    "Steady state → about `4` t½",
    "Total elimination → `6-7` t½",
    "Loading dose = Vd x Cp",
    "- Cons → toxicity risk, slow fall if excess",
    "Maintenance dose = TCp x CL, divide by F if oral",
    "## IX. Post-Lecture Questions",
    "Largest Vd with low protein binding → most sequestered in tissues",
    "Protein binding slows clearance by glomerular filtration",
    "Plasma conc = dose ÷ (Vd x weight) → `100mg/L`",
    "`6` h ÷ `1.5` h = `4` t½ → `93.75%` eliminated",
    "Phenobarbital loading dose `112.5 mg`, maintenance `9.45 mg`",
    "## Commonly confused",
    "Absolute vs relative bioavailability → IV reference vs no IV data",
    "First order vs zero order → constant fraction vs constant amount",
    "Albumin vs alpha-1-acid glycoprotein → acidic vs basic drugs",
    "Acidification vs alkalinization → weak bases vs weak acids",
    "Loading vs maintenance dose → Vd vs clearance",
    "Steady state vs total elimination → `4` vs `6-7` half-lives"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Pharmacokinetics is best summarized as:", lvl:1, opts:["What the drug does to the body", "What the body does to the drug", "How drugs bind and activate receptors", "How drugs are named and sold"], a:1, r:"Pharmacokinetics is \"what the body does to the drug\": ADME. (Sec. I)"},
      {q:"What does the \"kinesis\" in pharmacokinetics mean?", lvl:1, opts:["Drugs", "Binding", "Effect", "Movement"], a:3, r:"\"Pharmakon\" means drugs and \"kinesis\" means movement. (Sec. I)"},
      {q:"Why does the trans call excretion very important?", lvl:2, opts:["Without it the drug can bioaccumulate", "It activates most prodrugs in the body", "It sets the route of administration", "It decides the drug's brand name"], a:0, r:"Without excretion, drugs and metabolites can **bioaccumulate**. (Sec. I)"},
      {q:"Absorption is the movement of unchanged drug from the site of administration to the:", lvl:1, opts:["Liver", "Urine", "Tissues", "Plasma"], a:3, r:"Absorption runs from the site of administration to the site of measurement, the **plasma**. (Sec. II)"},
      {q:"Which dosage form is absorbed fastest?", lvl:1, opts:["Solution", "Suspension", "Enteric-coated tablet", "Capsule"], a:0, r:"Fastest to slowest: solution/liquid > suspension > solid forms. (Sec. II)"},
      {q:"Why is a solid dosage form absorbed more slowly than a solution?", lvl:2, opts:["It is bound to plasma albumin", "It must disintegrate and dissolve", "It skips the small intestine", "It is excreted before absorption"], a:1, r:"A solid needs **disintegration** and then **dissolution**; only drug in solution is absorbed. (Sec. II)"},
      {q:"Which is the most common, safest and most economical route?", lvl:1, opts:["Intravenous", "Intramuscular", "Oral", "Transdermal"], a:2, r:"The oral (enteral) route is the most common, safest, most convenient and most economical. (Sec. II)"},
      {q:"Why is most oral absorption in the small intestine rather than the stomach?", lvl:2, opts:["Its pH ionizes every drug given", "It has no first-pass effect at all", "It lacks digestive enzymes entirely", "Microvilli and more blood flow"], a:3, r:"Microvilli give about `1000`-fold the stomach's surface, and the intestine gets more blood flow. (Sec. II)"},
      {q:"Why does diarrhea reduce the effect of an oral drug?", lvl:2, opts:["It raises plasma protein binding", "It induces the hepatic CYP enzymes", "It shortens absorption contact time", "It acidifies the urine"], a:2, r:"Faster motility = less contact time at the absorption surface = less absorption. (Sec. II)"},
      {q:"Which advantage do sublingual and buccal routes share?", lvl:1, opts:["No first-pass effect", "Slow, sustained release", "Depot effect", "Largest dose volume"], a:0, r:"Ease of administration, rapid absorption and **no first-pass effect**. (Sec. II)"},
      {q:"Where is a buccal tablet placed?", lvl:1, opts:["Under the tongue", "Between the cheek and gum", "In the lower rectum", "On the skin as a patch"], a:1, r:"Buccal administration is between the cheek and gum. (Sec. II)"},
      {q:"About what fraction of a rectal dose bypasses the liver?", lvl:1, opts:["`10%`", "`90%`", "`100%`", "`50%`"], a:3, r:"`50%` of the drug bypasses the liver, depending on where it is placed. (Sec. II)"},
      {q:"Why may a drug in the upper third of the rectum undergo first-pass metabolism?", lvl:2, opts:["It drains to the internal iliac vein", "It is absorbed by the lymphatics only", "It drains to the portal vein and liver", "It enters the CSF directly"], a:2, r:"Superior rectal → inferior mesenteric → portal vein → liver. (Sec. II)"},
      {q:"Which parenteral route gives the maximum control over the amount delivered?", lvl:1, opts:["Subcutaneous", "Intramuscular", "Intradermal", "Intravenous"], a:3, r:"**IV** gives the maximum degree of control and the most accurate dose. (Sec. II)"},
      {q:"Which IM preparation is slowly absorbed for a longer effect?", lvl:1, opts:["Aqueous solution", "Depot preparation", "Elixir", "Nebule"], a:1, r:"**Depot preparations** are absorbed slowly and give a longer duration of effect. (Sec. II)"},
      {q:"Which examples does the trans give for the subcutaneous route?", lvl:1, opts:["Salbutamol and oxymetazoline", "Pen G and insulin", "Salonpas and nitroglycerin", "Insulin and MMR vaccine"], a:3, r:"SC examples: **insulin** and vaccines such as the **MMR vaccine**. (Sec. II)"},
      {q:"Which route delivers drug directly into the CSF?", lvl:1, opts:["Intramuscular", "Intrathecal", "Nasal", "Transdermal"], a:1, r:"Intrathecal/intraventricular delivers drug directly into the CSF. (Sec. II)"},
      {q:"Which trans example is given by nasal inhalation?", lvl:1, opts:["Salbutamol", "Ferrous sulfate", "Oxymetazoline", "Malathion"], a:2, r:"**Oxymetazoline** is the nasal example; salbutamol is the oral inhalational example. (Sec. II)"},
      {q:"Which layer of a transdermal patch sits directly on the stratum corneum?", lvl:1, opts:["Contact adhesive", "Backing", "Reservoir", "Microporous membrane"], a:0, r:"The **contact adhesive** is applied directly to the stratum corneum. (Sec. II)"},
      {q:"In tissues with high P-glycoprotein expression, drug absorption is:", lvl:1, opts:["Increased", "Unchanged", "Made zero order", "Reduced"], a:3, r:"P-gp transports drugs from tissues to blood; in areas of high expression it **reduces** drug absorption. (Sec. III)"},
      {q:"Which mechanism needs ATP and moves drug against its gradient?", lvl:1, opts:["Active transport", "Passive diffusion", "Facilitated diffusion", "Filtration"], a:0, r:"**Active transport** is energy-dependent (ATP hydrolysis) and goes against the concentration gradient. (Sec. III)"},
      {q:"Which mechanism is not saturable?", lvl:1, opts:["Passive diffusion", "Facilitated diffusion", "Active transport", "Carrier-mediated uptake"], a:0, r:"**Passive diffusion** is not saturable and shows low structural specificity. (Sec. III)"},
      {q:"Vitamin B12 crosses the gut wall by:", lvl:1, opts:["Passive diffusion", "Active secretion", "Filtration", "Endocytosis"], a:3, r:"Vitamin B12 is transported across the gut wall by **endocytosis**. (Sec. III)"},
      {q:"Bioavailability of an IV dose is assumed to be:", lvl:1, opts:["Zero", "Half", "Unity", "Variable"], a:2, r:"For an IV dose, bioavailability is assumed to be equal to unity. (Sec. IV)"},
      {q:"What does the total AUC reflect?", lvl:1, opts:["Rate of elimination", "Plasma protein binding", "Receptor affinity", "Extent of absorption"], a:3, r:"The total AUC reflects the **extent of absorption** of the drug. (Sec. IV)"},
      {q:"Bioavailability computed against IV data is called:", lvl:1, opts:["Absolute bioavailability", "Relative bioavailability", "Bioequivalence", "Pharmaceutical equivalence"], a:0, r:"If the reference is IV data, you are computing **absolute** bioavailability. (Sec. IV)"},
      {q:"Comparing a tablet with a capsule, with no IV data, gives:", lvl:2, opts:["Absolute bioavailability", "Relative bioavailability", "Total body clearance of the drug", "Volume of distribution"], a:1, r:"**Relative** bioavailability compares dosage forms or routes when there are no IV data. (Sec. IV)"},
      {q:"Which route has the widest bioavailability range in Table 3?", lvl:1, opts:["Oral", "Intramuscular", "Transdermal", "Subcutaneous"], a:0, r:"Oral is `5 - <100`, the widest range; first-pass effect may be significant. (Sec. IV)"},
      {q:"Which route in Table 3 has usually very slow absorption but lacks a first-pass effect?", lvl:1, opts:["Rectal", "Intramuscular", "Transdermal", "Oral"], a:2, r:"Transdermal: `80 - 100`, usually very slow absorption, used for lack of first-pass effect. (Sec. IV)"},
      {q:"Why are very hydrophilic drugs poorly absorbed?", lvl:2, opts:["They cannot cross the lipid bilayer", "They are insoluble in body fluids", "They bind albumin completely", "They are destroyed by bile"], a:0, r:"Too hydrophilic cannot cross the lipid bilayer; too lipophilic is insoluble in aqueous body fluid. (Sec. IV)"},
      {q:"Which drug is destroyed in the GIT by degradative enzymes?", lvl:1, opts:["Penicillin G", "Ferrous sulfate", "Insulin", "Salbutamol"], a:2, r:"Pen G is unstable in gastric pH; **insulin** is destroyed by degradative enzymes. (Sec. IV)"},
      {q:"Why is iron advised with ascorbic acid?", lvl:2, opts:["Ascorbic acid lowers gastric pH", "Ascorbic acid induces CYP3A4", "Ascorbic acid binds the iron", "Ascorbic acid slows gastric emptying"], a:0, r:"Iron is absorbed best in an acidic environment; ascorbic acid lowers gastric pH. (Sec. IV)"},
      {q:"Two products are bioequivalent when they have the same:", lvl:1, opts:["Color and tablet size", "Manufacturer and selling price", "Brand name and salt form", "Rate and extent of absorption"], a:3, r:"Bioequivalence: rates and extents of bioavailability not significantly different. (Sec. IV)"},
      {q:"Why is pharmaceutical equivalence not enough to assume bioequivalence?", lvl:2, opts:["It applies only to IV drugs", "It ignores the drug's brand name", "It covers only physical traits", "It is measured only in animals"], a:2, r:"Pharmaceutical equivalence only deals with the physical characteristics of the drug. (Sec. IV)"},
      {q:"Which drug may require a tighter limit on bioavailability difference?", lvl:1, opts:["One with a wide margin of safety", "One with a flat dose-response curve", "One with linear kinetics", "One with a narrow margin of safety"], a:3, r:"Narrow margin of safety, serious dose-related toxicity, steep dose-response curve, non-linear PK. (Sec. IV)"},
      {q:"Which organs receive most of a drug early because of high blood flow?", lvl:1, opts:["Skin, fat, viscera", "Bone, muscle, skin", "Fat, muscle, bone", "Brain, liver, kidneys"], a:3, r:"Brain, liver and kidneys have greater blood flow than skeletal muscle. (Sec. V)"},
      {q:"Albumin is the major carrier of:", lvl:1, opts:["Basic drugs", "Gases", "Acidic drugs", "Peptides only"], a:2, r:"**Albumin** carries acidic drugs; **alpha-1-acid glycoprotein** carries basic drugs. (Sec. V)"},
      {q:"Why does a highly plasma protein-bound drug have a small Vd?", lvl:2, opts:["Less of it unloads into tissues", "It is metabolized faster", "It is excreted unchanged", "It enters cells by endocytosis"], a:0, r:"Greater plasma protein binding = lesser unloading = lesser distribution into the tissues. (Sec. V)"},
      {q:"Plasma concentration and volume of distribution are:", lvl:1, opts:["Directly proportional", "Unrelated to each other", "Equal at steady state", "Inversely proportional"], a:3, r:"Plasma concentration is inversely proportional to Vd. (Sec. V)"},
      {q:"What is the Vd of paracetamol in the trans?", lvl:1, opts:["`5 L`", "`20 L`", "`67 L`", "`270 L`"], a:2, r:"Paracetamol Vd is `67 L`, against a blood volume of only `5 L`. (Sec. V)"},
      {q:"In first-order kinetics, what stays constant per unit time?", lvl:1, opts:["The amount removed", "The plasma level", "The fraction removed", "The clearance rate in mg"], a:2, r:"Constant **fraction** = first order. (Sec. VI)"},
      {q:"Why does ethanol follow zero-order kinetics?", lvl:2, opts:["It is not metabolized at all", "It is highly protein bound", "It is excreted unchanged in the urine", "Its elimination enzymes are saturated"], a:3, r:"The elimination mechanism becomes **saturated**, so a constant amount is removed. (Sec. VI)"},
      {q:"Which drug does Phase I convert into a more toxic compound?", lvl:1, opts:["Enalapril", "Morphine", "Malathion", "Isoniazid"], a:2, r:"**Malathion** becomes **malaoxon**, more toxic than the parent. (Sec. VI)"},
      {q:"Enalapril becomes active as enalaprilat. Enalapril is therefore a:", lvl:1, opts:["Prodrug", "Conjugate", "Antagonist", "Metabolite"], a:0, r:"**Prodrugs** are given inactive; enalapril → **enalaprilat**. (Sec. VI)"},
      {q:"Which CYP families hold most drug-metabolizing enzymes?", lvl:1, opts:["CYP 4, 5 and 6", "CYP 1, 2 and 3", "CYP 7, 8 and 9", "CYP 10, 11 and 12"], a:1, r:"Most drug-metabolizing enzymes are in CYP 1, 2 and 3. (Sec. VI)"},
      {q:"Phase II reactions are mainly carried out by:", lvl:1, opts:["Oxidases", "Hydrolases", "Reductases", "Transferases"], a:3, r:"Most Phase II enzymes are **transferase enzymes** responsible for conjugation. (Sec. VI)"},
      {q:"Isoniazid is conjugated by:", lvl:1, opts:["Glucuronidation", "Methylation", "Sulfation", "Acetylation"], a:3, r:"Acetylation (N-acetyltransferase): sulfonamides, isoniazid, clonazepam, dapsone, mescaline. (Sec. VI)"},
      {q:"Only free drug is filtered at the glomerulus because:", lvl:2, opts:["Bound drug cannot pass the slits", "Free drug is actively secreted", "Bound drug is metabolized first", "Bowman space is too acidic"], a:0, r:"Free drug flows through the capillary slits; bound drug does not join the filtrate. (Sec. VII)"},
      {q:"Proximal tubular secretion uses:", lvl:1, opts:["One passive pore for all drugs", "Endocytosis of bound drug", "Two active carriers, anion and cation", "Glomerular hydrostatic pressure"], a:2, r:"Two energy-requiring active transport systems: one for anions and one for cations. (Sec. VII)"},
      {q:"Urinary acidification enhances the elimination of:", lvl:1, opts:["Weak acids", "All drugs equally", "Weak bases", "Protein-bound drugs"], a:2, r:"Acidification = weak bases (e.g. methamphetamine). (Sec. VII)"},
      {q:"Which agent is used to alkalinize the urine?", lvl:1, opts:["Ascorbic acid", "Sodium bicarbonate", "Ammonium chloride", "Methamphetamine"], a:1, r:"**Sodium bicarbonate** is used for urine alkalinization. (Sec. VII)"},
      {q:"Clearance is the elimination rate divided by:", lvl:1, opts:["Plasma concentration", "Elimination half-life", "Dose administered", "Oral bioavailability"], a:0, r:"Clearance = elimination rate ÷ concentration (L/hr). (Sec. VII)"},
      {q:"Which drug does the trans star as Michaelis-Menten at high doses?", lvl:1, opts:["Paracetamol", "Enalapril", "Amoxicillin", "Aspirin"], a:3, r:"Aspirin (high doses) is highlighted; aspirin = mixed kinetics. (Sec. VII)"},
      {q:"On a log scale, first-order elimination appears:", lvl:1, opts:["Linear", "Curved", "Flat", "Stepwise"], a:0, r:"First order is exponential decay, linear on a log scale. (Sec. VII)"},
      {q:"Steady state is reached after about how many half-lives?", lvl:1, opts:["`2`", "`6`", "`4`", "`10`"], a:2, r:"Steady state is attained after approximately four half-lives. (Sec. VIII)"},
      {q:"How many half-lives does total elimination take?", lvl:1, opts:["`2-3`", "`6-7`", "`4`", "`10-12`"], a:1, r:"For a drug to be totally cleared: six to seven half-lives. (Sec. VIII)"},
      {q:"In t½ = `0.693` x Vd ÷ CL, the `0.693` is:", lvl:1, opts:["The bioavailability", "The clearance constant", "A unit conversion", "The logarithm of 2"], a:3, r:"`0.693` = logarithm of 2. (Sec. VIII)"},
      {q:"The loading dose is computed from:", lvl:1, opts:["Clearance x Cp", "Vd x Cp", "F x Cp", "t½ x Cp"], a:1, r:"Loading dose = Vd x Cp. (Sec. VIII)"},
      {q:"Why is the oral maintenance dose divided by F?", lvl:2, opts:["Only a fraction reaches blood", "Oral drugs are cleared faster", "Oral drugs have a larger Vd", "F corrects for the half-life"], a:0, r:"For oral administration, take note of the bioavailability: maintenance (oral) = (TCp x CL) ÷ F. (Sec. VIII)"},
      {q:"Which is a con of a loading dose?", lvl:2, opts:["Slower onset of the effect", "Lower peak concentration", "Increased risk of toxicity", "Need for the IV route only"], a:2, r:"Cons: increased risk of toxicity and a longer time for the level to fall if excess occurs. (Sec. VIII)"},
      {q:"Why does a drug that is too lipophilic also have poor oral bioavailability?", lvl:2, opts:["It cannot cross any lipid bilayer", "It binds every plasma protein", "It is always secreted by P-gp", "It is insoluble in aqueous body fluid"], a:3, r:"Too lipophilic = poorly absorbed, insoluble in aqueous body fluid. (Sec. IV)"},
      {q:"Why is oral bioavailability often below `100%` even when absorption is complete?", lvl:2, opts:["IV doses are measured differently", "First-pass metabolism by the liver", "Oral drugs have a larger Vd", "Oral drugs skip the plasma"], a:1, r:"First-pass elimination by the liver lowers the unchanged drug reaching the circulation. (Sec. IV)"},
      {q:"Why does Dr. Tiopengco expect a lower AUC after an oral dose than after IV?", lvl:2, opts:["Oral drug is eliminated much faster", "IV drug binds more plasma albumin", "Some oral drug is lost before the blood", "IV drug is far more lipophilic"], a:2, r:"Disintegration, dissolution, absorption and first-pass metabolism reduce what reaches the plasma. (Sec. IV)"},
      {q:"Why does tissue binding prolong a drug's action?", lvl:2, opts:["Bound drug is filtered faster", "Bound drug is a Phase II conjugate", "Bound drug activates P-gp", "Bound drug forms a reservoir in tissue"], a:3, r:"Many drugs accumulate in tissues; binding prolongs drug action and can cause local toxicity. (Sec. V)"},
      {q:"Why is Vd useful at the bedside?", lvl:2, opts:["It gives the drug's real tissue volume", "It links dose to plasma concentration", "It predicts the brand's price", "It sets the route of administration"], a:1, r:"Vd estimates plasma concentration from a known amount, or the dose for a target level. (Sec. V)"},
      {q:"Why does first-order elimination give a constant half-life?", lvl:2, opts:["A fixed fraction is removed per unit time", "A fixed amount is removed per unit time", "The enzymes are fully saturated", "The drug is not metabolized"], a:0, r:"A constant fraction per unit time corresponds to the half-life of the drug. (Sec. VI)"},
      {q:"Why must lipid-soluble drugs undergo Phase I or II before renal elimination?", lvl:2, opts:["They cannot reach the liver", "They are too large to filter", "They are reabsorbed in the distal tubule", "They bind alpha-1-acid glycoprotein"], a:2, r:"Lipophilic drugs cross membranes and are reabsorbed in the distal convoluted tubule. (Sec. VI)"},
      {q:"Why does acidifying the urine trap a weak base in the tubule?", lvl:2, opts:["It becomes nonionized and lipid soluble", "It binds albumin in the urine", "It is converted to a conjugate", "It becomes ionized and polar"], a:3, r:"In acidic urine a weak base is in its polar, ionized form and is not reabsorbed. (Sec. VII)"},
      {q:"Why does a loading dose use Vd rather than clearance?", lvl:2, opts:["It must fill the whole apparent volume", "Clearance is unknown at first", "Vd changes with each dose", "Clearance applies only to IV drugs"], a:0, r:"Loading dose = Vd x Cp: it fills the volume to reach the target level at once. (Sec. VIII)"},
      {q:"Why does steady state take about `4` half-lives whatever the dose?", lvl:2, opts:["Half-life, not dose, sets the approach", "Higher doses slow elimination", "Clearance rises with every dose", "Vd doubles at each half-life"], a:0, r:"The time to steady state is independent of dosage; it is about four half-lives. (Sec. VIII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A patient with 8 watery stools a day is started on an oral antibiotic and does not improve. What pharmacokinetic reason is most likely?", lvl:3, opts:["Higher protein binding cut its Vd", "Short contact time cut absorption", "Zero-order elimination took over", "Urine alkalinization sped excretion"], a:1, r:"Faster motility = less contact time = less absorption of oral drugs. (Sec. II)"},
      {q:"A drug with heavy first-pass metabolism must be given rectally. Where should the suppository be placed?", lvl:3, opts:["Upper third, toward the portal vein", "Any level, drainage is the same", "Lower third, toward systemic veins", "Mid rectum, toward the lymphatics"], a:2, r:"The lower third drains into the systemic circulation, bypassing first-pass metabolism. (Sec. II)"},
      {q:"A patient cannot swallow and needs an exact dose that can be stopped at once. Which route fits best?", lvl:3, opts:["Rectal suppository", "IV infusion", "IM depot injection", "Transdermal patch"], a:1, r:"IV gives the most accurate dose; to stop, just stop the infusion pump. (Sec. II)"},
      {q:"A patient wants a once-weekly injection for a long-lasting effect. Which preparation fits?", lvl:3, opts:["IM aqueous solution", "IV bolus", "Sublingual tablet", "IM depot preparation"], a:3, r:"Depot preparations are absorbed slowly and give a longer duration of effect. (Sec. II)"},
      {q:"A patch is applied on a hairy, oily chest and works poorly. What explains it?", lvl:3, opts:["The patch has a first-pass effect", "Skin P-gp destroys the drug", "Hair and oil hinder absorption", "The drug is too hydrophilic for blood"], a:2, r:"Hair, oil and particles on the skin may hinder absorption across that area. (Sec. II)"},
      {q:"Oral solution `200 mg` gives AUC `80`, IV bolus `50 mg` gives AUC `40`. What is the absolute bioavailability of the solution?", lvl:3, opts:["`50%`", "`150%`", "`80%`", "`100%`"], a:0, r:"(`80 ÷ 40`) x (`50 ÷ 200`) x `100` = `50%`. (Sec. IV, IX)"},
      {q:"A company compares its new capsule with its old tablet; no IV study exists. What are they measuring?", lvl:3, opts:["Relative bioavailability", "Absolute bioavailability", "Total body clearance", "Hepatic extraction ratio of the drug"], a:0, r:"No IV data, two dosage forms compared → relative bioavailability. (Sec. IV)"},
      {q:"A generic antiepileptic with a narrow margin of safety is approved. Why is a tighter bioequivalence limit justified?", lvl:3, opts:["Small changes can cause toxicity", "Generics are always more potent", "The drug has linear kinetics", "Its dose-response curve is flat and wide"], a:0, r:"Narrow margin of safety and steep dose-response curves need tighter limits. (Sec. IV)"},
      {q:"A total of `1000 mg` is in the body and the plasma level is `50 mg/L`. What is the Vd?", lvl:3, opts:["`5 L`", "`50 L`", "`200 L`", "`20 L`"], a:3, r:"Vd = `1000 ÷ 50` = `20 L`. (Sec. V)"},
      {q:"Drug U (Vd `1L`, `90%` bound), S (`5L`, `80%`), T (`30L`, `10%`), V (`22L`, `25%`). Which is most sequestered in tissues?", lvl:3, opts:["Drug U", "Drug S", "Drug V", "Drug T"], a:3, r:"Drug T: highest Vd and only `10%` plasma protein binding. (Sec. IX)"},
      {q:"An acidic drug is given to a patient with low albumin. Which carrier change matters most?", lvl:3, opts:["Less alpha-1-acid glycoprotein", "Less albumin, its main carrier", "More tissue lipid binding", "More P-glycoprotein in the gut wall"], a:1, r:"Albumin is the major carrier of acidic drugs. (Sec. V)"},
      {q:"After three bottles of vodka, a naive drinker clears the same alcohol per hour as after one. What is shown?", lvl:3, opts:["First-order kinetics", "Zero-order kinetics", "Enterohepatic recycling", "First-pass effect"], a:1, r:"Ethanol: a constant amount, `13 to 15 mg` per dL per hour, regardless of the amount. (Sec. VI)"},
      {q:"A farm worker is poisoned by malathion; symptoms worsen hours later. What explains this?", lvl:3, opts:["Phase II makes it more polar", "It is a prodrug of enalaprilat", "Phase I forms the toxic malaoxon", "It is excreted unchanged in urine"], a:2, r:"Phase I converts malathion into **malaoxon**, more toxic than the parent. (Sec. VI)"},
      {q:"A methamphetamine overdose patient is in the ED. Which urine change would hasten excretion?", lvl:3, opts:["Acidify the urine", "Alkalinize the urine", "Raise plasma albumin", "Slow the GFR"], a:0, r:"Acidification enhances elimination of weak bases such as methamphetamine by ion trapping. (Sec. VII)"},
      {q:"A child took many aspirin tablets. Which treatment speeds renal elimination?", lvl:3, opts:["Ascorbic acid by mouth", "Ammonium chloride", "IV sodium bicarbonate", "Oral iron"], a:2, r:"Alkalinize the urine (sodium bicarbonate): aspirin, a weak acid, is ionized and trapped. (Sec. VII)"},
      {q:"Drug X `500mg` bolus, patient `50kg`, Vd `0.1L/kg`. What is the plasma concentration?", lvl:3, opts:["`25mg/L`", "`2.5mg/L`", "`100mg/L`", "`0.01mg/L`"], a:2, r:"`500 ÷ (0.1 x 50)` = `100mg/L`. (Sec. IX)"},
      {q:"Same drug X, half-life `1.5hrs`. What fraction is eliminated after `6` hours?", lvl:3, opts:["`12.5%`", "`94%`", "`97%`", "`6%`"], a:1, r:"`6 ÷ 1.5` = `4` half-lives; `6.25%` remains, `93.75%` eliminated. (Sec. IX)"},
      {q:"A level falls from `300` to `75 mg/mL` in `30` days by first order. What is the half-life?", lvl:3, opts:["`15` days", "`10` days", "`45` days", "`60` days"], a:0, r:"`300` → `150` → `75` is two half-lives in `30` days, so `15` days. (Sec. IX)"},
      {q:"A child weighs `15kg`; target `15mg/L`; phenobarbital Vd `0.5 L/kg`. What is the loading dose?", lvl:3, opts:["`7.5 mg`", "`225 mg`", "`30 mg`", "`112.5 mg`"], a:3, r:"(`0.5 x 15`) x `15` = `7.5 L x 15 mg/L` = `112.5 mg`. (Sec. IX)"},
      {q:"Same child: phenobarbital every `12` hours, F = `1`, t½ `98` hours. What is the maintenance dose?", lvl:3, opts:["`4.5 mg`", "`18.9 mg`", "`9.45 mg`", "`112.5 mg`"], a:2, r:"CL = `7.5 x 0.693 ÷ 98` = `0.0525 L/hr`; `15 x 0.0525 x 12 ÷ 1` = `9.45 mg`. (Sec. IX)"},
      {q:"Paracetamol `500mg`, half-life `4hrs`. How much remains after `4` half-lives?", lvl:3, opts:["`62.5 mg`", "`15.625 mg`", "`125 mg`", "`31.25 mg`"], a:3, r:"`500` → `250` → `125` → `62.5` → `31.25 mg` (`6.25%`). (Sec. VIII)"},
      {q:"Drug A has Vd `1.5 L/kg`. What amount per kg gives a plasma level of `10 mg/L`?", lvl:3, opts:["`6.67 mg`", "`15 mg`", "`46.67 mg`", "`0.15 mg`"], a:1, r:"Dose = Vd x Cp = `1.5 x 10` = `15 mg`. (Sec. IX)"},
      {q:"Drugs A to D: oral F `88`, `100`, `26`, `100%`. Which most likely has a significant first-pass effect?", lvl:3, opts:["Drug A", "Drug B", "Drug C", "Drug D"], a:2, r:"Drug C has the lowest oral bioavailability (`26%`). (Sec. IX)"},
      {q:"Drugs A to D have Vd `67`, `38`, `270`, `9.1 L`. Which most likely has the highest plasma protein binding?", lvl:3, opts:["Drug A", "Drug D", "Drug B", "Drug C"], a:1, r:"The higher the plasma protein binding, the lower the Vd: Drug D (`9.1 L`). (Sec. IX)"},
      {q:"A drug is dosed every half-life. About how many doses reach `90%` of steady state?", lvl:3, opts:["`1`", "`4`", "`2`", "`3`"], a:1, r:"Steady state is usually achieved after `4` t½; the trans keys `4`. (Sec. IX)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: route discriminator. A drug is destroyed by gastric acid and must act fast. Which route avoids both problems?", lvl:3, opts:["Oral tablet", "Enteric-coated tablet", "Sublingual", "Rectal, upper third"], a:2, r:"Sublingual enters the systemic circulation directly, bypassing gastric acid, digestive enzymes and the liver, with rapid absorption. (Sec. II)"},
      {q:"Pattern: definition pair. Which pair is correctly matched?", lvl:2, opts:["Absolute F → no IV data", "Relative F → IV data as the reference", "Vd → a real anatomic volume", "Total AUC → extent of absorption"], a:3, r:"Total AUC reflects extent of absorption; absolute uses IV data, relative has none; Vd is theoretical. (Sec. IV, V)"},
      {q:"Pattern: Table 3 recall. Which route-bioavailability pair is correct?", lvl:2, opts:["Transdermal `80 - 100`", "Rectal `80 - 100`", "Oral `75 - 100`", "IM `30 - <100`, may be painful"], a:0, r:"IV `100`, transdermal `80 - 100`, IM `75 - <100`, SC `75 - 100`, rectal `30 - <100`, oral `5 - <100`. (Sec. IV)"},
      {q:"Pattern: distribution logic. A drug has a very large Vd. Which statement fits?", lvl:3, opts:["It stays mainly in the plasma", "It is highly albumin bound", "Its plasma level is high", "It binds strongly to tissue"], a:3, r:"Greater tissue binding → low blood concentration → large Vd. (Sec. V)"},
      {q:"Pattern: kinetics discriminator. A drug's elimination rate stays the same when its dose is doubled. This is:", lvl:3, opts:["First-order kinetics", "Zero-order kinetics", "Linear kinetics", "Exponential decay"], a:1, r:"Zero order: a constant amount per unit time, independent of concentration. (Sec. VI, VII)"},
      {q:"Pattern: Phase I outcome. Which statement about Phase I is true?", lvl:2, opts:["It always inactivates drugs", "It only conjugates glucuronic acid", "It occurs only in the kidney", "It may activate or toxify drugs"], a:3, r:"Phase I may increase, decrease or not affect activity: malathion → malaoxon, enalapril → enalaprilat. (Sec. VI)"},
      {q:"Pattern: Phase II pairing. Which conjugation-example pair is correct?", lvl:2, opts:["Methylation → morphine", "Acetylation → isoniazid", "Glycine → epinephrine", "Sulfation → isoniazid, dapsone"], a:1, r:"Acetylation → isoniazid; morphine is glucuronidated; epinephrine is methylated; salicylic acid takes glycine. (Sec. VI)"},
      {q:"Pattern: renal step. A highly protein-bound drug is cleared mostly by one renal process that it slows. Which?", lvl:3, opts:["Tubular secretion", "Distal reabsorption", "Glomerular filtration", "Biliary excretion"], a:2, r:"Protein binding prolongs clearance by glomerular filtration: only free drug is filtered. (Sec. VII, IX)"},
      {q:"Pattern: computation chain. Vd `0.5 L/kg`, `15 kg`, Cp `15 mg/L`. The first step is:", lvl:3, opts:["`15 ÷ 0.5` = `30 L`", "`0.5 x 15` = `7.5 L`", "`15 x 15` = `225 L`", "`0.693 ÷ 15`"], a:1, r:"Adjust Vd to the weight first: `0.5 x 15` = `7.5 L`, then x `15 mg/L`. (Sec. IX)"},
      {q:"Pattern: half-life count. How many half-lives pass in `12` hours if t½ = `4` hours?", lvl:3, opts:["`2`", "`4`", "`3`", "`6`"], a:2, r:"n = total time ÷ half-life = `12 ÷ 4` = `3`. (Sec. IX)"},
      {q:"Pattern: dosing formula. Which matches the oral maintenance dose?", lvl:2, opts:["Vd x Cp", "`0.693` x Vd ÷ CL", "Dose ÷ plasma conc", "(TCp x CL) ÷ F"], a:3, r:"Maintenance (oral) = (TCp x CL) ÷ F; Vd x Cp is the loading dose. (Sec. VIII)"},
      {q:"Pattern: integration. Isoniazid is acetylated (Phase II). Which M1 concept changes its effect between patients?", lvl:4, opts:["Ion trapping in the stomach", "Fast vs slow acetylator status", "Chirality of the isoniazid molecule", "First-pass via rectal veins"], a:1, r:"Integration: acetylation varies by acetylator status (M1 pharmacogenetics); slow acetylators keep higher levels. (Sec. VI)"},
      {q:"Pattern: integration. Aspirin is a weak acid. Which M1 principle explains why bicarbonate speeds its excretion?", lvl:4, opts:["Covalent bonding", "Receptor spare capacity", "Stereoselectivity", "Ion trapping by pH"], a:3, r:"Integration: in alkaline urine a weak acid is ionized and cannot be reabsorbed (M1 ion trapping). (Sec. VII)"},
      {q:"Pattern: integration. Salbutamol is given by inhaler for asthma (M3). Which PK point supports the route?", lvl:4, opts:["Rapid onset at the target organ", "Highest oral bioavailability of all", "Depot slow release", "Avoids renal elimination"], a:0, r:"Integration: oral inhalation gives rapid onset by delivering drug to the organ that needs it (M3 rational prescribing). (Sec. II)"},
      {q:"Pattern: integration. Enalapril is an ACE inhibitor. Which later PHARM20 or MED20 topic uses its active form?", lvl:4, opts:["Antiepileptic therapy", "Antiviral therapy", "Antihypertensive therapy", "General anesthetic agents"], a:2, r:"Integration: enalaprilat blocks ACE in hypertension management (cardiovascular pharmacology). (Sec. VI)"},
      {q:"Pattern: integration. The superior rectal vein drains to the portal system. Which anatomy fact explains rectal first-pass?", lvl:4, opts:["Superior rectal → inferior mesenteric", "Inferior rectal → portal vein", "Middle rectal → splenic vein", "Inferior rectal → liver directly via IVC"], a:0, r:"Integration: superior rectal → inferior mesenteric → portal vein → liver (anatomy). (Sec. II)"},
      {q:"Pattern: integration. Vitamin B12 is absorbed by endocytosis. Which gut segment does physiology name as its site?", lvl:4, opts:["Terminal ileum", "Gastric fundus", "Duodenal bulb", "Sigmoid colon"], a:0, r:"Integration: B12 is absorbed in the terminal ileum (physiology); the trans names endocytosis as the mechanism. (Sec. III)"},
      {q:"Pattern: not enough data. Two drugs share a `4`-hour half-life. Which can you conclude without Vd?", lvl:3, opts:["They have equal clearance", "Both need equal loading doses", "Both have equal oral bioavailability", "Both reach steady state by `16` h"], a:3, r:"Steady state ≈ `4` t½ = `16` h for both; clearance and loading dose need Vd. (Sec. VIII)"}
    ]}
  ],
  match: [
    {id:"m4-match1", title:"Route and its key feature", left:"Route", right:"Feature", pairs:[
      ["Oral","Most convenient, first-pass effect may be significant"],
      ["Sublingual","Under the tongue, no first-pass effect"],
      ["Buccal","Between the cheek and gum"],
      ["Rectal","About half bypasses the liver"],
      ["Intravenous","Most accurate dose, bioavailability `100`"],
      ["Intramuscular","Depot preparations for longer effect"],
      ["Subcutaneous","Insulin and vaccines"],
      ["Intrathecal","Directly into the CSF"],
      ["Transdermal","Sustained delivery through a patch"]
    ]},
    {id:"m4-match2", title:"Mechanism of absorption", left:"Mechanism", right:"Feature", pairs:[
      ["Passive diffusion","Down the gradient, not saturable"],
      ["Facilitated diffusion","Carrier, no energy, saturable"],
      ["Active transport","ATP-driven, against the gradient"],
      ["Endocytosis","Vitamin B12 across the gut wall"],
      ["Exocytosis","Release of neurotransmitters from vesicles"]
    ]},
    {id:"m4-match3", title:"Drug and its example in the trans", left:"Drug", right:"Point", pairs:[
      ["Salbutamol","Oral inhalational example"],
      ["Oxymetazoline","Nasal inhalational example"],
      ["Salonpas","Transdermal patch example"],
      ["Insulin","SC route, destroyed by GI enzymes"],
      ["Penicillin G","Unstable in gastric pH"],
      ["Ferrous sulfate","Absorbed better with ascorbic acid"],
      ["Acetaminophen","Vd `67 L`"],
      ["Malathion","Phase I gives the more toxic malaoxon"],
      ["Enalapril","Prodrug of enalaprilat"],
      ["Ethanol","Zero order, `13 to 15 mg` per dL per hour"],
      ["Methamphetamine","Weak base, cleared faster in acidic urine"],
      ["Aspirin","Weak acid, mixed kinetics at high doses"],
      ["Sodium bicarbonate","Alkalinizes the urine"],
      ["Phenytoin","Michaelis-Menten kinetics"],
      ["Phenobarbital","Loading dose example, `112.5 mg`"]
    ]},
    {id:"m4-match4", title:"Phase II conjugation and example", left:"Conjugation", right:"Example", pairs:[
      ["Glucuronidation","Morphine, diazepam, digoxin"],
      ["Acetylation","Isoniazid, dapsone, clonazepam"],
      ["Glutathione conjugation","Ethacrynic acid, bromobenzene"],
      ["Glycine conjugation","Salicylic acid, benzoic acid"],
      ["Sulfation","Estrone, methyldopa"],
      ["Methylation","Dopamine, epinephrine, histamine"],
      ["Water conjugation","Carbamazepine epoxide"]
    ]},
    {id:"m4-match5", title:"Formula and what it computes", left:"Formula", right:"Computes", pairs:[
      ["Dose ÷ plasma conc","Volume of distribution"],
      ["Elimination rate ÷ concentration","Clearance"],
      ["`0.693` x Vd ÷ CL","Half-life"],
      ["Vd x Cp","Loading dose"],
      ["(TCp x CL) ÷ F","Oral maintenance dose"],
      ["AUC oral ÷ AUC IV, dose-corrected","Absolute bioavailability"]
    ]},
    {id:"m4-match6", title:"Distribution and elimination term", left:"Term", right:"Meaning", pairs:[
      ["Albumin","Major carrier of acidic drugs"],
      ["Alpha-1-acid glycoprotein","Major carrier of basic drugs"],
      ["Glomerular filtration","Free drug into Bowman space"],
      ["Proximal tubular secretion","Two active carriers, anions and cations"],
      ["Distal tubular reabsorption","Uncharged drug diffuses back"],
      ["P-glycoprotein","Transporter that reduces absorption"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m4", value: {
  title: "M4 · Pharmacokinetics",
  tables: [
    {title:"Routes and bioavailability", head:["Route","Bioavailability (%)","Key point"], rows:[
      ["**IV**","`100`","Most rapid onset, most accurate dose"],
      ["**Transdermal**","`80 - 100`","Very slow absorption, no first-pass effect"],
      ["**IM**","`75 - <100`","Depot preparations for longer effect"],
      ["**SC**","`75 - 100`","Insulin, vaccines, slower onset"],
      ["**Rectal**","`30 - <100`","Less first-pass effect than oral"],
      ["**Oral**","`5 - <100`","Most convenient, first-pass effect"]
    ]},
    {title:"Absolute vs relative bioavailability", head:["Type","Reference","Example"], rows:[
      ["**Absolute**","IV data (`100%`)","Oral solution vs IV bolus"],
      ["**Relative**","No IV data","Tablet vs capsule, transdermal vs oral"]
    ]},
    {title:"First order vs zero order", head:["Feature","First order","Zero order"], rows:[
      ["Removed per unit time","Constant fraction","Constant amount"],
      ["Curve","Exponential, linear on log scale","Linear, non-linear on log scale"],
      ["Mechanism","Not saturated","Saturated"],
      ["Drugs","Most drugs (`95%`)","Alcohol, warfarin, aspirin, theophylline"]
    ]},
    {title:"Urine pH and elimination", head:["Urine change","Drug type cleared faster","Example"], rows:[
      ["**Acidification**","Weak bases","Methamphetamine"],
      ["**Alkalinization**","Weak acids","Aspirin (sodium bicarbonate)"]
    ]},
    {title:"Key formulas", head:["Parameter","Formula","Trans example"], rows:[
      ["**Vd**","Dose ÷ plasma conc","`1000 ÷ 50` = `20 L`"],
      ["**Clearance**","Elimination rate ÷ conc, or Vd x `0.693` ÷ t½","Phenobarbital `0.0525 L/hr`"],
      ["**Half-life**","`0.693` x Vd ÷ CL","`4` t½ to steady state"],
      ["**Loading dose**","Vd x Cp","Phenobarbital `112.5 mg`"],
      ["**Maintenance dose**","TCp x CL (÷ F if oral)","Phenobarbital `9.45 mg`"]
    ]},
    {title:"Phase I vs Phase II", head:["Feature","Phase I","Phase II"], rows:[
      ["Reaction","Oxidation, reduction, hydrolysis","Conjugation"],
      ["Enzymes","CYP450 (microsomal mixed function oxidase)","Transferases"],
      ["Product","May be more active or more toxic","Polar, usually inactive"],
      ["Examples","Malathion → malaoxon, enalapril → enalaprilat","Isoniazid acetylation, morphine glucuronidation"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
