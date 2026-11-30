/* PATHO20 1st Sem Prelims · M3.1 Inflammation
   Source: our batch's trans (Dr. Gonzalo B. Roman, July 13, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m2.2", module:
{
  id: "m3.1",
  short: "M3.1 · Inflammation",
  meta: "Module 3.1 · Dr. Gonzalo B. Roman · July 13, 2026",
  look: "vivid",
  sections: [
    {
      id: "m3.1-s1",
      title: "I. Inflammation: Definition, Good or Bad, Cardinal Signs",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Roman and the Batch 2028 trans. No textbook chapter is cited, so book-tagged lines are absent in this module."},
        {t:"case", label:"Case 1", prompt:"A 23-year-old man accidentally cuts his finger while slicing vegetables. Two days later, the wound becomes red, warm, swollen, painful, and he cannot fully bend the finger. Why is it red? Why is it warm? Why does it hurt? Why is it swollen? Is this good or bad?"},
        {t:"case", label:"Question", kind:"question", prompt:"As a doctor, will you treat this inflammation, or will you just let it happen?", answer:"When dealing with a patient, always think of the etiology. For a cough, you do not treat the cough, you treat its cause: antibiotics if bacterial, an antihistamine if allergic; only if it is so severe that the patient cannot sleep at night would you give dextromethorphan or an anticough medication. ALWAYS TREAT THE CAUSE."},
        {t:"case", label:"Question", kind:"question", prompt:"Is inflammation good or bad?", answer:"It can be both: good when it is the body's response to pathogens, bad when it becomes a complication."},
        {t:"prose", text:"**Inflammation** is the ==protective response of vascularized living tissues== to infection, tissue injury or other harmful stimuli, designed to eliminate the cause of injury, remove necrotic cells, and initiate tissue repair."},
        {t:"case", label:"Question", kind:"question", prompt:"Are all tissues vascularized?", answer:"No. Hair, nails and cartilage are not vascularized. In nails, what is inflamed is the nail bed. Cartilage heals very slowly because it is avascular, and what becomes inflamed is the surrounding tissue."},
        {t:"figrow", figs:[
          {slot:"m3.1-f1", label:"Figure No. 1", caption:"Examples of inflamed tissues.", describes:"Photographs of red, swollen inflamed body parts."},
          {slot:"m3.1-f2", label:"Figure No. 2", caption:"Viral conjunctivitis.", describes:"A red, injected eye with watery discharge."},
          {slot:"m3.1-f3", label:"Figure No. 3", caption:"Inflamed tonsils.", describes:"Enlarged red tonsils with yellowish exudate before treatment, and a cleared throat after."}
        ]},
        {t:"list", items:[
          "The most common cause of **viral conjunctivitis** is viruses, which is why it is usually easily transmitted.",
          "It is **not** transmitted by looking at a person, a common misconception. It is contracted by direct or indirect contact (e.g., an infected person touches the back of a chair, and a healthy person touches the same spot and rubs their eyes).",
          "**Inflamed tonsils: will you treat?** Definitely. This is very common among children. Because of the yellowish excretions in the tonsils, it is most likely bacterial, so treat with antibiotics."
        ]},
        {t:"table", head:["Why inflammation is good","Why inflammation is bad"], rows:[
          ["Eliminates infectious agents (bacteria, viruses, fungi, parasites)","**Excessive**: collateral damage to normal tissues"],
          ["Removes dead or damaged tissue (e.g., dead, non-functional cardiac myocytes after myocardial infarction are removed through inflammation)","**Persistent (chronic)**: fibrosis and organ dysfunction"],
          ["Initiates tissue repair and wound healing","**Directed against self-antigens**: autoimmune diseases"],
          ["Prevents the spread of infection; activates both the innate and adaptive immune systems","**Triggered by harmless substances**: allergic reactions"]
        ]},
        {t:"figure", slot:"m3.1-f4", label:"Figure No. 4", caption:"Inflammation complications.", describes:"Complications that follow when inflammation is not controlled."},
        {t:"head", text:"What is inflammation? The five cardinal signs"},
        {t:"prose", text:"Inflammation is a protective response to injury, infection or damage. Its goal is to ==eliminate the cause, clear debris and initiate repair==."},
        {t:"table", title:"Five cardinal signs of inflammation", head:["Sign","Meaning","Cause"], rows:[
          ["**Rubor**","Redness","Vasodilation"],
          ["**Calor**","Heat","Increased blood flow"],
          ["**Tumor**","Swelling","Increased vascular permeability. Strictly speaking, tumor is any enlargement; it does not necessarily mean a mass or neoplasm, it can be simple swelling"],
          ["**Dolor**","Pain","Bradykinin, prostaglandins, pressure: swelling (edema) increases tissue pressure, which compresses the nerves"],
          ["**Functio laesa**","Loss of function","Pain plus tissue injury"]
        ], caption:"Each sign maps to one vascular or mediator event."},
        {t:"figrow", figs:[
          {slot:"m3.1-f5", label:"Figure No. 5", caption:"Five cardinal signs of inflammation.", describes:"A diagram naming rubor, calor, tumor, dolor and functio laesa."},
          {slot:"m3.1-f5-2", label:"Figure No. 5 (second)", caption:"Dolor.", describes:"A person holding a painful body part."},
          {slot:"m3.1-f5-3", label:"Figure No. 5 (third)", caption:"Redness.", describes:"Reddened inflamed skin."}
        ]},
        {t:"note", label:"Source note", text:"The trans numbers three figures as Figure No. 5 (the five signs, Dolor and Redness). All are kept; the second and third are labelled (second) and (third)."},
        {t:"figrow", figs:[
          {slot:"m3.1-f6", label:"Figure No. 6", caption:"Calor.", describes:"An illustration of heat from an inflamed area."},
          {slot:"m3.1-f7", label:"Figure No. 7", caption:"Tumor.", describes:"A swollen body part."},
          {slot:"m3.1-f8", label:"Figure No. 8", caption:"Functio laesa.", describes:"A person unable to use an inflamed limb."},
          {slot:"m3.1-f9", label:"Figure No. 9", caption:"Five cardinal signs of inflammation.", describes:"A summary panel of the five signs."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is the cut finger in Case 1 red and warm? 2. Why does it swell and hurt? 3. Why does avascular cartilage not show classic inflammation?", answer:"1. Vasodilation sends more blood to the area (rubor) and increased blood flow brings heat (calor). 2. Increased vascular permeability lets fluid out (tumor); bradykinin and prostaglandins sensitize nerves and the edema raises tissue pressure on nerves (dolor). 3. Inflammation is a response of vascularized tissue; without vessels there is no vasodilation or exudate, so the surrounding vascularized tissue is what becomes inflamed."}
      ]
    },
    {
      id: "m3.1-s2",
      title: "II. Acute versus Chronic Inflammation, Participants and Causes",
      blocks: [
        {t:"table", title:"Table No. 1 · Acute vs. Chronic Inflammation", head:["Feature","Acute","Chronic"], rows:[
          ["Onset","Rapid (minutes to hours)","Slow (days to weeks)"],
          ["Cells involved (key)","**Neutrophils** (polymorphonuclear leukocytes, PMNs)","**Macrophages, lymphocytes** (mononuclear cells, particularly monocytes and lymphocytes)"],
          ["Duration","Short","Long-lasting"],
          ["Dominant events","Vascular events","Persistent stimulus; simultaneous tissue destruction and repair; area may become fibrotic (e.g., tuberculosis in the lungs)"],
          ["Tissue injury","Usually mild and self-limited","May be severe and progressive"],
          ["Outcome","Resolution, abscess, scar","Tissue destruction, fibrosis"]
        ], caption:"Neutrophils mean acute; macrophages and lymphocytes mean chronic."},
        {t:"prose", text:"Example, **chronic alcoholism**: alcohol damages hepatocytes, and in chronic use, repeated injury and repair can eventually lead to hepatocyte necrosis. Occasional alcohol intake may cause temporary hepatocyte damage that the liver can repair and regenerate."},
        {t:"head", text:"Acute inflammation overview"},
        {t:"list", items:[
          "Short duration, with prominent vascular and cellular events. Main cell: the **neutrophil**. Characteristic of infections, trauma and necrosis.",
          "Polymorphonuclear cells have a nucleus with many forms, while neutrophils are numerous and have a segmented nucleus. Basophils have blue granules and eosinophils red granules: these names refer to the granules, not the nucleus.",
          "**Mononuclear cells** contain one nucleus: lymphocytes, plasma cells and histiocytes. Histiocytes are part of the **mononuclear phagocyte system (MPS)**, scavengers located all over the body."
        ]},
        {t:"head", text:"Major participants and causes"},
        {t:"columns", head:["Major participants","Causes of inflammation"], cols:[
          ["Blood vessels","Leukocytes","Various plasma proteins"],
          ["Trauma or physical injury","Chemical injury","Infections: bacterial, viral, fungal, parasitic","Tissue necrosis: ischemia, thermal injury, trauma","Foreign bodies: splinters, dirt, sutures","Immune reaction: hypersensitivity"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does tuberculosis cause chronic rather than acute inflammation? 2. Why can an occasional drink be repaired while chronic drinking leads to necrosis?", answer:"1. The stimulus persists, so the response is prolonged, dominated by mononuclear cells, with simultaneous destruction and repair that can become fibrotic. 2. A single injury is repaired and the liver regenerates; repeated injury and repair over time eventually overwhelm it and hepatocytes undergo necrosis."}
      ]
    },
    {
      id: "m3.1-s3",
      title: "III. The Inflammatory Reaction and Recognition of Injury",
      blocks: [
        {t:"flow", label:"Diagram 1", title:"The inflammatory reaction, step by step (tonsillitis example)", nodes:[
          {t:"Recognition", sub:"Of the noxious agent: Streptococcus enters the tonsils {OT}; glove powder in the peritoneal cavity causes peritonitis"},
          {t:"Recruitment", sub:"Of leukocytes and plasma proteins: white cells go to the tonsils and detect the bacteria"},
          {t:"Removal", sub:"Phagocytosis; white cells and bacteria die, sometimes even normal tissue: the reason for pus in the tonsils {OT}"},
          {t:"Regulation", sub:"Unregulated, tonsillitis may become pharyngitis and involve the whole throat {OT}, or become uncontrolled (anaphylactic shock)"},
          {t:"Repair", sub:"Macrophages remove necrotic tissue {OT}, then it is repaired to a more or less similar structure"}
        ]},
        {t:"figure", slot:"m3.1-f10", label:"Figure No. 10", caption:"Sequence of events in an inflammatory reaction.", describes:"Microbes are recognized by macrophages, dendritic cells and mast cells; vessels dilate and leak; leukocytes leave the vessel and gather around the microbes to remove them, followed by repair."},
        {t:"list", items:[
          "When microbes get in, **macrophages, dendritic cells and mast cells** (the innate defenses of the body) recognize the microbial proteins as foreign.",
          "This causes initial **vasoconstriction**, but later **vasodilation**, the predominant response: more blood goes to the area, giving redness (rubor) and warmth (calor).",
          "When vessels dilate, gaps between endothelial cells widen and fluid goes out, giving **edema**.",
          "White cells then attach to endothelial receptors: they first roll (**rolling phase**) because attachment is weak, then attach strongly and line up on the endothelium (**margination**), then emigrate to the site of infection guided by chemokines.",
          "Dendritic cells and macrophages elaborate chemical agents that form a gradient attracting white cells (**chemotaxis**). White cells aggregate, phagocytose, and white cells, bacteria and surrounding tissue die because the released granules are not strictly for the bacteria: this is **pus**."
        ]},
        {t:"case", label:"Example", prompt:"An inflamed liver enlarges but is accommodated by the big abdominal cavity. An edematous brain is not accommodated, because the skull gives limited space.", answer:"Edematous brain → increased intracranial pressure → the brain seeks the area of least resistance, the **foramen magnum** {OT} → it squeezes into it → the midbrain, pons and medulla oblongata are constricted → vital centers are compressed → respiratory arrest → the patient dies."},
        {t:"key", label:"Just remember: MECAP", items:["**M**argination","**E**migration","**C**hemotaxis","**A**ggregation","**P**hagocytosis"]},
        {t:"head", text:"Recognition of microbes and damaged cells"},
        {t:"prose", text:"Just as the coastguard patrols our country and recognizes foreign ships, cells such as **dendritic cells** and **natural killer cells** recognize invading bacteria and elaborate enzymes that start the inflammatory reaction. {OT}"},
        {t:"table", head:["Sensor","Where","What it does"], rows:[
          ["**Toll-like receptors (TLRs)**","Plasma membrane, endosomes and cytosol of many cell types: epithelial cells, dendritic cells, macrophages and other leukocytes","The **first line of defense** in the innate immune system; trigger production of molecules involved in inflammation, including adhesion molecules on endothelial cells, cytokines and other mediators {MK}"],
          ["**NOD-like receptors** (cytosolic)","Cytosol","Recognize molecules from damaged cells and activate the **inflammasome**, which induces production of the cytokine **IL-1**"],
          ["**Fc and complement receptors**","Leukocytes","Receptors for the Fc tails of antibodies and complement proteins: the FcγR attaches to the target cell, which is eventually phagocytosed"],
          ["**Circulating proteins**","Plasma","**Complement** reacts against microbes and produces mediators; **mannose-binding lectins** recognize microbial sugars and promote ingestion of the microbe (the trans writes “microwave”); **collectins** also bind and combat microbes"]
        ]},
        {t:"figrow", figs:[
          {slot:"m3.1-f11", label:"Figure No. 11", caption:"Sentinel cells.", describes:"Macrophages, dendritic cells and mast cells stationed in tissues to detect invaders."},
          {slot:"m3.1-f12", label:"Figure No. 12", caption:"Toll-like receptors.", describes:"TLRs on the cell surface and in endosomes binding microbial molecules and signaling to the nucleus."},
          {slot:"m3.1-f13", label:"Figure No. 13", caption:"Cell damage.", describes:"A damaged cell releasing mitochondrial contents and fragmented DNA that are sensed by TLRs."}
        ]},
        {t:"list", items:[
          "Dead cells release mitochondrial damage products and severely damaged DNA, which are recognized by Toll-like receptors, initiating an immune response and an inflammatory response.",
          "The chef whose finger was sliced by a dirty kitchen knife: the wound gets infected, these cells are activated and produce an inflammatory response; once they recognize injury, they release **chemical mediators**.",
          "Injury, whatever it is (bacteria or dead cells), stimulates the recognition cells, which release chemical mediators that start the inflammatory reaction."
        ]},
        {t:"figrow", figs:[
          {slot:"m3.1-f14", label:"Figure No. 14", caption:"Toll-like receptors.", describes:"TLR signaling from microbial and damage products to transcription of inflammatory genes."},
          {slot:"m3.1-f15", label:"Figure No. 15", caption:"Innate immunity.", describes:"Components of innate immunity: epithelial barriers, phagocytes, dendritic cells, NK cells and complement."},
          {slot:"m3.1-f16", label:"Figure No. 16", caption:"Mechanisms of antibody-mediated effector functions.", describes:"Antibody-coated microbes bound by Fc receptors on phagocytes, activating complement and phagocytosis."}
        ]},
        {t:"note", label:"Links to", text:"M2.2 Pyroptosis: the inflammasome and IL-1 drive pyroptotic, fever-producing cell death."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does brain edema kill while liver edema does not? 2. Why do dead cells trigger inflammation even without microbes?", answer:"1. The skull cannot expand, so edema raises intracranial pressure and herniates the brain through the foramen magnum, compressing the vital centers; the abdomen accommodates an enlarged liver. 2. Damaged cells release mitochondrial products and damaged DNA that TLRs recognize, so the same sensors that detect microbes start the response."}
      ]
    },
    {
      id: "m3.1-s4",
      title: "IV. Acute Inflammation: Vascular and Cellular Events",
      blocks: [
        {t:"prose", text:"Acute inflammation has `3` major components: dilation of small vessels, increased permeability of the microvasculature, and **emigration** of leukocytes."},
        {t:"head", text:"Vascular events"},
        {t:"list", items:[
          "When there is injury, the first thing that happens is **vasodilation**, increased blood flow (redness, heat). A straight red line on scratched skin is vasodilation, a small inflammation from physical injury.",
          "**Increased permeability**: the area is not only red but edematous around the redness. With vasodilation the space between endothelial cells becomes bigger and fluid gets out. **Contraction of endothelial cells** opens interendothelial gaps, elicited by histamine, bradykinin, leukotrienes and other mediators; plasma proteins leak out (edema).",
          "**Stasis** leads to leukocyte margination along the endothelium, mediated by histamine, bradykinin and prostaglandins."
        ]},
        {t:"flow", label:"Diagram 2", title:"Vascular events in order", style:"vertical", nodes:[
          {t:"Initial transient vasoconstriction of arterioles"},
          {t:"Persistent progressive vasodilation"},
          {t:"Elevation of the local hydrostatic pressure"},
          {t:"Increase in vascular permeability"},
          {t:"Transudation of fluid into the extracellular space"},
          {t:"Slowing or stasis of microcirculation"},
          {t:"Leukocyte margination"}
        ]},
        {t:"note", label:"Doc said", text:"River analogy: the center of a river is fast and pushes you forward (laminar flow); the sides are slower from friction with the banks. If the river widens, the flow slows and you can reach the sides. Normally blood flows fast and white cells just travel along (liver, IVC, heart, lungs); once they reach the injured finger, the dilated vessels slow them down and chemical mediators (selectins and integrins) spread."},
        {t:"figure", slot:"m3.1-f17", label:"Figure No. 17", caption:"Principal mechanisms of increased vascular permeability in inflammation, their features and underlying causes.", describes:"A: normal vessel with leukocytes and plasma proteins inside an intact endothelium. B: retraction of endothelial cells, induced by histamine and other mediators, rapid and short-lived (minutes). C: endothelial injury, caused by burns and some microbial toxins, rapid and may be long-lived (hours to days)."},
        {t:"table", fromFig:"Figure No. 17", head:["Mechanism","Cause","Timing"], rows:[
          ["**Retraction of endothelial cells**","Histamine, other mediators","Rapid and short-lived (minutes)"],
          ["**Endothelial injury**","Burns, some microbial toxins","Rapid; may be long-lived (hours to days)"]
        ]},
        {t:"head", text:"Cellular events"},
        {t:"table", title:"Cellular events and their molecules", head:["Step","Mediated by"], rows:[
          ["**1. Margination and rolling**","**Selectins**: secreted by endothelial cells of the injured vessel; they act as brakes, so leukocytes slow down"],
          ["**2. Adhesion**","**Integrins**: leukocytes adhere, marginate and line up along the vessel"],
          ["**3. Transmigration**","**PECAM-1 (CD31)**: leukocytes go out by diapedesis"],
          ["**4. Chemotaxis**","**C5a, IL-8, LTB4**"],
          ["**5. Phagocytosis**","**Opsonins (IgG, C3b)**"]
        ], caption:"Selectins slow, integrins stick, PECAM-1 lets them out."},
        {t:"list", items:[
          "Leukocytes go by chemotaxis to the bacteria, aggregate and phagocytose them, but die in the process. Dead bacteria plus dead leukocytes = **pus**, which heals by itself; if it is big, it is an **abscess** and has to be drained.",
          "Example: in the class slide of **acute appendicitis**, there are plenty of white cells and neutrophils; there is so much damage that it causes liquefactive necrosis of the appendix.",
          "End result: bacteria or injury → inflammation → vessels dilate → fluid goes out → WBCs go out → phagocytosis of dead tissue, initiating repair."
        ]},
        {t:"figrow", figs:[
          {slot:"m3.1-f18", label:"Figure No. 18", caption:"Sequential events in acute inflammation.", describes:"Vessel constricts then dilates, leukocytes marginate along the endothelium, emigrate and phagocytose microorganisms."},
          {slot:"m3.1-f19", label:"Figure No. 19", caption:"White cells lining the blood vessel wall.", describes:"A vessel with neutrophils lined up along its endothelium (margination)."}
        ]},
        {t:"figrow", figs:[
          {slot:"m3.1-f20", label:"Figure No. 20", caption:"Adhesion and migration.", describes:"Leukocytes roll on P- and E-selectin via sialyl-Lewis X glycoprotein, chemokines activate integrins to high affinity, they adhere stably to ICAM-1 and migrate through the endothelium via PECAM-1 (CD31) toward macrophages with microbes."},
          {slot:"m3.1-f21", label:"Figure No. 21", caption:"The multistep process of leukocyte migration through blood vessels, shown for neutrophils.", describes:"Rolling, integrin activation by chemokines, stable adhesion and migration through the endothelium, toward the cytokines (TNF, IL-1) made by a macrophage at the site of injury."}
        ]},
        {t:"head", text:"Leukocyte chemotaxis"},
        {t:"list", items:[
          "**Chemotaxis** is locomotion of leukocytes along a chemical gradient. Exogenous and endogenous substances act as chemoattractants.",
          "The most common **exogenous** factors are bacterial products such as toxins (the trans writes that they are attracted to white cells; see the note below).",
          "**Endogenous** chemoattractants: cytokines; complement components (**C5a**); arachidonic acid metabolites, mainly leukotriene B4 (**LTB4**)."
        ]},
        {t:"note", label:"AI suggests", text:"The trans says bacterial toxins “are attracted to white cells”. The direction runs the other way: bacterial products are chemoattractants, so the **white cells move toward them** along the gradient (Figure No. 22)."},
        {t:"figure", slot:"m3.1-f22", label:"Figure No. 22", caption:"Gradient and chemotaxis.", describes:"A round leukocyte polarizes, protruding a leading edge toward the higher concentration of chemoattractant and contracting its rear edge, moving along the gradient."},
        {t:"head", text:"Neutrophils and phagocytosis"},
        {t:"columns", head:["Neutrophil functions","Steps of phagocytosis"], cols:[
          ["Phagocytosis of microbes","Killing via reactive oxygen species (ROS)","Degranulation: enzymes (e.g., elastase)","Short-lived (`~24-48 hrs`)"],
          ["Recognition and attachment of the particle","Engulfment with formation of a phagocytic vacuole (phagosome)","Killing of the microbe: granules with myeloperoxidase and other enzymes, lysosomes and phagolysosomes; soluble debris released"]
        ]},
        {t:"prose", text:"The two major phagocytes are **neutrophils** and **macrophages**. Lysosomal enzymes enter the phagolysosome and kill the bacteria; the debris goes out. Even the white cell dies, which is why there is pus."},
        {t:"table", title:"Intracellular destruction of microbes", head:["Weapon","Detail"], rows:[
          ["**Reactive oxygen species**","Phagocyte oxidase oxidizes NADPH to produce **superoxide anion**, a major ROS; in a neutrophil this is accompanied by oxygen consumption, the **respiratory burst**"],
          ["**Nitric oxide**","Three types: endothelial (**eNOS**), neuronal (**nNOS**), inducible (**iNOS**)"],
          ["**Lysosomal enzymes**","Released into the phagolysosome"]
        ]},
        {t:"note", label:"Links to", text:"M2.2 Mechanisms of cell injury: the same superoxide that kills microbes injures host cells (Figure No. 39 of M2.2)."},
        {t:"head", text:"Termination of the acute response"},
        {t:"list", items:[
          "Inflammation declines after the offending agents are removed.",
          "Neutrophils have a short half-life in tissue and die by **apoptosis** within several hours or a few days after leaving the blood.",
          "Stop signals are triggered, for example a switch from proinflammatory **leukotrienes** to anti-inflammatory **lipoxins**."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a leukocyte need selectins before integrins? 2. Why is pus made of dead host tissue as well as bacteria? 3. Why does acute inflammation stop by itself?", answer:"1. Blood flow is fast; selectins act as brakes so the leukocyte slows and rolls, then integrins give the firm adhesion that lets it line up and transmigrate via PECAM-1. 2. The granules and enzymes neutrophils release are not strictly for the bacteria, so the white cells and surrounding tissue die too. 3. Once the agent is removed, short-lived mediators disappear, neutrophils die by apoptosis within hours to days, and leukotrienes switch to lipoxins."}
      ]
    },
    {
      id: "m3.1-s5",
      title: "V. Chemical Mediators of Inflammation",
      blocks: [
        {t:"list", items:[
          "Main groups: **vasoactive amines** (histamine, serotonin); **arachidonic acid metabolites** (prostaglandins for fever and pain, leukotrienes); **cytokines** (TNF-α, IL-1, IL-6); **plasma proteins** (complement C3a, C5a: anaphylatoxins); **nitric oxide and ROS**. {OT}",
          "Mediators are either secreted by cells or generated from plasma proteins; active mediators are produced only in response to offending stimuli.",
          "Most mediators are **short-lived**: once the cause is removed, the mediators are removed as well. One mediator can stimulate the release of others."
        ]},
        {t:"note", label:"Doc said", text:"With tonsillitis or any inflammation you lose your appetite; patients say “wala akong gana kumain.” TNF kills your appetite."},
        {t:"head", text:"Vasoactive amines"},
        {t:"table", head:["Amine","Source","Action"], rows:[
          ["**Histamine**","Mast cells (major source)","Dilation of arterioles and increased permeability of venules; usually in allergic reactions"],
          ["**Serotonin**","Platelets and certain neuroendocrine cells","Not detailed in the trans"]
        ]},
        {t:"head", text:"Arachidonic acid metabolites"},
        {t:"prose", text:"**Prostaglandins** and **leukotrienes** are lipid mediators produced from arachidonic acid. They stimulate vascular and cellular reactions in acute inflammation: vasodilation and recruitment of leukocytes."},
        {t:"table", head:["Metabolite","Made by","Key actions"], rows:[
          ["**Prostaglandins**","Mast cells, macrophages, endothelial cells and many others","Most important in inflammation: PGE2, PGD2, PGF2, PGI2 (prostacyclin) and thromboxane A2. **PGD2** is the major prostaglandin of mast cells, with PGE2: vasodilation and increased permeability of postcapillary venules. Involved in the pathogenesis of **pain and fever**"],
          ["**Thromboxane A2**","Platelets (thromboxane synthase)","Potent platelet-aggregating agent and **vasoconstrictor**"],
          ["**Prostacyclin (PGI2)**","Not stated","**Vasodilator** and inhibitor of platelet aggregation"],
          ["**Leukotrienes**","Leukocytes and mast cells, by **lipoxygenase**","Vascular and smooth muscle reactions; leukocyte recruitment"],
          ["**Lipoxins**","Not stated","Suppress inflammation by inhibiting neutrophil chemotaxis and adhesion to endothelium; mostly a **stop signal**"]
        ], caption:"Thromboxane A2 and prostacyclin are opposites."},
        {t:"table", title:"Table No. 2 · Principal Actions of Arachidonic Acid Metabolites in Inflammation", head:["Action","Eicosanoid"], rows:[
          ["Vasodilation","Prostaglandins: PGI2 (prostacyclin), PGE1, PGE2, PGD2"],
          ["Vasoconstriction","Thromboxane A2; leukotrienes C4, D4, E4"],
          ["Increased vascular permeability","Leukotrienes C4, D4, E4"],
          ["Chemotaxis, leukocyte adhesion","Leukotriene B4; HETE (hydroxyeicosatetraenoic acid)"]
        ]},
        {t:"note", label:"Doc said", text:"There are so many chemical mediators; remember only the important ones. What will produce fever? Pain? Vasodilation?"},
        {t:"head", text:"Cytokines and chemokines"},
        {t:"prose", text:"**Cytokines** are proteins that mediate and regulate immune and inflammatory reactions."},
        {t:"list", items:[
          "**TNF and IL-1** promote adhesion of leukocytes to endothelium and their migration through vessels. They are produced mainly by activated macrophages and dendritic cells; TNF is also produced by T lymphocytes and mast cells.",
          "Their most important roles: **endothelial activation** and **activation of leukocytes** and other cells; they also induce systemic reactions and regulate energy balance by promoting lipid and protein mobilization and **suppressing appetite**.",
          "**Chemokines** act primarily as chemoattractants; there are about `40` different chemokines in `4` major groups."
        ]},
        {t:"table", head:["Chemokine group","Acts on"], rows:[
          ["**C-X-C**","Primarily neutrophils (e.g., **IL-8**)"],
          ["**C-C**","Include monocyte chemoattractant protein, eotaxin, macrophage inflammatory protein-1α"],
          ["**C**","Specific for lymphocytes"],
          ["**CX3C**","Potent chemoattractant activity for monocytes and T cells"]
        ]},
        {t:"head", text:"Complement system"},
        {t:"list", items:[
          "A collection of plasma proteins (more than `20`) that function mainly in host defense against microbes, participating in both innate and adaptive immunity.",
          "Present in inactive forms in plasma and activated by proteolytic enzymes in an enzymatic cascade. ==The critical step is proteolysis of the third component, C3==, through the **classical**, **alternative** or **lectin** pathway.",
          "Three main functions: **inflammation**; **opsonization and phagocytosis** (invaders are tagged so the macrophage can recognize them); **cell lysis**. It releases alarm proteins, attracts white cells to the battle site and tags invaders for destruction."
        ]},
        {t:"figure", slot:"m3.1-f23", label:"Figure No. 23", caption:"Complement activation.", describes:"The alternative, classical and lectin pathways each make C3 convertase. C3a and C5a cause inflammation (recruitment and activation of leukocytes), C3b deposited on the microbe is recognized by phagocytes (phagocytosis), and C5b with C6-9 forms the membrane attack complex (lysis of the microbe)."},
        {t:"table", head:["Product","Function"], rows:[
          ["**C3a, C5a**","Inflammation"],
          ["**C3b**","Phagocytosis (opsonin)"],
          ["**MAC** (membrane attack complex)","Cell lysis"]
        ], caption:"All three pathways converge on C3 convertase."},
        {t:"head", text:"Opsonization", lvl:2},
        {t:"prose", text:"**Opsonization** is the coating of foreign particles, like bacteria, with proteins called **opsonins**, making them more susceptible to phagocytosis: like tagging a target for destruction."},
        {t:"figtext", side:"right", fig:{slot:"m3.1-f24", label:"Figure No. 24", caption:"Opsonization and phagocytosis.", describes:"A bacterium tagged with C3 and C4 is bound by receptors on a phagocyte and engulfed."},
          head:"Only the tagged are eaten",
          paras:["The bacteria are tagged with C3 and C4, and the phagocyte recognizes that.","Since only the bacteria are tagged, the phagocyte attacks only what is tagged, not normal cells. {OT}"]},
        {t:"list", items:["**Other mediators**: platelet activating factors, products of coagulation, kinins, neuropeptides."]},
        {t:"head", text:"Must-know mediators {MK}"},
        {t:"table", head:["Mediator","Nickname","Action"], rows:[
          ["**Histamine**","“The Fire Alarm”","Fast; vasodilation; increased permeability. The **earliest** vasoactive mediator"],
          ["**Bradykinin**","“The Pain Generator”","Pain; vasodilation"],
          ["**Prostaglandin**","“The Fever Producer”","Pain; fever"],
          ["**Leukotrienes**","","Chemotaxis"],
          ["**TNF**","“The General”","Activates the endothelium; recruits leukocytes"],
          ["**IL-1**","“The Thermostat”","Fever"],
          ["**IL-8**","“The GPS”","Calls neutrophils to the site of injury"],
          ["**C5a**","","Chemotaxis; potent chemotactic factor for neutrophils"],
          ["**C3a**","","Histamine release"]
        ], caption:"Bradykinin and PGE2 are the major pain mediators; IL-1 and TNF cause fever and suppress appetite. {MK}"},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do NSAIDs reduce both fever and pain? 2. Why does a bee sting swell within minutes? 3. Why does C3 cleavage matter so much?", answer:"1. Prostaglandins are the fever producers and, with bradykinin, the pain mediators; blocking their production reduces both. 2. Histamine, the earliest vasoactive mediator, dilates arterioles and increases venular permeability. 3. It is the critical step where all three pathways converge, giving C3a for inflammation and C3b for opsonization."},
        {t:"note", label:"Links to", text:"PHARM20 NSAIDs and antihistamines: they act on prostaglandin synthesis and histamine receptors respectively."}
      ]
    },
    {
      id: "m3.1-s6",
      title: "VI. Morphological Patterns of Inflammation",
      blocks: [
        {t:"table", head:["Pattern","What it is","Examples"], rows:[
          ["**Serous**","Acute inflammation with exudation of thin, watery, serum-like fluid rich in serum proteins, from plasma (increased capillary permeability) or secreted by cells lining body cavities; typically no microbes or many leukocytes","Skin blisters; effusions in pleural, pericardial and peritoneal cavities"],
          ["**Fibrinous**","Fibrin formed from fibrinogen by a local procoagulant stimulus; fibrin deposition after inflammation; the trans says it is characterized by marked fibrosis","Lining of body cavities: meninges, pericardium, pleura"],
          ["**Purulent (abscess)**","**Pus**: exudate of neutrophils, liquefied debris of necrotic cells and edema fluid. **Abscess**: localized collection of pus","Abscess, suppurative tonsillitis, suppurative appendicitis, lung abscesses in bronchopneumonia"],
          ["**Ulcer**","Local defect or excavation of an organ surface from sloughing of inflamed necrotic tissue","Mucosa of mouth, intestinal or genitourinary tract; skin and subcutaneous tissue of lower extremities"]
        ], caption:"Serous is watery, fibrinous sticky, purulent pus-filled, ulcer a crater."},
        {t:"note", label:"AI suggests", text:"Fibrinous inflammation is defined by **fibrin** deposition; fibrosis is what follows if the fibrin is not cleared and becomes organized into scar (as in the restricted pericardium the trans describes). Read “marked fibrosis” as that late outcome."},
        {t:"figrow", figs:[
          {slot:"m3.1-f25", label:"Figure No. 25", caption:"Serous inflammation: low-power cross-section of a skin blister, the epidermis separated from the dermis by a focal collection of serous effusion.", describes:"Epidermis lifted off the dermis with a clear space beneath."},
          {slot:"m3.1-f26", label:"Figure No. 26", caption:"Skin blister.", describes:"A tense, fluid-filled blister on the skin."}
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"If you have a blister like Figure No. 26, should you puncture it?", answer:"No. The intact epidermis still provides a protective barrier against bacterial infection, so leave it alone; in most cases it ruptures or heals on its own. When it ruptures, keep it clean (cover with gauze) to prevent infection."},
        {t:"figtext", side:"right", fig:{slot:"m3.1-f27", label:"Figure No. 27", caption:"Fibrinous pericarditis: (A) deposits of fibrin on the pericardium; (B) a pink meshwork of fibrin exudate (F) overlies the pericardial surface (P).", describes:"A shaggy, roughened heart surface and a pink fibrin layer on the pericardium."},
          head:"A rough, restricted heart",
          paras:["When the heart pumps, its surface is supposed to be smooth.","With fibrinous pericarditis it becomes difficult for the heart because there is restriction."]},
        {t:"figrow", figs:[
          {slot:"m3.1-f28", label:"Figure No. 28", caption:"Abscess, suppurative tonsillitis and suppurative appendicitis.", describes:"A skin abscess, tonsils with yellow pus, and a swollen appendix with exudate."},
          {slot:"m3.1-f29", label:"Figure No. 29", caption:"Purulent inflammation: (A) multiple bacterial abscesses (arrows) in the lung in bronchopneumonia; (B) the abscess contains neutrophils and cellular debris, surrounded by congested vessels.", describes:"Lung with scattered yellow abscesses; microscopically a dense collection of neutrophils."}
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Should you puncture an abscess?", answer:"Yes. It should be drained through an incision. Undrained, healing takes much longer because it holds a large amount of dead cells and debris that macrophages cannot clear efficiently; draining removes that material so the wound heals more quickly."},
        {t:"figrow", figs:[
          {slot:"m3.1-f30", label:"Figure No. 30", caption:"Aphthous ulcer, singaw in Filipino: hot, red, painful, and sometimes you cannot function properly.", describes:"A small round white ulcer with a red rim on the inner lip."},
          {slot:"m3.1-f31", label:"Figure No. 31", caption:"Venous ulcer, particularly in diabetic foot (as captioned in the trans).", describes:"An open ulcer on the lower leg or foot."},
          {slot:"m3.1-f32", label:"Figure No. 32", caption:"Ulcer: (A) a chronic duodenal ulcer; (B) low-power cross-section of a duodenal ulcer crater with acute inflammatory exudate in its base.", describes:"A punched-out duodenal crater and its microscopic section."}
        ]},
        {t:"note", label:"AI suggests", text:"The trans captions Figure No. 31 “Venous ulcer, particularly in diabetic foot”. Venous ulcers come from venous insufficiency; diabetic foot ulcers are usually neuropathic or arterial, so these are two different kinds of lower-extremity ulcer."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why leave a blister intact but drain an abscess? 2. Why does fibrinous pericarditis restrict the heart?", answer:"1. A blister's intact epidermis is a barrier against infection and the serous fluid resolves on its own; an abscess holds dead cells and debris that macrophages cannot clear efficiently, so it must be removed. 2. Fibrin deposits roughen the normally smooth pericardial surface and, if organized, restrict cardiac movement."}
      ]
    },
    {
      id: "m3.1-s7",
      title: "VII. Outcomes, Chronic and Granulomatous Inflammation",
      blocks: [
        {t:"checks", label:"Diagram 3", title:"Outcomes of acute inflammation", tone:"accent", items:[
          {t:"Complete resolution", sub:"Ideal: once the bacteria are killed, everything goes back to normal"},
          {t:"Healing with fibrosis", sub:"Scar formation"},
          {t:"Progression to chronic inflammation"}
        ]},
        {t:"head", text:"Chronic inflammation"},
        {t:"list", items:[
          "Persistent stimulus, prolonged response (e.g., chronic alcoholism, cigarette smoking, tuberculosis): simultaneous inflammation, tissue damage and repair.",
          "Cells: **macrophages, lymphocytes, plasma cells**. Characterized by tissue destruction, angiogenesis and fibrosis.",
          "Causes: **persistent infection** (e.g., TB); **autoimmune disease** (e.g., rheumatoid arthritis); **prolonged toxin exposure** (e.g., coal workers' pneumoconiosis)."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Why is TB so hard to treat?", answer:"Macrophages normally kill bacteria, but in TB the bacteria hide in the macrophages, the very cells meant to kill them, by preventing the phagosome from reaching the lysosome. With no lysosome entering, the bacteria are not destroyed."},
        {t:"columns", head:["Morphologic features"], cols:[["Infiltration with mononuclear cells: macrophages, lymphocytes and plasma cells","Tissue destruction","Attempts at healing: angiogenesis and fibrosis"]]},
        {t:"figure", slot:"m3.1-f33", label:"Figure No. 33", caption:"(A) Macrophage, (B) plasma cells, (C) lymphocytes.", describes:"A large macrophage with abundant cytoplasm, plasma cells with eccentric clock-face nuclei, and small round lymphocytes."},
        {t:"head", text:"Macrophage activation"},
        {t:"table", head:["Feature","Classical","Alternative"], rows:[
          ["Induced by (key)","Microbial products such as **endotoxin** (and IFN-γ from Th1 cells)","Cytokines other than IFN-γ, such as **IL-4** and IL-3 (as written) from T lymphocytes"],
          ["Products","**NO, ROS, lysosomal enzymes**","Not stated"],
          ["Role","Microbicidal","Not actively microbicidal; ==terminate inflammation and promote tissue repair=="]
        ], caption:"Classical kills; alternative repairs."},
        {t:"note", label:"AI suggests", text:"The trans lists IL-4 and “IL-3” for alternative activation. The Th2 cytokines of alternative activation are usually given as **IL-4 and IL-13** (the trans itself pairs IL-4 with IL-13 in the Th2 line below)."},
        {t:"figure", slot:"m3.1-f34", label:"Figure No. 34", caption:"Classical and alternative macrophage activation.", describes:"A monocyte becomes a classically activated macrophage (M1) with microbial products and IFN-γ, making ROS, NO and lysosomal enzymes for microbicidal action and inflammation, or an alternatively activated macrophage (M2) with IL-13 and IL-4, making growth factors and TGF-β for repair and fibrosis."},
        {t:"head", text:"Role of lymphocytes"},
        {t:"table", head:["Cell","Secretes","Effect"], rows:[
          ["**Th1** (CD4+)","**IFN-γ**","Activates macrophages by the classical pathway"],
          ["**Th2** (CD4+)","**IL-5**; **IL-4** and **IL-13**","IL-5 recruits and activates eosinophils; IL-4 and IL-13 stimulate IgE antibody production"],
          ["**Th17** (CD4+)","**IL-17**","Induces secretion of chemokines that recruit neutrophils"],
          ["**B lymphocytes and plasma cells**","Antibodies","Often present at sites of chronic inflammation"]
        ], caption:"CD4+ T lymphocytes promote inflammation."},
        {t:"figrow", figs:[
          {slot:"m3.1-f35", label:"Figure No. 35", caption:"Other cells: eosinophils and mast cells.", describes:"Eosinophils with bright red granules and bilobed nuclei, and mast cells packed with dark granules."},
          {slot:"m3.1-f35-2", label:"Figure No. 35 (second)", caption:"Epithelioid cell (Langhans giant cell).", describes:"A large multinucleated cell with nuclei arranged at the periphery in a horseshoe pattern."}
        ]},
        {t:"note", label:"Source note", text:"The trans numbers two figures as Figure No. 35 (eosinophils and mast cells, and the epithelioid cell). Both are kept; the second is labelled (second)."},
        {t:"head", text:"Granulomatous inflammation"},
        {t:"prose", text:"**Granulomatous inflammation** is a special form of chronic inflammation. ==Granuloma = epithelioid macrophages + giant cells==. Causes: **TB** (caseating), **sarcoidosis** (non-caseating) and fungal infections. **Langhans giant cells** are common in TB."},
        {t:"note", label:"Doc said", text:"Figure No. 35 (second) is a single cell with multiple nuclei arranged at the periphery in a horseshoe pattern: that is why it is called a Langhans giant cell. In the Philippines, a Langhans giant cell most likely means tuberculosis; it is not always TB, but it is the most common association in our setting."},
        {t:"list", items:[
          "A **granuloma** is a localized collection of lymphocytes, fibroblasts and epithelioid cells. Doc: a localized collection of mononuclear inflammatory cells, primarily lymphocytes, plasma cells and epithelioid cells, with ==epithelioid cells being the hallmark==.",
          "**Epithelioid cells** look like epithelial cells but are not: they are histiocytes (macrophages) that become large and activated. Normally small with round to oval nuclei, they transform under chemical stimulation into larger cells resembling squamous epithelial cells.",
          "They sometimes **fuse** into a multinucleated giant cell; when the nuclei form a horseshoe, it is a **Langhans giant cell**. The multinucleated epithelioid cell is a characteristic feature of granulomas."
        ]},
        {t:"table", title:"Two types of granulomas", head:["Feature","Foreign body granuloma","Immune granuloma"], rows:[
          ["Trigger","Inert foreign bodies: talc, suture material","Agents that induce a persistent immune response"],
          ["T cell response (key)","**Absent**","**Persistent T cell-mediated** response"],
          ["Example in the trans","Suture: the body tries to phagocytose it but cannot, so it tries to contain it","Schistosome (parasite) granulomas in the liver"]
        ]},
        {t:"figrow", figs:[
          {slot:"m3.1-f36", label:"Figure No. 36", caption:"Foreign body granuloma.", describes:"Giant cells clustered around refractile foreign material."},
          {slot:"m3.1-f37", label:"Figure No. 37", caption:"Immune granuloma (schistosomes, liver).", describes:"Granulomas around parasite eggs in the liver."}
        ]},
        {t:"table", title:"Table No. 3 · Examples of Diseases with Granulomatous Inflammation", head:["Disease","Etiology","Tissue reaction"], rows:[
          ["**Tuberculosis**","*Mycobacterium tuberculosis* infection","**Caseating granulomas** (tubercles): foci of activated macrophages (epithelioid cells) rimmed by fibroblasts, lymphocytes, histiocytes, occasional Langhans giant cells; central necrosis with amorphous granular debris; acid-fast bacilli"],
          ["**Leprosy**","*Mycobacterium leprae* infection","Acid-fast bacilli in macrophages (the trans writes “acid-test”); noncaseating granulomas"],
          ["**Syphilis**","*Treponema pallidum* infection","**Gumma**: microscopic to grossly visible lesion, enclosing wall of histiocytes; plasma cell infiltrate; central cells necrotic without loss of cellular outline"],
          ["**Cat-scratch disease**","*Bartonella henselae* infection (gram-negative bacillus)","Rounded or stellate granuloma with central granular debris and recognizable neutrophils; giant cells uncommon"],
          ["**Sarcoidosis**","Unknown etiology","Noncaseating granulomas with abundant activated macrophages"],
          ["**Crohn's disease** (inflammatory bowel disease)","Immune reaction against intestinal bacteria, possibly self-antigens","Occasional noncaseating granulomas in the wall of the intestine, with dense chronic inflammatory infiltrate"]
        ], caption:"Caseating = TB; noncaseating = sarcoidosis, leprosy, Crohn's."},
        {t:"note", label:"Links to", text:"M2.2 Caseous necrosis: the cheese-like center of the TB granuloma."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a suture cause a granuloma without T cells? 2. Why does M. tuberculosis survive inside macrophages? 3. Why do alternatively activated macrophages favor fibrosis?", answer:"1. It is inert and too strong to phagocytose, so macrophages surround and contain it (foreign body granuloma) without an antigen-driven T cell response. 2. It blocks the phagosome from reaching the lysosome, so the killing enzymes never reach it. 3. They are induced by IL-4 and related cytokines, are not microbicidal, and terminate inflammation and promote repair (Figure No. 34 shows growth factors and TGF-β)."}
      ]
    },
    {
      id: "m3.1-s8",
      title: "VIII. Post-Lecture and Final Review",
      blocks: [
        {t:"table", title:"Post-lecture questions", head:["Question","Answer"], rows:[
          ["Bee sting: which mediator?","**Histamine**"],
          ["Tuberculosis: which inflammatory cell predominates?","**Macrophages**"],
          ["Acute appendicitis: which leukocyte predominates?","**Neutrophils**"],
          ["Abscess: why is there pus?","Damaged area: dead WBCs, dead bacteria and dead normal tissue killed by the enzymes"],
          ["As a doctor, should we always suppress inflammation?","Only when the inflammation causes a bad result. You must know when to control it"]
        ]},
        {t:"key", label:"Must know {MK}", items:[
          "Inflammation = defense + damage + repair; it cannot occur in the classic sense without a vascular supply, though avascular tissue can be injured and participate through mediators and adjacent vascularized tissue.",
          "Acute: neutrophils, the first responders; quick resolution or pus/scar. Resolution is the ideal outcome.",
          "Chronic: macrophage and lymphocyte driven, ongoing injury and repair; macrophages are the dominant cells.",
          "Granulomas = specialized chronic inflammation characterized by epithelioid macrophages and multinucleated giant cells.",
          "Repair: regeneration if possible; fibrosis otherwise (repair to a more or less similar structure). Clinical relevance in infections, autoimmune disease and wound healing.",
          "Histamine is the earliest vasoactive mediator; bradykinin and PGE2 are the major pain mediators; IL-1 and TNF induce fever, activate vascular endothelium and suppress appetite.",
          "MECAP: margination, emigration, chemotaxis, aggregation, phagocytosis; selectins → integrins → PECAM-1 → C5a, IL-8, LTB4 → opsonins."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Inflammation: Definition, Good or Bad, Cardinal Signs",
    "**Inflammation** → protective response of vascularized tissue to eliminate cause, remove necrotic cells, initiate repair",
    "Always treat the cause, not the symptom",
    "Hair, nails, cartilage → avascular, surrounding tissue inflames",
    "Viral conjunctivitis → direct or indirect contact, not by looking",
    "Bad when excessive, chronic, autoimmune or allergic",
    "Rubor → vasodilation, Calor → increased flow",
    "Tumor → increased permeability, Dolor → bradykinin, prostaglandins, pressure",
    "Functio laesa → pain plus tissue injury",
    "## II. Acute versus Chronic Inflammation, Participants and Causes",
    "Acute → rapid, short, vascular events, neutrophils",
    "Chronic → slow, long, macrophages and lymphocytes, destruction plus repair",
    "Mononuclear cells → lymphocytes, plasma cells, histiocytes (MPS)",
    "Participants → vessels, leukocytes, plasma proteins",
    "Causes → trauma, chemicals, infection, necrosis, foreign bodies, hypersensitivity",
    "## III. The Inflammatory Reaction and Recognition of Injury",
    "Recognition → recruitment → removal → regulation → repair",
    "Brain edema → herniation through foramen magnum {OT}",
    "MECAP → margination, emigration, chemotaxis, aggregation, phagocytosis",
    "TLRs → first line of innate defense, make adhesion molecules and cytokines {MK}",
    "NOD-like receptors → inflammasome → IL-1",
    "Mannose-binding lectins → microbial sugars",
    "## IV. Acute Inflammation: Vascular and Cellular Events",
    "Vasoconstriction → vasodilation → permeability → stasis → margination",
    "Endothelial retraction → histamine, minutes",
    "Endothelial injury → burns, toxins, hours to days",
    "Selectins → rolling, Integrins → adhesion",
    "PECAM-1 (CD31) → transmigration",
    "C5a, IL-8, LTB4 → chemotaxis",
    "IgG, C3b → opsonins for phagocytosis",
    "Neutrophils → ROS, elastase, live `~24-48 hrs`",
    "Respiratory burst → phagocyte oxidase makes superoxide from NADPH",
    "NOS → eNOS, nNOS, iNOS",
    "Termination → neutrophil apoptosis, leukotrienes switch to lipoxins",
    "## V. Chemical Mediators of Inflammation",
    "Histamine → mast cells, arteriolar dilation, venular permeability",
    "Serotonin → platelets, neuroendocrine cells",
    "PGD2 → major mast cell prostaglandin",
    "Thromboxane A2 → platelet aggregation, vasoconstriction",
    "Prostacyclin → vasodilation, inhibits aggregation",
    "Leukotrienes C4, D4, E4 → vasoconstriction, permeability",
    "Leukotriene B4 → chemotaxis",
    "Lipoxins → stop signal",
    "TNF and IL-1 → endothelial activation, fever, appetite suppression",
    "C-X-C (IL-8) → neutrophils, C → lymphocytes",
    "Complement → C3 cleavage via classical, alternative, lectin",
    "- C3a, C5a → inflammation, C3b → phagocytosis, MAC → lysis",
    "## VI. Morphological Patterns of Inflammation",
    "Serous → watery, few cells, blisters and effusions",
    "Blister → do not puncture",
    "Fibrinous → fibrin on meninges, pericardium, pleura",
    "Purulent → pus, abscess → drain it",
    "Ulcer → sloughed necrotic surface (aphthous, duodenal)",
    "## VII. Outcomes, Chronic and Granulomatous Inflammation",
    "Outcomes → resolution, fibrosis, chronic inflammation",
    "Chronic causes → persistent infection, autoimmunity, toxins",
    "TB → blocks phagosome-lysosome fusion",
    "Classical activation → endotoxin, IFN-γ, NO and ROS, microbicidal",
    "Alternative activation → IL-4, repair",
    "Th1 → IFN-γ, Th2 → IL-5, IL-4, IL-13, Th17 → IL-17",
    "Granuloma → epithelioid macrophages plus giant cells",
    "Langhans giant cell → horseshoe nuclei, TB in the Philippines",
    "Foreign body granuloma → suture, talc, no T cells",
    "Immune granuloma → persistent T cell response, schistosomes",
    "Caseating → TB, noncaseating → sarcoidosis, leprosy, Crohn's",
    "Gumma → syphilis",
    "## Commonly confused",
    "Acute vs chronic → neutrophils vs macrophages and lymphocytes",
    "Selectins vs integrins → rolling vs firm adhesion",
    "Thromboxane A2 vs prostacyclin → aggregation and constriction vs inhibition and dilation",
    "Leukotriene B4 vs C4, D4, E4 → chemotaxis vs permeability",
    "C3b vs C5a → opsonin vs chemotaxis",
    "Classical vs alternative macrophage → kills vs repairs",
    "Foreign body vs immune granuloma → no T cells vs T cell-mediated",
    "Blister vs abscess → leave alone vs drain"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Inflammation is best defined as a protective response of:", lvl:1, opts:["Any tissue, vascular or not","Only lymphoid organs","Only epithelial tissue","Vascularized living tissue"], a:3, r:"**Inflammation** is the protective response of vascularized living tissues. (Sec. I)"},
      {q:"Which tissue is avascular, so its surroundings are what become inflamed?", lvl:1, opts:["Skeletal muscle","Liver","Cartilage","Lung"], a:2, r:"Hair, nails and **cartilage** are not vascularized. (Sec. I)"},
      {q:"Rubor is caused mainly by:", lvl:1, opts:["Vasodilation","Increased permeability","Nerve compression","Fibrin deposition"], a:0, r:"**Rubor** (redness) is from vasodilation. (Sec. I)"},
      {q:"Tumor as a cardinal sign results from:", lvl:2, opts:["A neoplastic mass of new cells","Constriction of the arterioles","Increased vascular permeability","Neutrophil death"], a:2, r:"Tumor means swelling from increased **vascular permeability**, not necessarily a neoplasm. (Sec. I)"},
      {q:"Which mediators are named for dolor?", lvl:1, opts:["Histamine and serotonin","TNF and IL-6 from macrophages","IL-8 and C5a","Bradykinin and prostaglandins"], a:3, r:"Dolor comes from **bradykinin**, prostaglandins and pressure on nerves. (Sec. I)"},
      {q:"The hallmark inflammatory cell of acute inflammation is the:", lvl:1, opts:["Lymphocyte","Plasma cell","Macrophage","Neutrophil"], a:3, r:"Acute inflammation is dominated by **neutrophils** (PMNs). (Sec. II)"},
      {q:"The onset of chronic inflammation is typically:", lvl:1, opts:["Slow, over days to weeks","Rapid, within a few minutes","Instantaneous","Only in hours"], a:0, r:"Table No. 1: chronic onset is **slow (days to weeks)**. (Sec. II)"},
      {q:"Histiocytes belong to which system?", lvl:1, opts:["Complement system","Coagulation system","Mononuclear phagocyte system","Lymphatic valve and duct system"], a:2, r:"Histiocytes are part of the **mononuclear phagocyte system (MPS)**. (Sec. II)"},
      {q:"Why does brain edema become fatal?", lvl:2, opts:["Neutrophils destroy all the neurons","Histamine stops breathing","Fibrin blocks CSF","Herniation compresses vital centers"], a:3, r:"Pressure pushes the brain to the **foramen magnum**, compressing midbrain, pons and medulla. {OT} (Sec. III)"},
      {q:"In MECAP, the C stands for:", lvl:1, opts:["Coagulation","Contraction","Complement","Chemotaxis"], a:3, r:"MECAP: margination, emigration, **chemotaxis**, aggregation, phagocytosis. (Sec. III)"},
      {q:"Which receptors are the first line of defense in innate immunity?", lvl:1, opts:["Toll-like receptors","Fc receptors","T cell receptors","Insulin receptors"], a:0, r:"**TLRs** are the first line of defense in the innate immune system. {MK} (Sec. III)"},
      {q:"NOD-like receptors activate which complex to make IL-1?", lvl:1, opts:["Apoptosome","Proteasome","Inflammasome","Spliceosome"], a:2, r:"Cytosolic NOD-like receptors activate the **inflammasome**, inducing IL-1. (Sec. III)"},
      {q:"Which step follows vasodilation in the vascular sequence?", lvl:2, opts:["Leukocyte margination","Initial vasoconstriction of arterioles","Phagocytosis","Elevated local hydrostatic pressure"], a:3, r:"Vasodilation comes after the initial transient vasoconstriction and before the increase in vascular **permeability** (Diagram 2). (Sec. IV)"},
      {q:"Endothelial retraction from histamine is:", lvl:1, opts:["Slow and permanent","Delayed by days","Caused by burns and toxins","Rapid and short-lived"], a:3, r:"Figure No. 17: retraction is **rapid and short-lived (minutes)**; endothelial injury from burns may last hours to days. (Sec. IV)"},
      {q:"Which molecule mediates leukocyte rolling?", lvl:1, opts:["Selectins","Integrins","PECAM-1 (CD31)","C3b"], a:0, r:"**Selectins** act as brakes for margination and rolling. (Sec. IV)"},
      {q:"Transmigration (diapedesis) depends on:", lvl:1, opts:["E-selectin","Lipoxins from platelets","IL-8","PECAM-1 (CD31)"], a:3, r:"Leukocytes go out by diapedesis because of **PECAM-1 (CD31)**. (Sec. IV)"},
      {q:"Which set lists chemoattractants for leukocytes?", lvl:1, opts:["IgG, C3b","Histamine, serotonin","Thromboxane, PGI2","C5a, IL-8, LTB4"], a:3, r:"Chemotaxis: **C5a, IL-8, LTB4**; IgG and C3b are opsonins. (Sec. IV)"},
      {q:"About how long do neutrophils live?", lvl:1, opts:["`~24-48 hrs`","Several weeks","Several months","Years"], a:0, r:"Neutrophils are short-lived (`~24-48 hrs`). (Sec. IV)"},
      {q:"The respiratory burst produces superoxide via:", lvl:2, opts:["Phagocyte oxidase on NADPH","Myeloperoxidase on hypochlorite","Catalase on H2O2","iNOS on arginine"], a:0, r:"**Phagocyte oxidase** oxidizes NADPH to superoxide, with oxygen consumption. (Sec. IV)"},
      {q:"Which switch helps terminate acute inflammation?", lvl:2, opts:["Lipoxins to leukotrienes","Neutrophils changing into platelets","Leukotrienes to lipoxins","IL-10 to TNF"], a:2, r:"A switch from proinflammatory **leukotrienes** to anti-inflammatory **lipoxins** is a stop signal. (Sec. IV)"},
      {q:"The major source of histamine is:", lvl:1, opts:["Platelets","Neutrophils","Hepatocytes","Mast cells"], a:3, r:"**Mast cells** are the major source of histamine. (Sec. V)"},
      {q:"Thromboxane A2 is best described as:", lvl:1, opts:["Platelet aggregator and vasoconstrictor","Vasodilator that inhibits platelet aggregation","Chemotactic for neutrophils","Opsonin for bacteria"], a:0, r:"**Thromboxane A2** from platelets aggregates platelets and constricts vessels; prostacyclin does the opposite. (Sec. V)"},
      {q:"Leukotrienes are made by the action of:", lvl:1, opts:["Cyclooxygenase","Phospholipase C","Lipoxygenase","Thromboxane synthase"], a:2, r:"Leukotrienes are made in leukocytes and mast cells by **lipoxygenase**. (Sec. V)"},
      {q:"Which eicosanoid increases vascular permeability?", lvl:2, opts:["Leukotriene B4","Lipoxin A4","Prostacyclin (PGI2) from endothelium","Leukotrienes C4, D4, E4"], a:3, r:"Table No. 2: permeability rises with **leukotrienes C4, D4, E4**; B4 is chemotactic. (Sec. V)"},
      {q:"Which cytokine suppresses appetite in inflammation?", lvl:1, opts:["IL-8","IL-5","IFN-γ","TNF"], a:3, r:"Doc: **TNF** kills your appetite. (Sec. V)"},
      {q:"IL-8 belongs to which chemokine group?", lvl:1, opts:["C-X-C","C-C","C","CX3C (fractalkine)"], a:0, r:"**C-X-C** chemokines act on neutrophils, e.g., IL-8. (Sec. V)"},
      {q:"The critical step in complement activation is cleavage of:", lvl:1, opts:["C1","C9","C3","C4 and C2"], a:2, r:"All pathways converge on proteolysis of **C3**. (Sec. V)"},
      {q:"Which complement product opsonizes microbes?", lvl:2, opts:["C3b","C5a","MAC (C5b-9)","C3a"], a:0, r:"**C3b** deposited on microbes is recognized by phagocytes; C3a/C5a cause inflammation. (Sec. V)"},
      {q:"Which mediator is the earliest vasoactive mediator?", lvl:1, opts:["Bradykinin","IL-1","Prostaglandin E2","Histamine"], a:3, r:"**Histamine** (“The Fire Alarm”) is the earliest. {MK} (Sec. V)"},
      {q:"Serous inflammation is characterized by:", lvl:1, opts:["Thin watery fluid, few cells","Pus with many neutrophils","Fibrin meshwork","Epithelioid cells"], a:0, r:"**Serous** exudate is thin, watery and typically without microbes or many leukocytes. (Sec. VI)"},
      {q:"Fibrinous inflammation typically affects:", lvl:1, opts:["The epidermis","Hepatocytes","Linings of body cavities","Renal tubules and collecting ducts"], a:2, r:"Fibrinous inflammation occurs in the lining of body cavities: **meninges**, pericardium and pleura. (Sec. VI)"},
      {q:"Why should an abscess be drained?", lvl:2, opts:["Pus is always sterile and harmless","It turns serous otherwise","Draining prevents fibrin formation","Macrophages cannot clear the debris well"], a:3, r:"An abscess holds dead cells and debris macrophages **cannot clear efficiently**. (Sec. VI)"},
      {q:"Classically activated macrophages produce:", lvl:1, opts:["NO, ROS, lysosomal enzymes","IgE antibodies from plasma cells","IL-5 for eosinophils","Lipoxins"], a:0, r:"Classical activation (endotoxin) produces **NO, ROS, lysosomal enzymes**. (Sec. VII)"},
      {q:"Which T cell activates macrophages classically?", lvl:1, opts:["Th2","Th17","Th1","Treg"], a:2, r:"**Th1** cells make IFN-γ, activating macrophages classically. (Sec. VII)"},
      {q:"IL-5 from Th2 cells recruits:", lvl:1, opts:["Eosinophils","Neutrophils","Plasma cells","Platelets"], a:0, r:"Th2 **IL-5** recruits and activates eosinophils. (Sec. VII)"},
      {q:"The hallmark cell of a granuloma is the:", lvl:1, opts:["Neutrophil","Eosinophil","Plasma cell with clock-face nucleus","Epithelioid cell"], a:3, r:"**Epithelioid cells** are the hallmark of a granuloma. (Sec. VII)"},
      {q:"A foreign body granuloma lacks:", lvl:2, opts:["A T cell-mediated response","Macrophages","Giant cells","Any foreign material at all"], a:0, r:"Foreign body granulomas react to inert material with no T cell response (the T cell column reads **Absent**). (Sec. VII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 23-year-old cut his finger; two days later it is red, warm, swollen, painful and stiff. Which pairing of sign and cause is correct?", lvl:3, opts:["Calor: nerve compression","Dolor: increased blood flow","Tumor: vasoconstriction","Rubor: vasodilation"], a:3, r:"**Rubor** is vasodilation; calor is increased flow, tumor permeability, dolor mediators and pressure. (Sec. I)"},
      {q:"A child has tonsils with yellowish exudate and fever. What should you do?", lvl:3, opts:["Observe, it is viral","Give antihistamines","Treat with antibiotics","Puncture the tonsils"], a:2, r:"Yellowish excretions suggest bacterial tonsillitis: **treat with antibiotics**; treat the cause. (Sec. I)"},
      {q:"A coughing patient with an allergic trigger asks for a cough syrup. Following Doc's principle, the first-line approach is:", lvl:3, opts:["Treat the allergy with an antihistamine","Give dextromethorphan syrup only","Give antibiotics","Give nothing"], a:0, r:"Always treat the cause: an allergic cough gets an **antihistamine**. (Sec. I)"},
      {q:"A lung biopsy from TB shows mostly macrophages and lymphocytes with fibrosis. Which inflammation?", lvl:3, opts:["Acute","Serous","Fibrinous","Chronic"], a:3, r:"Persistent stimulus with mononuclear cells and fibrosis: **chronic inflammation**. (Sec. II)"},
      {q:"During surgery, glove powder enters the peritoneal cavity. What follows?", lvl:3, opts:["Peritonitis from recognition of the agent","Immediate anaphylaxis","No reaction, since the powder is inert","Metastatic calcification"], a:0, r:"Recognition of a noxious agent triggers an inflammatory reaction: **peritonitis**. (Sec. III)"},
      {q:"A head-injured patient's brain swells; he develops respiratory arrest. Where did the brain herniate?", lvl:3, opts:["Foramen magnum","Tentorial notch","Optic canal","Jugular foramen"], a:0, r:"The **foramen magnum** is the area of least resistance in brain edema. {OT} (Sec. III)"},
      {q:"A child with recurrent infections has neutrophils that cannot leave vessels though they adhere firmly. Which molecule is most likely defective?", lvl:4, opts:["E-selectin","Integrin","PECAM-1","C5a"], a:2, r:"Firm adhesion but no exit points to a **PECAM-1** (transmigration) defect. (Sec. IV)"},
      {q:"An appendectomy specimen is full of neutrophils with liquefied wall. Why liquefactive necrosis?", lvl:3, opts:["Calcium deposition","Lymphocytes kill cells","Fibrin replaces the muscle wall","Neutrophil enzymes digest tissue"], a:3, r:"Massive neutrophil damage causes **liquefactive necrosis** of the appendix. (Sec. IV)"},
      {q:"A burn patient's capillaries leak protein for days. Which permeability mechanism?", lvl:3, opts:["Endothelial retraction by histamine","Leukotriene B4 chemotaxis","Endothelial injury","Prostacyclin vasodilation"], a:2, r:"Burns cause **endothelial injury**, rapid and possibly long-lived (hours to days). (Sec. IV)"},
      {q:"A patient with chronic granulomatous disease cannot kill catalase-positive bacteria. Which neutrophil weapon fails?", lvl:4, opts:["Elastase degranulation","Selectin rolling","Opsonization by complement C3b","Phagocyte oxidase respiratory burst"], a:3, r:"The **respiratory burst** (phagocyte oxidase making superoxide from NADPH) is the ROS weapon. (Sec. IV)"},
      {q:"A bee sting swells and reddens within minutes. Which mediator?", lvl:3, opts:["Histamine","IL-1","TNF","Leukotriene B4"], a:0, r:"Post-lecture: bee sting → **histamine**, the earliest vasoactive mediator. (Sec. VIII)"},
      {q:"A patient with tonsillitis has high fever and no appetite. Which two cytokines best explain both?", lvl:3, opts:["IL-5 and IL-13","IL-8 and C5a","IL-1 and TNF","IFN-γ and IL-17"], a:2, r:"**IL-1 and TNF** induce fever and suppress appetite. {MK} (Sec. V)"},
      {q:"A patient takes aspirin, which blocks thromboxane A2. What happens to platelets?", lvl:4, opts:["Less aggregation","More aggregation","More vasoconstriction","No change"], a:0, r:"**Thromboxane A2** is a potent platelet aggregator; less of it means less aggregation. Links to PHARM20. (Sec. V)"},
      {q:"A patient lacks C3. Which two complement functions are most impaired?", lvl:4, opts:["Fever and appetite","Platelet aggregation and dilation","IgE production and eosinophils","Opsonization and inflammation"], a:3, r:"C3 cleavage gives **C3b** (opsonization) and **C3a** (inflammation), and leads to MAC. (Sec. V)"},
      {q:"A hiker has a tense blister on her heel, intact. Best advice?", lvl:3, opts:["Leave it intact, keep it clean","Puncture and drain it","Apply a hot compress to burst it","Excise it"], a:0, r:"Do **not** puncture: the epidermis protects against infection. (Sec. VI)"},
      {q:"A patient after a viral illness has a pericardial friction rub; autopsy in a similar case shows shaggy pink deposits. Which pattern?", lvl:3, opts:["Serous","Purulent","Fibrinous","Ulcer"], a:2, r:"Pink fibrin on the pericardium is **fibrinous pericarditis**. (Sec. VI)"},
      {q:"A 3-cm fluctuant, pus-filled skin lesion is found. Management?", lvl:3, opts:["Leave it to heal alone","Steroid injection","Antihistamines only","Incise and drain"], a:3, r:"An abscess should be **drained through an incision**. (Sec. VI)"},
      {q:"A lymph node shows caseating granulomas with horseshoe-nucleated giant cells in a Filipino patient. Most likely diagnosis?", lvl:3, opts:["Sarcoidosis","Crohn's disease","Foreign body reaction","Tuberculosis"], a:3, r:"Caseating granulomas with **Langhans giant cells** in the Philippines most likely mean TB. (Sec. VII)"},
      {q:"Old suture material in a scar is surrounded by giant cells; no T cell response is found. Which granuloma?", lvl:3, opts:["Foreign body granuloma","Immune granuloma","Caseating granuloma","Gumma"], a:0, r:"Inert suture, no T cells: **foreign body granuloma**. (Sec. VII)"},
      {q:"A young woman has noncaseating granulomas in hilar nodes; cultures are negative. Which disease fits Table No. 3?", lvl:3, opts:["Tuberculosis","Syphilis","Sarcoidosis","Cat-scratch disease"], a:2, r:"Noncaseating granulomas of unknown etiology: **sarcoidosis**. (Sec. VII)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A patient with a productive bacterial cough asks only for a strong cough suppressant. Which step addresses the problem most directly?", lvl:3, opts:["Dextromethorphan alone","Antibiotic for the cause","Antihistamine","Steroids"], a:1, r:"Pattern: cause-directed. ALWAYS TREAT THE CAUSE: a bacterial cough gets antibiotics; antitussives are for severe cough that prevents sleep. (Sec. I)"},
      {q:"A torn knee meniscus (cartilage) shows little classic inflammation inside it. Why?", lvl:3, opts:["Cartilage has many neutrophils","It is avascular","It is immune privileged by T cells","It lacks collagen"], a:1, r:"Pattern: counseling question. Cartilage is **avascular**, so the surrounding vascularized tissue inflames. {MK} (Sec. I)"},
      {q:"A mother asks if her son caught sore eyes by looking at an infected classmate. Best answer?", lvl:3, opts:["Yes, by eye contact","No, by direct or indirect contact","Yes, but only through airborne spread","No, it is never contagious"], a:1, r:"Pattern: counseling question. Viral conjunctivitis spreads by **direct or indirect contact**, not by looking. (Sec. I)"},
      {q:"A tissue section shows neutrophils, edema and congested vessels; onset was hours ago. Which statement fits most directly?", lvl:3, opts:["Chronic inflammation","Acute inflammation","Granulomatous inflammation","Fibrosis"], a:1, r:"Pattern: same class, one discriminator. Rapid onset with neutrophils and vascular events: **acute**. (Sec. II)"},
      {q:"A chronic drinker and an occasional drinker both have liver injury. Which outcome difference does the trans give?", lvl:3, opts:["Both regenerate fully","Chronic use can end in necrosis","Occasional use causes cirrhosis","Neither causes damage"], a:1, r:"Pattern: symptom to serious outcome. Repeated injury and repair in **chronic alcoholism** can lead to hepatocyte necrosis; occasional injury regenerates. (Sec. II)"},
      {q:"An infected wound: tonsillitis spreads to pharyngitis and the whole throat. Which step of the inflammatory reaction failed?", lvl:3, opts:["Recognition","Regulation","Recruitment","Repair"], a:1, r:"Pattern: barrier to response. Unregulated, tonsillitis may become pharyngitis. {OT} (Sec. III)"},
      {q:"A drowning victim's brain is markedly edematous; another patient's inflamed liver is enlarged but he is stable. What discriminates their outcomes?", lvl:3, opts:["Type of mediator","Space to accommodate swelling","Number of neutrophils present","Blood type"], a:1, r:"Pattern: same class, one discriminator. The abdomen accommodates swelling; the **skull** does not, so brain edema herniates. (Sec. III)"},
      {q:"Dead cells release mitochondrial products and damaged DNA but no microbes are present. Will inflammation start?", lvl:3, opts:["No, only microbes trigger it","Yes, TLRs recognize them","Only if complement is absent","Only with antibodies"], a:1, r:"Pattern: cause-directed. Damage products are recognized by **TLRs**, initiating the response. (Sec. III)"},
      {q:"A drug blocks selectins. Which step of leukocyte recruitment fails first?", lvl:3, opts:["Phagocytosis","Rolling and margination","Chemotaxis toward C5a","Diapedesis"], a:1, r:"Pattern: interaction to consequence. **Selectins** brake leukocytes for rolling and margination, the first step. (Sec. IV)"},
      {q:"A drug blocks integrin activation. Leukocytes roll but cannot stop. Which consequence follows?", lvl:3, opts:["Faster phagocytosis","No firm adhesion or emigration","More pus in the tissue","More fibrin in the wound"], a:1, r:"Pattern: interaction to consequence. **Integrins** give adhesion; without it, leukocytes cannot line up and emigrate. (Sec. IV)"},
      {q:"A patient's wound fills with neutrophils, but bacteria are not engulfed; IgG and C3b are deficient. Which step fails?", lvl:3, opts:["Rolling","Chemotaxis","Phagocytosis","Vasodilation"], a:2, r:"Pattern: barrier to response. **Opsonins (IgG, C3b)** mediate phagocytosis. (Sec. IV)"},
      {q:"A student says bacterial toxins move toward white cells. Correct the mechanism.", lvl:3, opts:["Toxins carry leukocytes along","Leukocytes move up the gradient","Toxins repel leukocytes","Leukocytes ignore toxins"], a:1, r:"Pattern: counseling question. Bacterial products are chemoattractants; the **leukocyte** moves along the chemical gradient. (Sec. IV)"},
      {q:"Two hours after injury, which mediator best explains the earliest vascular leak?", lvl:3, opts:["IL-1","Histamine","TNF","Lipoxins (stop signal)"], a:1, r:"Pattern: same class, one discriminator. **Histamine** is the earliest vasoactive mediator; retraction is rapid and short-lived. {MK} (Sec. V)"},
      {q:"A patient with a fever asks why paracetamol and ibuprofen reduce her fever. Best answer?", lvl:3, opts:["They kill the bacteria directly","They block prostaglandin-driven fever","They block histamine receptors","They raise lipoxins"], a:1, r:"Pattern: integration. **Prostaglandins** are the fever producers; antipyretics reduce their production. Links to PHARM20 NSAIDs. (Sec. V)"},
      {q:"A patient on an NSAID has less pain. Which other major pain mediator is not addressed by blocking prostaglandins?", lvl:4, opts:["Bradykinin","IL-8","C3b","Thromboxane"], a:0, r:"Pattern: integration. **Bradykinin** and PGE2 are the major pain mediators; NSAIDs act on prostaglandins only. {MK} (Sec. V)"},
      {q:"An asthmatic's airways leak and constrict due to a lipoxygenase product. Which eicosanoids most directly?", lvl:4, opts:["Leukotrienes C4, D4, E4","Prostacyclin","Leukotriene B4 only","PGE2"], a:0, r:"Pattern: integration. Table No. 2: **leukotrienes C4, D4, E4** cause vasoconstriction and permeability. Links to PHARM20 asthma drugs. (Sec. V)"},
      {q:"Which pair of arachidonic metabolites act as opposites on platelets and vessel tone?", lvl:3, opts:["PGE2 and PGD2 from mast cells","Thromboxane A2 and prostacyclin","LTB4 and LTC4 from leukocytes","Lipoxin and HETE"], a:1, r:"Pattern: same class, one discriminator. **Thromboxane A2** aggregates and constricts; **prostacyclin** dilates and inhibits aggregation. (Sec. V)"},
      {q:"A wound is crowded with neutrophils summoned by “The GPS”. Which mediator?", lvl:3, opts:["IL-1","TNF","IL-8","C3a"], a:2, r:"Pattern: same class, one discriminator. **IL-8** (“The GPS”) calls neutrophils. {MK} (Sec. V)"},
      {q:"A child with a C5 deficiency has recurrent neisserial infections. Which complement function is lost?", lvl:4, opts:["Opsonization by C3b","Membrane attack complex lysis","Histamine release by C3a","Lectin binding"], a:1, r:"Pattern: less common indication. C5b with C6-9 forms the **MAC** for lysis. (Sec. V)"},
      {q:"A patient with a burst blister asks what to do now. Best advice?", lvl:3, opts:["Leave it open to air dry","Keep it clean, cover with gauze","Apply alcohol to it repeatedly","Peel off all skin"], a:1, r:"Pattern: counseling question. When it ruptures, keep it **clean (cover with gauze)** to prevent infection. (Sec. VI)"},
      {q:"An abscess was not drained; healing is slow. What is the barrier?", lvl:3, opts:["Too few neutrophils","Debris macrophages cannot clear","Excess histamine release","Shortage of fibrin"], a:1, r:"Pattern: barrier to response. Dead cells and **debris** overwhelm macrophage clearance; draining removes it. (Sec. VI)"},
      {q:"Pleural fluid is thin and clear with few cells and no microbes. Which pattern?", lvl:3, opts:["Purulent","Fibrinous","Serous","Ulcerative"], a:2, r:"Pattern: same class, one discriminator. Thin, serum-like fluid without many cells: **serous**. (Sec. VI)"},
      {q:"A patient has a painful white ulcer with red rim on the inner lip (“singaw”). Which pattern?", lvl:3, opts:["Abscess","Ulcer","Serous blister","Fibrinous exudate"], a:1, r:"Pattern: less common indication. **Aphthous ulcer**, a local excavation from sloughed necrotic tissue. (Sec. VI)"},
      {q:"After pneumonia, a patient's lung neither resolves nor scars but stays infiltrated by macrophages and lymphocytes for months. Which outcome?", lvl:3, opts:["Complete resolution","Healing with fibrosis and scar","Progression to chronic inflammation","Abscess formation"], a:2, r:"Pattern: symptom to outcome. Persistence with mononuclear cells means the process has become **chronic inflammation**. (Sec. VII)"},
      {q:"A patient asks why TB needs months of drugs when pneumonia needs days. Which mechanism answers?", lvl:3, opts:["TB forms thick resistant spores","TB blocks phagosome-lysosome fusion","TB lacks antigens","TB kills all neutrophils"], a:1, r:"Pattern: counseling question. TB hides in macrophages by preventing the **phagosome** from reaching the lysosome. Links to PHARM20 anti-TB drugs. (Sec. VII)"},
      {q:"A coal miner has persistent lung inflammation without infection. Which cause category?", lvl:3, opts:["Persistent infection","Autoimmune disease","Prolonged toxin exposure","Foreign body suture reaction"], a:2, r:"Pattern: cause-directed. Coal workers' pneumoconiosis is **prolonged toxin exposure**. (Sec. VII)"},
      {q:"Macrophages stimulated by endotoxin and IFN-γ kill bacteria. Which activation and products?", lvl:3, opts:["Alternative; growth factors","Classical; NO and ROS","Alternative; IL-4","Classical; IgE"], a:1, r:"Pattern: same class, one discriminator. **Classical** activation produces NO, ROS and lysosomal enzymes. (Sec. VII)"},
      {q:"A healing wound has macrophages driven by IL-4 that make growth factors and TGF-β. What are they doing?", lvl:4, opts:["Killing microbes with NO and ROS","Ending inflammation and promoting repair","Producing IgE antibodies","Causing fever"], a:1, r:"Pattern: integration. **Alternatively activated** macrophages terminate inflammation and promote repair. Links to the Repair module. (Sec. VII)"},
      {q:"A patient with parasitic infection has eosinophilia and high IgE. Which T helper subset drives both?", lvl:3, opts:["Th1","Th2","Th17","CD8+"], a:1, r:"Pattern: cause-directed. **Th2** secretes IL-5 (eosinophils) and IL-4/IL-13 (IgE). (Sec. VII)"},
      {q:"A patient's infection site fills with neutrophils recruited through chemokines induced by IL-17. Which T cell?", lvl:3, opts:["Th1","Th2","Th17","B cell"], a:2, r:"Pattern: same class, one discriminator. **Th17** secretes IL-17, inducing chemokines that recruit neutrophils. (Sec. VII)"},
      {q:"A biopsy shows granulomas. With no stain, culture or necrosis information, can you name the cause?", lvl:3, opts:["Yes, always TB","Yes, always sarcoidosis","Not enough data","Yes, always fungal"], a:2, r:"Pattern: not enough data. TB is caseating, sarcoidosis non-caseating, fungi also cause granulomas; you need necrosis pattern and organism studies. (Sec. VII)"},
      {q:"A liver biopsy shows granulomas around schistosome eggs with a persistent T cell response. Which type?", lvl:3, opts:["Foreign body","Immune","Caseating TB","Gumma"], a:1, r:"Pattern: less common indication. Schistosome granulomas in the liver are **immune granuloma** (Figure No. 37). (Sec. VII)"},
      {q:"A patient with Crohn's disease has occasional noncaseating granulomas in the bowel wall. What is the proposed etiology?", lvl:3, opts:["Mycobacterium leprae infection","Immune reaction to gut bacteria or self","Treponema pallidum infection","Inert suture material"], a:1, r:"Pattern: less common indication. Table No. 3: Crohn's is an **immune reaction against intestinal bacteria**, possibly self-antigens. (Sec. VII)"},
      {q:"A patient with rheumatoid arthritis receives drugs that suppress inflammation. Why is suppression appropriate here?", lvl:4, opts:["Inflammation is always harmful","It is directed against self and causing damage","It removes the cause of the disease","It helps the bacteria to clear"], a:1, r:"Pattern: integration. Suppress inflammation when it causes a bad result, as when **directed against self-antigens**. Links to PHARM20 anti-inflammatories. (Sec. VIII)"},
      {q:"An acute appendicitis section and a TB node are compared. Which pair of predominant cells?", lvl:3, opts:["Macrophages, neutrophils","Neutrophils, macrophages","Lymphocytes, eosinophils","Plasma cells, mast cells"], a:1, r:"Pattern: same class, one discriminator. Post-lecture: appendicitis → **neutrophils**; TB → **macrophages**. (Sec. VIII)"}
    ]}
  ],
  match: [
    {id:"m3.1-match1", title:"Cardinal sign and its cause", left:"Sign", right:"Cause", pairs:[
      ["Rubor","Vasodilation"],["Calor","Increased blood flow"],["Tumor","Increased vascular permeability"],["Dolor","Bradykinin, prostaglandins, pressure"],["Functio laesa","Pain plus tissue injury"]
    ]},
    {id:"m3.1-match2", title:"Cellular event and its molecule", left:"Event", right:"Molecule", pairs:[
      ["Margination and rolling","Selectins"],["Adhesion","Integrins"],["Transmigration","PECAM-1 (CD31)"],["Chemotaxis","C5a, IL-8, LTB4"],["Phagocytosis","Opsonins (IgG, C3b)"]
    ], extra:["Lipoxins"]},
    {id:"m3.1-match3", title:"Mediator and nickname or action", left:"Mediator", right:"Action", pairs:[
      ["Histamine","The Fire Alarm: earliest, vasodilation"],["Bradykinin","The Pain Generator"],["Prostaglandin","The Fever Producer"],["TNF","The General: activates endothelium"],["IL-1","The Thermostat: fever"],["IL-8","The GPS: calls neutrophils"]
    ]},
    {id:"m3.1-match4", title:"Morphologic pattern and example", left:"Pattern", right:"Example", pairs:[
      ["Serous","Skin blister"],["Fibrinous","Pericarditis with shaggy surface"],["Purulent","Abscess or suppurative appendicitis"],["Ulcer","Aphthous or duodenal ulcer"]
    ]},
    {id:"m3.1-match5", title:"Granulomatous disease and tissue reaction", left:"Disease", right:"Reaction", pairs:[
      ["Tuberculosis","Caseating granulomas with Langhans cells"],["Sarcoidosis","Noncaseating granulomas"],["Syphilis","Gumma"],["Cat-scratch disease","Stellate granuloma with neutrophils"],["Suture reaction","Foreign body granuloma"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m3.1", value: {
  title: "M3.1 · Inflammation",
  tables: [
    {title: "Acute versus chronic", head: ["Feature", "Acute", "Chronic"], rows: [
      ["Onset", "Minutes to hours", "Days to weeks"], ["Cells", "Neutrophils", "Macrophages, lymphocytes, plasma cells"], ["Outcome", "Resolution, abscess, scar", "Destruction, fibrosis"]
    ]},
    {title: "Leukocyte recruitment", head: ["Step", "Molecule"], rows: [
      ["Rolling", "Selectins"], ["Adhesion", "Integrins"], ["Transmigration", "PECAM-1"], ["Chemotaxis", "C5a, IL-8, LTB4"], ["Phagocytosis", "IgG, C3b"]
    ]},
    {title: "Key mediators", head: ["Mediator", "Main effect"], rows: [
      ["Histamine", "Earliest; vasodilation, permeability"], ["Bradykinin", "Pain, vasodilation"], ["Prostaglandins", "Pain, fever"], ["Thromboxane A2", "Aggregation, vasoconstriction"], ["Prostacyclin", "Vasodilation, anti-aggregation"], ["LTC4, D4, E4", "Permeability, constriction"], ["LTB4", "Chemotaxis"], ["TNF, IL-1", "Endothelial activation, fever, anorexia"], ["IL-8", "Neutrophil recruitment"], ["C3a, C5a / C3b / MAC", "Inflammation / opsonin / lysis"]
    ]},
    {title: "Morphologic patterns", head: ["Pattern", "Look", "Action"], rows: [
      ["Serous", "Watery, few cells", "Leave blister intact"], ["Fibrinous", "Fibrin on serosa", "May restrict organ"], ["Purulent", "Pus, abscess", "Drain"], ["Ulcer", "Surface crater", "Treat cause"]
    ]},
    {title: "Granulomas", head: ["Type", "Trigger", "T cells"], rows: [
      ["Foreign body", "Suture, talc", "Absent"], ["Immune", "TB, schistosomes", "Persistent response"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
