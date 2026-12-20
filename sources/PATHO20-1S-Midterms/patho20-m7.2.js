/* M7.2 part a: header, sections I-IV */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m7.1", module:
{
  id: "m7.2",
  short: "M7.2 · Molecular Basis of Cancer",
  meta: "Module 7.2 · Dr. Gonzalo Roman · August 19, 2026",
  look: "vivid",
  sections: [
    {
      id: "m7.2-s1",
      title: "I. Introduction: Cancer as a Genetic Disease",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from the Module 7.2 trans of Dr. Gonzalo Roman, August 19, 2026. Its references are the notes from the discussion by Dr. Gonzalo Roman, Notes from Batch 2028, and Kumar, V., Abbas, A. K., and Aster, J. C. (`2021`), Robbins and Cotran Pathologic Basis of Disease, 10th edition, Elsevier, Chapter 7. The trans legend is mapped to pills throughout: the brain icon becomes {MK}, the notepad icon becomes {OT}, the book icon becomes {BK} and the star becomes {HL}."},
        {t:"prose", text:"Cancer is a genetic disease caused by mutations. The two key ideas are **mutation** and **epigenetic alteration**. An **epigenetic change** is an environmental influence that alters gene expression without changing the DNA sequence itself."},
        {t:"key", label:"The blueprint analogy", items:[
          "In a normal person the genetic blueprint, the **DNA**, is intact",
          "When the blueprint is altered or damaged, abnormalities follow, exactly as a building built from a faulty plan comes out defective",
          "Disruption of DNA therefore leads to abnormal cellular function",
          "These mutations disrupt the normal regulatory pathways that control **proliferation**, **differentiation** and **cell death**"
        ]},
        {t:"table", title:"Table · The central genetic principle", head:["Point","Detail"], rows:[
          ["**DNA is central**","Cancer arises from **nonlethal genetic damage**, either **inherited (germline)** or **acquired (somatic)**, meaning the cell survives despite the mutation"],
          ["Why nonlethal","If the damage were lethal the cell would simply die, and no tumour could arise from it"],
          ["Consequence","The nonlethal damage predisposes the cell to accumulate additional mutations over time, eventually leading to cancer"]
        ]},
        {t:"note", label:"Terms defined", text:"A germline mutation is present in the egg or sperm and so in every cell of the body, and it can be passed to children. A somatic mutation arises in a single body cell after conception and is passed only to that cell's descendants. Nonlethal means the mutation does not itself kill the cell."}
      ]
    },
    {
      id: "m7.2-s2",
      title: "II. The Tumor and the Four Major Classes of Genes",
      blocks: [
        {t:"prose", text:"A tumor develops from the expansion of a single precursor cell. One cell acquires a mutation, and that genetically damaged cell becomes the origin of the whole cancer. This is what is meant by saying tumours are **monoclonal**."},
        {t:"prose", text:"**Four major classes of genes** are involved, and together they determine the fate of the mutated cell."},
        {t:"table", title:"Table · The four classes of cancer genes", head:["Class","Normal job","What goes wrong"], rows:[
          ["**Proto-oncogenes**","**Growth-promoting genes** that normally regulate cell proliferation and survival","When **mutated or abnormally activated** they become **oncogenes**, causing uncontrolled cell growth"],
          ["**Tumor suppressor genes**","**Inhibit cell proliferation** and help prevent abnormal or damaged cells from dividing","**Loss or inactivation** leads to uncontrolled proliferation and cancer"],
          ["**Programmed cell death**","A regulated process that eliminates damaged, unnecessary or aged cells **without causing significant inflammation**","Failure lets damaged cells survive; tissue homeostasis depends on balancing proliferation against cell loss"],
          ["**DNA repair**","Detects and corrects DNA damage, maintaining **genomic stability** and preventing mutations","Failure causes accumulation of mutations, then **genomic instability**, then cancer development"]
        ]},
        {t:"figure", slot:"m7.2-f1", label:"Figure No.1", caption:"Cancer cells versus normal cells", describes:"A hand-drawn panel. On the left, under NORMAL CELLS, two culture dishes: with growth factors the cells divide, without growth factors there is no division. On the right, under CANCER CELLS, one dish labelled plus or minus growth factors in which the cells divide regardless."},
        {t:"key", label:"What Figure No.1 shows {OT}", items:[
          "**Normal cells**: if growth factors are present the cells divide; if growth factors are absent the cells do not divide",
          "**Cancer cells**: they divide with or without growth factors"
        ]}
      ]
    },
    {
      id: "m7.2-s3",
      title: "III. Carcinogenesis: Driver, Passenger and Other Mutations",
      blocks: [
        {t:"prose", text:"Carcinogenesis results from the accumulation of complementary mutations in a stepwise fashion over time. Cancer does not usually result from one mutation only, which is why it takes years to develop."},
        {t:"table", title:"Table · Kinds of mutation in carcinogenesis", head:["Term","Definition"], rows:[
          ["**Driver mutation**","A mutation that **contributes to acquisition of a cancer hallmark**. The driver mutation is the first mutation"],
          ["**Initiating mutation** {BK}","The **first driver mutation** that starts a cell on the path to malignancy, and it is maintained in all cells of the subsequent cancer"],
          ["Why one is not enough {BK}","No single mutation appears to be fully transforming, so the initiated cell must acquire additional driver mutations to develop into a cancer"],
          ["**Passenger mutation** {BK}","A mutation with **no phenotypic consequence**. These are **more common** than driver mutations"],
          ["**Loss of function mutation** {BK}","A mutation in genes that maintain **genomic integrity**, a common early step. Genomic instability increases the likelihood of acquiring driver mutations and raises the frequency of passenger mutations"],
          ["The final burden {BK}","By the time a cell has gained all the driver mutations for malignancy, it often carries **hundreds or thousands of passenger mutations**"],
          ["**Mutations in other genes** {BK}","Mutations that contribute to tumorigenesis by **interfering with the host immune response** or **altering interaction with the stroma**. By convention these are not called driver mutations, since that term is restricted to genes that influence tumor cell behaviour in a **cell-intrinsic** manner"]
        ]},
        {t:"prose", text:"Once established, tumors evolve genetically during their outgrowth and progression under the pressure of Darwinian selection."},
        {t:"key", label:"Darwinian selection inside a tumour", items:[
          "Tumor cells undergo several mutations, so they come to differ in their capacity for **growth and survival**",
          "Cancer cells without enough mutations to survive will die; those that survive continue to grow, by **survival of the fittest**",
          "Selection of the fittest cells explains both the **natural history** of a cancer and the **change in tumor behaviour after therapy**"
        ]},
        {t:"ai", title:"See AI explanation: why a drug stops working", items:[
          {t:"p", text:"The trans gives the clinical consequence of Darwinian selection; the step-by-step reasoning below is AI-added explanation of the same example."},
          {t:"h", text:"The worked example from the trans"},
          {t:"p", text:"If a cancer is responsive to Drug A, the cancer cells die because of the drug. If some cancer cells survive the treatment, those survivors continue to grow and multiply. Giving Drug A again may no longer work, because the cells that were responsive have already been eliminated, leaving behind cells that resist Drug A. In that situation increasing the dose of Drug A will not be effective."},
          {t:"h", text:"Why dose escalation fails"},
          {t:"p", text:"Resistance here is not a matter of too little drug reaching the tumour. The surviving population carries a genetic change that removes the drug's target or bypasses it. Raising the dose raises toxicity to normal tissue without touching that mechanism, so the correct response is a different drug acting on a different pathway."}
        ]},
        {t:"prose", text:"Epigenetic alterations also contribute to the malignant properties of cancer cells. Epigenetics means outside of genetics, the environmental factors: diet, smoking, alcohol and the nutritional status of the patient."}
      ]
    },
    {
      id: "m7.2-s4",
      title: "IV. Case 1: Breast Cancer",
      blocks: [
        {t:"prose", text:"A **34-year-old woman with breast cancer**. The case opens the lecture and anchors everything that follows."},
        {t:"figure", slot:"m7.2-c1", label:"Case 1 · Biopsy", caption:"Gross appearance of the breast tumour in a 34-year-old woman", describes:"Two clinical photographs of the same patient on the operating table. The left shows a large ulcerated fungating mass replacing the breast, with necrotic dark tissue at its surface. The right shows the chest with the dark rounded mass projecting from the breast beside the normal opposite breast."},
        {t:"figure", slot:"m7.2-c2", label:"Case 1 · Microscopic picture", caption:"Invasive ductal carcinoma of the breast", describes:"A haematoxylin and eosin micrograph filled with sheets and irregular nests of darkly staining malignant epithelial cells. Normal breast lobules are absent; the malignant cells fill the mammary ducts and extend beyond them into the surrounding stroma, and there are pale areas of necrosis."},
        {t:"key", label:"Reading the microscopic picture", items:[
          "These are **cancer cells**, and the pale area is **necrosis**",
          "This is a breast specimen, but no normal breast tissue is seen",
          "Instead there are **malignant cells filling the mammary ducts**, already spreading beyond the ducts",
          "While the cells are still within the duct the lesion is **intraductal carcinoma**",
          "Once they **extend outside the duct** it is **invasive ductal carcinoma**, which is what this picture shows"
        ]},
        {t:"figure", slot:"m7.2-c3", label:"Case 1 · Immunohistochemistry", caption:"Estrogen receptor and progesterone receptor immunohistochemistry", describes:"Two micrograph panels labelled ER and PR. In both, many tumour cell nuclei are stained dark brown against a pale blue counterstained background, which is a positive result."},
        {t:"prose", text:"The tumor was referred to an oncologist, who requested **estrogen receptor** and **progesterone receptor** immunohistochemistry. The result shows **dark brown nuclei**, indicating a **positive result**."},
        {t:"table", title:"Table · What receptor status means", head:["Status","Meaning"], rows:[
          ["**Receptor positive**","The tumor cells are **responsive to estrogen stimulation**. If estrogen is present the tumor cells will grow, so **estrogen acts as a growth-promoting stimulus** for the cancer cells. Progesterone also contributes to tumor growth, so both are growth stimuli"],
          ["**ER-negative and PR-negative**","These cells can still grow even without estrogen and progesterone. They do not require either hormone to proliferate and will continue to grow independently"]
        ]},
        {t:"note", label:"Notes from Doc Roman", text:"This raises important questions: why does this happen, and what determines it? By the end of the discussion these questions should be answered. Another key question is why cancer occurs at all, given that half of the world's population is female. Who develops cancer, and why? Can it be prevented, and can it be treated? These are the essential questions in medicine."}
      ]
    },
/* M7.2 part b: sections V-VII (hallmarks, oncogenes, growth factors) */
    {
      id: "m7.2-s5",
      title: "V. The Hallmarks of Cancer: Eight Fundamental Changes",
      blocks: [
        {t:"prose", text:"The hallmarks are the **eight fundamental changes in cell physiology** that together make a cell malignant. They may be accelerated by genomic instability and by cancer-promoting inflammation."},
        {t:"checks", label:"Mnemonic", title:"The eight hallmarks in the trans's order", tone:"accent", style:"letters", items:[
          {t:"1 · Self-sufficiency in growth signals", sub:"Proliferates without external stimuli"},
          {t:"2 · Insensitivity to growth-inhibitory signals", sub:"Ignores the brakes"},
          {t:"3 · Altered cellular metabolism", sub:"The Warburg effect"},
          {t:"4 · Evasion of apoptosis", sub:"Resists programmed cell death"},
          {t:"5 · Limitless replicative potential", sub:"Immortality, a stem cell-like property"},
          {t:"6 · Sustained angiogenesis", sub:"Builds its own blood supply"},
          {t:"7 · Ability to invade and metastasize", sub:"The cause of most cancer deaths"},
          {t:"8 · Ability to evade the host immune response", sub:"Becomes invisible or suppresses immunity"}
        ]},
        {t:"table", title:"Table · The eight hallmarks explained", head:["Hallmark","What the trans says"], rows:[
          ["**1. Self-sufficiency in growth signals** {BK}","Tumors have the capacity to **proliferate without external stimuli**, usually due to **oncogene activation**. Sometimes they even produce their own growth signals, so tumor cells are not totally dependent on growth signals"],
          ["**2. Insensitivity to growth-inhibitory signals** {BK}","Tumors may not respond to molecules that inhibit the proliferation of normal cells, typically because of **inactivation of tumor suppressor genes** that encode components of growth-inhibitory pathways. Tumor cells no longer respond to the body's normal inhibitory signals"],
          ["**3. Altered cellular metabolism** {BK}","Tumor cells frequently undergo a metabolic switch to **aerobic glycolysis**, the **Warburg effect**, which enables the synthesis of the macromolecules and organelles needed for rapid cell growth"],
          ["**4. Evasion of apoptosis** {BK}","Tumors are **resistant to programmed cell death**. Normal cells have a limited lifespan and divide only about `60` to `70` times before they stop, a limit set by the telomeres; cancer cells somehow evade programmed cell death"],
          ["**5. Limitless replicative potential** {BK}","Tumors have **unrestricted proliferative capacity**, a stem cell-like property that permits them to avoid **cellular senescence** and **mitotic catastrophe**. Normal mature cells usually stop dividing and only stem cells keep dividing"],
          ["**6. Sustained angiogenesis** {BK}","Tumor cells, like normal cells, cannot grow without a vascular supply to bring nutrients and oxygen and remove waste, so **tumors must induce angiogenesis**. A growing tumor without blood supply will undergo necrosis"],
          ["**7. Ability to invade and metastasize** {BK}","Tumor metastases cause most cancer deaths and arise from the interplay of processes intrinsic to tumor cells and signals initiated by the tissue environment. **Metastasis is the strongest evidence of malignancy**, benign tumors do not usually metastasize, and **invasion is the second strongest evidence**"],
          ["8. Ability to evade the host immune response {BK}","Innate and adaptive immune cells can recognise and eliminate cells displaying abnormal antigens, such as a mutated oncoprotein. Cancer cells show several alterations that allow them to evade the host immune response"]
        ]},
        {t:"note", label:"Why the Warburg switch makes sense {OT}", text:"The blood supply from capillaries can only reach about `1` to `2` millimetres, so where vessels are narrowed the cells may lack oxygen and nutrients. Most normal cells would struggle because they rely mainly on oxidative phosphorylation. Tumor cells adapt by switching to glycolysis, which keeps producing energy even in low-oxygen environments."}
      ]
    },
    {
      id: "m7.2-s6",
      title: "VI. Self-Sufficiency in Growth Signals: Oncogenes",
      blocks: [
        {t:"table", title:"Table · Proto-oncogene versus oncogene", head:["Term","Definition"], rows:[
          ["**Proto-oncogene**","**Normal genes promoting cell growth and survival**"],
          ["**Oncogene**","**Mutated or overexpressed proto-oncogenes driving uncontrolled growth**"]
        ]},
        {t:"key", label:"What an oncogene does", items:[
          "Drives growth even in the absence of growth factors and other growth-promoting external cues",
          "Increases or alters the function of the oncoprotein",
          "These proteins disrupt normal cell functions, leading to transformation of healthy cells into malignant tumor cells",
          "The cell is **freed from normal checkpoints**, meaning the checkpoints in the cell cycle"
        ]},
        {t:"table", title:"Table · Oncogenes and oncoproteins", head:["Point","Detail"], rows:[
          ["What oncogenes encode","**Oncogenes encode production of oncoproteins**"],
          ["How oncoproteins differ","They may have similar functions to their normal counterpart but are usually constitutively active, meaning permanently switched on"],
          ["What proto-oncogenes may encode","**Growth factor receptors**, **signal transducers**, and transcription factors or cell cycle components"]
        ]},
        {t:"figure", slot:"m7.2-f2", label:"Figure No.2", caption:"Cell cycle: how a growth-stimulating signal reaches the nucleus", describes:"A schematic of a cell in six numbered steps. A growth factor binds its receptor at the surface, the signal is relayed by signal cascade proteins to the nucleus where it activates a transcription factor, the transcription factor binds the cyclin gene and initiates transcription, pre-messenger RNA becomes cyclin messenger RNA, the messenger RNA is translated into cyclin protein at the ribosome, the cyclin forms an active CDK complex, and the cell cycle progresses."},
        {t:"key", label:"Growth-stimulating signals: the sequence", items:[
          "Growth factors bind to their receptors, triggering signaling pathways to the nucleus",
          "These signals **activate transcription factors** that regulate gene expression",
          "The stimulation promotes entry and progression of the cell through the cell cycle"
        ]}
      ]
    },
    {
      id: "m7.2-s7",
      title: "VII. Growth Factors: Paracrine and Autocrine Signaling",
      blocks: [
        {t:"prose", text:"Most growth factors are made by one cell type and act on another cell with the appropriate growth factor receptor. This is the **paracrine effect**."},
        {t:"note", label:"Doc Roman's paracrine example", text:"Your thyroid is stimulated by thyroid-stimulating hormone (TSH). When TSH stimulates the thyroid, it causes the thyroid gland to grow. That is an example of a growth factor."},
        {t:"figure", slot:"m7.2-f3", label:"Figure No.3", caption:"Signal transduction pathway", describes:"A producer cell on the left releases small triangular signaling molecules that travel to a target cell on the right, bind its surface receptor, trigger signal transduction through the cytoplasm, reach the DNA in the nucleus, activate gene expression and produce messenger RNA, giving a biological response."},
        {t:"key", label:"Reading Figure No.3", items:[
          "A **producer cell releases signaling molecules**, for example a pituitary cell producing gonadotropins",
          "These molecules travel and bind to the receptors on the target cell",
          "**Receptor binding triggers signal transduction** inside the target cell",
          "This leads to **activation of gene expression in the nucleus**",
          "The result is **proliferation or secretion**, for example gonadal proliferation under gonadotropin stimulation"
        ]},
        {t:"prose", text:"Some cancer cells may synthesize the same growth factor to which they are responsive. This is the **autocrine effect loop**."},
        {t:"figure", slot:"m7.2-f4", label:"Figure No.4", caption:"Autocrine signaling", describes:"A single cell releases red signal molecules labelled extracellular signal, which curve back and bind receptors on the surface of the same cell, labelled target sites on same cell."},
        {t:"table", title:"Table · Autocrine signaling", head:["Point","Detail"], rows:[
          ["Definition","The cell produces a signal that acts on itself, because the cell has the receptor for that signal. It produces its own signal, receives it through its own receptor, and **stimulates itself to grow or function**"],
          ["Thyroid example {OT}","In **thyroid carcinoma**, even without **TSH**, the carcinoma can continue to grow without that growth factor. Even if you remove the pituitary, the thyroid cancer will still grow, because it is not dependent on the pituitary and produces its own growth hormones"],
          ["**Gliomas**","Express both platelet-derived growth factor (PDGF) and the PDGF receptor"],
          ["**Many sarcomas**","Overexpress **transforming growth factor-alpha (TGF-alpha)** and its receptor, the epidermal growth factor receptor (EGFR)"]
        ]}
      ]
    },
/* M7.2 part c: sections VIII-X (receptors, RAS, non-receptor TK) */
    {
      id: "m7.2-s8",
      title: "VIII. Growth Factor Receptors: Receptor Tyrosine Kinases",
      blocks: [
        {t:"table", title:"Table · Receptor tyrosine kinase", head:["Point","Detail"], rows:[
          ["Importance","**Very important for cancer**"],
          ["Structure","A **transmembrane protein** with an extracellular growth factor-binding domain and a **cytoplasmic tyrosine kinase domain**"]
        ]},
        {t:"figure", slot:"m7.2-f5", label:"Figure No.5", caption:"Tyrosine kinase signaling pathway", describes:"On the left an unactivated monomer: a single transmembrane helix with an extracellular ligand-binding region, a juxtamembrane regulatory region, and an intracellular protein tyrosine kinase domain. On the right the activated dimer mechanism: a ligand binds, two receptors dimerize, their tyrosine residues are phosphorylated, and downstream signaling through PLC and PI3K follows."},
        {t:"figure", slot:"m7.2-f6", label:"Figure No. 6", caption:"Growth factor signaling pathways in cancer", describes:"A growth factor binds its receptor at the membrane. Inactive RAS bound to GDP is activated to RAS bound to GTP, held in check by GAP and inactivated by hydrolysis. Active RAS branches to PI3K, which is opposed by PTEN and leads to AKT then mTOR, and to RAF then MAPK. Both arms converge on increased transcription of progrowth genes in the nucleus, giving cell growth."},
        {t:"key", label:"Reading Figures 5 and 6", items:[
          "The signal binds a receptor on the cell surface, which activates intracellular signaling molecules such as **RAS**, **PI3K** and other signaling proteins",
          "When a growth factor binds, **inactive RAS** becomes **active RAS**, which leads to increased transcription and cell growth",
          "Normally RAS reverts back to its inactive form, which stops the signal",
          "**In cancer**, mutations can occur at many points in this pathway, turning normal proteins into **oncogenic drivers** that alter cell biology",
          "It is not just one protein: any of these can be affected, and when abnormal they are called **oncoproteins**"
        ]},
        {t:"table", title:"Table · Example mutations along the pathway", head:["Gene","Where it is seen"], rows:[
          ["**NF1**","Familial **neurofibromatosis type 1**"],
          ["**RAF**","Present in **`100` per cent of hairy cell leukemias**"],
          ["**PI3K**","Seen in about **`30` per cent of breast carcinomas**"]
        ]},
        {t:"note", label:"Notes from Robbins {BK}", text:"Growth factor receptors, RAS, PI3K, MYC and D cyclins are oncoproteins that are activated by mutations in various cancers. GTPase-activating proteins (GAPs) act as brakes on RAS activation, and phosphatase and tensin homologue (PTEN) serves the same function for PI3K."},
        {t:"table", title:"Table · Key terms from Robbins", head:["Abbreviation","Meaning"], rows:[
          ["**GDP**","Guanosine diphosphate"],
          ["**GTP**","Guanosine triphosphate"],
          ["**MAPK**","Mitogen-activated protein kinase"],
          ["**mTOR**","Mammalian target of rapamycin"],
          ["**PI3K**","Phosphatidylinositol 3-kinase"]
        ]},
        {t:"prose", text:"Receptor tyrosine kinases are constitutively activated in tumors by multiple mechanisms: point mutations, gene rearrangements, and gene amplifications."},
        {t:"figure", slot:"m7.2-t1", label:"Table.1", caption:"Selected oncogenes, their mode of activation, and associated human tumors (Robbins Table 7.5)", describes:"A four-column book table listing category, proto-oncogene, mode of activation in tumor and associated human tumor, grouped into growth factors, growth factor receptors, proteins involved in signal transduction, nuclear regulatory proteins and cell cycle regulators."},
        {t:"table", title:"Table · Table.1 typed out, Selected oncogenes {BK}", fromFig:"m7.2-t1", head:["Proto-oncogene","Mode of activation","Associated human tumor"], rows:[
          ["## Growth factors"],
          ["**PDGFB** (PDGF-beta)","Overexpression","Astrocytoma"],
          ["**FGF3**","Amplification","Stomach cancer, bladder cancer, breast cancer, melanoma"],
          ["**TGFA** (TGF-alpha)","Overexpression","Astrocytomas"],
          ["**HGF**","Overexpression","Hepatocellular carcinomas, thyroid cancer"],
          ["## Growth factor receptors"],
          ["**ERBB1** (EGFR)","Mutation","Adenocarcinoma of lung"],
          ["**ERBB2** (HER2)","Amplification","Breast carcinoms"],
          ["**FLT3**","Point mutation or small duplications","Leukemia"],
          ["**RET**","Point mutation","Multiple endocrine neoplasia 2A and 2B, familial medullary thyroid carcinomas"],
          ["**PDGFRB**","Amplification, translocation","Gliomas, leukemias"],
          ["**KIT**","Point mutation","Gastrointestinal stromal tumors, seminomas, leukemias"],
          ["**ALK**","Translocation","Adenocarcinoma of lung, certain lymphomas"],
          ["**ALK**","Point mutation","Neuroblastoma"],
          ["## Proteins involved in signal transduction"],
          ["**KRAS**","Point mutation","Colon, lung and pancreatic tumors"],
          ["**HRAS**","Point mutation","Bladder and kidney tumors"],
          ["**NRAS**","Point mutation","Melanomas, hematologic malignancies"],
          ["**GNAQ**","Point mutation","Uveal melanoma"],
          ["**GNAS**","Point mutation","Pituitary neuroendocrine tumors, other endocrine tumors"],
          ["**ABL**","Translocation","Chronic myeloid leukemia, acute lymphoblastic leukemia"],
          ["**BRAF**","Point mutation","Melanomas, leukemias, colon carcinoma, others"],
          ["**NOTCH1**","Point mutation, translocation","Leukemias, lymphomas, breast carcinoma"],
          ["**JAK2**","Point mutation, translocation","Myeloproliferative neoplasms, acute lymphoblastic leukemia"],
          ["## Nuclear regulatory proteins"],
          ["**MYC**","Translocation","Burkitt lymphoma"],
          ["**NMYC**","Amplification","Neuroblastoma"],
          ["## Cell cycle regulators"],
          ["**CCND1** (cyclin D1)","Translocation","Mantle cell lymphoma, multiple myeloma"],
          ["**CCND1** (cyclin D1)","Amplification","Breast and esophageal cancers"],
          ["**CDK4**","Amplification or point mutation","Glioblastoma, melanoma, sarcoma"]
        ]},
        {t:"key", label:"Doc Roman's two worked examples from Table.1", items:[
          "**PDGF**, platelet-derived growth factor, can undergo **autocrine activation**, contributing to the development of **astrocytoma**",
          "**ERBB2/HER2**, human epidermal growth factor receptor 2, where **gene amplification** leads to **overexpression of the receptor**, is associated with **breast carcinoma**"
        ]},
        {t:"table", title:"Table · Therapeutic importance", head:["Point","Detail"], rows:[
          ["The proof","The importance of mutated receptor tyrosine kinases in cancer has been proven by the therapeutic effectiveness of agents that inhibit their enzymatic activities"],
          ["HER2 example","Breast cancers with **ERBB2 amplification and overexpression of HER2** respond well to antibodies or drugs that inhibit HER2 activity"],
          ["What the inhibitors do","They not only **block tumor growth** but also induce apoptosis and tumor regression"],
          ["The limitation","In advanced cancer these therapies may be ineffective due to **other acquired mutations**. Tumor cells that withstand therapy typically have acquired other mutations that **sidestep the effects of the drug**"]
        ]}
      ]
    },
    {
      id: "m7.2-s9",
      title: "IX. Downstream Components: The RAS Pathway",
      blocks: [
        {t:"prose", text:"Point mutations of the RAS gene are collectively the most common oncogenic aberration in human tumors."},
        {t:"table", title:"Table · RAS", head:["Point","Detail"], rows:[
          ["The family","**H-RAS, K-RAS and N-RAS**, which produce proteins acting as **molecular switches** for cell growth, division and death"],
          ["Normal state","The proteins function as an **on and off switch** for cell signaling pathways"],
          ["When mutated","A RAS protein gets **permanently stuck in the on position**, constantly promoting cell growth and division, a common driver of many human cancers"]
        ]},
        {t:"flow", title:"The normal RAS cycle versus the cancer cycle", nodes:[
          {t:"Growth signal", sub:"A growth factor binds its receptor"},
          {t:"RAS-GTP", sub:"RAS swaps GDP for GTP and switches on"},
          {t:"Proliferation", sub:"Transcription of progrowth genes"},
          {t:"RAS-GDP", sub:"Built-in GTPase activity, boosted by GAPs, hydrolyses GTP back to GDP"},
          {t:"OFF", sub:"The signal stops. In cancer this step never happens: ON, ON, ON"}
        ]},
        {t:"checks", label:"Mnemonic", title:"The car analogy for an oncogene", tone:"accent", style:"letters", items:[
          {t:"A · Accelerator", sub:"Think of an oncogene as the accelerator of a car"},
          {t:"S · Stuck", sub:"What happens if the accelerator gets stuck? The car keeps going"},
          {t:"P · Proto-oncogene", sub:"The normal accelerator"},
          {t:"O · Oncogene", sub:"The accelerator stuck ON"}
        ]},
        {t:"note", label:"The analogy worked through", text:"An oncogene can be understood as a car accelerator that gets stuck down: instead of the car speeding up and then stopping normally, it just keeps going. This pictures what happens to the RAS gene, the most commonly mutated oncogene in human cancer, found in roughly `20` per cent of all human tumors and even more often in cancers like pancreatic adenocarcinoma. Normally RAS acts like an on and off switch controlled by growth signals. The active state is meant to be brief, because RAS has its own built-in GTPase activity, boosted by molecular brake proteins called GAPs, that converts GTP back to GDP. That is the proto-oncogene, the normal well-regulated accelerator. In cancer, RAS acquires point mutations that jam this shut-off mechanism; the mutated protein can no longer hydrolyze GTP back to GDP, so it stays locked in the ON GTP-bound state permanently."}
      ]
    },
    {
      id: "m7.2-s10",
      title: "X. Non-Receptor Tyrosine Kinases and the CML Translocation",
      blocks: [
        {t:"table", title:"Table · Non-receptor tyrosine kinase", head:["Point","Detail"], rows:[
          ["Location","Tyrosine kinase in the cytoplasm or nucleus and not in the cell membrane"],
          ["Usual mutation","**Chromosomal translocation or rearrangement**, creating fusion genes encoding constitutively active tyrosine kinases {BK}"],
          ["Effect","They can activate the **same signaling pathway** as receptor tyrosine kinases"],
          ["The other mechanism {BK}","Activation by point mutations that abrogate the function of negative autoregulatory domains which normally hold enzyme activity in check. An example is the nonreceptor tyrosine kinase **JAK2**"]
        ]},
        {t:"table", title:"Table · Chromosomal translocation in CML", head:["Point","Detail"], rows:[
          ["The move","In **chronic myeloid leukemia (CML)** the **ABL gene**, for tyrosine kinase, is **translocated** from its normal location on chromosome 9 to chromosome 22"],
          ["The fusion","It fuses with the **BCR gene**, resulting in a chimeric **BCR::ABL protein** with constitutive tyrosine kinase activity"],
          ["What BCR adds {BK}","The most important contribution of the BCR moiety is to **promote self-association of BCR-ABL**, which appears to be sufficient to unleash the tyrosine kinase activity of ABL"],
          ["Treatment","CML treatment has been revolutionized by BCR-ABL kinase inhibitors: **imatinib (Gleevec)**, **dasatinib (Sprycel)** and **nilotinib (Tasigna)**"]
        ]},
        {t:"figure", slot:"m7.2-f7", label:"Figure No.7", caption:"Chromosomal translocation and associated oncogenes in chronic myeloid leukemia and Burkitt lymphoma", describes:"Two panels. Above, CML: chromosomes 9 and 22 break, the ABL oncogene moves to the der 22 Philadelphia chromosome beside the BCR locus, giving an ABL::BCR hybrid gene whose tyrosine kinase activates growth factor signaling pathways, with a tyrosine kinase inhibitor shown blocking it. Below, Burkitt lymphoma: chromosomes 8 and 14 break, the MYC oncogene moves beside the IG gene on der 14, giving increased MYC protein and increased expression of progrowth genes."}
      ]
    },
/* M7.2 part d: sections XI-XIII (transcription factors, MYC, cyclins/checkpoints) */
    {
      id: "m7.2-s11",
      title: "XI. Transcription Factors",
      blocks: [
        {t:"table", title:"Table · Transcription factors", head:["Point","Detail"], rows:[
          ["Definition","Proteins that **control gene activity by binding to DNA** and regulating **gene expression**, which is the conversion of DNA into RNA and then proteins"],
          ["Two directions","They can either **promote, turn on**, or **inhibit, turn off**, the expression of specific genes, by binding to DNA sequences near the gene or to other proteins involved in transcription"],
          ["Doc Roman's example","If a factor is designed to produce a **tumor suppressor protein** but it is turned off, it will not produce that protein, and the reverse holds too"],
          ["The ultimate consequence {BK}","Deregulated mitogenic signaling pathways cause inappropriate and continuous stimulation of nuclear transcription factors that drive growth-promoting genes, so growth autonomy may occur from mutations in the genes encoding those transcription factors"]
        ]},
        {t:"key", label:"Genes of this class", items:[
          "**MYC** protooncogene, **most often dysregulated in cancer**",
          "**MYB** protooncogene",
          "**JUN** protooncogene",
          "**FOS** protooncogene",
          "**REL** protooncogene"
        ]}
      ]
    },
    {
      id: "m7.2-s12",
      title: "XII. MYC: The Master Transcriptional Regulator",
      blocks: [
        {t:"key", label:"MYC in outline", items:[
          "**Expressed in virtually all eukaryotic cells**",
          "The MYC protooncogene has **remarkably broad activities**, several of which contribute not only to deregulated cell growth but also to several other hallmarks of cancer"
        ]},
        {t:"table", title:"Table · The five things MYC does", head:["Action","Detail"], rows:[
          ["Activates the expression of many genes involved in cell growth","**D cyclins** are directly involved in cell cycle progression"],
          ["**Upregulates ribosomal RNA genes and rRNA processing**","Enhancing the **assembly of ribosomes needed for protein synthesis** {BK}"],
          ["Upregulates a program leading to metabolic reprogramming and the Warburg effect","The **Warburg effect** is when a tumor switches to **aerobic glycolysis**. MYC upregulates **multiple glycolytic enzymes** and factors involved in **glutamine metabolism**, both of which generate the metabolic intermediates needed for synthesis of macromolecules such as DNA, proteins and lipids {BK}"],
          ["**Upregulates expression of telomerase**","**Telomerase** is one of several factors contributing to the **endless replicative capacity**, the immortalization, of cancer cells {BK}"],
          ["Can reprogram somatic cells into pluripotent stem cells","Mature cells can revert back into stem cells. This has led to suspicions that MYC contributes to cancer cell **stemness**, an important aspect of the immortality of cancers {BK}"]
        ]},
        {t:"key", label:"Two book statements on MYC {BK}", items:[
          "Based on its protean effects, MYC can be considered a master transcriptional regulator of cell growth",
          "The fastest-growing human tumors, such as Burkitt lymphoma, are those with the highest levels of MYC"
        ]},
        {t:"table", title:"Table · How MYC is deregulated in cancer", head:["Mechanism","Example"], rows:[
          ["**Translocation**","**Burkitt lymphoma**"],
          ["**Amplification**","Cancers of the **breast, colon, lung** and others"],
          ["## Upstream pathways that elevate MYC protein by increasing MYC transcription"],
          ["**RAS/MAPK signaling**","Many cancers"],
          ["**Notch signaling**","Several cancers"],
          ["**Wnt signaling**","**Colon carcinoma**"],
          ["**Hedgehog signaling**","**Medulloblastoma**"]
        ]}
      ]
    },
    {
      id: "m7.2-s13",
      title: "XIII. Cyclins, CDKs and the Cell Cycle Checkpoints",
      blocks: [
        {t:"key", label:"The machinery", items:[
          "The orderly progression of a cell through the cell cycle is orchestrated by **cyclin-dependent kinases (CDKs)**, which are **activated by binding to cyclins**",
          "CDK inhibitors silence these cyclins and exert a **negative control** over the cell cycle",
          "Expression of these inhibitors is **downregulated by mitogenic signaling pathways**, thus promoting progression of the cell cycle",
          "There are two main cell cycle checkpoints: the **G1/S transition** and the **G2/M transition**"
        ]},
        {t:"prose", text:"The cycle is tightly regulated by the balance of growth-promoting and growth-suppressing proteins as well as sensors of DNA damage."},
        {t:"table", title:"Table · The major cancer-associated mutations affecting the G1/S checkpoint", head:["Mutation","Effect"], rows:[
          ["Gain of function mutations in D cyclin genes and CDK4","Promote **unregulated G1/S progression** and thus function as an **oncogene**, continuous"],
          ["Loss of function mutations in tumor suppressor genes that inhibit G1/S progression","Removes what would otherwise **stop the cycle**"]
        ]},
        {t:"figure", slot:"m7.2-f8", label:"Figure No.8", caption:"Cell cycle components and inhibitors that are frequently mutated in cancer", describes:"A book table in four banded groups listing each cell cycle component beside its main function: cyclins and cyclin-dependent kinases, cell cycle inhibitors, and cell cycle checkpoint components."},
        {t:"table", title:"Table · Figure No.8 typed out {BK}", fromFig:"m7.2-f8", head:["Component","Main function"], rows:[
          ["## Cyclins and cyclin-dependent kinases"],
          ["**CDK4; D cyclins**","Form a complex that **phosphorylates RB**, allowing the cell to progress through the **G1 restriction point**"],
          ["## Cell cycle inhibitors"],
          ["**CIP/KIP family: p21, p27** (CDKN1A to D)","Block the cell cycle by binding to cyclin-CDK complexes. **p21 is induced by tumor suppressor p53**; p27 responds to growth suppressors such as TGF-beta"],
          ["**INK4/ARF family** (CDKN2A to C)","**p16/INK4a binds to cyclin D-CDK4** and promotes the inhibitory effects of RB. p14/ARF increases p53 levels by inhibiting MDM2 activity"],
          ["## Cell cycle checkpoint components"],
          ["**RB**","Tumor suppressive **pocket protein** that binds **E2F transcription factors** in its **hypophosphorylated state**, preventing the G1/S transition. It also interacts with transcription factors that regulate differentiation"],
          ["**p53**","Tumor suppressor **altered in the majority of cancers**. Induced by DNA damage. Causes cell cycle arrest by upregulating the CDK inhibitor p21 and **induces apoptosis by upregulating BAX** and other pro-apoptotic genes"]
        ]},
        {t:"figure", slot:"m7.2-f9", label:"Figure No.9", caption:"The cell cycle and the checkpoints", describes:"A coloured ring showing G1, S, G2 and M with G0 resting outside it. Three red arrows mark the checkpoints: the cell growth checkpoint at the end of G1, the DNA synthesis checkpoint during S, and the mitosis checkpoint during M, each with a short explanation of what is checked."},
        {t:"table", title:"Table · The checkpoints explained", head:["Point","Detail"], rows:[
          ["The four phases","The cell cycle progresses through **G1, S, G2 and M**, with non-dividing cells residing in a resting state, **G0**, which they can leave to re-enter G1"],
          ["What drives it","**Cyclins paired with cyclin-dependent kinases**, acting sequentially like a relay race, each complex phosphorylating substrates to advance the cell"],
          ["**G1-S checkpoint**","Monitors cell health and DNA integrity before committing to replication"],
          ["**G2-M checkpoint**","Confirms DNA has been accurately replicated before mitosis proceeds"],
          ["When damage is found","Checkpoint activation **delays progression and triggers DNA repair**; if the damage cannot be repaired the cell undergoes **apoptosis or senescence**, primarily through **p53-dependent** mechanisms"],
          ["Who enforces them","The **CDK inhibitors (CDKIs)**. Their failure allows cells with damaged DNA to divide, producing mutated daughter cells"],
          ["The one most often lost","The **G1-S checkpoint**: virtually all cancers carry genetic lesions that disable it, letting damaged cells repeatedly re-enter S phase and proliferate unchecked"]
        ]},
        {t:"figure", slot:"m7.2-f10", label:"Figure No.10", caption:"Cell cycle deregulation in cancer", describes:"A pink ring of the cell cycle with the resting G0 phase beside it. Each cyclin-CDK pair is drawn at its point in the cycle, CDK4/6 with cyclin D and CDK2 with cyclin E in G1, CDK2 with cyclin A in S, CDK1 with cyclin B in G2 and M, and the inhibitors p16, p21 and p27 are shown blocking them, with the centre labelled acceleration through checkpoints."},
        {t:"table", title:"Table · Figure No.10 explained", head:["Point","Detail"], rows:[
          ["The four pairs","Cyclin D with CDK4/6, **Cyclin E with CDK2**, **Cyclin A with CDK2**, and **Cyclin B with CDK1**. Each pair acts at a different point, pushing the cell forward through G1, S, G2 and M"],
          ["The two CDKI groups","**p21, p27 and p57** can block several CDKs at once, while p15, p16, p18 and p19 specifically block **Cyclin D-CDK4/6**"],
          ["In the diagram","**p16 blocks CDK4/6-Cyclin D**, and p21 and p27 block the other complexes"],
          ["Why checkpoints exist","To pause the cycle and check for DNA damage before letting the cell move forward. The **G1/S checkpoint** is especially important because it decides whether the cell commits to copying its DNA"],
          ["**p16 (CDKN2A)**","Can be mutated in families with **melanoma**, and is frequently deleted or silenced in gliomas, carcinomas, sarcomas and leukemias"],
          ["The two routes to failure","Either Cyclin D or CDK4 becomes overactive, seen in breast, esophageal and liver cancers and in **melanomas, sarcomas and glioblastomas**, or the **CDKIs themselves stop working**"],
          ["The result either way","**Acceleration through checkpoints**: without working brakes the cells no longer pause to check for damage, which is why nearly all cancers have some defect disabling the G1/S checkpoint"]
        ]}
      ]
    },
/* M7.2 part e: sections XIV-XVI (tumor suppressors, RB, TP53) */
    {
      id: "m7.2-s14",
      title: "XIV. Tumor Suppressor Genes",
      blocks: [
        {t:"prose", text:"Whereas oncogenes drive the proliferation of cells, the products of most tumor suppressor genes apply brakes to cell proliferation, and abnormalities in these genes lead to **failure of growth inhibition**, another fundamental hallmark of carcinogenesis. {BK}"},
        {t:"key", label:"Core statements", items:[
          "They act as **negative regulators of cell proliferation**",
          "Loss of their function therefore leads to excessive growth",
          "Many tumor suppressors, such as **RB and p53**, are part of a regulatory network that recognizes **genotoxic (DNA-damaging) stress**",
          "Their protein products may function as transcription factors, cell cycle inhibitors, signal transduction molecules, cell surface receptors and regulators of the cellular response to DNA damage",
          "Tumor suppressor genes act as **brakes** on cell proliferation"
        ]},
        {t:"table", title:"Table · The named tumor suppressors", head:["Gene","What it is"], rows:[
          ["**RB gene**","The classic governor of the cell cycle, acting at the **G1/S checkpoint**"],
          ["**TP53 gene**","The **guardian of the genome**: induces cell cycle arrest, senescence or apoptosis. In one phrase, stop growing"],
          ["**APC**","A **WNT signaling regulator**, linked to **colorectal cancer**"],
          ["**PTEN**","Inhibitor of PI3K/AKT signaling"],
          ["**NF1**","Inhibitor of RAS/MAPK signaling"],
          ["**NF2**","Cytoskeletal stability and Hippo pathway signaling"]
        ]},
        {t:"note", label:"The two-hit hypothesis (Knudson)", text:"Both alleles of a tumor suppressor must be inactivated before its braking function is lost. This is why a child who inherits one defective allele needs only one further somatic hit, and so develops the tumour earlier and often bilaterally, while a sporadic case needs two independent hits in the same cell."},
        {t:"checks", label:"Mnemonic", title:"The car analogy for a tumor suppressor gene", tone:"accent", style:"letters", items:[
          {t:"B · Brakes", sub:"Brakes of a car? Tumor suppressor gene, for example RB and TP53"},
          {t:"F · Fail", sub:"What happens when the brakes of a car fail? The car keeps going"},
          {t:"G · Growing", sub:"The cancer keeps growing"}
        ]},
        {t:"figure", slot:"m7.2-f11", label:"Figure No.11", caption:"Selected tumor suppressor genes and associated familial syndromes and cancers, sorted by cancer hallmarks", describes:"A five-column book table listing gene, protein, function, familial syndromes and sporadic cancers, grouped by hallmark into inhibitors of mitogenic signaling pathways, inhibitors of cell cycle progression, inhibitors of pro-growth programs of metabolism and angiogenesis, inhibitors of invasion and metastasis, enablers of genomic stability, DNA repair factors and unknown mechanisms."},
        {t:"table", title:"Table · Figure No.11 typed out, part 1 {BK}", fromFig:"m7.2-f11", head:["Gene","Protein and function","Familial syndrome","Sporadic cancers"], rows:[
          ["## Inhibitors of mitogenic signaling pathways"],
          ["**APC**","Adenomatous polyposis coli protein; inhibitor of WNT signaling","Familial colonic polyps and carcinomas","Carcinomas of stomach, colon, pancreas; melanoma"],
          ["**NF1**","Neurofibromin-1; inhibitor of RAS/MAPK signaling","Neurofibromatosis type 1 (neurofibromas and malignant peripheral nerve sheath tumors)","Neuroblastoma, juvenile myeloid leukemia"],
          ["**NF2**","Merlin; cytoskeletal stability, Hippo pathway signaling","Neurofibromatosis type 2 (acoustic schwannoma and meningioma)","Schwannoma, meningioma"],
          ["**PTCH**","Patched; inhibitor of Hedgehog signaling","Gorlin syndrome (basal cell carcinoma, medulloblastoma, several benign tumors)","Basal cell carcinoma, medulloblastoma"],
          ["**PTEN**","Phosphatase and tensin homologue; inhibitor of PI3K/AKT signaling","Cowden syndrome (benign skin, GI and CNS growths; breast, endometrial and thyroid carcinoma)","Diverse cancers, particularly carcinomas and lymphoid tumors"],
          ["**SMAD2, SMAD4**","Component of the TGF-beta signaling pathway; repressors of MYC and CDK4, inducers of CDK inhibitor expression","Juvenile polyposis","Frequently mutated in colonic and pancreatic carcinoma"],
          ["## Inhibitors of cell cycle progression"],
          ["**RB**","Retinoblastoma protein; inhibitor of the G1/S transition","Familial retinoblastoma syndrome (retinoblastoma, osteosarcoma, other sarcomas)","Retinoblastoma; osteosarcoma; carcinomas of breast, colon, lung"],
          ["**CDKN2A**","p16/INK4a and p14/ARF; p16 a negative regulator of cyclin-dependent kinases, p14 an indirect activator of p53","Familial melanoma","Pancreatic, breast and esophageal carcinoma; melanoma; certain leukemias"]
        ]},
        {t:"table", title:"Table · Figure No.11 typed out, part 2 {BK}", fromFig:"m7.2-f11", head:["Gene","Protein and function","Familial syndrome","Sporadic cancers"], rows:[
          ["## Inhibitors of pro-growth programs of metabolism and angiogenesis"],
          ["**VHL**","von Hippel-Lindau protein; inhibitor of hypoxia-induced transcription factors such as HIF1-alpha","von Hippel-Lindau syndrome (cerebellar hemangioblastoma, retinal angioma, renal cell carcinoma)","Renal cell carcinoma"],
          ["**STK11**","Liver kinase B1 (LKB1); activator of the AMPK family, suppresses cell growth when nutrient and energy levels are low","Peutz-Jeghers syndrome (GI polyps, GI cancers, pancreatic carcinoma and other carcinomas)","Diverse carcinomas, `5` to `20` per cent of cases depending on type"],
          ["**SDHB, SDHD**","Succinate dehydrogenase complex subunits B and D; TCA cycle, oxidative phosphorylation","Familial paraganglioma, familial pheochromocytoma","Paraganglioma"],
          ["## Inhibitors of invasion and metastasis"],
          ["**CDH1**","E-cadherin; cell adhesion, inhibition of cell motility","Familial gastric cancer","Gastric carcinoma, lobular breast carcinoma"],
          ["## Enablers of genomic stability"],
          ["**TP53**","p53 protein; cell cycle arrest and apoptosis in response to DNA damage","Li-Fraumeni syndrome (diverse cancers)","Most human cancers"],
          ["## DNA repair factors"],
          ["**BRCA1, BRCA2**","Breast cancer-1 and breast cancer-2; repair of double-stranded breaks in DNA","Familial breast and ovarian carcinoma; carcinoma of male breast; chronic lymphocytic leukemia (BRCA2)","Rare"],
          ["**MSH2, MLH1, MSH6**","DNA mismatch repair","Hereditary nonpolyposis colon carcinoma","Colonic and endometrial carcinoma"],
          ["## Unknown mechanisms"],
          ["**WT1**","Wilms tumor-1; transcription factor","Familial Wilms tumor","Wilms tumor, certain leukemias"],
          ["**MEN1**","Menin; transcription factor","Multiple endocrine neoplasia-1 (pituitary, parathyroid and pancreatic endocrine tumors)","Pituitary, parathyroid and pancreatic endocrine tumors"]
        ]}
      ]
    },
    {
      id: "m7.2-s15",
      title: "XV. Retinoblastoma Protein (RB): Governor of Proliferation",
      blocks: [
        {t:"key", label:"RB in outline", items:[
          "The **governor of proliferation**",
          "Called retinoblastoma because it is **initially associated with the eye**, but it can also be seen in different tumors",
          "A tumor suppressor that acts as a primary regulator of the cell cycle, particularly **preventing cells from entering the S-phase** and thus controlling cell proliferation",
          "A key negative regulator of the G1/S cell cycle transition",
          "Directly or indirectly inactivated in most human cancer"
        ]},
        {t:"table", title:"Table · The two states of RB", head:["State","What happens"], rows:[
          ["**Active hypophosphorylated** RB","**Binds to and inhibits E2F transcription factors**, which are essential for cell growth, so the G1-S transition is blocked"],
          ["**Inactive hyperphosphorylated** RB","**Releases E2F**, which induces the target genes, so the cell proceeds to the G1-S transition"]
        ]},
        {t:"table", title:"Table · The two ways RB function is lost", head:["Route","Detail"], rows:[
          ["**Loss of function mutations**","Involving **both RB alleles**"],
          ["**Shift of state**","From the **active hypophosphorylated** state to the **inactive hyperphosphorylated** state, caused by gain-of-function mutations or phosphorylation"]
        ]},
        {t:"prose", text:"Dysregulation or loss of RB function is a common feature in many cancers, leading to **uncontrolled cell division and tumor formation**."},
        {t:"figure", slot:"m7.2-f12", label:"Figure No.12", caption:"Role of RB in regulating the G1-S checkpoint of the cell cycle", describes:"Two halves. On the left, growth inhibitors such as TGF-beta and p53 stimulate the CDK inhibitor p16, which inactivates cyclin D-CDK4/6 and cyclin E-CDK2; hypophosphorylated RB sequesters E2F, histone methyltransferase and histone deacetylase impose a transcriptional block, and there is a G1-S transition block. On the right, growth factors such as EGF and PDGF activate the same cyclin-CDK complexes, which phosphorylate and inactivate RB; released E2F induces its target genes and the G1-S transition proceeds."},
        {t:"key", label:"Reading Figure No.12", items:[
          "**Left side**, **active hypophosphorylated RB protein**: G1-S transcription is **blocked** and there is no progression of the cell cycle. If there is cell damage, the cell will undergo **apoptosis**",
          "**Right side**: once **hyperphosphorylated**, RB protein is **inactivated**, so **E2F is released**, E2F **induces the target genes**, and the cell proceeds to the G1-S transition"
        ]}
      ]
    },
    {
      id: "m7.2-s16",
      title: "XVI. TP53: Guardian of the Genome",
      blocks: [
        {t:"key", label:"TP53 in outline", items:[
          "The **guardian of the genome**",
          "A tumor suppressor gene that regulates cell cycle progression, DNA repair, cellular senescence and apoptosis",
          "The **most frequently mutated gene in human cancers**",
          "The **central monitor of stress in the cell**",
          "The **TP53 gene encodes the protein p53**"
        ]},
        {t:"table", title:"Table · The TP53 locus", head:["Point","Detail"], rows:[
          ["Location","Loss of function mutations in TP53 located on chromosome `17p13.1` are found in **more than `50` per cent of cancers**"],
          ["How to read the locus","Chromosome 17, short or petite arm, region 1, band 3, sub-band 1"]
        ]},
        {t:"key", label:"What p53 does", items:[
          "Frequent loss of p53 function in human tumors reflects its critical role in preventing cancer development",
          "**p53 thwarts neoplastic transformation** by inducing transient cell cycle arrest, senescence or programmed cell death (apoptosis)",
          "It instructs the cell whether to undergo repair or death",
          "With **low p53 function**, DNA damage goes unrepaired, driver mutations accumulate, and the cell marches toward **malignant transformation**"
        ]},
        {t:"figure", slot:"m7.2-f13", label:"Figure No.13", caption:"Role of p53", describes:"Three columns. On the left a non-stressed healthy cell with normal p53 and no DNA damage, in which MDM2 targets p53 for destruction. In the middle a healthy cell suffers DNA damage from ionizing radiation or carcinogens; kinase sensors cause p53 to accumulate and bind DNA, driving p53-dependent upregulation of p21 and p53-induced DNA repair, giving either G1 arrest and successful repair back to a healthy cell, or, if repair fails, sustained p21 and active RB giving senescence, or upregulation of pro-apoptotic genes giving apoptosis. On the right a cell with mutations or loss of p53 suffers DNA damage, p53-dependent genes are not activated, there is no cell cycle arrest, no DNA repair and no senescence, so mutant cells expand and accumulate additional mutations, giving a malignant tumor."},
        {t:"flow", title:"The p53 decision, as the trans draws it", nodes:[
          {t:"DNA damage", sub:"Ionizing radiation, carcinogens, or other genotoxic stress"},
          {t:"p53 activated", sub:"p53 accumulates and binds DNA"},
          {t:"Cell cycle arrest", sub:"Through upregulation of the CDK inhibitor p21"},
          {t:"DNA repair", sub:"p53-induced repair genes"},
          {t:"Apoptosis", sub:"If repair fails, through upregulation of pro-apoptotic genes such as BAX"}
        ]},
        {t:"note", label:"Notes from discussion · Question 1", text:"Question: a cell has just suffered severe DNA damage. Who should stop this cell from dividing? Answer: p53, the guardian of the genome. If instead TP53 is mutated, the cell cannot undergo repair or senescence, there is no effective checkpoint, the damaged cell survives, more mutation happens, and the result is cancer progression."},
        {t:"note", label:"Notes from discussion · Question 2", text:"Question: would a cancer cell benefit more from having a functional p53 or a defective p53? Answer: a defective p53. If you are the patient, you would want a functional p53."},
        {t:"key", label:"Reading Figure No.13", items:[
          "Normally p53 instructs cells to undergo either **cell death or senescence**",
          "If p53 is mutated it can lead to the formation of **malignant tumors**, since there is **no suppression of abnormal cells**, allowing them to persist",
          "The sequence is: DNA damage, no cell cycle arrest, no DNA repair, no senescence, no apoptosis, more mutations, malignant tumor"
        ]},
        {t:"key", label:"Other tumor suppressor genes named by Doc Roman", items:[
          "**APC**, the **gatekeeper of colonic neoplasia**",
          "**E-Cadherin**",
          "**CDKN2**",
          "**TGF-beta pathway**",
          "**PTEN**",
          "**VHL**"
        ]},
        {t:"prose", text:"The summary line from the trans: decreased tumor suppressor gene activity leads to decreased cell cycle arrest or apoptosis, which leads to increased survival of abnormal or malignant cells."}
      ]
    },
/* M7.2 part f: sections XVII-XIX (metabolism, autophagy, oncometabolism) */
    {
      id: "m7.2-s17",
      title: "XVII. Growth-Promoting Metabolic Alterations and the PET Scan",
      blocks: [
        {t:"key", label:"Why tumours light up on PET", items:[
          "The **glucose hunger of tumors** is used to visualize them via positron emission tomography (PET) scanning",
          "Patients are injected with **F-fluorodeoxyglucose**, which is preferentially taken up into tumor cells",
          "This metabolic reprogramming is produced by signaling cascades downstream of growth factor receptors",
          "Whereas aerobic glycolysis is tightly controlled in normal cells, it **persists in cancer cells** due to the action of **oncogenes** and the **loss of tumor suppressor gene function**"
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m7.2-f14", label:"Figure No.14", caption:"Example of a PET scan", describes:"An illustration of a patient lying on the sliding table of a doughnut-shaped PET scanner, labelled PET Scan."},
          {t:"figure", slot:"m7.2-f15", label:"Figure No.15", caption:"CT, PET and combined CT-PET scan", describes:"Three whole-body images side by side, the CT scan, the PET scan and the combined CT-PET scan, with red circles and arrows marking the same focal hot spots on each."}
        ]},
        {t:"note", label:"What Figure No.15 shows", text:"Tumor cells will light up, at the structures the arrows point to. The CT gives the anatomy, the PET gives the metabolic activity, and the fused image puts the hot spot in its anatomical place."},
        {t:"table", title:"Table · Receptor tyrosine kinase, PI3K and AKT signaling", head:["Action","Consequence"], rows:[
          ["**PI3K/AKT signaling**","Upregulates the activity of **glucose transporters** and multiple glycolytic enzymes, increasing **glycolysis**"],
          ["Lipid and protein synthesis","Promotes **shunting of mitochondrial intermediates** to pathways leading to **lipid biosynthesis**, and stimulates factors required for **protein synthesis**"],
          ["Pyruvate kinase","Receptor tyrosine kinases phosphorylate and inhibit pyruvate kinase, causing a **buildup of glycolytic intermediates** which are used for synthesis of **DNA, RNA and protein**"],
          ["MYC again","Progrowth pathways upregulate the transcription factor **MYC**, which drives changes in gene expression supporting **anabolic metabolism** and cell growth"],
          ["The key enzymes","Multiple **glycolytic enzymes** and **glutaminase**, which is required for mitochondrial utilization of **glutamine**"]
        ]},
        {t:"figure", slot:"m7.2-f16", label:"Figure No. 16", caption:"Metabolism and cell growth", describes:"Two cells side by side. On the left a quiescent cell using lipid and amino acid catabolism and autophagy of a lysosome to feed the mitochondrion, producing ATP and carbon dioxide. On the right a growing cell, healthy or tumor, in which a growth factor acting through RTK drives glucose uptake through the glucose transporter, glucose-6-phosphate feeds increased glycolytic intermediates toward nucleotide, amino acid and lipid synthesis, pyruvate kinase is inhibited, acetyl-CoA feeds lipogenesis, and increased glutamine utilization feeds the mitochondrion and amino acid synthesis, all labelled growth."},
        {t:"note", label:"Notes from Batch 2028 {BK}", text:"Quiescent cells rely mainly on the Krebs cycle for adenosine triphosphate (ATP) production; if starved, increased self-eating provides a source of fuel. When stimulated by growth factors, normal cells markedly upregulate glucose and glutamine uptake, yielding glycolytic and Krebs cycle metabolic intermediates that provide carbon sources for synthesis of nucleotides, proteins and lipids. In cancers, oncogenic mutations involving growth factor signaling pathways and downstream factors such as MYC deregulate these metabolic pathways, leading to increased, unregulated cell growth. In the source figure, gene products that are mutated in cancer are identified with an asterisk. ATP is adenosine triphosphate, PK is pyruvate kinase, and RTK is receptor tyrosine kinase."}
      ]
    },
    {
      id: "m7.2-s18",
      title: "XVIII. Autophagy",
      blocks: [
        {t:"table", title:"Table · Autophagy in normal cells and in tumours", head:["Point","Detail"], rows:[
          ["Normal response","In response to **nutrient deficiency** or stresses such as **hypoxia**, cells **cannibalize their own organelles for energy production**, for example in malnutrition or prolonged fasting. The cell eats up its own senescent organelles just to survive"],
          ["If adaptation fails","**The cell dies**"],
          ["In tumours","Tumor cells seem to be able to persist without autophagy"],
          ["Autophagy genes","Certain genes that promote autophagy are **tumor suppressors**, suggesting that loss of autophagy enhances tumor growth"],
          ["The other side","Depending on the signal received, tumor cells **may also undergo autophagy**, which enables them to **survive in times of stress**. This explains the resistance of some tumors to therapies that kill actively dividing cells"]
        ]},
        {t:"note", label:"Term defined", text:"Autophagy, literally self-eating, is the regulated process in which a cell encloses its own organelles and cytoplasm in a membrane and delivers them to the lysosome for breakdown, recycling the building blocks for energy and synthesis."}
      ]
    },
    {
      id: "m7.2-s19",
      title: "XIX. Oncometabolism, the Warburg Effect and IDH",
      blocks: [
        {t:"prose", text:"Metabolic reprogramming involves altered pathways like the Warburg effect, the preferential conversion of glucose to lactate, **increased pentose phosphate pathway activity**, and modifications in **glutaminolysis and fatty acid metabolism**, leading to the accumulation of **oncometabolites** that drive cancer development."},
        {t:"figure", slot:"m7.2-f17", label:"Figure No.17", caption:"Metabolic control of glucose by cancer cells", describes:"Two panels. Panel A, a cancerous tumor: glucose goes to pyruvate, of which only about `5` per cent enters the mitochondrion with oxygen to give carbon dioxide while about `85` per cent becomes lactate, labelled aerobic glycolysis or the Warburg effect. Panel B, normal cells: without oxygen glucose goes to pyruvate then lactate by aerobic glycolysis, while with oxygen pyruvate enters the mitochondrion for oxidative phosphorylation to carbon dioxide."},
        {t:"key", label:"Reading Figure No.17", items:[
          "Glucose can undergo **glycolysis to produce pyruvate**",
          "Under **aerobic conditions** pyruvate enters the mitochondria for **oxidative phosphorylation**; under **anaerobic conditions** pyruvate is converted to **lactate**",
          "Cancer cells preferentially use glycolysis and produce lactate even in the presence of adequate oxygen. This is the **Warburg effect**, aerobic glycolysis",
          "Because cancer cells rely heavily on glycolysis they have an **increased demand for glucose**, even when oxygen is available"
        ]},
        {t:"table", title:"Table · Isocitrate dehydrogenase (IDH) and the oncometabolite", head:["Step","Detail"], rows:[
          ["Where IDH mutations are seen","Particularly in some tumors such as **malignant brain tumors like glioblastoma**, which have a high rate of glucose uptake and glycolysis, producing large amounts of lactate even in the presence of oxygen"],
          ["Normal job of IDH","IDH plays a key role in the Krebs cycle, also known as the citric acid cycle"],
          ["The reaction","It converts **isocitrate into alpha-ketoglutarate**, a critical intermediate in the cycle"],
          ["Cofactors generated","**NADPH** by IDH and IDH2, or **NADH** by IDH3, used for various cellular functions"],
          ["The mutation","IDH acquires a mutation leading to a specific **amino acid substitution**"],
          ["The new activity","The mutated proteins lose their IDH function and acquire a new enzymatic activity that catalyzes the production of **2-hydroxyglutarate (2-HG)**"],
          ["What 2-HG does","2-HG acts as an inhibitor of several enzymes that require alpha-ketoglutarate as a cofactor, among them members of the **TET family, including TET2**"]
        ]},
        {t:"table", title:"Table · The TET family", head:["Point","Detail"], rows:[
          ["What TET stands for","The Ten-eleven Translocation (TET) proteins, a group of enzymes **TET1, TET2 and TET3**, crucial for **epigenetic regulation**"],
          ["Their roles","Involved in **DNA demethylation**, with vital roles in embryonic development, cell differentiation and maintaining stem cells"],
          ["When TET function is lost","**Abnormal DNA methylation patterns** follow"],
          ["The endpoint","Abnormal DNA methylation leads to misexpression of cancer genes, which drives cellular transformation and oncogenesis"]
        ]},
        {t:"figure", slot:"m7.2-f18", label:"Figure No.18", caption:"2-hydroxyglutarate (2-HG) as an oncometabolite", describes:"A cell diagram. In the cytoplasm the Krebs cycle converts isocitrate to alpha-ketoglutarate through IDH, while mutant IDH instead produces 2-hydroxyglutarate, the oncometabolite. A red inhibitory arrow runs from 2-HG to TET2 in the nucleus, causing loss of TET2 and increased DNA methylation, which gives altered gene expression and, at the foot of the figure, cellular transformation."},
        {t:"key", label:"Where oncogenic IDH mutations occur", items:[
          "**Cholangiocarcinoma**",
          "**Gliomas**",
          "**Acute myeloid leukemia**",
          "**Lymphomas**",
          "**Sarcomas**, and these are just some of them"
        ]},
        {t:"note", label:"Correction · Book {BK}", text:"The trans notes that Doc's recording was cut off at the point where glioblastoma classification was being given. According to Robbins, glioblastoma is classified as an IDH-wildtype diffuse astrocytic tumor, while IDH-mutant tumors are classified as astrocytoma, IDH-mutant."}
      ]
    },
/* M7.2 part g: sections XX-XXIII (apoptosis, immortality, angiogenesis, metastasis) */
    {
      id: "m7.2-s20",
      title: "XX. Evasion of Cell Death",
      blocks: [
        {t:"prose", text:"**Normal cells usually die.** Skin cells continuously die and are replaced within a few weeks, and the same applies to red blood cells. This continuous turnover occurs in virtually all tissues. **Cancer cells somehow evade cell death**, acquiring mechanisms that let them survive and keep proliferating."},
        {t:"note", label:"According to Robbins {BK}", text:"Cancer cells acquire the ability to evade apoptosis, programmed cell death, allowing them to survive and continue proliferating despite signals that would normally trigger cell death. This resistance to cell death is one of the hallmarks of cancer."},
        {t:"table", title:"Table · The two pathways to apoptosis", head:["Pathway","Trigger and molecules"], rows:[
          ["**Extrinsic pathway**, the death receptor pathway","Triggered by death receptors of the tumor necrosis factor (TNF) receptor family, such as FAS"],
          ["**Intrinsic pathway**, the mitochondrial pathway","Triggered by **absence of growth factors** and **DNA damage**"],
          ["Shared endpoint","**Both result in programmed cell death**"]
        ]},
        {t:"table", title:"Table · The balance of BCL-2 family proteins", head:["Group","Members and effect"], rows:[
          ["**Pro-apoptotic**","**BAX** and **BAK**"],
          ["**Anti-apoptotic**","**BCL-2** and **BCL-XL**"],
          ["The classic consequence","**Overexpression of BCL-2** gives **follicular lymphoma**"]
        ]},
        {t:"figure", slot:"m7.2-f19", label:"Figure No.19", caption:"The extrinsic and intrinsic pathways of apoptosis", describes:"A split diagram. On the left the extrinsic pathway: death receptors for TRAIL-R and FAS recruit FADD and pro-caspase 8 and 10, activating caspase 8 and 10, which cleave BID to tBID and activate caspase 3 and 7. On the right the intrinsic pathway: stimuli of ER stress, hypoxia and DNA damage activate BH3-only proteins, which overcome BCL-2, BCL-XL and MCL-1 to activate BAX and BAK, causing mitochondrial outer membrane permeabilization, release of cytochrome c and SMAC, APAF1 oligomerization into the apoptosome, and activation of caspase 9, with XIAP shown as a brake. Both converge on apoptosis."},
        {t:"key", label:"Why the intrinsic pathway matters most in cancer", items:[
          "The intrinsic pathway appears to be the primary arbitrator of life and death in cancer cells",
          "It leads to **permeabilization of the mitochondrial outer membrane** and release of molecules such as cytochrome c that initiate apoptosis",
          "In the trans's words, the outer membrane of the mitochondria **becomes permeable**"
        ]},
        {t:"figure", slot:"m7.2-f20", label:"Figure No.20", caption:"Intrinsic pathway of apoptosis used by tumor cells", describes:"A normal cell death pathway runs down the figure: deficiency of growth factors and survival signals, or ROS, radiation and chemicals causing DNA damage, activates BH3-only proteins such as PUMA and the p53 response, which acts on BAX and BAK; released cytochrome c binds APAF-1, activating caspase 9 then caspase 3, giving apoptosis. Beside it, in red boxes, the mechanisms of evasion of cell death: loss of p53 function by TP53 mutation or MDM2 amplification, overexpression of BCL-2, BCL-XL and MCL-1, and IAP, each blocking a step and giving cell survival instead."},
        {t:"table", title:"Table · Mechanisms by which tumours evade apoptosis", head:["Mechanism","Detail"], rows:[
          ["**Loss of TP53 function**","No checkpoint, no DNA repair, no apoptosis"],
          ["Overexpression of anti-apoptotic members of the BCL-2 family","The mitochondrial outer membrane is never permeabilized"],
          ["Summary","This is how cancer cells evade cell death"]
        ]},
        {t:"note", label:"Reading Figure No.20", text:"In a normal cell DNA damage would trigger repair mechanisms; if the damage cannot be repaired the cell undergoes apoptosis or enters senescence. With loss of p53 function there is failure of DNA damage control and of apoptosis, allowing genetically damaged cells to continue growing and proliferating."}
      ]
    },
    {
      id: "m7.2-s21",
      title: "XXI. Limitless Replicative Potential: Stem Cell-Like Immortality",
      blocks: [
        {t:"prose", text:"All cancers contain cells that are immortal and have limitless replicative potential."},
        {t:"checks", label:"Mnemonic", title:"Three factors critical for immortality", tone:"accent", style:"letters", items:[
          {t:"S · Evasion of senescence", sub:"How? Loss of p53"},
          {t:"M · Evasion of mitotic crisis", sub:"How? Loss of tumor suppressor genes"},
          {t:"R · Capacity for self-renewal", sub:"The stem cell property"}
        ]},
        {t:"table", title:"Table · Evasion of senescence", head:["Point","Detail"], rows:[
          ["The normal limit","Most normal cells have the capacity to divide **`60` to `70` times**. As the cells divide their **telomeres become shorter**, giving a lifespan or limit until they stop dividing"],
          ["The senescent state","Associated with **upregulation of p53 and INK4a/p16**, believed to act by maintaining RB in a hypophosphorylated state, which favours **cell cycle arrest**"],
          ["In cancer cells","The RB-dependent G1/S cell cycle checkpoint is disrupted, so cancer cells somehow **bypass this checkpoint**"]
        ]},
        {t:"table", title:"Table · Evasion of mitotic crisis and the telomere", head:["Point","Detail"], rows:[
          ["The cause","Mitotic crisis has been ascribed to **progressive shortening of telomeres**"],
          ["Why telomeres shorten","**Most somatic cells do not express telomerase**, the enzyme responsible for maintenance of telomeres, so with each cell division their telomeres shorten"],
          ["What telomeres are","Protective DNA-protein structures at the ends of chromosomes, consisting of repetitive DNA sequences, the human sequence being **TTAGGG**"],
          ["What telomerase is","A specialized enzyme that extends these telomeres by adding new repeats, preventing them from shortening with each division and thereby protecting genetic information"],
          ["The link to cancer","Telomere shortening is linked to cellular aging and cancer, while telomerase activity is crucial for maintaining long-term cellular viability, especially in stem cells and cancer cells"],
          ["When telomeres run out","When telomeric DNA is completely eroded, the **exposed double stranded DNA breaks**. About **`60` to `70` cuts or divisions** will use up the telomeres, and the double-stranded DNA is exposed"],
          ["The p53 fork","If the affected cells have **functional p53**, the cell arrests its growth and may undergo apoptosis"]
        ]},
        {t:"figure", slot:"m7.2-f21", label:"Figure No.21", caption:"Evasion of senescence and mitotic crisis", describes:"A sequence of cells across the figure. A senescent cell with inactive telomerase and shortened telomeres sits at the left, held by p53 and checkpoint activation. Where p53 is lost, the exposed chromosome end is joined by the NHEJ pathway, two chromatids fuse to form a dicentric chromosome, anaphase pulls it apart to give random double-stranded breaks, and the breakage-fusion-bridge cycle repeats. Without telomerase the cell undergoes mitotic catastrophe and cell death; with telomerase reactivation it becomes cancer."},
        {t:"table", title:"Table · Capacity for self-renewal", head:["Point","Detail"], rows:[
          ["The stem cell rule","Each time a stem cell divides, at least one of the two daughter cells remains a stem cell"],
          ["In tumours","This is the property of **cancer stem cells**"]
        ]}
      ]
    },
    {
      id: "m7.2-s22",
      title: "XXII. Sustained Angiogenesis",
      blocks: [
        {t:"key", label:"The core statements", items:[
          "**Growing cancer cells stimulate neoangiogenesis**",
          "Angiogenesis is controlled by a **balance between angiogenesis promoters and inhibitors**",
          "Early in their development, most tumors do not induce angiogenesis until there is an angiogenic switch",
          "The **angiogenic switch** involves increased local production of angiogenic factors and/or loss of angiogenic inhibitors",
          "The **sources of these factors** are tumor cells, inflammatory cells, and the ECM"
        ]},
        {t:"table", title:"Table · Factors that promote angiogenesis", head:["Factor","Detail"], rows:[
          ["**Hypoxia**","Relative lack of oxygen **stabilizes HIF1-alpha**, an **oxygen-sensitive transcription factor**"],
          ["**Driver mutations**","In certain **tumor suppressors and oncogenes**, which favour angiogenesis"],
          ["**Proteases**","Influence the local balance of angiogenesis by releasing bFGF (basic fibroblast growth factor) from the ECM, while others release **anti-angiogenic factors such as angiostatin and endostatin**"]
        ]},
        {t:"figure", slot:"m7.2-f22", label:"Figure No.22", caption:"Angiogenesis of tumor cells", describes:"A horizontal sequence along a vessel in five numbered steps: resting endothelial cells beside a dormant tumor; endothelial cell activation and production of proteases under tumor angiogenic cytokines; endothelial cell migration and start of sprouting with a tip cell; endothelial cell proliferation and sprout formation; and endothelial cell maturation into a new vessel, with vessel cooption and metastasizing tumor cells at the right."}
      ]
    },
    {
      id: "m7.2-s23",
      title: "XXIII. Invasion and Metastasis",
      blocks: [
        {t:"prose", text:"Invasion and metastasis are the major causes of cancer-related morbidity and mortality."},
        {t:"prose", text:"Tumor cells invade the extracellular matrix (ECM), particularly the basement membrane."},
        {t:"checks", label:"Mnemonic", title:"The steps of invasion, as the trans lists them", tone:"accent", style:"letters", items:[
          {t:"L · Loosening of tumor cell-cell interactions", sub:"The cells let go of each other"},
          {t:"D · Degradation of the ECM", sub:"Enzymes dissolve the barrier"},
          {t:"A · Attachment to remodeled ECM components", sub:"New footholds"},
          {t:"M · Migration of tumor cells", sub:"Movement through the matrix"},
          {t:"V · Vascular dissemination", sub:"Through the blood, for mesenchymal tumors, or lymphatics"}
        ]},
        {t:"table", title:"Table · What governs where a tumour lands", head:["Factor","Detail"], rows:[
          ["Location and vascular drainage of the primary tumor","Anatomy decides the first capillary bed reached"],
          ["**Tropisms of tumor cells for specific tissues**","Preferential spread to certain tumors, influenced by **adhesion molecules**, **chemokine receptors**, and the compatibility of the target organ's microenvironment, the **favorable soil**"],
          ["**Escape from dormancy**","Deposited cells may sit silent before growing"]
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m7.2-f23", label:"Figure No.23", caption:"Metastatic cascade", describes:"A vertical sequence beside a blood vessel: a transformed cell within the primary tumor undergoes clonal expansion, growth, diversification and angiogenesis, a metastatic subclone adheres to and invades the basement membrane, passes through the extracellular matrix, intravasates, interacts with host lymphoid cells to form a tumor cell embolus with platelets, adheres to basement membrane, extravasates, forms a metastatic deposit, induces angiogenesis and grows into a metastatic tumor."},
          {t:"figure", slot:"m7.2-f23b", label:"Figure No.23 (second panel)", caption:"The same cascade drawn as a horizontal strip", describes:"Five stages left to right: primary tumor formation and local invasion, intravasation, survival in the blood stream, extravasation with micrometastasis formation, and metastatic colonization."}
        ]},
        {t:"flow", title:"The cascade in one line, as the trans gives it", nodes:[
          {t:"Primary tumor", sub:"The established mass"},
          {t:"ECM degradation", sub:"The barrier is dissolved"},
          {t:"Invasion", sub:"Cells move into surrounding tissue"},
          {t:"Entry into blood or lymphatics", sub:"Intravasation"},
          {t:"Survival in circulation", sub:"Most cells die here"},
          {t:"Exit from circulation", sub:"Extravasation"},
          {t:"Metastatic tumor", sub:"Growth at the new site"}
        ]},
        {t:"note", label:"Notes from Batch 2028", text:"The primary tumor releases substances that destroy the connective tissues and the basement membrane, allowing tumor cells to enter the bloodstream. It is important to note that tumor cells do not spread alone; they often spread in groups. Thus, even if some are eliminated by macrophages or antibodies, others may survive and metastasize to distant sites or organs."},
        {t:"figure", slot:"m7.2-f24", label:"Figure No.24", caption:"Lung and liver metastases", describes:"Three images. A chest radiograph showing multiple rounded opacities in both lung fields, a gross lung specimen with pale rounded deposits scattered through brown parenchyma, and a gross liver whose cut surface carries several large pale rounded masses."},
        {t:"key", label:"Why the lungs and liver", items:[
          "Common sites of metastasis include the lungs and liver",
          "This is due to their **extensive capillary networks**, which provide opportunities for circulating tumors to **lodge and grow**"
        ]},
        {t:"note", label:"Notes from Batch 2028", text:"Metastasis is usually multiple, although it can occasionally be solitary. The example above shows cannonball lesions, which aid in the diagnosis of lung cancer. In the late stages the primary tumor itself may also be multiple."}
      ]
    },
/* M7.2 part h: sections XXIV-XXV (immune evasion, inflammation) + Final Review; closes sections */
    {
      id: "m7.2-s24",
      title: "XXIV. Evasion of Immune Surveillance",
      blocks: [
        {t:"key", label:"The principle", items:[
          "Tumor cells can be recognized as foreign and be eliminated by the immune system",
          "Tumor cells can either be invisible to the host immune system or **activate mechanisms that suppress host immunity**"
        ]},
        {t:"table", title:"Table · The five mechanisms of immune evasion", head:["Mechanism","What it achieves"], rows:[
          ["**Loss or reduced expression of MHC molecules**","The tumour antigen is never displayed to T cells"],
          ["**Engagement of pathways that inhibit T-cell activation**","The T cell meets the tumour but is switched off"],
          ["**Secretion of immunosuppressive factors**","The local response is damped down"],
          ["**Induction of regulatory T cells (Treg)**","Active suppression of the antitumour response"],
          ["**Creation of an immunosuppressive microenvironment**","The whole tumour bed resists attack"]
        ]},
        {t:"figure", slot:"m7.2-f25", label:"Figure No.25", caption:"Examples of tumor antigens", describes:"A four-row table of cartoons. The top row shows a normal host cell displaying multiple MHC-associated self antigens with normal self proteins on MHC class I, giving no T cell response. The next rows show tumor cells expressing different types of tumor antigen: mutated self protein recognised by CD8 cytotoxic T cells, with examples of protein variants created by driver or passenger mutations; overexpressed and aberrantly expressed self protein, with examples of overexpressed tyrosinase and aberrantly expressed cancer-testis antigens such as MAGE; and oncogenic virus antigens giving virus antigen-specific CD8 T cells, with examples of human papillomavirus E6 and E7 proteins in cervical carcinoma and EBNA proteins in EBV-induced lymphoma."},
        {t:"table", title:"Table · The classes of tumour antigen in Figure No.25", head:["Class","Example"], rows:[
          ["**Mutated self protein**","Protein variants created by **driver or passenger mutations**"],
          ["**Overexpressed self protein**","**Tyrosinase**"],
          ["**Aberrantly expressed self protein**","**Cancer-testis antigens (MAGE)**"],
          ["**Oncogenic virus antigen**","Human papillomavirus E6 and E7 proteins in cervical carcinoma; **EBNA proteins** in EBV-induced lymphoma"]
        ]}
      ]
    },
    {
      id: "m7.2-s25",
      title: "XXV. Cancer-Enabling Inflammation",
      blocks: [
        {t:"key", label:"The two statements", items:[
          "**Cancer can induce chronic inflammation**",
          "Infiltrating cancers may produce an inflammatory response that resembles a wound that does not heal"
        ]},
        {t:"note", label:"The clinical consequence", text:"This is why a chronic, non-healing wound or ulcer may require a biopsy, particularly from the edge of the lesion, to determine whether malignant cells are present."},
        {t:"table", title:"Table · Systemic manifestations of cancer", head:["Manifestation","Note"], rows:[
          ["**Anemia**","Often the first laboratory clue"],
          ["**Fatigue**","Tiredness out of proportion to activity"],
          ["**Bone pain**","Pain in bone, joints or abdomen"],
          ["**Frequent infections**","Reflecting marrow or immune compromise"],
          ["Others","Other systemic symptoms depending on the tumor"]
        ]},
        {t:"figure", slot:"m7.2-f26", label:"Figure No.26", caption:"Cancer manifestations", describes:"A dark blue poster of twelve icons with labels: unexplained bruising, pain in bone, joints or abdomen, frequent infection, unexplained weight loss, tiredness, lumps or swelling, drenching night sweats, paleness or pallor, shortness of breath, unexplained rash and unexplained fever."},
        {t:"table", title:"Table · What happens during cancer-enabling inflammation", head:["Effect","Detail"], rows:[
          ["**Release of factors that promote proliferation**","Mediators can come from the **cancer itself or the surrounding tissues**"],
          ["**Removal of growth suppressors**","The brakes are taken off"],
          ["**Enhanced resistance to cell death**","Survival signals from the inflammatory infiltrate"],
          ["**Inducing angiogenesis**","New vessels for the growing mass"],
          ["**Activating invasion and metastasis**","Matrix remodelling by inflammatory cells"],
          ["**Evading immune destruction**","The infiltrate becomes immunosuppressive"]
        ]}
      ]
    },
    {
      id: "m7.2-s26",
      title: "XXVI. Final Review",
      blocks: [
        {t:"table", title:"Grid 1 · Oncogene versus tumor suppressor gene", head:["Feature","Oncogene","Tumor suppressor gene"], rows:[
          ["Normal counterpart","Proto-oncogene","Intact tumor suppressor"],
          ["Normal job","Promote growth and survival","Apply brakes to proliferation"],
          ["Mutation type","**Gain of function**","**Loss of function**"],
          ["Alleles needed","**One** is enough, dominant at the cell level","**Both**, by the two-hit hypothesis"],
          ["Car analogy","**Accelerator stuck on**","**Brakes that fail**"],
          ["Examples","RAS, MYC, ERBB2, ABL, CCND1, CDK4","RB, TP53, APC, PTEN, NF1, NF2, VHL, CDH1, BRCA1 and BRCA2"]
        ]},
        {t:"table", title:"Grid 2 · The hallmark to its molecular lesion", head:["Hallmark","Typical lesion"], rows:[
          ["Self-sufficiency in growth signals","RAS point mutation, ERBB2 amplification, PDGF autocrine loop"],
          ["Insensitivity to growth inhibition","Loss of RB or of CDKN2A"],
          ["Altered metabolism","MYC-driven glycolysis, mutant IDH making 2-HG"],
          ["Evasion of apoptosis","Loss of TP53, overexpression of BCL-2"],
          ["Limitless replication","Telomerase reactivation"],
          ["Sustained angiogenesis","HIF1-alpha stabilization, bFGF release, loss of angiostatin and endostatin"],
          ["Invasion and metastasis","Loss of E-cadherin, ECM degradation"],
          ["Evasion of immunity","Loss of MHC, Treg induction, immunosuppressive microenvironment"]
        ]},
        {t:"table", title:"Grid 3 · The named translocations and amplifications", head:["Lesion","Gene","Disease"], rows:[
          ["Translocation `9;22`","**BCR::ABL**","Chronic myeloid leukemia"],
          ["Translocation `8;14`","**MYC** beside the **IG** gene","Burkitt lymphoma"],
          ["Translocation","**CCND1** (cyclin D1)","Mantle cell lymphoma, multiple myeloma"],
          ["Translocation","**BCL-2**","Follicular lymphoma"],
          ["Amplification","**ERBB2 (HER2)**","Breast carcinoma"],
          ["Amplification","**NMYC**","Neuroblastoma"],
          ["Amplification","**CDK4**","Glioblastoma, melanoma, sarcoma"]
        ]},
        {t:"table", title:"Grid 4 · The two cell cycle guardians side by side", head:["Feature","RB","p53"], rows:[
          ["Nickname","**Governor of proliferation**","**Guardian of the genome**"],
          ["Locus","RB gene","**TP53 at `17p13.1`**"],
          ["Checkpoint","**G1/S transition**","Responds to DNA damage at several points"],
          ["Active form","**Hypophosphorylated**, binds E2F","Stabilized and accumulating after damage"],
          ["Inactive form","**Hyperphosphorylated**, releases E2F","Degraded by MDM2 in the unstressed cell"],
          ["Outcomes it enforces","Cell cycle arrest before S phase","Arrest through p21, repair, senescence or apoptosis through BAX"],
          ["Familial syndrome","Familial retinoblastoma","**Li-Fraumeni syndrome**"],
          ["Frequency in cancer","Directly or indirectly inactivated in most human cancer","Mutated in more than `50` per cent of cancers, the most frequently mutated gene"]
        ]}
      ]
    }
  ],
