/* PATHO20 1st Sem Prelims · M1 Cell as a Unit of Health and Disease
   Source: our batch's trans (Dr. Joed Ticse, July 1, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m1",
  short: "M1 · Cell as a Unit of Health and Disease",
  meta: "Module 1 · Dr. Joed Ticse · July 1, 2026",
  look: "vivid",
  sections: [
    {
      id: "m1-s1",
      title: "I. Human Genome",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Joed Ticse, Robbins, Cotran, and Kumar (2025) Pathologic Basis of Disease, Chapter 1 (11th ed.), and Batch 2028 notes. Lines the trans marks with the notepad icon carry {OT} and lines marked with the book icon carry {BK}."},
        {t:"figure", slot:"m1-f1", label:"Figure No. 1", caption:"Landmarks in genetics and genomics, ending with the completion of the Human Genome Project (HGP).", describes:"A timeline from 1990 to 2003 along a DNA double helix. Read it left to right: each panel marks a milestone in sequencing, ending at the right edge with the finished human genome sequence in 2003."},
        {t:"prose", text:"The **genome** is the complete set of DNA in an organism, including all of its chromosomes and genes, essentially the full instruction manual for building and running the body. {OT}"},
        {t:"prose", text:"The **Human Genome Project (HGP)** published a draft of the human genome in `2001` and the complete sequence in `2003`."},
        {t:"flow", label:"Diagram 1", title:"The Human Genome Project in two milestones", style:"vertical", nodes:[
          {t:"2001: first major milestone", sub:"A draft of the human genome was published"},
          {t:"2003: completion", sub:"The entire human genome sequence was published, marking the official completion of the HGP"}
        ], caption:"Both milestones are {OT} lines in the trans."},
        {t:"list", items:[
          "The human genome has `3.2 billion` base pairs.",
          "Of these, only about `~20,000` genes are **protein-coding genes**."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Where did the DNA samples for the Human Genome Project come from? {OT}", answer:"About 20 anonymous volunteers gave DNA samples, but the majority of the genome came from just one individual, of mixed ancestry but mostly of European descent. The sex was not revealed to avoid bias."},
        {t:"case", label:"Question", kind:"question", prompt:"Was there racial bias? {OT}", answer:"The reference genome lacked diversity. It did not fully represent African, Asian, Indigenous, or other non-European populations."},
        {t:"case", label:"Question", kind:"question", prompt:"Do all humans have the same genome? {OT}", answer:"Not exactly, but we share a common blueprint. About `99.9%` of our DNA is identical, and the `0.1%` variation explains our differences."},
        {t:"head", text:"Non-coding DNA: the “architectural planning”"},
        {t:"prose", text:"Most of the genome does not code for protein. **Non-coding regions** provide the “architectural planning”: they decide when, where and how much the coding genes are used. The trans lists `5` major classes of functional non-protein coding sequences."},
        {t:"table", title:"Five major classes of functional non-protein coding sequences", head:["Class","What the trans says"], rows:[
          ["**Promoters and enhancers**","Promoters are DNA sequences located near the gene that initiate transcription, while enhancers are distant regulatory elements that boost transcription levels by interacting with promoters {OT}"],
          ["**Binding sites for chromatin factors**","Binding sites for factors that organize or maintain chromatin structures"],
          ["**Non-coding regulatory RNAs**","RNAs that regulate gene expression without being translated (see Section II, Different RNAs)"],
          ["**Mobile genetic elements**","Also known as **transposons** or “jumping genes”. They can move around the genome and are implicated in gene regulation and chromatin organization {OT}"],
          ["**Special structural regions of DNA**","**Telomeres**, the chromosome ends, and centromeres, the chromosome “tethers” {OT}"]
        ], caption:"Promoters sit near the gene and start transcription; enhancers act from a distance and only boost it."},
        {t:"note", label:"AI suggests", text:"The trans writes “Centrosomes – chromosome tethers”. The structural DNA region that tethers a chromosome is the **centromere** (the trans itself later says centromeres are attachment sites for kinetochores); the centrosome is the cytoplasmic microtubule-organizing center, not a region of DNA."},
        {t:"head", text:"Genetic variations"},
        {t:"prose", text:"The most common forms of DNA variation in the genome are **single nucleotide polymorphisms (SNPs)** and **copy number variations (CNVs)**."},
        {t:"prose", text:"**Mutations** are variations that are seen in less than `1%` of the population, but they do not necessarily mean disease. A mutation becomes ==pathological only if it brings about a structural or functional defect==."},
        {t:"figure", slot:"m1-f2", label:"Figure No. 2", caption:"SNPs and CNVs side by side: a single changed base versus a changed number of copies of a large DNA segment.", describes:"Top left: four versions of a short DNA stretch that differ at one base (the SNP). Top right: a CNV panel comparing an ancestral haplotype with a gene deletion and a gene duplication (Gene A to Gene A+). Bottom: the size spectrum from single nucleotide changes up to whole-chromosome changes, and how scientists identify SNPs by sequencing and primer extension."},
        {t:"table", head:["Feature","Single nucleotide polymorphisms (SNPs)","Copy number variations (CNVs)"], rows:[
          ["What varies (key)","A **single nucleotide** position","The **number of copies** of large contiguous stretches of DNA"],
          ["Size","One base","`100 bp` to millions of base pairs"],
          ["Form","**Biallelic**","**Duplication** or **deletion** of segments {OT}"],
          ["Where found","Across the genome: exons, introns, intergenic regions, coding regions","`50%` are involved in gene coding sequences"],
          ["Significance","SNPs in non-coding regions influence disease susceptibility; “neutral” variants have no effect on gene function but may be useful markers for some diseases","May be involved in human phenotypic diversity"]
        ], caption:"SNP = one base changed; CNV = copies of a whole segment gained or lost."},
        {t:"figrow", figs:[
          {slot:"m1-f3", label:"Figure No. 3", caption:"SNPs as disease markers: a Philippine study of GSTT1, GSTM1 and NQO1 genotypes in Filipino children with acute lymphoblastic leukemia (ALL).", describes:"The title page and synopsis of a study from the University of Santo Tomas and the Philippine Children's Medical Center. The point for this module is that polymorphic genes can mark susceptibility to a disease in a population."},
          {slot:"m1-f3-2", label:"Figure No. 3 (second)", caption:"SNPs in DM: a review mapping the polymorphic genes involved in diabetes progression among Middle East populations.", describes:"A map-style figure listing, country by country, the gene polymorphisms linked to diabetes. It illustrates the trans line that some SNPs increase the risk for Type 2 Diabetes."}
        ]},
        {t:"note", label:"Source note", text:"The trans numbers two figures as Figure No. 3 (“SNPs as disease markers” and “SNPs in DM”). Both are kept; the second is labelled (second)."},
        {t:"list", items:[
          "SNPs and diabetes {OT}: some SNPs increase the risk for **Type 2 Diabetes**.",
          "This makes SNPs useful for **personalized medicine** and **targeted screening**."
        ]},
        {t:"head", text:"CNV and amylase {OT}"},
        {t:"figtext", side:"right", fig:{slot:"m1-f4", label:"Figure No. 4", caption:"CNVs in amylase: diet and the evolution of human amylase gene copy number variation.", describes:"The abstract of a study showing that salivary amylase gene (AMY1) copy number correlates with salivary amylase protein levels, and that populations with high-starch diets carry more AMY1 copies than those with low-starch diets."},
          head:"More copies, more enzyme",
          paras:[
            "~~AMY1~~ is the amylase gene: more copies mean more amylase protein.",
            "Populations with high-starch diets (often agricultural groups) have more ~~AMY1~~ copies."
          ]},
        {t:"note", label:"Doc said", text:"Doc JTT: people with multiple amylase gene copies are found in regions where the diet is very high in starch. They formed these copies as an adaptation to their diet; as part of their evolution they developed multiple copies of these genes to digest starches more efficiently."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a mutation not automatically mean disease? 2. Why would a population eating mostly starch end up with more AMY1 copies? 3. Why can a “neutral” SNP still be useful clinically?", answer:"1. A variant is pathological only if it produces a structural or functional defect; many changes fall where they do not alter the protein or its regulation. 2. A CNV raises gene dosage: more AMY1 copies give more amylase protein, so starch is digested more efficiently, which favours those individuals over generations. 3. It travels with a disease-associated region, so it can act as a marker for risk even though it does not change gene function itself."},
        {t:"note", label:"Links to", text:"PATHO20 Genetic Disorders (later module): mutations and SNP-based susceptibility return there."}
      ]
    },
    {
      id: "m1-s2",
      title: "II. Epigenetics",
      blocks: [
        {t:"prose", text:"**Epigenetics** means “above genetics”: more than just the sequences, more than just the base pairing. It refers to heritable changes in gene expression that occur ==without altering the DNA sequence== itself."},
        {t:"list", items:[
          "Epigenetics is the way your behaviors and environment can cause changes that affect the way your genes work.",
          "Epigenetics turns genes “on” and “off”, and these changes occur as you grow older.",
          "Practical example: alcohol and smoking can affect the DNA; those who often drink alcohol look older compared to a healthy person (Doc JTT).",
          "Epigenetic changes can affect your health in different ways."
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes that alcohol and smoking “can affect the DNA Sequence”. In an epigenetics context the change is in **gene expression** (methylation and histone marks), not in the DNA sequence, which by definition stays the same; read the example as alcohol and smoking altering how genes are expressed."},
        {t:"head", text:"Epigenetics and aging"},
        {t:"list", items:[
          "Your epigenetics change as you age, both as part of normal development and aging, and because of exposure to environmental factors over the course of your life.",
          "Your current self and future self will not be the same because you age.",
          "Some processes increase and some decrease as you age. Example: **telomere length** falls because of the decreasing activity of your ~~telomerase~~.",
          "These increases and decreases are influenced by epigenetics, not by other genetic material; it is beyond the structures inside the chromosome and the gene.",
          "You have different types of cells, but each cell has the ==same DNA sequence==."
        ]},
        {t:"head", text:"DNA organization"},
        {t:"figure", slot:"m1-f5", label:"Figure No. 5", caption:"Organization of nuclear DNA, from the nucleus down to a single gene and its mRNA.", describes:"Left: a cell with its nucleus, euchromatin and heterochromatin, and a chromosome with p arm, q arm, centromere and telomeres. Middle: chromatin fiber of nucleosomes (DNA wrapped around histones). Right: a gene with promoter, exons, introns and an enhancer, spliced into mRNA with an open-reading frame flanked by 5′ and 3′ UTRs, then translated to protein."},
        {t:"list", items:[
          "**DNA base pairs**: complementary base pairs and specific sequences make up your genes, and your genes code for proteins.",
          "Genes are not strictly structures; they are sequences and base pairs that have a function. The sequences make up the whole DNA, or **double helix**, which is very long, so it organizes itself into **chromosomes**.",
          "The important proteins that help DNA pack so tightly are the **histones**. They do not affect the production of proteins, but they affect how the chromosome unwinds, especially during cell division.",
          "Histones are proteins made from genes, from noncoding regions (as written in the trans; see the note below)."
        ]},
        {t:"note", label:"AI suggests", text:"The trans says histones are “made from genes, from noncoding regions”. Being proteins, **histones** are encoded by protein-coding genes; the likely point is that histones themselves do not code for anything but shape how DNA is read."},
        {t:"columns", head:["Exons","Introns"], cols:[["**Coding regions**","Remain to form mature mRNA"],["**Noncoding regions**","Removed (spliced out) of pre-mRNA"]]},
        {t:"flow", label:"Diagram 2", title:"Central Dogma", style:"pills", nodes:[
          {t:"DNA", sub:"Genes"},
          {t:"RNA", sub:"DNA to RNA: transcription"},
          {t:"Protein", sub:"RNA to protein: translation"}
        ]},
        {t:"head", text:"Batch 2028 and textbook detail {OT}", lvl:2},
        {t:"table", title:"DNA organization (Robbins, via Batch 2028 notes)", head:["Topic","Detail"], rows:[
          ["**Chromatin domains** (light microscopic level)","~~Euchromatin~~: dispersed, transcriptionally active. ~~Heterochromatin~~: densely packed, transcriptionally inactive {BK}"],
          ["**Chromosome structure** (visible during mitosis)","Paired chromatids connected at the **centromere**. Centromeres are attachment sites for kinetochores for accurate chromosome segregation during metaphase. **Telomeres** are repetitive DNA sequences capping chromatid ends. Chromatids are organized into a short “p” arm and a long “q” arm {BK}"],
          ["**Chromatin fiber composition**","Repeating **nucleosomes** (DNA wrapped around histone octamers) linked by DNA linker segments {BK}"],
          ["**Transcriptional control regions**","**Promoters**: noncoding DNA upstream (on the same strand) of the gene; the site where transcription initiates. **Enhancers**: regulatory DNA elements that act over distances up to `~100 kb`; they loop back to promoters to boost pre-mRNA transcription {BK}"],
          ["**Pre-mRNA to mature mRNA**","Introns are removed (spliced out) and exons remain. Mature mRNA includes the **open reading frame (ORF)**, which encodes the protein, and the **5′ and 3′ UTRs**, noncoding regulatory regions flanking the ORF {BK}"]
        ]},
        {t:"head", text:"Histone organization"},
        {t:"figure", slot:"m1-f6", label:"Figure No. 6", caption:"Histone organization: the nucleosome, and how histone marks switch chromatin between inactive and active.", describes:"A: a nucleosome, about 1.8 turns of core DNA wrapped around a histone core (H2A, H2B, H3, H4) with linker DNA and linker histone H1. B: heterochromatin (inactive) on the left, rich in methylation marks, and euchromatin (active) on the right, rich in acetylation marks; arrows show histone acetyltransferases, histone deacetylases and histone methyltransferases converting one to the other."},
        {t:"list", items:[
          "**Histones** unwind DNA during replication.",
          "Two types of chromatin: ~~euchromatin~~ (active) and ~~heterochromatin~~ (inactive)."
        ]},
        {t:"table", head:["Feature","Inactive chromatin","Active chromatin"], rows:[
          ["Histone mark (key)","**Methylated** form, less acetyl compound","More **acetyl** compound"],
          ["Enzyme driving it","Histone methyltransferases","**Histone acetyl transferases** increase the rate of acetylation"],
          ["Chromatin type","Heterochromatin","Euchromatin"]
        ], caption:"Refer to Figure No. 6 B."},
        {t:"prose", text:"Again, these changes do not alter the DNA sequence. They only add groups onto the histone; the acetylation then directs the other components of the molecule to unwind so that replication can occur."},
        {t:"head", text:"Batch 2028 and textbook detail {OT}", lvl:2},
        {t:"list", items:[
          "**Histone proteins** have an effect on transcription. {OT}",
          "**Genetic consistency, functional diversity**: nearly all cells contain the same DNA, but differentiated cells vary in structure and function due to lineage-specific gene expression. Differences in gene expression are regulated by epigenetic factors (“above genetics”). {BK}",
          "**Chromatin structure and transcription**: only “unwound” chromatin regions are transcriptionally active. Chromatin organization regulates gene transcription independent of DNA sequences (e.g., promoters and enhancers), and variation in chromatin structure helps define cellular identity. {BK}",
          "**Histones and nucleosomes**: a nucleosome is `147 base pairs (bp)` of DNA wrapped around histone core proteins. Histones are low-molecular-weight, highly conserved proteins, and the structure resembles “beads on a string” (nucleosomes linked by short DNA segments). {BK}",
          "**DNA packaging efficiency**: naked human DNA is `~1.8 meters` long per cell. By coiling around histones (like thread on spools), DNA is compacted into a nucleus `~7–8 µm` in diameter. {BK}"
        ]},
        {t:"head", text:"Processes involving histones and DNA"},
        {t:"table", head:["Process","Target","Effect"], rows:[
          ["**Histone methylation**","Lysine and arginine residues","Methylation of lysine may be associated with either transcriptional activation or repression, depending on the histone that is “marked”"],
          ["**Histone acetylation**","Lysine residues","~~Histone acetyl transferases (HAT)~~ open up chromatin and increase transcription; reversed by ~~histone deacetylases (HDAC)~~, giving chromatin condensation"],
          ["**Histone phosphorylation**","Serine residues","May promote opening up of DNA for transcription, or condensation and inactivation"],
          ["**DNA methylation**","Gene regulatory elements","Typically results in ==transcriptional silencing==; tightly regulated by methyltransferases, demethylating enzymes and methylated-DNA-binding proteins"],
          ["**Chromatin organizing factors**","Noncoding regions","Control long-range looping of DNA to regulate spatial relationships between gene enhancers and promoters"]
        ], caption:"Acetylation opens and activates; DNA methylation silences; histone methylation can go either way."},
        {t:"head", text:"Different RNAs {OT}"},
        {t:"note", label:"Doc's note", text:"Skipped by Doc. These RNAs are not directly part of translation but affect translation. {OT}"},
        {t:"table", title:"Table No. 1 · Classical Types of RNAs {OT}", head:["Type","Key features"], rows:[
          ["**Micro-RNA (miRNA)**","Composed of `22` nucleotides on average. Modulates the translation of target mRNAs into their corresponding proteins (**posttranscriptional silencing**). `1000` miRNA genes are encoded in the human genome. Each miRNA regulates multiple protein-encoding genes, so it can regulate entire programs of gene expression"],
          ["**Small interfering RNAs (siRNA)**","Short RNA sequences that can be introduced experimentally into cells. Synthetic siRNAs may be used to study gene function (knockdown technology in mice)"],
          ["**Long noncoding RNA (lncRNA)**","Longer than micro-RNA (and siRNA). `>200` nucleotides in length. Modulates gene expression in many different ways, for example by binding to regions of chromatin and restricting RNA polymerase access to coding genes"]
        ], caption:"Length order: miRNA shortest, lncRNA longest; siRNA sits in between per the trans."},
        {t:"head", text:"Gene editing"},
        {t:"figure", slot:"m1-f7", label:"Figure No. 7", caption:"Gene editing with CRISPRs and Cas9 nuclease.", describes:"Left: a guide RNA (variable region homologous to the target, constant region bound to Cas9) leads Cas9 to the target genomic sequence, where it makes a double-stranded break. Right: the break is repaired either by nonhomologous end-joining, giving insertions or deletions (DNA with random mutation), or by homologous DNA recombination using donor DNA (DNA with specific mutation)."},
        {t:"flow", label:"Diagram 3", title:"How CRISPR-Cas9 gene editing works", nodes:[
          {t:"CRISPRs", sub:"Prokaryotes sample DNA of infecting agents and integrate portions into their genomes"},
          {t:"Guide RNA", sub:"CRISPRs are transcribed into guide RNAs; in editing, an artificial guide is complementary to the target DNA"},
          {t:"Cas9 cleaves", sub:"Cas9 nuclease, used with the CRISPRs, cleaves DNA at specific sites"},
          {t:"Repair of the break", sub:"Non-homologous end-joining or homologous DNA recombination"}
        ]},
        {t:"list", items:[
          "**CRISPRs** = Clustered Regularly Interspaced Short Palindromic Repeats.",
          "**CRISPR associated genes (Cas9 nuclease)** are used in conjunction with the CRISPRs to cleave DNA at specific sites.",
          "In **gene editing**, the double-stranded break is repaired by either **non-homologous end-joining** or **homologous DNA recombination**."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can two cells with identical DNA look and work completely differently? 2. Why does adding acetyl groups to histones increase transcription? 3. Why does DNA methylation usually silence a gene?", answer:"1. Lineage-specific gene expression: epigenetic marks decide which genes are open and read in each cell type, while the sequence stays the same. 2. Acetylation by HAT opens chromatin (euchromatin), so the transcription machinery can reach the DNA; HDAC removes the acetyl groups and condenses it again. 3. Methylation targets gene regulatory elements, so the gene's control region can no longer drive transcription, giving transcriptional silencing."},
        {t:"note", label:"Links to", text:"PHARM20 anticancer drugs: HDAC and DNA methyltransferase inhibitors act on these same epigenetic marks."}
      ]
    },
    {
      id: "m1-s3",
      title: "III. Cellular Housekeeping",
      blocks: [
        {t:"head", text:"Intracellular organelles"},
        {t:"figure", slot:"m1-f8", label:"Figure No. 8", caption:"Basic subcellular constituents of cells: relative volumes of intracellular organelles in a hepatocyte.", describes:"A small table listing each compartment of a hepatocyte with its percent of total cell volume, number per cell and role in the cell. It is typed out below."},
        {t:"table", fromFig:"Figure No. 8", title:"Relative volumes of intracellular organelles (hepatocyte)", head:["Compartment","% total volume","Number per cell","Role in the cell"], rows:[
          ["Cytosol","`54%`","`1`","Metabolism, transport, protein translation"],
          ["**Mitochondria**","`22%`","`1700`","Energy generation, apoptosis"],
          ["Rough ER","`9%`","`1`","Synthesis of membrane and export protein"],
          ["Smooth ER, Golgi","`6%`","`1`","Protein modification, sorting, catabolism"],
          ["Nucleus","`6%`","`1`","Cell regulation, proliferation, DNA transcription"],
          ["Endosomes","`1%`","`200`","Intracellular transport and export"],
          ["Lysosomes","`1%`","`300`","Cellular catabolism"],
          ["Peroxisomes","`1%`","`400`","Very-long-chain fatty acid metabolism"]
        ], caption:"Mitochondria are the most numerous organelle in the hepatocyte."},
        {t:"head", text:"Plasma membrane: protection and nutrient acquisition"},
        {t:"figure", slot:"m1-f9", label:"Figure No. 9", caption:"Plasma membrane organization and asymmetry.", describes:"A: the lipid bilayer, with phosphatidylcholine and sphingomyelin mostly in the outer leaflet, phosphatidylethanolamine and phosphatidylserine mostly in the inner leaflet, phosphatidylinositol and cholesterol in both, glycolipids facing outside, and a lipid raft. B: the proteins carried by the membrane: transmembrane proteins, a GPI-linked protein, a lipid-linked protein, an extracellular protein and a cytosolic protein."},
        {t:"list", items:[
          "Plasma membranes are fluid bilayers of **amphipathic phospholipids** forming selective barriers to large or charged molecules. {BK}",
          "Important here is the **lipid bilayer**, which also contains the different proteins needed for **signal transduction**."
        ]},
        {t:"head", text:"Membrane transport", lvl:2},
        {t:"figure", slot:"m1-f10", label:"Figure No. 10", caption:"Movement of small molecules and larger molecules across membranes.", describes:"From left to right: simple diffusion, a channel (movement along a concentration gradient), a carrier using energy (movement against a gradient), then endocytosis (caveolae-mediated and receptor-mediated through coated pits, early and late endosomes and lysosomes), exocytosis, phagocytosis (phagosome to phagolysosome) and transcytosis across the cell."},
        {t:"table", title:"Table No. 2 · Summary of Types of Membrane Transport", head:["Type","Key features"], rows:[
          ["## Small molecules"],
          ["**Passive diffusion**","Small, nonpolar molecules. Hydrophobic molecules (estradiol, Vit D). Polar molecules `<75 Da` (water, ethanol, urea)"],
          ["**Via transporters**","Low molecular weight proteins (ions and molecules `<1000 Da`). Often highly specific for a select molecule in each class (e.g., glucose but not galactose)"],
          ["Channels","Hydrophilic pores (e.g., aquaporins). Used when concentration gradients can drive solute movements. ==Rapid== movement of solutes. Restricted by size and charge"],
          ["Carriers","Bind the solute then undergo conformational changes with energy released by ATP. Required when the solute is moved ==against the concentration gradient== (e.g., ATPase pump). ==Slow== transport"],
          ["## Large molecules"],
          ["**Exocytosis**","Export of large molecules out of the cell (‘cell secretes’). Packaged within the RER and Golgi apparatus, concentrated in vesicles, fuse with the membrane, expel contents"],
          ["**Endocytosis**","‘Cell eating’: uptake of fluids or macromolecules by the cell"],
          ["Caveolae-mediated endocytosis","Referred to as **potocytosis** or cellular sipping. Certain small molecules (e.g., some vitamins) are taken up by invaginations of the membrane called **caveolae**: noncoated membrane invaginations with **caveolin** as the major structural protein. Important in internalization of receptors and integrins"],
          ["Receptor-mediated endocytosis","Bigger molecules bind to specific cell-surface receptors, then are internalized via an intracellular coat of **clathrin** proteins. Discharge contents to the early endosome"],
          ["Phagocytosis","Special type of endocytosis; engulfs microbes or other foreign substances (not part of Doc's PPT but mentioned)"],
          ["Pinocytosis","“Cellular drinking”. Fluid-phase process: the membrane invaginates and is pinched off to form a cytoplasmic vesicle. Also begins at the clathrin-coated pit; discharges contents to the early endosome"],
          ["**Transcytosis**","Movement of endocytosed vesicles between apical and basolateral compartments of cells. Transport of intact proteins across epithelial barriers, or rapid movement of large volumes of solute"]
        ], caption:"Channels are fast and follow the gradient; carriers are slow, use ATP and can go against it."},
        {t:"head", text:"Cytoskeleton"},
        {t:"prose", text:"The **cytoskeleton** gives the cell shape, maintains polarity, organizes intracellular organelles and lets the cell migrate. There are three major classes: actin microfilaments, intermediate filaments and microtubules."},
        {t:"table", title:"Table No. 3 · Major classes of cytoskeletal proteins", head:["Feature","Actin microfilaments","Intermediate filaments","Microtubules"], rows:[
          ["Diameter (key)","`5–9 nm`","`10 nm`","`25 nm`"],
          ["Structure","Globular **G-actin** noncovalently polymerizes into long **F-actin** filaments; new subunits are added or lost at the (+) end","Rope-like fibers found predominantly in polymerized form; large, heterogenous family (e.g., **lamins**, **desmins**, **neurofilaments**, **GFAP**); do not actively reorganize like actin","Noncovalently polymerized dimers of α- and β-**tubulin**"],
          ["Function","Contraction in muscle cells; control of cell shape and movement in non-muscle cells","Impart tensile strength so cells bear mechanical stress; maintain nuclear morphology; structural components of skin and hair","Connecting cables for “molecular motor” proteins that use ATP to move vesicles, organelles and other molecules; form motile cilia or flagella; transportation"]
        ], caption:"Thin, middle, thick: actin, intermediate filaments, microtubules."},
        {t:"note", label:"Doc said", text:"Intermediate filaments are pathologically useful since they identify the origin of a particular cancerous cell, especially when it is poorly differentiated."},
        {t:"columns", head:["Kinesin","Dynein"], cols:[["**Anterograde** transport along microtubules"],["**Retrograde** transport along microtubules"]]},
        {t:"head", text:"Cell-cell interactions", lvl:2},
        {t:"note", label:"Source note", text:"Table No. 4 (Different types of cell-to-cell junctions) was skipped by Doc; its content is typed out below."},
        {t:"table", title:"Table No. 4 · Different types of cell-to-cell junctions", head:["Junction","Proteins","What it does"], rows:[
          ["**Occluding junctions** (tight)","Occludin, claudin, zonulin","Create a high-resistance continuous barrier that restricts paracellular movement of ions and other molecules. Segregate the apical from the basolateral domain, maintaining cell polarity. Dynamic: can be modified to facilitate epithelial healing and inflammatory cell migration"],
          ["## Anchoring junctions: mechanically attach cells to (1) other cells and (2) ECM; the complex is made of cadherins"],
          ["Spot desmosomes (**macula adherens**)","Desmogleins and desmocollins","Adhesion between cells; small and rivet-like"],
          ["Belt desmosomes","**E-cadherins** {MK}","Adhesion between cells; occur as broad bands. E-cadherins are needed to make cells close together {OT}; ==E-cadherins are lost in invasive lobular carcinomas=="],
          ["**Hemidesmosomes**","**Integrins**","Adhesion between cells and ECM. Local adhesion complexes generate intracellular signals when cells are subjected to shear stress"],
          ["**Communicating junctions** (gap junctions)","**Connexins**","Mediate passage of chemical and electrical signals from one cell to another. Permeability is reduced by lowered intracellular pH or increased intracellular Ca2+"]
        ], caption:"Only hemidesmosomes anchor a cell to the ECM, through integrins."},
        {t:"note", label:"Links to", text:"PATHO20 Neoplasia (later module): loss of E-cadherin lets lobular carcinoma cells detach and invade singly."},
        {t:"head", text:"Rough endoplasmic reticulum"},
        {t:"list", items:[
          "Studded with **ribosomes**; translates mRNA into proteins that are either extruded into the ER lumen or integrated into the ER membrane.",
          "Site for synthesis of all **transmembrane proteins and lipids** for the plasma membrane and cellular organelles, including the ER itself.",
          "Excess accumulation of misfolded proteins leads to the **ER stress response**: an overall reduction in protein synthesis with a concurrent increase in **chaperone proteins**."
        ]},
        {t:"note", label:"Links to", text:"M2.2 Cell Injury and Cell Death: the ER stress response returns as the unfolded protein response."},
        {t:"head", text:"Smooth endoplasmic reticulum"},
        {t:"list", items:[
          "Synthesizes hormones and lipoproteins, and modifies hydrophobic compounds into water-soluble molecules.",
          "More visible in cells that synthesize **steroid hormones** or cells that catabolize lipid-soluble molecules.",
          "Acts as a ‘detoxifier’ (a function of hepatocytes in the liver).",
          "Responsible for sequestering intracellular calcium. The **sarcoplasmic reticulum** is the specialized SER of muscle cells, responsible for release or sequestration of calcium ions for muscle contraction."
        ]},
        {t:"head", text:"Golgi apparatus"},
        {t:"list", items:[
          "ER products destined for other organelles or for extracellular export are shuttled to the **Golgi apparatus**.",
          "Stacked cisternae modify proteins progressively from **cis to trans**.",
          "The Golgi is prominent in cells specialized for secretion."
        ]},
        {t:"head", text:"Waste disposal"},
        {t:"figure", slot:"m1-f11", label:"Figure No. 11", caption:"Intracellular catabolism: lysosomal degradation (A) and proteasomal degradation (B).", describes:"A: autophagy wraps senescent organelles and denatured proteins in an LC3-marked autophagosome that fuses with lysosomes; heterophagy brings outside material in by endocytosis and phagocytosis to endolysosomes and phagolysosomes. B: nascent peptides are folded by chaperones; proteins damaged by age, UV, heat or reactive oxygen species are tagged with multiple ubiquitins by E1, E2 and E3 ligases and fed into the barrel-shaped proteasome, which releases peptide fragments."},
        {t:"prose", text:"This process involves the degradation of materials the cell has to take in (Doc JTT). There are two routes."},
        {t:"table", head:["Feature","Lysosomal degradation","Proteasomal degradation"], rows:[
          ["Machinery","**Lysosomes** with digestive enzymes: proteases for proteins, lipases for lipids, etc.","The **proteasome**, a barrel-shaped structure"],
          ["What it handles","Phagocytosed foreign material (immunologic: macrophages, phagosomes) and organelles taken by **autophagy**","Large proteins and abnormal or **misfolded proteins**"],
          ["Tag (key)","**LC3** coats the autophagosome","**Ubiquitin** tags the misfolded proteins for degradation"],
          ["Result","Digestion of the contents","Senescent or denatured protein passes through the proteasome lumen and is degraded into smaller peptides, removing its deleterious effect"]
        ], caption:"LC3 marks autophagosomes; ubiquitin marks proteins for the proteasome."},
        {t:"list", items:[
          "Phagocytosis is immunologic in function: **macrophages**, uptake of foreign materials, **phagosomes**.",
          "Autophagy “holds the mitochondria”: a protein called **LC3** coats the autophagosome (as written in the trans; see the note below).",
          "Misfolded proteins occur when **molecular chaperones** fail. Examples include those in **Alzheimer's disease** and **prion diseases** (CJD, spongiform encephalopathy).",
          "Prion diseases are difficult to treat because the proteins are native to the body: due to ==immune tolerance==, our immune system cannot readily eliminate proteins that are not foreign. The body still tries to correct these misfolded proteins through proteasomal degradation."
        ]},
        {t:"note", label:"AI suggests", text:"The trans says LC3 coats the autophagosome “which protects the mitochondria”. Figure No. 11 shows the opposite direction: the LC3-coated **autophagosome** encloses senescent organelles such as mitochondria so that lysosomes can degrade them. Read LC3 as the marker of the autophagosome, not a protector of its contents."},
        {t:"head", text:"Mitochondria"},
        {t:"figure", slot:"m1-f12", label:"Figure No. 12", caption:"Roles of mitochondria: ATP generation, building blocks for synthesis, and both routes of cell death.", describes:"Metabolites (glucose, glutamine, fatty acids) feed the TCA cycle to make ATP and lipid, amino acid and nucleic acid building blocks. On the left, injury such as ischemia or toxins opens the mitochondrial permeability transition pore (MPTP), ATP falls and the cell dies by necrosis. On the right, apoptosis signals act through BAX/BAK complexes and mitochondrial outer membrane permeabilization (MOMP), releasing cytochrome c into the caspase cascade, giving cell death by apoptosis."},
        {t:"list", items:[
          "Aside from the efficient generation of **ATP**, mitochondria play an important role in intermediary metabolism as a source of substrates for the synthesis of lipids, proteins and nucleotides.",
          "Significantly, the mitochondrion is ==centrally involved in cell death==."
        ]},
        {t:"note", label:"Links to", text:"M2.2 Cell Injury and Cell Death: the MPTP route (necrosis) and cytochrome c route (apoptosis) in Figure No. 12 are developed there."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why are steroid-producing cells rich in smooth ER? 2. Why does a cell that cannot clear misfolded proteins need the proteasome rather than the immune system? 3. Why is losing E-cadherin dangerous for an epithelial cell?", answer:"1. The SER synthesizes hormones and lipoproteins and handles lipid-soluble molecules, so cells making steroid hormones expand it. 2. Misfolded native proteins are self, so immune tolerance prevents their removal; ubiquitin tags them and the proteasome breaks them into small peptides. 3. E-cadherin holds cells close together in belt desmosomes; without it cells can separate and invade, as in invasive lobular carcinoma."}
      ]
    },
    {
      id: "m1-s4",
      title: "IV. Cell Communication",
      blocks: [
        {t:"prose", text:"**Cell communication** is basically how the cell talks with another cell, or sometimes to itself. Extracellular signals determine whether a cell lives or dies, and whether it remains quiescent or is stimulated to perform its specific function."},
        {t:"list", items:[
          "Extracellular means from one cell to another cell. **Necrosis** and **apoptosis** are induced by a stimulus, which is an extracellular form of cell communication.",
          "Intercellular signaling is important in the developing embryo, in maintaining tissue organization, and in assuring tissues respond in an adaptive and effective fashion to various threats (e.g., local tissue trauma or systemic infection)."
        ]},
        {t:"head", text:"Signals cells respond to"},
        {t:"checks", label:"Diagram 4", title:"Four kinds of signal a cell responds to", tone:"accent", items:[
          {t:"Damage to neighboring cells and pathogens", sub:"Many cells have the innate capacity to sense and respond to these “danger signals”"},
          {t:"Contact with neighboring cells", sub:"Mediated through adhesion molecules and/or gap junctions"},
          {t:"Contact with extracellular matrix (ECM)", sub:"Mediated through integrins, particularly in inflammation, where inflammatory cells migrate from the circulation to the site of injury"},
          {t:"Secreted molecules", sub:"Include growth factors, cytokines and hormones"}
        ]},
        {t:"head", text:"Types of cell signaling (based on distance)"},
        {t:"table", title:"Table No. 5 · Cell Signaling according to distance traveled", head:["Type","Key features"], rows:[
          ["**Paracrine signaling**","Affects cells in the immediate vicinity or nearby cells. Occurs through minimal diffusion: the signal is rapidly degraded, taken up by cells, or trapped in the ECM"],
          ["**Autocrine signaling**","Affects the same cell that secreted the molecule. Can be a means to entrain groups of cells undergoing synchronous differentiation during development, or to amplify a response or give feedback inhibition"],
          ["**Synaptic signaling**","Activated neurons secrete neurotransmitters at synapses onto target cells: transmission of chemical signals plus electrical impulses along the axon. A specialized type of cell signaling unique to the nervous system"],
          ["**Endocrine signaling**","Mediator released into the bloodstream affects target cells at a distance. The most popular type"],
          ["**Neuroendocrine signaling**","Same as endocrine but the stimulus comes from neurons; also utilizes hormones. Example: **norepinephrine** and **epinephrine** are catecholamines secreted by the adrenal glands; embryologically, the adrenal glands are related to the nervous system"],
          ["**Juxtacrine signaling**","Instead of chemical signals, communication occurs through direct physical contact (e.g., infection; inflammatory cell and antigen contact)"]
        ], caption:"Autocrine acts on itself, paracrine on neighbours, endocrine at a distance, juxtacrine by touch."},
        {t:"head", text:"Signal transduction pathways"},
        {t:"figure", slot:"m1-f13", label:"Figure No. 13", caption:"Modular signaling from a receptor at the plasma membrane.", describes:"A ligand binds the ligand-binding domain of a receptor protein; its intracellular domain with enzymatic activity passes the signal to intracellular signaling proteins and second messengers, then to effector proteins: cytoskeletal proteins (cell shape change, cell movement), gene regulatory proteins (gene transcription in the nucleus) and small molecules (altered metabolism)."},
        {t:"list", items:[
          "The signal reaches the target cell and triggers the **signal transduction pathways**. {OT}",
          "**Ligands** bind to receptors. {OT}",
          "The receptors can be located at the cell surface (or within the cell, below).",
          "One of the functions of the plasma membrane is to hold those different receptors. {OT}"
        ]},
        {t:"table", head:["Feature","Intracellular receptors","Cell surface receptors"], rows:[
          ["Location","Within the cell: cytosolic or nuclear","Transmembrane proteins with extracellular domains that bind soluble secreted ligands"],
          ["Ligands","**Lipid-soluble** ligands, e.g., vitamin D and steroid hormones","Soluble secreted ligands"],
          ["How they act","They are **transcription factors**: after binding they move to the nucleus and change gene transcription","Ligand binding can open ion channels, activate a G protein, activate an endogenous enzyme such as tyrosine kinase, or trigger a proteolytic event or a change in protein binding that activates a transcription factor"],
          ["Onset (key)","**Slower** onset, but effects are more sustained and longer-lasting","**Rapid** response: binding immediately triggers an intracellular signaling cascade"],
          ["Example","Steroids","G protein-coupled receptors (GPCRs)"]
        ]},
        {t:"prose", text:"**Steroids** act through intracellular receptors, so they have a slower onset of action. Because transcription and protein synthesis take time, the effects are delayed but more sustained. ==This is why steroids are used as maintenance therapy in asthma rather than for immediate relief during an acute attack==. For cell surface receptors, the specific cellular response depends on the signal transduction pathway activated."},
        {t:"note", label:"Links to", text:"PHARM20 drugs for asthma: inhaled corticosteroids are controllers (maintenance), while relievers act on surface receptors for fast effect."},
        {t:"figure", slot:"m1-f14", label:"Figure No. 14", caption:"Different types of cell surface receptors.", describes:"From left: a nonreceptor tyrosine kinase-based receptor, a receptor tyrosine kinase with a kinase domain, a GPCR making cAMP from ATP, a nuclear hormone receptor (shown for contrast), the Notch receptor cleaved to release its intracellular domain, and the Frizzled/Lrp5/Lrp6 complex that binds Wnt and releases β-catenin; each ends in transcription of target genes in the nucleus."},
        {t:"list", items:[
          "Examples: G protein-coupled receptors, tyrosine kinase receptors, and so on. {OT}",
          "Receptors like the **tyrosine kinase** receptor signal the cell to proliferate. That is why in cancer treatment there are drugs called **tyrosine kinase inhibitors**. {OT}",
          "These treatments stop the signaling pathway, particularly in cells that exploit this medium of communication to send the message down to the nucleus to divide uncontrollably, aside from DNA damage. {OT}"
        ]},
        {t:"figure", slot:"m1-t6", label:"Table No. 6", caption:"Growth factors involved in regeneration and repair {MK}", describes:"A Robbins table of eight growth factors with their sources and functions. It is typed out below."},
        {t:"table", fromFig:"Table No. 6", title:"Table No. 6 · Growth factors involved in regeneration and repair {MK}", head:["Growth factor","Sources","Functions"], rows:[
          ["**Epidermal growth factor (EGF)**","Activated macrophages, salivary glands, keratinocytes, many other cells","Mitogenic for many cell types; stimulates epithelial cell migration; stimulates formation of granulation tissue"],
          ["**Transforming growth factor-α (TGF-α)**","Activated macrophages, keratinocytes, many other cells","Stimulates proliferation of hepatocytes and many other epithelial cells"],
          ["**Hepatocyte growth factor (HGF)** (scatter factor)","Fibroblasts, stromal cells in the liver, endothelial cells","Enhances proliferation of hepatocytes and other epithelial cells; increases cell motility"],
          ["**Vascular endothelial growth factor (VEGF)**","Mesenchymal cells","Stimulates proliferation of endothelial cells; increases vascular permeability"],
          ["**Platelet-derived growth factor (PDGF)**","Platelets, macrophages, endothelial cells, smooth muscle cells, keratinocytes","Chemotactic for neutrophils, macrophages, fibroblasts and smooth muscle cells; activates and stimulates proliferation of fibroblasts, endothelial cells and other cells; stimulates ECM protein synthesis"],
          ["**Fibroblast growth factors (FGFs)**, including acidic (FGF-1) and basic (FGF-2)","Macrophages, mast cells, endothelial cells, many other cell types","Chemotactic and mitogenic for fibroblasts; stimulates angiogenesis and ECM protein synthesis"],
          ["**Transforming growth factor-β (TGF-β)**","Platelets, T lymphocytes, macrophages, endothelial cells, epithelial cells, smooth muscle cells, fibroblasts","Chemotactic for leukocytes and fibroblasts; stimulates ECM protein synthesis; ==suppresses acute inflammation=="],
          ["**Keratinocyte growth factor (KGF)** (i.e., FGF-7)","Fibroblasts","Stimulates keratinocyte migration, proliferation and differentiation"]
        ], caption:"VEGF is the endothelial and permeability factor; TGF-β is the fibrosis factor that also damps acute inflammation."},
        {t:"note", label:"Links to", text:"M3.2 Repair: these growth factors drive regeneration, angiogenesis and scar formation."},
        {t:"head", text:"G protein-coupled receptors (GPCR)", lvl:2},
        {t:"figure", slot:"m1-f15", label:"Figure No. 15", caption:"G protein-coupled receptor mechanism.", describes:"A ligand (hormone or growth factor) binds the receptor (1). The receptor activates the G protein, whose α subunit swaps GDP for GTP (2, 3) and moves off as the activated G protein toward its target effector in the membrane."},
        {t:"flow", label:"Diagram 5", title:"GPCR signaling, step by step", nodes:[
          {t:"Ligand binds", sub:"To the extracellular portion of a receptor that traverses the plasma membrane seven times (7-transmembrane receptor)"},
          {t:"G protein activated", sub:"The receptor interacts with an intracellular G protein; GDP is exchanged for GTP on the α-subunit"},
          {t:"Effector enzyme stimulated", sub:"The activated G protein dissociates and stimulates effector enzymes (e.g., adenylyl cyclase or phospholipase C)"},
          {t:"Second messengers", sub:"cAMP or IP₃/DAG trigger downstream signaling pathways and a rapid cellular response"}
        ]},
        {t:"note", label:"Doc said", text:"Doc JTT's analogy: think of a GPCR as a hotel receptionist. The ligand (guest) binds the receptor (receptionist), which relays the message to the G protein (porter). The G protein carries the signal to the appropriate effector inside the cell, triggering a signaling cascade that produces a rapid cellular response."},
        {t:"head", text:"Tyrosine kinase receptors", lvl:2},
        {t:"figure", slot:"m1-f16", label:"Figure No. 16", caption:"Tyrosine kinase receptor mechanism.", describes:"(1) A ligand binds the extracellular ligand-binding domain. (2) Two receptor chains dimerize. (3) Their catalytic kinase domains autophosphorylate. (4) A downstream signaling molecule binds the phosphotyrosine peptides through its SH2 domain. Imatinib mesylate is shown binding the ATP-binding domain."},
        {t:"list", items:[
          "**Tyrosine kinase receptors** are dimers composed of `2` different molecules but considered as one entity: there are two receptors and a ligand.",
          "Compared to a GPCR, the trans says this does not use energy; the two receptors need each other to act, and cause **autophosphorylation** once the ligand binds, since they are considered as one.",
          "They are involved in the development of **cancer**, since they are important in the regulation of the cell cycle."
        ]},
        {t:"note", label:"AI suggests", text:"The trans says the tyrosine kinase receptor “does not use energy” compared to a GPCR. Figure No. 16 labels an **ATP-binding domain** on the receptor and shows imatinib blocking it, because the kinase transfers phosphate from ATP during **autophosphorylation**. Read the point as: the receptor itself is the enzyme, rather than relaying through a G protein."},
        {t:"table", title:"Receptors associated with tyrosine kinase activity {BK}", head:["Item","Detail"], rows:[
          ["Overall principle","Alterations in receptor geometry elicit intrinsic protein kinase activity or recruit intracellular kinases {BK}"],
          ["~~Tyrosine kinases~~","Phosphorylate specific tyrosine residues {BK}"],
          ["~~Serine/threonine kinases~~","Phosphorylate serine and threonine {BK}"],
          ["~~Lipid kinases~~","Phosphorylate lipid substrates {BK}"],
          ["~~Phosphatases~~","Remove the phosphate residue, ending immediate signaling (inhibitory role) {BK}"],
          ["**Receptor tyrosine kinases (RTKs)**","Intrinsic tyrosine kinase domains in their cytoplasmic tails. Examples: receptors for **insulin** and **PDGF** {BK}"],
          ["**Nonreceptor tyrosine kinase**","Intracellular protein activated by a receptor with no intrinsic catalytic activity. Example: **Src-family kinases** {BK}"]
        ]},
        {t:"note", label:"Links to", text:"PHARM20 anticancer drugs: imatinib (Figure No. 16) is a tyrosine kinase inhibitor that occupies the ATP-binding domain."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do steroids take hours to work while a GPCR agonist acts in seconds? 2. Why would blocking a tyrosine kinase slow a tumor? 3. Why is paracrine signaling limited to nearby cells?", answer:"1. Steroids are lipid-soluble, enter the cell, bind intracellular receptors that act as transcription factors, and change gene transcription and protein synthesis, which take time; a GPCR relays through a G protein to second messengers immediately. 2. Tyrosine kinase receptors signal the cell to proliferate and regulate the cell cycle; a tyrosine kinase inhibitor stops that signal reaching the nucleus. 3. The mediator diffuses minimally and is rapidly degraded, taken up by cells, or trapped in the ECM."}
      ]
    },
    {
      id: "m1-s5",
      title: "V. Extracellular Matrix",
      blocks: [
        {t:"figtext", fig:{slot:"m1-f17", label:"Figure No. 17", caption:"Interactions of the extracellular matrix (ECM) and growth factors to mediate cell signaling.", describes:"Collagen, laminin fibers and fibronectin outside the cell bind integrins (α and β chains) that connect through focal adhesion complexes to the actin cytoskeleton. Growth factors bind their own receptor nearby. Both send signals, through cytoplasmic signal transduction pathways and cytoskeleton-mediated signals, to the nucleus to direct proliferation, differentiation, protein synthesis, attachment, migration and shape change."},
          head:"Functions of the ECM",
          paras:[
            "Mechanical support.",
            "Regulator of cell proliferation.",
            "Scaffold for tissue removal (as written; see the note below).",
            "Foundation for establishment of the tissue microenvironment."
          ]},
        {t:"note", label:"AI suggests", text:"The trans lists “Scaffold for tissue removal”. In Robbins this ECM function is a **scaffold for tissue renewal**: an intact matrix lets cells regenerate in their original pattern, which is why ECM damage leads to scarring (M3.2 Repair)."},
        {t:"table", head:["Feature","Interstitial matrix","Basement membrane"], rows:[
          ["Location","Between stromal cells within connective tissue and parenchymal epithelium","A flat lamellar mesh, a specialized surface for cell growth"],
          ["Made by","Mesenchymal cells","The epithelium and mesenchymal cells"],
          ["Major constituents (key)","Fibrillar collagens and the other components below","**Type IV collagen** and **laminin**"]
        ], caption:"Two basic forms of ECM."},
        {t:"head", text:"Components"},
        {t:"table", head:["Component","Structure","Role"], rows:[
          ["**Collagen**","`3` separate polypeptide chains configured into a triple helix","See fibrillar versus non-fibrillar below"],
          ["Fibrillar collagen","Type I, II, III and V","Comprises a major proportion of connective tissue, and of healing wounds and scars"],
          ["Non-fibrillar collagen","Type IV","Basement membranes; regulates collagen fibril diameters and collagen-collagen interactions; provides anchoring fibrils that maintain structures of stratified squamous epithelium"],
          ["**Elastin**","Central core of elastin with an associated mesh-like network of ~~fibrillin~~ glycoproteins","Ability to elastically recoil and return to baseline structure after physical stress"],
          ["**Proteoglycan**","Long polysaccharide attached to a core protein, linked to a long hyaluronic acid polymer; negatively charged, it attracts cations (sodium), which osmotically attract water, forming a gel-like matrix","Confers resistance to compressive forces; provides lubrication between adjacent bony surfaces"]
        ], caption:"Collagen resists tension, elastin recoils, proteoglycans resist compression."},
        {t:"head", text:"Adhesive glycoproteins", lvl:2},
        {t:"prose", text:"**Adhesive glycoproteins** are involved in cell-cell, cell-ECM and ECM-ECM interactions."},
        {t:"table", head:["Glycoprotein","Roles"], rows:[
          ["**Integrins**","Attach the cell to laminin and fibronectin; cell-cell adhesive interactions (leukocyte adhesion and migration); platelet aggregation"],
          ["**Fibronectin**","Scaffolding for wound healing"],
          ["**Laminin**","Most abundant in basement membranes; connects cells to ECM components"]
        ]},
        {t:"note", label:"Links to", text:"M3.1 Inflammation and M4.1 Hemodynamics: integrins return in leukocyte adhesion and in platelet aggregation."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do proteoglycans make cartilage resist compression? 2. Why does a basement membrane need type IV collagen rather than type I?", answer:"1. They are negatively charged, attract sodium, which osmotically pulls in water, so the matrix becomes a gel that pushes back against compression. 2. Type IV is non-fibrillar: it forms the flat lamellar mesh of basement membranes, while fibrillar types I, II, III and V build bulk connective tissue and scars."}
      ]
    },
    {
      id: "m1-s6",
      title: "VI. Cell Cycle and Stem Cells",
      blocks: [
        {t:"figure", slot:"m1-f18", label:"Figure No. 18", caption:"Cell cycle markers.", describes:"A ring of the phases G1, S, G2 and M, with G0 branching off G1. Each box lists the proteins expressed in that phase: for example G1 has APC/C, CDH1, cyclin D/E and CDK2/4/6, S has the DNA replication proteins CDC45, MCMs and PCNA, G2 has CDK1 and cyclins A and B, and G0 has lower levels of Ki-67 and FOXM1. The DNA content box notes DNA is doubled in G2/M relative to G1/G0."},
        {t:"list", items:[
          "Cell division is **mitosis** and is not equal to the cell cycle (Doc).",
          "Cells with a **G0 phase**: nerve cells and liver cells. That is why the liver can regenerate.",
          "The cell cycle has **checkpoints** that ensure the process is correct and check for damage. Two checkpoints: **G1 to S** and **G2 to M**."
        ]},
        {t:"note", label:"AI explains", text:"Not from the trans: G0 is a resting state outside the cycle. Hepatocytes are quiescent in G0 but can re-enter G1 when stimulated, which is why the liver regenerates; neurons stay out of the cycle, which is why they do not."},
        {t:"head", text:"Cyclins and cyclin-dependent kinases"},
        {t:"figure", slot:"m1-f19", label:"Figure No. 19", caption:"Role of cyclins, cyclin-dependent kinases (CDKs) and CDK inhibitors (CDKIs) in regulating the cell cycle.", describes:"Arrows around the G1, S, G2 and M ring carry the cyclin-CDK pairs: cyclin D with CDK4 and CDK6 in G1 (phosphorylating RB), cyclin E with CDK2 at G1/S, cyclin A with CDK2 and CDK1 in S, and cyclin B with CDK1 at G2/M. Red bars mark CDK inhibitors: p15, p16, p18 and p19 on the cyclin D complexes, and p21, p27 and p57 on all of them."},
        {t:"list", items:[
          "The cell cycle is controlled by **activators** (cyclins and CDKs) and **inhibitors** (CDKIs).",
          "**Cyclins** are proteins whose levels rise and fall in a cyclical manner.",
          "**CDKs** (cyclin-dependent kinases) are always present but only become active when bound to specific cyclins. A cyclin combination allows passage from one stage to the next if there are no problems; if there are problems, a CDKI arrests that specific stage.",
          "Active cyclin-CDK complexes phosphorylate target proteins to drive the cell through the different phases.",
          "Once their job is done, cyclins are degraded and CDK activity decreases."
        ]},
        {t:"table", title:"Cyclin-CDK pairs by phase", head:["Transition or phase","Cyclin-CDK complexes","What happens"], rows:[
          ["**G1 to S**","Cyclin D-CDK4, cyclin D-CDK6, cyclin E-CDK2","Phosphorylate the ~~Rb (pRb)~~ protein to push the cell into S phase; DNA is checked for damage before replication"],
          ["**S phase**","Cyclin A-CDK2, cyclin A-CDK1","DNA replication"],
          ["**G2 to M**","Cyclin B-CDK1 (aka **MPF**, Maturation Promoting Factor)","Ensures DNA replication was accurate before mitosis"]
        ], caption:"Cyclin D pairs with CDK4/6 early; cyclin B-CDK1 (MPF) is the gate into mitosis."},
        {t:"prose", text:"If DNA damage is found, the cycle pauses for repair. If the damage is too severe, the cell undergoes **apoptosis** or enters **senescence**, often via ~~p53~~. Enforcing the checkpoints is the job of the **CDK inhibitors (CDKIs)**, which modulate CDK-cyclin complex activity. There are several different CDKIs."},
        {t:"table", head:["Feature","INK4 family","CIP/KIP family"], rows:[
          ["Members","p15 (~~CDKN2B~~), p16 (~~CDKN2A~~), p18 (~~CDKN2C~~), p19 (~~CDKN2D~~)","p21 (~~CDKN1A~~), p27 (~~CDKN1B~~), p57 (~~CDKN1C~~)"],
          ["Targets (key)","Inhibit **cyclin D-CDK4 and cyclin D-CDK6** only","Inhibit **all CDKs**"]
        ], caption:"INK4 is narrow (CDK4/6); CIP/KIP is broad."},
        {t:"prose", text:"**Defective CDKI** checkpoint proteins allow cells with damaged DNA to divide, resulting in mutated daughter cells at risk for malignant transformation."},
        {t:"table", head:["Feature","p53","RB (retinoblastoma protein)"], rows:[
          ["Nickname","“The Guardian of the Genome”","Gatekeeper of S phase entry"],
          ["Gene type","Tumor suppressor gene","Tumor suppressor gene"],
          ["How it stops the cycle (key)","Induces **p21**, a CDK inhibitor present in almost every stage, which arrests the cell cycle; a problem with p53 means p21 no longer checks and stops the cycle","**Active (hypophosphorylated)** RB binds ~~E2F~~ transcription factors and blocks S phase entry; p16 inhibits CDK4/6, so RB remains active"],
          ["Where it acts","`3` checkpoints: G1/S, intra-S phase, G2/M","G1 to S: **inactive (phosphorylated)** RB releases E2F and promotes transcription of S-phase genes; RB is phosphorylated by cyclin D-CDK4/6"]
        ], caption:"p53 works through p21; RB works by holding E2F until cyclin D-CDK4/6 phosphorylates it."},
        {t:"flow", label:"Diagram 6", title:"How RB gates the G1 to S transition", nodes:[
          {t:"Active RB", sub:"Hypophosphorylated RB binds E2F; S phase entry blocked"},
          {t:"Cyclin D-CDK4/6", sub:"Phosphorylates RB (p16 would block this step)"},
          {t:"Inactive RB", sub:"Phosphorylated RB releases E2F"},
          {t:"S phase", sub:"E2F promotes transcription of S-phase genes"}
        ]},
        {t:"note", label:"Doc said", text:"Familiarize yourself with the cyclins and their inhibitors."},
        {t:"note", label:"Links to", text:"PATHO20 Neoplasia (later module): p53, RB and the CDKIs are the classic tumor suppressors."},
        {t:"head", text:"Stem cells"},
        {t:"prose", text:"**Stem cells** have the dual property of being able to ==self-renew and give rise to differentiated cells and tissues==. Totipotent stem cells can give rise to various tissues; **adult stem cells** have limited lineage potential and maintain tissue populations of a certain lineage."},
        {t:"figure", slot:"m1-f19-2", label:"Figure No. 19 (second)", caption:"Mechanisms regulating cell populations.", describes:"A baseline cell population is increased by proliferation and by stem cells, and decreased by differentiation and by cell death (apoptosis). The size of a tissue is the balance of these arrows."},
        {t:"note", label:"Source note", text:"The trans numbers two figures as Figure No. 19 (the cyclin-CDK cycle and “Mechanisms regulating cell populations”). Both are kept; the second is labelled (second)."},
        {t:"table", head:["Feature","Asymmetric division","Symmetric division"], rows:[
          ["Daughter cells (key)","One daughter enters a differentiation pathway and gives rise to mature cells; the other remains undifferentiated and retains self-renewal capacity {BK}","**Both** daughter cells retain self-renewal capacity {BK}"],
          ["When it occurs","Ordinary maintenance of a tissue","Early in embryogenesis, when stem cell populations are expanding, and under stress, as in bone marrow repopulation after ablative therapy {BK}"]
        ], caption:"Two types of cell division."},
        {t:"head", text:"Two types of stem cells", lvl:2},
        {t:"table", head:["Feature","Embryonic stem cells","Tissue stem cells"], rows:[
          ["Potency","**Pluripotent**: can differentiate into different types of cells","Limited (adult stem cells)"],
          ["Where found","The embryo","Adult tissues: they reside in the **bone marrow**; also in the liver and skin, which can regenerate"],
          ["Clinical use","Regenerative medicine","**Bone marrow transplant** is often used in leukemias to harvest hematopoietic stem cells and replace the faulty, cancerous cells"]
        ]},
        {t:"note", label:"Source note", text:"Under Embryonic stem cells and Tissue stem cells the trans repeats, word for word, the {BK} bullets of asymmetric division and symmetric division. Those lines describe division types, not the stem cell types, so they are kept only in the division table above."},
        {t:"figure", slot:"m1-f20", label:"Figure No. 20", caption:"Types of stem cells, in vivo and in vitro.", describes:"In vivo: the zygote (totipotent stem cell) gives the blastocyst, whose inner cell mass holds pluripotent stem cells, which give multipotent then lineage-committed stem cells, then differentiated endoderm, mesoderm and ectoderm derivatives. In vitro: embryonic stem (ES) cells in culture can be directed to pancreatic islet cells, hematopoietic cells, cardiomyocytes, neurons and hepatocytes."},
        {t:"table", title:"Potency ladder", head:["Type","What the trans says"], rows:[
          ["**Totipotent** {MK}","The most undifferentiated, most powerful. Comes from the **zygote**. Used seldom for ethical reasons: with one zygote there is the dilemma of whether to destroy it or use it experimentally; used experimentally, different signals are added to direct its growth. ==Only totipotent cells form the extraembryonic cells of the placenta=="],
          ["**Pluripotent**","Able to self-renew; the most used but less potent than totipotent. Can differentiate into other types of cells and give rise to other tissues, so they are used in regenerative medicine. Lineages: pancreatic islet cells, hematopoietic cells, embryonic stem cells, cardiomyocytes, neurons, hepatocytes. ==Cannot form the extraembryonic cells of the placenta=="],
          ["**Multipotent**","Limited differentiation compared to pluripotent stem cells. Can also be used as hematopoietic or tissue stem cells. The trans says they can differentiate into derivatives of the three germ layers (endoderm, mesoderm and ectoderm); see the note below"]
        ], caption:"Totipotent > pluripotent > multipotent; the placenta is the discriminator between the first two."},
        {t:"note", label:"AI suggests", text:"The trans says **multipotent** stem cells “can differentiate into the derivatives of the three germ layers”. Forming all three germ layers is the property of **pluripotent** cells (Figure No. 20 places germ-layer derivatives downstream of pluripotent cells); multipotent cells give rise to a limited set of lineages, as the next line of the trans says."},
        {t:"head", text:"Regenerative medicine"},
        {t:"list", items:[
          "Stem cells can be used to repopulate damaged tissue or even to construct entire replacements. Using biomedical and tissue engineering, stem cells may be given different signals to control the direction of differentiation of the tissue.",
          "Regenerative medicine is limited by difficulties in introducing and integrating replacement cells at sites of damage, and by the **immunologic reactivity** of most stem cells.",
          "**Induced pluripotent stem cells**: genes that confer stem cell properties are introduced into a patient's differentiated cells, which can then be induced to differentiate."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does losing p53 let a damaged cell keep dividing? 2. Why does p16 keep RB active? 3. Why can pluripotent cells not build a whole embryo with its placenta?", answer:"1. p53 normally induces p21, which inhibits CDKs and arrests the cycle for repair or sends the cell to apoptosis or senescence; without p53, p21 is not induced and the checkpoints fail. 2. p16 inhibits cyclin D-CDK4/6, the kinase that phosphorylates RB; RB stays hypophosphorylated and keeps holding E2F. 3. Only totipotent cells (the zygote) form the extraembryonic cells of the placenta."}
      ]
    },
    {
      id: "m1-s7",
      title: "VII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Human genome: `3.2 billion` base pairs, `~20,000` protein-coding genes, `99.9%` identical between people.",
          "Epigenetics = heritable change in gene expression **without** a change in DNA sequence: acetylation opens chromatin, DNA methylation silences.",
          "SNP = one base, biallelic; CNV = copies of a large segment (`100 bp` to millions), e.g., more ~~AMY1~~ copies in high-starch diets.",
          "Channels are rapid and follow the gradient; carriers use ATP, go against the gradient and are slow.",
          "Intermediate filaments identify the origin of poorly differentiated tumors; **E-cadherin** is lost in invasive lobular carcinoma. {MK}",
          "Intracellular (steroid) receptors are slow but sustained; surface receptors (GPCR, tyrosine kinase) are rapid.",
          "p53 induces p21 and acts at `3` checkpoints; active (hypophosphorylated) RB holds E2F until cyclin D-CDK4/6 phosphorylates it.",
          "Totipotent (zygote) is the only stem cell that forms the placenta. {MK}"
        ]}
      ]
    }
  ],
  summary: [
    "## I. Human Genome",
    "**Genome** → complete set of DNA in an organism, its full instruction manual",
    "HGP → draft `2001`, completion `2003`",
    "- `3.2 billion` base pairs, `~20,000` protein-coding genes",
    "- About 20 anonymous volunteers, mostly one individual of mixed, mainly European ancestry",
    "- Reference genome lacked diversity (African, Asian, Indigenous under-represented)",
    "People share `99.9%` of DNA → the `0.1%` variation explains differences",
    "Non-coding DNA → `5` classes",
    "- Promoters and enhancers, chromatin factor binding sites, regulatory RNAs, mobile elements (transposons), structural regions (telomeres)",
    "**Mutation** → variant in less than `1%` of the population, pathological only with a structural or functional defect",
    "**SNP** → single nucleotide, biallelic, non-coding SNPs affect disease susceptibility",
    "- Some SNPs raise Type 2 Diabetes risk → personalized medicine and targeted screening",
    "**CNV** → copies of a large segment, `100 bp` to millions, duplication or deletion, `50%` in coding sequences",
    "- More ~~AMY1~~ copies → more amylase, seen in high-starch diets",
    "## II. Epigenetics",
    "**Epigenetics** → heritable gene expression change without altering the DNA sequence",
    "- Turns genes on and off, changes with age and environment",
    "- Telomere length falls with age as telomerase activity decreases",
    "Exons → coding, introns → noncoding and spliced out",
    "Euchromatin → dispersed, active, acetylated",
    "Heterochromatin → dense, inactive, methylated",
    "Nucleosome → `147 bp` of DNA around a histone octamer",
    "- DNA `~1.8 meters` per cell packed into a nucleus `~7–8 µm`",
    "Enhancers act up to `~100 kb` away and loop back to promoters",
    "Histone acetylation (HAT) → opens chromatin, more transcription, reversed by HDAC",
    "Histone methylation → lysine and arginine, activation or repression",
    "Histone phosphorylation → serine",
    "DNA methylation → regulatory elements, transcriptional silencing",
    "miRNA → `22` nucleotides, posttranscriptional silencing, `1000` genes",
    "siRNA → synthetic, knockdown studies",
    "lncRNA → `>200` nucleotides",
    "CRISPR-Cas9 → guide RNA plus Cas9 cleavage, repaired by non-homologous end-joining or homologous recombination",
    "## III. Cellular Housekeeping",
    "Mitochondria → `22%` of hepatocyte volume, `1700` per cell",
    "Passive diffusion → nonpolar, hydrophobic (estradiol, Vit D), polar `<75 Da`",
    "Transporters → ions and molecules `<1000 Da`, highly specific",
    "- Channels → rapid, with the gradient, aquaporins",
    "- Carriers → ATP, against the gradient, slow",
    "Caveolae → potocytosis, caveolin, internalize receptors and integrins",
    "Receptor-mediated endocytosis → clathrin-coated, to the early endosome",
    "Transcytosis → apical to basolateral movement across epithelium",
    "Actin → `5–9 nm`, G-actin to F-actin, contraction and shape",
    "Intermediate filaments → `10 nm`, tensile strength, tumor origin",
    "Microtubules → `25 nm`, tubulin, kinesin anterograde, dynein retrograde",
    "Tight junctions → occludin, claudin, zonulin, polarity",
    "Belt desmosomes → E-cadherin, lost in invasive lobular carcinoma",
    "Hemidesmosomes → integrins, cell to ECM",
    "Gap junctions → connexins, closed by low pH or high Ca2+",
    "RER → transmembrane proteins and lipids, ER stress response",
    "SER → steroids, detoxification, calcium storage (sarcoplasmic reticulum)",
    "Golgi → cis to trans modification, prominent in secretory cells",
    "Lysosomal route → LC3-marked autophagosomes and phagocytosis",
    "Proteasomal route → ubiquitin-tagged misfolded proteins",
    "- Prion diseases resist clearance because of immune tolerance",
    "## IV. Cell Communication",
    "Signals → danger signals, cell contact, ECM contact via integrins, secreted molecules",
    "Paracrine → nearby cells, minimal diffusion",
    "Autocrine → the secreting cell itself",
    "Endocrine → bloodstream, at a distance",
    "Neuroendocrine → neuronal stimulus, e.g., adrenal catecholamines",
    "Juxtacrine → direct physical contact",
    "Intracellular receptors → lipid-soluble ligands, transcription factors, slow but sustained",
    "- Steroids are asthma maintenance, not acute relief",
    "GPCR → 7-transmembrane, GDP to GTP on α, adenylyl cyclase or phospholipase C, cAMP or IP₃/DAG",
    "Tyrosine kinase receptor → dimerizes, autophosphorylates, drives proliferation",
    "- RTK examples → insulin and PDGF receptors",
    "- Nonreceptor tyrosine kinase → Src-family kinases",
    "Growth factors {MK}",
    "- VEGF → endothelial proliferation, vascular permeability",
    "- TGF-β → ECM synthesis, suppresses acute inflammation",
    "- KGF → FGF-7, keratinocytes",
    "## V. Extracellular Matrix",
    "Basement membrane → type IV collagen and laminin",
    "Fibrillar collagen → types I, II, III and V, connective tissue and scars",
    "Elastin → recoil, fibrillin mesh",
    "Proteoglycan → compression resistance, attracts sodium and water",
    "Integrins → attach to laminin and fibronectin, leukocyte adhesion, platelet aggregation",
    "Fibronectin → wound healing scaffold",
    "## VI. Cell Cycle and Stem Cells",
    "Checkpoints → G1 to S and G2 to M",
    "G1/S → cyclin D-CDK4, cyclin D-CDK6, cyclin E-CDK2",
    "S → cyclin A-CDK2, cyclin A-CDK1",
    "G2/M → cyclin B-CDK1 (MPF)",
    "INK4 (p15, p16, p18, p19) → inhibit CDK4 and CDK6",
    "CIP/KIP (p21, p27, p57) → inhibit all CDKs",
    "p53 → induces p21, `3` checkpoints, Guardian of the Genome",
    "RB → hypophosphorylated binds E2F, phosphorylated releases it",
    "Asymmetric division → one daughter differentiates, one self-renews",
    "Symmetric division → both self-renew, embryogenesis and marrow repopulation",
    "Pluripotent → used in regenerative medicine, cannot form placenta",
    "Induced pluripotent stem cells → stem cell genes introduced into differentiated cells",
    "## Commonly confused",
    "Promoter vs enhancer → near the gene and initiates vs distant and boosts",
    "SNP vs CNV → one base vs copies of a large segment",
    "Euchromatin vs heterochromatin → acetylated and active vs methylated and inactive",
    "Channel vs carrier → rapid with the gradient vs slow, ATP, against the gradient",
    "Kinesin vs dynein → anterograde vs retrograde",
    "Desmosome vs hemidesmosome → cell to cell vs cell to ECM",
    "INK4 vs CIP/KIP → CDK4/6 only vs all CDKs",
    "Totipotent vs pluripotent → forms placenta vs cannot"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"In what year was the entire human genome sequence published, marking completion of the HGP?", lvl:1, opts:["1990","2001","2003","2010"], a:2,
       r:"The draft came out in `2001` and the complete sequence in `2003`. `1990` is the start of the timeline in Figure No. 1. (Sec. I)"},
      {q:"About how many protein-coding genes does the human genome contain?", lvl:1, opts:["`~20,000`","`~3,200`","`~200,000`","`~1,000`"], a:0,
       r:"`3.2 billion` base pairs hold only `~20,000` protein-coding genes; `1000` is the number of miRNA genes. (Sec. I)"},
      {q:"Which class of non-coding sequence is also called “jumping genes”?", lvl:1, opts:["Distant enhancer elements","Telomeric repeat regions","Non-coding regulatory RNAs","Mobile genetic elements"], a:3,
       r:"**Mobile genetic elements** (transposons) can move around the genome. Telomeres are structural chromosome ends. (Sec. I)"},
      {q:"What separates a mutation from a polymorphism in the trans?", lvl:1, opts:["Mutations always cause disease","Mutations are seen in less than `1%`","Mutations involve whole chromosomes","Mutations occur only in introns"], a:1,
       r:"A **mutation** is a variation seen in less than `1%` of the population and is not necessarily disease-causing. (Sec. I)"},
      {q:"A CNV differs from an SNP because a CNV involves:", lvl:2, opts:["One base change at a biallelic site","Histone marks without sequence change","Copies of large contiguous DNA stretches","Spliced-out intronic sequences only"], a:2,
       r:"A **CNV** is a different number of large contiguous stretches of DNA (`100 bp` to millions); an SNP is a single nucleotide variant. (Sec. I)"},
      {q:"Why do populations with high-starch diets tend to carry more AMY1 copies?", lvl:2, opts:["Starch damages DNA and duplicates genes","More copies give more amylase for digestion","AMY1 copies silence other digestive genes","Starch induces epigenetic methylation"], a:1,
       r:"More ~~AMY1~~ copies give more amylase protein, an adaptation to digest starch efficiently (Doc JTT). (Sec. I)"},
      {q:"Epigenetic changes are best defined as heritable changes that:", lvl:1, opts:["Change gene expression, not DNA sequence","Alter the base sequence of the affected gene","Occur only in germ cells","Add or delete large chromosome segments"], a:0,
       r:"**Epigenetics** changes gene expression while the DNA sequence stays the same. Segment gain or loss is a CNV. (Sec. II)"},
      {q:"Which histone change opens chromatin and increases transcription?", lvl:2, opts:["Deacetylation by HDAC","DNA methylation of promoters","Acetylation by HAT","Lysine methylation alone"], a:2,
       r:"**HAT** acetylates lysines and opens chromatin; HDAC reverses it, DNA methylation silences, and lysine methylation can go either way. (Sec. II)"},
      {q:"How many base pairs of DNA wrap around the histone core of one nucleosome?", lvl:1, opts:["`22 bp`","`200 bp`","`75 bp`","`147 bp`"], a:3,
       r:"A nucleosome is `147 bp` of DNA around histone core proteins. `22` nucleotides is the miRNA length. (Sec. II) {BK}"},
      {q:"DNA methylation typically targets gene regulatory elements and results in:", lvl:1, opts:["Chromatin opening","Transcriptional silencing","Increased translation","Exon skipping during mRNA splicing"], a:1,
       r:"**DNA methylation** typically gives transcriptional silencing. (Sec. II)"},
      {q:"Which RNA is longer than `200` nucleotides and can restrict RNA polymerase access to genes?", lvl:1, opts:["Micro-RNA","Small interfering RNA","Long noncoding RNA","Transfer RNA"], a:2,
       r:"**Long noncoding RNA** is `>200` nucleotides and can bind chromatin to block RNA polymerase. miRNA is `22` nucleotides. (Sec. II)"},
      {q:"In CRISPR gene editing, which enzyme cuts the DNA at the targeted site?", lvl:1, opts:["Cas9 nuclease","Telomerase","Histone deacetylase","Reverse transcriptase"], a:0,
       r:"**Cas9 nuclease**, guided by the guide RNA, cleaves DNA at specific sites. (Sec. II)"},
      {q:"Which transport type is fast and works only when a concentration gradient can drive the solute?", lvl:2, opts:["Carriers","Receptor-mediated endocytosis","Exocytosis","Channels"], a:3,
       r:"**Channels** are hydrophilic pores used when gradients drive movement; they are rapid. Carriers use ATP and are slow. (Sec. III)"},
      {q:"Caveolae-mediated endocytosis is also called:", lvl:1, opts:["Phagocytosis","Potocytosis","Transcytosis","Pinocytosis"], a:1,
       r:"Caveolae-mediated uptake is **potocytosis** or cellular sipping; pinocytosis is “cellular drinking”. (Sec. III)"},
      {q:"Which cytoskeletal element has a diameter of `10 nm` and helps identify tumor origin?", lvl:1, opts:["Intermediate filaments","Actin microfilaments","Microtubules","Spectrin membrane skeleton"], a:0,
       r:"**Intermediate filaments** are `10 nm`; Doc said they identify the origin of poorly differentiated cancers. Actin is `5–9 nm`, microtubules `25 nm`. (Sec. III)"},
      {q:"Which motor protein carries cargo retrogradely along microtubules?", lvl:1, opts:["Kinesin","Myosin","Dynein","Tubulin"], a:2,
       r:"**Dynein** is retrograde and **kinesin** anterograde. (Sec. III)"},
      {q:"Which junction protein is lost in invasive lobular carcinoma?", lvl:1, opts:["Connexin","Occludin and claudin","Integrin","E-cadherin"], a:3,
       r:"**E-cadherin** in belt desmosomes keeps cells close; it is lost in invasive lobular carcinoma. {MK} (Sec. III)"},
      {q:"Gap junction permeability falls when:", lvl:2, opts:["Intracellular pH rises","Intracellular Ca2+ increases","Connexins are phosphorylated by HAT","Extracellular sodium falls"], a:1,
       r:"Permeability of **communicating junctions** is reduced by lowered intracellular pH or increased intracellular Ca2+. (Sec. III)"},
      {q:"Which organelle sequesters calcium for muscle contraction?", lvl:1, opts:["Sarcoplasmic reticulum","Golgi apparatus","Rough endoplasmic reticulum","Lysosome"], a:0,
       r:"The **sarcoplasmic reticulum** is the specialized SER of muscle that releases and sequesters calcium. (Sec. III)"},
      {q:"Which tag marks misfolded proteins for proteasomal degradation?", lvl:1, opts:["LC3","Clathrin","Ubiquitin","Caveolin coat protein"], a:2,
       r:"**Ubiquitin** tags proteins for the proteasome. LC3 marks autophagosomes. (Sec. III)"},
      {q:"Why do prion diseases resist clearance by the body?", lvl:2, opts:["Prions lack any protein component","Prions are protected by LC3 coating","Prions mutate faster than antibodies","Prion proteins are native to the body"], a:3,
       r:"Prion proteins are native, so **immune tolerance** prevents their removal. (Sec. III)"},
      {q:"Which signaling type acts on the same cell that secreted the molecule?", lvl:1, opts:["Paracrine","Autocrine","Endocrine","Juxtacrine"], a:1,
       r:"**Autocrine** signaling acts on the secreting cell; paracrine on neighbours, endocrine at a distance, juxtacrine by contact. (Sec. IV)"},
      {q:"Which ligand acts through an intracellular receptor?", lvl:1, opts:["Vitamin D","Epinephrine","PDGF","Insulin"], a:0,
       r:"Lipid-soluble ligands such as **vitamin D** and steroid hormones use intracellular receptors. Insulin and PDGF use RTKs. (Sec. IV)"},
      {q:"Why are steroids used as asthma maintenance rather than for acute relief?", lvl:2, opts:["They act on GPCRs and desensitize them","They need hepatic activation before acting","Gene transcription makes their onset slow","They are destroyed by stomach acid"], a:2,
       r:"Steroids act through **intracellular receptors**: transcription and protein synthesis take time, so effects are delayed but sustained. (Sec. IV)"},
      {q:"In GPCR signaling, what happens on the α-subunit when the receptor is activated?", lvl:2, opts:["ATP is split to ADP","Tyrosine is autophosphorylated","Calcium binds and opens it","GDP is exchanged for GTP"], a:3,
       r:"The activated receptor makes the G protein exchange **GDP for GTP** on α, which then stimulates effector enzymes. (Sec. IV)"},
      {q:"Which growth factor increases vascular permeability?", lvl:1, opts:["KGF","VEGF","HGF","TGF-α"], a:1,
       r:"**VEGF** stimulates endothelial proliferation and increases vascular permeability. {MK} (Sec. IV)"},
      {q:"Which growth factor suppresses acute inflammation?", lvl:1, opts:["TGF-β","EGF","PDGF","FGF-2"], a:0,
       r:"**TGF-β** stimulates ECM synthesis and suppresses acute inflammation. {MK} (Sec. IV)"},
      {q:"The major constituents of the basement membrane are:", lvl:1, opts:["Type I collagen and elastin","Fibrillin and fibronectin","Hyaluronic acid and type II collagen","Type IV collagen and laminin"], a:3,
       r:"The **basement membrane** is made of type IV collagen and laminin. (Sec. V)"},
      {q:"Why do proteoglycans resist compression?", lvl:2, opts:["They form a triple helix","Negative charge draws sodium and water","They bind integrins on chondrocytes tightly","Fibrillin cross-links them"], a:1,
       r:"Negatively charged **proteoglycans** attract sodium, which osmotically draws water into a gel. (Sec. V)"},
      {q:"Which cyclin-CDK complex is the Maturation Promoting Factor?", lvl:1, opts:["Cyclin D-CDK4","Cyclin E-CDK2","Cyclin B-CDK1","Cyclin A-CDK2"], a:2,
       r:"**Cyclin B-CDK1** (MPF) drives G2 to M. (Sec. VI)"},
      {q:"p16 belongs to which CDKI family, inhibiting which targets?", lvl:1, opts:["INK4, cyclin D-CDK4/6","CIP/KIP, all CDKs","INK4, all CDKs","CIP/KIP, CDK1 only"], a:0,
       r:"**INK4** (p15, p16, p18, p19) inhibits cyclin D-CDK4 and CDK6; CIP/KIP inhibits all CDKs. (Sec. VI)"},
      {q:"In its active, hypophosphorylated form, RB:", lvl:2, opts:["Releases E2F and starts S phase","Induces p21 transcription to arrest the cycle","Binds E2F and blocks S phase entry","Activates cyclin B-CDK1"], a:2,
       r:"Active **RB** binds ~~E2F~~; phosphorylation by cyclin D-CDK4/6 releases it. Inducing p21 is p53's job. (Sec. VI)"},
      {q:"Which stem cell is the only one able to form extraembryonic cells of the placenta?", lvl:1, opts:["Pluripotent","Multipotent","Tissue stem cell","Totipotent"], a:3,
       r:"**Totipotent** cells (zygote) are the only ones that form the placenta. {MK} (Sec. VI)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A geneticist finds a variant at one base position, present in 30% of a population, that sits in an intron and alters no protein. It travels with a higher diabetes risk. What is it, and how is it used?", lvl:3, opts:["A mutation, used as a cure target","A CNV, used for gene dosage","An SNP, used as a risk marker","An epigenetic mark, used to silence genes"], a:2,
       r:"Single base, common, non-coding and tied to disease risk: an **SNP**. Some SNPs raise Type 2 Diabetes risk and serve personalized medicine and screening. A mutation is under `1%`. (Sec. I)"},
      {q:"Two identical twins differ in disease at 60 years. One smoked and drank heavily. Their DNA sequences are identical. What best explains the difference?", lvl:3, opts:["New SNPs formed in adulthood","Epigenetic changes in gene expression","Loss of AMY1 gene copies","Mobile elements deleted the genes"], a:1,
       r:"Same sequence, different expression with environment and age: **epigenetics**, the way behaviour and environment change how genes work. (Sec. II)"},
      {q:"A drug inhibits HDAC in tumor cells. Which change in chromatin is expected?", lvl:3, opts:["More condensation and silencing","Loss of nucleosomes entirely","Methylation of DNA promoters","More acetylation and open chromatin"], a:3,
       r:"**HDAC** removes acetyl groups and condenses chromatin; blocking it leaves histones acetylated and chromatin open for transcription. (Sec. II)"},
      {q:"Researchers want to knock down a gene in mice by introducing short synthetic RNA. Which RNA type fits?", lvl:3, opts:["Small interfering RNA","Long noncoding RNA","Micro-RNA encoded in the genome","Messenger RNA"], a:0,
       r:"Synthetic **siRNAs** are introduced experimentally to study gene function (knockdown technology in mice). (Sec. II)"},
      {q:"A cell must pump a solute against its concentration gradient. Which transport works and what is its speed?", lvl:3, opts:["Channel, rapid","Passive diffusion, rapid","Carrier using ATP, slow","Pinocytosis, rapid"], a:2,
       r:"Moving against a gradient needs a **carrier** that changes conformation using ATP; carrier transport is slow. (Sec. III)"},
      {q:"A poorly differentiated tumor's origin is unclear. Which cytoskeletal protein family stains would best show whether it is glial or muscle?", lvl:3, opts:["Actin and tubulin","Collagens I and III","Kinesin and dynein","GFAP and desmin"], a:3,
       r:"**Intermediate filaments** (lamins, desmins, neurofilaments, GFAP) identify a tumor's origin when it is poorly differentiated. (Sec. III)"},
      {q:"A breast biopsy shows single cells infiltrating without forming cohesive groups. Which junction protein is most likely lost?", lvl:3, opts:["Connexin","E-cadherin","Occludin","Laminin"], a:1,
       r:"**E-cadherin** in belt desmosomes makes cells stick together; its loss marks invasive lobular carcinoma. {MK} (Sec. III)"},
      {q:"A neuron accumulates misfolded proteins that molecular chaperones failed to fold. Which pathway attempts to clear them, and what tags them?", lvl:3, opts:["Proteasome, ubiquitin","Autophagy, caveolin","Exocytosis, clathrin","Lysosome, E-cadherin"], a:0,
       r:"Misfolded proteins are tagged with **ubiquitin** and degraded by the proteasome. (Sec. III)"},
      {q:"An asthmatic patient is wheezing acutely and asks for her steroid inhaler. Why is it not the right drug for this moment?", lvl:4, opts:["Steroids work through GPCRs that are saturated","Its effect needs new gene transcription","Steroids are cleared in minutes","Steroids block tyrosine kinases"], a:1,
       r:"Steroids act through **intracellular receptors** that change gene transcription, so onset is slow; they are maintenance therapy, not acute relief. (Sec. IV)"},
      {q:"A tumor grows because a receptor dimerizes and autophosphorylates without ligand. A drug occupies the receptor's ATP-binding domain. What is the receptor and the drug class?", lvl:4, opts:["GPCR, G protein blocker","Intracellular receptor, steroid antagonist","Gap junction, connexin blocker","RTK, tyrosine kinase inhibitor"], a:3,
       r:"Dimerization and **autophosphorylation** define the tyrosine kinase receptor; Figure No. 16 shows imatinib in the ATP-binding domain, a **tyrosine kinase inhibitor**. (Sec. IV)"},
      {q:"A wound shows new vessels sprouting and leaky capillaries. Which growth factor from Table No. 6 best explains both?", lvl:3, opts:["KGF","HGF","VEGF","TGF-α"], a:2,
       r:"**VEGF** stimulates endothelial proliferation and increases vascular permeability. {MK} (Sec. IV)"},
      {q:"A hormone travels in the blood to the kidney. A second molecule acts on the cell next door after minimal diffusion. Name the two signaling types.", lvl:3, opts:["Endocrine, paracrine","Paracrine, autocrine","Juxtacrine, endocrine","Autocrine, synaptic"], a:0,
       r:"Bloodstream to distant target is **endocrine**; minimal diffusion to neighbours is **paracrine**. (Sec. IV)"},
      {q:"A child's joint cartilage loses its proteoglycans. Which property of the cartilage fails first?", lvl:3, opts:["Elastic recoil after stretch","Tensile strength","Cell polarity","Resistance to compression"], a:3,
       r:"**Proteoglycans** confer resistance to compressive forces and lubricate bony surfaces. Elastin gives recoil. (Sec. V)"},
      {q:"A tumor has a deleted CDKN2A gene. Which step of the cycle is no longer restrained, and why?", lvl:4, opts:["G2/M, because MPF is overactive","G1/S, because CDK4/6 freely phosphorylates RB","S phase, because cyclin A is not degraded","Mitosis, because microtubules fail"], a:1,
       r:"~~CDKN2A~~ encodes **p16**, which inhibits CDK4/6. Without it, cyclin D-CDK4/6 phosphorylates RB, E2F is released and S phase genes are transcribed. (Sec. VI)"},
      {q:"A cell with p53 loss is irradiated. It keeps dividing despite broken DNA. Which missing step explains this?", lvl:4, opts:["Failure to induce p21","Failure to dephosphorylate RB","Excess caveolin","Loss of telomerase"], a:0,
       r:"**p53** induces **p21**, a CDK inhibitor that arrests the cycle; without it the checkpoints fail and damaged cells divide. (Sec. VI)"},
      {q:"After ablative chemotherapy, the bone marrow must rapidly rebuild its stem cell pool. Which division mode predominates?", lvl:3, opts:["Asymmetric division","Senescence","Symmetric division","Apoptosis"], a:2,
       r:"**Symmetric division**, with both daughters self-renewing, occurs in early embryogenesis and under stress such as marrow repopulation after ablative therapy. {BK} (Sec. VI)"},
      {q:"A lab wants a stem cell that can make hepatocytes and cardiomyocytes but must not make placenta. Which type?", lvl:3, opts:["Totipotent","Multipotent","Lineage-committed","Pluripotent"], a:3,
       r:"**Pluripotent** cells give many lineages, including hepatocytes and cardiomyocytes, but cannot form extraembryonic placental cells. (Sec. VI)"},
      {q:"A patient's own skin cells are given genes that confer stem cell properties, then directed to become neurons. What is this approach, and its stated limitation?", lvl:4, opts:["Induced pluripotent cells, cell integration","Totipotent zygote cloning, ethical issues only","Asymmetric division, loss of self-renewal","Gene editing, off-target methylation"], a:0,
       r:"**Induced pluripotent stem cells** are made by introducing stem cell genes into differentiated cells. Regenerative medicine is limited by difficulty integrating replacement cells and by immunologic reactivity. (Sec. VI)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A 4-year-old Filipino boy with ALL is enrolled in a study of GSTM1 and NQO1 genotypes. His leukemia cells show no structural change in these genes, only a common variant at one base. No change in the protein was found. Which statement fits the variant most directly?", lvl:3, opts:["A mutation that caused the leukemia","An SNP marking susceptibility","A CNV doubling detoxifying enzymes","An epigenetic silencing mark"], a:1,
       r:"Pattern: cause-directed. A common single-base variant without protein change is an **SNP**; Figure No. 3 shows such polymorphisms as disease markers. A mutation is under `1%`; a CNV changes copy number. (Sec. I)"},
      {q:"A population study finds two groups with identical AMY1 sequence but one group has six AMY1 copies and higher salivary amylase. No SNP differs. Which variation explains the enzyme difference?", lvl:3, opts:["Histone acetylation","Biallelic SNP","Copy number variation","Transposon insertion"], a:2,
       r:"Pattern: cause-directed. Same sequence, more copies, more protein: a **CNV**. (Sec. I)"},
      {q:"A student claims a new variant found in 0.5% of people must be disease-causing. No structural or functional defect has been shown. What is the best response?", lvl:3, opts:["It is pathological because it is rare","It is an SNP because it is rare","Pathology cannot be decided without a defect","It is a CNV because it is under `1%`"], a:2,
       r:"Pattern: not enough data. A **mutation** (under `1%`) is pathological only if it brings a structural or functional defect; without that, no conclusion. (Sec. I)"},
      {q:"A patient asks: “If I have the same DNA in every cell, why is my liver cell not a neuron?” Which answer is most accurate?", lvl:3, opts:["Each cell has lost different genes","Epigenetic factors set lineage-specific expression","Mobile genetic elements move genes between cell types","Neurons have extra copies of every gene"], a:1,
       r:"Pattern: counseling question. Nearly all cells contain the same DNA; differentiated cells differ through **lineage-specific gene expression** regulated by epigenetic factors. {BK} (Sec. II)"},
      {q:"A tumor shows a silenced tumor suppressor gene with an intact sequence. Its promoter is heavily marked. No deletion, no SNP. Which mark is most directly responsible?", lvl:3, opts:["Histone acetylation","DNA methylation","Lysine phosphorylation","Gene duplication"], a:1,
       r:"Pattern: cause-directed. **DNA methylation** of regulatory elements typically silences transcription without changing sequence. Acetylation would open the gene. (Sec. II)"},
      {q:"A drug increases histone acetylation in a tumor. Which enzyme does it most directly target?", lvl:3, opts:["Histone acetyl transferase","DNA methyltransferase","Histone deacetylase","Cas9 nuclease"], a:2,
       r:"Pattern: same class, one discriminator. Acetylation rises if its remover, **HDAC**, is blocked; inhibiting HAT would lower it. (Sec. II)"},
      {q:"A researcher must correct one base precisely using a donor template after a Cas9 cut. Which repair pathway gives a specific mutation?", lvl:3, opts:["Non-homologous end-joining","Proteasomal degradation","Mismatch-free splicing","Homologous DNA recombination"], a:3,
       r:"Pattern: same class, one discriminator. Figure No. 7: homologous recombination with donor DNA gives a specific change; non-homologous end-joining gives random insertions or deletions. (Sec. II)"},
      {q:"A hepatocyte must import glucose but not galactose, down its gradient, quickly. Which mechanism matches all three?", lvl:3, opts:["Passive diffusion","Caveolae","Transcytosis","Transporter channel"], a:3,
       r:"Pattern: same class, one discriminator. Transporters are highly specific (glucose not galactose); **channels** are rapid and follow the gradient. Passive diffusion is not specific. (Sec. III)"},
      {q:"An epithelial cell must move an intact antibody from its apical to its basolateral side. No digestion occurs. Which process?", lvl:3, opts:["Phagocytosis","Transcytosis","Exocytosis","Receptor-mediated endocytosis to lysosome"], a:1,
       r:"Pattern: same class, one discriminator. **Transcytosis** moves intact proteins across epithelial barriers between apical and basolateral compartments. (Sec. III)"},
      {q:"A patient with an inherited loss of cell-to-ECM anchoring develops skin blisters with shear stress. Which junction and protein are most directly affected?", lvl:4, opts:["Hemidesmosome, integrins","Spot desmosome, desmogleins","Tight junction, claudin","Gap junction, connexin"], a:0,
       r:"Pattern: symptom to structure. Only **hemidesmosomes** attach cells to ECM, through integrins, and signal under shear stress. Desmosomes join cell to cell. (Sec. III)"},
      {q:"In ischemic myocardium, intracellular Ca2+ rises and pH falls. What happens to electrical coupling between neighbouring cells?", lvl:4, opts:["Increases, as connexins open","Decreases, as gap junctions close","Unchanged, as only tight junctions respond","Increases, as E-cadherin is lost"], a:1,
       r:"Pattern: interaction to consequence. Gap junction permeability is reduced by lowered pH or increased Ca2+, so coupling falls. (Sec. III)"},
      {q:"A drug-metabolizing liver cell exposed to many lipid-soluble chemicals shows an expanded organelle. Which organelle and why?", lvl:3, opts:["Smooth ER, detoxification","Rough ER, export protein","Golgi, secretion","Lysosome, phagocytosis"], a:0,
       r:"Pattern: cause-directed. **SER** modifies hydrophobic compounds into water-soluble molecules, acting as the hepatocyte detoxifier. (Sec. III)"},
      {q:"A cell under ER stress reduces overall protein synthesis. Which other change accompanies it?", lvl:3, opts:["Loss of ribosomes","Increase in chaperone proteins","Increase in caveolin","Golgi fragmentation into lysosomes"], a:1,
       r:"Pattern: adverse effect to culprit. The **ER stress response** lowers protein synthesis with a concurrent increase in chaperones. (Sec. III)"},
      {q:"A cell under starvation wraps old mitochondria in a double membrane marked with LC3 and fuses it with lysosomes. Which process is this?", lvl:3, opts:["Heterophagy","Autophagy","Proteasomal degradation","Exocytosis"], a:1,
       r:"Pattern: same class, one discriminator. Figure No. 11 A: senescent organelles enter LC3-marked autophagosomes, which is **autophagy**; heterophagy handles outside material. (Sec. III)"},
      {q:"A patient asks why the body cannot simply “fight off” the abnormal prion protein in CJD. Which explanation is correct?", lvl:3, opts:["Prions hide inside lysosomes","Prions are viruses with a capsid","Tolerance protects native proteins","Prions destroy all macrophages"], a:2,
       r:"Pattern: counseling question. Prion proteins are native to the body, so **immune tolerance** stops their elimination; the body relies on proteasomal degradation. (Sec. III)"},
      {q:"An ischemic cell opens its MPTP and loses ATP. Another cell receives apoptosis signals and releases cytochrome c. What is the end result for each?", lvl:4, opts:["Both apoptosis","Necrosis, then apoptosis","Apoptosis, then necrosis","Both necrosis"], a:1,
       r:"Pattern: integration. Figure No. 12: injury opens the MPTP, ATP falls, and the cell dies by **necrosis**; BAX/BAK and cytochrome c lead to **apoptosis**. Links to M2.2. (Sec. III)"},
      {q:"An adrenal medulla tumor secretes epinephrine into the blood, raising heart rate. Which signaling type is this?", lvl:3, opts:["Paracrine adrenal signaling","Juxtacrine","Neuroendocrine","Synaptic"], a:2,
       r:"Pattern: same class, one discriminator. **Neuroendocrine** signaling: like endocrine, but from neuron-related cells; adrenal glands are embryologically related to the nervous system. (Sec. IV)"},
      {q:"A neutrophil recognizes an antigen on a cell surface only by direct contact, with no secreted mediator. Which signaling type?", lvl:3, opts:["Juxtacrine","Autocrine","Paracrine","Endocrine"], a:0,
       r:"Pattern: same class, one discriminator. **Juxtacrine** signaling occurs through direct physical contact (inflammatory cell and antigen contact). (Sec. IV)"},
      {q:"A growth factor acts only on cells within a few micrometers; beyond that it is degraded or trapped in the ECM. What best explains the short range?", lvl:3, opts:["It needs a GPCR on distant cells","Minimal diffusion of a paracrine signal","It enters the bloodstream and is diluted","It acts on the secreting cell"], a:1,
       r:"Pattern: interaction to consequence. **Paracrine** signals diffuse minimally and are rapidly degraded, taken up by cells or trapped in ECM. (Sec. IV)"},
      {q:"A patient on an inhaled steroid asks why she must use it every day even when well. Which mechanism answers her?", lvl:3, opts:["It must saturate surface receptors daily","Its effect builds through gene transcription","It is a G protein activator","It acts only during attacks"], a:1,
       r:"Pattern: counseling question. **Steroids** bind intracellular receptors and change transcription: delayed onset, sustained effect, so they are maintenance therapy. Links to PHARM20. (Sec. IV)"},
      {q:"A hormone raises cAMP in seconds in its target. Which receptor and effector best explain the speed?", lvl:3, opts:["Nuclear receptor, transcription","GPCR, adenylyl cyclase","RTK, Src kinase","Gap junction, connexin"], a:1,
       r:"Pattern: same class, one discriminator. A **GPCR** activates the G protein, which stimulates **adenylyl cyclase** to make cAMP for a rapid response. (Sec. IV)"},
      {q:"A CML patient responds to imatinib, which sits in a receptor's ATP-binding domain. Which signaling component is most directly blocked?", lvl:4, opts:["G protein α-subunit","Intracellular steroid receptor binding","Tyrosine kinase autophosphorylation","Gap junction coupling"], a:2,
       r:"Pattern: integration. Figure No. 16: imatinib occupies the ATP-binding domain, stopping **autophosphorylation** of the tyrosine kinase. Links to PHARM20 anticancer drugs. (Sec. IV)"},
      {q:"A non-healing ulcer needs more keratinocyte migration and proliferation. Which growth factor most directly does this, and what makes it?", lvl:3, opts:["KGF, from fibroblasts","VEGF, from mesenchymal cells","HGF, from liver stromal cells","PDGF, from platelets"], a:0,
       r:"Pattern: cause-directed. **KGF** (FGF-7), made by fibroblasts, stimulates keratinocyte migration, proliferation and differentiation. {MK} (Sec. IV)"},
      {q:"A partial hepatectomy patient regenerates liver mass. Which pair of growth factors most directly drives hepatocyte proliferation?", lvl:3, opts:["VEGF and KGF","TGF-α and HGF","TGF-β and PDGF","EGF and FGF-7"], a:1,
       r:"Pattern: cause-directed. **TGF-α** and **HGF** both stimulate hepatocyte proliferation. TGF-β drives ECM, not hepatocytes. {MK} (Sec. IV)"},
      {q:"A fibrotic scar keeps expanding while acute inflammation in it is quiet. Which growth factor best explains both findings?", lvl:4, opts:["EGF","VEGF","TGF-β","KGF"], a:2,
       r:"Pattern: adverse effect to culprit. **TGF-β** stimulates ECM protein synthesis and suppresses acute inflammation. Links to M3.2 Repair. {MK} (Sec. IV)"},
      {q:"A tissue loses its integrin binding to fibronectin and laminin. Which processes are most directly impaired?", lvl:4, opts:["Leukocyte adhesion and platelet aggregation","Gene transcription and pre-mRNA splicing in the nucleus","Ciliary beating and flagella","Calcium storage in the SER"], a:0,
       r:"Pattern: integration. **Integrins** attach cells to laminin and fibronectin and mediate leukocyte adhesion and migration and platelet aggregation. Links to M3.1 and M4.1. (Sec. V)"},
      {q:"A wound heals but the matrix scaffold was destroyed. A student says the ECM is only for mechanical support. What is missing from that statement?", lvl:3, opts:["It stores glycogen for the cells nearby","It regulates proliferation too","It contains the cell nucleus","It generates ATP for tissue"], a:1,
       r:"Pattern: counseling question. The ECM also regulates cell proliferation, is a scaffold (renewal, per Robbins) and founds the tissue microenvironment. (Sec. V)"},
      {q:"A tumor has mutant RB that cannot bind E2F. Cyclin D and CDK4 levels are normal. What happens at G1/S?", lvl:4, opts:["Arrest at G1 until p16 levels rise","S-phase genes transcribed freely","Arrest at G2/M instead","Cell enters G0 permanently"], a:1,
       r:"Pattern: interaction to consequence. Active RB blocks S phase by binding ~~E2F~~; if it cannot bind, E2F is free and S-phase genes are transcribed regardless of CDK activity. (Sec. VI)"},
      {q:"A cell overexpresses p27. Which CDK complexes are inhibited?", lvl:3, opts:["Only cyclin D-CDK4/6","Only cyclin B-CDK1","All CDKs","None, p27 is an activator"], a:2,
       r:"Pattern: same class, one discriminator. **p27** belongs to CIP/KIP, which inhibits all CDKs; INK4 is limited to CDK4/6. (Sec. VI)"},
      {q:"A cell has severe, unrepairable DNA damage at G1/S and intact p53. Which outcome follows most directly?", lvl:3, opts:["Proceeds into S phase","Apoptosis or senescence","Permanent cyclin B activation","Asymmetric division"], a:1,
       r:"Pattern: cause-directed. If damage is too severe, the cell undergoes **apoptosis** or **senescence**, often via p53. (Sec. VI)"},
      {q:"A leukemia patient receives a transplant to replace cancerous marrow. Which cells are harvested and why?", lvl:3, opts:["Embryonic stem cells, totipotent","Hematopoietic stem cells, tissue stem cells","Hepatocytes, regenerative","Induced pluripotent cells, no immune reaction"], a:1,
       r:"Pattern: less common indication. **Bone marrow transplant** harvests hematopoietic (tissue) stem cells to replace faulty, cancerous cells. (Sec. VI)"},
      {q:"A team wants stem cells that can generate the trophoblast of a placenta. Ethics board approval is pending. Which cell is required?", lvl:3, opts:["Pluripotent","Multipotent","Totipotent","Induced pluripotent"], a:2,
       r:"Pattern: same class, one discriminator. Only **totipotent** cells (zygote) form extraembryonic placental cells; their use is limited by ethics. {MK} (Sec. VI)"},
      {q:"A regenerative therapy succeeds in the dish but fails in the patient. Cells did not settle in the damaged tissue and were attacked. Which two stated limits explain this?", lvl:4, opts:["Telomere shortening and early senescence of the cells","Integration difficulty and immunologic reactivity","Ethical limits and cost","Totipotency and placenta formation"], a:1,
       r:"Pattern: barrier to response. Regenerative medicine is limited by difficulty integrating replacement cells and by immunologic reactivity of most stem cells. (Sec. VI)"},
      {q:"A child inherits a defective CDKI checkpoint protein. Why is this dangerous?", lvl:4, opts:["Damaged-DNA cells keep dividing","Cells can no longer enter or leave G0","Cells lose all cyclins","Apoptosis becomes constant"], a:0,
       r:"Pattern: symptom to serious consequence. **Defective CDKI** checkpoint proteins allow cells with damaged DNA to divide, giving mutated daughter cells at risk of malignant transformation. (Sec. VI)"}
    ]}
  ],
  match: [
    {id:"m1-match1", title:"Histone and DNA process and its effect", left:"Process", right:"Effect", pairs:[
      ["Histone acetylation","Opens chromatin, increases transcription"],
      ["Histone deacetylation","Chromatin condensation"],
      ["DNA methylation","Typically transcriptional silencing"],
      ["Histone methylation","Activation or repression, by histone marked"],
      ["Chromatin organizing factors","Long-range looping of enhancers to promoters"]
    ], extra:["Spliced removal of introns"]},
    {id:"m1-match2", title:"Junction and its protein", left:"Junction", right:"Protein", pairs:[
      ["Occluding junction","Occludin, claudin, zonulin"],
      ["Spot desmosome","Desmogleins and desmocollins"],
      ["Belt desmosome","E-cadherin"],
      ["Hemidesmosome","Integrins"],
      ["Gap junction","Connexins"]
    ], extra:["Caveolin"]},
    {id:"m1-match3", title:"Signaling type and its reach", left:"Signaling", right:"Reach", pairs:[
      ["Autocrine","The secreting cell itself"],
      ["Paracrine","Immediate vicinity, minimal diffusion"],
      ["Endocrine","Bloodstream to distant targets"],
      ["Juxtacrine","Direct physical contact"],
      ["Synaptic","Neuron to target cell at a synapse"]
    ]},
    {id:"m1-match4", title:"Growth factor and main function", left:"Growth factor", right:"Function", pairs:[
      ["VEGF","Endothelial proliferation, vascular permeability"],
      ["TGF-β","ECM synthesis, suppresses acute inflammation"],
      ["KGF","Keratinocyte migration and proliferation"],
      ["HGF","Hepatocyte proliferation, cell motility"],
      ["PDGF","Chemotaxis and fibroblast proliferation"],
      ["FGFs","Angiogenesis and fibroblast mitogen"]
    ]},
    {id:"m1-match5", title:"Cell cycle regulator and role", left:"Regulator", right:"Role", pairs:[
      ["Cyclin B-CDK1","MPF, drives G2 to M"],
      ["Cyclin D-CDK4/6","Phosphorylates RB at G1/S"],
      ["p16","INK4 inhibitor of CDK4/6"],
      ["p21","CIP/KIP inhibitor induced by p53"],
      ["Hypophosphorylated RB","Binds E2F, blocks S phase"]
    ], extra:["Cas9 nuclease"]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m1", value: {
  title: "M1 · Cell as a Unit of Health and Disease",
  tables: [
    {title: "Genetic variation", head: ["Variant", "What varies", "Key point"], rows: [
      ["**SNP**", "Single nucleotide, biallelic", "Non-coding SNPs affect disease susceptibility"],
      ["**CNV**", "Copies of `100 bp` to millions of bp", "~~AMY1~~ copies track starch diet"],
      ["**Mutation**", "Variant in under `1%`", "Pathological only with a defect"]
    ]},
    {title: "Epigenetic marks", head: ["Mark", "Target", "Effect"], rows: [
      ["Histone acetylation (HAT)", "Lysine", "Opens chromatin, more transcription"],
      ["Histone deacetylation (HDAC)", "Lysine", "Condensation"],
      ["Histone methylation", "Lysine, arginine", "Activation or repression"],
      ["Histone phosphorylation", "Serine", "Opening or condensation"],
      ["DNA methylation", "Regulatory elements", "Transcriptional silencing"]
    ]},
    {title: "Cytoskeleton", head: ["Filament", "Diameter", "Signature"], rows: [
      ["Actin microfilaments", "`5–9 nm`", "G-actin to F-actin, contraction"],
      ["Intermediate filaments", "`10 nm`", "Tensile strength, tumor origin"],
      ["Microtubules", "`25 nm`", "Tubulin, kinesin and dynein"]
    ]},
    {title: "Cell junctions", head: ["Junction", "Protein", "Function"], rows: [
      ["Tight (occluding)", "Occludin, claudin, zonulin", "Barrier and polarity"],
      ["Belt desmosome", "E-cadherin", "Cell to cell; lost in invasive lobular carcinoma"],
      ["Spot desmosome", "Desmogleins, desmocollins", "Rivet-like cell to cell"],
      ["Hemidesmosome", "Integrins", "Cell to ECM"],
      ["Gap junction", "Connexins", "Chemical and electrical coupling"]
    ]},
    {title: "Signaling by distance", head: ["Type", "Target"], rows: [
      ["Autocrine", "Secreting cell"],
      ["Paracrine", "Nearby cells"],
      ["Endocrine", "Distant, via blood"],
      ["Neuroendocrine", "Distant, neuronal stimulus"],
      ["Juxtacrine", "Direct contact"],
      ["Synaptic", "Neuron to target cell"]
    ]},
    {title: "Cell cycle control", head: ["Phase", "Cyclin-CDK", "Inhibited by"], rows: [
      ["G1/S", "Cyclin D-CDK4/6, cyclin E-CDK2", "INK4 (D-CDK4/6), CIP/KIP"],
      ["S", "Cyclin A-CDK2, cyclin A-CDK1", "CIP/KIP"],
      ["G2/M", "Cyclin B-CDK1 (MPF)", "CIP/KIP"]
    ]},
    {title: "Stem cell potency", head: ["Type", "Source", "Placenta?"], rows: [
      ["Totipotent", "Zygote", "Yes"],
      ["Pluripotent", "Inner cell mass, ES cells", "No"],
      ["Multipotent", "Tissue (e.g., marrow)", "No"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
