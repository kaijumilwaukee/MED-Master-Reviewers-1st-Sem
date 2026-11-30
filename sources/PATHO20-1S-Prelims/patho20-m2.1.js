/* PATHO20 1st Sem Prelims · M2.1 Cellular Adaptations, Intracellular Accumulations, and Cellular Aging
   Source: our batch's trans (Dr. Kathryna Ayro, July 1, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m1", module:
{
  id: "m2.1",
  short: "M2.1 · Cellular Adaptations, Intracellular Accumulations, and Cellular Aging",
  meta: "Module 2.1 · Dr. Kathryna Ayro · July 1, 2026",
  look: "vivid",
  sections: [
    {
      id: "m2.1-s1",
      title: "I. Cellular Adaptations: Overview",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Ayro, Robbins, Cotran, and Kumar (2025) Pathologic Basis of Disease, Chapter 1 (11th ed.), and Batch 2028 notes. The trans outline lists a part IV, Cellular Aging (DNA damage, cellular senescence with telomere attrition and activation of tumor suppressor genes, defective protein homeostasis, dysregulated nutrient sensing with the insulin and IGF-1 pathway and sirtuins, and a summary), but the trans body has no text for it, so this module has no Cellular Aging section."},
        {t:"head", text:"Adaptation in everyday life"},
        {t:"table", head:["Example","What adapts"], rows:[
          ["**Pregnancy**","A good type of physiologic cellular adaptation: the uterus develops to accommodate a fetus"],
          ["**Motorcycle accident with fracture**","The fracture is fixed and the limb immobilized to heal, which leads to a decrease in the size of the muscle of the limb"],
          ["**Body building**","This is how athletic bodies develop from a non-athletic body"]
        ], caption:"Everyday clinical evidence of cellular adaptation."},
        {t:"prose", text:"**Adaptations** are ==reversible== changes in the size, number, phenotype, metabolic activity, or functions of cells in response to changes in their environment (e.g., adaptation of the uterus during pregnancy for fetal accommodation, atrophy of a disused or immobilized body part, and atrophy associated with aging)."},
        {t:"prose", text:"Our cells operate under highly restrictive conditions in terms of their function (limited metabolic processes and structural constraints). Various stressors can disrupt cellular homeostasis and prompt cells to adapt. Cells under stress will usually adapt; however, if the stressors persist and the cell is unable to cope, it may undergo **irreversible injury**, leading to cell death."},
        {t:"figure", slot:"m2.1-f1", label:"Figure No. 1", caption:"Stages of the cellular response to stress and injurious stimuli.", describes:"A normal cell (homeostasis) meets stress and adapts, or meets an injurious stimulus and is injured. Inability to adapt also leads to cell injury. Mild, transient injury is reversible and returns to normal; severe, progressive injury becomes irreversible and ends in cell death by necrosis or apoptosis."},
        {t:"prose", text:"Different stresses to the body and cell include hypoxia, physical agents, chemical agents and drugs, infectious agents, immunologic reactions, genetic abnormalities and nutritional imbalances."},
        {t:"checks", label:"Diagram 1", title:"Different stresses to the body and cell", tone:"accent", items:[
          {t:"Hypoxia", sub:"Decrease in blood flow"},
          {t:"Physical agents", sub:"e.g., ultraviolet radiation"},
          {t:"Chemical agents and drugs"},
          {t:"Infectious agents"},
          {t:"Immunologic reactions", sub:"Could be an allergic reaction"},
          {t:"Genetic abnormalities"},
          {t:"Nutritional imbalances"}
        ]},
        {t:"list", items:[
          "Levels of stress: **mild, moderate, severe**; **temporary or persistent**.",
          "With mild stress there is initially only an ==altered functional demand==. Example: in exercise the body needs more ATP and energy, so it adapts, and continuation leads to cellular adaptation such as muscle development to maintain the workload.",
          "If the stress is temporary, the body usually reverts to normal (reversible).",
          "If the stress persists, irreversible cellular injury occurs and leads to cell death."
        ]},
        {t:"columns", head:["Most common adaptations","Adaptation categories"], cols:[["**Hypertrophy**","**Hyperplasia**","**Atrophy**","**Metaplasia**"],["**Physiologic**","**Pathologic**: the initiating agent is persistent"]]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why are adaptations called reversible while injury may not be? 2. Why does the same stressor sometimes cause adaptation and sometimes cell death?", answer:"1. An adaptation changes size, number, phenotype or function to meet the new demand; when the stress is removed the cell can return to its baseline. 2. It depends on the level and duration: mild or temporary stress produces altered functional demand and adaptation, while persistent stress the cell cannot cope with pushes it into irreversible injury and death."}
      ]
    },
    {
      id: "m2.1-s2",
      title: "II. Hypertrophy",
      blocks: [
        {t:"prose", text:"**Hypertrophy** is an ==increase in cell size==. It is sometimes combined with hyperplasia (increased number of cells), depending on the type of tissue or cell involved."},
        {t:"prose", text:"**Pure hypertrophy** means no new cells, only enlargement of cells. It happens in ==non-dividing cells==, whose tissue appears permanent when mature. Examples: skeletal muscle, heart muscle (the only way to fix heart failure is transplant; heart ischemia leaves a scar), and brain (brain injury is replaced by fibrosis or scarring, not repair). The mechanism is increased production of cellular protein."},
        {t:"head", text:"Physiologic hypertrophy"},
        {t:"case", label:"Case 1 (Physiologic hypertrophy)", prompt:"A 37-year-old G8P8 (8008) underwent hysterectomy for uterine atony."},
        {t:"figrow", figs:[
          {slot:"m2.1-f2", label:"Figure No. 2", caption:"Postpartum uterus versus non-pregnant uterus (gross).", describes:"A large postpartum uterus beside a much smaller normal non-pregnant uterus, showing the massive physiologic growth of the organ in pregnancy."},
          {slot:"m2.1-f3", label:"Figure No. 3", caption:"Comparison of cell size between normal (left) and hypertrophic (right) smooth muscle, microscope.", describes:"Left: small, slender normal smooth muscle cells. Right: much larger hypertrophic smooth muscle cells from the pregnant uterus."}
        ]},
        {t:"list", items:[
          "This is **not pure hypertrophy**: hyperplasia also occurs during early pregnancy to accommodate the fetus.",
          "The massive physiologic growth of the uterus in pregnancy is due to **hormone-induced (estrogen)** enlargement of the organ, resulting from hypertrophy of smooth muscle.",
          "Another example is **muscle building**: constant exercise needs protein. Mechanical stress activates signaling pathways to produce more protein, and exercise also increases growth hormones, stimulating hypertrophy."
        ]},
        {t:"head", text:"Pathologic hypertrophy"},
        {t:"case", label:"Case 2 (Pathologic hypertrophy)", prompt:"A 55-year-old male executive with a history of hypertension suddenly collapsed and complained of chest discomfort. He died despite cardiac resuscitation."},
        {t:"figtext", side:"right", fig:{slot:"m2.1-f4", label:"Figure No. 4", caption:"Myocardial hypertrophy.", describes:"Top: a hypertrophied heart cross-section with a thick left ventricular wall beside a normal heart. Bottom: normal myocardium (a) versus hypertrophic myocardium (b) with larger fibers."},
          head:"Hypertension makes the heart work harder",
          paras:[
            "**Hypertension** is an increase in blood pressure.",
            "It increases the heart's workload: the heart needs more energy to pump more blood.",
            "The increased pressure and workload cause **hypertrophy** of the myocardium."
          ]},
        {t:"head", text:"Mechanisms of hypertrophy"},
        {t:"figure", slot:"m2.1-f5", label:"Figure No. 5", caption:"Mechanisms of hypertrophy.", describes:"Mechanical sensors and agonists (growth factors, vasoactive agents) feed signal transduction pathways, which activate transcription factors (GATA4, NFAT, MEF2). These induce fetal and contractile protein genes, increase protein synthesis and produce hypertrophy, with increased mechanical performance and decreased workload."},
        {t:"flow", label:"Diagram 2", title:"How a heart under load becomes hypertrophic", nodes:[
          {t:"Increased load detected", sub:"Mechanical sensors in the cell detect the increased load"},
          {t:"Signaling pathways activated", sub:"PI3K/AKT (more important in physiologic hypertrophy); GPCR-initiated pathway (more important in pathologic hypertrophy)"},
          {t:"Growth factors and vasoactive agents", sub:"TGF-β, IGF-1, FGF; α-adrenergic agonists, endothelin, angiotensin"},
          {t:"Transcription factors", sub:"GATA4, nuclear factor of activated T cells (NFAT), myocyte enhancer factor 2 (MEF2)"},
          {t:"Switch to fetal genes", sub:"Adult-type contractile protein genes switched to fetal isoforms, making the myocyte more responsive"},
          {t:"More contractile proteins", sub:"Increased cell size, so increased organ size and weight"},
          {t:"Result", sub:"Increased mechanical performance and decreased workload"}
        ]},
        {t:"list", items:[
          "Mechanical sensors activate the signaling pathways: the ~~phosphoinositide 3-kinase (PI3K)~~ and ~~AKT~~ pathway, more important in **physiologic** hypertrophy, and the ~~G-protein-coupled receptor-initiated pathway~~, more important in **pathologic** hypertrophy.",
          "Activated signaling pathways produce growth factors (**TGF-β**, **IGF-1**, **FGF**) and vasoactive agents (alpha adrenergic agonists, endothelin, angiotensin); these agonists then act on the detected increased workload.",
          "Note: some of the signaling pathways stimulate increased production of growth factors and vasoactive agents.",
          "The signaling pathways activate transcription factors (e.g., ~~GATA4~~, ~~NFAT~~ and ~~MEF2~~), which make myocardial cells more responsive to the mechanical receptors: an induction to transform from the adult form to the fetal form of the muscle.",
          "Cardiac hypertrophy is associated with a ==switch in gene expression from adult-type contractile proteins to functionally distinct fetal isoforms==, which make the myocyte more responsive to the receptors. {BK}",
          "Increased synthesis of contractile proteins is needed for cells to grow and become hypertrophic: increased cell size means increased organ size and weight."
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes “P13K” and calls the agonists “vasoactive amines”. The enzyme is **phosphoinositide 3-kinase (PI3K)**, and α-adrenergic agonists, endothelin and angiotensin are better called **vasoactive agents** (the trans's own note uses that term); endothelin and angiotensin are peptides, not amines."},
        {t:"head", text:"Atrial natriuretic factor", lvl:2},
        {t:"flow", label:"Diagram 3", title:"ANF in cardiac hypertrophy", nodes:[
          {t:"Mechanical stretch", sub:"Increased load stretches atria and ventricles"},
          {t:"Fetal genes induced", sub:"Signaling then transcription factors induce fetal genes"},
          {t:"ANF released", sub:"Atrial natriuretic factor from atria and ventricles"},
          {t:"Kidney excretes sodium and water", sub:"Load and blood pressure decrease"}
        ]},
        {t:"prose", text:"**Atrial Natriuretic Factor (ANF)** has a hemodynamic role: it stimulates the kidney to excrete sodium and water, decreasing load and then blood pressure. ==If hypertension persists==, pathologic hypertrophy of cardiac muscle occurs to adapt to the constant high workload, which may lead to **heart failure**."},
        {t:"note", label:"Links to", text:"PHARM20 antihypertensives and MED20 heart failure: reducing load is what stops pathologic hypertrophy from progressing."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does cardiac muscle respond to load with hypertrophy rather than hyperplasia? 2. Why does switching to fetal gene isoforms help an overloaded myocyte? 3. Why can persistent hypertension end in heart failure despite hypertrophy?", answer:"1. Cardiac muscle is non-dividing, so it can only enlarge existing cells (pure hypertrophy) by making more protein. 2. The fetal isoforms make the myocyte more responsive to the receptors, and the same program releases ANF, which offloads sodium and water. 3. Pathologic hypertrophy is an adaptation to a constant high workload; when the stress persists beyond what the enlarged cells can cope with, they fail."}
      ]
    },
    {
      id: "m2.1-s3",
      title: "III. Hyperplasia",
      blocks: [
        {t:"prose", text:"**Hyperplasia** is an ==increase in the number of cells== in an organ or tissue in response to a stimulus. Although hyperplasia and hypertrophy are distinct processes, they frequently occur together and may be triggered by the same external stimuli."},
        {t:"head", text:"Physiologic hyperplasia"},
        {t:"case", label:"Case 3 (Hyperplastic breast tissue)", prompt:"Breast tissue of a 22-year-old G2P2 (2002) lactating mother."},
        {t:"figure", slot:"m2.1-f6", label:"Figure No. 6", caption:"Hyperplastic breast during lactation. Left: normal; right: pregnant.", describes:"Left: few mammary glands with stroma in between. Right: the glands have proliferated, crowd the field and are active with secretions."},
        {t:"list", items:[
          "During pregnancy the uterus and the breasts become hyperplastic in preparation for lactation. This is **hormone-induced**: there is an increased number of glands to increase milk production.",
          "In the left image, stroma lies between the mammary glands; in the right, the glands have proliferated and become active with secretions due to **prolactin** in pregnant women.",
          "This is only temporary: when pregnancy ends, prolactin levels drop and the breast tissue regresses.",
          "Physiologic hyperplasia can also occur in the **liver** and **bone marrow**."
        ]},
        {t:"prose", text:"**Compensatory hyperplasia** is observed in the liver after **hepatectomy** or resection. The initiating stimulus is the decrease in cell mass, to which the gland compensates."},
        {t:"head", text:"Pathologic hyperplasia"},
        {t:"case", label:"Case 4 (Endometrial hyperplasia)", prompt:"A 47-year-old female with abnormal uterine bleeding and thickened endometrium on ultrasound. Hysterectomy was done."},
        {t:"figrow", figs:[
          {slot:"m2.1-f7", label:"Figure No. 7", caption:"Hyperplasia, endometrium (gross).", describes:"An opened uterus with a thick, polypoid endometrium."},
          {slot:"m2.1-f8", label:"Figure No. 8", caption:"Hyperplasia, endometrium (microscopic).", describes:"Crowded glands of different shapes and sizes, arranged haphazardly, some lying back to back with little stroma between them."}
        ]},
        {t:"list", items:[
          "The endometrium forms a **polypoid** structure and appears thickened.",
          "The thickness of a normal endometrium varies: a **proliferative** endometrium measures only `0.2 to 0.5 cm` (`2-5 mm`); a **secretory** endometrium can reach `1.0 cm`.",
          "When the endometrium becomes disorganized and produces polypoid structures, this is hyperplasia."
        ]},
        {t:"table", head:["Feature","Proliferative","Secretory","Hyperplasia"], rows:[
          ["Gland orientation (key)","Perpendicular to the horizontal myometrium","Still perpendicular, irregular but oriented","Organization absent; glands arranged haphazardly"],
          ["Gland shape","Tubular, spherical","Irregular, crowded with secretions (as in the breast)","Different shapes and distances; some back to back with moderate stroma"],
          ["Thickness","`0.2 to 0.5 cm`","Up to `1.0 cm`","Thickened, polypoid"]
        ], caption:"Loss of gland orientation is what marks hyperplasia."},
        {t:"note", label:"AI suggests", text:"The trans says proliferative glands are “usually tubular, so they are parallel to the myometrium” right after saying glands are perpendicular to the myometrium. The surrounding lines (“still, they are perpendicular” in the secretory phase) suggest the intended reading is that tubular proliferative glands run **perpendicular** to the horizontal myometrium."},
        {t:"head", text:"Batch 2028 notes on endometrial hyperplasia", lvl:2},
        {t:"list", items:[
          "There is no maturation and continuous proliferation stimulated by hormones.",
          "**Estrogen** is continuously produced and is ==not opposed by progesterone==, so proliferation does not stop in the middle of the cycle.",
          "The endometrium produces some **pseudopolyps**, creating hyperplasia.",
          "On histologic section, glands are increased as well as the stroma. Normally, in the proliferative phase, glands and stroma are in a `1:1` ratio; in hyperplasia there are irregular and disorganized glands."
        ]},
        {t:"head", text:"Benign prostatic hyperplasia", lvl:2},
        {t:"figrow", figs:[
          {slot:"m2.1-f9", label:"Figure No. 9", caption:"Schematic diagram: normal versus hyperplastic prostate.", describes:"A normal prostate around the urethra beside an enlarged hyperplastic prostate that narrows the urethra."},
          {slot:"m2.1-f10", label:"Figure No. 10", caption:"Normal male prostate gland (histologic).", describes:"Glands arranged in an organized fashion within stroma."},
          {slot:"m2.1-f11", label:"Figure No. 11", caption:"Abnormal male prostate gland (histologic): benign prostatic hyperplasia.", describes:"Proliferating, branching glands lying close together, fibromuscular stroma and corpora amylacea in the lumens."}
        ]},
        {t:"list", items:[
          "On a slide, BPH is not seen as an intact histologic section: we see **fragments**, because the prostate undergoes **Transurethral Resection of the Prostate (TURP)**.",
          "Normal: glands are in an organized fashion. BPH: glands are larger, irregular and more disorganized.",
          "Stimulated by the **androgen** hormone. {OT}",
          "Increased proliferation, branching of the glands, and the glands become closer. {OT}"
        ]},
        {t:"head", text:"Virus-induced hyperplasia", lvl:2},
        {t:"figtext", side:"right", fig:{slot:"m2.1-f12", label:"Figure No. 12", caption:"Skin wart (light microscope).", describes:"A dome of thickened epidermis with finger-like downgrowths; the dark purple areas are the hyperplastic changes."},
          head:"Warts",
          paras:[
            "Proliferation of the skin induced by viruses, exemplified by the ~~human papillomavirus~~. Some strains are **high risk**: they can induce continuous cell proliferation and develop into cancer.",
            "Warts, although benign, are infectious.",
            "The dark purple part shows hyperplastic changes such as **hyperkeratosis**, **parakeratosis** and **acanthosis** in effect of the virus."
          ]},
        {t:"head", text:"Mechanism of hyperplasia (Batch 2028 notes)"},
        {t:"prose", text:"Hyperplasia is the result of **growth factor-driven proliferation of mature cells**, and in some cases of increased output of new cells from tissue stem cells. {BK}"},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does unopposed estrogen produce endometrial hyperplasia? 2. Why does the liver regrow after resection but the heart does not? 3. Why are high-risk HPV warts more worrying than ordinary hyperplasia?", answer:"1. Estrogen drives proliferation; without progesterone to stop it mid-cycle there is no maturation, so proliferation continues and glands crowd and disorganize. 2. The liver's cells can still divide, so a decrease in cell mass triggers compensatory hyperplasia; cardiac muscle is non-dividing and can only hypertrophy or scar. 3. High-risk strains induce continuous cell proliferation that can develop into cancer."},
        {t:"note", label:"Links to", text:"PATHO20 Neoplasia (later module): pathologic hyperplasia is a soil in which cancer can arise."}
      ]
    },
    {
      id: "m2.1-s4",
      title: "IV. Atrophy",
      blocks: [
        {t:"prose", text:"**Atrophy** is a ==reduction in the size of an organ or tissue due to a decrease in cell size and number==. The decrease in cell size and organelles may reduce the metabolic needs of the cells to permit their survival. It is common in old age."},
        {t:"list", items:[
          "**Physiologic examples**: some structures present during development are absent at birth, such as the vitelline duct, multiple milk lines, and the thyroid, which originates at the floor of the mouth and moves to the middle of the anterior neck. This is regression of structures during development and after death (as written; see the note below).",
          "**Mechanisms**: decreased function, decreased protein synthesis, and increased protein degradation through the ~~ubiquitin-proteasome pathway~~."
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes “regression of structures during development and after death”. Atrophy of developmental structures happens during development and **after birth** (as the examples of the vitelline duct and milk lines show); “after death” is likely a transcription slip."},
        {t:"head", text:"Causes of pathologic atrophy"},
        {t:"table", head:["Cause","What the trans says"], rows:[
          ["**Inadequate nutrition**","Utilization of skeletal muscle proteins. Protein calorie malnutrition (e.g., **kwashiorkor** and **marasmus**), with decreased protein in the body, so all structures needing protein are deprived and atrophy. **Cachexia**: common in cancer, from overproduction of **TNF**, giving appetite suppression and lipid depletion"],
          ["**Pressure**","Compression from a structure such as an ovarian tumor or myoma impedes the vascular supply of an organ and causes atrophy"],
          ["**Decreased workload** (disuse atrophy)","Initial decrease in cell size is reversible. With prolonged disuse, skeletal muscle fibers decrease in number and size (due to apoptosis). Seen in bedridden patients and in limbs immobilized for a long time after surgery. Usually reversible; in stroke patients it can become permanent"],
          ["**Loss of innervation** (denervation atrophy)","Most of our cells and organs depend on innervation for their stimulation"],
          ["**Diminished blood supply**","**Atherosclerosis**: deposition of cholesterol in blood vessels; brain atrophy late in life due to atherosclerosis. **Senile atrophy**: decreased metabolism and function of senescent cells"],
          ["**Loss of endocrine stimulation**","Organs that depend on hormones: ovaries, endometrium, testes and breast. With age there is less endocrine stimulation, as in the ovary at **menopause** (as we grow older there is lesser endocrine stimulation), with physiologic atrophy of the endometrium, vaginal epithelium and breast"]
        ], caption:"Decreased workload, denervation, diminished blood supply, nutrition, endocrine loss and pressure (Batch 2028 notes and lecture)."},
        {t:"case", label:"Case 5", prompt:"A 50-year-old with paralysis of the right leg."},
        {t:"figtext", side:"right", fig:{slot:"m2.1-f13", label:"Figure No. 13", caption:"Atrophy of the right leg.", describes:"Both legs from the front; the right leg is visibly thinner than the left."},
          head:"Why the paralysed leg shrank",
          paras:[
            "**Decreased workload or disuse atrophy**: decreased protein synthesis and decreased stimulation.",
            "**Loss of innervation or denervation atrophy**: fractures that destroyed the nerve connection to the organ cause atrophy, and the patient cannot move the leg because of the denervation."
          ]},
        {t:"figtext", fig:{slot:"m2.1-f14", label:"Figure No. 14", caption:"Atherosclerosis.", describes:"Serial cross-sections of arteries with fatty plaques narrowing the lumens, some with thrombus."},
          head:"Diminished blood supply",
          paras:[
            "The blood vessel must be intact to deliver blood to the tissues it supplies.",
            "In atherosclerosis, deposits in the lumen narrow it and less blood reaches the area. If this happens slowly, the organ undergoes atrophy, as in ischemic stroke, chronic ischemia and arterial occlusive disease, usually in smokers."
          ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f15", label:"Figure No. 15", caption:"(A) Normal brain versus (B) atrophic brain.", describes:"B has narrowed gyri and widened sulci compared with A. Atherosclerosis of brain vessels can cause brain atrophy and ischemic strokes."},
          {slot:"m2.1-f16", label:"Figure No. 16", caption:"(A) Normal testes versus (B) atrophic testes.", describes:"A: seminiferous tubules with active spermatogenesis. B: tubules without spermatogenesis, lined by Sertoli cells, thick pink basement membranes, abundant stroma and proliferating Leydig cells (arrow)."},
          {slot:"m2.1-f17", label:"Figure No. 17", caption:"(A) Ovary of a young woman versus (B) postmenopausal atrophic ovary.", describes:"A: many oocytes and developing follicles. B: scanty cortical and medullary stroma, most of it occupied by corpora albicantia."}
        ]},
        {t:"table", head:["Feature","Normal","Atrophic"], rows:[
          ["Testis (old age, decreased hormonal stimulation)","Active spermatogenesis in seminiferous tubules","No active spermatogenesis; replaced by **Sertoli cells**, abundant stroma, very distinct thick pink basement membrane; interstitial cells of **Leydig** proliferate"],
          ["Ovary (loss of endocrine stimulation)","Many oocytes and developing follicles","Scarred: **corpora albicans**, the fibrosed remains of follicles after ovulation; without estrogen and progesterone, mostly these are seen rather than oocytes"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a cell shrink rather than die when its supply or stimulation falls? 2. Why does cancer cachexia waste muscle and fat? 3. Why is disuse atrophy reversible early but not late?", answer:"1. Fewer organelles and less size reduce its metabolic needs, permitting survival; this is done by less protein synthesis and more ubiquitin-proteasome degradation. 2. Overproduction of TNF suppresses appetite and depletes lipid. 3. Early there is only a decrease in cell size; with prolonged disuse fibers are lost in number through apoptosis, and in stroke the loss can become permanent."}
      ]
    },
    {
      id: "m2.1-s5",
      title: "V. Metaplasia",
      blocks: [
        {t:"prose", text:"**Metaplasia** is a reversible change in which ==one differentiated cell type is replaced by another cell type==. The cell changes to a more adaptable cell type. It is stimulated by signals from cytokines, growth factors and ECM components."},
        {t:"head", text:"Mechanisms of metaplasia"},
        {t:"list", items:[
          "Metaplasia does **NOT** result from a change in the phenotype of an already differentiated cell type.",
          "It results from either **reprogramming** of local tissue stem cells or, alternatively, **colonization** by differentiated cell populations from adjacent sites.",
          "In stem cell reprogramming, external stimuli promote the expression of genes that drive cells toward a specific differentiation pathway. Example: **retinoic acid** regulates gene transcription directly through nuclear retinoid receptors, which can influence the differentiation of progenitors derived from tissue stem cells."
        ]},
        {t:"head", text:"Squamous metaplasia"},
        {t:"figrow", figs:[
          {slot:"m2.1-f18", label:"Figure No. 18", caption:"Metaplasia of columnar to squamous epithelium in the bronchus.", describes:"A: schematic of ciliated columnar epithelium on a basement membrane giving way to stratified squamous metaplasia. B: histology of the same change in a bronchus."},
          {slot:"m2.1-f19", label:"Figure No. 19", caption:"Metaplasia of columnar to squamous epithelium in the endocervical gland.", describes:"An endocervical gland whose columnar lining is replaced by squamous epithelium amid inflammatory cells."}
        ]},
        {t:"table", head:["Feature","Bronchus of a smoker","Endocervical gland"], rows:[
          ["Change","Columnar to squamous","Glandular (columnar) to squamous"],
          ["Stimulus (key)","Chronic exposure of respiratory epithelium to **smoke**; squamous epithelium is more adaptive to injurious smoke or nicotine","An ongoing **inflammatory process**"],
          ["Cost","Loss of the protective brush border (cilia) and goblet cells: loss of cilia, decreased mucus secretion, **chronic bronchitis**; increased risk of **squamous cell carcinoma**","Not stated in the trans"]
        ]},
        {t:"head", text:"Barrett's metaplasia"},
        {t:"figtext", fig:{slot:"m2.1-f20", label:"Figure No. 20", caption:"Barrett's esophagus.", describes:"Abnormal columnar epithelium on the left of the image beside normal squamous epithelium on the right."},
          head:"Squamous to columnar",
          paras:[
            "Squamous cells cannot handle stomach acid; the stomach withstands acid because it is lined with columnar cells (gastric epithelium).",
            "Reflux sometimes occurs due to hyperacidity or problems in the lower esophageal sphincter.",
            "==Chronic reflux of gastric contents into the distal esophagus== over many years predisposes to this metaplasia (squamous to columnar epithelium)."
          ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is squamous metaplasia in a smoker's bronchus a trade-off? 2. Why does Barrett's go in the opposite direction (squamous to columnar)?", answer:"1. Squamous epithelium withstands smoke better, but the cilia and goblet cells are lost, so mucus clearance fails (chronic bronchitis) and the risk of squamous cell carcinoma rises. 2. The injurious agent there is acid: columnar (gastric-type) epithelium tolerates acid, so chronic reflux favours a columnar lining in the distal esophagus."},
        {t:"note", label:"Links to", text:"PATHO20 Neoplasia and the GIT (later modules): Barrett's esophagus and squamous metaplasia are precursors of carcinoma."}
      ]
    },
    {
      id: "m2.1-s6",
      title: "VI. Intracellular Accumulations: Mechanisms and Lipids",
      blocks: [
        {t:"prose", text:"**Intracellular accumulations** are manifestations of metabolic derangement in cells. They can be harmless and reversible, but some are a sign of a pathologic process. They are commonly located in the cytoplasm, organelles or nucleus, are acquired through endogenous or exogenous sources, and may be made of substances synthesized by the affected cells or produced elsewhere."},
        {t:"table", title:"Four main mechanisms leading to abnormal intracellular accumulations", head:["Mechanism","Example"], rows:[
          ["**Inadequate removal** of a normal substance secondary to defects in production and transport","**Steatosis**"],
          ["**Accumulation of an endogenous substance** because of genetic or acquired defects in its folding, transport or secretion","Mutated forms of **alpha 1-antitrypsin**"],
          ["**Failure to degrade** a metabolite due to inherited enzyme deficiencies","**Lysosomal storage diseases**"],
          ["Deposition and accumulation of an abnormal **exogenous substance** when the cell has neither the enzymatic machinery to degrade it nor the ability to transport it to other sites","**Anthracosis**"]
        ], caption:"Each mechanism has one classic example worth memorizing as a pair."},
        {t:"head", text:"Inadequate removal: lipids"},
        {t:"prose", text:"**Steatosis** is the abnormal accumulation of **triglycerides**. It occurs in the liver, heart, muscle and kidney. Causes: toxins, protein malnutrition, DM, obesity, anoxia, excessive alcohol use, and non-alcoholic fatty liver disease (NAFLD)."},
        {t:"figure", slot:"m2.1-f21", label:"Figure No. 21", caption:"Fatty liver.", describes:"Liver with many hepatocytes containing clear round lipid vacuoles that push the nucleus aside."},
        {t:"case", label:"Question", kind:"question", prompt:"What is the morphologic change that you see in this slide (liver)?", answer:"Fatty change, the deposition of lipids in hepatocytes. Do NOT answer alcoholic liver disease or fatty liver disease.", rationale:"Doc: when we say morphologic change, we refer to what we see in the slide, not the diagnosis."},
        {t:"case", label:"Question", kind:"question", prompt:"What are the possible causes of this?", answer:"Alcoholism, protein malnutrition, obesity."},
        {t:"head", text:"Cholesterol and cholesterol esters"},
        {t:"flow", label:"Diagram 4", title:"From fatty streak to atherosclerotic bump", nodes:[
          {t:"Increased fats in the bloodstream", sub:"Deposited as fatty streaks along the vascular wall"},
          {t:"Inflammatory reaction", sub:"Streaks in the wall cause significant inflammation"},
          {t:"Disturbed flow", sub:"Normally cells run centrally and plasma peripherally; the uneven wall disrupts this"},
          {t:"Cells contact the wall", sub:"Platelets touching the wall are activated"},
          {t:"Atherosclerosis", sub:"Activated platelets add to the streaks, seen as bumps in the vessel wall"}
        ]},
        {t:"list", items:[
          "In atherosclerosis there is also deposition of cholesterol esters seen as **foamy macrophages**, macrophages that have ingested excess lipid.",
          "Sometimes cholesterol is not ingested by macrophages but ruptures into the extracellular space; it crystallizes and is seen as long needles, **cholesterol clefts**."
        ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f22", label:"Figure No. 22", caption:"Narrow lumen of a blood vessel with atherosclerotic plaque.", describes:"A coronary artery whose lumen is narrowed by half by plaque, with a small area of calcification at the right wall."},
          {slot:"m2.1-f23", label:"Figure No. 23", caption:"Cholesterol clefts.", describes:"Empty needle-shaped spaces left where cholesterol crystals were dissolved during processing."}
        ]},
        {t:"prose", text:"In Figure No. 22 the degree of atherosclerosis is much greater in this coronary artery: the lumen is narrowed by half, decreasing blood flow. A small area of calcification is seen in the plaque at the right vessel wall."},
        {t:"figure", slot:"m2.1-f24", label:"Figure No. 24", caption:"Xanthomas.", describes:"Clusters of foamy macrophages forming a mass."},
        {t:"list", items:[
          "**Xanthomas**: fatty acids released in tissues are ingested by macrophages, forming foamy macrophages; aggregates of these produce a mass, the xanthoma. It is the body's reaction to cholesterol and cholesterol esters released into the environment, as in **hyperlipidemia**.",
          "**Cholesterolosis**: usually yellowish and polypoid on gross; histologically, mucosal protrusion is prominent because of cholesterol deposits and foamy macrophages.",
          "**Niemann-Pick disease type C**: a lysosomal storage disease, with mutations affecting cholesterol trafficking and accumulation in multiple organs."
        ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f25", label:"Figure No. 25", caption:"Gross appearance of cholesterolosis in the gallbladder.", describes:"Opened gallbladder mucosa speckled with yellow flecks (the “strawberry” pattern)."},
          {slot:"m2.1-f26", label:"Figure No. 26", caption:"Histological appearance of cholesterolosis in the gallbladder.", describes:"Mucosal folds expanded by foamy, lipid-laden macrophages in the lamina propria."},
          {slot:"m2.1-f27", label:"Figure No. 27", caption:"Cholesterolosis.", describes:"Higher-power view of foamy macrophages filling a mucosal protrusion."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why are “fatty change” and “fatty liver disease” different answers to a slide question? 2. Why do cholesterol clefts appear as empty needles?", answer:"1. Fatty change is the morphologic change seen (lipid in hepatocytes); fatty liver disease is a diagnosis that needs the clinical cause. Doc asks for what is seen. 2. Cholesterol released from ruptured cells crystallizes as long needles in the extracellular space; on routine slides only their shapes remain as clefts."}
      ]
    },
    {
      id: "m2.1-s7",
      title: "VII. Proteins, Hyaline, Glycogen, Exogenous Substances and Pigments",
      blocks: [
        {t:"head", text:"Accumulation of an endogenous substance"},
        {t:"figtext", side:"right", fig:{slot:"m2.1-f28", label:"Figure No. 28", caption:"Error in protein synthesis.", describes:"A schematic of a cell whose abnormal protein, from a defect in folding, transport or secretion, accumulates inside it."},
          head:"A problem in protein synthesis",
          paras:["Genetic or acquired defects in **folding, transport or secretion**; usually there is a problem in protein synthesis."]},
        {t:"head", text:"Proteins", lvl:2},
        {t:"prose", text:"Protein accumulations are seen histologically as **rounded eosinophilic droplets, vacuoles or aggregates**, cytoplasmic in location."},
        {t:"figure", slot:"m2.1-f29", label:"Figure No. 29", caption:"Protein reabsorption droplets.", describes:"Proximal renal tubular cells filled with pink, rounded hyaline droplets of reabsorbed protein."},
        {t:"table", head:["Cause","Example","Detail"], rows:[
          ["Increased protein in circulation","**Reabsorption droplets** in proximal renal tubules","Seen in **proteinuria**; usually reversible if controlled"],
          ["Increased production of normal proteins","**Russell bodies** in plasma cells","Proteins accumulate within the ER of plasma cells actively synthesizing immunoglobulins, which become hugely distended with large homogeneous eosinophilic inclusions; in **multiple myeloma** the neoplastic plasma cells accumulate immunoglobulin"],
          ["Defective intracellular transport and secretion of critical proteins","**Alpha-1-antitrypsin deficiency**","Mutations give slow folding and accumulation of misfolded proteins; usually manifests as **emphysema** in the lungs"],
          ["Accumulation of cytoskeletal proteins","**Alcoholic hyaline**, **neurofibrillary tangles**","Usually the intermediate filaments (keratin in epithelial cells, neurofilaments in neurons, desmin in muscle cells, glial filaments in astrocytes). Alcoholic liver disease: eosinophilic cytoplasmic inclusions in liver cells (alcoholic hyaline). Alzheimer disease: neurofibrillary tangles in brain"],
          ["Aggregation of abnormal proteins","**Amyloidosis**",""]
        ], caption:"Russell bodies are plasma cells stuffed with immunoglobulin."},
        {t:"figrow", figs:[
          {slot:"m2.1-f30", label:"Figure No. 30", caption:"Multiple myeloma (Russell bodies).", describes:"Sheets of plasma cells, several holding large pink round inclusions of immunoglobulin."},
          {slot:"m2.1-f31", label:"Figure No. 31", caption:"Protein accumulation.", describes:"Two panels of cells with pink cytoplasmic protein globules (arrows)."}
        ]},
        {t:"note", label:"Source note", text:"The trans heads the next part “Accumulation of an abnormal exogenous substance (extracellularly)”, but hyaline change and glycogen are not exogenous; they are kept here under their own headings and the exogenous substances follow after them."},
        {t:"head", text:"Hyaline change", lvl:2},
        {t:"prose", text:"**Hyaline change** is an alteration within cells or in the extracellular space that looks ==homogeneous, glassy and pink== in routine H&E staining."},
        {t:"columns", head:["Intracellular hyaline","Extracellular hyaline"], cols:[["Reabsorption droplets","Russell bodies","Alcoholic hyaline"],["Collagenous fibers in old scars may appear hyalinized {OT}","Arteriolar walls (esp. kidney) in long-standing **hypertension** and **DM**, from extravasated plasma protein and deposition of basement membrane material {BK}"]]},
        {t:"figure", slot:"m2.1-f32", label:"Figure No. 32", caption:"Alteration of the extracellular space (hyaline change) secondary to tissue injury.", describes:"An arteriole whose wall is thickened by homogeneous glassy pink material that narrows the lumen."},
        {t:"head", text:"Glycogen", lvl:2},
        {t:"list", items:[
          "Seen with abnormal glucose or glycogen metabolism: excessive intracellular deposits of glycogen in patients with an abnormality in either glucose or glycogen metabolism. {BK}",
          "Appears as **clear vacuoles** in H&E stain.",
          "Fixed in absolute alcohol and stained with **PAS** or Best carmine. With PAS it may appear as thick rose-to-violet or pink-rose intracellular deposits. {OT}",
          "Seen in **DM** and **glycogen storage diseases** (glycogenoses)."
        ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f33", label:"Figure No. 33", caption:"Clear vacuoles seen in glycogen accumulation.", describes:"Cells with clear, empty-looking cytoplasm on H&E (arrow)."},
          {slot:"m2.1-f34", label:"Figure No. 34", caption:"Glycogen accumulation.", describes:"Cells with magenta PAS-positive cytoplasmic deposits."}
        ]},
        {t:"head", text:"Failure to degrade"},
        {t:"figtext", side:"right", fig:{slot:"m2.1-f35", label:"Figure No. 35", caption:"Lack of enzymes for degradation or metabolism.", describes:"(3) A normal cell converts a complex substrate into soluble products with an enzyme; without the enzyme, the complex substrate accumulates in lysosomes: lysosomal storage disease, accumulation of endogenous materials."},
          head:"Inherited enzyme deficiencies",
          paras:["Failure to degrade is caused by inherited enzyme deficiencies, the **lysosomal storage diseases**."]},
        {t:"head", text:"Deposition and accumulation of an abnormal exogenous substance"},
        {t:"figtext", fig:{slot:"m2.1-f36", label:"Figure No. 36", caption:"Accumulation of exogenous materials.", describes:"(4) A cell ingests indigestible materials and accumulates them in vesicles."},
          head:"No machinery, no exit",
          paras:["The cell has no enzymatic machinery to degrade the substance, no transport system to remove it, and is unable to transport it to other sites.","Accumulation of **carbon** or **silica** particles is an example of this type of alteration. {OT}"]},
        {t:"head", text:"Pigments"},
        {t:"prose", text:"**Pigments** are colored substances deposited in cells. They can be **exogenous or endogenous**, and **normal or abnormal**."},
        {t:"head", text:"Exogenous pigments", lvl:2},
        {t:"figrow", figs:[
          {slot:"m2.1-f37", label:"Figure No. 37", caption:"Exogenous pigments: carbon or coal dust.", describes:"Close-up of the surface of a lung; the black stains are carbon deposits."},
          {slot:"m2.1-f38", label:"Figure No. 38", caption:"Anthracosis or coal worker's pneumoconiosis.", describes:"Cut section of lung (left) and histology (right) with abundant black carbon pigment."},
          {slot:"m2.1-f39", label:"Figure No. 39", caption:"Tattooing.", describes:"A tattoo on the skin and its histology: indigestible black pigment in the dermis."}
        ]},
        {t:"list", items:[
          "**Carbon/coal dust (anthracosis)**: black carbon deposits on the lung surface and cut section.",
          "**Tattooing**: indigestible pigments are introduced into the dermis."
        ]},
        {t:"head", text:"Endogenous pigments", lvl:2},
        {t:"figrow", figs:[
          {slot:"m2.1-f40", label:"Figure No. 40", caption:"Lipofuscin granules in cardiac myocytes.", describes:"Fine yellow-brown granules near the nuclei of cardiac muscle fibers (A) and dense granules on electron microscopy (B)."},
          {slot:"m2.1-f41", label:"Figure No. 41", caption:"Melanin.", describes:"Brown-black pigment in the basal layer of the epidermis (arrow) and in a pigmented skin lesion."},
          {slot:"m2.1-f42", label:"Figure No. 42", caption:"Hemosiderin.", describes:"Golden-brown granular pigment in macrophages, and blue granules on Prussian blue iron stain."}
        ]},
        {t:"table", head:["Pigment","What it is","Where and when"], rows:[
          ["**Lipofuscin**","Lipochrome or ==wear-and-tear pigment==, derived from lipid peroxidation of polyunsaturated lipids of intracellular membranes","A telltale sign of free radical injury and lipid peroxidation"],
          ["**Melanin**","Brown-black pigment formed when ~~tyrosinase~~ catalyzes the oxidation of tyrosine to dihydroxyphenylalanine in melanocytes; endogenously, ==the only normal brown-black pigment== in the body","Skin and skin tumors (e.g., nevus, melanoma)"],
          ["**Hemosiderin**","Hemoglobin-derived, golden yellow to brown, granular or crystalline pigment; a major storage form of iron, formed from iron metabolism and engulfed by macrophages; local or systemic","Areas of hemorrhage, hemosiderosis (iron overload), hemolytic diseases, endometriosis"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Sample question: what substance is deposited inside the macrophage?", answer:"Hemosiderin."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does alpha-1-antitrypsin deficiency harm the lungs even though the protein is made in the liver? 2. Why is lipofuscin a sign of free radical injury? 3. Why do anthracotic lungs keep their carbon for life?", answer:"1. The mutant protein folds slowly and is retained as misfolded protein, so too little is secreted to protect the lungs, which develop emphysema. 2. It comes from lipid peroxidation of membrane polyunsaturated lipids, which is what free radicals do. 3. Cells have neither the enzymes to degrade carbon nor a way to transport it elsewhere."},
        {t:"note", label:"Links to", text:"M2.2 Cell Injury: free radicals and lipid peroxidation are covered there as a mechanism of injury."}
      ]
    },
    {
      id: "m2.1-s8",
      title: "VIII. Pathologic Calcification",
      blocks: [
        {t:"prose", text:"**Pathologic calcification** is the abnormal tissue deposition of calcium salts, together with smaller amounts of iron, magnesium and other mineral salts. It has two forms."},
        {t:"table", head:["Feature","Dystrophic calcification","Metastatic calcification"], rows:[
          ["Tissue (key)","Areas of **necrosis** (coagulative, liquefactive or caseous)","**Normal** tissues"],
          ["Serum calcium (key)","**Normal** serum calcium","Result of **hypercalcemia**"],
          ["Calcium metabolism","No derangement","Disturbed"],
          ["Extent","Occurs locally","Primarily interstitial tissues, widespread"],
          ["Significance","A telltale sign of previous cell injury, but often a cause of organ dysfunction","Usually no clinical dysfunction; lungs and kidneys may be damaged"]
        ], caption:"Necrotic tissue with normal calcium versus normal tissue with high calcium."},
        {t:"head", text:"Dystrophic calcification"},
        {t:"list", items:[
          "Seen in areas of necrosis, **atheromas**, and aging or damaged **heart valves**.",
          "Macroscopically, calcium salts appear as fine white granules or clumps, often felt as **gritty** deposits.",
          "Microscopically: **basophilic**, amorphous granular, clumped appearance; can be intracellular or extracellular."
        ]},
        {t:"table", head:["Form","Description"], rows:[
          ["**Heterotopic bone**","May form in the focus of calcification"],
          ["**Psammoma bodies**","Progressive acquisition of outer layers creating lamellated configurations; may develop in papillary cancers (e.g., thyroid)"],
          ["**Asbestos bodies**","Exotic, beaded dumbbell forms from calcium and iron salts gathering on long slender spicules of asbestos in the lung (asbestosis)"]
        ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f43", label:"Figure No. 43", caption:"Psammoma body in papillary thyroid carcinoma.", describes:"A round, laminated, purple calcified body among papillary tumor cells."},
          {slot:"m2.1-f44", label:"Figure No. 44", caption:"Asbestos body.", describes:"A golden-brown beaded dumbbell-shaped rod in lung tissue."}
        ]},
        {t:"figrow", figs:[
          {slot:"m2.1-f45", label:"Figure No. 45", caption:"Dystrophic calcification of the aortic valve.", describes:"Aortic valve cusps studded with hard, stony nodular calcium deposits."},
          {slot:"m2.1-f46", label:"Figure No. 46", caption:"Mönckeberg's medial calcific sclerosis.", describes:"An artery with calcium deposited in the tunica media."}
        ]},
        {t:"list", items:[
          "**Dystrophic calcification of the aortic valve**: may cause difficulty opening and closing the valve, ultimately leading to valvular heart disease. Grossly, very hard stony structures.",
          "**Mönckeberg's medial calcific sclerosis**: involves the **tunica media**."
        ]},
        {t:"head", text:"Metastatic calcification"},
        {t:"prose", text:"**Metastatic calcification** occurs in normal tissues and is attributed to **hypercalcemia**. It can accentuate dystrophic calcification."},
        {t:"table", title:"Principal causes of hypercalcemia", head:["Cause","Detail"], rows:[
          ["**Increased secretion of parathyroid hormone**","Bone resorption; PTH-secreting parathyroid tumors. PTH causes the release of calcium into the bloodstream"],
          ["**Ectopic PTH secretion**","e.g., paraneoplastic syndrome: a PTH-like response produced by tumors other than the parathyroid gland (“ectopic”: abnormal or unusual form)"],
          ["**Resorption of bone tissue**","Primary tumors of the bone marrow (e.g., **multiple myeloma**) or diffuse skeletal metastasis (e.g., breast cancer); accelerated bone turnover (e.g., **Paget's disease**); immobilization"],
          ["**Vitamin D related disorders**","Vitamin D intoxication (vitamin D is necessary for Ca2+ metabolism); **sarcoidosis** (lymph node enlargement); idiopathic hypercalcemia of infancy or **Williams syndrome**"],
          ["**Renal failure**","Retention of phosphate (phosphate is inversely proportional with Ca2+), with **secondary hyperparathyroidism**"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans adds that in renal failure, with phosphate retained, “Ca2+ will then be excreted to compensate”. The link the same line ends on is **secondary hyperparathyroidism**: retained phosphate lowers serum calcium, which drives PTH secretion and bone resorption; the calcium-phosphate product then favours metastatic deposition. Read “excreted” with caution."},
        {t:"checks", label:"Diagram 5", title:"Where metastatic calcification is primarily deposited", tone:"accent", items:[
          {t:"Gastric mucosa"},{t:"Kidneys"},{t:"Lungs"},{t:"Systemic arteries"},{t:"Pulmonary veins"}
        ], rule:"All of these tissues excrete acid and have an internal alkaline compartment that predisposes them to metastatic calcification."},
        {t:"list", items:[
          "Primarily deposited in **interstitial tissues** (between cells), and resembles dystrophic calcification.",
          "Usually the salts cause no clinical dysfunction; involvement of the lungs and kidneys may induce damage.",
          "**Nephrocalcinosis**: significant, massive deposits in the kidney that may in time cause renal damage."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can a calcified old TB focus coexist with a normal serum calcium? 2. Why do the gastric mucosa, kidney and lung calcify in hypercalcemia?", answer:"1. That is dystrophic calcification: it forms locally in necrotic tissue without any derangement of calcium metabolism. 2. They excrete acid and have an internal alkaline compartment, which favours precipitation of calcium salts when serum calcium is high."}
      ]
    },
    {
      id: "m2.1-s9",
      title: "IX. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Adaptations are reversible; persistent stress beyond coping → irreversible injury → necrosis or apoptosis.",
          "Hypertrophy = bigger cells (pure in non-dividing heart and skeletal muscle); hyperplasia = more cells; they often occur together (pregnant uterus).",
          "PI3K/AKT → physiologic hypertrophy; GPCR pathway → pathologic hypertrophy; fetal gene switch and ANF.",
          "Endometrial hyperplasia = unopposed estrogen, glands lose perpendicular orientation; BPH = androgen, seen as TURP fragments.",
          "Squamous metaplasia (smoker bronchus, endocervix) vs Barrett's (squamous to columnar from reflux).",
          "Four accumulation mechanisms → steatosis, alpha 1-antitrypsin, lysosomal storage disease, anthracosis.",
          "Answer the morphologic change you see (fatty change), not the diagnosis.",
          "Dystrophic = necrotic tissue, normal calcium; metastatic = normal tissue, hypercalcemia (PTH, bone resorption, vitamin D, renal failure)."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Cellular Adaptations: Overview",
    "**Adaptation** → reversible change in size, number, phenotype, metabolic activity or function",
    "Stressors → hypoxia, physical, chemical and drugs, infectious, immunologic, genetic, nutritional",
    "Mild stress → altered functional demand",
    "Temporary → reverts, persistent → irreversible injury and death",
    "Physiologic vs pathologic → pathologic has a persistent initiating agent",
    "## II. Hypertrophy",
    "**Hypertrophy** → increased cell size",
    "- Pure hypertrophy in non-dividing cells: skeletal muscle, heart, brain",
    "Pregnant uterus → estrogen-induced hypertrophy plus early hyperplasia",
    "Hypertension → increased workload → myocardial hypertrophy",
    "PI3K/AKT → physiologic hypertrophy",
    "GPCR pathway → pathologic hypertrophy",
    "Agonists → TGF-β, IGF-1, FGF, α-adrenergic agonists, endothelin, angiotensin",
    "Transcription factors → GATA4, NFAT, MEF2",
    "Fetal isoform switch → more responsive myocyte {BK}",
    "ANF → kidney excretes sodium and water, lowers load and BP",
    "## III. Hyperplasia",
    "**Hyperplasia** → increased cell number",
    "Lactating breast → prolactin, temporary, regresses",
    "Compensatory → liver after hepatectomy",
    "Endometrial hyperplasia → unopposed estrogen, polypoid, disorganized glands",
    "- Proliferative `0.2 to 0.5 cm`, secretory up to `1.0 cm`",
    "- Normal gland to stroma `1:1`",
    "BPH → androgen, TURP fragments, crowded branching glands {OT}",
    "Wart → HPV, hyperkeratosis, parakeratosis, acanthosis",
    "Mechanism → growth factor-driven proliferation of mature cells, sometimes stem cells {BK}",
    "## IV. Atrophy",
    "**Atrophy** → smaller organ from fewer and smaller cells",
    "Mechanism → less protein synthesis, more ubiquitin-proteasome degradation",
    "Causes → nutrition, pressure, disuse, denervation, blood supply, endocrine loss",
    "- Cachexia → TNF, appetite suppression, lipid depletion",
    "- Disuse → reversible early, apoptosis late, permanent in stroke",
    "Atrophic testis → no spermatogenesis, Sertoli cells, thick basement membrane, Leydig cells",
    "Atrophic ovary → corpora albicans",
    "## V. Metaplasia",
    "**Metaplasia** → one differentiated cell type replaced by another",
    "- Stem cell reprogramming or colonization, never phenotype change of a differentiated cell",
    "- Retinoic acid acts through nuclear retinoid receptors",
    "Smoker bronchus → columnar to squamous, loss of cilia and goblet cells, chronic bronchitis, squamous cell carcinoma risk",
    "Endocervix → columnar to squamous from inflammation",
    "Barrett's esophagus → squamous to columnar from chronic reflux",
    "## VI. Intracellular Accumulations: Mechanisms and Lipids",
    "Inadequate removal → steatosis",
    "Defective folding or transport → alpha 1-antitrypsin",
    "Failure to degrade → lysosomal storage diseases",
    "Exogenous substance → anthracosis",
    "Steatosis → triglycerides in liver, heart, muscle, kidney",
    "Foamy macrophages → ingested cholesterol esters",
    "Cholesterol clefts → crystallized cholesterol needles",
    "Xanthoma → mass of foamy macrophages in hyperlipidemia",
    "Cholesterolosis → yellow polypoid gallbladder mucosa",
    "Niemann-Pick type C → cholesterol trafficking defect",
    "## VII. Proteins, Hyaline, Glycogen, Exogenous Substances and Pigments",
    "Reabsorption droplets → proximal tubules in proteinuria",
    "Russell bodies → immunoglobulin in plasma cells, multiple myeloma",
    "Alpha-1-antitrypsin deficiency → misfolded protein, emphysema",
    "Alcoholic hyaline → liver, neurofibrillary tangles → Alzheimer disease",
    "Hyaline → homogeneous glassy pink on H&E",
    "- Arteriolar hyaline in hypertension and DM {BK}",
    "Glycogen → clear vacuoles on H&E, PAS positive",
    "Lipofuscin → wear-and-tear pigment, lipid peroxidation",
    "Melanin → only normal brown-black endogenous pigment",
    "Hemosiderin → iron in macrophages, hemorrhage and hemosiderosis",
    "## VIII. Pathologic Calcification",
    "Dystrophic → necrosis, normal serum calcium, local",
    "- Psammoma bodies → papillary thyroid carcinoma",
    "- Asbestos bodies → beaded dumbbells in asbestosis",
    "- Aortic valve calcification → valvular heart disease",
    "- Mönckeberg → tunica media",
    "Metastatic → normal tissue, hypercalcemia",
    "- PTH, ectopic PTH, bone resorption, vitamin D, renal failure",
    "- Gastric mucosa, kidneys, lungs, systemic arteries, pulmonary veins",
    "- Nephrocalcinosis → renal damage",
    "## Commonly confused",
    "Hypertrophy vs hyperplasia → bigger cells vs more cells",
    "PI3K/AKT vs GPCR pathway → physiologic vs pathologic hypertrophy",
    "Squamous metaplasia vs Barrett's → columnar to squamous vs squamous to columnar",
    "Fatty change vs fatty liver disease → morphologic change vs diagnosis",
    "Lipofuscin vs hemosiderin → lipid peroxidation vs hemoglobin-derived iron",
    "Dystrophic vs metastatic calcification → necrotic tissue and normal calcium vs normal tissue and hypercalcemia"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Which best defines a cellular adaptation?", lvl:1, opts:["Irreversible loss of membrane integrity","Reversible change in size, number or function","Permanent replacement of cells by scar tissue","Programmed death of all the damaged cells"], a:1,
       r:"**Adaptations** are reversible changes in size, number, phenotype, metabolic activity or function in response to the environment. (Sec. I)"},
      {q:"What separates pathologic from physiologic adaptation in the trans?", lvl:1, opts:["Pathologic adaptation is always irreversible","Physiologic adaptation needs hypoxia","The initiating agent is persistent","Pathologic adaptation affects only the heart"], a:2,
       r:"In **pathologic** adaptation the initiating agent is persistent. (Sec. I)"},
      {q:"Pure hypertrophy without hyperplasia is expected in which tissue?", lvl:1, opts:["Endometrial glands","Liver parenchyma","Breast lobules","Cardiac muscle"], a:3,
       r:"**Pure hypertrophy** occurs in non-dividing cells such as cardiac and skeletal muscle. Liver and endometrium can divide. (Sec. II)"},
      {q:"The massive growth of the pregnant uterus is driven mainly by which hormone?", lvl:1, opts:["Estrogen","Prolactin","Androgen","Progesterone alone"], a:0,
       r:"Uterine growth is **estrogen**-induced smooth muscle hypertrophy (with early hyperplasia). Prolactin drives breast hyperplasia. (Sec. II)"},
      {q:"Which signaling pathway is more important in pathologic hypertrophy?", lvl:1, opts:["PI3K/AKT pathway","GPCR-initiated pathway","JAK-STAT pathway","Wnt/β-catenin pathway"], a:1,
       r:"The **GPCR-initiated pathway** is more important in pathologic hypertrophy; PI3K/AKT in physiologic. (Sec. II)"},
      {q:"Why does switching to fetal gene isoforms help an overloaded myocyte?", lvl:2, opts:["Fetal isoforms divide faster","Fetal isoforms need no ATP","It makes the myocyte more responsive","It converts myocytes to fibroblasts"], a:2,
       r:"The switch to functionally distinct **fetal isoforms** makes the myocyte more responsive to the receptors. {BK} (Sec. II)"},
      {q:"ANF released in cardiac hypertrophy lowers load by which action?", lvl:2, opts:["Constricting the renal arterioles strongly","Increasing myocardial contractility","Releasing angiotensin II from the adrenals","Making the kidney excrete sodium and water"], a:3,
       r:"**ANF** stimulates the kidney to excrete sodium and water, decreasing load and blood pressure. (Sec. II)"},
      {q:"Which transcription factors are activated in hypertrophy per the trans?", lvl:1, opts:["GATA4, NFAT, MEF2","p53, RB, E2F","NF-κB, AP-1, STAT3","SOX9, PAX6, HOX"], a:0,
       r:"The signaling pathways activate **GATA4**, **NFAT** and **MEF2**. (Sec. II)"},
      {q:"Hyperplasia is defined as:", lvl:1, opts:["Increase in cell size","Change of one cell type into another","Increase in cell number","Decrease in organ size"], a:2,
       r:"**Hyperplasia** is an increase in the number of cells. (Sec. III)"},
      {q:"Which hormone causes breast glands to proliferate and secrete in pregnancy?", lvl:1, opts:["Androgen","Prolactin","Cortisol","Estrogen withdrawal"], a:1,
       r:"Glands proliferate with secretions due to **prolactin**; the change regresses when it drops. (Sec. III)"},
      {q:"Liver regrowth after hepatectomy is an example of:", lvl:1, opts:["Compensatory hyperplasia","Columnar metaplasia","Pure hypertrophy","Dystrophic calcification of liver"], a:0,
       r:"**Compensatory hyperplasia**: the decrease in cell mass is the stimulus. (Sec. III)"},
      {q:"Why does unopposed estrogen cause endometrial hyperplasia?", lvl:2, opts:["Estrogen converts glands to squamous cells","Estrogen causes glandular atrophy","Estrogen blocks prolactin release","Proliferation continues without progesterone"], a:3,
       r:"Estrogen is continuously produced and **not opposed by progesterone**, so proliferation does not stop mid-cycle. (Sec. III)"},
      {q:"Which histologic feature marks endometrial hyperplasia?", lvl:2, opts:["Glands perpendicular to the myometrium","Loss of gland orientation","Glands in a strict `1:1` ratio","Squamous epithelium on the surface"], a:1,
       r:"In hyperplasia this organization is absent and glands are arranged haphazardly. (Sec. III)"},
      {q:"Why is BPH usually seen as fragments on a slide?", lvl:2, opts:["The tissue is removed by TURP","Hyperplasia breaks the glands","Androgen dissolves the stroma","The prostate autolyzes quickly"], a:0,
       r:"The prostate undergoes **Transurethral Resection of the Prostate (TURP)**, so it arrives in fragments. (Sec. III)"},
      {q:"Which changes in a wart reflect viral hyperplasia?", lvl:1, opts:["Fatty change and cholesterol clefts","Psammoma bodies","Hyperkeratosis, parakeratosis, acanthosis","Corpora albicans and stromal fibrosis"], a:2,
       r:"The dark purple part shows **hyperkeratosis**, **parakeratosis** and **acanthosis** from HPV. (Sec. III)"},
      {q:"Atrophy reduces protein mainly through which degradation route?", lvl:1, opts:["Caspase cascade","Ubiquitin-proteasome pathway","Peroxisomal beta-oxidation","Exocytosis of cell contents"], a:1,
       r:"Atrophy involves decreased protein synthesis and increased degradation via the **ubiquitin-proteasome pathway**. (Sec. IV)"},
      {q:"Cachexia in cancer causes atrophy through overproduction of:", lvl:1, opts:["PTH","Estrogen","Prolactin","TNF"], a:3,
       r:"**Cachexia** is from overproduction of TNF, with appetite suppression and lipid depletion. (Sec. IV)"},
      {q:"Why can prolonged disuse atrophy become irreversible?", lvl:2, opts:["Fibers are lost by apoptosis","Fibers turn into fat cells","Calcium deposits in the fibers","Fibers undergo metaplasia"], a:0,
       r:"With prolonged disuse, skeletal muscle fibers decrease in number and size **due to apoptosis**; in stroke it can become permanent. (Sec. IV)"},
      {q:"An atrophic postmenopausal ovary mostly shows:", lvl:1, opts:["Many developing follicles","Russell bodies in stroma","Psammoma bodies in cortex","Corpora albicans"], a:3,
       r:"Without estrogen and progesterone the ovary shows scarred **corpora albicans** rather than oocytes. (Sec. IV)"},
      {q:"Metaplasia arises from:", lvl:2, opts:["Direct change of a mature cell's phenotype","Fusion of two differentiated cells","Stem cell reprogramming or colonization","Viral transformation of every cell"], a:2,
       r:"Metaplasia does **not** come from changing an already differentiated cell; it comes from reprogramming of local tissue stem cells or colonization from adjacent sites. (Sec. V)"},
      {q:"What is lost when bronchial epithelium undergoes squamous metaplasia?", lvl:1, opts:["Cilia and goblet cells","Basement membrane","Smooth muscle layer","Submucosal cartilage plates"], a:0,
       r:"You lose the protective brush border (**cilia**) and **goblet cells**, so mucus secretion falls. (Sec. V)"},
      {q:"Barrett's esophagus is metaplasia from:", lvl:1, opts:["Columnar to squamous","Squamous to columnar","Transitional to squamous","Squamous to transitional"], a:1,
       r:"Chronic reflux changes distal esophageal **squamous to columnar** epithelium. (Sec. V)"},
      {q:"Which pairs each accumulation mechanism with its classic example?", lvl:1, opts:["Failure to degrade: steatosis","Inadequate removal: anthracosis","Exogenous substance: alpha 1-antitrypsin","Failure to degrade: lysosomal storage"], a:3,
       r:"Inadequate removal → steatosis; defective folding → alpha 1-antitrypsin; failure to degrade → **lysosomal storage diseases**; exogenous → anthracosis. (Sec. VI)"},
      {q:"Steatosis is the abnormal accumulation of:", lvl:1, opts:["Triglycerides","Cholesterol esters only","Glycogen","Hemosiderin"], a:0,
       r:"**Steatosis** is abnormal accumulation of triglycerides. (Sec. VI)"},
      {q:"Cholesterol clefts represent:", lvl:2, opts:["Macrophages full of lipid","Calcified necrotic debris","Crystallized extracellular cholesterol","Glycogen dissolved during processing"], a:2,
       r:"Cholesterol released from ruptured cells **crystallizes as long needles**, seen as clefts. Foamy macrophages are lipid-laden cells. (Sec. VI)"},
      {q:"Russell bodies are accumulations of:", lvl:1, opts:["Keratin in hepatocytes","Immunoglobulin in plasma cells","Iron in macrophages","Lipid droplets in neurons"], a:1,
       r:"**Russell bodies** are distended plasma cells full of immunoglobulin (e.g., multiple myeloma). (Sec. VII)"},
      {q:"Alpha-1-antitrypsin deficiency usually manifests in the lungs as:", lvl:1, opts:["Anthracosis","Asbestosis","Bronchopneumonia","Emphysema"], a:3,
       r:"Misfolded alpha-1-antitrypsin accumulates and usually manifests as **emphysema**. (Sec. VII)"},
      {q:"Glycogen in tissue on routine H&E looks like:", lvl:1, opts:["Clear vacuoles","Brown granules","Basophilic clumps","Glassy pink hyaline"], a:0,
       r:"**Glycogen** appears as clear vacuoles on H&E and is shown with PAS. (Sec. VII)"},
      {q:"Which pigment is the only normal endogenous brown-black pigment?", lvl:1, opts:["Hemosiderin","Lipofuscin","Melanin","Carbon"], a:2,
       r:"**Melanin** is the only normal brown-black endogenous pigment. Carbon is exogenous. (Sec. VII)"},
      {q:"Lipofuscin signals which underlying process?", lvl:2, opts:["Iron overload in macrophages","Hypercalcemia from PTH excess","Immunoglobulin excess in plasma cells","Free radical lipid peroxidation"], a:3,
       r:"**Lipofuscin** derives from lipid peroxidation of membrane lipids, a telltale sign of free radical injury. (Sec. VII)"},
      {q:"Dystrophic calcification occurs with:", lvl:1, opts:["Hypercalcemia in normal tissue","Necrosis and normal serum calcium","Vitamin D intoxication","Ectopic PTH"], a:1,
       r:"**Dystrophic** calcification forms in necrotic tissue with normal serum calcium. (Sec. VIII)"},
      {q:"Psammoma bodies are typical of:", lvl:1, opts:["Papillary thyroid carcinoma","Asbestosis of the lung","Alzheimer disease of the brain","Barrett's esophagus"], a:0,
       r:"Lamellated **psammoma bodies** develop in papillary cancers such as thyroid. (Sec. VIII)"},
      {q:"Why are the gastric mucosa, kidneys and lungs prone to metastatic calcification?", lvl:2, opts:["They have high blood flow only","Acid excretion leaves an alkaline compartment","They store vitamin D in their cells","They lack PTH receptors on their cells"], a:1,
       r:"These tissues **excrete acid** and have an internal alkaline compartment that predisposes them. (Sec. VIII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 30-year-old body builder's biceps enlarge over a year. Muscle fiber number is unchanged. Which adaptation and pathway best fit?", lvl:3, opts:["Hyperplasia via GPCR","Metaplasia via retinoic acid","Atrophy via ubiquitin","Hypertrophy via PI3K/AKT"], a:3,
       r:"Skeletal muscle cannot divide, so it enlarges (**hypertrophy**); exercise-induced growth is physiologic, where **PI3K/AKT** matters more. (Sec. II)"},
      {q:"A 55-year-old hypertensive man dies suddenly. The left ventricle is markedly thickened with large fibers. What process occurred?", lvl:3, opts:["Physiologic hyperplasia","Pathologic hypertrophy","Dystrophic calcification","Metastatic calcification"], a:1,
       r:"Hypertension raised workload, causing **pathologic hypertrophy** that can progress to failure. (Sec. II)"},
      {q:"A G8P8 woman has a hysterectomy for uterine atony after delivery. Sections show enlarged smooth muscle cells and more cells than normal. Best description?", lvl:3, opts:["Pure hypertrophy of smooth muscle","Pure hyperplasia of smooth muscle","Hypertrophy with hyperplasia","Squamous metaplasia of the lining"], a:2,
       r:"The trans stresses this is **not pure hypertrophy**: hyperplasia also occurs in early pregnancy. (Sec. II)"},
      {q:"A 47-year-old woman with abnormal uterine bleeding has a thick, polypoid endometrium with haphazard glands. She has no progesterone exposure. Mechanism?", lvl:3, opts:["Unopposed estrogen stimulation","Prolactin excess from pituitary","Androgen stimulation of glands","HPV infection of the cervix"], a:0,
       r:"Continuous estrogen **not opposed by progesterone** drives endometrial hyperplasia. (Sec. III)"},
      {q:"A 68-year-old man has urinary hesitancy. TURP chips show crowded, branching glands. What drives this lesion?", lvl:3, opts:["Estrogen","Androgen","Prolactin","HPV"], a:1,
       r:"**BPH** is stimulated by androgen, with increased proliferation and branching of glands. {OT} (Sec. III)"},
      {q:"A 50-year-old with a fractured, paralysed right leg has a thin right calf. Which two mechanisms of atrophy are named in the trans?", lvl:3, opts:["Pressure and cachexia","Endocrine loss and nutrition","Diminished blood supply and pressure","Disuse and denervation"], a:3,
       r:"Case 5: **disuse atrophy** (less protein synthesis) and **denervation atrophy** (nerve connection destroyed). (Sec. IV)"},
      {q:"An elderly smoker with arterial occlusive disease develops slow shrinkage of the affected organ. Which cause of atrophy?", lvl:3, opts:["Diminished blood supply","Loss of endocrine stimulation","Pressure","Disuse"], a:0,
       r:"Slowly narrowing lumens from **atherosclerosis** reduce blood flow, and the organ atrophies. (Sec. IV)"},
      {q:"A 65-year-old man's testis shows tubules with no spermatogenesis, thick pink basement membranes and prominent Leydig cells. Explanation?", lvl:3, opts:["Metastatic calcification of tubules","Hyperplasia from excess androgens","Atrophy from less hormone drive","Metaplasia from chronic inflammation"], a:2,
       r:"In old age, **decreased hormonal stimulation** causes testicular atrophy with these features. (Sec. IV)"},
      {q:"A heavy smoker's bronchial biopsy shows stratified squamous epithelium where cilia should be. He has chronic cough with sputum. What two consequences follow?", lvl:4, opts:["Better clearance and lower cancer risk","Hypercalcemia and nephrocalcinosis","Emphysema and Russell body formation","Chronic bronchitis and squamous carcinoma risk"], a:3,
       r:"**Squamous metaplasia** loses cilia and goblet cells (chronic bronchitis) and raises squamous cell carcinoma risk. (Sec. V)"},
      {q:"A man with years of heartburn has salmon-colored distal esophageal mucosa. Biopsy shows columnar epithelium. Diagnosis and cause?", lvl:3, opts:["Barrett's, chronic reflux","Squamous metaplasia, smoking","Atrophy, malnutrition","Hyperplasia, estrogen"], a:0,
       r:"**Barrett's esophagus**: chronic reflux of gastric contents drives squamous to columnar metaplasia. (Sec. V)"},
      {q:"A liver slide shows hepatocytes with clear lipid vacuoles. The examiner asks for the morphologic change. Best answer?", lvl:3, opts:["Alcoholic liver disease","Fatty change","NAFLD","Cirrhosis"], a:1,
       r:"Doc: answer what you see. The **morphologic change** is fatty change (lipid in hepatocytes), not a diagnosis. (Sec. VI)"},
      {q:"A patient with hyperlipidemia has yellow skin nodules made of foamy macrophages. What are they?", lvl:3, opts:["Psammoma bodies","Russell bodies","Xanthomas","Corpora albicans and stromal fibrosis"], a:2,
       r:"Aggregated foamy macrophages form a mass, the **xanthoma**, in hyperlipidemia. (Sec. VI)"},
      {q:"A 40-year-old with emphysema and liver disease has PAS-positive globules in hepatocytes. Which accumulation mechanism?", lvl:4, opts:["Defective folding and secretion","Failure to degrade a metabolite","Exogenous substance deposition","Inadequate removal of normal lipid"], a:0,
       r:"Mutated **alpha 1-antitrypsin** folds slowly and is retained: accumulation of an endogenous substance from defective folding, transport or secretion. (Sec. VI)"},
      {q:"A bone marrow aspirate in an older man with bone pain shows plasma cells with large pink cytoplasmic inclusions. What are these, and what disease?", lvl:4, opts:["Lipofuscin, aging","Russell bodies, multiple myeloma","Hemosiderin, hemolysis","Alcoholic hyaline, cirrhosis"], a:1,
       r:"**Russell bodies** are immunoglobulin-filled plasma cells; in **multiple myeloma** neoplastic plasma cells accumulate them. (Sec. VII)"},
      {q:"A coal miner's lung is grey-black on cut section. Why does the pigment persist?", lvl:3, opts:["Macrophages convert it to hemosiderin","It is endogenous melanin","Cells lack enzymes or transport for carbon","Carbon is excreted by the kidney"], a:2,
       r:"**Anthracosis**: cells have no enzymatic machinery to degrade carbon and no way to transport it elsewhere. (Sec. VII)"},
      {q:"An old cardiac autopsy shows golden-brown granules near myocyte nuclei. Iron stain is negative. Which pigment?", lvl:3, opts:["Hemosiderin","Melanin","Carbon","Lipofuscin"], a:3,
       r:"Perinuclear golden-brown, iron-negative granules in old myocytes are **lipofuscin** (wear-and-tear). Hemosiderin would stain for iron. (Sec. VII)"},
      {q:"A woman with chronic endometriosis has brown pigment in macrophages that stains blue for iron. Which pigment?", lvl:3, opts:["Lipofuscin","Hemosiderin","Melanin","Bilirubin"], a:1,
       r:"**Hemosiderin** is hemoglobin-derived iron in macrophages, seen in hemorrhage and endometriosis. (Sec. VII)"},
      {q:"An elderly man's stiff aortic valve contains stony white deposits. Serum calcium is normal. Type and consequence?", lvl:3, opts:["Metastatic, nephrocalcinosis","Dystrophic, valvular heart disease","Metastatic, ectopic PTH","Dystrophic, hypercalcemia and nephrocalcinosis"], a:1,
       r:"Normal calcium, damaged tissue: **dystrophic** calcification; on the valve it impairs opening and closing, causing valvular heart disease. (Sec. VIII)"},
      {q:"A patient with a PTH-secreting parathyroid adenoma has calcium in the gastric mucosa and kidneys. Which process, and which renal risk?", lvl:4, opts:["Dystrophic calcification, psammoma","Hyaline change, nephrosclerosis","Metastatic calcification, nephrocalcinosis","Steatosis of tubules, renal failure"], a:2,
       r:"PTH excess causes hypercalcemia and **metastatic calcification** of acid-secreting tissues; massive renal deposits (**nephrocalcinosis**) may cause renal damage. (Sec. VIII)"},
      {q:"A patient with chronic renal failure develops calcium deposits in normal lungs. What links the kidney to the hypercalcemia?", lvl:4, opts:["Vitamin D intoxication from supplements","Paget's disease of bone","Phosphate retention, secondary hyperparathyroidism","Ectopic PTH from a lung tumor"], a:2,
       r:"**Renal failure** retains phosphate, with secondary hyperparathyroidism driving metastatic calcification. (Sec. VIII)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A pathologist shows a liver slide with lipid vacuoles in hepatocytes and asks: “What is the morphologic change?” The patient drinks heavily. What should you answer?", lvl:3, opts:["Alcoholic liver disease","Fatty change","Hepatitis","Steatohepatitis due to alcohol"], a:1,
       r:"Pattern: morphologic change versus diagnosis. Doc: morphologic change means what is seen on the slide (**fatty change**); alcohol is the cause, not the change. (Sec. VI)"},
      {q:"A woman's uterus enlarges hugely in pregnancy; postpartum it shrinks. No persistent stimulus remains. Which statement fits most directly?", lvl:3, opts:["Physiologic adaptation, reversible","Pathologic hypertrophy, irreversible","Metaplasia, reversible","Hyperplasia only, irreversible"], a:0,
       r:"Pattern: cause-directed. Hormone-driven, temporary and reversed after the stimulus ends: **physiologic** adaptation. Pathologic needs a persistent agent. (Sec. I)"},
      {q:"Two patients have left ventricular hypertrophy: an athlete and an untreated hypertensive. Which pathway discriminates them?", lvl:3, opts:["ANF release in both","PI3K/AKT vs GPCR pathway","GATA4 vs p53","Prolactin vs estrogen"], a:1,
       r:"Pattern: same class, one discriminator. PI3K/AKT is more important in **physiologic** (athlete), the GPCR pathway in **pathologic** (hypertension) hypertrophy. (Sec. II)"},
      {q:"A hypertensive patient's hypertrophied heart releases ANF. What is the expected effect on volume and pressure?", lvl:3, opts:["More sodium kept, pressure rises","Vasoconstriction, pressure rises","Sodium and water excreted, pressure falls","No renal effect on sodium or pressure"], a:2,
       r:"Pattern: interaction to consequence. **ANF** makes the kidney excrete sodium and water, lowering load and blood pressure. Links to PHARM20 diuretics. (Sec. II)"},
      {q:"A patient asks why her damaged heart muscle cannot regrow like her liver did after surgery. Best answer?", lvl:3, opts:["Heart cells are non-dividing","Heart cells lack growth factors","Heart cells all undergo metaplasia","Liver cells are totipotent"], a:0,
       r:"Pattern: counseling question. Cardiac muscle is non-dividing: it only hypertrophies or scars, while liver undergoes **compensatory hyperplasia**. Links to M1 (G0). (Sec. II)"},
      {q:"Hypertension persists for years despite hypertrophy. Which outcome is the trans's warning?", lvl:3, opts:["Return to normal size","Squamous metaplasia","Heart failure","Dystrophic calcification of myocytes"], a:2,
       r:"Pattern: symptom to serious outcome. If hypertension persists, pathologic hypertrophy adapts to the constant workload and **may lead to heart failure**. (Sec. II)"},
      {q:"A 52-year-old on estrogen-only hormone therapy has abnormal bleeding and a thick endometrium. No progestin was given. What is the most direct mechanism?", lvl:3, opts:["Unopposed estrogen proliferation","Androgen-driven hyperplasia","Squamous metaplasia of the lining","Endometrial atrophy with bleeding"], a:0,
       r:"Pattern: adverse effect to culprit. Estrogen **not opposed by progesterone** keeps the endometrium proliferating. Links to PHARM20 hormone therapy. (Sec. III)"},
      {q:"A lactating mother stops breastfeeding; months later her breast glands shrink back. Which explains the regression?", lvl:3, opts:["Prolactin falls","Androgen rises","Estrogen falls in the uterus","TNF causes cachexia"], a:0,
       r:"Pattern: cause-directed. Breast hyperplasia is driven by **prolactin**; when it drops, tissue regresses. (Sec. III)"},
      {q:"A pathology resident reports a proliferative endometrium measuring `1.0 cm`. Which is the best comment?", lvl:3, opts:["Normal proliferative thickness","Too thick for proliferative phase","Typical of atrophy","Confirms metaplasia"], a:1,
       r:"Pattern: safety and threshold. Proliferative endometrium measures only `0.2 to 0.5 cm`; `1.0 cm` is the secretory maximum, so this is too thick for proliferative. (Sec. III)"},
      {q:"An endometrial biopsy shows glands that are crowded but still perpendicular to the myometrium, with secretions. Hyperplasia or not?", lvl:4, opts:["Hyperplasia, glands crowded","Not hyperplasia: secretory pattern","Hyperplasia, secretions present","Cannot judge without staining"], a:1,
       r:"Pattern: same class, one discriminator. Secretory endometrium is crowded and irregular but **still perpendicular**; hyperplasia loses the orientation. (Sec. III)"},
      {q:"A young woman's hand wart is excised. She asks whether it can turn into cancer. What is the accurate answer?", lvl:3, opts:["Never, warts are benign","Always, warts are malignant","High-risk HPV strains can","Only if calcified"], a:2,
       r:"Pattern: counseling question. Some HPV strains are **high risk**: they induce continuous proliferation that can develop into cancer; warts are benign but infectious. (Sec. III)"},
      {q:"A child with kwashiorkor shows wasting of multiple organs. Which mechanism most directly explains the atrophy?", lvl:3, opts:["TNF overproduction from tumor","Loss of innervation to organs","Protein deprivation of tissues","Pressure from slowly enlarging tumors"], a:2,
       r:"Pattern: cause-directed. Protein calorie malnutrition deprives all protein-needing tissues, which **atrophy**. TNF is cachexia in cancer. (Sec. IV)"},
      {q:"A cancer patient eats little and loses fat and muscle despite adequate food offered. Which mediator is the culprit?", lvl:3, opts:["Prolactin","PTH","Estrogen","TNF"], a:3,
       r:"Pattern: adverse effect to culprit. **Cachexia**: TNF overproduction suppresses appetite and depletes lipid. (Sec. IV)"},
      {q:"A 30-year-old's leg in a cast for 6 weeks is thin; after rehab it recovers. A stroke patient's limb does not recover. What explains the difference?", lvl:4, opts:["Stroke atrophy can become permanent","Both limbs underwent metaplasia","Stroke causes fiber hypertrophy","Casting causes muscle hyperplasia"], a:0,
       r:"Pattern: barrier to response. Disuse atrophy is usually reversible early; in **stroke** it can become permanent (denervation and apoptotic fiber loss). (Sec. IV)"},
      {q:"A large ovarian tumor compresses an adjacent organ, which shrinks. No hormonal change. Most direct mechanism?", lvl:3, opts:["Loss of endocrine stimulation","Pressure on the vascular supply","Disuse of the organ","Denervation of the organ"], a:1,
       r:"Pattern: cause-directed. **Pressure** from a tumor or myoma impedes vascular supply and causes atrophy. (Sec. IV)"},
      {q:"A student says metaplasia means the mature columnar cell turns into a squamous cell. Which correction is accurate?", lvl:3, opts:["Correct, phenotype switches directly","Stem cells are reprogrammed instead","Squamous cells fuse with columnar cells","Viruses convert the cell"], a:1,
       r:"Pattern: counseling question. Metaplasia does **not** result from a phenotype change of a differentiated cell; it comes from stem cell reprogramming or colonization. (Sec. V)"},
      {q:"A smoker's bronchial squamous metaplasia is found. He quits. What is the best expectation?", lvl:3, opts:["Irreversible, will become carcinoma","Reversible if the stimulus is removed","Converts to Barrett's esophagus","Will calcify and harden"], a:1,
       r:"Pattern: safety. Metaplasia is a **reversible** change; persistence raises squamous cell carcinoma risk. (Sec. V)"},
      {q:"A patient with chronic reflux has columnar distal esophageal epithelium. Which drug class best targets the stimulus?", lvl:4, opts:["Acid suppression to limit reflux","Estrogen therapy for mucosa","Androgen blockade of the glands","Calcium supplements for healing"], a:0,
       r:"Pattern: integration. Barrett's arises from **chronic reflux of gastric contents**; reducing acid reflux removes the stimulus. Links to PHARM20 GI drugs. (Sec. V)"},
      {q:"A child has cholesterol building up in many organs due to a lysosomal trafficking mutation. Which disease and mechanism?", lvl:3, opts:["Niemann-Pick type C, lysosomal","Xanthoma, from hyperlipidemia","Cholesterolosis, of gallbladder","Steatosis, from alcohol use"], a:0,
       r:"Pattern: less common indication. **Niemann-Pick disease type C** is a lysosomal storage disease with defective cholesterol trafficking. (Sec. VI)"},
      {q:"A gallbladder is yellow-flecked and polypoid; mucosal folds hold foamy macrophages. Which change?", lvl:3, opts:["Steatosis","Cholesterolosis","Xanthoma of skin","Hyaline change"], a:1,
       r:"Pattern: same class, one discriminator. **Cholesterolosis**: yellowish polypoid gallbladder mucosa with cholesterol deposits and foamy macrophages. (Sec. VI)"},
      {q:"A coronary artery plaque shows foamy macrophages and needle-shaped empty spaces. What are the spaces?", lvl:3, opts:["Glycogen vacuoles","Fat emboli","Cholesterol clefts","Asbestos bodies"], a:2,
       r:"Pattern: same class, one discriminator. Cholesterol released extracellularly crystallizes as long needles: **cholesterol clefts**. (Sec. VI)"},
      {q:"A patient with heavy proteinuria has pink droplets in proximal tubular cells. After treatment, proteinuria resolves. What happens to the droplets?", lvl:3, opts:["They calcify","They become amyloid","Usually reversible","They become Russell bodies"], a:2,
       r:"Pattern: safety. **Reabsorption droplets** are usually reversible if the proteinuria is controlled. (Sec. VII)"},
      {q:"A chronic alcoholic's hepatocytes contain eosinophilic cytoplasmic inclusions. Which protein class accumulated?", lvl:3, opts:["Immunoglobulin from plasma cells","Cytoskeletal filament proteins","Amyloid from abnormal proteins","Glycogen from glucose excess"], a:1,
       r:"Pattern: cause-directed. **Alcoholic hyaline** is an accumulation of cytoskeletal (intermediate filament) proteins. Neurofibrillary tangles are the brain counterpart. (Sec. VII)"},
      {q:"A long-standing diabetic's renal arterioles are thick, glassy and pink. Which process?", lvl:3, opts:["Hyaline change from plasma protein","Dystrophic calcification of walls","Steatosis of the arteriolar wall","Russell bodies in plasma cells"], a:0,
       r:"Pattern: integration. In long-standing hypertension and **DM**, arteriolar walls become hyalinized from extravasated plasma protein and basement membrane material. {BK} Links to MED20. (Sec. VII)"},
      {q:"Cells look empty on H&E and you suspect glycogen. Which step confirms it?", lvl:3, opts:["Prussian blue stain for iron","Alcohol fixation and PAS stain","Congo red stain for amyloid","Oil red O stain for lipid"], a:1,
       r:"Pattern: test selection. Glycogen is fixed in **absolute alcohol** and stained with **PAS** (or Best carmine), giving rose-to-violet deposits. (Sec. VII)"},
      {q:"A tattooed patient asks why the ink never fades away completely. Best explanation?", lvl:3, opts:["Melanocytes copy the ink","Ink is converted to hemosiderin","Indigestible pigment stays in the dermis","Ink calcifies in the dermal tissue"], a:2,
       r:"Pattern: counseling question. Tattoo pigments are **indigestible** and introduced into the dermis; cells cannot degrade or remove them. (Sec. VII)"},
      {q:"A pigmented skin lesion is brown-black; iron stain is negative and tyrosinase is active. Which pigment?", lvl:3, opts:["Hemosiderin","Lipofuscin","Carbon","Melanin"], a:3,
       r:"Pattern: same class, one discriminator. **Melanin** forms when tyrosinase oxidizes tyrosine to dihydroxyphenylalanine. (Sec. VII)"},
      {q:"A patient has a calcified area. You are given only that the calcium is in tissue; serum calcium and tissue viability are unknown. Can you classify it?", lvl:3, opts:["Dystrophic, since it is local","Metastatic, since it is calcium","Not enough data to classify","Psammoma, since it is lamellated"], a:2,
       r:"Pattern: not enough data. Classification needs whether the tissue was **necrotic** and whether serum calcium is **normal** or high. (Sec. VIII)"},
      {q:"A shipyard worker's lung shows beaded dumbbell-shaped golden rods. What are they and what forms them?", lvl:3, opts:["Psammoma bodies, papillary tumors","Asbestos bodies, Ca and Fe on asbestos","Russell bodies, plasma cells","Cholesterol clefts, in old plaques"], a:1,
       r:"Pattern: cause-directed. **Asbestos bodies** form from calcium and iron salts gathering on asbestos spicules (asbestosis). (Sec. VIII)"},
      {q:"A breast cancer patient with diffuse skeletal metastases has calcium in her kidneys and lungs. Most direct cause?", lvl:4, opts:["Bone resorption causing hypercalcemia","Dystrophic change in necrotic tissue","Vitamin D deficiency in the patient","Phosphate loss through the kidneys"], a:0,
       r:"Pattern: integration. Diffuse skeletal metastasis resorbs bone, causing hypercalcemia and **metastatic calcification**. Links to Neoplasia. (Sec. VIII)"},
      {q:"A lung cancer patient has hypercalcemia; parathyroids are normal. Which mechanism fits?", lvl:3, opts:["PTH-secreting adenoma","Ectopic PTH-like secretion","Vitamin D intoxication","Dystrophic calcification"], a:1,
       r:"Pattern: same class, one discriminator. A tumor other than the parathyroid producing a PTH-like response: **ectopic** PTH (paraneoplastic). (Sec. VIII)"},
      {q:"A child with Williams syndrome has calcium deposits in normal tissues. Which cause group?", lvl:3, opts:["PTH excess from an adenoma","Renal failure with phosphate retention","Bone resorption from metastasis","Vitamin D related disorder"], a:3,
       r:"Pattern: less common indication. Idiopathic hypercalcemia of infancy or **Williams syndrome** is listed under vitamin D related disorders. (Sec. VIII)"},
      {q:"A hypercalcemic patient is told the calcium in his stomach lining is harmless. Which organs does the trans warn may be damaged?", lvl:3, opts:["Skin and hair","Lungs and kidneys","Heart valves only","Brain and the testes"], a:1,
       r:"Pattern: symptom to serious outcome. Metastatic salts usually cause no dysfunction, but involvement of **lungs and kidneys** may induce damage (nephrocalcinosis). (Sec. VIII)"},
      {q:"A drug used for an inherited disorder replaces a missing lysosomal enzyme. Which accumulation mechanism does it correct?", lvl:4, opts:["Inadequate removal","Exogenous deposition","Failure to degrade","Defective folding"], a:2,
       r:"Pattern: integration. Lysosomal storage diseases are **failure to degrade** a metabolite from inherited enzyme deficiency; supplying the enzyme corrects it. Links to PHARM20. (Sec. VI)"}
    ]}
  ],
  match: [
    {id:"m2.1-match1", title:"Adaptation and classic example", left:"Adaptation", right:"Example", pairs:[
      ["Physiologic hypertrophy","Pregnant uterus smooth muscle"],
      ["Pathologic hypertrophy","Left ventricle in hypertension"],
      ["Compensatory hyperplasia","Liver after hepatectomy"],
      ["Pathologic hyperplasia","Endometrium with unopposed estrogen"],
      ["Squamous metaplasia","Bronchus of a smoker"],
      ["Columnar metaplasia","Barrett's esophagus"]
    ], extra:["Psammoma body"]},
    {id:"m2.1-match2", title:"Accumulation mechanism and example", left:"Mechanism", right:"Example", pairs:[
      ["Inadequate removal","Steatosis"],
      ["Defective folding or secretion","Alpha 1-antitrypsin"],
      ["Failure to degrade","Lysosomal storage disease"],
      ["Exogenous substance","Anthracosis"]
    ], extra:["Melanin"]},
    {id:"m2.1-match3", title:"Pigment or inclusion and its nature", left:"Finding", right:"Nature", pairs:[
      ["Lipofuscin","Lipid peroxidation, wear-and-tear"],
      ["Melanin","Tyrosinase product in melanocytes"],
      ["Hemosiderin","Hemoglobin-derived iron in macrophages"],
      ["Russell bodies","Immunoglobulin in plasma cells"],
      ["Alcoholic hyaline","Cytoskeletal protein in hepatocytes"]
    ]},
    {id:"m2.1-match4", title:"Calcification finding and setting", left:"Finding", right:"Setting", pairs:[
      ["Psammoma body","Papillary thyroid carcinoma"],
      ["Asbestos body","Asbestosis of the lung"],
      ["Mönckeberg sclerosis","Tunica media of arteries"],
      ["Nephrocalcinosis","Metastatic calcification of kidney"],
      ["Calcified aortic valve","Dystrophic calcification"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m2.1", value: {
  title: "M2.1 · Cellular Adaptations, Intracellular Accumulations, and Cellular Aging",
  tables: [
    {title: "The four adaptations", head: ["Adaptation", "Definition", "Physiologic example", "Pathologic example"], rows: [
      ["**Hypertrophy**", "Increased cell size", "Pregnant uterus, body building", "Hypertensive heart"],
      ["**Hyperplasia**", "Increased cell number", "Lactating breast, liver after hepatectomy", "Endometrial hyperplasia, BPH, wart"],
      ["**Atrophy**", "Smaller organ, fewer and smaller cells", "Menopausal endometrium", "Disuse, denervation, ischemia, cachexia"],
      ["**Metaplasia**", "One cell type replaced by another", "Not stated", "Smoker bronchus, Barrett's"]
    ]},
    {title: "Hypertrophy signaling", head: ["Step", "Players"], rows: [
      ["Pathways", "PI3K/AKT (physiologic), GPCR (pathologic)"],
      ["Agonists", "TGF-β, IGF-1, FGF, α-adrenergic agonists, endothelin, angiotensin"],
      ["Transcription factors", "GATA4, NFAT, MEF2"],
      ["Output", "Fetal isoforms, ANF, more contractile protein"]
    ]},
    {title: "Accumulations", head: ["Mechanism", "Example", "Key look"], rows: [
      ["Inadequate removal", "Steatosis", "Clear lipid vacuoles"],
      ["Defective folding or transport", "Alpha 1-antitrypsin", "Globules, emphysema"],
      ["Failure to degrade", "Lysosomal storage diseases", "Distended lysosomes"],
      ["Exogenous", "Anthracosis", "Black carbon"]
    ]},
    {title: "Pigments", head: ["Pigment", "Origin", "Clue"], rows: [
      ["Lipofuscin", "Endogenous", "Wear-and-tear, lipid peroxidation"],
      ["Melanin", "Endogenous", "Only normal brown-black pigment"],
      ["Hemosiderin", "Endogenous", "Iron in macrophages"],
      ["Carbon", "Exogenous", "Anthracosis"],
      ["Tattoo ink", "Exogenous", "Indigestible, in dermis"]
    ]},
    {title: "Pathologic calcification", head: ["Feature", "Dystrophic", "Metastatic"], rows: [
      ["Tissue", "Necrotic", "Normal"],
      ["Serum calcium", "Normal", "High"],
      ["Examples", "Psammoma, asbestos body, aortic valve, Mönckeberg", "Gastric mucosa, kidneys, lungs, systemic arteries, pulmonary veins"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