/* M7.2 part i: cram sheet */
  summary: [
    "Cancer is a genetic disease caused by mutations, together with epigenetic alterations that change gene expression without changing the DNA sequence.",
    "Cancer arises from nonlethal genetic damage, either inherited germline damage or acquired somatic damage, because the cell must survive to go on mutating.",
    "A tumor develops from the expansion of a single precursor cell, so tumours are monoclonal.",
    "The four classes of cancer genes are proto-oncogenes, tumor suppressor genes, genes of programmed cell death, and DNA repair genes.",
    "Proto-oncogenes promote growth and survival; mutated or abnormally activated they become oncogenes.",
    "Tumor suppressor genes inhibit proliferation; loss or inactivation leads to uncontrolled growth.",
    "Programmed cell death eliminates damaged, unnecessary or aged cells without significant inflammation.",
    "Failure of DNA repair gives accumulation of mutations, then genomic instability, then cancer.",
    "Carcinogenesis results from accumulation of complementary mutations in a stepwise fashion over time, which is why cancer takes years to develop.",
    "A driver mutation contributes to acquisition of a cancer hallmark; the initiating mutation is the first driver mutation and is maintained in all cells of the cancer.",
    "No single mutation is fully transforming, so the initiated cell must acquire additional driver mutations.",
    "Passenger mutations have no phenotypic consequence and are far more common; a fully malignant cell often carries hundreds or thousands of them.",
    "Mutations that act on the immune response or the stroma are not called driver mutations, because that term is restricted to cell-intrinsic effects.",
    "Tumors evolve under Darwinian selection, which explains both their natural history and the change in behaviour after therapy.",
    "If some cells survive Drug A they are the ones that regrow, so repeating or increasing the dose of Drug A will not work.",
    "The eight hallmarks are self-sufficiency in growth signals, insensitivity to growth inhibition, altered metabolism, evasion of apoptosis, limitless replication, sustained angiogenesis, invasion and metastasis, and evasion of immunity.",
    "The hallmarks may be accelerated by genomic instability and by cancer-promoting inflammation.",
    "Metastasis is the strongest evidence of malignancy and local invasion is the second strongest.",
    "In Case 1, malignant cells still within the duct are intraductal carcinoma; once beyond the duct it is invasive ductal carcinoma.",
    "ER and PR positive means dark brown nuclei on immunohistochemistry, and estrogen and progesterone act as growth stimuli for those cells.",
    "ER-negative and PR-negative tumours grow independently of estrogen and progesterone.",
    "Most growth factors act on another cell, the paracrine effect; TSH stimulating the thyroid is the lecture's example.",
    "In autocrine signaling the cell makes the growth factor it also responds to, so thyroid carcinoma grows even without the pituitary.",
    "Gliomas express both PDGF and the PDGF receptor; many sarcomas overexpress TGF-alpha and EGFR.",
    "A receptor tyrosine kinase has an extracellular growth factor-binding domain and a cytoplasmic tyrosine kinase domain.",
    "Receptor tyrosine kinases are constitutively activated in tumors by point mutations, gene rearrangements and gene amplifications.",
    "GAPs are the brakes on RAS, and PTEN is the brake on PI3K.",
    "NF1 mutation gives familial neurofibromatosis type 1; RAF mutation is present in `100` per cent of hairy cell leukemias; PI3K mutation is seen in about `30` per cent of breast carcinomas.",
    "PDGF undergoes autocrine activation in astrocytoma; ERBB2 or HER2 amplification is associated with breast carcinoma.",
    "Breast cancers with HER2 overexpression respond to drugs that inhibit HER2, which block growth and also induce apoptosis and regression.",
    "In advanced cancer these drugs fail because tumour cells acquire other mutations that sidestep the drug.",
    "Point mutations of RAS are collectively the most common oncogenic aberration in human tumors.",
    "The RAS family is H-RAS, K-RAS and N-RAS, molecular switches for growth, division and death.",
    "Mutant RAS cannot hydrolyze GTP back to GDP, so it is stuck in the on position, roughly `20` per cent of all human tumors.",
    "The oncogene is the accelerator stuck on; the tumor suppressor gene is the brake that fails.",
    "Non-receptor tyrosine kinases sit in cytoplasm or nucleus and are usually activated by translocation, creating fusion genes with constitutive kinase activity.",
    "They may also be activated by point mutations that abrogate negative autoregulatory domains, as in JAK2.",
    "In CML the ABL gene moves from chromosome 9 to chromosome 22 and fuses with BCR, giving BCR::ABL with constitutive tyrosine kinase activity.",
    "The BCR moiety promotes self-association of BCR-ABL, which unleashes the kinase activity of ABL.",
    "CML is treated with the BCR-ABL kinase inhibitors imatinib, dasatinib and nilotinib.",
    "In Burkitt lymphoma MYC moves from chromosome 8 to chromosome 14 beside the IG gene, raising MYC protein.",
    "Transcription factors control gene activity by binding DNA, and can turn genes on or off.",
    "The transcription factor protooncogenes are MYC, MYB, JUN, FOS and REL, with MYC most often dysregulated.",
    "MYC activates genes of cell growth including D cyclins, upregulates ribosomal RNA and ribosome assembly, drives the Warburg effect, upregulates telomerase, and can reprogram somatic cells into pluripotent stem cells.",
    "MYC is a master transcriptional regulator of cell growth, and the fastest-growing tumors such as Burkitt lymphoma have the highest MYC levels.",
    "MYC is deregulated by translocation in Burkitt lymphoma and by amplification in breast, colon and lung cancer.",
    "Upstream pathways that raise MYC are RAS/MAPK in many cancers, Notch in several, Wnt in colon carcinoma and Hedgehog in medulloblastoma.",
    "Cyclin-dependent kinases are activated by binding cyclins; CDK inhibitors silence the cyclins and give negative control.",
    "The two main checkpoints are the G1/S transition and the G2/M transition.",
    "Gain of function in D cyclins and CDK4 promotes unregulated G1/S progression, acting as an oncogene.",
    "The four cyclin-CDK pairs are cyclin D with CDK4/6, cyclin E with CDK2, cyclin A with CDK2, and cyclin B with CDK1.",
    "The CIP/KIP inhibitors p21, p27 and p57 block several CDKs; the INK4 inhibitors p15, p16, p18 and p19 block cyclin D-CDK4/6.",
    "p21 is induced by p53; p27 responds to growth suppressors such as TGF-beta; p14/ARF raises p53 by inhibiting MDM2.",
    "p16 or CDKN2A is mutated in familial melanoma and is frequently deleted or silenced in gliomas, carcinomas, sarcomas and leukemias.",
    "The G1-S checkpoint is the one most commonly lost in cancer, since virtually all cancers carry lesions that disable it.",
    "RB is the governor of proliferation and the key negative regulator of the G1/S transition, directly or indirectly inactivated in most human cancer.",
    "Active hypophosphorylated RB binds and inhibits E2F; hyperphosphorylated RB releases E2F and the cell proceeds to G1-S.",
    "RB function is lost either by loss of function mutations in both alleles or by a shift to the hyperphosphorylated state.",
    "TP53 is the guardian of the genome, the most frequently mutated gene in human cancers, located at `17p13.1` and mutated in more than `50` per cent of cancers.",
    "p53 thwarts neoplastic transformation by inducing transient cell cycle arrest, senescence or apoptosis, instructing the cell to repair or die.",
    "The p53 sequence is DNA damage, p53 activated, cell cycle arrest, DNA repair, and if repair fails, apoptosis.",
    "Other tumor suppressors are APC the gatekeeper of colonic neoplasia, E-cadherin, CDKN2, the TGF-beta pathway, PTEN and VHL.",
    "Knudson's two-hit hypothesis says both alleles of a tumor suppressor must be inactivated.",
    "APC loss gives familial adenomatous polyposis; PTEN loss gives Cowden syndrome; VHL loss gives von Hippel-Lindau syndrome with renal cell carcinoma.",
    "CDH1 encodes E-cadherin and its loss gives familial gastric cancer and lobular breast carcinoma.",
    "TP53 germline loss gives Li-Fraumeni syndrome; BRCA1 and BRCA2 repair double-stranded breaks; MSH2, MLH1 and MSH6 do mismatch repair in hereditary nonpolyposis colon carcinoma.",
    "The glucose hunger of tumors is used to image them by PET with F-fluorodeoxyglucose.",
    "PI3K and AKT upregulate glucose transporters and glycolytic enzymes, shunt intermediates to lipid synthesis, and stimulate protein synthesis.",
    "Receptor tyrosine kinases phosphorylate and inhibit pyruvate kinase, so glycolytic intermediates build up for DNA, RNA and protein synthesis.",
    "Autophagy is self-eating of the cell's own organelles under nutrient deficiency or hypoxia; some autophagy genes are tumor suppressors.",
    "Tumor cells can persist without autophagy, but may also use it to survive stress, which explains resistance to therapies that kill dividing cells.",
    "The Warburg effect is preferential conversion of glucose to lactate even with adequate oxygen, so cancer cells demand more glucose.",
    "IDH normally converts isocitrate to alpha-ketoglutarate in the Krebs cycle, generating NADPH or NADH.",
    "Mutant IDH loses that function and makes 2-hydroxyglutarate, an oncometabolite that inhibits alpha-ketoglutarate-dependent enzymes including TET2.",
    "The TET proteins TET1, TET2 and TET3 do DNA demethylation, so losing them gives abnormal methylation and misexpression of cancer genes.",
    "Oncogenic IDH mutations occur in cholangiocarcinoma, gliomas, acute myeloid leukemia, lymphomas and sarcomas.",
    "Glioblastoma is classified as IDH-wildtype diffuse astrocytic tumor, while IDH-mutant tumors are astrocytoma, IDH-mutant.",
    "The extrinsic apoptotic pathway runs through death receptors of the TNF receptor family such as FAS.",
    "The intrinsic mitochondrial pathway is triggered by absence of growth factors and by DNA damage, and is the primary arbitrator of life and death in cancer cells.",
    "The intrinsic pathway permeabilizes the mitochondrial outer membrane and releases cytochrome c.",
    "Pro-apoptotic BAX and BAK are opposed by anti-apoptotic BCL-2 and BCL-XL; overexpression of BCL-2 gives follicular lymphoma.",
    "Tumours evade apoptosis by loss of TP53 function and by overexpressing anti-apoptotic BCL-2 family members.",
    "The three factors critical for immortality are evasion of senescence through loss of p53, evasion of mitotic crisis through loss of tumor suppressor genes, and capacity for self-renewal.",
    "Most normal cells divide `60` to `70` times, their telomeres shortening each division.",
    "The senescent state involves upregulation of p53 and INK4a/p16, keeping RB hypophosphorylated and favouring arrest.",
    "Telomeres are protective DNA-protein structures of repetitive DNA, the human sequence TTAGGG; telomerase adds new repeats.",
    "Most somatic cells do not express telomerase, so telomeres shorten until the exposed double-stranded DNA breaks.",
    "Cells with functional p53 arrest and may undergo apoptosis at that point; without it, breakage-fusion-bridge cycles and telomerase reactivation give cancer.",
    "Each time a stem cell divides at least one daughter cell remains a stem cell, the property of cancer stem cells.",
    "Angiogenesis is controlled by a balance of promoters and inhibitors, and most tumors do not induce it until the angiogenic switch.",
    "The angiogenic switch is increased local production of angiogenic factors and loss of angiogenic inhibitors, from tumor cells, inflammatory cells and the ECM.",
    "Hypoxia stabilizes HIF1-alpha, an oxygen-sensitive transcription factor.",
    "Proteases release bFGF from the ECM, while others release the anti-angiogenic factors angiostatin and endostatin.",
    "Invasion of the ECM involves loosening of cell-cell interactions, degradation of the ECM, attachment to remodeled components, migration, and vascular dissemination.",
    "Where a tumour lands depends on the vascular drainage of the primary, on tissue tropism through adhesion molecules and chemokine receptors, and on a favorable soil.",
    "The metastatic cascade runs primary tumor, ECM degradation, invasion, entry into blood or lymphatics, survival in circulation, exit from circulation, metastatic tumor.",
    "Tumor cells do not spread alone but in groups, so some survive even when macrophages or antibodies kill others.",
    "The lungs and liver are the commonest sites of metastasis because of their extensive capillary networks.",
    "Metastasis is usually multiple; cannonball lesions in the lung aid the diagnosis of lung cancer.",
    "Tumours evade immunity by losing MHC expression, inhibiting T-cell activation, secreting immunosuppressive factors, inducing regulatory T cells, and creating an immunosuppressive microenvironment.",
    "Tumour antigens include mutated self proteins, overexpressed tyrosinase, aberrantly expressed cancer-testis antigens such as MAGE, and viral antigens such as HPV E6 and E7 and EBNA.",
    "Cancer can induce chronic inflammation resembling a wound that does not heal, which is why a non-healing ulcer is biopsied at its edge.",
    "Cancer-enabling inflammation releases proliferative factors, removes growth suppressors, enhances resistance to cell death, induces angiogenesis, activates invasion and metastasis, and evades immune destruction.",
    "Systemic manifestations include anemia, fatigue, bone pain and frequent infections."
  ],
