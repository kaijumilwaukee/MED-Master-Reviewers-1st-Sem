/* PATHO20 1st Sem Midterms · M6.1 Diseases of the Immune System
   Source: our batch's trans (Dra. Elizabeth Jeremmie Ursua, August 12, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}.
   The trans's "Notes from Batch 2028" boxes are old-trans material and are tagged {OT}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m5.2", module:
{
  id: "m6.1",
  short: "M6.1 · Diseases of the Immune System",
  meta: "Module 6.1 · Dra. Elizabeth Jeremmie Ursua · August 12, 2026",
  look: "vivid",
  sections: [
    {
      id: "m6.1-s1",
      title: "I. Introduction: The Immune System as a Double-Edged Sword",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Elizabeth Ursua; Robbins and Cotran Pathologic Basis of Disease, 11th edition. The trans's boxes titled Notes from Batch 2028 are old-trans material and carry the {OT} pill here. Note also that the page-1 header reads MODULE 6.1 while every page footer reads MODULE 7; it is kept as M6.1, matching the file name and the Midterms sequence."},
        {t:"prose", text:"Dra. Ursua opens with the framing that organises the whole module. The **immune system is vital for survival**: it protects us from infectious pathogens and from the development of cancer. But it is also **capable of causing tissue injury and disease**. Her phrase for this is worth keeping: the immune system is like a ==double-edged sword==, because as it protects us from pathogens, it is also capable of causing tissue injury and other diseases."},
        {t:"head", text:"The two ways immunity goes wrong {MK}"},
        {t:"prose", text:"Every disease in this module and the next falls on one side of a single axis. Disorders of the immune system arise either from **too little immunity**, which is **immunodeficiency**, or from immunity that is **too much and misdirected**, which is **hypersensitivity** and **autoimmunity**."},
        {t:"table", title:"Table No. 1 · The axis of immune disease", head:["Direction of the failure","Name","What goes wrong","Covered in"], rows:[
          ["**Too little**","**Immunodeficiency**","The host cannot clear microbes, so infection and some cancers follow","M6.2"],
          ["**Too much, aimed outward**","**Hypersensitivity**","An excessive reaction to a foreign antigen injures the host's own tissue","Sections XVI to XX of this module"],
          ["**Too much, aimed inward**","**Autoimmunity**","The response is directed at self antigens","M6.2"]
        ]},
        {t:"prose", text:"Hold on to one more line from the trans, because it explains why hypersensitivity looks exactly like infection under the microscope: the mechanisms of tissue injury are the same as the effector mechanisms of defense against infectious pathogens. Nothing new is invented when the system misfires; the same complement, the same neutrophils, the same cytotoxic T cells are simply pointed at the wrong target."}
      ]
    },
    {
      id: "m6.1-s2",
      title: "II. The Normal Immune Response: Innate and Adaptive",
      blocks: [
        {t:"prose", text:"The **classic definition of immunity** is protection from infectious pathogens. The trans immediately widens it: immunity also broadly includes host reactions against cancers (tumor immunity), tissue transplants, and even self antigens (autoimmunity)."},
        {t:"prose", text:"The mechanisms of immunity fall into two broad categories: **innate immunity** and **adaptive immunity**. Everything in sections III to XV is one or the other, so fix the contrast now."},
        {t:"table", title:"Table No. 2 · Innate versus adaptive immunity {MK}", head:["Feature","Innate immunity","Adaptive immunity"], rows:[
          ["**Other names**","Natural or native immunity","Acquired or specific immunity"],
          ["**Timing**","Reacts immediately and rapidly, within minutes to hours; the first line of defense","Develops more slowly"],
          ["**Potency**","Rapid but broad-spectrum","**More powerful in combating infections**"],
          ["**Memory**","**Does not have memory** or fine antigen specificity","Memory cells persist and respond faster on re-exposure"],
          ["**Specificity**","Still able to recognise the antigen, but only by broad pattern","Highly specific receptors for individual antigens"],
          ["**Receptor repertoire**","About `100` different receptors recognising about `1000` molecular patterns","`10` million to `1` billion unique clones"],
          ["**Components**","Epithelial barriers, phagocytes, dendritic cells, NK cells, complement, MBL and CRP","Lymphocytes and their products, including antibodies"],
          ["**Trigger**","Always present, ready, needing no prior exposure","Stimulated by exposure to microbes or foreign substances"]
        ]},
        {t:"key", label:"The sentence the trans repeats twice {OT}", items:[
          "Together, the components of innate immunity provide **rapid and broad-spectrum protection**, hence they are **non-specific**.",
          "They **do not need prior exposure or memory**, which is why innate immunity acts within hours.",
          "That speed is buying time before the adaptive immune response is activated."
        ]},
        {t:"ai", title:"Why two systems rather than one good one", items:[
          {p:"The trans sets innate and adaptive side by side without saying why evolution kept both. This explanation is AI-written."},
          {h:"Speed and specificity pull in opposite directions"},
          {why:[
            {icon:"⚡", tone:"orange", title:"Specificity costs time", text:"An adaptive response needs days: the rare clone must be found, activated, and expanded.", why:"A lymphocyte specific for one antigen exists at roughly one in a hundred thousand. Finding it, driving it through many divisions and differentiating it into effector cells cannot be done in minutes, and a fast-growing bacterium would kill the host first."},
            {icon:"🛡️", tone:"teal", title:"Speed costs precision", text:"Innate receptors recognise broad patterns shared by whole classes of microbe.", why:"About `100` receptors covering about `1000` patterns can be encoded in the germline and carried ready-made in every barrier cell and phagocyte. The price is that they cannot tell one bacterium from another, and they learn nothing from the encounter."},
            {icon:"🔗", tone:"violet", title:"Dendritic cells are the hinge", text:"They belong to the innate system but their job is to start the adaptive one.", why:"They capture the microbe where innate recognition happens, carry it to the lymph node, and present it to T cells. This is why the trans calls them special: they are present in both immune responses and bridge them."}
          ]},
          {imp:"Read the two systems as one timeline rather than two topics. Innate immunity holds the line for hours while adaptive immunity is being built, and innate recognition is what tells the adaptive system what to build."}
        ]},
        {t:"figure", slot:"m6.1-f1", label:"Figure No. 1", caption:"Components of the innate immunity, shown on a timeline of hours after infection, with the cellular arm above and the humoral arm below.", describes:"A panel headed Innate Immunity showing epithelial barriers blocking a microbe with antimicrobial products, phagocytes engaging a PAMP through a PRR, dendritic cells capturing antigen and NK cells, with complement, MBL and CRP along the humoral arm, over a time axis marked in hours. The trans's crop clips the adaptive immunity column on the right."}
      ]
    },
/* M6.1 part b: sections III, IV and V */
    {
      id: "m6.1-s3",
      title: "III. The Cellular Arm of Innate Immunity",
      blocks: [
        {t:"prose", text:"**Innate immunity** refers to intrinsic mechanisms that are poised to react immediately and rapidly, the first line of defense. Because they must meet the microbe where it arrives, they are typically seen in **epithelial barriers**. The system is always present, ready to provide defense against microbes and to eliminate damaged cells."},
        {t:"head", text:"Epithelial barriers {MK}"},
        {t:"list", items:[
          "The **most first-line defense**: a **mechanical barrier**, and protection against microbes via the secretion of **defensin**.",
          "**Defensins** are small cationic antimicrobial peptides secreted by epithelial cells and neutrophils; they punch holes in microbial membranes.",
          "Most common barrier: **skin**, histologically a **squamous lining**.",
          "Other examples: **respiratory epithelia**, which are ciliated columnar, and gastric epithelia, which are columnar.",
          "**Lymphocytes are also present** in epithelia, adding another layer of protection; together with defensins they confer protection.",
          "If microbes cross this barrier, the **deeper cellular mechanisms are activated**. {OT}"
        ]},
        {t:"prose", text:"Note how the histology maps to the job. **Stratified squamous** epithelium is many cell layers thick and is built to be abraded, which suits skin. **Ciliated columnar** epithelium cannot take abrasion but sweeps trapped particles upward in a mucus blanket, which suits the airway. The barrier is therefore not one tissue but whichever epithelium matches the local threat."},
        {t:"head", text:"Phagocytes {MK}"},
        {t:"list", items:[
          "If the epithelial barriers are crossed, microbes are met by **phagocytes**, which **recognize, ingest and destroy** them.",
          "Composed of **neutrophils** and **monocytes**.",
          "**Monocytes differentiate into macrophages in tissue**.",
          "**Tissue-resident macrophages** are macrophages that stay in an organ, for example **Kupffer cells** in the liver and **microglia** in the brain."
        ]},
        {t:"head", text:"Dendritic cells {MK}"},
        {t:"prose", text:"Dra. Ursua calls them the **sentinels** or **police** of the immune system. They **do not directly kill microbes**. Instead they **capture microbes and present them to lymphocytes**, then migrate to lymph nodes, thereby producing a link between innate and adaptive immunity."},
        {t:"note", label:"Notes from Batch 2028 {OT}", text:"Dendritic cells capture microbes and present them to T lymphocytes. This is why they are called antigen-presenting cells."},
        {t:"prose", text:"They are **considered special** because, aside from being part of innate immunity, they serve as a **bridge between innate and adaptive immunity**: they are present in both immune responses. Section XII returns to them in detail."},
        {t:"head", text:"Natural killer cells, first pass {MK}"},
        {t:"list", items:[
          "**Critical in detecting virus-infected or tumor-infected cells.**",
          "Regulated by signals from activating and inhibitory receptors. {OT}",
          "Provide an early defense against **intracellular microbial infections** by secreting cytokines such as **IFN-gamma** to activate macrophages."
        ]},
        {t:"figure", slot:"m6.1-f2", label:"Figure No. 2", caption:"Response of NK cells to a healthy cell and to an infected or stressed cell.", describes:"Two panels. In panel A a healthy cell displays self MHC class I, which engages the NK cell's inhibitory receptor, so the NK cell is not activated. In panel B an infected cell has reduced MHC class I and displays ligands for activating receptors, so the NK cell is activated and kills the target."},
        {t:"table", title:"Table No. 3 · Reading Figure No. 2 {MK}", head:["Panel","What the target cell shows","What the NK cell does","Why"], rows:[
          ["**(A) Healthy cell**","Expresses **self MHC class I**","**Not activated**, the cell is spared","Self MHC class I is recognised by **inhibitory receptors**, ensuring NK cells do not attack normal cells. They do not activate NK cells because they engage the inhibitory receptors"],
          ["**(B) Infected or stressed cell**","MHC class I expression is reduced; ligands for activating receptors are expressed","Activated, and the infected cell is killed","The inhibitory receptors are not engaged, so the activating signal is unopposed"]
        ]},
        {t:"head", text:"Cytokines that regulate NK cells {MK}"},
        {t:"list", items:[
          "**IL-2** and **IL-15**: stimulate the **proliferation** of NK cells.",
          "**IL-12**: activates the killing of target cells and the secretion of IFN-gamma."
        ]},
        {t:"ai", title:"The missing-self hypothesis: why losing MHC class I is dangerous for the cell", items:[
          {p:"The trans gives the two panels of Figure No. 2 but not the logic behind them. This explanation is AI-written."},
          {h:"Viruses and tumours have a reason to hide MHC class I, and NK cells exploit it"},
          {ol:[
            "**MHC class I** displays fragments of the cell's own cytoplasmic proteins, so an infected cell shows viral peptides on its surface and is killed by **CD8+ cytotoxic T cells**.",
            "Many viruses, and many tumours, therefore **downregulate MHC class I** to escape that killing. It is an effective trick against T cells.",
            "But NK cells are wired the opposite way round: their default is to kill, and self MHC class I is the signal that calls them off.",
            "A cell that hides its MHC class I escapes the T cell and immediately becomes a target for the NK cell. This is the **missing-self** principle.",
            "At the same time, stress induces **ligands for activating receptors**, so the target is both missing its brake and pressing the accelerator."
          ]},
          {imp:"The pairing is the point: CD8+ T cells kill cells that show the wrong peptide, NK cells kill cells that show no MHC class I at all. Between them there is no way for an infected cell to win by changing MHC expression."}
        ]}
      ]
    },
    {
      id: "m6.1-s4",
      title: "IV. The Humoral Arm of Innate Immunity",
      blocks: [
        {t:"prose", text:"The humoral arm is the set of soluble proteins circulating in plasma that act before any antibody exists. The trans keeps it short, so define each term carefully."},
        {t:"table", title:"Table No. 4 · The humoral components of innate immunity {MK}", head:["Component","What it does"], rows:[
          ["**Complement system**","Can **directly lyse targeted microbes** and **tag them for phagocytosis**"],
          ["**Mannose-binding lectin (MBL)**","**Coats microbes**, making them easy to recognise and eliminate"],
          ["**C-reactive protein (CRP)**","Coats microbes in the same way, making them easy to recognise and eliminate"]
        ]},
        {t:"prose", text:"Two terms to define on first use. **Opsonisation** is the coating of a microbe with a molecule that a phagocyte has a receptor for, which converts a particle the phagocyte cannot grip into one it can. **Lysis** here means puncturing the microbial membrane so that it loses osmotic integrity. Complement does both; MBL and CRP do only the first."},
        {t:"prose", text:"These proteins are **acute-phase reactants**: their plasma concentration rises sharply during inflammation, which is why **CRP** is measured clinically as a marker of inflammation. The same molecule that opsonises a pneumococcus in the lung is the number on the laboratory report."}
      ]
    },
/* M6.1 part c: sections V and VI */
    {
      id: "m6.1-s5",
      title: "V. Cellular Receptors of Innate Immunity",
      blocks: [
        {t:"prose", text:"Innate immunity has no antigen receptors in the lymphocyte sense. What it has instead are **pattern recognition receptors (PRRs)**: germline-encoded receptors that read molecular patterns shared by whole classes of microbe, or released by dying host cells."},
        {t:"head", text:"The two signals a PRR responds to {MK}"},
        {t:"table", title:"Table No. 5 · PAMPs versus DAMPs", head:["Signal","Full name","What it means","What it tells the cell"], rows:[
          ["**PAMPs**","Pathogen-associated molecular patterns","**Recognise microbial structures**","Something foreign is here"],
          ["**DAMPs**","Damage-associated molecular patterns","Recognise molecules released by damaged or dying cells","Something of ours has been injured"]
        ]},
        {t:"prose", text:"That second category is why sterile injury, such as gout or infarction, produces the same inflammation as infection. The receptor does not know the difference; it reads a pattern."},
        {t:"head", text:"Where PRRs sit {MK}"},
        {t:"prose", text:"PRRs are located in all cellular compartments where microbes may be present. The trans's own line for the figure is the one to remember: ==the immune system is wired to detect danger wherever microbes and pathogens may hide==."},
        {t:"table", title:"Table No. 6 · PRR location and target", head:["Location","What it recognises"], rows:[
          ["**Plasma membrane receptors**","**Extracellular microbes**"],
          ["**Endosomal receptors**","**Ingested microbes**"],
          ["**Cytosolic receptors**","**Pathogens present in the cell**"]
        ]},
        {t:"figure", slot:"m6.1-f3", label:"Figure No. 3", caption:"Innate immunity cellular receptors, shown at the plasma membrane, in the endosome and in the cytosol.", describes:"A cell diagram with receptor families drawn at each compartment: pattern recognition receptors on the plasma membrane facing extracellular microbes, receptors inside an endosome facing ingested microbes, and cytosolic sensors facing pathogens that have reached the cytoplasm."},
        {t:"head", text:"Toll-like receptors (TLRs) {MK}"},
        {t:"list", items:[
          "**Discovered in the Drosophila fly**, and the best known of the pattern recognition receptors.",
          "Present in the **plasma membrane** and in **endosomal vesicles**.",
          "**All TLRs signal a common pathway** that culminates in the activation of two sets of transcription factors."
        ]},
        {t:"table", title:"Table No. 7 · The two transcription factor outputs of TLR signalling", head:["Transcription factor","What it stimulates","Why it matters"], rows:[
          ["**NF-kB**","The synthesis and reaction of cytokines and the expression of adhesion molecules","Both are critical for the recruitment and activation of leukocytes, so this is the inflammatory arm"],
          ["**Interferon regulatory factors (IRFs)**","The production of the antiviral cytokines, **type I interferons (IFNs)**","This is the antiviral arm"]
        ]},
        {t:"head", text:"NOD-like receptors (NLRs) and the inflammasome {MK}"},
        {t:"list", items:[
          "**Seen in the cytosolic portion**, where they recognise products of necrotic or damaged cells.",
          "Detect **bacterial peptidoglycan**, **uric acid**, **ATP** and products of damaged cells.",
          "Can also **sense the loss of intracellular potassium ions**.",
          "Several NLRs signal via a cytosolic multiprotein complex called the **inflammasome**."
        ]},
        {t:"flow", label:"Diagram 1", title:"How the inflammasome generates active IL-1", nodes:[
          {t:"NLRP-3 senses danger", sub:"Bacterial products, crystals (uric acid, cholesterol), potassium efflux, ROS"},
          {t:"Inflammasome assembles", sub:"NLRP-3 plus an adapter plus caspase 1"},
          {t:"Caspase 1 activated", sub:"Cleaves the precursor form of IL-1"},
          {t:"Active IL-1 released", sub:"The pro-inflammatory IL-1 beta"}
        ]},
        {t:"figure", slot:"m6.1-f4", label:"Figure No. 4", caption:"The inflammasome and the induction of IL-1.", describes:"A diagram of a cell in which bacterial products and crystals activate NLRP-3, which assembles with an adapter and caspase 1 into the inflammasome, cleaving pro-IL-1 into active IL-1 that is then released to drive acute inflammation."},
        {t:"key", label:"Why the inflammasome is clinically important {MK}", items:[
          "Its activation can contribute to the inflammation associated with **gout** and **atherosclerosis**, because **uric acid** and **cholesterol crystals** are both NLRP-3 triggers.",
          "**Mutations in NLRs**, and mutations in the regulators of inflammasomes, result in disorders with periodic fever and other symptoms called autoinflammatory syndromes.",
          "**IL-1 antagonists** can be an effective form of treatment or management."
        ]},
        {t:"ai", title:"Why gout and atherosclerosis sit in an immunology lecture", items:[
          {p:"The trans names gout and atherosclerosis as inflammasome diseases without explaining the link. This expansion is AI-written."},
          {h:"A crystal is a DAMP the cell cannot digest"},
          {why:[
            {icon:"💎", tone:"orange", title:"The crystal is phagocytosed but indestructible", text:"Monosodium urate in gout, cholesterol in the atherosclerotic plaque.", why:"The macrophage engulfs the crystal and cannot break it down. The phagolysosome is damaged, releasing contents into the cytosol, and potassium leaks out of the cell. Potassium efflux is one of the NLRP-3 triggers the trans lists."},
            {icon:"🔥", tone:"red", title:"IL-1 beta is produced without any microbe present", text:"The joint in acute gout is as inflamed as a septic joint.", why:"Caspase 1 cleaves pro-IL-1 into its active form, which drives fever, neutrophil recruitment and vasodilation. Nothing in this pathway requires a pathogen, which is why the inflammation is called sterile."},
            {icon:"💊", tone:"violet", title:"So blocking IL-1 treats the disease", text:"IL-1 antagonists are effective in gout flares and in autoinflammatory syndromes.", why:"If the single downstream product of the inflammasome is IL-1, neutralising IL-1 removes the consequence even though the crystal is still there. This is exactly the trans's point that IL-1 antagonists can be an effective form of management."}
          ]},
          {imp:"Autoinflammatory is not the same word as autoimmune. Autoinflammatory disease is innate: an inflammasome firing without a trigger, giving periodic fever. Autoimmune disease is adaptive: lymphocytes recognising self antigen."}
        ]},
        {t:"head", text:"Cytosolic receptors for nucleic acid {MK}"},
        {t:"table", title:"Table No. 8 · Cytosolic nucleic acid sensors", head:["Sensor","Where it sits","What it detects","Output"], rows:[
          ["**RIG-1** (retinoic acid-induced gene-1)","The cytosol of most cell types","RNA of viruses that replicate in the cytosol of infected cells","Stimulates production of the antiviral cytokine **type I IFN**"],
          ["**Cytosolic DNA receptors**","The cytosol","Microbial DNA, often derived from viruses in the cell, and self DNA","Activate the STING (stimulator of interferon genes) pathway, which also leads to production of type I IFN"]
        ]},
        {t:"head", text:"C-type lectin receptors and mannose receptors {MK}"},
        {t:"list", items:[
          "**C-type lectin receptors (CLRs)**, also known as dectins, are expressed on the plasma membrane of macrophages and dendritic cells. They detect fungal glycans and elicit inflammatory reactions to fungi.",
          "**Mannose receptors** recognise microbial sugars, which often contain terminal mannose residues, and induce phagocytosis of the microbes."
        ]},
        {t:"prose", text:"The mannose receptor illustrates the whole principle of pattern recognition in one example. Human cell-surface glycans are capped with **sialic acid**, while microbial glycans characteristically end in **mannose**. A receptor that binds terminal mannose therefore binds microbes and ignores host cells, with no learning required."}
      ]
    },
    {
      id: "m6.1-s6",
      title: "VI. Natural Killer Cells in Detail, and the Reactions of Innate Immunity",
      blocks: [
        {t:"head", text:"NK cells {MK}"},
        {t:"list", items:[
          "Make up **5% to 10%** of circulating lymphocytes.",
          "Recognize and destroy severely stressed or abnormal cells, meaning virus-infected and tumor cells.",
          "**Express CD16**, a **receptor for the IgG Fc** region.",
          "That CD16 receptor is what allows **antibody-dependent cellular cytotoxicity (ADCC)**: NK cells have the ability to lyse cells coated with IgG.",
          "Regulated by signals from activating and inhibitory receptors, so they are not activated unless needed."
        ]},
        {t:"prose", text:"Define **ADCC** carefully, because it is the one place where an innate cell is given adaptive specificity. The **Fc** region is the constant stem of an antibody. **CD16** binds that stem. So when an antibody made by the adaptive system coats a target cell, the NK cell grips the antibody rather than the target directly, and kills whatever the antibody chose. The specificity came from the B cell; the killing came from the NK cell."},
        {t:"head", text:"The two reactions of innate immunity {MK}"},
        {t:"prose", text:"Innate immunity provides host defense by two main reactions: inflammation and antiviral defense."},
        {t:"table", title:"Table No. 9 · Inflammation and antiviral defense", head:["Reaction","Components","What happens"], rows:[
          ["**Inflammation**","**Cytokines** and products of **complement**","They trigger the vascular and cellular components of inflammation. **Leukocytes destroy microbes** and ingest and eliminate damaged cells, and the process triggers repair of damaged tissues"],
          ["**Antiviral defense**","**Type I interferons**","They act on infected and uninfected cells, and activate enzymes that degrade viral nucleic acids and inhibit viral replication"],
          ["**Antiviral defense**","**NK cells**","**Direct killing** of the infected cell"]
        ]},
        {t:"prose", text:"Note the detail that type I interferons act on **uninfected** cells as well. An infected cell secretes interferon outward, putting its neighbours into an antiviral state before the virus reaches them. That is why the response contains spread rather than only clearing cells one at a time."}
      ]
    },
