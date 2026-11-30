/* PATHO20 1st Sem Prelims · M3.2 Repair
   Source: our batch's trans (Dr. Elizabeth Ursua, July 15, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m3.1", module:
{
  id: "m3.2",
  short: "M3.2 · Repair",
  meta: "Module 3.2 · Dr. Elizabeth Ursua · July 15, 2026",
  look: "vivid",
  sections: [
    {
      id: "m3.2-s1",
      title: "I. Overview of Tissue Repair",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Elizabeth Ursua and Robbins, Cotran and Kumar (2025) Pathologic Basis of Disease, Chapter 3 (11th ed.)."},
        {t:"prose", text:"**Tissue repair** is an essential process in pathology because it aids survival of injury. ==Inflammation should be followed by repair==, and repair cannot proceed while inflammation is still present. It is the body's way to restore the integrity and function of a tissue or organ involved in an injury: the restoration of tissue architecture and function after injury."},
        {t:"table", head:["Term","Applies to","Detail"], rows:[
          ["**Repair**","Parenchymal and connective tissues","Can occur by two mechanisms: regeneration and scar formation"],
          ["**Healing**","Surface epithelia","Used interchangeably with repair"]
        ], caption:"Significance: essential for survival; the inflammatory response eliminates injurious agents and initiates repair."},
        {t:"head", text:"Mechanisms of repair"},
        {t:"table", head:["Feature","Regeneration","Scar formation"], rows:[
          ["What replaces damaged tissue (key)","**Normal tissue**: restores structure and function","**Connective (fibrous) tissue**, when regeneration is incomplete or the ECM is damaged"],
          ["When it happens","Mild or superficial injuries; labile tissues","Severe injury; stable or permanent tissues"],
          ["Result","Normal structure and function","Structural integrity often retained but not normal function; involves deeper tissues and collagen deposition in chronic inflammation or after injury. When there is scar, there is already fibrosis"]
        ]},
        {t:"figure", slot:"m3.2-f1", label:"Figure No. 1", caption:"Mechanisms of tissue repair.", describes:"Normal tissue after mild, superficial injury regenerates back to normal; after severe injury it heals by scar formation with fibrous tissue."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can repair not proceed while inflammation persists? 2. Why does a damaged ECM push healing toward scar?", answer:"1. Inflammation must first eliminate the injurious agent and clear debris; ongoing injury keeps restarting the process. 2. The ECM is the scaffold for regeneration; without it, cells cannot rebuild the original pattern, so fibroblasts fill the defect with connective tissue."},
        {t:"note", label:"Links to", text:"M3.1 Inflammation: the macrophages and growth factors of chronic inflammation hand over to repair."}
      ]
    },
    {
      id: "m3.2-s2",
      title: "II. Cell and Tissue Regeneration",
      blocks: [
        {t:"list", items:[
          "Regeneration involves **cell proliferation**, driven by **growth factors** (produced by nearby cells at the site of injury such as epithelial cells and macrophages, or by cells further away and imported to the site) and by the **integrity of the ECM**, which provides the scaffolding of healing.",
          "Key proliferating cells: **residual cells** of injured tissue (restore normal structure); **vascular endothelial cells** (angiogenesis, providing nutrients for healing); **fibroblasts** (scar tissue: important where proliferative capacity is low, filling defects that cannot be repaired by regeneration).",
          "Limitation: mammals have limited capacity for complete regeneration; many tissues and organs regenerate only partially. {OT}",
          "Regeneration is also driven by development of mature cells from **tissue stem cells**; the ability of a tissue to repair itself is determined in part by its intrinsic proliferative capacity. {OT}"
        ]},
        {t:"table", title:"Table No. 1 · Types of Tissue Proliferative Activity {OT}", head:["Type","Definition","Examples","Capacity"], rows:[
          ["**Labile**","Continuously dividing","Skin, GI mucosa, bone marrow","**High**"],
          ["**Stable**","Quiescent, can divide if stimulated","Liver, kidney, endothelium","**Moderate**"],
          ["**Permanent**","Non-dividing, terminal","Neurons, cardiac muscle","**None** (scar only)"]
        ], caption:"Labile regenerates, stable regenerates if stimulated, permanent scars."},
        {t:"head", text:"Labile (continuously dividing) tissues"},
        {t:"list", items:[
          "Constant cell turnover via stem cell maturation and mature cell proliferation: cells are continuously lost and replaced throughout life. {OT}",
          "Uninterrupted proliferative activity maintains homeostasis; they readily regenerate after injury as long as the **stem cell pool** remains intact. {OT}",
          "Examples: **hematopoietic cells** (bone marrow) and **surface epithelia**: stratified squamous (skin, oral cavity, esophagus, vagina, cervix), cuboidal (ducts of exocrine glands), columnar (GI tract, uterus, fallopian tubes), transitional (urinary tract)."
        ]},
        {t:"note", label:"Doc said", text:"In the skin, an abrasive or superficial cut heals quickly: that shows labile tissue at work."},
        {t:"head", text:"Stable tissues"},
        {t:"list", items:[
          "Quiescent: cells are normally in the **G0 (resting) phase** with minimal proliferation at steady state, but can re-enter the cell cycle and divide if stimulated by injury, inflammation or tissue loss.",
          "The trans also writes that they are terminally differentiated and nonproliferative in postnatal life, with some proliferative capacity that is not enough for regeneration (see the note below).",
          "Examples: parenchyma of solid organs (**liver, kidney, pancreas**); **endothelial cells** (angiogenesis); **fibroblasts** (ECM); **smooth muscle cells**. Doc: the last three are the cells involved in wound healing."
        ]},
        {t:"note", label:"AI suggests", text:"The two “terminally differentiated, nonproliferative” lines under Stable tissues repeat the Permanent tissues definition word for word. They contradict “quiescent, can divide if stimulated” and Table No. 1; read stable tissue as quiescent G0 cells that do re-enter the cycle."},
        {t:"note", label:"Doc said", text:"The liver can regenerate up to `70%`; according to Robbins, following acute injury it can regenerate up to `90%` of its mass after partial hepatectomy. This is why a person can donate part of their liver and both donor and recipient recover full liver volume."},
        {t:"list", items:[
          "Liver regeneration is mediated by hepatocyte proliferation driven by growth factors and cytokines such as **HGF and IL-6**. {OT}",
          "If hepatocyte proliferation is impaired, liver progenitor (**oval**) cells can contribute. {OT}",
          "Unique feature: no other solid organ demonstrates ==this degree of regeneration==. {OT}"
        ]},
        {t:"head", text:"Permanent tissues"},
        {t:"list", items:[
          "Cells are terminally differentiated and nonproliferative in postnatal life; injury is irreversible and leads to **scar formation**. They may have some proliferative capacity but insufficient for regeneration. {OT}",
          "Examples: most **neurons**, **cardiac muscle cells**, **skeletal muscle**."
        ]},
        {t:"table", title:"Regenerative capacity of permanent tissues", head:["Tissue","Capacity"], rows:[
          ["Neurons and cardiac myocytes","No regeneration; injury leads to scar formation"],
          ["Brain","Limited stem cell replication in specific regions (**neuroplasticity**)"],
          ["Heart","Minimal cardiac myocyte proliferation after necrosis; insufficient for full repair. A **myocardial infarction** does not heal by regeneration: the injured area does not return to its capacity but heals by forming scar tissue"],
          ["Skeletal muscle","Some regeneration via **satellite cells** in the endomysial sheath {OT}"]
        ], caption:"Repair mechanism: scar formation predominates due to minimal regenerative ability. {OT}"},
        {t:"note", label:"Links to", text:"M1 Cell Cycle: G0 and re-entry to G1 explain why the liver regenerates and neurons do not."},
        {t:"head", text:"Signals for cell proliferation"},
        {t:"table", head:["Signal","Detail"], rows:[
          ["**Growth factors**","Produced near the injury (mainly by macrophages, also epithelial and stromal cells); some broad-acting, others cell-specific; often bound to ECM proteins and released locally at high concentration. Stimulate DNA replication and biosynthesis of membranes, organelles and proteins, leading to cell division"],
          ["**Integrin-ECM interactions**","Also send proliferative signals"],
          ["**Stem cells**","Located in specialized niches; activated by injury signals to proliferate and differentiate; crucial when surviving differentiated cells have low or no proliferative capacity. Seen in intestinal crypts (the trans writes “curls”) and the liver (**canal of Hering**)"]
        ]},
        {t:"head", text:"Liver regeneration: two mechanisms"},
        {t:"table", head:["Feature","Hepatocyte proliferation","Stem cell-mediated repopulation"], rows:[
          ["Setting (key)","**Acute** injury (e.g., partial hepatectomy)","**Chronic** injury or inflammation, when hepatocyte proliferation is impaired"],
          ["Drivers","Cytokines: **IL-6** (Kupffer cells) primes hepatocytes. Growth factors: **HGF, TGF-α** stimulate division","Liver stem cells (progenitors) in the **canals of Hering**"],
          ["Result","Residual hepatocytes re-enter the cell cycle and restore mass","Differentiate into hepatocytes and cholangiocytes"]
        ]},
        {t:"head", text:"Hepatocyte proliferation in detail {BK}", lvl:2},
        {t:"flow", label:"Diagram 1", title:"Three phases of liver regeneration {BK}", nodes:[
          {t:"Priming phase", sub:"IL-6, made mainly by Kupffer cells, makes hepatocytes competent to receive growth factor signals"},
          {t:"Growth factor phase", sub:"HGF and TGF-α push primed hepatocytes from G0 to G1 and into S phase over several hours; almost all hepatocytes replicate"},
          {t:"Nonparenchymal wave", sub:"Kupffer cells, endothelial cells and stellate cells replicate after the hepatocytes"},
          {t:"Termination phase", sub:"Hepatocytes return to quiescence; stop signals poorly understood, likely antiproliferative TGF-β family cytokines"}
        ]},
        {t:"list", items:[
          "In humans, resection of up to `90%` of the liver can be corrected by proliferation of residual hepatocytes; this classic model is used experimentally to study the initiation and control of regeneration. {BK}",
          "It is triggered by the combined actions of cytokines and polypeptide growth factors. During replication numerous genes are activated, encoding transcription factors, cell cycle regulators, regulators of energy metabolism and others. {BK}"
        ]},
        {t:"figure", slot:"m3.2-f2", label:"Figure No. 2", caption:"Liver regeneration by proliferation of hepatocytes.", describes:"After partial hepatectomy, IL-6 primes quiescent hepatocytes, HGF and TGF-α drive them through the cell cycle, and the liver returns to its original mass before cells become quiescent again."},
        {t:"prose", text:"Final (termination) phase: hepatocytes return to quiescence. {BK}"},
        {t:"head", text:"Stem cell-mediated repopulation {BK}", lvl:2},
        {t:"list", items:[
          "When hepatocyte proliferative capacity is impaired (such as after chronic liver injury or inflammation), progenitor cells repopulate the liver. {BK}",
          "In rodents they are called **oval cells**, from the shape of their nuclei. Some reside in niches called **canals of Hering**, where bile canaliculi connect with larger bile ducts. {BK}",
          "The signals driving progenitor proliferation and differentiation into hepatocytes are under active investigation. {BK}"
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can a liver donor regrow the liver while a heart after infarction cannot? 2. Why does IL-6 come before HGF? 3. Why is the stem cell pool essential for labile tissue?", answer:"1. Hepatocytes are stable (quiescent in G0) and re-enter the cycle when primed and stimulated; cardiac myocytes are permanent, so the infarct heals by scar. 2. IL-6 primes hepatocytes so they become competent to respond; only then can HGF and TGF-α push them into the cycle. 3. Labile tissue regenerates by continuous stem cell differentiation; if the stem cell pool is lost, regeneration fails."},
        {t:"note", label:"Links to", text:"M1 Table No. 6: HGF and TGF-α are the hepatocyte mitogens listed there."}
      ]
    },
    {
      id: "m3.2-s3",
      title: "III. Repair by Scarring",
      blocks: [
        {t:"head", text:"Steps in scar formation"},
        {t:"table", title:"Table No. 2 · Steps in Scar Formation Summary", head:["Step","Timing","Features"], rows:[
          ["**Hemostasis**","Minutes","Stop bleeding: platelet plug (primary hemostasis), fibrin clot (secondary hemostasis)"],
          ["**Inflammation**","6 to 48 hours","Complement breakdown products, platelet chemokines and other mediators recruit **neutrophils, then monocytes/macrophages**; they eliminate microbes and clear debris; as agents and necrotic cells are cleared, inflammation resolves"],
          ["**Cell proliferation**","Up to `10` days (“up to days” in the table)","**Epithelial cells** migrate over the wound to cover it; **endothelial cells and pericytes** form new vessels (angiogenesis); **fibroblasts** migrate in and lay down collagen fibers that form the scar"],
          ["**Formation of granulation tissue**","Not stated","Fibroblast proliferation and new thin-walled, delicate capillaries in a loose ECM, often with admixed macrophages; blue stain shows abundant background collagen (fibrosis)"],
          ["**Deposition of connective tissue**","Not stated","Granulation tissue is gradually replaced with collagen, forming a stable fibrous scar (mediated by **M2 macrophages**)"]
        ], caption:"Hemostasis, inflammation, proliferation, granulation tissue, connective tissue."},
        {t:"figrow", figs:[
          {slot:"m3.2-f3", label:"Figure No. 3", caption:"Steps in repair by scar formation.", describes:"Injury leads to inflammation, then proliferation of epithelium, vessels and fibroblasts into granulation tissue, then collagen deposition forming a scar."},
          {slot:"m3.2-f4", label:"Figure No. 4", caption:"Granulation tissue formation.", describes:"Loose tissue with many thin-walled capillaries, plump fibroblasts and scattered inflammatory cells, and a trichrome stain showing blue collagen."}
        ]},
        {t:"head", text:"Granulation tissue", lvl:2},
        {t:"list", items:[
          "**Granulation tissue** is migration and proliferation of fibroblasts with deposition of loose connective tissue, together with vessels and interspersed mononuclear leukocytes.",
          "Gross: ==pink, soft, granular==, as seen beneath the scab of a skin wound. Histology: proliferating fibroblasts and new thin-walled, delicate capillaries in a loose ECM, often with macrophages.",
          "It progressively fills the injury; how much forms depends on the **size of the tissue defect** and the **intensity of inflammation**.",
          "It is then replaced by collagen; the connective tissue increases and a stable fibrous scar forms, mediated by **M2 macrophages**, part of the alternative pathway key to fibroblast activation and ECM synthesis."
        ]},
        {t:"note", label:"Links to", text:"M3.1 Macrophage activation: M2 (alternatively activated) macrophages terminate inflammation and promote repair."},
        {t:"head", text:"Angiogenesis"},
        {t:"prose", text:"**Angiogenesis** is the development of new blood vessels from existing vessels. {BK} It is critical in healing and supplying nutrients, crucial in providing **collateral circulation**, and also involved in the increase in size of a **tumor**."},
        {t:"figure", slot:"m3.2-f5", label:"Figure No. 5", caption:"Angiogenesis.", describes:"An existing capillary dilates and leaks, pericytes detach, the basement membrane breaks down, a tip cell migrates toward the injury with proliferating stalk cells behind it, a capillary tube forms and pericytes are recruited to stabilize it."},
        {t:"flow", label:"Diagram 2", title:"Key steps in angiogenesis, with mediators", nodes:[
          {t:"Vasodilation and permeability", sub:"NO and VEGF"},
          {t:"Pericyte detachment", sub:"Basement membrane degradation by MMPs"},
          {t:"Endothelial migration", sub:"Toward injury: VEGF, FGF-2"},
          {t:"Proliferation", sub:"Behind the migrating tip cells"},
          {t:"Capillary tubes", sub:"Remodeling into tubes"},
          {t:"Pericyte and smooth muscle recruitment", sub:"PDGF, angiopoietins: pericytes for small capillaries, smooth muscle for larger vessels"},
          {t:"Basement membrane deposition", sub:"TGF-β; suppression of endothelial proliferation and migration; new vessel formed"}
        ]},
        {t:"table", title:"Regulators of angiogenesis", head:["Group","Members and roles"], rows:[
          ["**Promoters**","VEGF, FGF-2, PDGF, angiopoietins"],
          ["**Inhibitors**","Thrombospondin, angiostatin, endostatin"],
          ["**Notch signaling**","Controls vessel branching pattern"],
          ["**ECM interactions**","Integrins; scaffold for growth"]
        ]},
        {t:"head", text:"Mechanism of angiogenesis {OT}", lvl:2},
        {t:"table", head:["Molecule","Role"], rows:[
          ["**VEGF** (mainly VEGF-A)","Stimulates endothelial migration and proliferation, initiating capillary sprouting (the **angiogenic switch**); promotes vasodilation by stimulating NO; contributes to formation of the vascular lumen"],
          ["**FGF** (mainly FGF-2)","Stimulates endothelial proliferation; promotes migration of macrophages and fibroblasts to the damaged area; stimulates epithelial migration to cover epidermal wounds"],
          ["**Angiopoietins 1 and 2**","Angiogenesis and structural maturation of new vessels, which must be stabilized by pericytes, smooth muscle cells and connective tissue"],
          ["**PDGF and TGF-β**","Stabilization: PDGF recruits smooth muscle cells; TGF-β suppresses endothelial proliferation and migration and enhances ECM production"],
          ["**Notch**","Regulates sprouting and branching so vessels have proper spacing; VEGF induces Notch ligands that bind endothelial Notch receptors"],
          ["**ECM proteins**","Vessel sprouting through integrin receptors on endothelial cells; scaffold for vessel growth"],
          ["**MMPs**","Degrade ECM to permit remodeling and extension of the vascular tube"]
        ], caption:"VEGF starts the sprout; PDGF and TGF-β stabilize it."},
        {t:"head", text:"Deposition of connective tissue"},
        {t:"prose", text:"Connective tissue is laid down in `2` steps: migration and proliferation of fibroblasts into the injury, and deposition of ECM proteins produced by these cells."},
        {t:"table", head:["Phase","Detail"], rows:[
          ["**Deposition phase**","Fibroblast migration and proliferation, then ECM protein production (collagen, fibronectin). Key mediators: PDGF, FGF-2 and **TGF-β (most important)**, which stimulates fibroblast activity and collagen synthesis, inhibits ECM degradation, and is anti-inflammatory (limits lymphocyte and leukocyte activity)"],
          ["**Scar maturation**","Fibroblast and vessel numbers fall, so the scar becomes **pale and avascular**. Fibroblasts differentiate into **myofibroblasts**, which cause **wound contraction**"]
        ]},
        {t:"figure", slot:"m3.2-f6", label:"Figure No. 6", caption:"Mechanisms of connective tissue deposition.", describes:"Fibroblasts stimulated by TGF-β, PDGF and FGF-2 proliferate and lay down collagen; some become contractile myofibroblasts."},
        {t:"head", text:"Remodeling of connective tissue"},
        {t:"list", items:[
          "Remodeling is a ==balance between ECM synthesis and degradation==.",
          "**Matrix metalloproteinases (MMPs)** degrade collagen and ECM (activated locally by proteases); **tissue inhibitors of metalloproteinases (TIMPs)** inhibit MMPs and regulate remodeling.",
          "Result: a dense collagen scar with minimal vascularity."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a mature scar look pale? 2. Why does TGF-β favor fibrosis? 3. Why do wounds shrink as they heal?", answer:"1. Fibroblast and vessel numbers fall during maturation, leaving dense, avascular collagen. 2. It stimulates fibroblasts and collagen synthesis while inhibiting ECM degradation (and is anti-inflammatory). 3. Fibroblasts differentiate into myofibroblasts, which contract the wound."}
      ]
    },
    {
      id: "m3.2-s4",
      title: "IV. Healing of Skin Wounds and Factors That Influence Repair",
      blocks: [
        {t:"table", title:"Table No. 3 · Characteristics of Healing of Skin Wounds", head:["Feature","First intention (primary union)","Second intention (secondary union)"], rows:[
          ["Definition","Minimal scarring; restitution by epithelial regeneration; typical of well-apposed surgical incisions {BK}","Larger wounds, especially infected: a combination of regeneration and scarring in a characteristic sequence {BK}"],
          ["Nature of wound","Small incision space; surgically clean wound margins; generally uninfected","Large tissue defect; irregular wound margins; often infected"],
          ["Inflammatory response","Limited inflammation, less granulation tissue","Marked inflammatory reaction, exuberant granulation tissue"],
          ["Wound contraction (key)","**Less**","**Significant**"],
          ["Outcome","Shorter healing; neat linear scar; rare complications (e.g., epidermal inclusion cyst)","Longer healing; contracted, irregular scar; frequent complications (e.g., suppuration)"]
        ], caption:"Clean, apposed incision heals by first intention; a big infected gap by second."},
        {t:"head", text:"Factors that influence tissue repair"},
        {t:"figure", slot:"m3.2-f7", label:"Figure No. 7", caption:"Factors that influence tissue repair.", describes:"A diagram grouping factors that impair healing: infection, diabetes, nutrition, glucocorticoids, mechanical factors, poor perfusion, foreign bodies, and the type and extent of injury."},
        {t:"table", head:["Factor","How it impairs repair"], rows:[
          ["## Intrinsic"],
          ["**Old age** {OT}","Lower immune function, lower vascular perfusion and less nutrition reduce the capacity to heal"],
          ["**Vascular diseases** {OT}","Diabetes sets the stage for microangiopathies and macroangiopathies, producing vascular insufficiency that compromises repair"],
          ["## Extrinsic"],
          ["**Infection**","Ongoing tissue injury and too much inflammation: healing will not start"],
          ["**Malnutrition**","Protein deficiency and **vitamin C deficiency** inhibit collagen synthesis and delay healing"],
          ["**Glucocorticoids (steroids)**","Used as anti-inflammatories, but they decrease cytokine production, giving a **weak scar**"],
          ["**Mechanical factors**","Excessive mobility interferes with apposition of wound edges (fractures, skin grafts); increased local pressure or torsion may pull wounds apart"],
          ["**Foreign bodies**","As long as a foreign body remains, chronic inflammation continues trying to remove it"]
        ]},
        {t:"note", label:"Links to", text:"PHARM20 corticosteroids and MED20 diabetes: why steroid users and diabetics heal poorly."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does vitamin C deficiency delay healing? 2. Why do steroid users get weak scars? 3. Why does a retained suture keep a wound from healing?", answer:"1. Vitamin C is needed for collagen synthesis, which builds the scar. 2. Steroids decrease cytokine production, so the signals for fibroblast activity and collagen are reduced. 3. The foreign body sustains chronic inflammation, and repair cannot proceed while inflammation persists."}
      ]
    },
    {
      id: "m3.2-s5",
      title: "V. Abnormalities in Tissue Repair",
      blocks: [
        {t:"head", text:"Deficient scar formation (chronic wounds)"},
        {t:"table", head:["Wound","Cause","Features"], rows:[
          ["**Venous leg ulcer**","Chronic venous hypertension (from varicose veins or heart failure), common in the elderly","**Hemosiderin** deposits from RBC breakdown; chronic inflammation; poor oxygen delivery so it does not heal"],
          ["**Arterial ulcer**","Peripheral atherosclerosis, often with diabetes","Ischemia leads to skin and tissue atrophy then necrosis; **painful** lesions"],
          ["**Diabetic ulcer**","Ischemia, neuropathy and infections from vascular disease","Lower extremities, especially feet; histology: epithelial ulceration with granulation tissue in the dermis"],
          ["**Pressure sore**","Prolonged compression against bone in immobile patients","Mechanical pressure plus ischemia give skin ulceration and necrosis"],
          ["**Wound dehiscence**","Reopening of a surgical incision (internal or external)","Risk factors: obesity, malnutrition, infection, vascular insufficiency, mechanical stress. Precipitating factors: vomiting, coughing (especially abdominal wounds)"]
        ], caption:"Hemosiderin points to venous; pain points to arterial."},
        {t:"figrow", figs:[
          {slot:"m3.2-f8", label:"Figure No. 8", caption:"Venous leg ulcer.", describes:"A shallow ulcer on the lower leg surrounded by brown hemosiderin-stained skin."},
          {slot:"m3.2-f9", label:"Figure No. 9", caption:"Arterial ulcer, with more extensive necrosis.", describes:"A punched-out ulcer with dark necrotic tissue on the foot."},
          {slot:"m3.2-f10", label:"Figure No. 10", caption:"Diabetic ulcer.", describes:"An ulcer on the sole of the foot."}
        ]},
        {t:"figrow", figs:[
          {slot:"m3.2-f11", label:"Figure No. 11", caption:"Pressure sore.", describes:"A deep ulcer over a bony prominence."},
          {slot:"m3.2-f12", label:"Figure No. 12", caption:"Histology of (E) ulcer and (F) granulation tissue.", describes:"An ulcer with lost epithelium and, below, granulation tissue with proliferating capillaries in loose edematous stroma and fibrosis on top."},
          {slot:"m3.2-f13", label:"Figure No. 13", caption:"Wound dehiscence.", describes:"An abdominal surgical wound that has split open."}
        ]},
        {t:"columns", head:["Granulation tissue {OT}","Granuloma {OT}"], cols:[["What happens in wound healing","Capillary proliferation; loose, edematous stroma; top area fibrotic"],["Found in granulomatous infections like tuberculosis"]]},
        {t:"head", text:"Excessive scarring"},
        {t:"table", head:["Feature","Hypertrophic scar","Keloid"], rows:[
          ["Extent (key)","Excess collagen **within** the wound boundary","Scar grows **beyond** the original boundary"],
          ["Course","Rapid growth, abundant myofibroblasts; tends to **regress** over several months","**Does not regress**"],
          ["Setting","Deep injuries: often post-burn or deep dermal injury","Individual predisposition; common among African Americans"]
        ], caption:"Inside the boundary and regresses versus beyond it and persists."},
        {t:"figrow", figs:[
          {slot:"m3.2-f14", label:"Figure No. 14", caption:"Keloid scar in fair and dark skin.", describes:"Raised, shiny scar masses extending beyond the wound edges."},
          {slot:"m3.2-f15", label:"Figure No. 15", caption:"Histology of keloid.", describes:"Thick, glassy, haphazard bundles of collagen in the dermis."},
          {slot:"m3.2-f16", label:"Figure No. 16", caption:"Types of scarring. {OT}", describes:"Three panels comparing a flat normal scar, a raised hypertrophic scar within the wound, and a keloid extending beyond it."}
        ]},
        {t:"table", title:"Types of scarring {OT}", head:["Type","Description"], rows:[
          ["**Normal scar** (the trans writes “normocephalic”)","Heals in a few months, almost not visible when healed"],
          ["**Hypertrophic scar**","More prominent but still within the boundary of the wound"],
          ["**Keloid scar**","Scarring evolves beyond the area of the wound"]
        ]},
        {t:"note", label:"AI suggests", text:"“Normocephalic” describes a normal head size; the scar term is likely **normotrophic** (a normal, flat scar)."},
        {t:"head", text:"Exuberant granulation and contracture"},
        {t:"table", head:["Abnormality","Features","Management"], rows:[
          ["**Exuberant granulation (“proud flesh”)**","Excess granulation tissue protrudes above the surrounding skin and ==blocks reepithelialization==","Removal (cautery or surgery) for healing to continue"],
          ["**Contracture**","Exaggerated wound contraction causing deformity of the wound and surrounding tissue; common on palms, soles and anterior thorax; commonly after serious burns; may restrict joint movement","May require surgery to facilitate movement"]
        ]},
        {t:"figrow", figs:[
          {slot:"m3.2-f17", label:"Figure No. 17", caption:"Exuberant granulation.", describes:"Red, beefy granulation tissue bulging above the skin surface."},
          {slot:"m3.2-f18", label:"Figure No. 18", caption:"Contracture.", describes:"A burn scar pulling a joint into a fixed, flexed position."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a venous ulcer show brown skin? 2. Why must proud flesh be removed? 3. Why do burns cause contractures?", answer:"1. Chronic venous hypertension makes RBCs leak and break down, leaving hemosiderin. 2. Granulation tissue above the skin blocks reepithelialization, so the epithelium cannot cover the wound. 3. Exaggerated wound contraction by myofibroblasts in large burn wounds deforms tissue and restricts joints."},
        {t:"note", label:"Links to", text:"M2.1 Pigments: hemosiderin is the hemoglobin-derived iron pigment in macrophages."}
      ]
    },
    {
      id: "m3.2-s6",
      title: "VI. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Regeneration = normal tissue back (mild injury, labile tissue); scar = fibrous tissue (severe injury, damaged ECM, permanent tissue).",
          "Labile (skin, GI, marrow) high; stable (liver, kidney, endothelium) moderate; permanent (neurons, cardiac muscle) scar only. {OT}",
          "Liver: IL-6 primes (Kupffer cells), HGF and TGF-α drive division, TGF-β likely stops; chronic injury uses canal of Hering progenitors.",
          "Scar steps: hemostasis (minutes), inflammation (6-48 h), proliferation, granulation tissue, connective tissue (M2 macrophages).",
          "Angiogenesis: VEGF starts, FGF-2 helps, PDGF and angiopoietins recruit pericytes, TGF-β stabilizes; MMPs and Notch shape it.",
          "TGF-β is the most important fibrogenic mediator; myofibroblasts contract; MMPs versus TIMPs remodel.",
          "First intention: clean apposed incision, less contraction; second: large infected gap, marked granulation and contraction.",
          "Hypertrophic scar stays within the wound and regresses; keloid extends beyond and does not regress."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Overview of Tissue Repair",
    "**Repair** → restoration of architecture and function after injury",
    "Inflammation must resolve before repair",
    "Regeneration → normal tissue, mild injury, labile tissue",
    "Scar formation → fibrous tissue, severe injury or damaged ECM",
    "## II. Cell and Tissue Regeneration",
    "Drivers → growth factors and intact ECM",
    "Residual cells, endothelial cells, fibroblasts proliferate",
    "Labile → continuously dividing, high capacity {OT}",
    "- Needs intact stem cell pool",
    "Stable → quiescent G0, divides if stimulated, moderate",
    "- Liver regrows up to `70%`, Robbins up to `90%`",
    "Permanent → neurons, cardiac muscle, scar only",
    "- Skeletal muscle → satellite cells {OT}",
    "Stem cell niches → intestinal crypts, canal of Hering",
    "Hepatocyte proliferation → acute injury",
    "- IL-6 primes, HGF and TGF-α drive division {BK}",
    "- Termination likely TGF-β family",
    "Stem cell repopulation → chronic injury, oval cells, canals of Hering",
    "## III. Repair by Scarring",
    "Hemostasis → minutes",
    "Inflammation → neutrophils then macrophages, 6 to 48 hours",
    "Proliferation → up to `10` days, epithelium, vessels, fibroblasts",
    "Granulation tissue → pink, soft, granular, fibroblasts and capillaries",
    "- Amount depends on defect size and inflammation",
    "Connective tissue → M2 macrophages, stable fibrous scar",
    "Angiogenesis → new vessels from existing ones {BK}",
    "- VEGF → angiogenic switch, NO, permeability",
    "- FGF-2 → endothelial proliferation, fibroblast migration",
    "- PDGF → smooth muscle recruitment",
    "- TGF-β → stops endothelial proliferation, ECM",
    "- Inhibitors → thrombospondin, angiostatin, endostatin",
    "- Notch → branching pattern, MMPs → ECM degradation",
    "TGF-β → most important fibrogenic mediator",
    "Myofibroblasts → wound contraction",
    "MMPs degrade, TIMPs inhibit → remodeling",
    "## IV. Healing of Skin Wounds and Factors That Influence Repair",
    "First intention → clean apposed incision, less contraction, neat scar",
    "Second intention → large infected wound, exuberant granulation, contraction",
    "Old age and diabetes → poor perfusion {OT}",
    "Vitamin C and protein deficiency → poor collagen",
    "Glucocorticoids → weak scar",
    "Mechanical stress and foreign bodies → delay healing",
    "## V. Abnormalities in Tissue Repair",
    "Venous ulcer → venous hypertension, hemosiderin",
    "Arterial ulcer → atherosclerosis, painful",
    "Diabetic ulcer → ischemia, neuropathy, infection",
    "Pressure sore → compression over bone",
    "Dehiscence → reopened incision, coughing or vomiting",
    "Hypertrophic scar → within boundary, regresses",
    "Keloid → beyond boundary, does not regress",
    "Proud flesh → blocks reepithelialization, cauterize",
    "Contracture → burns, palms, soles, anterior thorax",
    "## Commonly confused",
    "Regeneration vs scar → normal tissue vs fibrous tissue",
    "Stable vs permanent → re-enters cycle vs scar only",
    "Granulation tissue vs granuloma → wound healing vs TB-type inflammation",
    "Hypertrophic scar vs keloid → within vs beyond boundary",
    "First vs second intention → apposed clean vs large infected",
    "MMPs vs TIMPs → degrade vs inhibit degradation"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Regeneration differs from scar formation because it:", lvl:1, opts:["Replaces the tissue with dense collagen","Occurs only in neurons and glia","Needs a damaged ECM","Restores normal structure and function"], a:3, r:"**Regeneration** replaces damaged tissue with normal tissue. (Sec. I)"},
      {q:"Scar formation is expected when:", lvl:2, opts:["Injury is superficial in skin","Stem cells are abundant","Labile tissue is intact","The ECM is damaged"], a:3, r:"Scar forms when regeneration is incomplete or the **ECM is damaged**. (Sec. I)"},
      {q:"Which is a labile tissue?", lvl:1, opts:["Cardiac muscle","Neurons","Bone marrow","Hepatocytes"], a:2, r:"Labile: skin, GI mucosa, **bone marrow**. (Sec. II)"},
      {q:"Stable tissue cells normally sit in which phase?", lvl:1, opts:["M phase","S phase","G2 phase (premitotic)","G0 phase"], a:3, r:"Stable cells are quiescent in **G0** and re-enter the cycle if stimulated. (Sec. II)"},
      {q:"Which cells are the stable cells involved in wound healing?", lvl:1, opts:["Endothelial cells, fibroblasts, smooth muscle","Neurons, myocytes, glia","Hepatocytes, tubular cells, acinar cells","Keratinocytes, enterocytes, marrow cells"], a:0, r:"Doc: the last three stable cells (**endothelial cells**, fibroblasts, smooth muscle cells) are involved in wound healing. (Sec. II)"},
      {q:"Skeletal muscle regenerates partially through:", lvl:1, opts:["Oval cells","Pericytes","Kupffer cells of the liver","Satellite cells"], a:3, r:"**Satellite cells** in the endomysial sheath allow some regeneration. {OT} (Sec. II)"},
      {q:"A myocardial infarct heals by:", lvl:1, opts:["Regeneration of myocytes","Metaplasia","Scar formation","Hyperplasia"], a:2, r:"Cardiac myocytes are permanent; an MI heals by **scar**. (Sec. II)"},
      {q:"Which cytokine primes hepatocytes in liver regeneration?", lvl:1, opts:["TGF-β","VEGF","PDGF","IL-6"], a:3, r:"**IL-6** from Kupffer cells primes hepatocytes. {BK} (Sec. II)"},
      {q:"Which growth factors drive primed hepatocytes into the cycle?", lvl:1, opts:["HGF and TGF-α","PDGF and FGF-2","IL-1 and TNF","EGF and KGF"], a:0, r:"**HGF and TGF-α** act on primed hepatocytes. {BK} (Sec. II)"},
      {q:"Liver progenitor cells reside in the:", lvl:1, opts:["Space of Disse","Hepatic portal arteriole","Central vein","Canals of Hering"], a:3, r:"Progenitors sit in **canals of Hering**, where canaliculi join bile ducts. {BK} (Sec. II)"},
      {q:"Which likely stops hepatocyte proliferation?", lvl:2, opts:["A surge of IL-6","Excess HGF from stroma","TGF-β family cytokines","VEGF-A from macrophages"], a:2, r:"Stop signals likely involve antiproliferative **TGF-β** family cytokines. {BK} (Sec. II)"},
      {q:"Inflammation in scar formation spans about:", lvl:1, opts:["Minutes","Years","Several months","6 to 48 hours"], a:3, r:"Table No. 2: inflammation **6 to 48 hours**. (Sec. III)"},
      {q:"Granulation tissue grossly appears:", lvl:1, opts:["Pale and hard","Black and dry","Pink, soft, granular","Yellow, cheesy and dry"], a:2, r:"Granulation tissue is **pink, soft, granular**. (Sec. III)"},
      {q:"Granulation tissue histology shows:", lvl:2, opts:["Fibroblasts and thin-walled capillaries","Epithelioid cells and giant cells","Dense avascular collagen","Caseous debris"], a:0, r:"Proliferating **fibroblasts** and new thin-walled, delicate capillaries in loose ECM. (Sec. III)"},
      {q:"Which macrophages mediate the stable fibrous scar?", lvl:1, opts:["M1 macrophages","Kupffer cells","Epithelioid cells","M2 macrophages"], a:3, r:"**M2 macrophages** (alternative pathway) drive fibroblast activation. (Sec. III)"},
      {q:"Which is an angiogenesis inhibitor?", lvl:1, opts:["VEGF","Angiopoietin","FGF-2","Endostatin"], a:3, r:"Inhibitors: thrombospondin, angiostatin, **endostatin**. (Sec. III)"},
      {q:"VEGF-A initiates capillary sprouting, called the:", lvl:1, opts:["Angiogenic switch","Notch cascade","Metalloproteinase burst","Fibrotic turnover phase"], a:0, r:"VEGF initiates sprouting, the **angiogenic switch**. {OT} (Sec. III)"},
      {q:"Which recruits smooth muscle cells to new vessels?", lvl:1, opts:["TGF-β","Notch","PDGF","Thrombospondin"], a:2, r:"**PDGF** recruits smooth muscle cells. {OT} (Sec. III)"},
      {q:"What does the Notch pathway regulate in angiogenesis?", lvl:2, opts:["Vasodilation","Basement membrane breakdown","Collagen synthesis by fibroblasts","Sprouting and branching spacing"], a:3, r:"**Notch** regulates sprouting and branching so vessels are properly spaced. (Sec. III)"},
      {q:"The most important mediator of connective tissue deposition is:", lvl:1, opts:["TGF-β","IL-8","Histamine","VEGF"], a:0, r:"**TGF-β** is the most important: fibroblast activity, collagen synthesis, less ECM degradation. (Sec. III)"},
      {q:"Wound contraction is caused by:", lvl:1, opts:["Neutrophils","Keratinocytes at the margin","Plasma cells","Myofibroblasts"], a:3, r:"Fibroblasts become **myofibroblasts**, which cause contraction. (Sec. III)"},
      {q:"TIMPs act by:", lvl:2, opts:["Degrading collagen","Stimulating angiogenesis","Inhibiting MMPs","Recruiting pericytes"], a:2, r:"**TIMPs** inhibit MMPs, regulating remodeling. (Sec. III)"},
      {q:"Healing by first intention is typical of:", lvl:1, opts:["Large, infected, gaping wounds","Burns with extensive tissue loss","Pressure sores","Well-apposed surgical incisions"], a:3, r:"First intention: **well-apposed surgical incisions**. {BK} (Sec. IV)"},
      {q:"Which shows significant wound contraction?", lvl:1, opts:["Second intention healing","First intention healing","Both equally","Neither type of healing"], a:0, r:"**Second intention** has significant contraction. (Sec. IV)"},
      {q:"Vitamin C deficiency delays healing by:", lvl:2, opts:["Increasing the inflammation","Blocking the platelet plugs","Inhibiting collagen synthesis","Stopping angiogenesis"], a:2, r:"Protein and **vitamin C** deficiency inhibit collagen synthesis. (Sec. IV)"},
      {q:"Glucocorticoids weaken scars by:", lvl:2, opts:["Increasing the infection rate only","Causing vasodilation","Activating MMPs","Decreasing cytokine production"], a:3, r:"Steroids **decrease cytokine production**, weakening the scar. (Sec. IV)"},
      {q:"Hemosiderin deposits around an ulcer suggest:", lvl:1, opts:["Arterial ulcer","Pressure sore","Diabetic neuropathic ulcer","Venous leg ulcer"], a:3, r:"**Venous** ulcers show hemosiderin from RBC breakdown. (Sec. V)"},
      {q:"Which ulcer is typically painful from ischemia?", lvl:1, opts:["Arterial ulcer","Venous ulcer","Keloid","Proud flesh granulation"], a:0, r:"**Arterial** ulcers: ischemia, atrophy, necrosis; painful. (Sec. V)"},
      {q:"Wound dehiscence is precipitated by:", lvl:1, opts:["Rest","Vitamin C intake","Vomiting and coughing","Early mobilization of limbs"], a:2, r:"Precipitating factors are **vomiting**, coughing (especially abdominal wounds). (Sec. V)"},
      {q:"A keloid differs from a hypertrophic scar because it:", lvl:2, opts:["Stays within the wound","Regresses within a few months","Extends beyond the boundary","Lacks any collagen fibers"], a:2, r:"A **keloid** grows beyond the original boundary and does not regress. (Sec. V)"},
      {q:"Proud flesh must be removed because it:", lvl:2, opts:["Becomes malignant over time","Calcifies","Causes keloids to form nearby","Blocks reepithelialization"], a:3, r:"Exuberant granulation **blocks reepithelialization**. (Sec. V)"},
      {q:"Contractures are common after:", lvl:1, opts:["Serious burns","Surgical incisions","Paper cuts","Insect bites"], a:0, r:"Contractures follow **serious burns**, on palms, soles, anterior thorax. (Sec. V)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A child scrapes her knee superficially; it heals in a week with no scar. Why?", lvl:3, opts:["Permanent tissue scar","Healing by second intention","Keloid formation at the site","Labile epithelium regenerates"], a:3, r:"Superficial injury in **labile** skin regenerates. (Sec. II)"},
      {q:"A living donor gives 60% of his liver; months later both livers are full size. Which mechanism?", lvl:3, opts:["Stem cell repopulation only","Fibrous scarring","Hepatocyte proliferation","Hepatocyte hypertrophy only"], a:2, r:"Acute loss (partial hepatectomy) is restored by **hepatocyte proliferation**. (Sec. II)"},
      {q:"A patient with chronic hepatitis has impaired hepatocyte division. Which cells repopulate?", lvl:3, opts:["Kupffer cells","Stellate cells in the space of Disse","Progenitors in canals of Hering","Satellite cells"], a:2, r:"Chronic injury: progenitors in the **canals of Hering** differentiate into hepatocytes and cholangiocytes. (Sec. II)"},
      {q:"A stroke destroys a brain region. What is the expected repair?", lvl:3, opts:["Full regeneration","Keloid","Hyperplasia of the remaining neurons","Scar with limited neuroplasticity"], a:3, r:"Neurons are permanent; limited stem cell replication (**neuroplasticity**) only. (Sec. II)"},
      {q:"A 1-week-old wound base is pink, granular and bleeds easily. What is it?", lvl:3, opts:["Granuloma","Keloid","Granulation tissue","Fibrinous serosal exudate"], a:2, r:"Pink, soft, granular tissue under a scab is **granulation tissue**. (Sec. III)"},
      {q:"A tumor grows beyond 2 mm and induces new vessels via VEGF. Which process supports it?", lvl:3, opts:["Angiogenesis","Fibrosis","Atrophy","Squamous metaplasia"], a:0, r:"**Angiogenesis** is also involved in the increase in size of a tumor. (Sec. III)"},
      {q:"A clean surgical incision is sutured edge to edge. Expected healing?", lvl:3, opts:["Second intention, a contracted scar","Proud flesh","Keloid always","First intention, neat linear scar"], a:3, r:"Apposed, clean incision: **first intention**, neat linear scar. (Sec. IV)"},
      {q:"A large infected gaping thigh wound is left open. Expected healing?", lvl:3, opts:["First intention","Pure regeneration of the dermis","Second intention with contraction","No healing at all, ever"], a:2, r:"Large infected defect heals by **second intention** with marked granulation and contraction. (Sec. IV)"},
      {q:"An elderly diabetic's foot wound heals poorly. Which factors explain it?", lvl:3, opts:["Excess collagen","Too much vitamin C intake","Poor perfusion and angiopathy","Overly rapid regeneration"], a:2, r:"Old age and diabetes (**microangiopathies** and macroangiopathies) compromise repair. {OT} (Sec. IV)"},
      {q:"A patient on long-term prednisone has a weak surgical scar that splits. Mechanism?", lvl:4, opts:["Steroids reduce cytokines for repair","Steroids cause keloids","Steroids increase collagen too much","Steroids block hemostasis"], a:0, r:"**Glucocorticoids** decrease cytokine production, giving a weak scar. (Sec. IV)"},
      {q:"An obese post-op patient with a severe cough feels a pop in her abdominal incision. Diagnosis?", lvl:3, opts:["Keloid","Contracture of the wound","Wound dehiscence","Proud flesh formation"], a:2, r:"Reopening of an incision with coughing: **wound dehiscence**. (Sec. V)"},
      {q:"A varicose-vein patient has a shallow medial ankle ulcer with brown skin. Type?", lvl:3, opts:["Arterial","Pressure","Venous","Diabetic neuropathic"], a:2, r:"Venous hypertension with **hemosiderin**: venous leg ulcer. (Sec. V)"},
      {q:"A bedridden stroke patient develops a deep ulcer over the sacrum. Mechanism?", lvl:3, opts:["Chronic venous hypertension","Keloid","Pressure plus ischemia","Vitamin excess"], a:2, r:"**Pressure sore**: compression against bone with ischemia. (Sec. V)"},
      {q:"A burn scar is raised but within the wound; it flattens after months. Type?", lvl:3, opts:["Keloid","Hypertrophic scar","Contracture of the joint","Normal flat scar"], a:1, r:"Within the boundary and regressing: **hypertrophic scar**. (Sec. V)"},
      {q:"An ear-piercing site forms a growing mass extending beyond the wound for years. Type?", lvl:3, opts:["Hypertrophic scar","Proud flesh","Keloid","Granuloma"], a:2, r:"Beyond the boundary, non-regressing: **keloid**. (Sec. V)"},
      {q:"A burn over the elbow heals with a tight band that fixes the joint in flexion. What happened?", lvl:4, opts:["Exaggerated myofibroblast contraction","Excess angiogenesis","Inflammation within a keloid","Hemosiderin deposition in skin"], a:0, r:"**Contracture**: exaggerated wound contraction after serious burns restricts joints. (Sec. V)"},
      {q:"A wound's red granulation tissue bulges above the skin and won't epithelialize. Management?", lvl:3, opts:["Wait indefinitely","Cautery or surgical removal","Steroid injection alone","Antibiotics only"], a:1, r:"Proud flesh requires removal by **cautery** or surgery. (Sec. V)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A patient's infected wound is still full of pus and necrotic debris. The family asks why it is not healing yet. Best answer?", lvl:3, opts:["Repair starts once inflammation resolves","Repair runs independent of inflammation","Scars form before infection clears","Pus speeds up healing"], a:0, r:"Pattern: counseling question. Repair cannot proceed while inflammation is present. (Sec. I)"},
      {q:"Two injuries: a superficial skin cut and a full-thickness cut destroying dermal ECM. Which discriminator predicts a scar?", lvl:3, opts:["Age of the patient","Integrity of the ECM","Blood type","Color of the wound bed"], a:1, r:"Pattern: same class, one discriminator. Scar forms when the **ECM is damaged** or regeneration is incomplete. (Sec. I)"},
      {q:"A chemotherapy patient's gut mucosa fails to regenerate after injury. What has been lost?", lvl:4, opts:["Fibroblasts","The stem cell pool","Collagen in the lamina propria","Pericytes of capillaries"], a:1, r:"Pattern: barrier to response. Labile tissues regenerate as long as the **stem cell pool** remains intact. {OT} Links to PHARM20. (Sec. II)"},
      {q:"A patient asks whether his kidney tubules can recover after toxic injury. Which tissue class answers?", lvl:3, opts:["Labile, always regenerates","Stable, can regenerate if stimulated","Permanent, so scar only forms","None, it is avascular"], a:1, r:"Pattern: counseling question. Kidney parenchyma is **stable**: quiescent but can re-enter the cycle. (Sec. II)"},
      {q:"A drug blocks IL-6 signaling after partial hepatectomy. What is the expected effect?", lvl:4, opts:["Faster regeneration","Hepatocytes fail to become competent","More keloid formation","No effect, since HGF suffices"], a:1, r:"Pattern: interaction to consequence. **IL-6** primes hepatocytes to respond to growth factors; without priming, regeneration falters. {BK} (Sec. II)"},
      {q:"After hepatectomy, hepatocytes replicate first. Which cells replicate next?", lvl:3, opts:["Oval progenitor cells only","Kupffer, endothelial and stellate cells","Cardiac myocytes of the heart","Satellite cells"], a:1, r:"Pattern: sequence. The hepatocyte wave is followed by replication of **Kupffer cells**, endothelial cells and stellate cells. {BK} (Sec. II)"},
      {q:"An MI survivor asks if his heart muscle will grow back. Best answer?", lvl:3, opts:["Yes, fully in weeks","No, it heals by scar","Yes, via satellite cells","Yes, via oval cells"], a:1, r:"Pattern: counseling question. Cardiac myocytes show minimal proliferation; MI heals by **scar**. Links to MED20. (Sec. II)"},
      {q:"A wound biopsy shows fibroblasts, thin-walled capillaries and macrophages. Which statement fits most directly?", lvl:3, opts:["Granuloma of TB","Granulation tissue of healing","Mature avascular scar","Keloid of the dermis"], a:1, r:"Pattern: same class, one discriminator. **Granulation tissue**, not granuloma. {OT} (Sec. III)"},
      {q:"Two wounds of equal size: one with intense inflammation, one with mild. Which forms more granulation tissue?", lvl:3, opts:["The mildly inflamed one","The intensely inflamed one","Both form equal amounts","Neither forms granulation"], a:1, r:"Pattern: interaction to consequence. Granulation amount depends on defect size and **intensity of inflammation**. (Sec. III)"},
      {q:"An anti-VEGF drug is given to a patient with a healing wound. Which step is most directly impaired?", lvl:4, opts:["Platelet plug","Capillary sprouting and permeability","Myofibroblast contraction","TIMP activity in the matrix"], a:1, r:"Pattern: adverse effect to culprit. **VEGF** drives sprouting (angiogenic switch), NO and permeability. Links to PHARM20 anticancer drugs. (Sec. III)"},
      {q:"New vessels form but are leaky and unstable; pericytes are absent. Which mediators most directly fix this?", lvl:3, opts:["PDGF and angiopoietins","IL-6 and HGF","MMPs from macrophages","Thrombospondin release from platelets"], a:0, r:"Pattern: barrier to response. **PDGF** and angiopoietins recruit pericytes and smooth muscle to stabilize vessels. (Sec. III)"},
      {q:"An excess of MMP activity over TIMPs occurs in a healing wound. Consequence?", lvl:4, opts:["Excess dense scar","Weak scar from ECM degradation","Faster contraction of the wound","Keloid formation at the edges"], a:1, r:"Pattern: interaction to consequence. Remodeling balances synthesis and degradation; **MMPs** degrade collagen, so excess weakens the scar. (Sec. III)"},
      {q:"A fibrosis researcher wants to block the single most important fibrogenic mediator. Which target?", lvl:3, opts:["VEGF","TGF-β","IL-8","Histamine"], a:1, r:"Pattern: cause-directed. **TGF-β** stimulates fibroblasts and collagen and inhibits ECM degradation. (Sec. III)"},
      {q:"A 3-month-old scar is pale and avascular. What happened to its cells?", lvl:3, opts:["Fibroblasts and vessels decreased","Neutrophils increased in number","Capillaries proliferated","Keratinocytes invaded"], a:0, r:"Pattern: sequence. In maturation, **fibroblast and vessel numbers fall**. (Sec. III)"},
      {q:"A surgeon closes a clean incision edge to edge. The patient asks why the scar will be thin. Best answer?", lvl:3, opts:["Little gap, little granulation","Steroids were given to her","It will become a keloid","It heals by second intention"], a:0, r:"Pattern: counseling question. **First intention**: small gap, limited inflammation, less granulation and contraction. (Sec. IV)"},
      {q:"A malnourished patient's wound heals poorly. Which supplement most directly supports collagen synthesis?", lvl:3, opts:["Vitamin C","Vitamin K","Iron","Vitamin A only"], a:0, r:"Pattern: cause-directed. Protein and **vitamin C** deficiency inhibit collagen synthesis. (Sec. IV)"},
      {q:"A fracture keeps moving at the site and won't unite. Which factor is at work?", lvl:3, opts:["Infection of the site","Mechanical factors","Old age of the patient","Foreign body"], a:1, r:"Pattern: cause-directed. **Excessive mobility** interferes with apposition. (Sec. IV)"},
      {q:"A wound with a retained wood splinter keeps discharging for weeks. Why?", lvl:3, opts:["Excess vitamin intake","It sustains chronic inflammation","Keloid formation over it","Too much TIMP activity"], a:1, r:"Pattern: barrier to response. A **foreign body** keeps chronic inflammation going. (Sec. IV)"},
      {q:"A patient on chronic steroids for asthma needs surgery. Which wound risk should you counsel?", lvl:4, opts:["Keloid","Weak scar and poor healing","Excess granulation tissue","Faster wound contraction"], a:1, r:"Pattern: integration. **Glucocorticoids** decrease cytokines, weakening the scar. Links to PHARM20 corticosteroids. (Sec. IV)"},
      {q:"A leg ulcer has no hemosiderin, is very painful, and the foot pulses are absent. Type?", lvl:3, opts:["Venous","Arterial","Pressure","Keloid ulcer"], a:1, r:"Pattern: same class, one discriminator. Painful, ischemic, atherosclerotic: **arterial ulcer**. (Sec. V)"},
      {q:"A diabetic foot ulcer: which three causes does the trans list?", lvl:3, opts:["Ischemia, neuropathy, infection","Hemosiderin, venous stasis, pressure","Keloid, contracture, dehiscence","Steroids, vitamin C, protein"], a:0, r:"Pattern: cause-directed. Diabetic ulcers are caused by **ischemia**, neuropathy and infections. Links to MED20 diabetes. (Sec. V)"},
      {q:"An obese, malnourished patient vomits repeatedly after abdominal surgery. Which complication is most likely?", lvl:3, opts:["Keloid","Wound dehiscence","Contracture","Hypertrophic scar"], a:1, r:"Pattern: symptom to serious outcome. Risk factors plus vomiting precipitate **dehiscence**. (Sec. V)"},
      {q:"A patient asks if her raised burn scar will always look this way. It stays within the wound. Best answer?", lvl:3, opts:["It will grow beyond the wound","It tends to regress over months","It will turn malignant","It never changes in any way"], a:1, r:"Pattern: counseling question. A **hypertrophic** scar tends to regress over several months. (Sec. V)"},
      {q:"A scar has grown beyond the wound edges for two years. Can it be expected to regress?", lvl:3, opts:["Yes, within months","No, keloids do not regress","Yes, after cautery alone is done","Yes, it is hypertrophic"], a:1, r:"Pattern: same class, one discriminator. A **keloid** grows beyond the boundary and does not regress. (Sec. V)"},
      {q:"A burn victim cannot open his hand fully months later. Which treatment may be required?", lvl:3, opts:["Antibiotics for the scar","Surgery to release contracture","Vitamin C supplements only","Steroid inhaler use"], a:1, r:"Pattern: safety. **Contracture** may require surgical treatment to restore movement. (Sec. V)"},
      {q:"A wound has an ulcer but no information on granulation, pain, pulses or hemosiderin. Can you classify it as venous or arterial?", lvl:3, opts:["Venous, always","Arterial, always","Not enough data","Pressure, always"], a:2, r:"Pattern: not enough data. Venous shows hemosiderin and venous hypertension; arterial is painful and ischemic. (Sec. V)"},
      {q:"A lymph node shows granulomas, and a wound shows granulation tissue. A student calls both the same. Correct statement?", lvl:3, opts:["Both are caused by TB","Granuloma is TB-type; granulation is healing","Both are forms of keloid","Granulation tissue is caseating"], a:1, r:"Pattern: counseling question. Granulomas are found in granulomatous infections like TB; **granulation tissue** is wound healing. {OT} (Sec. V)"},
      {q:"A healing wound's macrophages switch to an alternatively activated profile. Which effect on the scar?", lvl:4, opts:["Fibroblast activation and ECM synthesis","More microbial killing only","Fever from IL-1","Less collagen in the scar"], a:0, r:"Pattern: integration. **M2 macrophages** activate fibroblasts and ECM synthesis for a stable scar. Links to M3.1. (Sec. III)"},
      {q:"A tumor's growth is blocked by endostatin therapy. Which process is inhibited?", lvl:4, opts:["Angiogenesis","Fibrosis","Apoptosis of tumor cells","Hemostasis at the wound"], a:0, r:"Pattern: integration. **Endostatin** is an angiogenesis inhibitor; tumors depend on angiogenesis. Links to Neoplasia. (Sec. III)"},
      {q:"Liver failure from cirrhosis: chronic injury has exhausted hepatocyte division. Which repair route predominates, and what else forms?", lvl:4, opts:["Progenitor repopulation and fibrosis","Pure regeneration of hepatocytes","Keloid of the liver","Squamous metaplasia only"], a:0, r:"Pattern: integration. Chronic injury relies on **progenitor** cells, and with ECM damage the liver scars (fibrosis). (Sec. II)"}
    ]}
  ],
  match: [
    {id:"m3.2-match1", title:"Tissue type and example", left:"Type", right:"Example", pairs:[
      ["Labile","Skin, GI mucosa, bone marrow"],["Stable","Liver, kidney, endothelium"],["Permanent","Neurons, cardiac muscle"]
    ], extra:["Cartilage plates"]},
    {id:"m3.2-match2", title:"Liver regeneration player and role", left:"Player", right:"Role", pairs:[
      ["IL-6","Primes hepatocytes"],["HGF and TGF-α","Drive hepatocytes into the cycle"],["TGF-β family","Likely stop signal"],["Canals of Hering","Progenitor niche"],["Kupffer cells","Make IL-6"]
    ]},
    {id:"m3.2-match3", title:"Angiogenesis mediator and role", left:"Mediator", right:"Role", pairs:[
      ["VEGF","Angiogenic switch, permeability"],["FGF-2","Endothelial proliferation, fibroblast migration"],["PDGF","Recruits smooth muscle cells"],["Notch","Branching pattern"],["MMPs","Degrade ECM for extension"],["Endostatin","Inhibits angiogenesis"]
    ]},
    {id:"m3.2-match4", title:"Repair abnormality and key feature", left:"Abnormality", right:"Feature", pairs:[
      ["Venous ulcer","Hemosiderin, venous hypertension"],["Arterial ulcer","Painful, ischemic"],["Keloid","Beyond the wound, no regression"],["Hypertrophic scar","Within the wound, regresses"],["Proud flesh","Blocks reepithelialization"],["Contracture","Restricts joints after burns"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m3.2", value: {
  title: "M3.2 · Repair",
  tables: [
    {title: "Proliferative capacity", head: ["Type", "Examples", "Repair"], rows: [
      ["Labile", "Skin, GI, marrow", "Regeneration"], ["Stable", "Liver, kidney, endothelium", "Regeneration if stimulated"], ["Permanent", "Neurons, cardiac muscle", "Scar"]
    ]},
    {title: "Scar formation steps", head: ["Step", "Timing", "Key cells"], rows: [
      ["Hemostasis", "Minutes", "Platelets, fibrin"], ["Inflammation", "6-48 h", "Neutrophils then macrophages"], ["Proliferation", "Up to 10 days", "Epithelium, endothelium, fibroblasts"], ["Granulation tissue", "Not stated", "Fibroblasts, capillaries"], ["Connective tissue", "Not stated", "M2 macrophages, collagen"]
    ]},
    {title: "Angiogenesis", head: ["Mediator", "Role"], rows: [
      ["VEGF", "Starts sprouting"], ["FGF-2", "Proliferation, migration"], ["PDGF, angiopoietins", "Stabilize with pericytes"], ["TGF-β", "Stops proliferation, ECM"], ["Thrombospondin, angiostatin, endostatin", "Inhibit"]
    ]},
    {title: "Skin wound healing", head: ["Feature", "First intention", "Second intention"], rows: [
      ["Wound", "Clean, apposed", "Large, infected"], ["Granulation", "Less", "Exuberant"], ["Contraction", "Less", "Significant"], ["Scar", "Neat linear", "Contracted, irregular"]
    ]},
    {title: "Abnormal repair", head: ["Problem", "Clue"], rows: [
      ["Venous ulcer", "Hemosiderin"], ["Arterial ulcer", "Painful, ischemic"], ["Hypertrophic scar", "Within wound, regresses"], ["Keloid", "Beyond wound, persists"], ["Proud flesh", "Blocks epithelium"], ["Contracture", "Joint restriction"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