/* M7.2 part j: quiz, exam block 1 (sections I-XIII) */
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Cancer is best described as:", lvl:1, opts:["An infectious disease of epithelial cells", "A genetic disease caused by mutations", "A purely environmental disorder with no genetic basis", "A reversible adaptation to chronic injury"], a:1, r:"Cancer is a **genetic disease caused by mutations**, together with epigenetic alterations. (Sec. I)"},
      {q:"Epigenetic changes are defined in the trans as:", lvl:1, opts:["Point mutations that change a single base within the DNA", "Chromosomal translocations occurring between two separate genes on two different chromosomes", "Deletions removing an entire arm of a chromosome", "Environmental influences that affect gene expression without changing the DNA sequence"], a:3, r:"Epigenetic changes refer to environmental influences that affect gene expression without changing the DNA sequence itself. (Sec. I)"},
      {q:"Cancer arises from genetic damage that is:", lvl:1, opts:["Always lethal to the cell that has been affected", "Nonlethal, so the cell survives despite the mutation", "Confined to the DNA within the mitochondria", "Present only within the germline of the affected person"], a:1, r:"Cancer arises from **nonlethal genetic damage**; if the damage were lethal the cell would die instead. (Sec. I)"},
      {q:"Nonlethal genetic damage matters because it:", lvl:2, opts:["Immediately transforms the cell into a carcinoma", "Prevents any further mutation in that cell line", "Predisposes the cell to accumulate additional mutations over time", "Is always repaired within one cell cycle"], a:2, r:"The nonlethal damage predisposes the cell to accumulate additional mutations over time, eventually leading to cancer. (Sec. I)"},
      {q:"Genetic damage leading to cancer may be:", lvl:1, opts:["Only inherited through the germline", "Inherited (germline) or acquired (somatic)", "Only acquired after birth", "Neither inherited nor acquired"], a:1, r:"The damage is **either inherited (germline) or acquired (somatic)**. (Sec. I)"},
      {q:"A tumor develops from:", lvl:1, opts:["The simultaneous transformation of many unrelated cells", "Fusion of two normal cells", "Recruitment of circulating stem cells alone", "The expansion of a single precursor cell"], a:3, r:"A tumor develops from the expansion of a single precursor cell, which is why tumours are monoclonal. (Sec. II)"},
      {q:"How many major classes of genes are involved in tumour development?", lvl:1, opts:["Four", "Two", "Six", "Eight"], a:0, r:"There are **four major classes of genes** that determine the fate of the mutated cell. (Sec. II)"},
      {q:"Proto-oncogenes normally:", lvl:1, opts:["Inhibit cell proliferation by applying the brakes to the cell cycle", "Repair the double-stranded breaks that arise in DNA", "Regulate cell proliferation and survival as growth-promoting genes", "Trigger programmed cell death in damaged cells"], a:2, r:"Proto-oncogenes are growth-promoting genes that normally regulate cell proliferation and survival. (Sec. II)"},
      {q:"A proto-oncogene becomes an oncogene when it is:", lvl:1, opts:["Mutated or abnormally activated", "Deleted from both alleles", "Methylated at its promoter only", "Translated more slowly"], a:0, r:"When **mutated or abnormally activated** they become **oncogenes**, causing uncontrolled cell growth. (Sec. II)"},
      {q:"Tumor suppressor genes normally:", lvl:1, opts:["Promote entry into the S phase of the dividing cell cycle", "Encode the growth factors that act on the neighbouring cells", "Catalyse the reactions of aerobic glycolysis within the cell cytoplasm", "Inhibit cell proliferation and prevent damaged cells from dividing"], a:3, r:"Tumor suppressor genes inhibit cell proliferation and help prevent abnormal or damaged cells from dividing. (Sec. II)"},
      {q:"Programmed cell death is described as a regulated process that:", lvl:1, opts:["Always provokes a brisk neutrophilic inflammatory response within the surrounding host tissue", "Eliminates damaged, unnecessary or aged cells without causing significant inflammation", "Occurs only during embryonic and fetal development", "Requires activation of the classical complement pathway"], a:1, r:"It eliminates damaged, unnecessary or aged cells **without causing significant inflammation**, maintaining tissue homeostasis. (Sec. II)"},
      {q:"Failure of DNA repair leads to cancer through the sequence:", lvl:2, opts:["Immediate apoptosis of the cell, then regeneration of the tissue", "Metaplasia of the epithelium, then dysplasia, and nothing further", "Angiogenesis within the tissue, then invasion, and nothing further", "Accumulation of mutations, then genomic instability, then cancer"], a:3, r:"Failure of DNA repair can cause accumulation of mutations, genomic instability and cancer development. (Sec. II)"},
      {q:"In Figure No.1, normal cells differ from cancer cells in that normal cells:", lvl:1, opts:["Divide only when growth factors are present", "Divide whether or not growth factors are present", "Never divide in culture", "Require two growth factors to divide"], a:0, r:"Normal cells divide if there are growth factors and do not divide if there are none; cancer cells divide with or without growth factors. (Sec. II)"},
      {q:"Carcinogenesis results from:", lvl:1, opts:["A single fully transforming mutation acting entirely on its own in one cell", "Loss of one whole chromosome from the dividing cell", "A reversible metabolic switch in the affected tissue", "Accumulation of complementary mutations in a stepwise fashion over time"], a:3, r:"Carcinogenesis results from accumulation of complementary mutations in a stepwise fashion over time, which is why it takes years. (Sec. III)"},
      {q:"A driver mutation is one that:", lvl:1, opts:["Contributes to acquisition of cancer hallmarks", "Has no phenotypic consequence for the cell", "Occurs only after distant metastasis has taken place", "Is always inherited through the germline"], a:0, r:"Mutations that contribute to acquisition of cancer hallmarks are referred to as driver mutations. (Sec. III)"},
      {q:"The initiating mutation is defined as:", lvl:2, opts:["The first driver mutation, maintained in all cells of the subsequent cancer", "The last mutation acquired before the tumour metastasizes", "Any passenger mutation that happens to be present at the time of the diagnosis", "A mutation found only in the surrounding tumour stroma"], a:0, r:"The initiating mutation is the first driver mutation that starts a cell on the path to malignancy, maintained in all cells of the subsequent cancer. {BK} (Sec. III)"},
      {q:"Why must an initiated cell acquire additional driver mutations?", lvl:2, opts:["Because the first mutation is always repaired", "Because driver mutations are always silent", "Because no single mutation appears to be fully transforming", "Because passenger mutations are removed first"], a:2, r:"Since no single mutation appears to be fully transforming, the initiated cell must acquire additional driver mutations to develop into a cancer. {BK} (Sec. III)"},
      {q:"Passenger mutations are:", lvl:1, opts:["Mutations with no phenotypic consequence, and they are more common", "Mutations that are the rarest class of all those found in cancer", "Mutations that are always the very first to occur in the cell", "Mutations that are confined entirely to the known tumor suppressor genes"], a:0, r:"Passenger mutations have **no phenotypic consequence** and are **more common** than driver mutations. {BK} (Sec. III)"},
      {q:"By the time a cell has gained all its driver mutations, it often carries:", lvl:2, opts:["Exactly two passenger mutations and no more", "No passenger mutations at all in its genome", "Hundreds or thousands of passenger mutations", "More driver mutations than passenger mutations"], a:2, r:"By the time a cell gains all driver mutations for malignancy, it often has hundreds or thousands of passenger mutations. {BK} (Sec. III)"},
      {q:"Loss of function mutations in genes that maintain genomic integrity are described as:", lvl:2, opts:["A common early step in carcinogenesis", "A late event occurring only after metastasis", "Irrelevant to mutation frequency", "Protective against further mutation"], a:0, r:"Loss of function mutation in genes that maintain genomic integrity appear to be a common early step. {BK} (Sec. III)"},
      {q:"Mutations that interfere with the host immune response or alter stromal interaction are, by convention:", lvl:3, opts:["Not classified as driver mutations", "Classified as initiating mutations", "Classified as passenger mutations only", "Classified as germline mutations"], a:0, r:"By convention these are not classified as driver mutations, since that term is restricted to genes influencing tumor cells in a **cell-intrinsic** manner. {BK} (Sec. III)"},
      {q:"Tumors evolve genetically during outgrowth and progression under the pressure of:", lvl:1, opts:["Lamarckian inheritance", "Random genetic drift alone", "Mendelian segregation", "Darwinian selection"], a:3, r:"Tumors evolve genetically during their outgrowth and progression under the pressure of Darwinian selection. (Sec. III)"},
      {q:"After a cancer responds to Drug A and then relapses, giving Drug A again is likely to fail because:", lvl:3, opts:["The drug molecule has been chemically degraded during its storage", "The tumour has simply shrunk to below the limit of radiological detection on scanning", "The responsive cells have already been eliminated, leaving resistant survivors", "The patient has developed an allergic reaction to the drug itself"], a:2, r:"The cells responsive to the drug have been eliminated, leaving behind cells able to resist it, so increasing the dose of Drug A will not be effective. (Sec. III)"},
      {q:"Epigenetic alterations relevant to cancer include:", lvl:1, opts:["Inherited point mutations and nothing else", "Chromosomal translocations and nothing else", "Diet, smoking, alcohol and nutritional status", "Telomere length at the chromosome ends and nothing else"], a:2, r:"Epigenetics means outside of genetics, the environmental factors: diet, smoking, alcohol and the nutritional status of the patient. (Sec. III)"},
      {q:"In Case 1, the patient was:", lvl:1, opts:["A 64-year-old man with lung cancer", "A 12-year-old child with leukemia", "A 34-year-old woman with breast cancer", "A 50-year-old woman with colon cancer"], a:2, r:"Case 1 is a **34-year-old woman with breast cancer**. (Sec. IV)"},
      {q:"In Case 1, malignant cells still confined within the mammary duct would be called:", lvl:2, opts:["Invasive ductal carcinoma", "Lobular carcinoma", "Intraductal carcinoma", "Fibroadenoma"], a:2, r:"When cells are still within the duct this is called intraductal carcinoma; once they extend outside the duct it is invasive ductal carcinoma. (Sec. IV)"},
      {q:"The Case 1 microscopic picture is typical of:", lvl:2, opts:["Fibroadenoma", "Normal breast lobules", "Invasive ductal carcinoma", "Fat necrosis"], a:2, r:"No normal breast tissue is seen; malignant cells fill the ducts and spread beyond them, a typical picture of invasive ductal carcinoma. (Sec. IV)"},
      {q:"On immunohistochemistry, a positive estrogen receptor result appears as:", lvl:1, opts:["Bright green cytoplasm", "Dark brown nuclei", "Red cell membranes", "Blue nucleoli only"], a:1, r:"The result shows dark brown nuclei, indicating a positive result. (Sec. IV)"},
      {q:"An ER-positive and PR-positive breast tumour:", lvl:2, opts:["Cannot respond to any circulating hormone at all", "Grows only in the complete absence of estrogen", "Is by definition a benign proliferative lesion of the breast lobules and of the ducts", "Is responsive to estrogen stimulation, which acts as a growth-promoting stimulus"], a:3, r:"Receptor positivity means the tumor cells are **responsive to estrogen stimulation**, and both estrogen and progesterone act as growth stimuli. (Sec. IV)"},
      {q:"ER-negative and PR-negative tumour cells:", lvl:2, opts:["Cannot proliferate at all in the absence of hormone", "Always respond well to any form of hormonal therapy", "Can still grow without estrogen and progesterone", "Are always well differentiated on histological grading"], a:2, r:"These cells do not require estrogen or progesterone to proliferate and will continue to grow independently. (Sec. IV)"},
      {q:"How many fundamental changes in cell physiology make up the hallmarks of cancer?", lvl:1, opts:["Four", "Six", "Eight", "Ten"], a:2, r:"There are `8` fundamental changes in cell physiology. (Sec. V)"},
      {q:"The hallmarks may be accelerated by:", lvl:2, opts:["Hypocalcemia and a normocytic normochromic anaemia", "Vitamin excess together with chronic systemic dehydration", "Systemic hypothermia with a metabolic acidosis", "Genomic instability and cancer-promoting inflammation"], a:3, r:"These hallmarks may be accelerated by genomic instability and by cancer-promoting inflammation. (Sec. V)"},
      {q:"Self-sufficiency in growth signals is usually due to:", lvl:1, opts:["Tumor suppressor gene activation", "Oncogene activation", "Telomere lengthening alone", "Loss of the basement membrane"], a:1, r:"Tumors have the capacity to proliferate without external stimuli, usually due to oncogene activation. {BK} (Sec. V)"},
      {q:"Insensitivity to growth-inhibitory signals is typically caused by:", lvl:2, opts:["Inactivation of tumor suppressor genes encoding growth-inhibitory components", "Amplification of the genes encoding growth factors and their surface receptors", "Reactivation of telomerase in the somatic cell", "Loss of the mitochondrial DNA from the cell"], a:0, r:"It is typically caused by inactivation of tumor suppressor genes that encode components of growth-inhibitory pathways. {BK} (Sec. V)"},
      {q:"The metabolic switch in tumour cells is to:", lvl:1, opts:["Pure oxidative phosphorylation", "Beta-oxidation of fatty acids only", "Ketogenesis", "Aerobic glycolysis, the Warburg effect"], a:3, r:"Tumor cells frequently switch to **aerobic glycolysis, the Warburg effect**, which enables synthesis of macromolecules and organelles for rapid growth. {BK} (Sec. V)"},
      {q:"Why do tumour cells cope better than normal cells in a poorly perfused area?", lvl:3, opts:["They can survive without any energy production", "They switch to glycolysis and keep producing energy in low oxygen", "They increase their oxidative phosphorylation capacity", "They stop dividing until perfusion is restored"], a:1, r:"Most normal cells rely mainly on oxidative phosphorylation, while tumor cells adapt by switching to glycolysis, allowing them to keep producing energy even in low-oxygen environments. {OT} (Sec. V)"},
      {q:"Blood supply from capillaries can reach a distance of only about:", lvl:2, opts:["`1` to `2` cm", "`10` to `20` mm", "`1` to `2` mm", "`5` to `10` cm"], a:2, r:"The blood supply from capillaries can only reach about `1` to `2` mm. {OT} (Sec. V)"},
      {q:"Normal cells can divide only about how many times before stopping?", lvl:1, opts:["`60` to `70` times", "`10` to `20` times", "`200` to `300` times", "Indefinitely"], a:0, r:"Normal cells can only divide around **`60` to `70` times**, a limit set by the telomeres. (Sec. V and XXI)"},
      {q:"Limitless replicative potential permits tumor cells to avoid:", lvl:2, opts:["Cellular senescence and mitotic catastrophe", "Sustained angiogenesis and local invasion", "Programmed cell death and coagulative necrosis", "Both mitotic and meiotic cell division"], a:0, r:"It is a stem cell-like property that permits tumor cells to avoid cellular senescence and mitotic catastrophe. {BK} (Sec. V)"},
      {q:"A tumour that outgrows its vascular supply will:", lvl:2, opts:["Undergo necrosis", "Continue growing indefinitely", "Become benign", "Revert to normal epithelium"], a:0, r:"As the tumor grows it needs blood supply; otherwise it will undergo necrosis. (Sec. V)"},
      {q:"According to the trans, the strongest evidence of malignancy is:", lvl:1, opts:["Local invasion", "Pleomorphism", "A high mitotic rate", "Metastasis"], a:3, r:"Metastasis is the strongest evidence of malignancy, and **invasion is the second strongest**. (Sec. V)"},
      {q:"Cancer cells can be recognized by the immune system because they display:", lvl:2, opts:["Only the normal self antigens of that tissue type", "Abnormal antigens such as a mutated oncoprotein", "No surface proteins of any kind on the membrane", "Bacterial lipopolysaccharide bound to the surface"], a:1, r:"Innate and adaptive immune cells can recognise and eliminate cells displaying abnormal antigens, for example a mutated oncoprotein. {BK} (Sec. V)"},
      {q:"Oncogenes are defined as:", lvl:1, opts:["Normal genes that inhibit growth and apply the brakes", "Mutated or overexpressed proto-oncogenes driving uncontrolled growth", "Genes encoding the enzymes of DNA mismatch repair within the cell nucleus", "Genes encoding structural collagen of the matrix"], a:1, r:"Oncogenes are mutated or overexpressed proto-oncogenes driving uncontrolled growth. (Sec. VI)"},
      {q:"Oncoproteins differ from their normal counterparts mainly in that they are:", lvl:2, opts:["Usually constitutively active", "Always catalytically dead", "Secreted rather than intracellular", "Shorter by half"], a:0, r:"Oncogenes may encode oncoproteins with similar functions to their normal counterpart but usually constitutively active. (Sec. VI)"},
      {q:"Proto-oncogenes may encode all of the following EXCEPT:", lvl:2, opts:["Growth factor receptors", "Signal transducers", "DNA mismatch repair enzymes", "Transcription factors or cell cycle components"], a:2, r:"The trans lists growth factor receptors, signal transducers, and transcription factors or cell cycle components; mismatch repair belongs to the DNA repair class. (Sec. VI)"},
      {q:"Most growth factors act on another cell bearing the appropriate receptor. This is:", lvl:1, opts:["A paracrine effect", "An autocrine effect", "An endocrine effect only", "An intracrine effect"], a:0, r:"Most growth factors are made by one cell type and act on another cell with the appropriate growth factor receptor, the paracrine effect. (Sec. VII)"},
      {q:"Doc Roman's example of a growth factor acting in paracrine fashion is:", lvl:1, opts:["Insulin lowering blood glucose", "TSH stimulating the thyroid gland to grow", "Cortisol suppressing inflammation", "Aldosterone retaining sodium"], a:1, r:"When TSH stimulates the thyroid it causes the thyroid gland to grow, which is an example of a growth factor. (Sec. VII)"},
      {q:"In autocrine signaling:", lvl:1, opts:["One cell signals a distant organ by the bloodstream", "A nerve terminal releases a neurotransmitter", "The cell produces a signal that acts on itself through its own receptor", "Two adjacent cells exchange ions through gap junctions"], a:2, r:"The cell produces its own signal, receives it through its own receptor, and stimulates itself to grow or function. (Sec. VII)"},
      {q:"Why would a thyroid carcinoma continue to grow after the pituitary is removed?", lvl:3, opts:["It becomes dependent instead on steroids made by the adrenal cortex", "It switches entirely to anaerobic metabolism of glucose", "It loses all of its surface growth factor receptors", "It produces its own growth hormones through an autocrine loop"], a:3, r:"Even if you remove the pituitary the thyroid cancer will still grow, because it is not dependent on the pituitary and produces its own growth hormones. {OT} (Sec. VII)"},
      {q:"Gliomas characteristically express:", lvl:2, opts:["Both insulin and the insulin receptor", "Both PDGF and the PDGF receptor", "Neither growth factor nor receptor", "Only the EGF receptor"], a:1, r:"Gliomas express both platelet-derived growth factor (PDGF) and the PDGF receptor. (Sec. VII)"},
      {q:"Many sarcomas overexpress:", lvl:2, opts:["TGF-alpha and its receptor EGFR", "Insulin-like growth factor only", "Erythropoietin and its receptor", "Thyroid-stimulating hormone"], a:0, r:"Many sarcomas overexpress transforming growth factor-alpha and its receptor, the epidermal growth factor receptor. (Sec. VII)"},
      {q:"A receptor tyrosine kinase consists of:", lvl:1, opts:["Two extracellular domains with no cytoplasmic tail at all", "A nuclear DNA-binding domain and nothing else besides", "An extracellular growth factor-binding domain and a cytoplasmic tyrosine kinase domain", "A cytoplasmic GTPase domain acting entirely on its own without any kind of membrane anchor"], a:2, r:"It is a transmembrane protein with an extracellular growth factor-binding domain and a cytoplasmic tyrosine kinase domain. (Sec. VIII)"},
      {q:"In Figure No.5, receptor activation requires:", lvl:2, opts:["Proteolytic cleavage of the extracellular ligand-binding domain", "Ligand binding followed by dimerization and phosphorylation of tyrosine residues", "Internalisation of the whole receptor into the cell nucleus", "Binding of an intracellular second messenger to the ligand at the outer cell membrane"], a:1, r:"The activated dimer mechanism follows ligand binding, dimerization and activation, with phosphorylation of tyrosine residues and downstream signaling. (Sec. VIII)"},
      {q:"Receptor tyrosine kinases are constitutively activated in tumors by:", lvl:2, opts:["Point mutations, gene rearrangements and gene amplifications", "Methylation of the promoter and nothing besides", "Progressive shortening of the telomeres at the ends of the chromosomes", "Loss of the surrounding extracellular matrix"], a:0, r:"Receptor tyrosine kinases are constitutively activated in tumors by multiple mechanisms: point mutations, gene rearrangements, and gene amplifications. (Sec. VIII)"},
      {q:"In the Robbins note, GTPase-activating proteins (GAPs) act as brakes on:", lvl:2, opts:["PI3K activation", "RAS activation", "MYC transcription", "Telomerase activity"], a:1, r:"GAPs act as brakes on RAS activation, and PTEN serves the same function for PI3K. {BK} (Sec. VIII)"},
      {q:"PTEN acts as a brake on:", lvl:2, opts:["RAS", "MYC", "CDK1", "PI3K"], a:3, r:"Phosphatase and tensin homologue (PTEN) serves the same function for PI3K as GAPs do for RAS. {BK} (Sec. VIII)"},
      {q:"Mutation of RAF is present in what proportion of hairy cell leukemias?", lvl:2, opts:["`30` per cent", "`50` per cent", "`100` per cent", "`10` per cent"], a:2, r:"Mutation of RAF is present in `100` per cent of hairy cell leukemias. (Sec. VIII)"},
      {q:"Mutation of PI3K is seen in about what proportion of breast carcinomas?", lvl:2, opts:["`100` per cent", "`30` per cent", "`5` per cent", "`70` per cent"], a:1, r:"Mutation of PI3K is seen in about `30` per cent of breast carcinomas. (Sec. VIII)"},
      {q:"Mutation of the NF1 gene is seen in:", lvl:1, opts:["Hairy cell leukemia", "Burkitt lymphoma", "Familial neurofibromatosis type 1", "Chronic myeloid leukemia"], a:2, r:"Mutation of the NF1 gene is seen in familial neurofibromatosis type 1. (Sec. VIII)"},
      {q:"mTOR stands for:", lvl:1, opts:["Mammalian target of rapamycin", "Mitochondrial transcription of RNA", "Membrane tyrosine oxidoreductase", "Multiple tumor oncogene receptor"], a:0, r:"**mTOR: mammalian target of rapamycin.** {BK} (Sec. VIII)"},
      {q:"MAPK stands for:", lvl:1, opts:["Membrane-associated protein kinase", "Metabolic adaptor protein kinase", "Mitotic arrest protein kinase", "Mitogen-activated protein kinase"], a:3, r:"**MAPK: mitogen-activated protein kinase.** {BK} (Sec. VIII)"},
      {q:"In Table.1, PDGFB is activated by overexpression and is associated with:", lvl:2, opts:["Astrocytoma", "Breast carcinoma", "Neuroblastoma", "Burkitt lymphoma"], a:0, r:"PDGFB, overexpression, astrocytoma. {BK} (Sec. VIII)"},
      {q:"In Table.1, ERBB2 (HER2) is activated by amplification and is associated with:", lvl:2, opts:["Adenocarcinoma of lung", "Uveal melanoma", "Breast carcinoma", "Paraganglioma"], a:2, r:"ERBB2 (HER2), amplification, breast carcinoma. {BK} (Sec. VIII)"},
      {q:"In Table.1, ERBB1 (EGFR) is activated by mutation and is associated with:", lvl:2, opts:["Adenocarcinoma of lung", "Breast carcinoma", "Gastrointestinal stromal tumor", "Mantle cell lymphoma"], a:0, r:"**ERBB1 (EGFR), mutation, adenocarcinoma of lung.** {BK} (Sec. VIII)"},
      {q:"In Table.1, KRAS point mutations are associated with tumours of the:", lvl:2, opts:["Bladder and kidney", "Colon, lung and pancreas", "Skin and blood", "Uvea and retina"], a:1, r:"KRAS, point mutation, colon, lung and pancreatic tumors. {BK} (Sec. VIII)"},
      {q:"In Table.1, HRAS point mutations are associated with:", lvl:2, opts:["Colon and lung tumors", "Melanomas and hematologic malignancies", "Pituitary neuroendocrine tumors", "Bladder and kidney tumors"], a:3, r:"**HRAS, point mutation, bladder and kidney tumors.** {BK} (Sec. VIII)"},
      {q:"In Table.1, NRAS point mutations are associated with:", lvl:2, opts:["Melanomas and hematologic malignancies", "Tumors of the colon and of the pancreas", "Tumors of the bladder and of the kidney", "Uveal melanoma of the choroidal layer"], a:0, r:"**NRAS, point mutation, melanomas and hematologic malignancies.** {BK} (Sec. VIII)"},
      {q:"In Table.1, the KIT ligand receptor is point-mutated in:", lvl:2, opts:["Burkitt lymphoma of the jaw occurring in African children", "Carcinoma of the breast and of the esophagus", "Gastrointestinal stromal tumors, seminomas and leukemias", "Neuroblastoma arising in the adrenal medulla"], a:2, r:"KIT, point mutation, gastrointestinal stromal tumors, seminomas, leukemias. {BK} (Sec. VIII)"},
      {q:"In Table.1, RET point mutations are associated with:", lvl:3, opts:["Mantle cell lymphoma and multiple myeloma arising in the plasma cells of the marrow", "Hepatocellular carcinoma and carcinoma of the thyroid", "Uveal melanoma and other endocrine neoplasms", "Multiple endocrine neoplasia 2A and 2B and familial medullary thyroid carcinomas"], a:3, r:"RET, point mutation, multiple endocrine neoplasia 2A and 2B, familial medullary thyroid carcinomas. {BK} (Sec. VIII)"},
      {q:"In Table.1, CDK4 amplification or point mutation is associated with:", lvl:2, opts:["Burkitt lymphoma and neuroblastoma", "Stomach and bladder cancer", "Glioblastoma, melanoma and sarcoma", "Thyroid cancer only"], a:2, r:"CDK4, amplification or point mutation, glioblastoma, melanoma, sarcoma. {BK} (Sec. VIII)"},
      {q:"In Table.1, CCND1 (cyclin D1) translocation is associated with:", lvl:2, opts:["Breast and esophageal cancers", "Mantle cell lymphoma and multiple myeloma", "Astrocytoma", "Neuroblastoma"], a:1, r:"CCND1 (cyclin D1), translocation, mantle cell lymphoma, multiple myeloma; amplification instead gives breast and esophageal cancers. {BK} (Sec. VIII)"},
      {q:"The therapeutic effectiveness of kinase inhibitors proves that:", lvl:2, opts:["Cancer is not a genetic disease", "Growth factors are irrelevant to tumour growth", "All tumours are hormone dependent", "Mutated receptor tyrosine kinases are important in cancer"], a:3, r:"The importance of mutated receptor tyrosine kinases has been proven by the therapeutic effectiveness of agents that inhibit their enzymatic activities. (Sec. VIII)"},
      {q:"Besides blocking growth, HER2 inhibitors also:", lvl:2, opts:["Induce apoptosis and tumor regression", "Increase angiogenesis", "Promote telomerase activity", "Enhance metastasis"], a:0, r:"These inhibitors not only block tumor growth but also induce apoptosis and tumor regression. (Sec. VIII)"},
      {q:"Why may kinase inhibitors fail in advanced cancer?", lvl:3, opts:["The drug cannot cross the cell membrane", "Tumour cells acquire other mutations that sidestep the drug", "The receptor disappears entirely", "The patient becomes immune to the antibody"], a:1, r:"Tumor cells that withstand therapy typically have acquired other mutations that sidestep the effects of the drug. (Sec. VIII)"},
      {q:"The most common oncogenic aberration in human tumors is:", lvl:1, opts:["Amplification of MYC", "Point mutation of the RAS gene", "Deletion of RB", "Translocation of BCL-2"], a:1, r:"Point mutations of the RAS gene are collectively the most common oncogenic aberration in human tumors. (Sec. IX)"},
      {q:"The RAS gene family comprises:", lvl:1, opts:["H-RAS, K-RAS and N-RAS", "A-RAS, B-RAS and C-RAS", "RAS1 through RAS5", "RAS-alpha and RAS-beta only"], a:0, r:"RAS genes are a family of genes, H-RAS, K-RAS and N-RAS. (Sec. IX)"},
      {q:"Normal RAS proteins function as:", lvl:1, opts:["Transcription factors binding DNA directly", "Structural components of the cytoskeleton", "Membrane ion channels", "Molecular on and off switches for cell signaling"], a:3, r:"In their normal state these proteins function as an on and off switch for cell signaling pathways. (Sec. IX)"},
      {q:"Mutated RAS is harmful because the protein:", lvl:2, opts:["Can no longer hydrolyze GTP back to GDP, so it stays permanently on", "Can no longer bind GTP or GDP at the nucleotide pocket", "Is degraded almost immediately after it has been synthesised", "Translocates into the cell nucleus and acts there as a transcription factor"], a:0, r:"The mutated protein can no longer hydrolyze GTP back to GDP, so it stays locked in the ON GTP-bound state permanently. (Sec. IX)"},
      {q:"RAS mutations are found in roughly what proportion of all human tumors?", lvl:2, opts:["`5` per cent", "`20` per cent", "`50` per cent", "`80` per cent"], a:1, r:"RAS is found in roughly `20` per cent of all human tumors, even more often in cancers like pancreatic adenocarcinoma. (Sec. IX)"},
      {q:"In the car analogy, the proto-oncogene corresponds to:", lvl:1, opts:["The accelerator stuck on", "The normal accelerator", "The brakes", "The failed brakes"], a:1, r:"Proto-oncogene is the normal accelerator; the oncogene is the accelerator stuck ON. (Sec. IX)"},
      {q:"A non-receptor tyrosine kinase is located:", lvl:1, opts:["Within the cell membrane itself as a transmembrane protein", "Outside the cell within the extracellular matrix", "In the cytoplasm or nucleus, not in the cell membrane", "Inside the matrix compartment of the mitochondrion"], a:2, r:"It is a tyrosine kinase in cytoplasm or nucleus and not in the cell membrane. (Sec. X)"},
      {q:"Non-receptor tyrosine kinases are usually activated by:", lvl:2, opts:["Deletion of the promoter region of the gene", "Progressive shortening of the chromosome telomeres", "Chromosomal translocation or rearrangement creating fusion genes", "Loss of the extracellular ligand-binding domain from the surface receptor"], a:2, r:"Mutations are usually chromosomal translocations or rearrangements that create fusion genes encoding constitutively active tyrosine kinases. {BK} (Sec. X)"},
      {q:"The nonreceptor tyrosine kinase activated by point mutation of its negative autoregulatory domain is:", lvl:2, opts:["ABL", "BRAF", "KIT", "JAK2"], a:3, r:"An example of this mutation is found in the nonreceptor tyrosine kinase JAK2. {BK} (Sec. X)"},
      {q:"In chronic myeloid leukemia, the ABL gene is translocated:", lvl:1, opts:["From chromosome 22 to chromosome 9", "From chromosome 8 to chromosome 14", "From chromosome 9 to chromosome 22", "From chromosome 14 to chromosome 18"], a:2, r:"The ABL gene is translocated from its normal location on chromosome 9 to chromosome 22. (Sec. X)"},
      {q:"The chimeric protein formed in CML is:", lvl:1, opts:["MYC::IG with increased transcription", "BCR::ABL with constitutive tyrosine kinase activity", "BCL-2::IGH with anti-apoptotic activity", "PML::RARA with blocked differentiation"], a:1, r:"ABL fuses with the BCR gene, resulting in a chimeric BCR::ABL protein with constitutive tyrosine kinase activity. (Sec. X)"},
      {q:"The most important contribution of the BCR moiety is to:", lvl:3, opts:["Promote self-association of BCR-ABL, unleashing ABL kinase activity", "Target the whole fusion protein into the nucleus of the cell", "Block the degradation of the ABL kinase by the ubiquitin proteasome system", "Add a lipid membrane anchor to the ABL kinase domain"], a:0, r:"The most important contribution of the BCR moiety is to promote self-association of BCR-ABL, which appears to be sufficient to unleash the tyrosine kinase activity of ABL. {BK} (Sec. X)"},
      {q:"Which drugs revolutionized the treatment of CML?", lvl:1, opts:["Trastuzumab, pertuzumab and lapatinib", "Rituximab, bortezomib and lenalidomide", "Imatinib, dasatinib and nilotinib", "Cisplatin, etoposide and bleomycin"], a:2, r:"Treatment of CML has been revolutionized by BCR-ABL kinase inhibitors: **imatinib (Gleevec), dasatinib (Sprycel) and nilotinib (Tasigna)**. (Sec. X)"},
      {q:"In Figure No.7, Burkitt lymphoma arises from a translocation between chromosomes:", lvl:2, opts:["8 and 14", "9 and 22", "14 and 18", "15 and 17"], a:0, r:"In Burkitt lymphoma chromosomes 8 and 14 break and MYC moves beside the IG gene on der 14, giving increased MYC protein. (Sec. X)"},
      {q:"Transcription factors control gene activity by:", lvl:1, opts:["Phosphorylating membrane receptors", "Binding to DNA and regulating gene expression", "Degrading messenger RNA", "Transporting glucose into the cell"], a:1, r:"Transcription factors are proteins that control gene activity by binding to DNA and regulating gene expression. (Sec. XI)"},
      {q:"Which protooncogene is most often dysregulated in cancer?", lvl:1, opts:["MYB", "MYC", "JUN", "REL"], a:1, r:"The **MYC protooncogene** is **most often dysregulated in cancer**. (Sec. XI)"},
      {q:"MYC is expressed in:", lvl:1, opts:["Only cells of the lymphoid lineage", "Virtually all eukaryotic cells", "Only the hepatocytes of the liver", "Only tissue of embryonic origin"], a:1, r:"MYC is **expressed in virtually all eukaryotic cells**. (Sec. XII)"},
      {q:"MYC contributes to immortality by upregulating:", lvl:2, opts:["E-cadherin", "PTEN", "p21", "Telomerase"], a:3, r:"MYC **upregulates expression of telomerase**, one of several factors contributing to the endless replicative capacity of cancer cells. {BK} (Sec. XII)"},
      {q:"The fastest-growing human tumors, with the highest MYC levels, include:", lvl:2, opts:["Basal cell carcinoma", "Meningioma", "Burkitt lymphoma", "Lipoma"], a:2, r:"The fastest-growing human tumors, such as Burkitt lymphoma, are those with the highest levels of MYC. {BK} (Sec. XII)"},
      {q:"MYC can reprogram somatic cells into:", lvl:2, opts:["Terminally differentiated neurons", "Pluripotent stem cells", "Senescent fibroblasts", "Apoptotic bodies"], a:1, r:"MYC can reprogram somatic cells into pluripotent stem cells, which has led to suspicions it contributes to cancer cell stemness. {BK} (Sec. XII)"},
      {q:"MYC is deregulated in Burkitt lymphoma by:", lvl:1, opts:["Amplification", "Translocation", "Point mutation", "Promoter deletion"], a:1, r:"MYC is deregulated by translocation in Burkitt lymphoma and by amplification in cancers of the breast, colon and lung. (Sec. XII)"},
      {q:"Which upstream pathway elevates MYC in colon carcinoma?", lvl:2, opts:["Hedgehog signaling", "Notch signaling", "Wnt signaling", "JAK/STAT signaling"], a:2, r:"**Wnt signaling (colon carcinoma)**, while Hedgehog signaling goes with medulloblastoma. (Sec. XII)"},
      {q:"Which upstream pathway elevates MYC in medulloblastoma?", lvl:2, opts:["Wnt signaling", "RAS/MAPK signaling", "Hedgehog signaling", "Notch signaling"], a:2, r:"**Hedgehog signaling (medulloblastoma).** (Sec. XII)"},
      {q:"Cyclin-dependent kinases are activated by:", lvl:1, opts:["Binding to CDK inhibitors", "Dephosphorylation by PTEN", "Binding to cyclins", "Cleavage by caspases"], a:2, r:"Cyclin-dependent kinases are activated by binding to cyclins. (Sec. XIII)"},
      {q:"CDK inhibitors exert what kind of control over the cell cycle?", lvl:1, opts:["Positive control", "No control", "Random control", "Negative control"], a:3, r:"CDK inhibitors silence these cyclins and exert a negative control over the cell cycle. (Sec. XIII)"},
      {q:"Expression of CDK inhibitors is downregulated by:", lvl:2, opts:["The sensors of DNA damage", "Activation of the p53 protein", "Mitogenic signaling pathways", "Signaling through TGF-beta"], a:2, r:"Expression of these inhibitors is downregulated by mitogenic signaling pathways, thus promoting progression of the cell cycle. (Sec. XIII)"},
      {q:"The two main cell cycle checkpoints named in the trans are:", lvl:1, opts:["G0/G1 and S/G2", "M/G1 and G1/G0", "S/M and G2/G1", "G1/S and G2/M"], a:3, r:"There are two main cell cycle checkpoints: the **G1/S transition** and the **G2/M transition**. (Sec. XIII)"},
      {q:"Gain of function mutations in D cyclin genes and CDK4:", lvl:2, opts:["Stop the cycle at the G2 to M transition checkpoint", "Trigger apoptosis directly through the intrinsic mitochondrial pathway", "Promote unregulated G1/S progression and function as an oncogene", "Lengthen the telomeres at the ends of the chromosomes"], a:2, r:"Gain of function mutations in D cyclin genes and CDK4 promote unregulated G1/S progression and thus function as an oncogene. (Sec. XIII)"},
      {q:"Which checkpoint is most commonly lost in cancer?", lvl:2, opts:["The G2-M checkpoint", "The G1-S checkpoint", "The M/G1 checkpoint", "The G0 exit checkpoint"], a:1, r:"The G1-S checkpoint is the one most commonly lost in cancer, since virtually all cancers carry genetic lesions that disable it. (Sec. XIII)"},
      {q:"In Figure No.8, CDK4 with D cyclins forms a complex that:", lvl:2, opts:["Dephosphorylates RB, which blocks the cycle at the restriction point", "Phosphorylates RB, letting the cell pass the G1 restriction point", "Cleaves the E2F transcription factor into inactive fragments", "Degrades the p53 protein through the ubiquitin proteasome"], a:1, r:"CDK4 and D cyclins form a complex that phosphorylates RB, allowing the cell to progress through the G1 restriction point. {BK} (Sec. XIII)"},
      {q:"p21 is induced by:", lvl:2, opts:["TGF-beta acting alone", "Cyclin D bound to CDK4", "The E2F transcription factor", "The tumor suppressor p53"], a:3, r:"**p21 is induced by tumor suppressor p53**, while p27 responds to growth suppressors such as TGF-beta. {BK} (Sec. XIII)"},
      {q:"p16/INK4a acts by:", lvl:2, opts:["Degrading the p53 protein through the proteasome", "Activating telomerase at the chromosome ends", "Phosphorylating the E2F transcription factor and releasing it from the RB pocket", "Binding cyclin D-CDK4 and promoting the inhibitory effects of RB"], a:3, r:"p16/INK4a binds to cyclin D-CDK4 and promotes the inhibitory effects of RB. {BK} (Sec. XIII)"},
      {q:"p14/ARF increases p53 levels by:", lvl:3, opts:["Phosphorylating p53 directly", "Inhibiting MDM2 activity", "Blocking p21 transcription", "Degrading cyclin E"], a:1, r:"p14/ARF increases p53 levels by inhibiting MDM2 activity. {BK} (Sec. XIII)"},
      {q:"Which CDK inhibitors can block several CDKs at once?", lvl:2, opts:["p21, p27 and p57", "p15, p16, p18 and p19", "p53 and RB", "E2F and MYC"], a:0, r:"p21, p27 and p57 can block several CDKs at once, while p15, p16, p18 and p19 specifically block Cyclin D-CDK4/6. (Sec. XIII)"},
      {q:"Cyclin B pairs with which CDK?", lvl:2, opts:["CDK2", "CDK1", "CDK4", "CDK6"], a:1, r:"The pairs are Cyclin D with CDK4/6, Cyclin E with CDK2, Cyclin A with CDK2, and Cyclin B with CDK1. (Sec. XIII)"},
      {q:"p16 (CDKN2A) can be mutated in families with:", lvl:2, opts:["Melanoma", "Retinoblastoma", "Wilms tumor", "Neurofibromatosis"], a:0, r:"p16 (CDKN2A) can be mutated in families with melanoma, and is frequently deleted or silenced in gliomas, carcinomas, sarcomas and leukemias. (Sec. XIII)"},
      {q:"In Figure No.9, the checkpoint occurring toward the end of G1 is the:", lvl:2, opts:["Cell growth checkpoint", "DNA synthesis checkpoint", "Mitosis checkpoint", "Spindle assembly checkpoint"], a:0, r:"The **cell growth checkpoint** occurs toward the end of growth phase 1 and checks whether the cell is big enough and has made the proteins for S phase. (Sec. XIII)"},
      {q:"If damage cannot be repaired at a checkpoint, the cell undergoes apoptosis or senescence primarily through:", lvl:2, opts:["RB-dependent mechanisms only", "MYC-dependent mechanisms", "Telomerase-dependent mechanisms", "p53-dependent mechanisms"], a:3, r:"If the damage cannot be repaired the cell undergoes apoptosis or senescence, **primarily through p53-dependent mechanisms**. (Sec. XIII)"},
      {q:"The centre of Figure No.10 is labelled:", lvl:2, opts:["Arrest at the restriction point", "Senescence and crisis", "Acceleration through checkpoints", "Apoptotic commitment"], a:2, r:"The result either way is **acceleration through checkpoints**: without working brakes cells no longer pause to check for damage. (Sec. XIII)"}
    ]},