/* M6.1 part d: sections VII, VIII and IX */
    {
      id: "m6.1-s7",
      title: "VII. Adaptive Immunity and Lymphocyte Diversity",
      blocks: [
        {t:"prose", text:"**Adaptive immunity**, also called **acquired** or **specific immunity**, develops more slowly than innate immunity but is more powerful in combating infections. It consists of lymphocytes and their products, including antibodies, and is stimulated by exposure to microbes or foreign substances."},
        {t:"head", text:"The two arms {MK}"},
        {t:"table", title:"Table No. 10 · Humoral versus cellular immunity", head:["Arm","Protects against","Mediated by"], rows:[
          ["**Humoral immunity**","**Extracellular microbes and their toxins**","**B lymphocytes and antibodies**"],
          ["**Cellular immunity**","**Intracellular microbes** and **cancers**","**T lymphocytes**"]
        ]},
        {t:"prose", text:"The division follows from where the antigen is. An antibody is a soluble protein in extracellular fluid, so it can only reach a microbe that is also extracellular, or a toxin in the blood. Once a microbe is inside a host cell, antibody cannot touch it, and the only way to deal with it is to act on the infected cell itself, which is a T cell job."},
        {t:"figure", slot:"m6.1-f5", label:"Figure No. 5", caption:"Components of adaptive immunity, from antigen recognition to the effector response.", describes:"A timeline diagram showing B lymphocytes giving rise to antibodies and T lymphocytes giving rise to effector T cells, over a horizontal axis measured in days after infection."},
        {t:"key", label:"Two properties the trans stresses {MK}", items:[
          "Both classes of lymphocyte **express highly specific receptors for antigens**.",
          "**Immune surveillance** is not fixed: lymphocytes constantly circulate, which allows them to patrol the body during infection."
        ]},
        {t:"head", text:"Effector and memory cells {MK}"},
        {t:"list", items:[
          "Lymphocytes are anatomically segregated to interact only when stimulated by antigen.",
          "After activation they differentiate into **effector cells**, for microbe elimination, and memory cells, which react to the microbe in case it returns.",
          "Memory cells are the cells that remain vigilant and respond rapidly upon the return of a microbe; they are in a constant state of heightened awareness.",
          "The balance between the effector and memory cells is central to the function of adaptive immunity, and therefore to **longer protection**."
        ]},
        {t:"head", text:"Clonal selection {MK}"},
        {t:"prose", text:"**Clonal selection** is the process that helps the immune system effectively recognise and fight off specific pathogens. The numbers matter: **10 million to 1 billion unique clones**, written by the trans as `10` to the `7` through `10` to the `9`."},
        {t:"table", title:"Table No. 11 · Clonal selection, step by step {MK}", head:["Step","What happens"], rows:[
          ["**Before exposure**","Lymphocytes specific for a large number of antigens exist before exposure to antigen. Even before we encounter a pathogen, the body already has lymphocytes with specific receptors that can recognise millions of antigens"],
          ["**The clone**","Each group of identical lymphocytes is called a **clone**. Together they carry an estimated `10` million to `1` billion unique clones"],
          ["**On encounter**","An antigen does not activate the lymphocytes immediately. Only that rare clone will specifically recognise it"],
          ["**Expansion**","That clone **proliferates into many effector cells** to find the infected cells, and may also proliferate further into **memory cells** to protect in the future"],
          ["**The point**","With just a handful of specific lymphocytes, about `1` in `100,000`, the system can already mount a powerful defense"]
        ]},
        {t:"head", text:"Where the diversity comes from {MK}"},
        {t:"list", items:[
          "Antigen receptor diversity is generated by somatic recombination of the genes that encode antigen receptors.",
          "The process is **driven by RAG enzymes** (recombination-activating genes).",
          "When **RAG enzymes are mutated**, lymphocytes will fail to mature. The trans adds that this is how lymphoid cancers usually develop."
        ]},
        {t:"ai", title:"How a few hundred genes produce a billion receptors", items:[
          {p:"The trans names somatic recombination and RAG without describing the mechanism. This explanation is AI-written."},
          {h:"Diversity is assembled, not inherited"},
          {ol:[
            "The genome does not contain a billion receptor genes. It contains a modest library of gene **segments**, called V, D and J, for the antigen receptor chains.",
            "During lymphocyte development, **RAG1 and RAG2** cut the DNA and join one V to one D to one J, chosen essentially at random. Each developing cell therefore builds a different combination.",
            "Extra bases are added and removed at the joins, so even the same V, D and J combination produces different sequences in different cells.",
            "Two chains, each independently assembled, then pair, multiplying the possibilities again.",
            "The result is a repertoire of `10` million to `1` billion distinct receptors from a few hundred inherited segments, which is exactly the clone count the trans gives."
          ]},
          {imp:"Two clinical consequences follow. A **RAG mutation** stops this assembly, so no mature lymphocytes are made at all, which is the mechanism of a severe combined immunodeficiency in M6.2. And because RAG deliberately cuts chromosomal DNA, a mistake in rejoining can translocate an oncogene, which is why so many lymphoid cancers carry translocations involving antigen receptor loci."}
        ]}
      ]
    },
    {
      id: "m6.1-s8",
      title: "VIII. The Principal Classes of Lymphocytes",
      blocks: [
        {t:"figure", slot:"m6.1-f6", label:"Figure No. 6", caption:"Principal classes of lymphocytes and their functions.", describes:"A diagram with one row per lymphocyte class: B lymphocytes giving plasma cells and antibodies, helper T lymphocytes releasing cytokines, cytotoxic T lymphocytes killing an infected cell, and regulatory T lymphocytes suppressing the response."},
        {t:"prose", text:"The diagram summarises the major functions of the different lymphocyte populations, including the helper, cytotoxic and regulatory T lymphocytes. Take each in turn."},
        {t:"table", title:"Table No. 12 · The four lymphocyte populations {MK}", head:["Class","What it recognises","What it does"], rows:[
          ["**B lymphocytes**","A microbe, directly","Differentiates into plasma cells, which secrete antibodies. Those antibodies neutralize microbes, promote phagocytosis and activate the complement system"],
          ["**Helper T lymphocytes**","Microbial antigens presented by antigen-presenting cells, for example dendritic cells","Once activated, **release cytokines** that orchestrate the immune response, activate macrophages, and stimulate further proliferation and differentiation of T and B cells"],
          ["**Cytotoxic T lymphocytes**","Infected cells presented by MHC class I molecules on target cells","Also called **killer T lymphocytes**; they directly kill these infected cells to prevent further spread of infection"],
          ["**Regulatory T cells**","Self antigens and ongoing responses","Do not kill or eliminate, but regulate the immune response: they suppress or prevent excessive damage and maintain tolerance to self-antigens. ==Without them, development of autoimmunity occurs=="]
        ]},
        {t:"prose", text:"Three of the four act; the fourth restrains. That asymmetry is worth holding on to, because M6.2's autoimmune diseases are in large part diseases of the fourth category failing. The trans says it plainly: without regulatory T cells, autoimmunity develops."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does a B cell recognise a microbe directly while a T cell can only see antigen that has been presented to it?", answer:"Because their receptors read different kinds of structure. The **B cell receptor** is a membrane-bound antibody, and antibodies bind the **native three-dimensional shape** of a molecule on an intact microbe, which is why antibody can be raised against a sugar, a lipid or a folded protein surface. The **T cell receptor** cannot do this. It binds only a short **linear peptide** held in the groove of an **MHC** molecule on another cell's surface. That design has a purpose: it forces every T cell response to be a conversation between two cells, which lets the system check *where* the antigen came from. A peptide in **MHC class I** means it was made inside the presenting cell, so the correct response is to kill that cell. A peptide in **MHC class II** means it was taken up from outside, so the correct response is to help. A free-floating antigen with no cell attached therefore cannot trigger a T cell at all, which is a built-in safeguard against responding to debris."}
      ]
    },
    {
      id: "m6.1-s9",
      title: "IX. Myeloid Cells: Dendritic Cells and Macrophages",
      blocks: [
        {t:"prose", text:"**Myeloid cells** here means dendritic cells and macrophages. They are important because they bridge the innate and adaptive immune responses."},
        {t:"head", text:"Dendritic cells: four key features {MK}"},
        {t:"table", title:"Table No. 13 · Why dendritic cells are the best antigen-presenting cells", head:["Feature","Detail","Consequence"], rows:[
          ["**Strategically located**","Usually located under epithelia and in the interstitia of all tissues; in skin they are **Langerhans cells**","They sit at the main entry in which the microbes appear"],
          ["**Receptor-rich**","Express many Toll-like receptors and lectins","Allows them to capture and respond to a variety of microbes"],
          ["**Extremely mobile**","Once activated by microbes, they migrate to the T cell zones of lymphoid organs","They bring microbial products or antigens to the T cells there"],
          ["High levels of MHC","High **major histocompatibility complex** expression","Makes them very efficient at antigen presentation and B cell activation"]
        ]},
        {t:"head", text:"Follicular dendritic cells {MK}"},
        {t:"list", items:[
          "**Not true dendritic cells**, but specialized fibroblasts found in the germinal centers of lymph nodes.",
          "**Trap antigen-antibody complexes** and display them to B cells, which is important in the maturation of plasma cells and memory cells.",
          "**Do not present to T cells**; they function in **humoral immunity**."
        ]},
        {t:"note", label:"Naming trap", text:"Follicular dendritic cells share a name and a branched shape with ordinary dendritic cells but nothing else. Ordinary dendritic cells are bone-marrow-derived, present to T cells, and start the response. Follicular dendritic cells are fibroblasts, present to B cells in the germinal centre, and shape the antibody response after it has already begun."},
        {t:"head", text:"Macrophages {MK}"},
        {t:"list", items:[
          "Have both an **innate and an adaptive role**, and both a cellular and a humoral component role.",
          "**Function as antigen-presenting cells in T-cell activation.**",
          "Are key effector cells in certain forms of T-cell mediated immunity: T cells activate macrophages and enhance their ability to kill ingested intracellular microbes.",
          "Participate in the effector phase of humoral immunity: they readily phagocytose and destroy microbes opsonized by IgG antibodies or C3b complement fragments.",
          "In short, they bridge the innate and adaptive immune response by presenting antigens, executing T cell activity, and clearing antibody-opsonized pathogens."
        ]},
        {t:"prose", text:"The macrophage is therefore the cell on which both arms converge. The T cell tells it to kill better; the B cell's antibody tells it what to eat. Keep that in mind for Section XX, where the Th1 to macrophage axis is the whole mechanism of delayed-type hypersensitivity."}
      ]
    },
/* M6.1 part e: sections X, XI and XII */
    {
      id: "m6.1-s10",
      title: "X. Origin and Location of the Cells: The Lymphoid Organs",
      blocks: [
        {t:"head", text:"Primary lymphoid organs {MK}"},
        {t:"table", title:"Table No. 14 · Where lymphocytes are made", head:["Organ","What develops there"], rows:[
          ["**Thymus**","**Where T cells develop**"],
          ["**Bone marrow**","Where all other blood cells, including naive B cells, are produced"]
        ]},
        {t:"prose", text:"The distinction is worth naming explicitly. A **primary** lymphoid organ is where a lymphocyte is generated and matures before it has ever met antigen. A **secondary** lymphoid organ is where a mature but naive lymphocyte meets antigen and is activated. T cells are the odd ones out: they are born in the marrow but must travel to the thymus to mature, which is why the thymus appears on this list at all."},
        {t:"head", text:"Secondary lymphoid organs {MK}"},
        {t:"prose", text:"The trans lists **lymph nodes**, the spleen, and the mucosal and cutaneous lymphoid tissues."},
        {t:"note", label:"Notes from Batch 2028 {OT}", text:"Lymph nodes: tissues arrive through lymphatic vessels; dendritic cells bring microbes to presenting dendritic cells; B cells cluster into follicles and, once activated, form a germinal center; T cells and B cells are strategically organized, with B cells seen in the follicles and T cells in the paracortical areas, or in the spleen in periarteriolar sheaths. This compartmentalization ensures that they mount an effective immune response. The spleen plays a similar role to lymph nodes but mainly for blood-borne antigens. Mucosal and cutaneous lymphoid tissues can be found in the tonsils, Peyer's patches and the appendix, and protect against antigens entering through the gut."},
        {t:"figure", slot:"m6.1-f7", label:"Figure No. 7", caption:"Morphology of a lymph node. (A) The histology of a lymph node. (B) The migration of B cells and T cells into different regions of the lymph node.", describes:"Two panels. Panel A is a histologic section showing the cortex with rounded follicles and germinal centres, the paracortex beneath, and the medulla. Panel B is a schematic in which a dendritic cell carrying antigen enters through a lymphatic vessel and migrates to the T cell zone, while B cells home to the follicles."},
        {t:"head", text:"The anatomy of a lymph node, section by section {MK}"},
        {t:"table", title:"Table No. 15 · Which cell sits where", head:["Region","Cell population","Note"], rows:[
          ["**Lymphoid follicles**","**Naive B cells**","On activation they form a **germinal center**"],
          ["**Paracortex**","**T cells**","This is the zone the dendritic cell migrates to"],
          ["**Periarteriolar lymphoid sheath** (spleen)","**T cells**","The splenic equivalent of the paracortex"]
        ]},
        {t:"key", label:"How antigen reaches a lymph node {MK}", items:[
          "Secondary lymphoid tissues are compartmentalized to optimize interactions among antigens, antigen-presenting cells and lymphocytes.",
          "In lymph nodes, antigens from peripheral tissues are carried through the lymphatic vessels.",
          "**Dendritic cells capture and transport these antigens** to the lymph nodes.",
          "The antigens are presented to naive T cells in the paracortex, the T-cell zone.",
          "The **spleen performs a similar function** but is specialized for immune responses against blood-borne antigens."
        ]},
        {t:"ai", title:"Why the lymph node is built in compartments", items:[
          {p:"The trans says compartmentalisation optimises interaction but does not say how. This explanation is AI-written."},
          {h:"The problem is finding one cell in a million"},
          {why:[
            {icon:"🔍", tone:"violet", title:"The matching clone is vanishingly rare", text:"Only about one lymphocyte in a hundred thousand recognises any given antigen.", why:"If antigen and lymphocytes were scattered through the whole body, the two would essentially never meet in the few days available. Concentrating both in a small organ raises the collision rate by orders of magnitude."},
            {icon:"🧭", tone:"teal", title:"Chemokines sort the cells into zones", text:"B cells go to follicles, T cells to the paracortex, every time.", why:"Each cell type expresses a different chemokine receptor and each zone produces the matching chemokine. The result is a predictable address, so the dendritic cell arriving with antigen knows exactly where to find naive T cells."},
            {icon:"🤝", tone:"orange", title:"And then the zones have to meet", text:"An activated B cell needs help from an activated T cell at the follicle border.", why:"A B cell producing high-affinity, class-switched antibody must be licensed by a follicular helper T cell. Both cells change their chemokine receptors after activation and migrate to the boundary between the two zones, which is why the architecture must be adjacent as well as separate."}
          ]},
          {imp:"The swollen lymph node you palpate in infection is this architecture at work: germinal centres expanding in the follicles as B cell clones proliferate. Loss of the architecture, as in lymphoma, is one of the things a pathologist looks for on the node biopsy in Figure No. 7A."}
        ]}
      ]
    },
    {
      id: "m6.1-s11",
      title: "XI. The Major Histocompatibility Complex",
      blocks: [
        {t:"prose", text:"The major histocompatibility complex (MHC) molecules display peptide fragments of protein antigens for recognition by antigen-specific T cells. They are otherwise known as human leukocyte antigens (HLA), and the genes encoding MHC are clustered on chromosome 6."},
        {t:"prose", text:"They are **important in transplantation**, because differences in MHC or HLA between donor and recipient can trigger graft rejection. That is where the name comes from: *histocompatibility* is literally tissue compatibility, discovered through transplant experiments long before the antigen-presenting function was understood."},
        {t:"table", title:"Table No. 16 · MHC class I versus MHC class II {MK}", fromFig:"m6.1-f8", head:["Feature","MHC class I","MHC class II"], rows:[
          ["**Genes**","Encoded by **3 genes**: **HLA-A**, **HLA-B**, **HLA-C**","Encoded in **HLA-D**: **HLA-DP**, **HLA-DR**, **HLA-DQ**"],
          ["**Where expressed**","All nucleated cells and platelets","Found mainly on specialized immune cells: dendritic cells, macrophages and B cells, that is, the antigen-presenting cells"],
          ["**Source of the peptide**","**Peptides derived from cytoplasmic proteins**, which is to say **intracellular** antigens such as viral or tumor antigens","**Antigens derived from extracellular microbes**"],
          ["**Which T cell reads it**","**CD8+ T cells**, and ==it kills==","**CD4+ T cells**, and ==it helps=="]
        ]},
        {t:"figure", slot:"m6.1-f8", label:"Figure No. 8", caption:"(A) Location of the genes in the HLA complex on chromosome 6. (B) Structure of the HLA complex and of the HLA class I and class II molecules.", describes:"Panel A is a map of chromosome 6 showing the class II region with DP, DQ and DR, then the class III region, then the class I region with B, C and A. Panel B draws a class I molecule as a heavy chain with beta-2 microglobulin and a class II molecule as paired alpha and beta chains, each with a peptide in the binding groove."},
        {t:"ai", title:"Why class I is on every cell and class II on only a few", items:[
          {p:"The trans states the expression patterns as facts. This explanation of why they differ is AI-written."},
          {h:"Each class answers a different question"},
          {why:[
            {icon:"🫀", tone:"red", title:"Class I asks: is this cell infected?", text:"Every nucleated cell displays samples of what it is making in its own cytoplasm.", why:"Any cell in the body can be infected by a virus, so every cell must be able to report its internal state. A cell displaying a viral peptide in class I is saying that the virus is inside it, and the correct answer from a CD8+ T cell is to kill it. This is also why platelets, which carry no nucleus but can be infected or altered, are included."},
            {icon:"📢", tone:"teal", title:"Class II asks: what did I find outside?", text:"Only professional antigen-presenting cells sample the extracellular world and report on it.", why:"The peptide in class II came from something the cell ate, not from the cell itself, so displaying it does not mean the presenter is infected. Killing it would be wrong. The appropriate response is help, which is what a CD4+ T cell gives."},
            {icon:"🧬", tone:"violet", title:"And this is why transplants are rejected", text:"HLA mismatch between donor and recipient triggers graft rejection.", why:"Because class I sits on every nucleated cell in the graft, a recipient's T cells see foreign MHC on the whole organ at once, not on a few scattered cells. That is a far larger stimulus than any ordinary infection, which is why rejection is so vigorous."}
          ]},
          {imp:"The shorthand that carries both halves: class I, CD8, kills, every cell, inside. Class II, CD4, helps, antigen-presenting cells only, outside. Multiplying the class number by the CD number always gives eight."}
        ]}
      ]
    },
    {
      id: "m6.1-s12",
      title: "XII. Cytokines and the Helper T Cell Subsets",
      blocks: [
        {t:"prose", text:"**Cytokines** are the messenger molecules of the immune system: secreted proteins that allow immune cells to communicate. Molecularly defined cytokines are called interleukins, and most of these cytokines are interleukins, which mediate communication between leukocytes and act on different cells as well."},
        {t:"head", text:"The three modes of action {MK}"},
        {t:"table", title:"Table No. 17 · How a cytokine reaches its target", head:["Mode","Target"], rows:[
          ["**Autocrine**","Acts on the same cell that secreted it"],
          ["**Paracrine**","**Acts on nearby or neighboring cells**"],
          ["**Endocrine**","**Acts on distant cells**"]
        ]},
        {t:"head", text:"Cytokines by the response they serve {MK}"},
        {t:"table", title:"Table No. 18 · Cytokines grouped by function", head:["Group","Cytokines","What they do"], rows:[
          ["**Innate**","**TNF, IL-1, IL-12, type 1 IFNs, IFN-gamma**","**Induce inflammation and inhibit viral replication**"],
          ["**Adaptive, activating**","**IL-2, IL-4, IL-5, IL-17, IFN-gamma**","**Lymphocyte proliferation and differentiation**, and **activation of effector cells**"],
          ["**Adaptive, restraining**","**TGF-beta and IL-10**","**Limit and terminate immune responses**"],
          ["**Hematopoietic**","**CSFs**, colony stimulating factors","Induce bone marrow to produce new blood cell progenitors"]
        ]},
        {t:"prose", text:"Naive CD4+ T cells are activated by antigen-presenting cells and can differentiate into specialized helper T-cell subsets depending on the cytokine signals they receive. {OT} This is the central idea of the section: the same naive cell becomes a different kind of helper depending on what the dendritic cell tells it, and which helper it becomes decides which disease it can cause."},
        {t:"figure", slot:"m6.1-f9", label:"Figure No. 9", caption:"Subsets of helper T cells, with the cytokines that induce each subset, the cytokines each produces, and the immune reactions and diseases each drives.", describes:"A branching diagram from a naive CD4+ T cell to the Th1, Th2 and Th17 subsets. For each branch the inducing cytokines, the signature cytokines produced, the target cells activated and the associated host defence and disease are listed in columns."},
        {t:"table", title:"Table No. 19 · The helper T cell subsets {MK}", head:["Subset","Induced by","Produces","Defends against","Disease when overactive"], rows:[
          ["**Th1**","IFN-gamma and IL-12","IFN-gamma","Secretes and activates macrophages, which makes it the key defender against intracellular microbes","Chronic inflammatory diseases and autoimmune diseases"],
          ["**Th2**","IL-4","IL-4, IL-5 and IL-13, which stimulate IgE production","Responsible for the alternative pathway in macrophage activation; IL-5 is mainly responsible for parasitic infection","Allergic diseases"],
          ["**Th17**","**IL-6, IL-1, IL-23, TGF-beta**","**IL-17 and IL-22**","**Recruitment of neutrophils**; defends against **extracellular bacteria and fungi**","**Chronic inflammatory and autoimmune diseases**"],
          ["**Tfh**","Not stated by the trans","IL-21, IL-4, IL-13","Defends against extracellular pathogens; rather than stimulating other white blood cells it mainly targets B cells for antibody production","Not stated by the trans"]
        ]},
        {t:"note", label:"Source note", text:"The trans gives Tfh its own heading alongside Th1, Th2 and Th17 but does not list its inducing cytokines or its associated diseases, so those cells are left blank rather than filled from elsewhere. Tfh stands for follicular helper T cell, the subset that works with B cells in the germinal centre described in Section X."},
        {t:"note", label:"Assignment", text:"The trans carries an assignment at this point: read the overview of Lymphocyte Activation and Immune Responses, Robbins pages 177 to 180."},
        {t:"ai", title:"Why the helper subset decides the disease", items:[
          {p:"The trans lists each subset with its diseases. This explanation of the pattern is AI-written."},
          {h:"Each subset recruits a different effector cell, and that cell causes the damage"},
          {why:[
            {icon:"🦠", tone:"violet", title:"Th1 recruits the macrophage", text:"IFN-gamma activates macrophages for intracellular killing.", why:"An activated macrophage kills the organisms it has swallowed, which is what controls mycobacteria. When the stimulus does not stop, the same macrophages form granulomas and fibrosis, which is the tissue injury of chronic inflammatory and autoimmune disease."},
            {icon:"🤧", tone:"orange", title:"Th2 recruits the eosinophil and the mast cell", text:"IL-4 and IL-13 drive IgE; IL-5 drives eosinophils.", why:"IgE arms mast cells and eosinophils, which is the correct response to a helminth too large to phagocytose. Pointed at pollen or peanut instead, the identical machinery is allergy, which is why the trans says most Type I disorders are caused by excessive Th2 responses."},
            {icon:"🧪", tone:"teal", title:"Th17 recruits the neutrophil", text:"IL-17 and IL-22 summon neutrophils and monocytes.", why:"Neutrophils clear extracellular bacteria and fungi. Unchecked neutrophil recruitment is the mechanism behind psoriasis and part of inflammatory bowel disease, both listed in Figure No. 21."}
          ]},
          {trick:"Learn each subset as a three-link chain: inducing cytokine, signature cytokine, recruited cell. Th1: IL-12, IFN-gamma, macrophage. Th2: IL-4, IL-4 and IL-5, eosinophil and mast cell. Th17: IL-23, IL-17, neutrophil."}
        ]}
      ]
    },
/* M6.1 part f: sections XIII and XIV */
    {
      id: "m6.1-s13",
      title: "XIII. Hypersensitivity: The General Principles",
      blocks: [
        {t:"prose", text:"**Hypersensitivity** implies an excessive, heightened or harmful reaction or response to an antigen. It is the second half of the module and the clinical payoff of everything above."},
        {t:"head", text:"Where the antigen comes from {MK}"},
        {t:"list", items:[
          "Hypersensitivity can be elicited by exogenous environmental antigens or by endogenous self antigens.",
          "**Allergy**: common reactions to **environmental antigens**.",
          "**Autoimmune diseases**: immune responses against **self, or autologous, antigens**."
        ]},
        {t:"head", text:"Why it happens {MK}"},
        {t:"list", items:[
          "It results from an imbalance between effector and control mechanisms of immune responses. Section VIII's regulatory T cells are the control mechanism in question.",
          "It is often associated with the inheritance of particular susceptibility genes: genetic susceptibility, including particular HLA alleles, can predispose someone to hypersensitivity reactions.",
          "The mechanisms of tissue injury are the same as the effector mechanisms of defense against infectious pathogens."
        ]},
        {t:"figure", slot:"m6.1-f10", label:"Figure No. 10", caption:"Mechanisms of hypersensitivity reactions, set out type by type.", describes:"A four-row table giving, for each of Types I to IV, the immune mechanism, the histopathologic lesion and prototypical disorders."},
        {t:"table", title:"Table No. 20 · The four types of hypersensitivity at a glance {MK}", head:["Type","Name","Mediator","Core mechanism","Prototype"], rows:[
          ["**Type I**","**Immediate hypersensitivity**","**IgE** on **mast cells**","Antigen binds IgE on mast cells, which degranulate","**Anaphylaxis**, asthma, allergic rhinitis"],
          ["**Type II**","**Antibody-mediated**","**IgG**, and **IgM in some cases**","Antibody binds antigen **on cell surfaces or in extracellular matrix**","Autoimmune hemolytic anemia, Goodpasture syndrome, myasthenia gravis"],
          ["**Type III**","**Immune complex-mediated**","**Antigen-antibody complexes**, mainly **IgG**","Complexes form **in circulation** and are **deposited in tissues**","**Systemic lupus erythematosus**, serum sickness"],
          ["**Type IV**","**T cell-mediated**, or **delayed hypersensitivity**","**CD4+ T cells**, sometimes **CD8+**","Cytokine-driven inflammation, or direct cytotoxicity","**Tuberculin skin test**, contact sensitivity, type 1 diabetes"]
        ]},
        {t:"prose", text:"Note where the dividing lines fall. Types I, II and III are all **antibody-mediated**; only the antibody class and the location of the antigen change. Type IV alone is **cell-mediated**, which is why it is slow: there is no preformed antibody, so cells must be recruited and cytokines made before anything happens."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why is the distinction between Type II and Type III worth making, when both are IgG-mediated and both cause inflammation?", answer:"Because the location of the antigen decides the pattern of disease and therefore the clinical picture. In **Type II** the antigen is **fixed**: it is already on a cell surface or in a basement membrane, so the antibody binds there and the injury is confined to **that one tissue**. Goodpasture antibody binds glomerular and alveolar basement membrane and nothing else, so the patient has nephritis and lung haemorrhage and is otherwise well. In **Type III** the antigen is **soluble and circulating**, so complexes form in the blood and are then deposited wherever the physics of filtration takes them, chiefly the kidneys, joints and small vessels. The injury is therefore systemic and apparently unrelated to the antigen: a patient with serum sickness from horse antithymocyte globulin develops arthritis, vasculitis and nephritis, none of which contain the original antigen. The old-trans box in Section XV states exactly this: in type II antibodies bind directly to antigens on the surfaces of organs, while in type III the complexes form in circulation and then get deposited in tissues."}
      ]
    },
    {
      id: "m6.1-s14",
      title: "XIV. Immediate (Type I) Hypersensitivity",
      blocks: [
        {t:"prose", text:"A rapid immunologic reaction occurring in a previously sensitized individual, triggered by the binding of an antigen to IgE antibody on the surface of mast cells. The word *previously sensitized* is doing real work: the first exposure makes the IgE and causes nothing, and the second exposure causes the reaction."},
        {t:"head", text:"Systemic versus local {MK}"},
        {t:"list", items:[
          "**Systemic disorder**: **anaphylaxis**, or **anaphylactic shock**.",
          "**Local reaction**: allergic rhinitis, urticaria, asthma, and food allergy, such as peanut allergy after peanut ingestion."
        ]},
        {t:"prose", text:"Most disorders are caused by excessive Th2 responses, which play a central role in stimulating IgE production and inflammation. That sentence connects this section back to Table No. 19: Type I hypersensitivity is Th2 immunity aimed at a harmless antigen."},
        {t:"head", text:"The two phases {MK}"},
        {t:"table", title:"Table No. 21 · Immediate and late-phase reactions", head:["Feature","Immediate reaction","Late-phase reaction"], rows:[
          ["**Timing**","**Within minutes** after allergen exposure","Approximately **2 to 24 hours** after exposure"],
          ["**Dominant process**","**Mast cell mediator release**","**Inflammation and cellular infiltration**"],
          ["**Major effects**","**Vasodilation**; **increased vascular permeability** leading to **edema**; **smooth-muscle spasm**; **mucus secretion**","Infiltration by **eosinophils**, **neutrophils**, **basophils** and **Th2 cells**"],
          ["**Appearance**","**Congestion** and **edema**, but **no inflammation yet**","**More inflammatory** than the initial response"]
        ]},
        {t:"head", text:"The mediators of the immediate reaction {MK}"},
        {t:"table", title:"Table No. 22 · Which mediator causes which effect", head:["Mediator","Effect"], rows:[
          ["**Histamine**","**Vasodilation** and **leaky vessels**"],
          ["**Leukotrienes**","**Bronchospasm** and **mucus**"],
          ["**Prostaglandins**","Listed by the trans among the mast-cell mediators of this phase"]
        ]},
        {t:"figure", slot:"m6.1-f11", label:"Figure No. 11", caption:"Immediate phase, occurring within minutes, with vasodilation, congestion, edema and smooth muscle spasm; late phase, occurring 2 to 24 hours later, with an inflammatory infiltrate rich in eosinophils, neutrophils and T cells.", describes:"A graph of the reaction over time with two peaks, beside paired histology images showing early oedema and congestion and then a dense inflammatory infiltrate."},
        {t:"head", text:"Mast cell activation in Type I hypersensitivity {MK}"},
        {t:"prose", text:"Allergen binds to IgE antibodies that are attached to receptors on mast cells. This causes **mast-cell activation** and the release of three major types of mediators: **preformed granules**, **membrane phospholipids** and **cytokines and chemokines**."},
        {t:"table", title:"Table No. 23 · The three classes of mast cell mediator {MK}", head:["Class","Members","Action"], rows:[
          ["**Preformed granule mediators**","**Histamine**","**Induces vasodilation** and **bronchospasm**"],
          ["**Preformed granule mediators**","**Proteases**","**Cause tissue damage**"],
          ["**Preformed granule mediators**","**Proteoglycans** and **heparin**","Listed by the trans as granule contents"],
          ["**Membrane phospholipids**","**Platelet activating factor (PAF)**","**Induces degranulation** {OT}"],
          ["**Membrane phospholipids**","**Arachidonic acid**, metabolised to **prostaglandins**","**Mediate vasodilation**"],
          ["**Membrane phospholipids**","**Arachidonic acid**, metabolised to **leukotrienes** **LTC4, LTD4, LTE4**","**Pro-inflammatory response**"],
          ["**Cytokines and chemokines**","TNF, IL-4, IL-5","Allow recruitment of cells for further inflammation and initiate late phase reactions"]
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m6.1-f12", label:"Figure No. 12", caption:"Mast cell activation response.", describes:"A mast cell diagram with IgE bound to its surface receptors, an allergen cross-linking two IgE molecules, and arrows to the three mediator classes released."},
          {t:"figure", slot:"m6.1-f13", label:"Figure No. 13", caption:"Type I hypersensitivity: the sequence of the immediate reaction.", describes:"A vertical flow from allergen exposure through IgE production by plasma cells, binding of IgE to mast cells, repeat exposure and cross-linking, degranulation, mediator release and finally the immediate and late phase effects."}
        ]},
        {t:"ai", title:"Why the first exposure to a peanut does nothing and the second one can kill", items:[
          {p:"The trans says the reaction occurs in a previously sensitized individual but does not walk through the two exposures. This explanation is AI-written."},
          {h:"Sensitisation and challenge are two separate events"},
          {ol:[
            "**First exposure, sensitisation.** The allergen is taken up and presented, and in a predisposed person the response is driven by **Th2** cells. **IL-4** and **IL-13** cause the B cell to class-switch to **IgE**.",
            "That IgE does not stay in the plasma. It binds with very high affinity to **Fc-epsilon receptors on mast cells** in the skin, airway and gut, where it can sit for weeks. The person feels nothing: this is why the first peanut is uneventful.",
            "**Second exposure, challenge.** The allergen now meets IgE already in place and **cross-links two adjacent IgE molecules** on the same mast cell.",
            "Cross-linking is the activating signal. The mast cell **degranulates within seconds**, releasing preformed histamine, and begins generating leukotrienes from membrane phospholipid.",
            "Because the mediators are preformed and the cells are already positioned in tissue, nothing has to be synthesised or recruited, which is why the reaction is measured in minutes and can reach anaphylaxis."
          ]},
          {imp:"This explains the treatment too. **Adrenaline** works in seconds because it directly opposes the mediators: vasoconstriction against the vasodilation, bronchodilation against the smooth muscle spasm. **Antihistamines and corticosteroids** do not, which is why they are never the first drug in anaphylaxis."}
        ]},
        {t:"figure", slot:"m6.1-f14", label:"Figure No. 14", caption:"Diseases associated with Type I hypersensitivity, with the clinical and pathologic manifestations of each.", describes:"A two-column table listing anaphylaxis, bronchial asthma, allergic rhinitis and sinusitis, and food allergies against their clinical and pathologic manifestations."},
        {t:"table", title:"Table No. 24 · Figure No. 14 typed out {BK}", fromFig:"m6.1-f14", head:["Clinical syndrome","Clinical and pathologic manifestations"], rows:[
          ["**Anaphylaxis**, which may be caused by drugs, bee sting or food","Fall in blood pressure (shock) caused by vascular dilation; airway obstruction due to laryngeal edema"],
          ["**Bronchial asthma**","Airway obstruction caused by bronchial smooth muscle hyperactivity; inflammation and tissue injury caused by the late-phase reaction"],
          ["**Allergic rhinitis, sinusitis (hay fever)**","**Increased mucus secretion**; **inflammation of the upper airways and sinuses**"],
          ["**Food allergies**","**Increased peristalsis** due to **contraction of intestinal muscles**"]
        ]}
      ]
    },
/* M6.1 part g: sections XV, XVI and XVII */
    {
      id: "m6.1-s15",
      title: "XV. Antibody-Mediated (Type II) Hypersensitivity",
      blocks: [
        {t:"prose", text:"In Type II hypersensitivity, antibodies react with antigens present on cell surfaces or in the extracellular matrix. They cause disease by destroying these cells, triggering inflammation, or interfering with normal functions. The **main antibodies** are **IgG**, and IgM in some cases."},
        {t:"prose", text:"Those three verbs, destroying, triggering inflammation and interfering, are the three mechanisms the rest of this section works through, and the trans gives each its own list of diseases."},
        {t:"figure", slot:"m6.1-f15", label:"Figure No. 15", caption:"Mechanisms of Type II hypersensitivity.", describes:"Three stacked panels: opsonisation and phagocytosis of an antibody-coated cell, complement- and Fc-receptor-mediated recruitment of neutrophils causing inflammation, and antibody binding to a receptor and altering its function without any cell injury."},
        {t:"head", text:"Mechanism 1: opsonization and phagocytosis {MK}"},
        {t:"list", items:[
          "**Antibodies act as opsonins**, and **affected cells are coated for phagocytosis**.",
          "Opsonized cells are recognized by Fc receptors on phagocytes and by **C3b receptors**.",
          "Complement activation occurs after coating. C3b aids in the destruction of the cell via opsonization and phagocytosis, and there is activation of the membrane attack complex.",
          "Clinical examples: **transfusion reaction**, hemolytic disease of the newborn, autoimmune hemolytic anemia, drug-induced red blood cell destruction."
        ]},
        {t:"prose", text:"Define the **membrane attack complex (MAC)**: the terminal complement components C5b through C9 assembled into a pore that punches through the target membrane, causing osmotic lysis. Opsonisation hands the cell to a phagocyte; the MAC destroys it where it stands. Both routes end in the loss of the coated cell, which is why every example in this group is a cytopenia."},
        {t:"head", text:"Mechanism 2: antibody-mediated inflammation {MK}"},
        {t:"list", items:[
          "**Antibodies are deposited in the tissues**, classically in the **basement membrane**.",
          "Antibodies bind to antigens and activate the complement system. C3a and C5a recruit neutrophils and monocytes.",
          "Engagement of Fc receptors on leukocytes by tissue-bound antibodies activates the leukocyte, leading to the **release of proteases** and the production of reactive oxygen species, resulting in both inflammation and tissue injury.",
          "Clinical examples: **Goodpasture syndrome**, some forms of glomerulonephritis, vasculitis, antibody-mediated graft rejection."
        ]},
        {t:"note", label:"Keep C3a, C5a and C3b apart", text:"C3b stays attached to the target and acts as an opsonin, which is mechanism 1. C3a and C5a are small fragments that diffuse away and act as chemoattractants and anaphylatoxins, recruiting neutrophils, which is mechanism 2. The same complement cascade therefore drives both mechanisms by different fragments."},
        {t:"head", text:"Mechanism 3: cellular dysfunction {MK}"},
        {t:"prose", text:"Here the antibody does not cause inflammation, cell injury or tissue injury, but rather interferes with receptor function. The target cell survives; it simply stops behaving correctly. This is the mechanism that produces disease with an essentially normal biopsy."},
        {t:"table", title:"Table No. 25 · The three cellular dysfunction diseases {MK}", head:["Disease","Receptor involved","What the antibody does","Result"], rows:[
          ["**Myasthenia gravis**","The **acetylcholine receptor**","Interferes with the binding of acetylcholine to its receptor","Blocking: muscle weakness and paralysis"],
          ["**Graves' disease**","The **TSH receptor**","Thyroid-stimulating immunoglobulins bind to and activate TSH receptors","Stimulating: **excessive hormone production**, hyperthyroidism"],
          ["**Pernicious anemia**","**Intrinsic factor**","**Intrinsic factor is blocked**","**Damaged parietal cells** and failure of vitamin B12 absorption"]
        ]},
        {t:"prose", text:"Notice that the antibody can block or stimulate. **Myasthenia gravis** and **pernicious anemia** are blocking antibodies, so the organ underfunctions. **Graves' disease** is a stimulating antibody, so the thyroid behaves as though TSH were permanently high, which is why the patient is hyperthyroid while serum TSH is suppressed."},
        {t:"figure", slot:"m6.1-f16", label:"Figure No. 16", caption:"Examples of antibody-mediated diseases (Type II hypersensitivity), with target antigen, mechanism of disease and clinicopathologic manifestations.", describes:"A four-column table listing autoimmune hemolytic anemia, autoimmune thrombocytopenic purpura, pemphigus vulgaris, vasculitis caused by ANCA, Goodpasture syndrome, acute rheumatic fever, myasthenia gravis, Graves disease and pernicious anemia."},
        {t:"table", title:"Table No. 26 · Figure No. 16 typed out {BK}", fromFig:"m6.1-f16", head:["Disease","Target antigen","Mechanism of disease","Clinicopathologic manifestations"], rows:[
          ["**Autoimmune hemolytic anemia**","Red cell membrane proteins (Rh blood group antigens, I antigen)","Opsonization and phagocytosis of red cells","Hemolysis, anemia"],
          ["**Autoimmune thrombocytopenic purpura**","Platelet membrane proteins (Gpllb/llla integrin)","Opsonization and phagocytosis of platelets","Bleeding"],
          ["**Pemphigus vulgaris**","Proteins in intercellular junctions of epidermal cells (desmogleins)","Antibody-mediated activation of proteases, disruption of intercellular adhesions","Skin vesicles (bullae)"],
          ["**Vasculitis caused by ANCA**","Neutrophil granule proteins, presumably released from activated neutrophils","Neutrophil degranulation and inflammation","Vasculitis"],
          ["**Goodpasture syndrome**","Noncollagenous protein in basement membranes of kidney glomeruli and lung alveoli","Complement- and Fc receptor-mediated inflammation","Nephritis, lung hemorrhage"],
          ["**Acute rheumatic fever**","Streptococcal cell wall antigen; antibody cross-reacts with myocardial antigen","Inflammation, macrophage activation","Myocarditis, arthritis"],
          ["**Myasthenia gravis**","Acetylcholine receptor","Antibody inhibits acetylcholine binding, complement-mediated injury","Muscle weakness, paralysis"],
          ["**Graves disease (hyperthyroidism)**","TSH receptor","Antibody-mediated stimulation of TSH receptors","Hyperthyroidism"],
          ["**Pernicious anemia**","Intrinsic factor of gastric parietal cells","Neutralization of intrinsic factor and injury to parietal epithelial cells, decreased absorption of vitamin B12","Abnormal hematopoiesis, anemia, spinal cord injury"]
        ]}
      ]
    },
    {
      id: "m6.1-s16",
      title: "XVI. Immune Complex-Mediated (Type III) Hypersensitivity",
      blocks: [
        {t:"note", label:"Notes from Batch 2028 {OT}", text:"Antigen-antibody complexes produce tissue damage mainly by eliciting inflammation at the sites of deposition. The difference between type II and type III is that in type II antibodies will directly bind to antigens on the surfaces of organs, while in type III antigen-antibody complexes will form in circulation and then get deposited in tissues, usually in kidneys and joints. Antigen-antibody complexes are said to be more pathogenic when they are in medium sized vessels; complement activation is observed when they are deposited in vessel walls. The usual pathologic outcome is vasculitis. Example: systemic lupus erythematosus."},
        {t:"prose", text:"Take that box apart, because it carries the whole section. Complexes form **in the circulation**, not on a target organ. Where they land is decided by **vessel calibre and filtration**, which is why the kidneys, joints and small vessels are hit. And because the complexes activate complement in the **vessel wall**, the lesion that results is a **vasculitis**, regardless of what the original antigen was."},
        {t:"head", text:"The three steps {MK}"},
        {t:"figure", slot:"m6.1-f17", label:"Figure No. 17", caption:"Steps in antigen-antibody complex formation.", describes:"A vertical three-stage diagram: antigen entering the circulation and binding antibody, the resulting complexes lodging in a vessel wall, and neutrophils arriving to produce inflammation and vessel injury."},
        {t:"flow", label:"Diagram 2", title:"Immune complex disease in three steps", nodes:[
          {t:"Immune complex formation", sub:"Antigens enter the circulation and bind antibodies, mainly IgG"},
          {t:"Immune complex deposition", sub:"Complexes are trapped in vessel walls, particularly in the kidneys, joints and small blood vessels; the complement system is activated at this step"},
          {t:"Inflammation and tissue injury", sub:"Neutrophils release enzymes and reactive oxygen species, platelets aggregate, giving vasculitis and fibrinoid necrosis"}
        ]},
        {t:"prose", text:"Define **fibrinoid necrosis**, since it is the histologic signature of this type: a bright pink, smudgy appearance of a vessel wall on H and E, produced by plasma proteins including fibrin leaking into the damaged wall and mixing with necrotic smooth muscle. Seeing it tells the pathologist that immune complexes and complement have been at work there."},
        {t:"table", title:"Table No. 27 · Diseases associated with Type III hypersensitivity {MK}", head:["Disease","Antigen involved","Clinicopathologic manifestations"], rows:[
          ["**Systemic lupus erythematosus** (most common)","**Nuclear antigens**","**Nephritis, skin lesions, arthritis**, others"],
          ["**Poststreptococcal glomerulonephritis**","**Streptococcal cell wall antigens**, which may be *planted* in the glomerular basement membrane","**Nephritis**"],
          ["**Polyarteritis nodosa**","**Hepatitis B virus antigens** in some cases","**Systemic vasculitis**"],
          ["**Reactive arthritis**","**Bacterial antigens**, for example *Yersinia*","**Acute arthritis**"],
          ["**Serum sickness** (hallmark of type III)","**Various proteins**, for example a foreign serum protein such as horse antithymocyte globulin","**Arthritis, vasculitis, nephritis**"],
          ["**Arthus reaction** (experimental)","**Various foreign proteins**","**Cutaneous vasculitis**"]
        ]},
        {t:"ai", title:"Why serum sickness is called the hallmark of Type III", items:[
          {p:"The trans marks serum sickness as the hallmark without saying why. This explanation is AI-written."},
          {h:"It is the one situation where the whole sequence can be watched from the start"},
          {ol:[
            "A large dose of **foreign protein**, classically horse serum, is injected. For about a week nothing happens: the host has not yet made antibody.",
            "Antibody appears around day `7` to `10`, while antigen is still circulating. For a short window the two are present together in **roughly equivalent amounts**.",
            "In that window, complexes of **intermediate size** form. They are too small to be cleared efficiently by phagocytes but too large to pass through unhindered, so they lodge in vessel walls, which is the old-trans point that medium-sized complexes are the most pathogenic.",
            "**Complement is activated** at the deposition sites. C3a and C5a recruit neutrophils, which release enzymes and reactive oxygen species.",
            "The patient develops **fever, arthritis, vasculitic rash and nephritis** roughly ten days after a single injection, and then recovers as antigen is cleared."
          ]},
          {imp:"The one-dose, one-timeline course is what makes it the teaching model: antigen in, lag, complexes, deposition, inflammation, resolution. Systemic lupus erythematosus is the same mechanism run continuously, because the antigen is nuclear material the patient never stops producing."}
        ]}
      ]
    },
/* M6.1 part h: sections XVII, XVIII and XIX */
    {
      id: "m6.1-s17",
      title: "XVII. T Cell-Mediated (Type IV) Hypersensitivity",
      blocks: [
        {t:"prose", text:"Also known as **delayed hypersensitivity**. Cell-mediated hypersensitivity is caused mainly by inflammation resulting from cytokines produced by CD4+ T cells, and sometimes by CD8+ cells."},
        {t:"key", label:"The two cells, and the difference between them {MK}", items:[
          "CD4+ will not directly harm the cells: the cytokines produced will elicit the response.",
          "**CD8+ is cytotoxic**: it can **directly kill the affected cells**.",
          "The reaction usually peaks at 24 to 48 hours after antigen exposure, because cytokines must be produced first to induce inflammation."
        ]},
        {t:"figure", slot:"m6.1-f18", label:"Figure No. 18", caption:"Mechanisms of T cell-mediated (Type IV) hypersensitivity reactions.", describes:"Two panels. The upper panel shows cytokine-mediated inflammation: an antigen-presenting cell activating a CD4+ T cell, which secretes cytokines that recruit and activate inflammatory cells leading to tissue injury. The lower panel shows T cell-mediated cytolysis: a CD8+ T cell recognising antigen on a target cell and killing it directly."},
        {t:"head", text:"CD4+ T cell-mediated inflammation {MK}"},
        {t:"prose", text:"When naive CD4+ T cells encounter antigen presented by dendritic cells, they differentiate into Th1 and Th17 subsets. The two subsets then recruit different effector cells, which is the same logic as Table No. 19."},
        {t:"table", title:"Table No. 28 · Th1 and Th17 in delayed hypersensitivity", head:["Subset","Cytokine secreted","Cell recruited or activated","Consequence"], rows:[
          ["**Th1**","IFN-gamma","Activates macrophages, the classical pathway","These macrophages become powerful killers but also contribute to tissue injury and fibrosis when overactivated"],
          ["**Th17**","**IL-17 and IL-22**","**Recruit neutrophils and monocytes**","**Amplifying inflammation**"]
        ]},
        {t:"figure", slot:"m6.1-f19", label:"Figure No. 19", caption:"CD4+ T cell-mediated inflammation: the antigen-presenting cell activates a CD4+ T cell, whose cytokines drive inflammation and tissue injury.", describes:"A panel in which an APC presents antigen to a CD4+ T cell, which secretes cytokines that recruit inflammatory cells to the tissue."},
        {t:"figure", slot:"m6.1-f19b", label:"Figure No. 19 (second)", caption:"CD8+ T cell-mediated cytolysis: the CD8+ T cell recognises antigen on the target cell and kills it directly.", describes:"A panel in which a CD8+ T cell engages a target cell displaying antigen on MHC class I and induces cell killing and tissue injury."},
        {t:"note", label:"Source note", text:"The trans places two panels under the single caption Figure No. 19 CD4+ T cell and CD8+ T cell. Both are kept here, and the second is labelled Figure No. 19 (second)."},
        {t:"head", text:"CD8+ T cell-mediated cytotoxicity {MK}"},
        {t:"list", items:[
          "CD8+ cytotoxic T lymphocytes (CTLs) recognize antigen presented by MHC class I molecules, as in Section XI.",
          "They kill target cells through **two main mechanisms**: perforin and granzymes, which induce apoptosis, and the Fas-FasL interaction, which is another apoptotic pathway.",
          "This is important in viral infections, graft rejection, and autoimmune diseases like type 1 diabetes."
        ]},
        {t:"prose", text:"Define the two killing routes. **Perforin** polymerises in the target membrane to let **granzymes**, which are serine proteases, enter the cytoplasm, where they activate caspases. **Fas ligand** on the T cell engages **Fas** on the target, triggering the same caspase cascade from the receptor. Both routes end in **apoptosis** rather than necrosis, which matters: the target dies with its membrane intact, so viral particles inside it are not spilled into the tissue."}
      ]
    },
    {
      id: "m6.1-s18",
      title: "XVIII. The Classic Example: Delayed-Type Hypersensitivity and the Tuberculin Test",
      blocks: [
        {t:"prose", text:"The prototype reaction is the tuberculin skin test, and the trans walks through it twice, which is a signal that it is examinable. Injected antigen is recognized by sensitized T cells, and within 24 to 72 hours you see redness and induration at the site."},
        {t:"head", text:"The time course {BK}"},
        {t:"list", items:[
          "In a **previously exposed individual**: reddening and induration of the site at 8 to 12 hours.",
          "**Peak in 24 to 72 hours**, then **slowly subside**."
        ]},
        {t:"head", text:"The histology {MK}"},
        {t:"list", items:[
          "**Histology shows perivascular cuffing** of **CD4+ T cells and macrophages**. The trans glosses cuffing as the presence of cells around the areas of the vessels.",
          "In perivascular cuffing, **vessels cannot be recognized** because they are almost completely surrounded by mononuclear inflammatory cells.",
          "There is associated edema and fibrin deposition in the stroma or parenchyma.",
          "Perivascular cuffing is **present in granulomatous conditions**."
        ]},
        {t:"head", text:"The method {MK}"},
        {t:"flow", label:"Diagram 3", title:"Performing and reading a tuberculin skin test", nodes:[
          {t:"Inject", sub:"Purified protein derivative intradermally on the inner surface of the forearm"},
          {t:"A wheal forms", sub:"Triggered by the intradermal injection"},
          {t:"Mark it", sub:"Encircle the margins of the wheal"},
          {t:"Read at 24 hours and beyond", sub:"See whether the wheal has increased or gone beyond the encircled margins"}
        ]},
        {t:"case", kind:"question", label:"Question", prompt:"What does a positive reaction to the tuberculin skin test imply? Does it mean that the patient has active TB?", answer:"**No.** A positive result implies that the immune system of an individual has been exposed to *Mycobacterium tuberculosis* at some point in their life. The test is therefore limited to screening only and is **not definitive**, because a previous reaction that may already have been treated or managed may still become positive. It still needs to be correlated clinically with the manifestations of the patient."},
        {t:"figure", slot:"m6.1-f20", label:"Figure No. 20", caption:"Delayed hypersensitivity skin reaction. (A) Perivascular cuffing. (B) CD4+ T cells stained using immunoperoxidase.", describes:"Two photomicrographs. Panel A shows dermal vessels surrounded by dense collars of mononuclear cells so that the vessel lumen is hard to identify. Panel B shows the same infiltrate with CD4+ cells stained brown by immunoperoxidase."},
        {t:"ai", title:"Why the tuberculin reaction is delayed and indurated rather than immediate and swollen", items:[
          {p:"The trans gives the 24 to 72 hour timing and the induration without connecting them to the mechanism. This explanation is AI-written."},
          {h:"Compare it directly with the Type I wheal"},
          {why:[
            {icon:"⏱️", tone:"orange", title:"Nothing is preformed, so nothing is instant", text:"The Type I reaction peaks in minutes; this one takes a day or more.", why:"In Type I the mediators are already in mast cell granules and the cells are already in the dermis. Here the memory T cell must first find its antigen, then make cytokines, which must then recruit monocytes from the blood. Each step costs hours, which is the whole meaning of the word delayed."},
            {icon:"🪨", tone:"violet", title:"Induration, not oedema, because the swelling is cellular", text:"The lesion is firm to the finger rather than soft and fluid.", why:"A Type I wheal is plasma leaking from vessels, so it is soft and resolves quickly. The tuberculin lesion is a dense accumulation of T cells and macrophages around vessels, the perivascular cuffing of Figure No. 20, together with fibrin deposition. Cells and fibrin feel firm, which is why induration and not redness is what you measure."},
            {icon:"🔬", tone:"teal", title:"And this is the first step toward a granuloma", text:"The trans notes that perivascular cuffing is present in granulomatous conditions.", why:"If the antigen cannot be cleared, the Th1 to macrophage loop keeps running. Macrophages transform into epithelioid cells and fuse into giant cells, and the infiltrate organises into a granuloma. A tuberculin reaction is essentially a granuloma caught in its first two days."}
          ]},
          {imp:"Measure the induration, not the erythema. The redness is vascular and non-specific; the firm, palpable area is the cellular infiltrate that this mechanism predicts, and it is the only part that correlates with sensitisation."}
        ]},
        {t:"figure", slot:"m6.1-f21", label:"Figure No. 21", caption:"Examples of T cell-mediated hypersensitivity, with the specificity of the pathogenic T cells, the principal mechanism of tissue injury and the clinicopathologic manifestations.", describes:"A four-column table listing rheumatoid arthritis, multiple sclerosis, type 1 diabetes, inflammatory bowel disease, psoriasis and contact sensitivity."},
        {t:"table", title:"Table No. 29 · Figure No. 21 typed out {BK}", fromFig:"m6.1-f21", head:["Disease","Specificity of pathogenic T cells","Principal mechanism of tissue injury","Clinicopathologic manifestations"], rows:[
          ["**Rheumatoid arthritis**","Collagen; citrullinated self proteins","Inflammation mediated by Th1 and Th17 cytokines; role of antibodies and immune complexes","Chronic arthritis with inflammation, destruction of articular cartilage"],
          ["**Multiple sclerosis**","Protein antigens in myelin, for example myelin basic protein","Inflammation mediated by Th1 and Th17 cytokines; myelin destruction by activated macrophages","Demyelination in the CNS with perivascular inflammation; paralysis"],
          ["**Type 1 diabetes**","Antigens of pancreatic islet beta cells (insulin, glutamic acid decarboxylase, others)","T cell-mediated inflammation; destruction of islet cells by CTLs","Insulitis, which is chronic inflammation in the islets; destruction of beta cells; diabetes"],
          ["**Inflammatory bowel disease**","Enteric bacteria; self antigens","Inflammation mediated by Th1 and Th17 cytokines","Chronic intestinal inflammation, obstruction"],
          ["**Psoriasis**","Unknown","Inflammation mediated mainly by Th17 cytokines","Plaques in the skin"],
          ["**Contact sensitivity**","Various environmental chemicals, for example urushiol from poison ivy or poison oak, and therapeutic drugs","Inflammation mediated by Th1 and possibly Th17 cytokines","Epidermal necrosis, dermal inflammation, causing skin rash and blisters"]
        ]}
      ]
    },
    {
      id: "m6.1-s19",
      title: "XIX. Final Review",
      blocks: [
        {t:"prose", text:"Ten lines that carry the module. If you can rebuild the reasoning behind each, the rest follows."},
        {t:"key", label:"The ten lines {MK}", items:[
          "Immune disease is either **too little immunity**, which is immunodeficiency, or **too much and misdirected**, which is hypersensitivity and autoimmunity.",
          "**Innate** immunity is fast, pattern-based and has no memory; **adaptive** immunity is slow, clone-specific and remembers. Dendritic cells bridge them.",
          "**PRRs** read **PAMPs** from microbes and **DAMPs** from damaged cells, at the plasma membrane, in endosomes and in the cytosol.",
          "**TLR** signalling ends in **NF-kB**, giving inflammation, and **IRFs**, giving type I interferons. **NLRs** build the **inflammasome**, which uses **caspase 1** to make active **IL-1**.",
          "**NK cells** kill the cell that has lost its **MHC class I**; **CD8+ T cells** kill the cell that displays the wrong peptide on it.",
          "**MHC class I** is on every nucleated cell, carries intracellular peptides and is read by **CD8+**; **MHC class II** is on antigen-presenting cells, carries extracellular peptides and is read by **CD4+**.",
          "**Th1** gives IFN-gamma and macrophages; **Th2** gives IL-4, IL-5 and IgE; **Th17** gives IL-17 and neutrophils; **Tfh** helps B cells make antibody.",
          "**Type I** is IgE on mast cells, with an immediate phase in minutes and a late phase at 2 to 24 hours.",
          "**Type II** is IgG against a **fixed** antigen, acting by opsonisation, by inflammation, or by **cellular dysfunction** as in myasthenia gravis, Graves' disease and pernicious anemia.",
          "**Type III** is **circulating** immune complexes deposited in kidneys, joints and vessels, giving vasculitis and fibrinoid necrosis; **Type IV** is T cell-mediated, peaks at 24 to 48 hours and shows **perivascular cuffing**."
        ]}
      ]
    }
  ],
/* M6.1 part i: cram sheet */
  summary: [
    "## I. Introduction",
    "Immune system is vital for survival, protects from pathogens and cancer",
    "Double-edged sword → also capable of causing tissue injury and disease",
    "Too little immunity → immunodeficiency",
    "Too much and misdirected → hypersensitivity and autoimmunity",
    "## II. Normal immune response",
    "Classic definition of immunity → protection from infectious pathogens",
    "Also covers tumor immunity, tissue transplants, and self antigens",
    "Two categories → innate immunity and adaptive immunity",
    "Innate → natural or native, immediate and rapid, first line of defense",
    "Innate acts in minutes to hours, buying time until adaptive responds",
    "Innate has no memory or fine antigen specificity, but still recognizes antigen",
    "About 100 receptors recognizing 1000 molecular patterns",
    "Innate is rapid and broad-spectrum, hence non-specific",
    "## III. Cellular arm of innate immunity",
    "Epithelial barriers → mechanical barrier plus secretion of defensin",
    "Skin is squamous, respiratory epithelium ciliated columnar, gastric columnar",
    "Phagocytes → neutrophils and monocytes, recognize, ingest and destroy",
    "Monocytes differentiate into macrophages in tissue",
    "Tissue-resident macrophages → Kupffer cells in liver, microglia in brain",
    "Dendritic cells → sentinels or police, do not directly kill microbes",
    "Dendritic cells capture microbes and present to lymphocytes, then migrate to lymph nodes",
    "Dendritic cells bridge innate and adaptive immunity",
    "NK cells detect virus-infected or tumor-infected cells",
    "Healthy cell shows self MHC class I, engages inhibitory receptor, NK cell spares it",
    "Infected cell has reduced MHC class I plus activating ligands, NK cell kills it",
    "NK cells secrete IFN-gamma to activate macrophages",
    "IL-2 and IL-15 stimulate NK proliferation, IL-12 activates killing and IFN-gamma",
    "## IV. Humoral arm of innate immunity",
    "Complement can directly lyse microbes and tag them for phagocytosis",
    "MBL and CRP coat microbes for recognition and elimination",
    "## V. Cellular receptors of innate immunity",
    "PAMPs recognize microbial structures, DAMPs recognize molecules from damaged cells",
    "Plasma membrane receptors → extracellular microbes",
    "Endosomal receptors → ingested microbes",
    "Cytosolic receptors → pathogens present in the cell",
    "TLRs discovered in Drosophila, best known PRR, on plasma membrane and endosomes",
    "TLRs signal to NF-kB → cytokines and adhesion molecules for leukocyte recruitment",
    "TLRs signal to IRFs → type I interferons",
    "NLRs are cytosolic, detect peptidoglycan, uric acid, ATP, products of damaged cells",
    "NLRs also sense loss of intracellular potassium ions",
    "Inflammasome → NLRP-3 plus adapter plus caspase 1, cleaves pro-IL-1 to active IL-1",
    "NLRP-3 detects bacterial products, uric acid and cholesterol crystals, K efflux, ROS",
    "Inflammasome contributes to gout and atherosclerosis",
    "NLR mutations → autoinflammatory syndromes with periodic fever; IL-1 antagonists help",
    "RIG-1 detects cytosolic viral RNA → type I IFN",
    "Cytosolic DNA sensors activate STING → type I IFN",
    "CLRs or dectins on macrophages and dendritic cells detect fungal glycans",
    "Mannose receptors recognize terminal mannose and induce phagocytosis",
    "## VI. NK cells and reactions of innate immunity",
    "NK cells are 5 to 10% of lymphocytes, express CD16, a receptor for IgG Fc",
    "CD16 allows antibody-dependent cellular cytotoxicity",
    "Two reactions of innate immunity → inflammation and antiviral defense",
    "Type 1 interferons act on infected and uninfected cells, degrade viral nucleic acid",
    "## VII. Adaptive immunity",
    "Acquired or specific, develops slowly, more powerful, consists of lymphocytes and antibodies",
    "Humoral immunity → extracellular microbes and toxins, B cells and antibodies",
    "Cellular immunity → intracellular microbes and cancers, T cells",
    "Immune surveillance is not fixed, lymphocytes constantly circulate",
    "Effector cells eliminate the microbe, memory cells react if it returns",
    "Clonal selection → 10 million to 1 billion unique clones",
    "Only the rare matching clone is activated, roughly 1 in 100,000",
    "Diversity from somatic recombination driven by RAG enzymes",
    "RAG mutation → lymphocytes fail to mature; route to lymphoid cancers",
    "## VIII. Classes of lymphocytes",
    "B cells become plasma cells that secrete antibodies",
    "Antibodies neutralize microbes, promote phagocytosis, activate complement",
    "Helper T cells recognize antigen on APCs and release cytokines",
    "Cytotoxic T cells recognize MHC class I on target cells and kill them",
    "Regulatory T cells suppress excessive damage and maintain self-tolerance",
    "Without regulatory T cells, autoimmunity develops",
    "## IX. Myeloid cells",
    "Dendritic cells are strategically located, receptor-rich, extremely mobile, MHC-high",
    "Langerhans cells are the dendritic cells of the skin",
    "Follicular dendritic cells are specialized fibroblasts in germinal centers",
    "Follicular dendritic cells trap antigen-antibody complexes and display them to B cells",
    "Follicular dendritic cells do not present to T cells",
    "Macrophages are APCs, effector cells for T-cell immunity, and phagocytose opsonized microbes",
    "## X. Lymphoid organs",
    "Primary → thymus for T cells, bone marrow for all other blood cells and naive B cells",
    "Secondary → lymph nodes, spleen, mucosal and cutaneous lymphoid tissues",
    "Lymphoid follicles hold naive B cells; paracortex and PALS hold T cells",
    "Activated B cells form a germinal center",
    "Dendritic cells carry antigen through lymphatics to the paracortex",
    "Spleen handles blood-borne antigens; tonsils, Peyer's patches and appendix handle gut antigens",
    "## XI. MHC",
    "MHC displays peptide fragments for recognition by antigen-specific T cells",
    "Also known as human leukocyte antigens, clustered on chromosome 6",
    "Important in transplantation because mismatch triggers graft rejection",
    "Class I → HLA-A, HLA-B, HLA-C; on all nucleated cells and platelets",
    "Class I carries cytoplasmic peptides, recognized by CD8+ T cells, it kills",
    "Class II → HLA-DP, HLA-DQ, HLA-DR; on dendritic cells, macrophages and B cells",
    "Class II carries extracellular antigens, recognized by CD4+ T cells, it helps",
    "## XII. Cytokines",
    "Cytokines are the messenger molecules; molecularly defined ones are interleukins",
    "Autocrine acts on the same cell, paracrine on neighbors, endocrine on distant cells",
    "Innate cytokines → TNF, IL-1, IL-12, type 1 IFNs, IFN-gamma",
    "Adaptive activating → IL-2, IL-4, IL-5, IL-17, IFN-gamma",
    "TGF-beta and IL-10 limit and terminate immune responses",
    "CSFs induce bone marrow to produce new blood cell progenitors",
    "Th1 from IFN-gamma and IL-12, activates macrophages, defends against intracellular microbes",
    "Th2 arises with IL-4, produces IL-4, IL-5 and IL-13, stimulates IgE production",
    "IL-5 mainly responsible for parasitic infection and allergic diseases",
    "Th17 produces IL-17 and IL-22, induced by IL-6, IL-1, IL-23 and TGF-beta",
    "Th17 recruits neutrophils, defends against extracellular bacteria and fungi",
    "Tfh produces IL-21, IL-4 and IL-13, mainly targets B cells for antibody production",
    "## XIII. Hypersensitivity",
    "Excessive or harmful response to an antigen",
    "Elicited by exogenous environmental antigens or endogenous self antigens",
    "Results from imbalance between effector and control mechanisms",
    "Often associated with susceptibility genes, including particular HLA alleles",
    "Mechanisms of tissue injury are the same as the effector mechanisms of defense",
    "## XIV. Type I",
    "Rapid reaction in a previously sensitized individual",
    "Triggered by antigen binding IgE on the surface of mast cells",
    "Systemic → anaphylaxis; local → allergic rhinitis, urticaria, asthma, food allergy",
    "Caused by excessive Th2 responses",
    "Immediate reaction within minutes → vasodilation, increased permeability, edema",
    "Also smooth-muscle spasm and mucus secretion, congestion but no inflammation yet",
    "Histamine → vasodilation and leaky vessels; leukotrienes → bronchospasm and mucus",
    "Late phase 2 to 24 hours → eosinophils, neutrophils, basophils, Th2 cells",
    "Preformed granules → histamine, proteases causing tissue damage, proteoglycans, heparin",
    "Membrane phospholipids → PAF induces degranulation; arachidonic acid gives PG and LT",
    "Leukotrienes LTC4, LTD4, LTE4 are pro-inflammatory",
    "Cytokines and chemokines TNF, IL-4, IL-5 initiate late phase reactions",
    "## XV. Type II",
    "Antibodies react with antigens on cell surfaces or in extracellular matrix",
    "Main antibodies IgG, and IgM in some cases",
    "Opsonization and phagocytosis → Fc receptors and C3b receptors, membrane attack complex",
    "Examples → transfusion reaction, hemolytic disease of the newborn, autoimmune hemolytic anemia",
    "Antibody-mediated inflammation → C3a and C5a recruit neutrophils and monocytes",
    "Leukocytes release proteases and reactive oxygen species",
    "Examples → Goodpasture syndrome, some glomerulonephritis, vasculitis, graft rejection",
    "Cellular dysfunction → antibody interferes with receptor function, no cell injury",
    "Myasthenia gravis → blocks acetylcholine binding to its receptor",
    "Graves disease → thyroid-stimulating immunoglobulins activate TSH receptors",
    "Pernicious anemia → intrinsic factor blocked, parietal cells damaged",
    "## XVI. Type III",
    "Antigen-antibody complexes form in circulation and deposit in tissues",
    "Usually in kidneys and joints; complement activated in vessel walls",
    "Medium sized complexes are the most pathogenic",
    "Usual pathologic outcome is vasculitis, with fibrinoid necrosis",
    "Three steps → complex formation, complex deposition, inflammation and tissue injury",
    "Neutrophils release enzymes and ROS, platelets aggregate",
    "SLE is the most common, antigen is nuclear antigens",
    "Poststreptococcal glomerulonephritis, polyarteritis nodosa with hepatitis B antigens",
    "Reactive arthritis from bacterial antigens such as Yersinia",
    "Serum sickness is the hallmark; Arthus reaction is experimental",
    "## XVII to XVIII. Type IV",
    "Also known as delayed hypersensitivity, peaks at 24 to 48 hours",
    "CD4+ does not directly harm cells, its cytokines elicit the response",
    "CD8+ is cytotoxic and directly kills affected cells",
    "Th1 secretes IFN-gamma and activates macrophages by the classical pathway",
    "Th17 secretes IL-17 and IL-22 and recruits neutrophils and monocytes",
    "CTLs kill by perforin and granzymes, and by Fas-FasL, both causing apoptosis",
    "Prototype is the tuberculin skin test, redness and induration in 24 to 72 hours",
    "Reddening and induration at 8 to 12 hours in a previously exposed individual",
    "Histology shows perivascular cuffing of CD4+ T cells and macrophages",
    "Purified protein derivative injected intradermally on the inner forearm",
    "A positive TST means past exposure, not active TB; screening only",
    "Examples → rheumatoid arthritis, multiple sclerosis, type 1 diabetes, IBD, psoriasis, contact sensitivity",
    "## Commonly confused",
    "Innate has no memory, adaptive does",
    "Dendritic cells present to T cells, follicular dendritic cells present to B cells",
    "MHC class I times CD8 and class II times CD4 both give eight",
    "C3b opsonizes, C3a and C5a recruit",
    "Type II antigen is fixed on a tissue, type III antigen circulates and deposits",
    "Type I is minutes and oedematous, type IV is days and indurated",
    "Th1 recruits macrophages, Th2 recruits eosinophils and mast cells, Th17 recruits neutrophils",
    "Autoinflammatory is innate and inflammasome-driven, autoimmune is adaptive and lymphocyte-driven"
  ],
/* M6.1 part j: exam bank */
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Disorders of the immune system arise from either too little immunity or:", lvl:1, opts:["Immunity that is confined to the bone marrow", "Absence of any lymphoid tissue at birth", "Immunity that is too much and misdirected", "A failure of epithelial repair after injury"], a:2, r:"Either too little immunity (immunodeficiency) or immunity that is too much and misdirected (hypersensitivity and autoimmunity). (Sec. I)"},
      {q:"The classic definition of immunity is:", lvl:1, opts:["Tolerance of all foreign antigens", "The ability to reject a transplanted organ", "Protection from infectious pathogens", "The capacity to generate fever"], a:2, r:"The classic definition is **protection from infectious pathogens**. (Sec. II)"},
      {q:"Besides infection, immunity broadly includes host reactions against:", lvl:1, opts:["Cancers, tissue transplants and self antigens", "Only bacterial and viral pathogens", "Only extracellular parasites", "Only inhaled environmental allergens"], a:0, r:"It broadly includes tumor immunity, tissue transplants and self antigens (autoimmunity). (Sec. II)"},
      {q:"Innate immunity is also called:", lvl:1, opts:["Acquired or specific immunity", "Passive immunity", "Natural or native immunity", "Herd immunity"], a:2, r:"**Natural or native immunity**, the first line of defense. (Sec. II)"},
      {q:"Innate immunity characteristically:", lvl:1, opts:["Reacts immediately and rapidly as the first line of defense", "Requires about two weeks to develop its full effector capacity", "Needs prior exposure to the same microbe before it can respond", "Is mediated entirely by antibodies secreted from plasma cells"], a:0, r:"It refers to intrinsic mechanisms poised to react immediately and rapidly. (Sec. II)"},
      {q:"Innate immunity acts within what time frame?", lvl:1, opts:["Three to five days", "Minutes up to hours", "Two to three weeks", "Several months"], a:1, r:"It responds from minutes up to hours, buying time until adaptive immunity responds. (Sec. II)"},
      {q:"Which statement about memory in innate immunity is correct?", lvl:1, opts:["It does not have memory or fine antigen specificity", "It has memory but no specificity", "It has specificity but no memory of pattern", "It develops memory after the second exposure"], a:0, r:"Innate immunity does not have memory or fine antigen specificity, but is still able to recognise the antigen. (Sec. II)"},
      {q:"How many receptors does innate immunity use, and how many patterns do they recognise?", lvl:1, opts:["About 10 receptors for about 100 patterns", "About 1000 receptors for about 10 patterns", "About 100 receptors for about 1000 molecular patterns", "About 10 million receptors for 10 million patterns"], a:2, r:"About `100` different receptors to recognize `1000` molecular patterns. (Sec. II)"},
      {q:"The components of innate immunity provide protection that is best described as:", lvl:1, opts:["Slow to develop but highly specific for individual microbial antigens", "Rapid in onset and highly specific for individual microbial antigens", "Slow to develop and non-specific, requiring prior exposure to act", "Rapid and broad-spectrum, hence non-specific"], a:3, r:"They provide rapid and broad-spectrum protection, hence are non-specific. (Sec. II)"},
      {q:"Which structure is described as the most first-line defense?", lvl:1, opts:["Circulating neutrophils", "Lymph node germinal centres", "Bone marrow stroma", "Epithelial barriers"], a:3, r:"**Epithelial barriers** are the most first-line defense. (Sec. III)"},
      {q:"Epithelial barriers protect against microbes partly by secreting:", lvl:1, opts:["Immunoglobulin E", "Perforin", "Granzyme B", "Defensin"], a:3, r:"They are a mechanical barrier and protect **via the secretion of defensin**. (Sec. III)"},
      {q:"Histologically, the skin barrier is:", lvl:1, opts:["Ciliated columnar", "Simple cuboidal", "Transitional", "Squamous lining"], a:3, r:"Skin is a **squamous lining**. (Sec. III)"},
      {q:"Respiratory epithelium is histologically:", lvl:1, opts:["Squamous", "Simple cuboidal", "Pseudostratified squamous", "Ciliated columnar"], a:3, r:"Respiratory epithelia are **ciliated columnar**. (Sec. III)"},
      {q:"Gastric epithelium is histologically:", lvl:1, opts:["Columnar", "Squamous", "Ciliated columnar", "Transitional"], a:0, r:"Gastric epithelia are **columnar**. (Sec. III)"},
      {q:"Phagocytes are composed of:", lvl:1, opts:["B cells and plasma cells", "Neutrophils and monocytes", "NK cells and T cells", "Mast cells and basophils"], a:1, r:"Phagocytes are **neutrophils and monocytes**. (Sec. III)"},
      {q:"Monocytes differentiate in tissue into:", lvl:1, opts:["Dendritic cells", "Plasma cells", "Mast cells", "Macrophages"], a:3, r:"**Monocytes differentiate into macrophages in tissue.** (Sec. III)"},
      {q:"Kupffer cells are the tissue-resident macrophages of the:", lvl:1, opts:["Brain", "Liver", "Lung", "Spleen"], a:1, r:"Kupffer cells (liver), microglia (brain). (Sec. III)"},
      {q:"Microglia are the tissue-resident macrophages of the:", lvl:1, opts:["Brain", "Liver", "Kidney", "Bone"], a:0, r:"Microglia (brain). (Sec. III)"},
      {q:"Dendritic cells are described by the trans as:", lvl:1, opts:["Sentinels or police that do not directly kill microbes", "The principal killers of extracellular bacteria", "The source of circulating antibody", "Specialised fibroblasts of the germinal centre"], a:0, r:"They act as **sentinels or police** and do not directly kill microbes. (Sec. III)"},
      {q:"Dendritic cells are considered special because they:", lvl:1, opts:["Secrete the largest amount of complement", "Are the only cells that express MHC class I", "Can survive without a nucleus", "Serve as a bridge between innate and adaptive immunity"], a:3, r:"They are present in both responses and bridge innate and adaptive immunity. (Sec. III)"},
      {q:"Why are dendritic cells called antigen-presenting cells?", lvl:1, opts:["They capture microbes and present them to T lymphocytes", "They manufacture antigen de novo", "They present antigen only to B cells", "They store antigen for later release into plasma"], a:0, r:"They capture microbes and present them to T lymphocytes. {OT} (Sec. III)"},
      {q:"In Figure No. 2, a healthy cell is not attacked by an NK cell because it:", lvl:1, opts:["Expresses abundant ligands for the NK cell activating receptors", "Lacks any protein at all on its surface membrane", "Expresses self MHC class I, engaging inhibitory receptors", "Secretes interleukin-12 continuously into the surrounding tissue"], a:2, r:"Self MHC class I is **recognised by inhibitory receptors**, ensuring NK cells do not attack normal cells. (Sec. III)"},
      {q:"In an infected or stressed cell, NK cells are activated because:", lvl:1, opts:["MHC class I is reduced and activating ligands are expressed", "MHC class I is increased and inhibitory ligands are lost", "The cell secretes more IL-2", "The cell loses its nucleus"], a:0, r:"**MHC class I expression is reduced** so inhibitory receptors are not engaged, and ligands for activating receptors are expressed. (Sec. III)"},
      {q:"NK cells provide early defense against intracellular microbes by secreting:", lvl:1, opts:["IgE to arm mast cells", "Histamine to dilate vessels", "Defensin to lyse microbes", "IFN-gamma to activate macrophages"], a:3, r:"They secrete cytokines such as **IFN-gamma to activate macrophages**. (Sec. III)"},
      {q:"Which cytokines stimulate proliferation of NK cells?", lvl:1, opts:["IL-4 and IL-5", "IL-17 and IL-22", "IL-2 and IL-15", "TGF-beta and IL-10"], a:2, r:"IL-2 and IL-15 stimulate proliferation of NK cells. (Sec. III)"},
      {q:"IL-12 acts on NK cells to:", lvl:1, opts:["Suppress their cytotoxic activity and limit granule release", "Activate killing of target cells and secretion of IFN-gamma", "Convert them into antibody-secreting plasma cells in the marrow", "Induce class switching of neighbouring B cells towards IgE"], a:1, r:"IL-12 activates the killing of target cells and the secretion of IFN-gamma. (Sec. III)"},
      {q:"Which humoral component of innate immunity can directly lyse microbes?", lvl:1, opts:["The complement system", "Mannose-binding lectin", "C-reactive protein", "Defensin"], a:0, r:"Complement can directly lyse targeted microbes and tag them for phagocytosis. (Sec. IV)"},
      {q:"Mannose-binding lectin and C-reactive protein act by:", lvl:1, opts:["Coating microbes for easier recognition and elimination", "Forming the membrane attack complex in the microbial membrane", "Presenting processed peptide antigen to antigen-specific T cells", "Secreting type I interferon from infected epithelial cells"], a:0, r:"They coat microbes, making them easy for recognition and elimination. (Sec. IV)"},
      {q:"PAMPs are molecular patterns that:", lvl:1, opts:["Recognise molecules from damaged or dying cells", "Are expressed only on host nucleated cells", "Appear only after antibody is made", "Recognise microbial structures"], a:3, r:"**Pathogen-associated molecular patterns recognise microbial structures.** (Sec. V)"},
      {q:"DAMPs are molecular patterns that:", lvl:1, opts:["Recognise structures in the cell wall of bacteria and fungi", "Recognise molecules released by damaged or dying cells", "Are released only by antibody-secreting plasma cells in the marrow", "Are found only in the thymus, where T cells are selected"], a:1, r:"Damage-associated molecular patterns recognise molecules released by damaged or dying cells. (Sec. V)"},
      {q:"Plasma membrane pattern recognition receptors recognise:", lvl:1, opts:["Ingested microbes in endosomes", "Extracellular microbes", "Pathogens present in the cytosol", "Nuclear antigens"], a:1, r:"Plasma membrane receptors recognise extracellular microbes. (Sec. V)"},
      {q:"Endosomal pattern recognition receptors detect:", lvl:1, opts:["Ingested microbes", "Extracellular microbes", "Cytosolic viral RNA", "Self DNA in the nucleus"], a:0, r:"Endosomal receptors detect ingested microbes. (Sec. V)"},
      {q:"Toll-like receptors were first discovered in:", lvl:1, opts:["The laboratory mouse", "Escherichia coli", "Human neutrophils", "The Drosophila fly"], a:3, r:"TLRs were **discovered in the Drosophila fly** and are the best known of the PRRs. (Sec. V)"},
      {q:"Toll-like receptors are present in which locations?", lvl:1, opts:["The plasma membrane and endosomal vesicles", "The nucleus and nucleolus", "The mitochondrial inner membrane only", "The extracellular matrix"], a:0, r:"They are present in the plasma membrane and endosomal vesicles. (Sec. V)"},
      {q:"TLR signalling through NF-kB stimulates:", lvl:1, opts:["Production of type I interferons only, through IRF3 alone", "Synthesis of cytokines and expression of adhesion molecules", "Class switching of B lymphocytes towards the IgE isotype", "Assembly of the membrane attack complex on the microbial surface"], a:1, r:"NF-kB stimulates cytokine synthesis and adhesion molecule expression, critical for leukocyte recruitment. (Sec. V)"},
      {q:"TLR signalling through interferon regulatory factors stimulates production of:", lvl:1, opts:["Interleukin 1 beta", "Histamine", "Complement C3", "Type I interferons"], a:3, r:"IRFs stimulate the production of the antiviral cytokines, type I interferons. (Sec. V)"},
      {q:"NOD-like receptors are located in the:", lvl:1, opts:["Cytosol", "Nucleus", "Extracellular space", "Endoplasmic reticulum lumen"], a:0, r:"NLRs are **seen in the cytosolic portion**, recognising products of necrotic or damaged cells. (Sec. V)"},
      {q:"Which of the following does NOT appear on the trans's list of NLR triggers?", lvl:1, opts:["Bacterial peptidoglycan", "Immunoglobulin E", "Uric acid", "ATP"], a:1, r:"NLRs detect **bacterial peptidoglycan, uric acid, ATP** and products of damaged cells. IgE is a Type I hypersensitivity mediator. (Sec. V)"},
      {q:"NLRs can also sense:", lvl:1, opts:["A rise in intracellular calcium only", "The loss of intracellular potassium ions", "The presence of surface IgG", "Depletion of extracellular sodium"], a:1, r:"They can **sense the loss of intracellular potassium ions**. (Sec. V)"},
      {q:"The inflammasome is best described as:", lvl:1, opts:["A transmembrane pore assembled from terminal complement components", "A lysosomal vesicle containing defensins and other antimicrobials", "A nuclear transcription factor complex that drives cytokine genes", "A cytosolic multiprotein complex that activates caspase 1"], a:3, r:"A **cytosolic multiprotein complex** that activates caspase 1, which cleaves a precursor form of IL-1. (Sec. V)"},
      {q:"Caspase 1 activation in the inflammasome produces:", lvl:1, opts:["Biologically active IL-1", "Type I interferon, both alpha and beta", "Perforin, which polymerises in the target membrane", "Histamine, released from mast cell granules"], a:0, r:"It cleaves a precursor form of IL-1 to generate biologically active IL-1, the pro-inflammatory IL-1 beta. (Sec. V)"},
      {q:"NLRP-3 detects all of the following EXCEPT:", lvl:1, opts:["Bacterial products", "Antibody-coated red cells", "Crystals such as uric acid and cholesterol", "Potassium efflux and reactive oxygen species"], a:1, r:"NLRP-3 detects bacterial products, crystals, potassium efflux and ROS. Antibody-coated red cells are Type II hypersensitivity. (Sec. V)"},
      {q:"Inflammasome activation contributes to the inflammation of:", lvl:1, opts:["Asthma and hay fever", "Gout and atherosclerosis", "Serum sickness and the Arthus reaction", "Myasthenia gravis and Graves disease"], a:1, r:"It contributes to the inflammation associated with **gout and atherosclerosis**. (Sec. V)"},
      {q:"Mutations in NLRs and in regulators of inflammasomes cause:", lvl:1, opts:["Severe combined immunodeficiency with absent T and B cells", "Hereditary angioedema from C1 inhibitor deficiency", "Autoinflammatory syndromes with periodic fever", "Chronic granulomatous disease from defective NADPH oxidase"], a:2, r:"They result in disorders with **periodic fever** and other symptoms called **autoinflammatory syndromes**. (Sec. V)"},
      {q:"Which treatment does the trans name for autoinflammatory syndromes?", lvl:1, opts:["IL-1 antagonists", "Antihistamines", "Intravenous immunoglobulin", "Perforin inhibitors"], a:0, r:"IL-1 antagonists can be an effective form of treatment or management. (Sec. V)"},
      {q:"RIG-1 is a cytosolic receptor that detects:", lvl:1, opts:["Peptidoglycan from the cell wall of Gram-positive bacteria", "RNA of viruses that replicate in the cytosol", "Beta-glucans and other glycans in the fungal cell wall", "Terminal mannose residues on the surface of microorganisms"], a:1, r:"RIG-1 detects RNA of viruses that replicate in the cytosol and stimulates type I IFN. (Sec. V)"},
      {q:"Cytosolic receptors for microbial and self DNA activate which pathway?", lvl:1, opts:["NF-kB only", "STING", "The alternative complement pathway", "The arachidonic acid pathway"], a:1, r:"They activate the **STING (stimulator of interferon genes)** pathway, leading to type I IFN. (Sec. V)"},
      {q:"C-type lectin receptors, also known as dectins, detect:", lvl:1, opts:["Fungal glycans", "Viral RNA in the cytosol", "Bacterial DNA in endosomes", "Host nuclear antigens"], a:0, r:"CLRs **detect fungal glycans** and elicit inflammatory reactions to fungi. (Sec. V)"},
      {q:"Mannose receptors recognise microbial sugars containing:", lvl:1, opts:["Terminal sialic acid", "Terminal mannose residues", "N-acetylglucosamine only", "Glucuronic acid"], a:1, r:"They recognise microbial sugars that often contain **terminal mannose residues** and induce phagocytosis. (Sec. V)"},
      {q:"NK cells make up what proportion of lymphocytes?", lvl:1, opts:["20% to 30%", "40% to 50%", "5% to 10%", "70% to 80%"], a:2, r:"**`5%` to `10%`**. (Sec. VI)"},
      {q:"NK cells express which Fc receptor?", lvl:1, opts:["CD4, a receptor for MHC class II", "CD8, a receptor for MHC class I", "CD16, a receptor for IgG Fc", "CD19, a B cell marker"], a:2, r:"They express CD16, a receptor for IgG Fc. (Sec. VI)"},
      {q:"CD16 on NK cells makes possible:", lvl:1, opts:["Complement fixation by the classical pathway", "Antibody-dependent cellular cytotoxicity", "Antigen presentation on MHC class II", "Somatic hypermutation"], a:1, r:"It allows **antibody-dependent cellular cytotoxicity (ADCC)**. (Sec. VI)"},
      {q:"Innate immunity provides host defense by which two main reactions?", lvl:1, opts:["Antibody production and class switching", "Inflammation and antiviral defense", "Clonal selection and somatic recombination", "Opsonisation and imprinting"], a:1, r:"**Inflammation and antiviral defense.** (Sec. VI)"},
      {q:"Type 1 interferons in antiviral defense:", lvl:1, opts:["Act only on cells that have already been infected by the virus", "Act on infected and uninfected cells and inhibit viral replication", "Act only on lymphocytes within the paracortex of the lymph node", "Are produced only by natural killer cells after target cell contact"], a:1, r:"They act on infected and uninfected cells and activate enzymes that degrade viral nucleic acids and inhibit viral replication. (Sec. VI)"},
      {q:"Adaptive immunity is also known as:", lvl:1, opts:["Acquired or specific immunity", "Native immunity, present from birth", "Innate immunity, the first line of defence", "Non-specific immunity, with broad pattern recognition"], a:0, r:"**Acquired or specific immunity.** (Sec. VII)"},
      {q:"Compared with innate immunity, adaptive immunity:", lvl:1, opts:["Develops faster than innate immunity and is also less powerful", "Develops more slowly but is more powerful in combating infections", "Develops at the same speed as innate immunity but is less specific", "Does not require any exposure to microbes before it can respond"], a:1, r:"It **develops more slowly than innate immunity** but is more powerful in combating infections. (Sec. VII)"},
      {q:"Humoral immunity protects against:", lvl:1, opts:["Intracellular microbes and cancers", "Only intracellular viruses", "Extracellular microbes and their toxins", "Only fungal pathogens"], a:2, r:"Humoral immunity protects against extracellular microbes and their toxins, mediated by B lymphocytes and antibodies. (Sec. VII)"},
      {q:"Cellular immunity is responsible for defense against:", lvl:1, opts:["Extracellular bacterial toxins", "Circulating immune complexes", "Inhaled allergens", "Intracellular microbes and cancers"], a:3, r:"Cellular immunity defends against intracellular microbes and against cancers, mediated by T lymphocytes. (Sec. VII)"},
      {q:"Immune surveillance is described in the trans as:", lvl:1, opts:["Fixed within the lymph nodes, where lymphocytes remain resident", "Not fixed, since lymphocytes constantly circulate", "Confined to the bone marrow, where lymphocytes are generated", "Active only during fever, when blood flow to tissues increases"], a:1, r:"It is **not fixed**; lymphocytes **constantly circulate**, allowing them to patrol the body. (Sec. VII)"},
      {q:"After activation, lymphocytes differentiate into:", lvl:1, opts:["Only plasma cells", "Effector cells and memory cells", "Only regulatory cells", "Dendritic cells and macrophages"], a:1, r:"Effector cells for microbe elimination and memory cells that react if the microbe returns. (Sec. VII)"},
      {q:"How many unique lymphocyte clones does clonal selection involve?", lvl:1, opts:["10 million to 1 billion", "1 thousand to 10 thousand", "100 to 1000", "10 billion to 100 billion"], a:0, r:"**`10` million to `1` billion unique clones**. (Sec. VII)"},
      {q:"Roughly what proportion of lymphocytes is specific for any one antigen?", lvl:1, opts:["About 1 in 10", "About 1 in 100,000", "About 1 in 100", "About 1 in 1000"], a:1, r:"With just a handful of specific lymphocytes, about **`1` in `100,000`**, a powerful defense can be mounted. (Sec. VII)"},
      {q:"Antigen receptor diversity is generated by:", lvl:1, opts:["Germline point mutation arising during meiotic division", "Somatic recombination driven by RAG enzymes", "Expansion of an unstable trinucleotide repeat sequence", "Random inactivation of one X chromosome in each cell"], a:1, r:"Somatic recombination of the genes that encode antigen receptors, driven by RAG enzymes. (Sec. VII)"},
      {q:"When RAG enzymes are mutated:", lvl:1, opts:["Lymphocytes become hyperactive", "Antibody affinity increases", "Lymphocytes fail to mature", "Complement cannot be activated"], a:2, r:"**Lymphocytes will fail to mature**; the trans adds that this is how lymphoid cancers usually develop. (Sec. VII)"},
      {q:"When a B lymphocyte recognises a microbe, it differentiates into:", lvl:1, opts:["Cytotoxic T cells that kill by perforin and granzyme", "Dendritic cells that migrate to the draining lymph node", "Tissue macrophages that phagocytose the organism", "Plasma cells that secrete antibodies"], a:3, r:"It **differentiates into plasma cells which secrete antibodies**. (Sec. VIII)"},
      {q:"Antibodies secreted by plasma cells do all of the following EXCEPT:", lvl:1, opts:["Neutralize microbes and their toxins before they enter cells", "Promote phagocytosis by opsonising the microbial surface", "Directly kill virus-infected host cells by perforin", "Activate the classical pathway of the complement system"], a:2, r:"Antibodies **neutralize microbes, promote phagocytosis and activate complement**. Perforin killing is a cytotoxic T cell function. (Sec. VIII)"},
      {q:"Helper T lymphocytes recognise:", lvl:1, opts:["Native antigen displayed on the surface of an intact microbe", "Microbial antigens presented by antigen-presenting cells", "Antigen that has been opsonised by the complement fragment C3b", "Free soluble antigen circulating in the plasma, without a carrier"], a:1, r:"They recognise microbial antigens presented by antigen presenting cells, for example dendritic cells. (Sec. VIII)"},
      {q:"Cytotoxic T lymphocytes recognise infected cells through:", lvl:1, opts:["MHC class II molecules on B cells", "Fc receptors on macrophages", "C3b deposited on the cell surface", "MHC class I molecules on target cells"], a:3, r:"They recognise infected cells presented by MHC class I molecules and directly kill them. (Sec. VIII)"},
      {q:"Regulatory T cells function to:", lvl:1, opts:["Kill virus-infected cells directly through the perforin pathway", "Secrete the bulk of circulating antibody during a primary response", "Suppress excessive damage and maintain tolerance to self-antigens", "Present antigen to B cells within germinal centres of lymph nodes"], a:2, r:"They **regulate the immune response**, suppressing excessive damage and maintaining self-tolerance. (Sec. VIII)"},
      {q:"Without regulatory T cells, what develops?", lvl:1, opts:["Immunodeficiency", "Anaphylaxis", "Autoimmunity", "Granuloma formation"], a:2, r:"Without regulatory T cells, development of autoimmunity occurs. (Sec. VIII)"},
      {q:"The myeloid cells described in the trans are:", lvl:1, opts:["B cells and plasma cells", "Dendritic cells and macrophages", "NK cells and T cells", "Mast cells and eosinophils"], a:1, r:"Myeloid cells are **dendritic cells and macrophages**, which bridge the innate and adaptive responses. (Sec. IX)"},
      {q:"The dendritic cells of the skin are called:", lvl:1, opts:["Kupffer cells", "Langerhans cells", "Microglia", "Follicular dendritic cells"], a:1, r:"They are **Langerhans cells**, located under epithelia and in the interstitia. (Sec. IX)"},
      {q:"Dendritic cells are receptor-rich because they express:", lvl:1, opts:["Large amounts of surface IgE", "High levels of CD16", "Perforin and granzyme", "Many Toll-like receptors and lectins"], a:3, r:"They express **many Toll-like receptors and lectins**, allowing them to capture a variety of microbes. (Sec. IX)"},
      {q:"Once activated, dendritic cells migrate to:", lvl:1, opts:["The T cell zones of lymphoid organs", "The bone marrow", "The thymic medulla", "The germinal centre follicle"], a:0, r:"They migrate to T cell zones of lymphoid organs, bringing antigens to the T cells there. (Sec. IX)"},
      {q:"Follicular dendritic cells are:", lvl:1, opts:["Bone-marrow-derived antigen-presenting cells", "A subtype of macrophage", "Specialized fibroblasts in germinal centres", "Circulating precursors of Langerhans cells"], a:2, r:"They are not true dendritic cells, but specialized fibroblasts found in the germinal centers of lymph nodes. (Sec. IX)"},
      {q:"Follicular dendritic cells present antigen to:", lvl:1, opts:["T cells, and not to B cells", "Both T and B cells equally", "NK cells only", "B cells, and not to T cells"], a:3, r:"They trap antigen-antibody complexes and display them to B cells; they do not present to T cells. (Sec. IX)"},
      {q:"Macrophages phagocytose microbes opsonized by:", lvl:1, opts:["IgE antibodies bound to the high-affinity receptor only", "Mannose-binding lectin only, acting without any complement", "IgG antibodies or C3b complement fragments", "Perforin released from the granules of cytotoxic lymphocytes"], a:2, r:"They readily phagocytose microbes opsonized by IgG antibodies or C3b complement fragments. (Sec. IX)"},
      {q:"T cells develop in which primary lymphoid organ?", lvl:1, opts:["Bone marrow", "Spleen", "Thymus", "Lymph node"], a:2, r:"**Thymus: where T cells develop.** (Sec. X)"},
      {q:"Naive B cells are produced in:", lvl:1, opts:["Thymus", "Lymph node paracortex", "Bone marrow", "Peyer's patches"], a:2, r:"Bone marrow: where all other blood cells, including naive B cells, are produced. (Sec. X)"},
      {q:"Within a lymph node, naive B cells are primarily located in the:", lvl:1, opts:["Paracortex", "Medullary cords", "Subcapsular sinus", "Lymphoid follicles"], a:3, r:"**Lymphoid follicles** hold naive B cells; the paracortex holds T cells. (Sec. X)"},
      {q:"T cells within a lymph node are found in the:", lvl:1, opts:["Paracortex", "Lymphoid follicles", "Germinal centre", "Capsule"], a:0, r:"Paracortex and the periarteriolar lymphoid sheath are where T cells are found. (Sec. X)"},
      {q:"When B cells are activated in a follicle, they form a:", lvl:1, opts:["Periarteriolar sheath", "Granuloma", "Paracortical nodule", "Germinal center"], a:3, r:"B cells cluster into follicles and then, activated, form a germinal center. {OT} (Sec. X)"},
      {q:"The spleen is specialised for immune responses against:", lvl:1, opts:["Blood-borne antigens", "Antigens entering through the gut", "Inhaled antigens", "Antigens applied to the skin"], a:0, r:"The spleen performs a similar function to lymph nodes but is specialized for blood-borne antigens. (Sec. X)"},
      {q:"Mucosal and cutaneous lymphoid tissues are found in all of the following EXCEPT:", lvl:1, opts:["The tonsils", "The thymic cortex", "Peyer's patches", "The appendix"], a:1, r:"They are found in the tonsils, Peyer's patches and the appendix. The thymus is a primary lymphoid organ. {OT} (Sec. X)"},
      {q:"MHC molecules function to:", lvl:1, opts:["Display peptide fragments for recognition by antigen-specific T cells", "Lyse microbes directly by inserting pores into their membranes", "Opsonize extracellular bacteria for uptake by tissue macrophages", "Transport secretory antibody across the mucosal epithelium"], a:0, r:"They display peptide fragments of protein antigens for recognition by antigen-specific T cells. (Sec. XI)"},
      {q:"MHC molecules are otherwise known as:", lvl:1, opts:["Human leukocyte antigens", "Cluster of differentiation antigens", "Pattern recognition receptors", "Complement receptors"], a:0, r:"They are **otherwise known as human leukocyte antigens (HLA)**. (Sec. XI)"},
      {q:"The genes encoding MHC are clustered on which chromosome?", lvl:1, opts:["Chromosome 15", "Chromosome 6", "Chromosome 21", "The X chromosome"], a:1, r:"Genes encoding MHC are clustered on chromosome `6`. (Sec. XI)"},
      {q:"MHC class I is encoded by which three genes?", lvl:1, opts:["HLA-DP, HLA-DQ and HLA-DR", "HLA-A, HLA-B and HLA-C", "HLA-D, HLA-E and HLA-F", "HLA-A, HLA-DQ and HLA-DR"], a:1, r:"Class I is encoded by HLA-A, HLA-B and HLA-C. (Sec. XI)"},
      {q:"MHC class II is encoded in which region?", lvl:1, opts:["The HLA-A, HLA-B and HLA-C loci of the class I region", "HLA-D, comprising HLA-DP, HLA-DQ and HLA-DR", "The class III region, which encodes complement components", "The beta-2 microglobulin locus on a separate chromosome"], a:1, r:"Class II is encoded in HLA-D (HLA-DP, HLA-DQ, HLA-DR). (Sec. XI)"},
      {q:"MHC class I is expressed on:", lvl:1, opts:["Dendritic cells, macrophages and B cells only", "Only on infected cells", "All nucleated cells and platelets", "Only on thymic epithelium"], a:2, r:"Class I is expressed on all nucleated cells and platelets. (Sec. XI)"},
      {q:"MHC class II is found mainly on:", lvl:1, opts:["All nucleated cells of the body, at roughly equal density", "Mature red blood cells and their reticulocyte precursors", "Dendritic cells, macrophages and B cells", "Hepatocytes only, where it presents dietary antigen"], a:2, r:"Class II is found mainly on specialized immune cells: dendritic cells, macrophages and B cells. (Sec. XI)"},
      {q:"MHC class I displays peptides derived from:", lvl:1, opts:["Extracellular microbes taken up by endocytosis", "Cytoplasmic proteins, that is intracellular antigens", "Complement fragments", "Circulating immune complexes"], a:1, r:"Class I displays **peptides derived from cytoplasmic proteins**, such as viral or tumor antigens. (Sec. XI)"},
      {q:"MHC class II presents antigens derived from:", lvl:1, opts:["Cytosolic viral proteins", "Nuclear antigens", "Mitochondrial proteins", "Extracellular microbes"], a:3, r:"Class II presents antigens derived from extracellular microbes. (Sec. XI)"},
      {q:"Antigens on MHC class I are recognised by:", lvl:1, opts:["CD4+ T cells, which help", "CD8+ T cells, which kill", "B cells, which make antibody", "NK cells, which are inhibited"], a:1, r:"Class I antigens are recognized by CD8+ T cells, which kill. (Sec. XI)"},
      {q:"Antigens on MHC class II are recognised by:", lvl:1, opts:["CD8+ T cells, which kill", "NK cells via CD16", "Plasma cells", "CD4+ T cells, which help"], a:3, r:"Class II is recognized by CD4+ T cells, which help. (Sec. XI)"},
      {q:"Cytokines are best described as:", lvl:1, opts:["The pore-forming proteins of complement", "Surface receptors for antigen", "Enzymes that degrade viral DNA", "The messenger molecules of the immune system"], a:3, r:"Cytokines are the **messenger molecules of the immune system**, secreted proteins that let immune cells communicate. (Sec. XII)"},
      {q:"Molecularly defined cytokines are called:", lvl:1, opts:["Chemokines", "Interleukins", "Opsonins", "Defensins"], a:1, r:"**Molecularly defined cytokines are called interleukins.** (Sec. XII)"},
      {q:"A cytokine acting on the same cell that secreted it is acting:", lvl:1, opts:["Paracrine", "Endocrine", "Autocrine", "Juxtacrine"], a:2, r:"Autocrine: acts on the same cell that secreted them. (Sec. XII)"},
      {q:"A cytokine acting on nearby or neighbouring cells is acting:", lvl:1, opts:["Autocrine", "Endocrine", "Synaptic", "Paracrine"], a:3, r:"**Paracrine: acts on nearby or neighboring cells.** (Sec. XII)"},
      {q:"Which cytokines does the trans list as contributing to innate immunity?", lvl:1, opts:["IL-2, IL-4, IL-5 and IL-17", "TGF-beta and IL-10 only", "TNF, IL-1, IL-12, type 1 IFNs and IFN-gamma", "The colony stimulating factors only"], a:2, r:"Innate: **TNF, IL-1, IL-12, type 1 IFNs, IFN-gamma**, which induce inflammation and inhibit viral replication. (Sec. XII)"},
      {q:"Which cytokines limit and terminate immune responses?", lvl:1, opts:["IL-2 and IL-4", "IL-17 and IL-22", "TGF-beta and IL-10", "TNF and IL-1"], a:2, r:"TGF-beta and IL-10 limit and terminate immune responses. (Sec. XII)"},
      {q:"Colony stimulating factors act to:", lvl:1, opts:["Terminate the adaptive response once antigen has been cleared", "Assemble the inflammasome and cleave pro-interleukin-1 beta", "Drive class switching of B cells towards the IgE isotype", "Induce bone marrow to produce new blood cell progenitors"], a:3, r:"CSFs induce bone marrow to produce new blood cell progenitors. (Sec. XII)"},
      {q:"Th1 cells develop under the influence of:", lvl:1, opts:["IFN-gamma and interleukin 12", "IL-4 alone", "IL-6, IL-1, IL-23 and TGF-beta", "IL-10 and TGF-beta"], a:0, r:"Th1 develops under the influence of interferon gamma and IL-12. (Sec. XII)"},
      {q:"Th1 cells are the key defender against:", lvl:1, opts:["Extracellular bacteria and fungi", "Helminths", "Circulating immune complexes", "Intracellular microbes"], a:3, r:"Th1 **secretes and activates macrophages**, making it the key defender against intracellular microbes. (Sec. XII)"},
      {q:"Th2 cells arise in the presence of:", lvl:1, opts:["IL-12", "IL-23", "IL-4", "IFN-gamma"], a:2, r:"Th2 arises in the presence of IL-4. (Sec. XII)"},
      {q:"Th2 cells produce which set of cytokines?", lvl:1, opts:["IL-17 and IL-22", "IL-2 and IFN-gamma", "IL-4, IL-5 and IL-13", "IL-21 and IL-12"], a:2, r:"Th2 produces IL-4, IL-5 and IL-13, which stimulate IgE production. (Sec. XII)"},
      {q:"IL-5 is mainly responsible for:", lvl:1, opts:["Parasitic infection and allergic diseases", "Granuloma formation in delayed hypersensitivity", "Recruitment of neutrophils to the site of injury", "Class switching of B cells towards the IgG isotype"], a:0, r:"IL-5 is mainly responsible for parasitic infection and allergic diseases. (Sec. XII)"},
      {q:"Th17 cells produce:", lvl:1, opts:["IL-17 and IL-22", "IL-4 and IL-13", "IFN-gamma and IL-2", "IL-10 and TGF-beta"], a:0, r:"Th17 produces IL-17 and IL-22. (Sec. XII)"},
      {q:"Which cytokines induce the Th17 subset?", lvl:1, opts:["IFN-gamma together with IL-12 from activated dendritic cells", "IL-4 alone, acting on the naive CD4+ T cell at priming", "IL-2 and IL-15, the common gamma chain growth cytokines", "IL-6, IL-1, IL-23 and TGF-beta"], a:3, r:"The cytokines inducing this subset are IL-6, IL-1, IL-23 and TGF-beta. (Sec. XII)"},
      {q:"Th17 cells defend against:", lvl:1, opts:["Intracellular mycobacteria", "Helminths", "Virus-infected cells", "Extracellular bacteria and fungi"], a:3, r:"Th17 defends us against extracellular bacteria and fungi by recruiting neutrophils. (Sec. XII)"},
      {q:"Tfh cells produce:", lvl:1, opts:["IL-17 and IL-22", "IFN-gamma and IL-12", "IL-21, IL-4 and IL-13", "TNF and IL-1"], a:2, r:"Tfh produce IL-21, IL-4 and IL-13 and mainly target B cells for antibody production. (Sec. XII)"},
      {q:"Hypersensitivity implies:", lvl:1, opts:["An absent response to an antigen", "A delayed but appropriate response", "An excessive or harmful response to an antigen", "A response confined to the innate system"], a:2, r:"It implies an excessive, heightened or harmful reaction or response to an antigen. (Sec. XIII)"},
      {q:"Allergy is defined in the trans as a common reaction to:", lvl:1, opts:["Self antigens", "Transplanted tissue", "Environmental antigens", "Circulating immune complexes"], a:2, r:"**Allergy: common reactions to environmental antigens.** (Sec. XIII)"},
      {q:"Hypersensitivity results from an imbalance between:", lvl:1, opts:["Innate physical barriers and acquired mucosal secretions", "Effector and control mechanisms of immune responses", "Humoral secretions and the cellular arm of mucosal defence", "Programmed cell death by apoptosis and death by necrosis"], a:1, r:"It results from an imbalance between effector and control mechanisms of immune responses. (Sec. XIII)"},
      {q:"Susceptibility to hypersensitivity is often associated with inheritance of:", lvl:1, opts:["Trinucleotide repeat expansions", "Mitochondrial mutations", "Imprinted genes on chromosome 15", "Particular HLA alleles"], a:3, r:"Genetic susceptibility, including particular HLA alleles, can predispose someone to hypersensitivity. (Sec. XIII)"},
      {q:"Type I hypersensitivity is triggered by binding of antigen to:", lvl:1, opts:["IgG antibody in the basement membrane", "Circulating immune complexes", "MHC class I on nucleated cells", "IgE antibody on the surface of mast cells"], a:3, r:"It is triggered by the binding of an antigen to IgE antibody on the surface of mast cells. (Sec. XIV)"},
      {q:"The systemic form of Type I hypersensitivity is:", lvl:1, opts:["Allergic rhinitis with sneezing and nasal congestion", "Urticaria confined to the skin of the trunk and limbs", "Serum sickness following injection of a foreign protein", "Anaphylaxis or anaphylactic shock"], a:3, r:"It may occur as a systemic disorder, **anaphylaxis or anaphylactic shock**. (Sec. XIV)"},
      {q:"Which of the following is NOT listed as a local Type I reaction?", lvl:1, opts:["Allergic rhinitis", "Urticaria", "Asthma", "Goodpasture syndrome"], a:3, r:"Local reactions are **allergic rhinitis, urticaria, asthma and food allergy**. Goodpasture syndrome is Type II. (Sec. XIV)"},
      {q:"Most Type I disorders are caused by excessive responses of which T cell subset?", lvl:1, opts:["Th1", "Th2", "Th17", "Regulatory T cells"], a:1, r:"Most disorders are caused by excessive TH2 responses, central to stimulating IgE production. (Sec. XIV)"},
      {q:"The immediate reaction of Type I hypersensitivity occurs:", lvl:1, opts:["Within minutes after allergen exposure", "2 to 24 hours after exposure", "24 to 72 hours after exposure", "Several days after exposure"], a:0, r:"It occurs within minutes after allergen exposure. (Sec. XIV)"},
      {q:"Which is NOT a major effect of the immediate reaction?", lvl:1, opts:["Eosinophil infiltration of the tissue", "Vasodilation", "Increased vascular permeability leading to edema", "Smooth-muscle spasm"], a:0, r:"Eosinophil infiltration belongs to the **late-phase reaction**. The immediate effects are vasodilation, permeability, spasm and mucus. (Sec. XIV)"},
      {q:"Histamine released by mast cells causes:", lvl:1, opts:["Bronchospasm and mucus only", "Neutrophil chemotaxis only", "Complement activation", "Vasodilation and leaky vessels"], a:3, r:"Histamine causes vasodilation and leaky vessels. (Sec. XIV)"},
      {q:"Leukotrienes released by mast cells cause:", lvl:1, opts:["Vasodilation only", "Bronchospasm and mucus", "Direct cell lysis", "Antibody class switching"], a:1, r:"Leukotrienes cause bronchospasm and mucus. (Sec. XIV)"},
      {q:"The initial appearance of the immediate reaction is:", lvl:1, opts:["Dense neutrophilic infiltration throughout the affected dermis", "Congestion and edema, but no inflammation yet", "Granuloma formation with epithelioid cells and giant cells", "Fibrinoid necrosis of the walls of the small dermal vessels"], a:1, r:"Initial appearance is congestion, edema, but no inflammation yet. (Sec. XIV)"},
      {q:"The late-phase reaction occurs:", lvl:1, opts:["Within about 5 minutes of exposure to the offending allergen", "From 24 to 72 hours after exposure, as in a tuberculin test", "From 7 to 10 days after exposure, as in classic serum sickness", "Approximately 2 to 24 hours after exposure"], a:3, r:"**Approximately `2` to `24` hours after exposure.** (Sec. XIV)"},
      {q:"The late-phase reaction is characterised by infiltration with all of the following EXCEPT:", lvl:1, opts:["Plasma cells", "Eosinophils", "Neutrophils", "Basophils"], a:0, r:"The infiltrate is **eosinophils, neutrophils, basophils and Th2 cells**. (Sec. XIV)"},
      {q:"Proteases released from mast cell granules:", lvl:1, opts:["Induce bronchodilation", "Activate regulatory T cells", "Cause tissue damage", "Degrade viral nucleic acid"], a:2, r:"**Proteases cause tissue damage.** (Sec. XIV)"},
      {q:"Platelet activating factor acts to:", lvl:1, opts:["Terminate the immune response", "Form the membrane attack complex", "Induce degranulation", "Present antigen to T cells"], a:2, r:"**PAF induces degranulation.** {OT} (Sec. XIV)"},
      {q:"Arachidonic acid is metabolised to which lipid mediators?", lvl:1, opts:["Histamine and heparin", "Perforin and granzymes", "Prostaglandins and leukotrienes", "Interferons and interleukins"], a:2, r:"Arachidonic acid is metabolised to prostaglandins, which mediate vasodilation, and leukotrienes, which are pro-inflammatory. (Sec. XIV)"},
      {q:"Which leukotrienes does the trans name?", lvl:1, opts:["LTA1, LTA2 and LTA3", "LTC4, LTD4 and LTE4", "LTB1 and LTB2 only", "LTF4 and LTG4"], a:1, r:"**LTC4, LTD4, LTE4.** (Sec. XIV)"},
      {q:"Which mast cell cytokines initiate the late phase reaction?", lvl:1, opts:["IL-12 and IFN-gamma", "IL-10 and TGF-beta", "TNF, IL-4 and IL-5", "IL-2 and IL-15"], a:2, r:"**TNF, IL-4, IL-5**, which allow recruitment of cells for further inflammation and initiate late phase reactions. (Sec. XIV)"},
      {q:"In anaphylaxis, the fall in blood pressure is caused by:", lvl:1, opts:["Vascular dilation", "Myocardial infarction", "Blood loss into the gut", "Renal failure"], a:0, r:"Fall in blood pressure (shock) caused by vascular dilation; airway obstruction is due to laryngeal edema. {BK} (Sec. XIV)"},
      {q:"In bronchial asthma, the inflammation and tissue injury are caused by:", lvl:1, opts:["The immediate reaction alone", "Immune complex deposition", "CD8+ T cell cytotoxicity", "The late-phase reaction"], a:3, r:"Airway obstruction is from bronchial smooth muscle hyperactivity, and inflammation and tissue injury are caused by the late-phase reaction. {BK} (Sec. XIV)"},
      {q:"Food allergies produce increased peristalsis due to:", lvl:1, opts:["Mucosal ulceration", "Bacterial overgrowth", "Complement-mediated lysis of enterocytes", "Contraction of intestinal muscles"], a:3, r:"Increased peristalsis due to contraction of intestinal muscles. {BK} (Sec. XIV)"},
      {q:"In Type II hypersensitivity, antibodies react with antigens present:", lvl:1, opts:["On cell surfaces or in the extracellular matrix", "Only in the circulation as soluble complexes", "Only within the cytosol of infected cells", "Only on mast cell membranes"], a:0, r:"Antibodies react with antigens present on cell surfaces or in extracellular matrix. (Sec. XV)"},
      {q:"The main antibodies in Type II hypersensitivity are:", lvl:1, opts:["IgG, and IgM in some cases", "IgE bound to mast cells, with IgD as the co-receptor", "Secretory IgA produced at mucosal surfaces only", "IgE alone, cross-linked by multivalent allergen"], a:0, r:"Main antibodies: IgG, and IgM in some cases. (Sec. XV)"},
      {q:"Opsonized cells in Type II hypersensitivity are recognised by:", lvl:1, opts:["MHC class II molecules on the surface of resting B lymphocytes", "Toll-like receptors located in the endosomal compartment", "CD16 expressed on the surface of tissue-resident mast cells", "Fc receptors on phagocytes and C3b receptors"], a:3, r:"They are recognised by **Fc receptors on phagocytes** and C3b receptors. (Sec. XV)"},
      {q:"Which clinical example belongs to the opsonization and phagocytosis mechanism?", lvl:1, opts:["Goodpasture syndrome", "Transfusion reaction", "Myasthenia gravis", "Serum sickness"], a:1, r:"Examples are transfusion reaction, hemolytic disease of the newborn, autoimmune hemolytic anemia and drug-induced red cell destruction. (Sec. XV)"},
      {q:"In antibody-mediated inflammation, which complement fragments recruit neutrophils and monocytes?", lvl:1, opts:["C3b alone", "C1q and C4", "C9 alone", "C3a and C5a"], a:3, r:"**C3a and C5a recruit neutrophils and monocytes.** (Sec. XV)"},
      {q:"Engagement of Fc receptors on leukocytes by tissue-bound antibody leads to:", lvl:1, opts:["Immediate apoptosis of the leukocyte before it can degranulate", "Class switching of the bound antibody from IgG to the IgE isotype", "Release of proteases and production of reactive oxygen species", "Inhibition of complement activation at the surface of the tissue"], a:2, r:"It leads to **release of proteases** and production of ROS, resulting in inflammation and tissue injury. (Sec. XV)"},
      {q:"Which disease is an example of antibody-mediated inflammation?", lvl:1, opts:["Goodpasture syndrome", "Autoimmune hemolytic anemia", "Graves disease", "Food allergy"], a:0, r:"Examples are Goodpasture syndrome, some forms of glomerulonephritis, vasculitis and antibody-mediated graft rejection. (Sec. XV)"},
      {q:"In the cellular dysfunction mechanism of Type II hypersensitivity, the antibody:", lvl:1, opts:["Lyses the target cell by the membrane attack complex", "Forms circulating complexes that deposit in vessels", "Interferes with receptor function without causing cell injury", "Recruits eosinophils to the tissue"], a:2, r:"The antibody does not cause inflammation, cell injury or tissue injury, but interferes with receptor function. (Sec. XV)"},
      {q:"In myasthenia gravis, the antibody:", lvl:1, opts:["Interferes with the binding of acetylcholine to its receptor", "Stimulates the acetylcholine receptor continuously", "Blocks the TSH receptor", "Neutralizes intrinsic factor"], a:0, r:"It interferes with the binding of acetylcholine to its receptor, giving muscle weakness and paralysis. (Sec. XV)"},
      {q:"In Graves disease, thyroid-stimulating immunoglobulins:", lvl:1, opts:["Block the TSH receptor without activating it, causing hypothyroidism", "Bind to and activate TSH receptors, causing excessive hormone production", "Destroy thyroid follicular cells by complement-mediated lysis", "Form immune complexes that deposit within the thyroid stroma"], a:1, r:"They bind to and activate TSH receptors, leading to excessive hormone production. (Sec. XV)"},
      {q:"In pernicious anemia, the antibody blocks:", lvl:1, opts:["The acetylcholine receptor at the neuromuscular junction", "Intrinsic factor, leading to damaged parietal cells", "The TSH receptor on the thyroid follicular epithelium", "Collagen in the glomerular and alveolar basement membrane"], a:1, r:"Intrinsic factor is blocked, which then leads to damaged parietal cells. (Sec. XV)"},
      {q:"In Type III hypersensitivity, immune complexes:", lvl:1, opts:["Form on the surface of target organs directly", "Are confined to the cytosol", "Are formed only by IgE", "Form in circulation and then deposit in tissues"], a:3, r:"In type III, antigen-antibody complexes form in circulation and then get deposited in tissues, usually in kidneys and joints. {OT} (Sec. XVI)"},
      {q:"Immune complexes are said to be most pathogenic when they are:", lvl:1, opts:["Very large and rapidly cleared", "Medium sized and lodged in vessels", "Very small and freely filtered", "Bound to mast cell IgE"], a:1, r:"They are more pathogenic when they are in medium sized vessels, with complement activation when deposited in vessel walls. {OT} (Sec. XVI)"},
      {q:"The usual pathologic outcome of Type III hypersensitivity is:", lvl:1, opts:["Granuloma formation", "Caseous necrosis", "Vasculitis", "Amyloid deposition"], a:2, r:"The usual pathologic outcome is vasculitis. {OT} (Sec. XVI)"},
      {q:"In the first step of immune complex disease, antigens:", lvl:1, opts:["Enter the circulation and bind with antibodies, mainly IgG", "Are processed and presented on MHC class I to CD8+ T cells", "Bind to IgE already attached to the surface of tissue mast cells", "Are phagocytosed by dendritic cells and carried to the lymph node"], a:0, r:"First step is the immune complex formation, where antigens enter the circulation and bind antibodies, mainly IgG. (Sec. XVI)"},
      {q:"At which step of immune complex disease is complement activated?", lvl:1, opts:["Immune complex deposition", "Immune complex formation", "Antigen presentation", "Memory cell formation"], a:0, r:"The complement system will be activated in the deposition step. (Sec. XVI)"},
      {q:"In the third step of immune complex disease, which cells release enzymes and reactive oxygen species?", lvl:1, opts:["Eosinophils", "Plasma cells", "NK cells", "Neutrophils"], a:3, r:"Neutrophils begin releasing enzymes and reactive oxygen species, and platelets aggregate, leading to vasculitis and fibrinoid necrosis. (Sec. XVI)"},
      {q:"Which disease is named as the most common Type III disorder?", lvl:1, opts:["Poststreptococcal glomerulonephritis", "Polyarteritis nodosa", "Systemic lupus erythematosus", "Reactive arthritis"], a:2, r:"**Systemic lupus erythematosus (most common)**, with nuclear antigens. (Sec. XVI)"},
      {q:"The antigen involved in systemic lupus erythematosus is:", lvl:1, opts:["Streptococcal cell wall antigens", "Hepatitis B virus antigens", "Nuclear antigens", "Bacterial antigens such as Yersinia"], a:2, r:"**Nuclear antigens**, giving nephritis, skin lesions, arthritis and others. (Sec. XVI)"},
      {q:"Polyarteritis nodosa may be associated with which antigen?", lvl:1, opts:["Streptococcal cell wall antigens", "Nuclear antigens", "Myelin basic protein", "Hepatitis B virus antigens"], a:3, r:"Hepatitis B virus antigens in some cases, giving systemic vasculitis. (Sec. XVI)"},
      {q:"Reactive arthritis is associated with which antigens?", lvl:1, opts:["Nuclear antigens such as double-stranded DNA and histones", "Foreign serum proteins injected for passive immunisation", "Hepatitis B surface and core antigens in chronic carriers", "Bacterial antigens such as Yersinia"], a:3, r:"**Bacterial antigens, for example Yersinia**, giving acute arthritis. (Sec. XVI)"},
      {q:"Which condition does the trans call the hallmark of Type III hypersensitivity?", lvl:1, opts:["The Arthus reaction", "Systemic lupus erythematosus", "Poststreptococcal glomerulonephritis", "Serum sickness"], a:3, r:"**Serum sickness (hallmark of type III)**, caused by various proteins such as horse antithymocyte globulin. (Sec. XVI)"},
      {q:"The Arthus reaction produces:", lvl:1, opts:["Nephritis alone, with no skin involvement", "Bronchospasm with reversible airflow obstruction", "Cutaneous vasculitis", "Hemolysis of circulating red blood cells"], a:2, r:"The **Arthus reaction (experimental)**, from various foreign proteins, gives **cutaneous vasculitis**. (Sec. XVI)"},
      {q:"Type IV hypersensitivity is also known as:", lvl:1, opts:["Immediate hypersensitivity", "Immune complex disease", "Antibody-mediated hypersensitivity", "Delayed hypersensitivity"], a:3, r:"**Also known as delayed hypersensitivity.** (Sec. XVII)"},
      {q:"Type IV hypersensitivity is caused mainly by inflammation resulting from cytokines produced by:", lvl:1, opts:["CD4+ T cells", "B cells", "Mast cells", "NK cells"], a:0, r:"Caused mainly by inflammation resulting from cytokines produced by CD4+ T cells, sometimes CD8+. (Sec. XVII)"},
      {q:"In Type IV hypersensitivity, CD4+ T cells:", lvl:1, opts:["Kill the target cells directly by releasing perforin and granzymes", "Secrete antibody of the IgG class against the offending antigen", "Opsonize the target cells with the complement fragment C3b", "Do not directly harm cells; their cytokines elicit the response"], a:3, r:"CD4+ will not directly harm the cells; the cytokines produced elicit the response. (Sec. XVII)"},
      {q:"In Type IV hypersensitivity, CD8+ T cells:", lvl:1, opts:["Are cytotoxic and directly kill the affected cells", "Secrete only IL-4 and drive class switching of B cells to IgE", "Present processed antigen on MHC class II to helper T cells", "Form circulating immune complexes with the offending antigen"], a:0, r:"CD8+ is cytotoxic: it can directly kill the affected cells. (Sec. XVII)"},
      {q:"The Type IV reaction usually peaks at:", lvl:1, opts:["5 to 10 minutes after exposure", "2 to 4 hours after exposure", "24 to 48 hours after antigen exposure", "7 to 10 days after exposure"], a:2, r:"It usually peaks at `24` to `48` hours after antigen exposure, because cytokines must be produced first. (Sec. XVII)"},
      {q:"When naive CD4+ T cells meet antigen presented by dendritic cells, they differentiate into:", lvl:1, opts:["Th2 and Tfh subsets", "Plasma cells", "NK cells", "Th1 and Th17 subsets"], a:3, r:"They **differentiate into Th1 and Th17 subsets**. (Sec. XVII)"},
      {q:"Th1 cells in delayed hypersensitivity secrete IFN-gamma, which:", lvl:1, opts:["Activates macrophages by the classical pathway", "Recruits neutrophils directly", "Induces IgE class switching", "Terminates the inflammatory response"], a:0, r:"IFN-gamma activates macrophages (classical pathway), which become powerful killers but also contribute to tissue injury and fibrosis. (Sec. XVII)"},
      {q:"Th17 cells in delayed hypersensitivity secrete IL-17 and IL-22, which:", lvl:1, opts:["Recruit neutrophils and monocytes", "Activate macrophages for intracellular killing", "Induce mast cell degranulation", "Suppress the immune response"], a:0, r:"They **recruit neutrophils and monocytes, amplifying inflammation**. (Sec. XVII)"},
      {q:"CD8+ cytotoxic T lymphocytes recognise antigen presented by:", lvl:1, opts:["MHC class II molecules", "Fc receptors", "Complement receptors", "MHC class I molecules"], a:3, r:"CTLs recognize antigen presented by MHC class I molecules. (Sec. XVII)"},
      {q:"Which pair of mechanisms do cytotoxic T lymphocytes use to kill?", lvl:1, opts:["Perforin with granzymes, and the Fas-FasL interaction", "Complement lysis and opsonisation", "Histamine release and leukotriene synthesis", "Phagocytosis and respiratory burst"], a:0, r:"**Perforin and granzymes**, which induce apoptosis, and the **Fas-FasL interaction**, another apoptotic pathway. (Sec. XVII)"},
      {q:"CD8+ T cell cytotoxicity is important in all of the following EXCEPT:", lvl:1, opts:["Viral infections", "Graft rejection", "Type 1 diabetes", "Allergic rhinitis"], a:3, r:"It is important in viral infections, graft rejection and autoimmune diseases like type 1 diabetes. Allergic rhinitis is Type I. (Sec. XVII)"},
      {q:"The prototype reaction of delayed-type hypersensitivity is:", lvl:1, opts:["The Arthus reaction", "The Prausnitz-Kustner reaction", "The tuberculin skin test", "The Coombs test"], a:2, r:"The prototype reaction is the tuberculin skin test. (Sec. XVIII)"},
      {q:"In the tuberculin test, redness and induration appear within:", lvl:1, opts:["5 to 10 minutes", "2 to 4 hours", "7 to 14 days", "24 to 72 hours"], a:3, r:"Within `24` to `72` hours you see redness and induration at the site. (Sec. XVIII)"},
      {q:"In a previously exposed individual, reddening and induration of the tuberculin site begin at:", lvl:1, opts:["1 to 2 hours", "8 to 12 hours", "48 to 72 hours", "5 to 7 days"], a:1, r:"Reddening and induration of the site at `8` to `12` hours, peaking in 24 to 72 hours then slowly subsiding. {BK} (Sec. XVIII)"},
      {q:"Histology of the tuberculin reaction shows perivascular cuffing of:", lvl:1, opts:["Neutrophils and eosinophils", "CD4+ T cells and macrophages", "Plasma cells and mast cells", "Red cells and platelets"], a:1, r:"Histology shows perivascular cuffing of CD4+ T cells and macrophages. (Sec. XVIII)"},
      {q:"In perivascular cuffing, the vessels:", lvl:1, opts:["Are widely dilated and completely empty of circulating blood cells", "Show fibrinoid necrosis of the media with fragmentation of the elastic lamina", "Cannot be recognized because they are almost completely surrounded by mononuclear cells", "Are entirely replaced by granulation tissue with new capillary sprouts"], a:2, r:"Vessels cannot be recognized as they are almost completely surrounded by mononuclear inflammatory cells, with edema and fibrin deposition. (Sec. XVIII)"},
      {q:"Perivascular cuffing is present in which group of conditions?", lvl:1, opts:["Granulomatous conditions", "Immediate hypersensitivity reactions", "Hemolytic anemias", "Immune complex nephritis"], a:0, r:"**Present in granulomatous conditions.** (Sec. XVIII)"},
      {q:"What is injected in the tuberculin skin test, and where?", lvl:1, opts:["Live attenuated bacilli, subcutaneously into the arm", "Killed whole bacilli, intramuscularly into the deltoid", "Purified protein derivative, intradermally into the inner forearm", "Tuberculin toxoid, intravenously"], a:2, r:"Purified protein derivative is injected intradermally on the inner surface of the forearm, triggering a wheal. (Sec. XVIII)"},
      {q:"A positive tuberculin skin test implies:", lvl:1, opts:["Active pulmonary tuberculosis with organisms in the sputum", "Exposure to Mycobacterium tuberculosis at some point in life", "Protective immunity against any future mycobacterial infection", "Current bacteraemia with haematogenous spread of the organism"], a:1, r:"It implies the immune system has been exposed to Mycobacterium tuberculosis at some point in their life, so the test is screening only. (Sec. XVIII)"},
      {q:"In multiple sclerosis, the pathogenic T cells are specific for:", lvl:1, opts:["Protein antigens in myelin, such as myelin basic protein", "Beta cell antigens of the pancreatic islets of Langerhans", "Enteric bacterial antigens shared with the gut microbiota", "Type II collagen in the articular cartilage of the joints"], a:0, r:"Protein antigens in myelin, for example myelin basic protein. {BK} (Sec. XVIII)"},
      {q:"In type 1 diabetes, the principal mechanism of tissue injury is:", lvl:1, opts:["Deposition of circulating immune complexes within the pancreatic islets", "T cell-mediated inflammation with destruction of islet cells by CTLs", "IgE-mediated mast cell degranulation in the islet microvasculature", "Antibody blockade of the insulin receptor on peripheral target tissues"], a:1, r:"T cell-mediated inflammation, destruction of islet cells by CTLs, giving insulitis and beta cell destruction. {BK} (Sec. XVIII)"},
      {q:"Psoriasis is mediated mainly by which cytokines?", lvl:1, opts:["Th17 cytokines", "Th2 cytokines", "Type I interferons", "IL-10 and TGF-beta"], a:0, r:"**Inflammation mediated mainly by Th17 cytokines**, giving plaques in the skin. {BK} (Sec. XVIII)"},
      {q:"Contact sensitivity to poison ivy is caused by which chemical?", lvl:1, opts:["Histamine", "Urushiol", "Urea", "Uric acid"], a:1, r:"Various environmental chemicals, for example urushiol from poison ivy or poison oak, and therapeutic drugs. {BK} (Sec. XVIII)"},
      {q:"Why does innate immunity need no prior exposure, while adaptive immunity does?", lvl:2, opts:["Its receptors are assembled in each cell by somatic recombination", "It relies on secreted antibody rather than cell-surface receptors", "Its receptors are germline-encoded and recognise broad shared patterns", "It operates only inside the lymph node, where antigen is concentrated"], a:2, r:"Innate immunity uses about `100` germline receptors for about `1000` patterns, so nothing has to be learned. (Sec. II and V)"},
      {q:"Why does a cell that loses MHC class I become a target for NK cells?", lvl:2, opts:["MHC class I is the principal activating ligand for the NK cell", "NK cells need MHC class II to be engaged before they are inhibited", "Self MHC class I is the signal that engages the NK inhibitory receptor", "Loss of MHC class I releases histamine from neighbouring mast cells"], a:2, r:"Healthy cells engage **inhibitory receptors** with self MHC class I; losing it removes the brake while stress ligands provide the accelerator. (Sec. III)"},
      {q:"Why does gout produce inflammation as intense as infection, with no organism present?", lvl:2, opts:["Urate crystals are DAMPs that activate the NLRP-3 inflammasome and release IL-1", "Urate crystals are recognised as PAMPs by Toll-like receptors", "Urate activates complement by the classical pathway", "Urate binds IgE on mast cells"], a:0, r:"NLRP-3 detects crystals such as uric acid, assembling the inflammasome and generating active IL-1. (Sec. V)"},
      {q:"Why is MHC class I expressed on every nucleated cell while class II is not?", lvl:2, opts:["Any cell can be infected and must be able to report its internal state", "Class I is cheaper for the cell to make", "Only antigen-presenting cells contain cytoplasmic proteins", "Class II is too large to fit on most cells"], a:0, r:"Class I carries cytoplasmic peptides and reports infection to CD8+ T cells, so every nucleated cell needs it. (Sec. XI)"},
      {q:"Why does a dendritic cell have to travel to a lymph node rather than act where it captured the microbe?", lvl:2, opts:["Antigen cannot be processed into peptides outside lymphoid tissue", "Dendritic cells cannot survive for long within peripheral tissue", "T lymphocytes are unable to enter peripheral tissue under any condition", "The rare matching naive T cell clone is concentrated in the lymph node"], a:3, r:"Only about `1` in `100,000` lymphocytes recognises any antigen, so both must be concentrated in one compartmentalised organ. (Sec. VII, IX and X)"},
      {q:"Why does the second exposure to an allergen cause anaphylaxis while the first does not?", lvl:2, opts:["The first exposure destroys most of the mast cells in the tissue", "IgE is produced only once the original antigen has been cleared", "The first exposure makes IgE that then arms mast cells for the second", "The second exposure simply delivers a much larger dose of allergen"], a:2, r:"Type I hypersensitivity occurs in a **previously sensitized individual**, where IgE already coats mast cells. (Sec. XIV)"},
      {q:"Why is the late-phase reaction more inflammatory than the immediate reaction?", lvl:2, opts:["Cells must be recruited, whereas the immediate phase uses preformed mediators", "The late phase releases a far larger quantity of histamine from mast cells", "The immediate phase is driven by neutrophils rather than mast cells", "The late phase is the only phase that activates the complement cascade"], a:0, r:"The late phase is characterised by **inflammation and cellular infiltration** by eosinophils, neutrophils, basophils and Th2 cells. (Sec. XIV)"},
      {q:"Why does Graves disease cause hyperthyroidism rather than thyroid destruction?", lvl:2, opts:["The antibody stimulates the TSH receptor instead of destroying the cell", "The antibody fixes complement on the surface of the follicular cell", "The antibody blocks uptake of iodine by the follicular epithelium", "The antibody forms immune complexes that lodge in the thyroid stroma"], a:0, r:"Thyroid-stimulating immunoglobulins bind to and activate TSH receptors, a cellular dysfunction mechanism with no cell injury. (Sec. XV)"},
      {q:"Why does Type III hypersensitivity damage kidneys and joints whatever the original antigen was?", lvl:2, opts:["Complexes form in circulation and deposit where filtration takes them", "The inciting antigen is always a protein of renal tubular origin", "Only renal and synovial cells express Fc receptors for IgG", "Joints and kidneys uniquely lack inhibitors of the complement cascade"], a:0, r:"Complexes form in circulation and then get deposited in tissues, usually in kidneys and joints. {OT} (Sec. XVI)"},
      {q:"Why is the tuberculin reaction indurated rather than simply swollen?", lvl:2, opts:["Histamine released from mast cells causes firmness rather than oedema", "The dermis is scarred by the needle used for the intradermal injection", "The swelling is a cellular infiltrate with fibrin, not plasma leakage", "Complement components precipitate as insoluble aggregates in the tissue"], a:2, r:"The lesion is perivascular cuffing of CD4+ T cells and macrophages with edema and fibrin deposition, which feels firm. (Sec. XVIII)"},
      {q:"Why does the trans say the mechanisms of tissue injury in hypersensitivity are the same as the mechanisms of defense?", lvl:2, opts:["The same effectors are used; only the target or the magnitude is wrong", "Hypersensitivity uses effector molecules found in no other setting", "Normal host defence never causes any collateral tissue injury at all", "Hypersensitivity is purely innate and involves no lymphocyte priming"], a:0, r:"The trans states this directly: hypersensitivity results from an **imbalance between effector and control mechanisms**, not from new machinery. (Sec. XIII)"},
      {q:"Why can a CD8+ T cell kill an infected cell without releasing infectious virus into the tissue?", lvl:2, opts:["Perforin destroys the virus particles before the host cell dies", "The infected cell is phagocytosed whole before it is killed", "Granzymes neutralise the viral capsid proteins inside the cell", "Both killing routes induce apoptosis, so the membrane stays intact"], a:3, r:"**Perforin and granzymes** and the Fas-FasL interaction both induce apoptosis, not necrosis. (Sec. XVII)"}
    ]},
/* M6.1 part k: cases, prof, matching, closing and summary tables */
    {key:"cases", label:"Clinical Application", items:[
      {q:"A child eats a peanut for the second time and within minutes develops stridor, hypotension and generalised urticaria. Which mechanism is responsible?", lvl:3, opts:["IgG against a fixed tissue antigen", "Circulating immune complexes in vessel walls", "IgE on mast cells cross-linked by allergen", "CD4+ T cell cytokine-mediated inflammation"], a:2, r:"**Type I hypersensitivity**: anaphylaxis from antigen binding IgE on mast cells, with shock from vascular dilation and airway obstruction from laryngeal edema. (Sec. XIV)"},
      {q:"A patient given an intravenous drug develops a falling haemoglobin with spherocytes and a positive direct Coombs test. Which mechanism applies?", lvl:3, opts:["Immune complex deposition in the spleen", "Mast cell degranulation", "Cytotoxic T cell killing of erythroid precursors", "Opsonization and phagocytosis of antibody-coated red cells"], a:3, r:"**Type II hypersensitivity** by opsonisation: drug-induced red cell destruction, with cells recognised by Fc and C3b receptors. (Sec. XV)"},
      {q:"Ten days after receiving horse antithymocyte globulin, a patient develops fever, arthritis, a vasculitic rash and proteinuria. What is the diagnosis?", lvl:3, opts:["Anaphylaxis", "Goodpasture syndrome", "Contact dermatitis", "Serum sickness"], a:3, r:"**Serum sickness**, the hallmark of Type III, from a foreign serum protein, giving arthritis, vasculitis and nephritis. (Sec. XVI)"},
      {q:"A man develops haemoptysis and haematuria. Renal biopsy shows linear IgG along the glomerular basement membrane. What is the mechanism?", lvl:3, opts:["Granular deposition of circulating immune complexes in the mesangium", "IgE-mediated mast cell activation with vascular leakage in the glomerulus", "Th17-driven recruitment of neutrophils into the glomerular tuft", "Antibody-mediated inflammation against a fixed basement membrane antigen"], a:3, r:"**Goodpasture syndrome**: antibody against noncollagenous protein in glomerular and alveolar basement membranes, with complement- and Fc receptor-mediated inflammation. (Sec. XV)"},
      {q:"A woman has fatigable ptosis and diplopia that improve after rest. Which mechanism of Type II hypersensitivity is at work?", lvl:3, opts:["Opsonization of the target cells followed by their phagocytosis", "Complement-mediated lysis through the membrane attack complex", "Deposition of circulating immune complexes at the motor end plate", "Cellular dysfunction without cell injury"], a:3, r:"**Myasthenia gravis**: the antibody interferes with the binding of acetylcholine to its receptor without causing inflammation or cell injury. (Sec. XV)"},
      {q:"A young woman has a malar rash, arthritis and nephritis, with antibodies to nuclear antigens. Which hypersensitivity type is this?", lvl:3, opts:["Type I, immediate", "Type II, antibody-mediated", "Type IV, T cell-mediated", "Type III, immune complex-mediated"], a:3, r:"**Systemic lupus erythematosus**, the most common Type III disorder, with nuclear antigens and nephritis, skin lesions and arthritis. (Sec. XVI)"},
      {q:"A nurse has a tuberculin skin test read at 48 hours and shows 15 mm of induration. What does this establish?", lvl:3, opts:["Active pulmonary tuberculosis requiring immediate treatment", "Protective immunity against future infection", "Exposure to Mycobacterium tuberculosis at some point in life", "A current bloodstream infection"], a:2, r:"A positive TST implies past exposure; it is **screening only** and must be correlated clinically. (Sec. XVIII)"},
      {q:"Two days after walking through poison ivy, a hiker develops a vesicular rash on the exposed skin. Which mechanism is responsible?", lvl:3, opts:["IgE-mediated mast cell degranulation", "Immune complex vasculitis", "Complement-mediated lysis of keratinocytes", "Th1 and possibly Th17 cytokine-mediated inflammation"], a:3, r:"**Contact sensitivity** to urushiol, a Type IV reaction with epidermal necrosis and dermal inflammation. {BK} (Sec. XVIII)"},
      {q:"A child with recurrent fevers every few weeks, raised inflammatory markers and no infection responds dramatically to an IL-1 antagonist. What is the likely defect?", lvl:3, opts:["A mutation in the RAG enzymes that mediate somatic recombination", "A deletion of the HLA class II region on chromosome 6", "A mutation in an NLR or an inflammasome regulator", "A mutation in the high-affinity IgE receptor on mast cells"], a:2, r:"**Autoinflammatory syndromes** from mutations in NLRs or inflammasome regulators give periodic fever, and **IL-1 antagonists** are effective. (Sec. V)"},
      {q:"An infant has no circulating mature T or B lymphocytes and a profound susceptibility to infection. Which molecular step has failed?", lvl:3, opts:["Class switching of the heavy chain constant region to IgE", "Assembly of the inflammasome and activation of caspase 1", "Cleavage of complement C3 into C3a and C3b fragments", "Somatic recombination driven by RAG enzymes"], a:3, r:"When RAG enzymes are mutated, lymphocytes fail to mature, because antigen receptors cannot be assembled. (Sec. VII)"},
      {q:"A tumour cell line is found to have downregulated MHC class I expression. Which host cell is best placed to kill it?", lvl:3, opts:["The CD8+ cytotoxic T cell", "The NK cell", "The plasma cell", "The mast cell"], a:1, r:"Reduced MHC class I fails to engage inhibitory receptors, so the NK cell is activated and kills the target. (Sec. III)"},
      {q:"A patient receiving a kidney transplant from an HLA-mismatched donor rejects the graft. Which molecules are the principal target?", lvl:3, opts:["Donor red cell antigens", "Donor mitochondrial DNA", "Donor complement proteins", "Donor MHC or HLA molecules"], a:3, r:"Differences in MHC or HLA between donor and recipient can trigger graft rejection, which is why MHC is named for histocompatibility. (Sec. XI)"},
      {q:"A patient with pernicious anemia has macrocytic anemia and neurological signs. What has the antibody done?", lvl:3, opts:["Opsonized red cells with IgG for phagocytosis in the splenic cords", "Deposited as circulating immune complexes within the bone marrow stroma", "Blocked intrinsic factor, damaging parietal cells and preventing B12 absorption", "Stimulated the gastrin receptor, driving excess acid secretion"], a:2, r:"**Intrinsic factor is blocked**, leading to damaged parietal cells, decreased vitamin B12 absorption, anemia and spinal cord injury. (Sec. XV)"},
      {q:"A child develops nephritis two weeks after a sore throat, with granular immune deposits in the glomeruli. What is the antigen?", lvl:3, opts:["Nuclear antigens", "Hepatitis B virus antigens", "Glomerular basement membrane collagen", "Streptococcal cell wall antigens"], a:3, r:"**Poststreptococcal glomerulonephritis**, where streptococcal cell wall antigens may be planted in the glomerular basement membrane. (Sec. XVI)"},
      {q:"A patient with chronic hepatitis B develops a systemic vasculitis. Which mechanism is most likely?", lvl:3, opts:["Immune complexes containing hepatitis B antigens deposited in vessel walls", "IgE-mediated vascular permeability with mast cell degranulation", "CD8+ cytotoxic T cell killing of virally infected endothelial cells", "Antibody blockade of a receptor on the endothelial cell surface"], a:0, r:"**Polyarteritis nodosa**, with hepatitis B virus antigens in some cases, giving systemic vasculitis. (Sec. XVI)"},
      {q:"A patient with asthma has symptoms that settle after a bronchodilator but returns six hours later with worse wheeze and sputum eosinophils. What is happening?", lvl:3, opts:["A second, independent exposure to the same environmental allergen", "Deposition of circulating immune complexes in the airway wall", "The late-phase reaction with eosinophil and neutrophil infiltration", "CD8+ cytotoxic T cell killing of the bronchial epithelial lining"], a:2, r:"The late-phase reaction at 2 to 24 hours, with eosinophils, neutrophils, basophils and Th2 cells, which is what causes the inflammation and tissue injury in asthma. (Sec. XIV)"},
      {q:"A biopsy of inflamed skin shows vessels surrounded by dense collars of mononuclear cells with fibrin in the stroma. Which reaction does this describe?", lvl:3, opts:["Immediate hypersensitivity with oedema", "Delayed-type hypersensitivity with perivascular cuffing", "Immune complex vasculitis with fibrinoid necrosis of the media", "Opsonisation with phagocytosis"], a:1, r:"Perivascular cuffing of CD4+ T cells and macrophages with edema and fibrin deposition, which is the histology of Type IV. (Sec. XVIII)"},
      {q:"A patient has a severe fungal skin infection. Which helper T cell subset is most important for defense?", lvl:3, opts:["Th17", "Th1", "Th2", "Regulatory T cells"], a:0, r:"Th17 defends us against extracellular bacteria and fungi, by recruiting neutrophils through IL-17 and IL-22. (Sec. XII)"},
      {q:"A patient has disseminated mycobacterial infection despite normal antibody levels. Which axis is most likely defective?", lvl:3, opts:["Th2 driven class switching of B cells towards the IgE isotype", "Th1 to macrophage activation by IFN-gamma", "Mast cell degranulation with release of preformed histamine", "Opsonisation of organisms by the complement fragment C3b"], a:1, r:"Th1 secretes and activates macrophages, making it the **key defender against intracellular microbes**. (Sec. XII)"},
      {q:"A patient with a parasitic worm infection has a markedly raised eosinophil count. Which cytokine is chiefly responsible?", lvl:3, opts:["IL-5", "IL-12", "IL-17", "IFN-gamma"], a:0, r:"IL-5 is mainly responsible for parasitic infection and allergic diseases, produced by Th2. (Sec. XII)"},
      {q:"A viral infection is contained before it spreads to neighbouring cells. Which innate mechanism best explains this?", lvl:3, opts:["Complement opsonisation of the virion", "Mast cell histamine release", "Inflammasome activation of IL-1", "Type 1 interferons acting on uninfected cells"], a:3, r:"Type 1 interferons act on infected and uninfected cells and inhibit viral replication, so neighbours enter an antiviral state before infection. (Sec. VI)"},
      {q:"An antibody drug coats tumour cells with IgG, and NK cells then kill them. Which receptor makes this possible?", lvl:3, opts:["CD16, the IgG Fc receptor", "CD4", "MHC class II", "The mannose receptor"], a:0, r:"NK cells express CD16, a receptor for IgG Fc, giving **antibody-dependent cellular cytotoxicity**. (Sec. VI)"},
      {q:"A pathologist examining a lymph node sees expanded germinal centres within the follicles. Which process is most active?", lvl:3, opts:["B cell activation and proliferation", "T cell activation in the paracortex", "Macrophage granuloma formation", "Plasma cell infiltration of the medulla"], a:0, r:"B cells cluster into follicles and then, activated, form a germinal center. {OT} (Sec. X)"},
      {q:"A patient has a splenectomy and later suffers overwhelming pneumococcal sepsis. Which immune function has been lost?", lvl:3, opts:["Responses against gut antigens", "Responses against blood-borne antigens", "Thymic T cell maturation", "Production of naive B cells"], a:1, r:"The spleen is specialized for immune responses against blood-borne antigens. (Sec. X)"},
      {q:"A child has recurrent infections with encapsulated bacteria and absent circulating antibody. Which arm of adaptive immunity is defective?", lvl:3, opts:["Cellular immunity, mediated by T lymphocytes and their cytokines", "Innate inflammation, mediated by neutrophils and macrophages", "Antiviral defence, mediated by the type I interferon response", "Humoral immunity, mediated by B lymphocytes and antibodies"], a:3, r:"Humoral immunity protects against extracellular microbes and their toxins, mediated by B cells and antibodies. (Sec. VII)"},
      {q:"An atherosclerotic plaque is found to contain activated macrophages releasing IL-1 beta after engulfing cholesterol crystals. Which sensor was triggered?", lvl:3, opts:["RIG-1, sensing cytosolic RNA", "A Toll-like receptor in the endosome", "The mannose receptor", "NLRP-3, assembling the inflammasome"], a:3, r:"NLRP-3 detects bacterial products, crystals such as uric acid and cholesterol, potassium efflux and ROS, and the inflammasome generates active IL-1. (Sec. V)"},
      {q:"An infant has a severe fungal infection and investigation shows absent dectin signalling. Which receptor family has failed?", lvl:3, opts:["C-type lectin receptors", "NOD-like receptors", "RIG-1 like receptors", "Fc receptors"], a:0, r:"**CLRs, also known as dectins**, are expressed on macrophages and dendritic cells and **detect fungal glycans**. (Sec. V)"},
      {q:"A pregnant woman with Rh antibodies delivers an infant with severe haemolysis. Which Type II mechanism is at work?", lvl:3, opts:["Antibody-mediated inflammation of the basement membrane", "Opsonization and phagocytosis of antibody-coated red cells", "Cellular dysfunction of the erythropoietin receptor", "Immune complex deposition in the fetal kidney"], a:1, r:"**Hemolytic disease of the newborn** is listed under opsonisation and phagocytosis, with red cells recognised by Fc and C3b receptors. (Sec. XV)"},
      {q:"A patient has a blistering skin disease with antibodies against desmogleins in epidermal intercellular junctions. What is the diagnosis?", lvl:3, opts:["Psoriasis", "Contact dermatitis", "Pemphigus vulgaris", "Urticaria"], a:2, r:"**Pemphigus vulgaris**: antibody-mediated activation of proteases and disruption of intercellular adhesions, giving skin bullae. {BK} (Sec. XV)"},
      {q:"A child develops myocarditis and arthritis weeks after streptococcal pharyngitis, with antibody cross-reacting with myocardial antigen. What is this?", lvl:3, opts:["Acute rheumatic fever", "Poststreptococcal glomerulonephritis", "Reactive arthritis", "Serum sickness"], a:0, r:"**Acute rheumatic fever**: streptococcal cell wall antigen with antibody cross-reacting with myocardial antigen, giving myocarditis and arthritis. {BK} (Sec. XV)"},
      {q:"A patient with vasculitis has antibodies to neutrophil granule proteins. Which mechanism causes the vessel damage?", lvl:3, opts:["Opsonisation and splenic phagocytosis", "Receptor blockade without injury", "Neutrophil degranulation and inflammation", "Mast cell mediator release"], a:2, r:"**Vasculitis caused by ANCA**: antibodies to neutrophil granule proteins cause neutrophil degranulation and inflammation. {BK} (Sec. XV)"},
      {q:"A patient with inflammatory bowel disease has T cells specific for enteric bacteria and self antigens. Which cytokines mediate the injury?", lvl:3, opts:["Th2 cytokines", "Type I interferons", "Th1 and Th17 cytokines", "IL-10 and TGF-beta"], a:2, r:"**Inflammation mediated by Th1 and Th17 cytokines**, giving chronic intestinal inflammation and obstruction. {BK} (Sec. XVIII)"}
    ]},
    {key:"prof", label:"Pattern Recognition", items:[
      {q:"Pattern: a reaction in minutes, soft swelling and wheal, no inflammatory infiltrate yet.", lvl:4, opts:["Type I immediate hypersensitivity", "Type IV delayed hypersensitivity", "Type III immune complex disease", "Type II antibody-mediated inflammation"], a:0, r:"The immediate reaction occurs **within minutes** with congestion and edema but no inflammation yet. (Sec. XIV)"},
      {q:"Pattern: a firm, indurated lesion peaking at 24 to 72 hours with mononuclear cells around vessels.", lvl:4, opts:["Type I immediate hypersensitivity", "Type II cellular dysfunction", "Type III vasculitis", "Type IV delayed hypersensitivity"], a:3, r:"Delayed hypersensitivity peaks at 24 to 48 hours and shows perivascular cuffing of CD4+ T cells and macrophages. (Sec. XVII and XVIII)"},
      {q:"Pattern: disease confined to one organ, with antibody bound to a structure that was already there.", lvl:4, opts:["Type III immune complex disease", "Type II antibody-mediated hypersensitivity", "Type I immediate hypersensitivity", "Autoinflammatory syndrome"], a:1, r:"In type II, antibodies bind directly to antigens on the surfaces of organs, so injury is confined to that tissue. {OT} (Sec. XIII and XV)"},
      {q:"Pattern: nephritis, arthritis and a vasculitic rash together, none of which contains the inciting antigen.", lvl:4, opts:["Type III immune complex disease", "Type II antibody-mediated hypersensitivity", "Type IV delayed hypersensitivity", "Type I immediate hypersensitivity"], a:0, r:"Complexes form in circulation and deposit in tissues, usually kidneys and joints, so the injury is systemic and remote from the antigen. {OT} (Sec. XVI)"},
      {q:"Pattern: an endocrine organ overfunctioning while its trophic hormone is suppressed.", lvl:4, opts:["A blocking antibody against the hormone receptor", "A stimulating antibody against the hormone receptor", "Immune complex deposition in the gland", "Cytotoxic T cell destruction of the gland"], a:1, r:"**Graves disease**: thyroid-stimulating immunoglobulins bind to and activate TSH receptors, causing excessive hormone production. (Sec. XV)"},
      {q:"Pattern: periodic fever with high inflammatory markers, no autoantibody and no infection.", lvl:4, opts:["An autoimmune disease arising from the adaptive immune system", "A Type I hypersensitivity reaction to a recurring environmental allergen", "A deficiency of an early component of the complement cascade", "An inflammasome disorder, treated with IL-1 antagonists"], a:3, r:"Mutations in NLRs and inflammasome regulators give autoinflammatory syndromes with periodic fever, managed with IL-1 antagonists. (Sec. V)"},
      {q:"Pattern: a cell killed by the immune system precisely because it stopped displaying a normal self molecule.", lvl:4, opts:["CD8+ T cell killing of a cell displaying viral peptide", "Macrophage phagocytosis of an opsonised cell", "Complement lysis by the membrane attack complex", "NK cell killing of a cell lacking MHC class I"], a:3, r:"Self MHC class I engages inhibitory receptors; losing it removes the inhibition and the NK cell kills. (Sec. III)"},
      {q:"Pattern: an immune cell that belongs to the innate system but whose main job is to start the adaptive one.", lvl:4, opts:["The neutrophil", "The plasma cell", "The follicular dendritic cell", "The dendritic cell"], a:3, r:"Dendritic cells **capture microbes and present them to lymphocytes**, producing a link between innate and adaptive immunity. (Sec. III and IX)"},
      {q:"Pattern: a cytokine profile of IL-4, IL-5 and IL-13 with raised IgE and eosinophils.", lvl:4, opts:["A Th2-driven response", "A Th1-driven response", "A Th17-driven response", "A regulatory T cell response"], a:0, r:"Th2 produces IL-4, IL-5 and IL-13, which stimulate IgE production, and IL-5 drives eosinophils. (Sec. XII)"},
      {q:"Pattern: tissue injury and fibrosis caused by macrophages that were activated by a T cell rather than by a microbe.", lvl:4, opts:["Th2 cells secreting IL-4 and IL-5 in an allergic response", "Antibody-mediated opsonisation with IgG and complement C3b", "Th1 secreting IFN-gamma in delayed hypersensitivity", "Deposition of circulating immune complexes in the vessel wall"], a:2, r:"Th1 cells secrete IFN-gamma, which activates macrophages that become powerful killers but contribute to tissue injury and fibrosis when overactivated. (Sec. XVII)"}
    ]}
  ],
  match: [
    {title:"Hypersensitivity type to mediator", pairs:[
      ["Type I","IgE on mast cells"],
      ["Type II","IgG against a fixed cell surface or matrix antigen"],
      ["Type III","Circulating antigen-antibody complexes"],
      ["Type IV","CD4+ and CD8+ T cells"]
    ]},
    {title:"Helper T subset to signature cytokine", pairs:[
      ["Th1","IFN-gamma"],
      ["Th2","IL-4, IL-5 and IL-13"],
      ["Th17","IL-17 and IL-22"],
      ["Tfh","IL-21, IL-4 and IL-13"]
    ]},
    {title:"Pattern recognition receptor to what it detects", pairs:[
      ["Toll-like receptors","Microbial patterns at the plasma membrane and in endosomes"],
      ["NOD-like receptors","Peptidoglycan, uric acid, ATP and potassium efflux"],
      ["RIG-1","Cytosolic viral RNA"],
      ["C-type lectin receptors","Fungal glycans"],
      ["Mannose receptors","Terminal mannose residues on microbial sugars"]
    ]},
    {title:"MHC class to its features", pairs:[
      ["MHC class I","HLA-A, B and C; all nucleated cells; cytoplasmic peptides; CD8+"],
      ["MHC class II","HLA-DP, DQ and DR; antigen-presenting cells; extracellular antigens; CD4+"]
    ]},
    {title:"Tissue-resident macrophage to organ", pairs:[
      ["Kupffer cells","Liver"],
      ["Microglia","Brain"],
      ["Langerhans cells","Skin"]
    ]},
    {title:"Mast cell mediator to effect", pairs:[
      ["Histamine","Vasodilation and leaky vessels"],
      ["Leukotrienes","Bronchospasm and mucus"],
      ["Proteases","Tissue damage"],
      ["Platelet activating factor","Induces degranulation"],
      ["TNF, IL-4 and IL-5","Initiate the late phase reaction"]
    ]},
    {title:"Type II mechanism to disease", pairs:[
      ["Opsonization and phagocytosis","Autoimmune hemolytic anemia"],
      ["Antibody-mediated inflammation","Goodpasture syndrome"],
      ["Cellular dysfunction, blocking","Myasthenia gravis"],
      ["Cellular dysfunction, stimulating","Graves disease"]
    ]},
    {title:"Type III disease to antigen", pairs:[
      ["Systemic lupus erythematosus","Nuclear antigens"],
      ["Poststreptococcal glomerulonephritis","Streptococcal cell wall antigens"],
      ["Polyarteritis nodosa","Hepatitis B virus antigens"],
      ["Reactive arthritis","Bacterial antigens such as Yersinia"],
      ["Serum sickness","Foreign serum protein such as horse antithymocyte globulin"]
    ]},
    {title:"Lymphoid organ to role", pairs:[
      ["Thymus","Where T cells develop"],
      ["Bone marrow","Where naive B cells and other blood cells are produced"],
      ["Lymph node","Antigens arriving through lymphatic vessels"],
      ["Spleen","Blood-borne antigens"],
      ["Tonsils, Peyer's patches and appendix","Antigens entering through the gut"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m6.1", value: {
  title: "M6.1 · Diseases of the Immune System",
  tables: [
    {title: "Innate versus adaptive immunity", head: ["Feature", "Innate", "Adaptive"], rows: [
      ["Other name", "Natural or native", "Acquired or specific"],
      ["Speed", "Minutes to hours, first line", "Slower, but more powerful"],
      ["Memory", "None", "Memory cells persist"],
      ["Repertoire", "About `100` receptors, `1000` patterns", "`10` million to `1` billion clones"],
      ["Components", "Barriers, phagocytes, dendritic cells, NK cells, complement", "Lymphocytes and antibodies"]
    ]},
    {title: "Pattern recognition receptors", head: ["Receptor", "Location", "Detects"], rows: [
      ["Toll-like receptors", "Plasma membrane and endosomes", "Microbial patterns; signal via NF-kB and IRFs"],
      ["NOD-like receptors", "Cytosol", "Peptidoglycan, uric acid, ATP, potassium efflux"],
      ["RIG-1", "Cytosol", "Viral RNA replicating in the cytosol"],
      ["Cytosolic DNA sensors", "Cytosol", "Microbial and self DNA, via STING"],
      ["C-type lectin receptors", "Plasma membrane", "Fungal glycans"],
      ["Mannose receptors", "Plasma membrane", "Terminal mannose residues"]
    ]},
    {title: "The inflammasome", head: ["Step", "Detail"], rows: [
      ["Sensor", "NLRP-3 detects bacterial products, crystals, K efflux, ROS"],
      ["Assembly", "NLRP-3 plus an adapter plus caspase 1"],
      ["Product", "Caspase 1 cleaves pro-IL-1 to active IL-1 beta"],
      ["Diseases", "Gout, atherosclerosis, autoinflammatory syndromes"],
      ["Treatment", "IL-1 antagonists"]
    ]},
    {title: "MHC class I versus class II", head: ["Feature", "Class I", "Class II"], rows: [
      ["Genes", "HLA-A, HLA-B, HLA-C", "HLA-DP, HLA-DQ, HLA-DR"],
      ["Expressed on", "All nucleated cells and platelets", "Dendritic cells, macrophages, B cells"],
      ["Peptide source", "Cytoplasmic, intracellular", "Extracellular microbes"],
      ["Read by", "CD8+ T cells, which kill", "CD4+ T cells, which help"]
    ]},
    {title: "Helper T cell subsets", head: ["Subset", "Induced by", "Produces", "Recruits"], rows: [
      ["Th1", "IFN-gamma and IL-12", "IFN-gamma", "Macrophages; intracellular microbes"],
      ["Th2", "IL-4", "IL-4, IL-5, IL-13", "IgE, eosinophils; parasites and allergy"],
      ["Th17", "IL-6, IL-1, IL-23, TGF-beta", "IL-17, IL-22", "Neutrophils; extracellular bacteria and fungi"],
      ["Tfh", "Not stated", "IL-21, IL-4, IL-13", "B cells for antibody production"]
    ]},
    {title: "The four hypersensitivity types", head: ["Type", "Mediator", "Prototype"], rows: [
      ["I, immediate", "IgE on mast cells", "Anaphylaxis, asthma, allergic rhinitis"],
      ["II, antibody-mediated", "IgG, sometimes IgM, on a fixed antigen", "Autoimmune hemolytic anemia, Goodpasture, myasthenia gravis"],
      ["III, immune complex", "Circulating antigen-antibody complexes", "Systemic lupus erythematosus, serum sickness"],
      ["IV, T cell-mediated", "CD4+ and CD8+ T cells", "Tuberculin test, contact sensitivity, type 1 diabetes"]
    ]},
    {title: "Type I: the two phases", head: ["Feature", "Immediate", "Late phase"], rows: [
      ["Timing", "Within minutes", "`2` to `24` hours"],
      ["Effects", "Vasodilation, oedema, smooth muscle spasm, mucus", "Inflammation and cellular infiltration"],
      ["Cells", "Mast cells", "Eosinophils, neutrophils, basophils, Th2 cells"],
      ["Appearance", "Congestion and oedema, no inflammation yet", "More inflammatory than the initial response"]
    ]},
    {title: "Type II: the three mechanisms", head: ["Mechanism", "Effect", "Examples"], rows: [
      ["Opsonization and phagocytosis", "The coated cell is destroyed", "Transfusion reaction, hemolytic disease of the newborn, autoimmune hemolytic anemia"],
      ["Antibody-mediated inflammation", "C3a and C5a recruit neutrophils; proteases and ROS injure tissue", "Goodpasture syndrome, glomerulonephritis, vasculitis, graft rejection"],
      ["Cellular dysfunction", "Receptor function is altered without injury", "Myasthenia gravis, Graves disease, pernicious anemia"]
    ]},
    {title: "Type IV: the two arms", head: ["Arm", "Mechanism", "Example"], rows: [
      ["CD4+ inflammation", "Th1 gives IFN-gamma and macrophages; Th17 gives IL-17 and neutrophils", "Tuberculin reaction, contact sensitivity"],
      ["CD8+ cytotoxicity", "Perforin and granzymes, and Fas-FasL, both causing apoptosis", "Viral infection, graft rejection, type 1 diabetes"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