/* M7.2 part k: quiz, exam block 2 (sections XIV-XXVI) */
    {key:"exam2", label:"Recall and Understanding (continued)", items:[
      {q:"The products of most tumor suppressor genes:", lvl:1, opts:["Drive proliferation forward", "Encode growth factors", "Apply brakes to cell proliferation", "Form the extracellular matrix"], a:2, r:"Whereas oncogenes drive the proliferation of cells, the products of most tumor suppressor genes apply brakes to cell proliferation. {BK} (Sec. XIV)"},
      {q:"Abnormalities in tumor suppressor genes lead to:", lvl:2, opts:["Failure of angiogenesis, so that the growing tumour can never be vascularised", "Failure of growth inhibition, a fundamental hallmark of carcinogenesis", "Excessive apoptosis of the transformed cell population", "Complete loss of the capacity to invade and metastasize"], a:1, r:"They lead to failure of growth inhibition, another fundamental hallmark of carcinogenesis. {BK} (Sec. XIV)"},
      {q:"Which pair of tumor suppressors is described as part of a network recognizing genotoxic stress?", lvl:2, opts:["APC and PTEN", "NF1 and NF2", "RB and p53", "BRCA1 and BRCA2"], a:2, r:"Many tumor suppressors, such as RB and p53, are part of a regulatory network that recognizes genotoxic, DNA-damaging, stress. (Sec. XIV)"},
      {q:"Knudson's two-hit hypothesis states that:", lvl:1, opts:["One allele of an oncogene must be activated", "Two oncogenes must be activated together", "Both alleles of a tumor suppressor must be inactivated", "Two tumor suppressors must be lost"], a:2, r:"Two hit hypothesis (Knudson): both alleles of a tumor suppressor must be inactivated. (Sec. XIV)"},
      {q:"Which gene is called the WNT signaling regulator linked to colorectal cancer?", lvl:1, opts:["APC", "PTEN", "NF1", "VHL"], a:0, r:"**APC** is the WNT signaling regulator, colorectal cancer, and the gatekeeper of colonic neoplasia. (Sec. XIV and XVI)"},
      {q:"In Figure No.11, NF2 encodes which protein?", lvl:2, opts:["Merlin", "Neurofibromin-1", "Patched", "Menin"], a:0, r:"NF2, Merlin, cytoskeletal stability and Hippo pathway signaling, giving neurofibromatosis type 2. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, the familial syndrome associated with PTCH is:", lvl:3, opts:["Cowden syndrome", "Peutz-Jeghers syndrome", "Li-Fraumeni syndrome", "Gorlin syndrome"], a:3, r:"PTCH, Patched, inhibitor of Hedgehog signaling, Gorlin syndrome with basal cell carcinoma and medulloblastoma. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, PTEN loss gives which familial syndrome?", lvl:3, opts:["Gorlin syndrome", "von Hippel-Lindau syndrome", "Peutz-Jeghers syndrome", "Cowden syndrome"], a:3, r:"PTEN, phosphatase and tensin homologue, inhibitor of PI3K/AKT signaling, Cowden syndrome. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, the familial syndrome associated with STK11 is:", lvl:3, opts:["Peutz-Jeghers syndrome", "Li-Fraumeni syndrome", "Cowden syndrome", "Familial gastric cancer"], a:0, r:"STK11, liver kinase B1 or LKB1, activator of the AMPK family, Peutz-Jeghers syndrome. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, VHL is an inhibitor of:", lvl:2, opts:["WNT signaling in the colonic epithelium", "Hedgehog signaling acting through the Patched surface receptor", "Hypoxia-induced transcription factors such as HIF1-alpha", "RAS/MAPK signaling downstream of the receptor"], a:2, r:"VHL, von Hippel-Lindau protein, inhibitor of hypoxia-induced transcription factors such as HIF1-alpha, giving renal cell carcinoma. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, CDH1 encodes:", lvl:2, opts:["Merlin", "Menin", "Patched", "E-cadherin"], a:3, r:"CDH1, E-cadherin, cell adhesion and inhibition of cell motility, familial gastric cancer. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, TP53 germline loss gives which familial syndrome?", lvl:2, opts:["Cowden syndrome", "Li-Fraumeni syndrome", "Gorlin syndrome", "Familial Wilms tumor"], a:1, r:"TP53, p53 protein, cell cycle arrest and apoptosis in response to DNA damage, Li-Fraumeni syndrome. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, BRCA1 and BRCA2 function in:", lvl:2, opts:["Mismatch repair of DNA in the nucleus", "Repair of double-stranded breaks in DNA", "Nucleotide excision repair after UV damage", "Base excision repair of oxidised bases"], a:1, r:"BRCA1 and BRCA2, repair of double-stranded breaks in DNA. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, MSH2, MLH1 and MSH6 function in:", lvl:2, opts:["Double-strand break repair", "Cell adhesion", "DNA mismatch repair", "Hedgehog signaling"], a:2, r:"MSH2, MLH1, MSH6, DNA mismatch repair, hereditary nonpolyposis colon carcinoma. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, SDHB and SDHD are involved in:", lvl:3, opts:["The TCA cycle and oxidative phosphorylation", "WNT signaling in the colonic crypt", "Cell adhesion and the inhibition of cell motility", "DNA mismatch repair in the nucleus"], a:0, r:"SDHB, SDHD, succinate dehydrogenase complex subunits B and D, TCA cycle, oxidative phosphorylation, giving familial paraganglioma and pheochromocytoma. {BK} (Sec. XIV)"},
      {q:"In Figure No.11, MEN1 encodes:", lvl:3, opts:["Merlin", "Patched", "Menin", "Neurofibromin-1"], a:2, r:"**MEN1, menin, transcription factor, multiple endocrine neoplasia-1.** {BK} (Sec. XIV)"},
      {q:"In Figure No.11, SMAD2 and SMAD4 are components of which pathway?", lvl:3, opts:["The WNT signaling pathway", "The Hedgehog pathway", "The TGF-beta signaling pathway", "The JAK/STAT pathway"], a:2, r:"SMAD2, SMAD4, component of the TGF-beta signaling pathway, repressors of MYC and CDK4, inducers of CDK inhibitor expression, giving juvenile polyposis. {BK} (Sec. XIV)"},
      {q:"RB is nicknamed:", lvl:1, opts:["The guardian of the genome", "The gatekeeper of colonic neoplasia", "The governor of proliferation", "The master metabolic regulator"], a:2, r:"RB is the **governor of proliferation**; TP53 is the guardian of the genome. (Sec. XV)"},
      {q:"RB is a primary regulator of the cell cycle, particularly preventing cells from entering:", lvl:1, opts:["G0", "M phase", "S phase", "G2"], a:2, r:"RB acts as a primary regulator of the cell cycle, **particularly preventing cells from entering the S-phase**. (Sec. XV)"},
      {q:"Active RB is in which phosphorylation state?", lvl:1, opts:["Hypophosphorylated", "Hyperphosphorylated", "Fully dephosphorylated and cleaved", "Ubiquitinated"], a:0, r:"When RB is in its active hypophosphorylated state it binds to and inhibits E2F transcription factors. (Sec. XV)"},
      {q:"Active RB binds and inhibits:", lvl:1, opts:["E2F transcription factors", "The MYC oncoprotein", "The p53 tumor suppressor", "Cyclin B when it is bound to CDK1"], a:0, r:"It binds to and inhibits E2F transcription factors, which are essential for cell growth. (Sec. XV)"},
      {q:"Hyperphosphorylation of RB leads to:", lvl:2, opts:["Permanent arrest of the cell cycle in G1 phase", "Release of E2F and progression to the G1-S transition", "Immediate apoptosis through the intrinsic mitochondrial pathway", "Progressive shortening of the chromosome telomeres"], a:1, r:"Once hyperphosphorylated, RB is inactivated, E2F is released, E2F induces the target genes, and the cell proceeds to the G1-S transition. (Sec. XV)"},
      {q:"RB function may be compromised in how many different ways, according to the trans?", lvl:1, opts:["Two", "Three", "Four", "One"], a:0, r:"Its function may be compromised in 2 different ways: loss of function mutations in both alleles, or a shift to the hyperphosphorylated state. (Sec. XV)"},
      {q:"In Figure No.12, growth inhibitors acting on the left side include:", lvl:2, opts:["EGF and PDGF", "TGF-beta and p53", "Insulin and IGF-1", "TNF and IL-1"], a:1, r:"On the left, growth inhibitors TGF-beta and p53 stimulate the CDK inhibitor p16, giving a G1-S transition block; on the right, growth factors EGF and PDGF activate the cyclin-CDK complexes. (Sec. XV)"},
      {q:"TP53 is nicknamed:", lvl:1, opts:["The governor of proliferation", "The guardian of the genome", "The gatekeeper of the colon", "The accelerator of the cycle"], a:1, r:"**TP53: guardian of the genome.** (Sec. XVI)"},
      {q:"TP53 is located on which chromosome band?", lvl:2, opts:["`17p13.1`", "`13q14`", "`9q34`", "`22q11`"], a:0, r:"Loss of function mutations in TP53 located on **chromosome `17p13.1`** are found in more than `50` per cent of cancers. (Sec. XVI)"},
      {q:"The locus `17p13.1` is read as:", lvl:2, opts:["Chromosome 17, long arm, region 1, band 3, sub-band 1", "Chromosome 17, short arm, region 1, band 3, sub-band 1", "Chromosome 1, short arm, region 7, band 1, sub-band 3", "Chromosome 7, short arm, region 1, band 3, sub-band 1"], a:1, r:"Read as chromosome 17, short or petite arm, region 1, band 3, sub-band 1. (Sec. XVI)"},
      {q:"TP53 loss of function mutations are found in what proportion of cancers?", lvl:1, opts:["About `10` per cent", "More than `50` per cent", "About `25` per cent", "About `90` per cent"], a:1, r:"They are found in **more than `50` per cent of cancers**, making TP53 the most frequently mutated gene in human cancers. (Sec. XVI)"},
      {q:"p53 thwarts neoplastic transformation by inducing all of the following EXCEPT:", lvl:2, opts:["Telomerase activation", "Transient cell cycle arrest", "Senescence", "Programmed cell death"], a:0, r:"p53 thwarts neoplastic transformation by inducing transient cell cycle arrest, senescence or programmed cell death. (Sec. XVI)"},
      {q:"In the discussion notes, who should stop a cell that has just suffered severe DNA damage from dividing?", lvl:1, opts:["RB", "p53", "MYC", "Cyclin D"], a:1, r:"Answer: p53, the guardian of the genome. (Sec. XVI)"},
      {q:"Would a cancer cell benefit more from a functional or a defective p53?", lvl:2, opts:["A functional p53", "Neither makes any difference", "A defective p53", "Both equally"], a:2, r:"Answer: defective p53. If you are the patient, you would want a functional p53. (Sec. XVI)"},
      {q:"With low p53 function, the consequence is that:", lvl:2, opts:["Apoptosis occurs far too readily in the damaged cell", "The cell cycle arrests permanently at the G1 to S checkpoint", "DNA damage goes unrepaired and driver mutations accumulate", "The telomeres at the chromosome ends become longer"], a:2, r:"With low p53 function, DNA damage goes unrepaired, driver mutations accumulate and the cell marches toward malignant transformation. (Sec. XVI)"},
      {q:"APC is specifically called:", lvl:1, opts:["The gatekeeper of colonic neoplasia", "The guardian of the genome", "The governor of proliferation", "The master of metabolism"], a:0, r:"APC: gatekeeper of colonic neoplasia. (Sec. XVI)"},
      {q:"The glucose hunger of tumors is exploited clinically by:", lvl:1, opts:["Plain radiography of the affected part", "Ultrasound elastography of the tumour mass", "PET scanning with F-fluorodeoxyglucose", "Bone marrow aspiration and trephine"], a:2, r:"The glucose hunger of tumors is used to visualize them via **positron emission tomography (PET) scanning** with **F-fluorodeoxyglucose**. (Sec. XVII)"},
      {q:"Aerobic glycolysis persists in cancer cells because of:", lvl:2, opts:["Complete loss of every one of the mitochondria from the tumour cell", "Absence of any glucose transporters at the membrane", "Excessive delivery of oxygen to the tumour tissue", "Action of oncogenes and loss of tumor suppressor gene function"], a:3, r:"Whereas aerobic glycolysis is tightly controlled in normal cells, it persists in cancer cells due to the action of oncogenes and the loss of tumor suppressor gene function. (Sec. XVII)"},
      {q:"PI3K and AKT signaling increases glycolysis by upregulating:", lvl:2, opts:["Pyruvate kinase acting entirely on its own", "Complex I of the mitochondrial respiratory chain", "The enzymes of mitochondrial fatty acid beta-oxidation", "Glucose transporters and multiple glycolytic enzymes"], a:3, r:"PI3K/AKT signaling upregulates the activity of glucose transporters and multiple glycolytic enzymes, increasing glycolysis. (Sec. XVII)"},
      {q:"Receptor tyrosine kinases phosphorylate and inhibit which enzyme, causing a buildup of glycolytic intermediates?", lvl:3, opts:["Pyruvate kinase", "Hexokinase", "Isocitrate dehydrogenase", "Glutaminase"], a:0, r:"Receptor tyrosine kinases phosphorylate and inhibit pyruvate kinase, causing a buildup of glycolytic intermediates used for synthesis of DNA, RNA and protein. (Sec. XVII)"},
      {q:"Glutaminase is required for:", lvl:2, opts:["Glucose transport across the membrane", "Lactate export", "Mitochondrial utilization of glutamine", "Telomere maintenance"], a:2, r:"Among the most important metabolic factors are multiple glycolytic enzymes and **glutaminase required for mitochondrial utilization of glutamine**. (Sec. XVII)"},
      {q:"Autophagy in normal cells is a response to:", lvl:1, opts:["Excess glucose delivered by the circulation", "Unusually high oxygen tension in the tissue", "An abnormally rapid rate of cell division in the tissue", "Nutrient deficiency or stresses such as hypoxia"], a:3, r:"In normal cells, in response to **nutrient deficiency or stresses such as hypoxia**, cells cannibalize their own organelles for energy production. (Sec. XVIII)"},
      {q:"Certain genes that promote autophagy are tumor suppressors, which suggests that:", lvl:3, opts:["Autophagy always kills tumour cells", "Loss of autophagy enhances tumor growth", "Autophagy is irrelevant to cancer", "Tumours cannot perform autophagy"], a:1, r:"Certain genes that promote autophagy are tumor suppressors, suggesting that loss of autophagy enhances tumor growth. (Sec. XVIII)"},
      {q:"Why may autophagy explain resistance to some chemotherapy?", lvl:3, opts:["It increases the overall rate of cell division so that the drug is diluted among the daughter cells of that cell", "It pumps the drug molecules back out of the cell across the membrane", "Tumour cells may use it to survive in times of stress, and those drugs kill actively dividing cells", "It directly repairs the DNA breaks that the drug has produced"], a:2, r:"Depending on the signal, tumor cells may also undergo autophagy, which enables them to survive in times of stress, explaining resistance to therapies that kill actively dividing cells. (Sec. XVIII)"},
      {q:"The Warburg effect is:", lvl:1, opts:["Preferential conversion of glucose to lactate even with adequate oxygen", "Conversion of lactate back into glucose within the hepatocytes of the liver", "Complete oxidation of glucose inside the mitochondrial matrix", "Use of ketone bodies in place of glucose as the main fuel"], a:0, r:"Cancer cells preferentially use glycolysis and produce lactate even in the presence of adequate oxygen, the Warburg effect, aerobic glycolysis. (Sec. XIX)"},
      {q:"Oncometabolism also involves increased activity of which pathway?", lvl:2, opts:["The pentose phosphate pathway", "The urea cycle", "Beta-oxidation only", "The electron transport chain only"], a:0, r:"Metabolic reprogramming involves the Warburg effect, **increased pentose phosphate pathway activity**, and modifications in glutaminolysis and fatty acid metabolism. (Sec. XIX)"},
      {q:"IDH normally converts isocitrate into:", lvl:1, opts:["Alpha-ketoglutarate", "Succinate", "Oxaloacetate of the Krebs cycle", "Citrate"], a:0, r:"It converts isocitrate into alpha-ketoglutarate, a critical intermediate in the cycle. (Sec. XIX)"},
      {q:"IDH1 and IDH2 generate which cofactor?", lvl:2, opts:["FADH2", "NADPH", "ATP", "Acetyl-CoA"], a:1, r:"This conversion generates NADPH by IDH and IDH2, or **NADH by IDH3**. (Sec. XIX)"},
      {q:"Mutated IDH acquires a new activity producing:", lvl:1, opts:["2-hydroxyglutarate", "Lactate from pyruvate", "Citrate from acetyl-CoA", "Succinate from fumarate"], a:0, r:"The mutated proteins lose their IDH function and acquire a new enzymatic activity that catalyzes the production of 2-hydroxyglutarate (2-HG). (Sec. XIX)"},
      {q:"2-HG acts as an inhibitor of enzymes that require which cofactor?", lvl:2, opts:["Alpha-ketoglutarate", "NADH", "Acetyl-CoA", "Pyridoxal phosphate"], a:0, r:"2-HG acts as an inhibitor of several enzymes that require alpha-ketoglutarate as a cofactor, among them members of the TET family including TET2. (Sec. XIX)"},
      {q:"TET stands for:", lvl:1, opts:["Tumor Epigenetic Transferase", "Ten-eleven Translocation", "Telomere Extension Target", "Transcription Elongation Terminator"], a:1, r:"The TET family refers to the Ten-eleven Translocation (TET) proteins, TET1, TET2 and TET3. (Sec. XIX)"},
      {q:"TET enzymes are involved in:", lvl:2, opts:["DNA mismatch repair", "Telomere elongation", "DNA demethylation", "Histone cleavage"], a:2, r:"TET enzymes are involved in DNA demethylation, with roles in embryonic development, cell differentiation and maintaining stem cells. (Sec. XIX)"},
      {q:"Loss of TET function leads ultimately to:", lvl:3, opts:["Abnormal DNA methylation and misexpression of cancer genes", "Complete loss of all gene expression in the affected tumour cell", "Immediate apoptosis of the affected cell line", "Progressive lengthening of the telomeres"], a:0, r:"Abnormal DNA methylation leads to misexpression of cancer genes which drives cellular transformation and oncogenesis. (Sec. XIX)"},
      {q:"Oncogenic IDH mutations occur in all of the following EXCEPT:", lvl:3, opts:["Cholangiocarcinoma", "Gliomas", "Basal cell carcinoma", "Acute myeloid leukemia"], a:2, r:"The trans lists cholangiocarcinoma, gliomas, acute myeloid leukemia, lymphomas and sarcomas. (Sec. XIX)"},
      {q:"According to Robbins, glioblastoma is classified as:", lvl:3, opts:["An IDH-wildtype diffuse astrocytic tumor", "An IDH-mutant astrocytoma of the brain", "An oligodendroglioma of the white matter", "A variant of medulloblastoma of the cerebellum"], a:0, r:"Glioblastoma is classified as an IDH-wildtype diffuse astrocytic tumor, while IDH-mutant tumors are classified as astrocytoma, IDH-mutant. {BK} (Sec. XIX)"},
      {q:"The extrinsic pathway of apoptosis is triggered by:", lvl:1, opts:["Absence of growth factors and survival signals", "Death receptors of the TNF receptor family such as FAS", "Permeabilization of the outer membrane of the mitochondrion", "Erosion of the telomeres at the chromosome ends"], a:1, r:"The extrinsic pathway, the death receptor pathway, is triggered by death receptors of the tumor necrosis factor receptor family such as FAS. (Sec. XX)"},
      {q:"The intrinsic pathway of apoptosis is triggered by:", lvl:1, opts:["Binding of FAS ligand", "Complement activation", "Absence of growth factors and DNA damage", "Antibody binding to the cell surface"], a:2, r:"The intrinsic, mitochondrial pathway is triggered by absence of growth factors and DNA damage. (Sec. XX)"},
      {q:"Which pathway is the primary arbitrator of life and death in cancer cells?", lvl:2, opts:["The intrinsic pathway", "The extrinsic pathway", "The complement pathway", "The autophagic pathway"], a:0, r:"The intrinsic pathway appears to be the primary arbitrator of life and death in cancer cells. (Sec. XX)"},
      {q:"The intrinsic pathway leads to release of which molecule from the mitochondrion?", lvl:1, opts:["Calcium only", "Cardiolipin", "Cytochrome c", "Ubiquinone"], a:2, r:"It leads to permeabilization of the mitochondrial outer membrane and release of molecules such as cytochrome c that initiate apoptosis. (Sec. XX)"},
      {q:"The pro-apoptotic members of the BCL-2 family named in the trans are:", lvl:1, opts:["BCL-2 and BCL-XL", "BAX and BAK", "FAS and TNF-R", "APAF-1 and XIAP"], a:1, r:"The balance is between pro-apoptotic BAX and BAK and **anti-apoptotic BCL-2 and BCL-XL**. (Sec. XX)"},
      {q:"Overexpression of BCL-2 gives:", lvl:1, opts:["Burkitt lymphoma", "Follicular lymphoma", "Mantle cell lymphoma", "Chronic myeloid leukemia"], a:1, r:"**Overexpression of BCL-2 gives follicular lymphoma.** (Sec. XX)"},
      {q:"Which two mechanisms of evading cell death does the trans name?", lvl:2, opts:["Telomerase reactivation together with stabilization of the HIF1-alpha transcription factor", "Loss of E-cadherin from the cell surface together with a gain of matrix metalloproteinases", "Amplification of the MYC oncogene together with a point mutation of the KRAS gene", "Loss of TP53 function and overexpression of anti-apoptotic BCL-2 family members"], a:3, r:"The mechanisms are **loss of TP53 function** and overexpression of anti-apoptotic members of the BCL-2 family. (Sec. XX)"},
      {q:"The three factors critical for tumour cell immortality are:", lvl:2, opts:["Evasion of senescence, evasion of mitotic crisis and capacity for self-renewal", "Sustained angiogenesis, local invasion and distant haematogenous metastasis", "Aerobic glycolysis, autophagy of organelles and oncometabolite production", "Loss of the MHC molecules, induction of regulatory T cells and cytokine secretion"], a:0, r:"The three factors are evasion of senescence, evasion of mitotic crisis and capacity for self-renewal. (Sec. XXI)"},
      {q:"Evasion of senescence is achieved mainly by:", lvl:2, opts:["Loss of p53", "Loss of E-cadherin", "Gain of HIF1-alpha", "Loss of BAX"], a:0, r:"Evasion of senescence: how? Loss of p53. Evasion of mitotic crisis follows loss of tumor suppressor genes. (Sec. XXI)"},
      {q:"The senescent state is associated with upregulation of:", lvl:2, opts:["MYC and cyclin D", "BCL-2 and BCL-XL", "p53 and INK4a/p16", "Telomerase and HIF1-alpha"], a:2, r:"The senescent state is associated with **upregulation of p53 and INK4a/p16**, believed to act by maintaining RB in a hypophosphorylated state. (Sec. XXI)"},
      {q:"Mitotic crisis has been ascribed to:", lvl:2, opts:["Progressive shortening of telomeres", "Loss of mitochondrial DNA", "Excess cyclin B", "Failure of the spindle assembly checkpoint only"], a:0, r:"Mitotic crisis has been ascribed to progressive shortening of telomeres. (Sec. XXI)"},
      {q:"The human telomere repeat sequence is:", lvl:1, opts:["TTAGGG", "CCCTAA only", "GATTACA", "AATAAA"], a:0, r:"Telomeres consist of repetitive DNA sequences like the human TTAGGG sequence. (Sec. XXI)"},
      {q:"Most somatic cells do not express:", lvl:1, opts:["p53", "RB", "Cyclin D", "Telomerase"], a:3, r:"**Most somatic cells do not express telomerase**, the enzyme responsible for the maintenance of telomeres. (Sec. XXI)"},
      {q:"When telomeric DNA is completely eroded, the result is:", lvl:2, opts:["Immediate telomerase activation", "Exposed double stranded DNA breaks", "Loss of the nuclear membrane", "Chromosome duplication"], a:1, r:"When telomeric DNA is completely eroded, **the exposed double stranded DNA breaks**. (Sec. XXI)"},
      {q:"If cells with eroded telomeres retain functional p53, they:", lvl:2, opts:["Immediately become malignant", "Arrest growth and may undergo apoptosis", "Reactivate telomerase", "Enter unlimited division"], a:1, r:"If the affected cells have functional p53 the cell arrests its growth and may undergo apoptosis. (Sec. XXI)"},
      {q:"The defining property of a stem cell division is that:", lvl:1, opts:["Both of the daughter cells go on to differentiate fully", "Neither one of the two daughter cells survives the division", "At least one of the two daughter cells remains a stem cell", "Division is always symmetric between the two daughters"], a:2, r:"Each time a stem cell divides at least one of the two daughter cells remains a stem cell. (Sec. XXI)"},
      {q:"Angiogenesis is controlled by:", lvl:1, opts:["Angiogenesis promoters acting entirely on their own", "The local tissue oxygen tension and nothing else besides", "A balance between angiogenesis promoters and inhibitors", "The host immune system acting on its own"], a:2, r:"Angiogenesis is controlled by a balance between angiogenesis promoters and inhibitors. (Sec. XXII)"},
      {q:"The angiogenic switch involves:", lvl:2, opts:["Complete loss of all vascular supply to the growing tumour", "Conversion of the feeding arteries of the tumour bed into the draining systemic veins", "Increased local production of angiogenic factors and loss of angiogenic inhibitors", "Reversal of the direction of blood flow within the tumour"], a:2, r:"The angiogenic switch involves increased local production of angiogenic factors and/or loss of angiogenic inhibitors. (Sec. XXII)"},
      {q:"The sources of angiogenic factors are:", lvl:2, opts:["Only the tumour cells of the growing mass", "Tumor cells, inflammatory cells and the ECM", "Only the platelets circulating in the blood", "Only the endothelial cells of the new vessels"], a:1, r:"Sources of these factors are tumor cells, inflammatory cells, and ECM. (Sec. XXII)"},
      {q:"Relative lack of oxygen stabilizes which transcription factor?", lvl:1, opts:["MYC protein", "p53 protein", "HIF1-alpha", "E2F factors"], a:2, r:"Relative lack of oxygen stabilizes HIF1-alpha, an oxygen-sensitive transcription factor. (Sec. XXII)"},
      {q:"Proteases influence angiogenesis by releasing which factor from the ECM?", lvl:2, opts:["VEGF only", "TGF-beta only", "bFGF", "Insulin"], a:2, r:"Proteases release bFGF, basic fibroblast growth factor, from the ECM, while others release anti-angiogenic factors. (Sec. XXII)"},
      {q:"Which two anti-angiogenic factors are named in the trans?", lvl:2, opts:["Thrombospondin and interferon", "Heparin and histamine", "Angiostatin and endostatin", "Collagen and laminin"], a:2, r:"Some proteases release anti-angiogenic factors such as angiostatin and endostatin. (Sec. XXII)"},
      {q:"Tumor cells invade the extracellular matrix, particularly which structure?", lvl:1, opts:["The basement membrane", "The periosteum", "The serosa only", "The epidermis only"], a:0, r:"Tumor cells invade the extracellular matrix (ECM), particularly the basement membrane. (Sec. XXIII)"},
      {q:"Which of the following is NOT one of the listed steps of invasion?", lvl:2, opts:["Loosening of tumor cell-cell interactions", "Degradation of the ECM", "Migration of tumor cells", "Telomerase reactivation"], a:3, r:"The listed steps are loosening of tumor cell-cell interactions, degradation of the ECM, attachment to remodeled ECM components, migration of tumor cells, and vascular dissemination. (Sec. XXIII)"},
      {q:"Vascular dissemination through the blood is specified in the trans for:", lvl:2, opts:["Epithelial tumors only", "Mesenchymal tumors", "Lymphoid tumors only", "Germ cell tumors only"], a:1, r:"Vascular dissemination occurs through the blood (mesenchymal tumors) or lymphatics. (Sec. XXIII)"},
      {q:"The compatibility of the target organ's microenvironment is called:", lvl:2, opts:["Fertile seed", "Favorable soil", "Tropic ground", "Permissive stroma"], a:1, r:"Tropism is influenced by adhesion molecules, chemokine receptors and compatibility of the target organ's microenvironment, the favorable soil. (Sec. XXIII)"},
      {q:"Why are the lungs and liver the commonest sites of metastasis?", lvl:2, opts:["They contain no immune cells capable of killing tumour cells", "They have the highest oxygen tension of any organ", "Their extensive capillary networks let circulating tumours lodge and grow", "They secrete far more circulating growth factors than any other organ in the body"], a:2, r:"This is due to their extensive capillary networks, which provide opportunities for circulating tumors to lodge and grow. (Sec. XXIII)"},
      {q:"According to Batch 2028, tumor cells spread:", lvl:2, opts:["In groups, so some survive even when others are killed", "Strictly as single cells detached from the primary", "Only through the lymphatic channels of the tissue", "Only after the primary tumour has been surgically removed"], a:0, r:"Tumor cells do not spread alone; they often spread in groups, so even if some are eliminated by macrophages or antibodies, others may survive and metastasize. (Sec. XXIII)"},
      {q:"Cannonball lesions in the lung are described as:", lvl:2, opts:["A single solitary primary tumour arising within the peripheral lung parenchyma", "Multiple rounded metastatic deposits aiding the diagnosis of lung cancer", "Cavitating tuberculous lesions in the upper lung fields", "Pleural plaques caused by previous asbestos exposure"], a:1, r:"The example shows cannonball lesions, which aid in the diagnosis of lung cancer, and metastasis is usually multiple. (Sec. XXIII)"},
      {q:"Which is NOT one of the listed mechanisms of immune evasion?", lvl:2, opts:["Loss or reduced expression of MHC molecules", "Overexpression of MHC class I molecules", "Induction of regulatory T cells", "Secretion of immunosuppressive factors"], a:1, r:"The mechanisms include loss or reduced expression of MHC molecules, not overexpression. (Sec. XXIV)"},
      {q:"In Figure No.25, overexpressed tyrosinase is an example of:", lvl:3, opts:["A mutated self protein", "A viral antigen", "A cancer-testis antigen", "An overexpressed self protein"], a:3, r:"The figure lists **overexpressed: tyrosinase** and aberrantly expressed: cancer-testis antigens (MAGE). (Sec. XXIV)"},
      {q:"In Figure No.25, HPV E6 and E7 proteins are an example of:", lvl:2, opts:["Mutated self proteins", "Overexpressed self proteins", "Normal self antigens", "Oncogenic virus antigens"], a:3, r:"Human papilloma virus E6, E7 proteins in cervical carcinoma; EBNA proteins in EBV-induced lymphoma are the oncogenic virus antigens. (Sec. XXIV)"},
      {q:"Cancer-enabling inflammation is said to resemble:", lvl:1, opts:["A healing surgical incision", "A wound that does not heal", "A resolving pneumonia", "A granuloma that calcifies"], a:1, r:"Infiltrating cancers may produce an inflammatory response that **resembles a wound that does not heal**. (Sec. XXV)"},
      {q:"Why should a chronic non-healing ulcer be biopsied at its edge?", lvl:2, opts:["To determine whether malignant cells are present", "To measure the depth of the ulcer", "To obtain the cleanest bacterial culture", "To avoid bleeding from the centre"], a:0, r:"A chronic, non-healing wound or ulcer may require a biopsy, particularly from the edge of the lesion, to determine whether malignant cells are present. (Sec. XXV)"},
      {q:"Which is NOT listed among the systemic manifestations of cancer?", lvl:2, opts:["Anemia", "Polycythemia", "Fatigue", "Bone pain"], a:1, r:"The trans lists anemia, fatigue, bone pain, frequent infections and other systemic symptoms depending on the tumor. (Sec. XXV)"},
      {q:"Which is NOT listed among what happens during cancer-enabling inflammation?", lvl:3, opts:["Release of factors that promote proliferation", "Inducing angiogenesis", "Evading immune destruction", "Restoration of growth suppressors"], a:3, r:"Inflammation causes **removal of growth suppressors**, not their restoration. (Sec. XXV)"}
    ]},
/* M7.2 part l: cases, pattern recognition, matching, summary tables */
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 52-year-old man with fatigue has a white cell count of `180` × 10^9/L with myeloid precursors at all stages. Cytogenetics shows a translocation between chromosomes 9 and 22. Which drug class is indicated?", lvl:3, opts:["An anti-HER2 antibody such as trastuzumab", "An aromatase inhibitor", "A BCL-2 inhibitor", "A BCR-ABL tyrosine kinase inhibitor such as imatinib"], a:3, r:"The `9;22` translocation gives **BCR::ABL** with constitutive kinase activity, treated with imatinib, dasatinib or nilotinib. (Sec. X)"},
      {q:"A breast carcinoma shows strong membranous staining for HER2 and amplification of ERBB2 on testing. What follows?", lvl:3, opts:["It will respond only to hormonal therapy given with an aromatase inhibitor", "It cannot be treated with any currently available targeted agent", "It should respond well to antibodies or drugs that inhibit HER2 activity", "It is by definition a benign proliferative lesion of the breast"], a:2, r:"Breast cancers with ERBB2 amplification and overexpression of HER2 respond well to antibodies or drugs that inhibit HER2 activity. (Sec. VIII)"},
      {q:"A patient with HER2-positive breast cancer responds to a HER2 inhibitor for a year, then progresses. The most likely explanation is:", lvl:3, opts:["The HER2 gene has been deleted from the genome", "Tumour cells have acquired other mutations that sidestep the drug", "The drug was given at too low a dose throughout", "The tumour has become hormone sensitive"], a:1, r:"Tumor cells that withstand therapy typically have acquired other mutations that sidestep the effects of the drug. (Sec. VIII)"},
      {q:"A pancreatic adenocarcinoma is sequenced and shows a point mutation in KRAS. What is the functional consequence?", lvl:3, opts:["The protein cannot hydrolyze GTP and is locked in the on state", "The protein can no longer bind any nucleotide", "The protein relocates into the nucleus", "The protein becomes a transcription factor"], a:0, r:"Mutated RAS can no longer hydrolyze GTP back to GDP, so it stays locked in the ON GTP-bound state permanently. (Sec. IX)"},
      {q:"A child with a rapidly growing jaw mass has a lymphoma with a `t(8;14)` translocation. Which oncogene is involved?", lvl:3, opts:["ABL, fused with BCR", "BCL-2, driven by the IGH promoter", "CCND1, driven by the IGH promoter", "MYC, moved beside the IG gene"], a:3, r:"In Burkitt lymphoma MYC moves beside the IG gene on der 14, giving increased MYC protein and increased expression of progrowth genes. (Sec. X and XII)"},
      {q:"A lymphoma shows a `t(14;18)` translocation with high BCL-2 protein. The functional consequence is:", lvl:3, opts:["Failure of the G1/S checkpoint of the cell cycle", "Reactivation of telomerase at the chromosome ends", "Failure of apoptosis, giving follicular lymphoma", "Loss of the basement membrane around the tumour"], a:2, r:"**Overexpression of BCL-2 gives follicular lymphoma** through evasion of apoptosis, since BCL-2 is anti-apoptotic. (Sec. XX)"},
      {q:"A family has retinoblastoma in a parent and a child, both bilateral and early onset. The best explanation is:", lvl:3, opts:["A single oncogene was inherited already in its constitutively activated form", "The RB gene has been amplified many times over in both of the affected people", "One RB allele was inherited defective, so only one further somatic hit is needed", "A mitochondrial mutation was passed from the mother on to every one of her children"], a:2, r:"By Knudson's two-hit hypothesis, both RB alleles must be inactivated; an inherited first hit means only one further hit is needed, giving earlier and bilateral disease. (Sec. XIV and XV)"},
      {q:"A tumour cell line shows RB that is constantly hyperphosphorylated. What will happen at the G1/S checkpoint?", lvl:3, opts:["E2F is sequestered and the cycle stops", "The cell undergoes apoptosis", "Telomeres lengthen", "E2F is released and the cell proceeds through G1-S"], a:3, r:"Once **hyperphosphorylated**, RB is **inactivated**, releasing **E2F**, which induces target genes so the cell proceeds to G1-S. (Sec. XV)"},
      {q:"A family has sarcomas, breast carcinoma, brain tumours and adrenocortical carcinoma across three generations. Which germline mutation fits?", lvl:3, opts:["RB, giving familial retinoblastoma", "APC, giving familial adenomatous polyposis", "CDH1, giving familial gastric cancer", "TP53, giving Li-Fraumeni syndrome"], a:3, r:"TP53, p53 protein, cell cycle arrest and apoptosis in response to DNA damage, Li-Fraumeni syndrome (diverse cancers). {BK} (Sec. XIV)"},
      {q:"A patient has hundreds of colonic adenomatous polyps from adolescence. Which tumor suppressor is at fault?", lvl:3, opts:["PTEN, the inhibitor of PI3K/AKT", "VHL, the inhibitor of HIF1-alpha", "CDH1, which encodes E-cadherin", "APC, the gatekeeper of colonic neoplasia"], a:3, r:"APC, adenomatous polyposis coli protein, inhibitor of WNT signaling, familial colonic polyps and carcinomas, and the gatekeeper of colonic neoplasia. (Sec. XIV and XVI)"},
      {q:"A young adult has cerebellar hemangioblastoma, retinal angioma and bilateral renal cell carcinoma. Which gene is mutated?", lvl:3, opts:["VHL", "NF2", "STK11", "MEN1"], a:0, r:"VHL, von Hippel-Lindau syndrome (cerebellar hemangioblastoma, retinal angioma, renal cell carcinoma), sporadic renal cell carcinoma. {BK} (Sec. XIV)"},
      {q:"A family carries a CDH1 mutation. Which cancers should be anticipated?", lvl:3, opts:["Renal cell carcinoma and hemangioblastoma", "Medullary thyroid carcinoma and pheochromocytoma", "Retinoblastoma and osteosarcoma", "Diffuse gastric carcinoma and lobular breast carcinoma"], a:3, r:"CDH1, E-cadherin, familial gastric cancer, sporadic gastric carcinoma and lobular breast carcinoma. {BK} (Sec. XIV)"},
      {q:"A patient has bilateral acoustic schwannomas. Which tumor suppressor is involved and what does it encode?", lvl:3, opts:["NF1, encoding neurofibromin-1", "PTCH, encoding patched", "RB, encoding the retinoblastoma protein", "NF2, encoding merlin"], a:3, r:"NF2, Merlin, neurofibromatosis type 2 with acoustic schwannoma and meningioma. {BK} (Sec. XIV)"},
      {q:"A glioma is sequenced and carries a mutation in isocitrate dehydrogenase. Which metabolite accumulates?", lvl:3, opts:["2-hydroxyglutarate", "Lactate alone", "Succinate", "Citrate"], a:0, r:"The mutated protein acquires a new activity producing **2-hydroxyglutarate (2-HG)**, which inhibits alpha-ketoglutarate-dependent enzymes including TET2. (Sec. XIX)"},
      {q:"In that glioma, the downstream epigenetic consequence of the accumulated metabolite is:", lvl:3, opts:["Complete loss of DNA methylation across the whole of the genome", "Increased DNA methylation and misexpression of cancer genes", "Progressive elongation of the chromosome telomeres", "Loss of all the histone proteins from the chromatin"], a:1, r:"2-HG inhibits **TET2**, so DNA demethylation fails, giving abnormal DNA methylation and misexpression of cancer genes. (Sec. XIX)"},
      {q:"A staging PET-CT shows a focal area of intense F-fluorodeoxyglucose uptake. The biological basis is:", lvl:3, opts:["Tumour cells extract far more oxygen from the blood than normal tissue", "The radioactive tracer binds directly to antigens on the tumour surface", "Tumour cells preferentially take up glucose because of the Warburg effect", "Normal surrounding tissue excludes the tracer from all of its cells completely"], a:2, r:"The **glucose hunger of tumors** is used to visualize them via PET, since cancer cells rely heavily on glycolysis and have an **increased demand for glucose**. (Sec. XVII and XIX)"},
      {q:"A tumour mass develops central necrosis as it enlarges. What has happened?", lvl:3, opts:["It was attacked and destroyed by the host cytotoxic T lymphocytes", "It outgrew its vascular supply before the angiogenic switch", "It lost the telomerase activity it had previously gained", "It entered an irreversible state of cellular senescence"], a:1, r:"Tumors cannot grow without a vascular supply, and as the tumor is growing it will also need blood supply, otherwise it will undergo necrosis. (Sec. V and XXII)"},
      {q:"A tumour cell line survives serum starvation by digesting its own organelles. What is this called and what is its relevance?", lvl:3, opts:["Apoptosis, which kills the affected cell almost immediately", "Necrosis, which provokes a surrounding inflammatory response", "Autophagy, which can let tumour cells survive stress and resist some therapies", "Senescence, which is an irreversible arrest of the cell cycle within the G1 phase"], a:2, r:"Depending on the signal, tumor cells may undergo **autophagy**, which enables them to **survive in times of stress**, explaining resistance to therapies that kill actively dividing cells. (Sec. XVIII)"},
      {q:"A melanoma is found to have lost MHC class I expression. What is the consequence?", lvl:3, opts:["It becomes markedly more susceptible to killing by CD8 T cells", "It permanently loses the ability to invade and to metastasize", "It becomes wholly dependent on external growth factors supplied by the surrounding stroma", "Cytotoxic T cells can no longer see its antigens, so it evades immune surveillance"], a:3, r:"**Loss or reduced expression of MHC molecules** is one of the mechanisms by which tumor cells become invisible to the host immune system. (Sec. XXIV)"},
      {q:"A chronic leg ulcer of `15` years develops a raised rolled edge. What should be done and why?", lvl:3, opts:["Biopsy the edge, because cancer-enabling inflammation resembles a wound that does not heal", "Reassure the patient, since chronic ulcers never become malignant", "Culture the base of the ulcer and treat the organism grown", "Continue with the dressings unchanged for a further year of outpatient review and observation"], a:0, r:"A chronic, non-healing wound or ulcer may require a biopsy, particularly from the edge of the lesion, to determine whether malignant cells are present. (Sec. XXV)"},
      {q:"A fibroblast culture stops dividing after about `65` population doublings, with short telomeres and high p16. What state is this?", lvl:3, opts:["Mitotic crisis", "Replicative senescence", "Apoptosis", "Malignant transformation"], a:1, r:"Most normal cells divide **`60` to `70` times**, and the senescent state is associated with upregulation of p53 and INK4a/p16, keeping RB hypophosphorylated. (Sec. XXI)"},
      {q:"A cell line that has lost p53 continues dividing past the senescence point, then shows dicentric chromosomes and breakage-fusion-bridge cycles. What rescues such a cell into immortality?", lvl:3, opts:["Loss of E-cadherin", "HIF1-alpha stabilization", "Telomerase reactivation", "Overexpression of p21"], a:2, r:"In Figure No.21, without telomerase the cell undergoes **mitotic catastrophe and cell death**; with **telomerase reactivation** it becomes cancer. (Sec. XXI)"},
      {q:"A woman with ovarian carcinoma is found to have widespread tumour nodules on the peritoneum and omentum. Which step of the metastatic cascade does this represent?", lvl:3, opts:["Haematogenous spread through the portal vein to the liver", "Perineural invasion along the autonomic nerve plexuses", "Lymphatic permeation through the dermal lymphatic channels of the abdominal wall", "Exit from circulation is not required; the cells reached a natural open field"], a:3, r:"Tumour cells that penetrate into a natural open field coat surfaces directly, without passing through the vascular steps of the cascade. (Sec. XXIII)"},
      {q:"A colon carcinoma is found to have lost E-cadherin expression. Which step of invasion does this enable?", lvl:3, opts:["Loosening of tumor cell-cell interactions", "Degradation of the surrounding extracellular matrix", "Escape from dormancy at the distant site", "Evasion of programmed cell death"], a:0, r:"E-cadherin mediates cell adhesion and inhibition of cell motility, so its loss enables the first listed step, loosening of tumor cell-cell interactions. (Sec. XIV and XXIII)"}
    ]},
    {key:"prof", label:"Pattern Recognition", items:[
      {q:"Pattern: one mutated allele is enough, and the protein is permanently switched on.", lvl:4, opts:["An oncogene, the accelerator stuck on", "A tumor suppressor gene, the brakes that fail", "A DNA repair gene with biallelic loss", "An epigenetic silencing event"], a:0, r:"Oncogenes act dominantly at the cell level and their products are **usually constitutively active**, the accelerator stuck ON. (Sec. VI and IX)"},
      {q:"Pattern: both alleles must be lost before anything happens.", lvl:4, opts:["A tumor suppressor gene, by Knudson's two-hit hypothesis", "A proto-oncogene activated by amplification", "A fusion gene created by translocation", "A passenger mutation"], a:0, r:"Two hit hypothesis (Knudson): both alleles of a tumor suppressor must be inactivated. (Sec. XIV)"},
      {q:"Pattern: a mutation present in every cell of the tumour and in none of the normal tissue.", lvl:4, opts:["A germline polymorphism", "The initiating driver mutation", "A late passenger mutation", "An epigenetic mark"], a:1, r:"The **initiating mutation** is the first driver mutation, maintained in all cells of the subsequent cancer. {BK} (Sec. III)"},
      {q:"Pattern: thousands of mutations, almost none of which matter.", lvl:4, opts:["Driver mutations accumulating in sequence", "Passenger mutations in a genomically unstable tumour", "Germline mutations in a cancer family", "Epigenetic silencing of tumor suppressors"], a:1, r:"By the time a cell gains all driver mutations it often has **hundreds or thousands of passenger mutations**, which have no phenotypic consequence. {BK} (Sec. III)"},
      {q:"Pattern: the cell makes the signal, bears the receptor, and answers itself.", lvl:4, opts:["Paracrine signaling", "Autocrine signaling", "Endocrine signaling", "Juxtacrine signaling"], a:1, r:"The cell produces its own signal, receives it through its own receptor, and stimulates itself to grow or function. (Sec. VII)"},
      {q:"Pattern: a kinase that should be at the membrane is instead in the cytoplasm, fused to a partner gene.", lvl:4, opts:["A receptor tyrosine kinase activated by amplification", "A transcription factor activated by point mutation", "A non-receptor tyrosine kinase activated by translocation", "A cell cycle inhibitor deleted at both alleles"], a:2, r:"Non-receptor tyrosine kinases sit in cytoplasm or nucleus and are usually activated by chromosomal translocation creating fusion genes encoding constitutively active tyrosine kinases. {BK} (Sec. X)"},
      {q:"Pattern: one transcription factor that drives growth genes, ribosomes, metabolism, telomerase and stemness at once.", lvl:4, opts:["RB, the governor of proliferation at the G1/S transition", "p53, the guardian of the genome after DNA damage", "MYC, the master transcriptional regulator of cell growth", "HIF1-alpha, the oxygen sensor that is stabilized by hypoxia"], a:2, r:"Based on its protean effects, MYC can be considered a master transcriptional regulator of cell growth. {BK} (Sec. XII)"},
      {q:"Pattern: a protein that holds a transcription factor hostage until it is phosphorylated.", lvl:4, opts:["p53 holding MDM2", "PTEN holding PI3K", "RB holding E2F", "GAP holding RAS"], a:2, r:"Active hypophosphorylated RB **binds to and inhibits E2F transcription factors**; once hyperphosphorylated it releases E2F. (Sec. XV)"},
      {q:"Pattern: a protein that decides, after damage, whether the cell repairs, retires or dies.", lvl:4, opts:["p53, which instructs the cell whether to undergo repair or death", "RB, which blocks entry into S phase by sequestering E2F", "MYC, which drives the expression of all of its progrowth target genes", "BCL-2, which blocks permeabilization of the mitochondrion"], a:0, r:"p53 induces transient cell cycle arrest, senescence or programmed cell death, and instructs the cell whether to undergo repair or death. (Sec. XVI)"},
      {q:"Pattern: a tumour burns glucose to lactate although oxygen is plentiful.", lvl:4, opts:["Anaerobic glycolysis from true hypoxia", "Oxidative phosphorylation", "The Warburg effect, aerobic glycolysis", "Beta-oxidation of fatty acids"], a:2, r:"Cancer cells preferentially use glycolysis and produce lactate even in the presence of adequate oxygen, the Warburg effect. (Sec. XIX)"},
      {q:"Pattern: an enzyme loses its normal reaction and gains a harmful new one.", lvl:4, opts:["Mutant RAS, which can no longer hydrolyze bound GTP back to GDP after a growth signal", "Mutant p53, which can no longer bind DNA after damage", "Mutant RB, which can no longer bind and sequester E2F", "Mutant IDH, which makes 2-hydroxyglutarate instead of alpha-ketoglutarate"], a:3, r:"The mutated proteins lose their IDH function and acquire a new enzymatic activity that catalyzes the production of 2-hydroxyglutarate. (Sec. XIX)"},
      {q:"Pattern: a metabolite that works by jamming enzymes needing one particular cofactor.", lvl:4, opts:["Lactate blocking the NAD-dependent enzymes of the cytoplasm", "2-hydroxyglutarate blocking alpha-ketoglutarate-dependent enzymes", "Succinate blocking all of the FAD-dependent enzymes of the Krebs cycle", "Citrate blocking the coenzyme A-dependent enzymes of the cell"], a:1, r:"2-HG acts as an inhibitor of several enzymes that require alpha-ketoglutarate as a cofactor, among them TET2. (Sec. XIX)"},
      {q:"Pattern: the mitochondrion becomes leaky and the cell dies from within.", lvl:4, opts:["The extrinsic pathway of apoptosis", "Coagulative necrosis", "Autophagy", "The intrinsic pathway of apoptosis"], a:3, r:"The intrinsic pathway leads to permeabilization of the mitochondrial outer membrane and release of cytochrome c that initiates apoptosis. (Sec. XX)"},
      {q:"Pattern: a cell with eroded telomeres whose p53 still works.", lvl:4, opts:["It immediately becomes malignant", "It reactivates telomerase spontaneously", "It arrests growth and may undergo apoptosis", "It divides indefinitely"], a:2, r:"If the affected cells have functional p53 the cell arrests its growth and may undergo apoptosis. (Sec. XXI)"},
      {q:"Pattern: a tumour that stays dormant and small until something tips a balance, then grows fast.", lvl:4, opts:["The epithelial to mesenchymal transition", "Telomere crisis", "The angiogenic switch", "Immune editing"], a:2, r:"Most tumors do not induce angiogenesis until there is an angiogenic switch, which is increased local production of angiogenic factors and loss of inhibitors. (Sec. XXII)"},
      {q:"Pattern: the tumour is visible to the immune system but the T cells that reach it are switched off.", lvl:4, opts:["Loss of MHC expression from the tumour surface", "Engagement of pathways that inhibit T-cell activation", "Loss of the tumour antigen itself from the cell", "Complete absence of any T cell infiltrate within the tumour at all"], a:1, r:"Tumor cells may engage pathways that inhibit T-cell activation, secrete immunosuppressive factors, induce Tregs and create an immunosuppressive microenvironment. (Sec. XXIV)"},
      {q:"Pattern: inflammation that never resolves and instead helps the tumour.", lvl:4, opts:["Acute suppurative inflammation with abscess formation", "Cancer-enabling inflammation, a wound that does not heal", "Granulomatous inflammation with epithelioid histiocytes", "Fibrinous pericarditis with a bread and butter serosal surface"], a:1, r:"Infiltrating cancers may produce an inflammatory response that **resembles a wound that does not heal**, which releases proliferative factors and removes growth suppressors. (Sec. XXV)"}
    ]}
  ],
  match: [
    {title:"Oncogene to its activating lesion and tumour", pairs:[
      ["ABL translocated to chromosome 22","BCR::ABL in chronic myeloid leukemia"],
      ["MYC translocated beside the IG gene","Burkitt lymphoma"],
      ["ERBB2 (HER2) amplification","Breast carcinoma"],
      ["NMYC amplification","Neuroblastoma"],
      ["CCND1 translocation","Mantle cell lymphoma and multiple myeloma"],
      ["KRAS point mutation","Colon, lung and pancreatic tumors"],
      ["RET point mutation","Multiple endocrine neoplasia 2A and 2B"],
      ["PDGFB overexpression with autocrine activation","Astrocytoma"]
    ]},
    {title:"Tumor suppressor gene to its familial syndrome", pairs:[
      ["APC","Familial colonic polyps and carcinomas"],
      ["RB","Familial retinoblastoma syndrome"],
      ["TP53","Li-Fraumeni syndrome"],
      ["VHL","von Hippel-Lindau syndrome"],
      ["PTEN","Cowden syndrome"],
      ["PTCH","Gorlin syndrome"],
      ["STK11","Peutz-Jeghers syndrome"],
      ["CDH1","Familial gastric cancer"],
      ["NF2","Neurofibromatosis type 2"]
    ]},
    {title:"Protein to its role in the cell cycle", pairs:[
      ["Cyclin D with CDK4/6","Phosphorylates RB at the G1 restriction point"],
      ["p16/INK4a","Binds cyclin D-CDK4 and promotes the inhibitory effects of RB"],
      ["p21","CDK inhibitor induced by p53"],
      ["p27","CDK inhibitor responding to TGF-beta"],
      ["p14/ARF","Raises p53 by inhibiting MDM2"],
      ["RB","Pocket protein that sequesters E2F"],
      ["E2F","Transcription factor driving S phase genes"]
    ]},
    {title:"Hallmark of cancer to its molecular lesion", pairs:[
      ["Self-sufficiency in growth signals","RAS point mutation or HER2 amplification"],
      ["Insensitivity to growth inhibition","Loss of RB or of CDKN2A"],
      ["Altered cellular metabolism","MYC-driven glycolysis and mutant IDH"],
      ["Evasion of apoptosis","Loss of TP53 or overexpression of BCL-2"],
      ["Limitless replicative potential","Telomerase reactivation"],
      ["Sustained angiogenesis","HIF1-alpha stabilization and bFGF release"],
      ["Invasion and metastasis","Loss of E-cadherin and ECM degradation"],
      ["Evasion of the immune response","Loss of MHC and induction of regulatory T cells"]
    ]},
    {title:"Term to its definition", pairs:[
      ["Driver mutation","A mutation contributing to a cancer hallmark"],
      ["Passenger mutation","A mutation with no phenotypic consequence"],
      ["Oncoprotein","The constitutively active product of an oncogene"],
      ["Autophagy","Self-digestion of the cell's own organelles for energy"],
      ["Oncometabolite","A metabolite such as 2-HG that drives cancer development"],
      ["Angiogenic switch","Increased angiogenic factors with loss of inhibitors"],
      ["Favorable soil","A target organ microenvironment compatible with the tumour"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m7.2", value: {
  title: "M7.2 · Molecular Basis of Cancer",
  tables: [
    {title: "The four classes of cancer genes", head: ["Class", "Normal job", "Lesion in cancer"], rows: [
      ["Proto-oncogenes", "Promote proliferation and survival", "Gain of function, one allele is enough"],
      ["Tumor suppressor genes", "Apply brakes to proliferation", "Loss of function, both alleles by the two-hit rule"],
      ["Programmed cell death genes", "Remove damaged cells without inflammation", "Evasion of apoptosis"],
      ["DNA repair genes", "Maintain genomic stability", "Loss gives genomic instability and more mutations"]
    ]},
    {title: "The eight hallmarks and their lesions", head: ["Hallmark", "Typical molecular lesion"], rows: [
      ["Self-sufficiency in growth signals", "RAS point mutation, HER2 amplification, PDGF autocrine loop"],
      ["Insensitivity to growth inhibition", "Loss of RB, loss of CDKN2A, loss of TGF-beta signaling"],
      ["Altered cellular metabolism", "MYC-driven aerobic glycolysis, mutant IDH making 2-HG"],
      ["Evasion of apoptosis", "Loss of TP53, overexpression of BCL-2 and BCL-XL"],
      ["Limitless replicative potential", "Telomerase reactivation after telomere erosion"],
      ["Sustained angiogenesis", "HIF1-alpha stabilization, bFGF release, loss of angiostatin and endostatin"],
      ["Invasion and metastasis", "Loss of E-cadherin, ECM degradation, vascular dissemination"],
      ["Evasion of the immune response", "Loss of MHC, T-cell inhibition, Tregs, immunosuppressive microenvironment"]
    ]},
    {title: "Selected oncogenes (Robbins Table 7.5)", head: ["Proto-oncogene", "Activation", "Tumour"], rows: [
      ["PDGFB", "Overexpression", "Astrocytoma"],
      ["TGFA", "Overexpression", "Astrocytomas"],
      ["HGF", "Overexpression", "Hepatocellular carcinoma, thyroid cancer"],
      ["ERBB1 (EGFR)", "Mutation", "Adenocarcinoma of lung"],
      ["ERBB2 (HER2)", "Amplification", "Breast carcinoma"],
      ["FLT3", "Point mutation or small duplications", "Leukemia"],
      ["RET", "Point mutation", "MEN 2A and 2B, familial medullary thyroid carcinoma"],
      ["KIT", "Point mutation", "GIST, seminoma, leukemia"],
      ["ALK", "Translocation or point mutation", "Lung adenocarcinoma, lymphomas, neuroblastoma"],
      ["KRAS", "Point mutation", "Colon, lung, pancreatic tumors"],
      ["HRAS", "Point mutation", "Bladder and kidney tumors"],
      ["NRAS", "Point mutation", "Melanoma, hematologic malignancies"],
      ["ABL", "Translocation", "CML, acute lymphoblastic leukemia"],
      ["BRAF", "Point mutation", "Melanoma, leukemia, colon carcinoma"],
      ["JAK2", "Point mutation, translocation", "Myeloproliferative neoplasms"],
      ["MYC", "Translocation", "Burkitt lymphoma"],
      ["NMYC", "Amplification", "Neuroblastoma"],
      ["CCND1", "Translocation or amplification", "Mantle cell lymphoma, myeloma; breast and esophageal cancer"],
      ["CDK4", "Amplification or point mutation", "Glioblastoma, melanoma, sarcoma"]
    ]},
    {title: "Selected tumor suppressor genes", head: ["Gene", "Protein and function", "Familial syndrome"], rows: [
      ["APC", "Adenomatous polyposis coli, inhibits WNT signaling", "Familial colonic polyps and carcinomas"],
      ["NF1", "Neurofibromin-1, inhibits RAS/MAPK", "Neurofibromatosis type 1"],
      ["NF2", "Merlin, cytoskeletal stability and Hippo signaling", "Neurofibromatosis type 2"],
      ["PTCH", "Patched, inhibits Hedgehog signaling", "Gorlin syndrome"],
      ["PTEN", "Phosphatase and tensin homologue, inhibits PI3K/AKT", "Cowden syndrome"],
      ["SMAD2, SMAD4", "TGF-beta pathway components", "Juvenile polyposis"],
      ["RB", "Retinoblastoma protein, inhibits G1/S transition", "Familial retinoblastoma syndrome"],
      ["CDKN2A", "p16/INK4a and p14/ARF", "Familial melanoma"],
      ["VHL", "von Hippel-Lindau protein, inhibits HIF1-alpha", "von Hippel-Lindau syndrome"],
      ["STK11", "Liver kinase B1, activates AMPK", "Peutz-Jeghers syndrome"],
      ["SDHB, SDHD", "Succinate dehydrogenase subunits", "Familial paraganglioma and pheochromocytoma"],
      ["CDH1", "E-cadherin, cell adhesion", "Familial gastric cancer"],
      ["TP53", "p53, arrest and apoptosis after DNA damage", "Li-Fraumeni syndrome"],
      ["BRCA1, BRCA2", "Repair of double-stranded breaks", "Familial breast and ovarian carcinoma"],
      ["MSH2, MLH1, MSH6", "DNA mismatch repair", "Hereditary nonpolyposis colon carcinoma"],
      ["WT1", "Wilms tumor-1 transcription factor", "Familial Wilms tumor"],
      ["MEN1", "Menin transcription factor", "Multiple endocrine neoplasia-1"]
    ]},
    {title: "RB versus p53", head: ["Feature", "RB", "p53"], rows: [
      ["Nickname", "Governor of proliferation", "Guardian of the genome"],
      ["Locus", "RB gene", "TP53 at 17p13.1"],
      ["Checkpoint", "G1/S transition", "DNA damage response"],
      ["Active form", "Hypophosphorylated, binds E2F", "Stabilized after damage"],
      ["Inactive form", "Hyperphosphorylated, releases E2F", "Degraded by MDM2"],
      ["Downstream", "E2F-driven S phase genes", "p21 arrest, repair, senescence, BAX apoptosis"],
      ["Frequency", "Inactivated in most human cancer", "Mutated in over 50 per cent of cancers"]
    ]},
    {title: "Cell cycle components and inhibitors", head: ["Component", "Main function"], rows: [
      ["CDK4 with D cyclins", "Phosphorylates RB, allowing passage of the G1 restriction point"],
      ["CIP/KIP family p21, p27, p57", "Block several cyclin-CDK complexes; p21 induced by p53, p27 by TGF-beta"],
      ["INK4/ARF family p15, p16, p18, p19", "p16 blocks cyclin D-CDK4/6; p14/ARF raises p53 by inhibiting MDM2"],
      ["Cyclin E with CDK2", "Drives the G1 to S transition"],
      ["Cyclin A with CDK2", "Acts through S phase"],
      ["Cyclin B with CDK1", "Drives G2 into mitosis"]
    ]},
    {title: "Apoptosis: the two pathways", head: ["Feature", "Extrinsic", "Intrinsic"], rows: [
      ["Other name", "Death receptor pathway", "Mitochondrial pathway"],
      ["Trigger", "Death receptors of the TNF receptor family such as FAS", "Absence of growth factors and DNA damage"],
      ["Key event", "Caspase 8 and 10 activation, BID cleaved to tBID", "Mitochondrial outer membrane permeabilization, cytochrome c release"],
      ["Regulators", "FADD, pro-caspase 8 and 10", "BAX and BAK against BCL-2, BCL-XL and MCL-1"],
      ["Role in cancer", "Contributory", "The primary arbitrator of life and death in cancer cells"]
    ]},
    {title: "Immortality: the three requirements", head: ["Requirement", "How the tumour achieves it"], rows: [
      ["Evasion of senescence", "Loss of p53; normally p53 and p16 keep RB hypophosphorylated"],
      ["Evasion of mitotic crisis", "Loss of tumor suppressor genes, then telomerase reactivation"],
      ["Capacity for self-renewal", "Cancer stem cells, one daughter staying a stem cell"]
    ]},
    {title: "Invasion and metastasis", head: ["Step", "Detail"], rows: [
      ["Loosening of cell-cell interactions", "Loss of E-cadherin"],
      ["Degradation of the ECM", "Proteases released by tumour and stromal cells"],
      ["Attachment to remodeled ECM", "New integrin footholds"],
      ["Migration", "Movement through the matrix"],
      ["Vascular dissemination", "Blood for mesenchymal tumours, or lymphatics"],
      ["Where it lands", "Vascular drainage, tissue tropism, and a favorable soil"],
      ["Commonest sites", "Lungs and liver, for their extensive capillary networks"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
