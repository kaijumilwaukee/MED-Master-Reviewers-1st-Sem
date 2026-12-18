/* PATHO20 1st Sem Midterms · M5.1 Genetic Disorders
   Source: our batch's trans (Dr. Gonzalo Roman, July 29, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}.
   The trans's "Notes from Batch 2028" boxes are old-trans material and are tagged {OT}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m5.1",
  short: "M5.1 · Genetic Disorders",
  meta: "Module 5.1 · Dr. Gonzalo Roman · July 29, 2026",
  look: "vivid",
  sections: [
    {
      id: "m5.1-s1",
      title: "I. Introduction: What a Genetic Disease Actually Is",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Gonzalo Roman; Kumar, V., Abbas, A. K., Aster, J. C., Debnath, J., and Das, A. (2026), Robbins, Cotran and Kumar Pathologic Basis of Disease, 11th edition, Elsevier. The trans's boxes titled Notes from Batch 2028 are old-trans material and carry the {OT} pill here."},
        {t:"prose", text:"Doc Roman opens the module with three true-or-false questions, because the everyday meaning of \"genetic disease\" is not the medical one. Work through all three before anything else: every later topic in this module depends on separating **genetic** (the genetic material is abnormal) from **inherited** (it was passed down a family line) from **congenital** (it is present at birth). These three words are not synonyms, and the trans tests exactly that."},
        {t:"case", kind:"question", label:"Question", prompt:"TRUE or FALSE: Genetic disease is a disorder that is transmitted through the family line.", answer:"**True, but not always.** Sometimes genetic diseases occur when the problem is with the genes themselves and nothing was transmitted. Most people hold the concept that a genetic disease must be one passed from one generation to the next; this is not totally correct. In medicine, a **genetic disease** refers to one caused by ==abnormalities of the genetic material at the stage of a germ cell or early embryo==. This is why pregnant women are told what to avoid, such as x-rays or teratogenic drugs."},
        {t:"case", kind:"question", label:"Question", prompt:"TRUE or FALSE: Do all genetic diseases have a family history?", answer:"**False.** More than 80% of babies born with an inherited genetic disease have no known family history. The majority of miscarriages during the first trimester are due to a genetic abnormality."},
        {t:"case", kind:"question", label:"Question", prompt:"TRUE or FALSE: Are genetic diseases necessarily congenital?", answer:"**False.** They are not necessarily congenital. **Congenital** means present at birth. Diabetes has a genetic predisposition but does not manifest at birth; sometimes these predispositions only appear later in life."},
        {t:"head", text:"Congenital versus inherited {MK}"},
        {t:"prose", text:"Define both terms carefully, because the trans builds an entire table on the contrast. **Congenital** = present at birth, ==regardless of what caused it==. **Inherited** = caused by a genetic defect transmitted from the parents through the germline. The two circles overlap but neither contains the other."},
        {t:"table", title:"Table No. 1 · Congenital vs. inherited disorders", head:["Aspect","Congenital disorders","Inherited disorders"], rows:[
          ["**Definition**","Present at birth, regardless of cause","Caused by genetic defects transmitted from parents (germline)"],
          ["**Cause**","Genetic *or* environmental factors during pregnancy: teratogens, infections, maternal conditions","Genetic mutation or abnormality passed from one generation to the next"],
          ["**Key point**","==Not all congenital are inherited==","==All inherited are congenital, but may not manifest at birth=="],
          ["**Examples**","Polydactyly (can be congenital **and** inherited); thalidomide-induced amelia (drug exposure); congenital rubella syndrome (maternal infection)","Familial hypercholesterolemia; diabetes mellitus predisposition; sickle cell anemia; cystic fibrosis"],
          ["**Manifestation**","Always apparent at birth","May manifest later in life, or not at all (variable **penetrance** and **expressivity**)"],
          ["**Physician's role**","Prevent through maternal care (vaccination, avoiding teratogens); educate mothers on prenatal health","Detect genetic risks early (family history, screening); prevent disease expression with lifestyle modification, e.g. avoid fatty foods in hyperlipidemia, avoid sweets in diabetes"]
        ]},
        {t:"ai", title:"Foundation: why \"all inherited are congenital\" is true even when the disease appears at age 40", items:[
          {p:"The trans states the rule flatly; this expansion is AI-written to show why it is not a contradiction. The trans itself only gives the rule and the examples."},
          {h:"The defect and the disease are two different moments"},
          {why:[
            {icon:"🧬", tone:"violet", title:"The genotype is present from conception", text:"An inherited mutation is carried in the zygote, so every cell of the newborn already contains it.", why:"The mutation came in through the sperm or ovum, so it is copied into every daughter cell from the first division onward. By the definition \"present at birth\", the *defect* is congenital."},
            {icon:"⏳", tone:"orange", title:"The phenotype can take decades", text:"Huntington disease, familial hypercholesterolemia and adult polycystic kidney disease are all present in the genome at birth but silent for years.", why:"Expression needs time, a second hit, or an environmental trigger: cholesterol must accumulate on arterial walls, cysts must enlarge, neurons must be lost. The genetic instruction was always there; the *consequence* had not yet accumulated."},
            {icon:"🔁", tone:"teal", title:"Why the converse fails", text:"Congenital rubella syndrome is present at birth but is not in the genes at all.", why:"The damage was done by a virus crossing the placenta during organogenesis. The baby's DNA is normal, so nothing will be passed to the next generation. This is the half of the Venn diagram that makes \"congenital\" the wider, looser word."}
          ]},
          {imp:"Read the trans's key point as: inherited describes the *origin* of the defect, congenital describes the *timing* of its presence, and neither one promises you a visible disease on the day of birth."}
        ]},
        {t:"head", text:"People known for congenital disorders"},
        {t:"list", items:[
          "**Nick Vujicic**: motivational speaker with **tetra-amelia** (absence of all four limbs).",
          "**Peter Dinklage**: actor with **achondroplasia**, the autosomal dominant skeletal dysplasia used as the worked example at the end of this module."
        ]},
        {t:"figure", slot:"m5.1-f1", label:"Figure No. 1", caption:"Nick Vujicic (right), Peter Dinklage (left).", describes:"Two photographs of public figures who live with congenital disorders, used by Doc Roman to open the lecture."},
        {t:"head", text:"Lung cancer: genes are rarely the whole story"},
        {t:"list", items:[
          "Having a parent who died of lung cancer increases your risk of developing the disease by about ==two or three times== compared with people who have no family history.",
          "However, only about ==8% of lung cancers are linked to inherited genes==, meaning shared home environments or habits often play a large role.",
          "It is **multifactorial**, including **epigenetics** (heritable changes in gene expression that do not change the DNA sequence).",
          "Doc's shorthand: genes for cancer **plus** smoke."
        ]},
        {t:"head", text:"Importance of genetics in medicine"},
        {t:"prose", text:"**Angelina Jolie** had a double mastectomy after finding she carried a mutation in the **BRAF** gene, with an ==87% chance of developing breast cancer==."},
        {t:"note", label:"AI suggests", text:"The trans writes this mutation as the **BRAF** gene. The gene associated with hereditary breast and ovarian cancer and with Angelina Jolie's case is **BRCA1**; *BRAF* is a serine/threonine kinase mutated in melanoma and thyroid carcinoma, not a breast cancer susceptibility gene. Read it as **BRCA1**; the 87% figure matches published BRCA1 estimates."},
        {t:"head", text:"Hemophilia in Queen Victoria's line"},
        {t:"prose", text:"Hemophilia is called the **royal disease** because it is an **X-linked disorder**. Doc flags it here and returns to it under X-linked recessive disorders, where the pedigree explains why the affected members are overwhelmingly male while the women who carry the line forward are unaffected."},
        {t:"figure", slot:"m5.1-f2", label:"Figure No. 2", caption:"Queen Victoria's lineage and the presence of hemophilia.", describes:"A pedigree poster tracing hemophilia through the royal houses of Europe descended from Queen Victoria, with affected males and carrier females marked across several generations."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does the trans insist that \"genetic\" is not the same as \"hereditary\", when both clearly involve DNA?", answer:"Because the **timing and the cell type** differ, and both change what you tell the family. A **hereditary** disease came through the germline, so the parents carry it and future children are at risk: that is a counselling conversation about recurrence. A **genetic** disease in Doc's wider sense only requires that the genetic material was abnormal at the stage of a germ cell or early embryo, which includes a brand-new mutation in that embryo alone. There the parents' genomes are normal, recurrence risk is near background, and the correct advice is completely different. The same logic explains the 80% figure: most babies with an inherited genetic disease have no family history, because recessive carriers are silent and new mutations are common."}
      ]
    },
    {
      id: "m5.1-s2",
      title: "II. The Vocabulary of Genetics",
      blocks: [
        {t:"prose", text:"**Genetics** is the scientific study of **heredity**, which explains how biological traits are passed from parents to their children. It explores how specific characteristics, such as eye colour, blood type, or genetic conditions like achondroplasia, are encoded and transmitted across generations."},
        {t:"table", title:"Table No. 2 · The four fundamental components of genetics", head:["#","Component","What it is"], rows:[
          ["1","**DNA**","The chemical blueprint of life. It contains all the instructions needed to build and operate an organism."],
          ["2","**Genes**","Specific segments of DNA. Each gene acts as a single recipe for a specific trait or function. Doc Roman: they sit in the chromosomes, located in the nucleus in all cells of the body."],
          ["3","**Chromosomes**","Large, thread-like structures made of DNA. Humans typically have **23 pairs (46 total)** in almost every cell, inheriting one set from each parent."],
          ["4","**Alleles**","Different versions of the same gene. For example, a gene for height can have an average-stature version or an achondroplasia version."]
        ]},
        {t:"figure", slot:"m5.1-f3", label:"Figure No. 3", caption:"Basic components of genetics.", describes:"A nested diagram: the cell, then the nucleus, then a chromosome, then the DNA double helix magnified to show the four nucleotide bases adenine, cytosine, guanine and thymine."},
        {t:"list", items:[
          "Doc Roman: understand the basic principles of genetics.",
          "The containment chain, which Doc dictates as a single line: Cell → Nucleus → Chromosome → Genes → Alleles.",
          "Genes for certain phenotypes, like black hair or curly hair, are **encoded in trinucleotides**. {MK}",
          "The trinucleotides for DNA are **adenine, cytosine, guanine, thymine (ACGT)**. {MK}"
        ]},
        {t:"key", label:"Doc's analogy: ACGT is the alphabet, not the sentence {HL}", items:[
          "Doc Roman: this is analogous to how `1` and `0` (binary \"I\" and \"O\") are the two basic components that make up our laptops and phones. For humans, we have ACGT.",
          "Another analogy would be a blueprint of a house. We can make a simple house, such as a residential house, or a skyscraper: the same drawing conventions, radically different buildings."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f4", label:"Figure No. 4", caption:"House blueprint.", describes:"An architectural drawing of a house beside its floor plan, used for Doc's blueprint analogy."},
          {slot:"m5.1-f5", label:"Figure No. 5", caption:"Human blueprint (DNA).", describes:"A magnified DNA strand showing the sugar-phosphate backbone and the four paired bases adenine-thymine and cytosine-guanine."}
        ]},
        {t:"head", text:"Review of genes (Ch. 1, The Cell)"},
        {t:"list", items:[
          "Genes are the **basic unit of inheritance**. {MK}",
          "Genes are composed of sequences of DNA. {MK}",
          "DNA is the blueprint of proteins and influences all aspects of body structure and function.",
          "Humans have approximately 20,000 protein-encoding genes and an additional 9,000 to 10,000 genes that encode various types of RNA.",
          "An error in one of these genes leads to recognizable genetic disease. {MK}",
          "**Central Dogma**: ==Replication → Transcription → Translation==. Genetic material in the nucleus gets transcribed by RNA, then enclosed by the ribosome, then used to translate into proteins."
        ]},
        {t:"figure", slot:"m5.1-f6", label:"Figure No. 6", caption:"Common genetic diseases' manifestations.", describes:"A grid of clinical photographs showing the outward appearance of several common genetic diseases, including facial dysmorphism and a limb anomaly."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does an error in a single gene produce a recognizable *disease*, rather than being diluted among the other 20,000 genes?", answer:"Because genes are not interchangeable and are mostly **not redundant**. Each gene is the single recipe for one protein, and that protein usually has one job no other protein performs: tyrosinase is the only enzyme that makes melanin from tyrosine, hexosaminidase A is the only enzyme that degrades GM2 ganglioside. The other 20,000 genes cannot step in, so the pathway stops at exactly that step and the whole downstream consequence (no pigment, stored ganglioside) follows from the one error. This is why the module is organized by **which class of protein is broken**, enzyme, receptor, transport protein or structural protein, rather than by which organ looks abnormal: the protein's job predicts the disease."}
      ]
    },
/* M5.1 part b: sections III and IV */
    {
      id: "m5.1-s3",
      title: "III. Genetic Errors: Mutations",
      blocks: [
        {t:"head", text:"Definition"},
        {t:"list", items:[
          "Doc Roman: a **mutation** is ==any alteration in the genetic material==.",
          "A **permanent** change in the DNA. {MK}",
          "In **germ cells**: transmitted to offspring {OT}; can lead to inheritable disease. Germ cells means from the sperm or ovum. Examples: sickle cell anemia, cystic fibrosis. {OT}",
          "In **somatic cells**: not passed to offspring {OT}; can lead to cancer and some congenital diseases, if occurring early in embryogenesis. {OT} Somatic means muscle, bone and so on."
        ]},
        {t:"key", label:"The germline / somatic split is the whole prognosis {HL}", items:[
          "Germline mutation → every cell carries it → the disease can be inherited by the next generation.",
          "Somatic mutation → only the descendants of that one cell carry it → the person may get cancer, but their children are not at risk.",
          "A somatic mutation that happens **early in embryogenesis** affects a large patch of the body, which is why it can still produce a congenital malformation."
        ]},
        {t:"head", text:"Etiology: mutagens"},
        {t:"prose", text:"**Mutagens** are agents that induce mutations in DNA. {OT} These DNA alterations may be silent, harmful (disease, cancer, malformations), or rarely beneficial (the basis of evolution)."},
        {t:"head", text:"Radiation {OT}"},
        {t:"list", items:[
          "**UV radiation**: from both natural sunlight and tanning beds. It can change the genetic structure of the cell, and skin cells that change structure may develop into **squamous cell carcinoma**.",
          "**X-rays**: from medical and dental imaging, airport security screening, and working in a nuclear factory. Pregnant women should avoid them; if needed, use a **lead apron** to protect the fetus. Long-term risk is cancer. Historically, Hiroshima and Nagasaki survivors later developed **thyroid cancers**."
        ]},
        {t:"head", text:"Chemicals {OT}"},
        {t:"list", items:[
          "**Cigarette smoke**: contains dozens of mutagenic chemicals and is strongly linked to **lung cancer**.",
          "**Nitrate and nitrite preservatives**: in hot dogs and other preserved meats, contributing to **colon cancer** risk; safer in moderation.",
          "**Barbecuing**: creates mutagenic chemicals in foods.",
          "**Benzoyl peroxide**: a common ingredient in acne products."
        ]},
        {t:"head", text:"Infectious agents {OT}"},
        {t:"list", items:[
          "**Human papillomavirus (HPV)**: a sexually transmitted disease and the major cause of **cervical cancer**. Prevention is vaccination, abstinence, and monogamous relationships.",
          "**Helicobacter pylori**: spread through contaminated food, causes **gastric and duodenal ulcers**, and carries a long-term risk of **gastric cancer**."
        ]},
        {t:"table", title:"Table No. 3 · Common mutagens", head:["Classification","Examples","Manifestations"], rows:[
          ["**Radiation**","Non-ionizing (UV radiation); ionizing (X-rays)","Skin cancer, e.g. basal cell carcinoma; abnormalities in the fetus, e.g. microcephaly"],
          ["**Chemicals**","Cigarette smoke; benzoyl peroxide; asbestos; polycyclic aromatic carbons in soot","Lung carcinoma"],
          ["**Infectious agents**","Human papillomavirus (HPV); *Helicobacter pylori*; Epstein-Barr virus (EBV)","Cervical carcinoma; gastric adenocarcinoma; gastric MALT lymphoma; Burkitt lymphoma"]
        ]},
        {t:"head", text:"Missense mutation"},
        {t:"list", items:[
          "A **base pair substitution** that causes a change in a single amino acid.",
          "Normal pairing is A-T and C-G. If C is replaced with T, then A pairs incorrectly, creating a different DNA sequence, so a mutation occurs.",
          "A missense mutation is a type of **point mutation**. It involves one nucleotide and yet results in an altered sequence of amino acids during protein synthesis.",
          "In the trans's example, **glycine (Gly) is replaced by alanine (Ala)** when guanine is replaced by cytosine."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f7", label:"Figure No. 7", caption:"Missense mutation.", describes:"A DNA double helix labelled parent and mutation, showing a single base substituted at one position and the resulting change carried into the daughter strand."},
          {slot:"m5.1-f8", label:"Figure No. 8", caption:"Missense mutation (second).", describes:"A DNA to mRNA to amino acid diagram in which one changed base changes one codon and so one amino acid in the growing polypeptide."}
        ]},
        {t:"note", label:"Source note", text:"The trans numbers two different images \"Missense Mutation\" (Figures No. 7 and No. 8) and two \"Nonsense Mutation\" (Figures No. 13 and No. 14), and two \"Sickle Cell Anemia\" (Figures No. 9 and No. 10). Both of each pair are kept here with the trans's own numbering."},
        {t:"head", text:"Sickle cell anemia: a missense mutation worked through"},
        {t:"table", title:"The one-base change that produces sickle cell anemia", head:["","Normal β-globin","Mutant β-globin"], rows:[
          ["**DNA triplet**","`CTC`","`CAC`"],
          ["**mRNA codon**","`GAG`","`GUG`"],
          ["**Amino acid**","**Glutamine** (as written in the trans; glutamic acid in Robbins)","**Valine**"]
        ]},
        {t:"prose", text:"**Result**: a missense mutation → ==structural change in hemoglobin== → ==sickling of RBCs==. In the trans's own words, `CTC` is transcribed to `GAG`, but in mutant hemoglobin DNA the T is replaced by A, so instead of `GAG` we have `GUG`, so instead of producing glutamic acid it produces **valine**."},
        {t:"note", label:"AI suggests", text:"The trans writes the normal amino acid as **glutamine** in the bullet list and as **glutamic acid** in the explanatory sentence below it. The correct residue at position 6 of β-globin is **glutamic acid (Glu)**, encoded by `GAG`; glutamine (Gln) is a different amino acid encoded by `CAG`. Read the normal residue as glutamic acid. The substitution is therefore **Glu6Val**."},
        {t:"figrow", figs:[
          {slot:"m5.1-f9", label:"Figure No. 9", caption:"Sickle cell anemia: normal and mutant β-globin.", describes:"A comparison table of normal versus mutant beta-globin listing the DNA triplet, the mRNA codon and the amino acid for each."},
          {slot:"m5.1-f10", label:"Figure No. 10", caption:"Sickle cell anemia.", describes:"Abnormal hemoglobin polymerizing inside a red cell, with normal biconcave cells beside crescent-shaped sickled cells."}
        ]},
        {t:"ai", title:"Foundation: why one amino acid out of 146 destroys the red cell", items:[
          {p:"The trans gives the codon change and the outcome; the mechanism between them is AI-written from standard hematology, because the step from \"one wrong residue\" to \"the cell changes shape\" is the part that is examined."},
          {h:"Charge, then stickiness, then shape"},
          {why:[
            {icon:"⚡", tone:"violet", title:"Glutamic acid is charged, valine is not", text:"Position 6 sits on the outer surface of the β-globin chain, facing the watery cytoplasm.", why:"Glutamic acid carries a negative charge and is happy on a wet surface. Valine is **hydrophobic**, so on the surface it is energetically uncomfortable and seeks any greasy pocket it can find."},
            {icon:"🧩", tone:"orange", title:"Deoxygenated hemoglobin offers that pocket", text:"The sticky patch only matters when the cell has unloaded its oxygen.", why:"Deoxygenation changes hemoglobin's conformation and exposes a hydrophobic pocket on a neighbouring molecule. The valine of one molecule plugs into the pocket of the next, and the next, so the molecules **polymerize into long rigid fibres**."},
            {icon:"🌙", tone:"red", title:"The fibres deform the cell", text:"The red cell is pulled from a flexible biconcave disc into a rigid crescent.", why:"The fibres are stiffer than the membrane, so they push it outward. A rigid cell cannot fold through a capillary, so it occludes microvessels (pain crises) and is destroyed early by the spleen (hemolytic anemia)."}
          ]},
          {imp:"The exam point: sickle cell disease is the classic demonstration that a missense mutation is dangerous in proportion to **where** in the protein it falls, not how big the chemical change looks on paper."}
        ]},
        {t:"figure", slot:"m5.1-f11", label:"Figure No. 11", caption:"Amino acid codon chart.", describes:"The full genetic code table, mapping each three-base mRNA codon to its amino acid, with the three stop codons marked."},
        {t:"list", items:[
          "Doc Roman just wanted to show this chart.",
          "For example, if you are coding for `CUU` and it becomes `CUC`, it is alright. If the mutation resulted in `CUG`, it is also alright because it is still **leucine**. But if it becomes `CCU`, it is a different amino acid.",
          "`UGA`, `UAA`, `UAG` are **stop codons**: they do not encode any amino acid and they stop the production of protein."
        ]},
        {t:"table", title:"Table No. 4 · Amino acids and their codons, as listed by the trans", head:["Codon","Amino acid","Codon","Amino acid"], rows:[
          ["`AAA`","Lys","`GAA`","Glu"],
          ["`AAC`","Asn","`GAC`","Asp"],
          ["`ACT`","Thr","`GCT`","Ala"],
          ["`ATC`","Ile","`GGT`","Gly"],
          ["`ATG`","Met","`GTT`","Val"],
          ["`CAG`","Gln","`TAC`","Tyr"],
          ["`CAT`","His","`TCT`","Ser"],
          ["`CCG`","Pro","`TGC`","Cys"],
          ["`CGT`","Arg","`TGG`","Trp"],
          ["`CTG`","Leu","`TTC`","Phe"]
        ]},
        {t:"note", label:"Source note", text:"The trans's own Table No. 4 is garbled in two cells by the PDF layout: one row prints a scrambled fragment instead of an amino acid name, and the tyrosine to phenylalanine column is shifted down by one row. The table above restores the standard DNA-codon assignments for the same ten pairs; check it against the amino acid chart in Figure No. 11, which is unaffected."},
        {t:"figure", slot:"m5.1-f12", label:"Figure No. 12", caption:"Congenital diseases. {OT}", describes:"Clinical photographs of congenital anomalies including an abdominal wall defect and an extra digit."},
        {t:"list", items:[
          "**Gastroschisis** {OT}: an abdominal wall defect in which the intestines protrude outside.",
          "**Polydactyly** {OT}: an extra finger, a sixth finger.",
          "**Congenital heart disease** {OT}: a structural heart defect present at birth."
        ]},
        {t:"head", text:"Notes from Batch 2028 {OT}"},
        {t:"case", kind:"question", label:"Question", prompt:"Are familial diseases necessarily genetic? {OT}", answer:"**No.** Sometimes it is due to a **shared environment**, and sometimes due to **epigenetic factors**, which are changes in gene expression without DNA mutation. {OT}"},
        {t:"case", kind:"question", label:"Question", prompt:"Do all genetic diseases have a family history? {OT}", answer:"**No.** Some arise in the first affected family member after exposure to a mutagen; 80% of babies with inherited genetic diseases have no known family history; some are acquired during embryogenesis; and others may be recessive and \"hidden\" in carriers. {OT}"},
        {t:"case", kind:"question", label:"Question", prompt:"Are genetic diseases necessarily congenital? {OT}", answer:"**No.** Congenital means present at birth, and not all genetic diseases show at birth. Some manifest later in life, for example **colour blindness** and **Huntington disease**. {OT}"},
        {t:"head", text:"Nonsense mutation"},
        {t:"list", items:[
          "A **nonsense mutation** is the type of mutation that results in the coding for a ==stop (nonsense) codon==.",
          "Doc Roman: so what happens now in the ribosome? Amino acids are produced, but when they reach this point (`UAA`), production stops. The other codons are not translated because it stopped.",
          "It produces an **incomplete protein**, and the consequence depends on what type of protein it was: a **structural protein** gives you a defective structural protein like collagen; an **enzyme** gives you a defective enzyme; a protein that is part of the cell wall gives you a defective cell wall."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f13", label:"Figure No. 13", caption:"Nonsense mutation.", describes:"An mRNA strand in which a single base change converts an amino acid codon into a STOP codon, truncating the polypeptide."},
          {slot:"m5.1-f14", label:"Figure No. 14", caption:"Nonsense mutation (second).", describes:"Paired DNA sequences, normal above and mutated below, with the changed base highlighted where the premature stop arises."}
        ]},
        {t:"prose", text:"As the trans puts it: these amino acids will be produced, then it will stop, so the other amino acids will no longer be produced."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why is a nonsense mutation usually more damaging than a missense mutation in the same gene?", answer:"Because a missense mutation **exchanges one part** while a nonsense mutation **deletes everything downstream**. A missense protein is full length and often keeps some function: it folds, it reaches its destination, and it may work at reduced efficiency, which is why many missense carriers are mild or silent. A nonsense mutation inserts a stop codon, so translation ends early and the ribosome releases a **truncated** protein that is missing whole functional domains: the active site, the membrane anchor, or the binding region may simply not exist. Such a protein is usually degraded, and the transcript itself is often destroyed by nonsense-mediated decay, so the cell ends up with ==no product at all== rather than a poor one. The practical rule: ask where the stop falls. A stop near the end of the gene can be nearly harmless; a stop near the beginning is effectively a null allele."}
      ]
    },
    {
      id: "m5.1-s4",
      title: "IV. The Four Classes of Genetic Disease",
      blocks: [
        {t:"prose", text:"Doc Roman divides all genetic disease into four classes. The division is by ==what level of the genetic material is damaged==: a whole chromosome, a single gene, many genes plus the environment, or a mutation acquired after conception. Fix this list first, because sections V to XVI of this module are an expansion of it."},
        {t:"table", title:"The four classes of genetic disease", head:["Class","What is wrong","Examples"], rows:[
          ["**Chromosomal disorders**","Numerical **or** structural abnormalities of the chromosomes","Down syndrome, Turner syndrome"],
          ["**Single-gene disorders (monogenic)**","Defects of an individual gene. ==Not detectable by chromosome analysis==","Sickle cell, thalassemia, hemophilia"],
          ["**Complex multigenic disorders**","The combined effect of genetic factors **and** environmental factors","Diabetes mellitus, hypertension, psychiatric diseases, cancer"],
          ["**Somatically acquired mutations**","Mutations arising in somatic cells after conception","Usually the culprit in **malignancies**"]
        ]},
        {t:"list", items:[
          "Doc Roman on chromosomal disorders: the problem is with the **chromosome itself**. Either there is something wrong with it in the structure, or the chromosome has a problem with its **number**, like trisomy (Down syndrome): instead of having only 2 copies of chromosome 21, it has 3 copies. Or the chromosome has a problem with the **structure**: there are two arms, then one arm is lost, and if one arm is lost, then the genetic material in that arm will not be manifested.",
          "On single-gene disorders: gene defects are not detectable by chromosome analysis, because a karyotype only shows the gross shape and count of chromosomes, not the sequence inside a gene.",
          "On somatically acquired mutations: **somatic** refers to muscles, bones, everything except the germ cells."
        ]},
        {t:"key", label:"The one-line test that tells the classes apart {HL}", items:[
          "Would a **karyotype** show it? If yes → chromosomal disorder.",
          "Is it one gene, inherited in a Mendelian ratio? If yes → single-gene disorder.",
          "Does it ==run in families but refuse to follow a Mendelian ratio==, and does lifestyle change the risk? If yes → complex multigenic.",
          "Did it appear in one tissue, in adulthood, with normal parents and normal children? If yes → somatically acquired."
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why can a karyotype diagnose Down syndrome but not sickle cell anemia, when both are genetic diseases present in every cell?", answer:"Because the two are errors at completely different **scales**, and the karyotype only resolves the coarse one. A karyotype is a photograph of condensed metaphase chromosomes stained to about 400 to 800 bands per haploid set, so the smallest thing it can see is a band, which is still **millions of base pairs** wide. Trisomy 21 adds an entire extra chromosome, roughly 47 million base pairs and several hundred genes, so it is visible as an extra object in the spread. Sickle cell anemia is ==a single base substituted in a single codon==, which is about one ten-millionth of the width of one band: on the karyotype the chromosome 11 pair looks perfectly normal. Detecting it needs a method that reads sequence, such as PCR, hemoglobin electrophoresis or direct sequencing. This is exactly what the trans means by \"gene defects are not detectable by chromosome analysis\"."}
      ]
    },
/* M5.1 part c: sections V and VI */
    {
      id: "m5.1-s5",
      title: "V. Transmission Patterns of Single-Gene Disorders",
      blocks: [
        {t:"prose", text:"Single-gene (Mendelian) disorders are transmitted in three patterns: **autosomal dominant**, **autosomal recessive** and **X-linked**. The pattern is decided by two things only: whether the gene sits on an autosome or on the X, and whether one mutant copy is enough to cause disease."},
        {t:"head", text:"Autosomal dominant disorders"},
        {t:"list", items:[
          "Manifested in the **heterozygous state**: one mutant allele is enough.",
          "At least one parent is affected.",
          "**Both males and females** are affected, and both can transmit the condition.",
          "If the affected person marries an unaffected person, their child will have a ==50% chance of having the disease==.",
          "Some persons derive their disorder not from their parents but from **new mutations**, in either the egg or sperm cells of their parents.",
          "Doc Roman: **achondroplasia is autosomal dominant**."
        ]},
        {t:"head", text:"Penetrance and expressivity"},
        {t:"prose", text:"Clinical features can be modified by variations in **penetrance** and **expressivity**. Doc Roman: because not all genetic problems can penetrate the family line, and not everything can be expressed."},
        {t:"table", title:"Penetrance versus expressivity", head:["Term","Question it answers","Reading"], rows:[
          ["**Incomplete penetrance**","*Does the person show the disease at all?*","A proportion of people carrying the mutant gene show **no** phenotype. The gene is there and can still be passed on; it simply did not manifest."],
          ["**Variable expressivity**","*How severely does the person show it?*","The trait is expressed in **everyone** who carries it, but the severity or the set of features differs between individuals."]
        ]},
        {t:"prose", text:"The **biochemical mechanisms** of autosomal dominant disorders depend upon the nature of the mutation and the type of protein affected: either ==reduced production of a protein== or ==production of a dysfunctional or inactive protein==."},
        {t:"figure", slot:"m5.1-f15", label:"Figure No. 15", caption:"Autosomal dominant inheritance pattern.", describes:"A pedigree square showing one affected parent and one unaffected parent, with half the children affected and half unaffected, and both sexes equally involved."},
        {t:"head", text:"Familial hypercholesterolemia as the worked example of autosomal dominance"},
        {t:"prose", text:"Doc Roman's explanation, step by step: the genes for the **LDL receptors** are mutated, resulting in a decreased number of LDL receptors. Since there is a decreased number of receptors, the LDL cannot enter the liver, so what happens is they keep concentrating in the blood, producing **hypercholesterolemia**. Normally, the fats that we eat are taken up by the liver through the LDL receptors; but if you have a problematic gene, the LDL receptors will be decreased, and when they are decreased, your cholesterol will increase."},
        {t:"list", items:[
          "Most commonly caused by mutations in the gene encoding the **receptor for LDL**, resulting in inadequate removal of plasma LDL by the liver.",
          "In familial hypercholesterolemia, a **50% loss of LDL receptors** results in a secondary elevation of cholesterol that in turn predisposes to **atherosclerosis**, which is the main culprit in **ischemic heart disease**."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f16", label:"Figure No. 16", caption:"Familial hypercholesterolemia.", describes:"LDL particles binding receptors on the hepatocyte surface and being internalised, with the mutant pathway blocked so LDL accumulates in plasma."},
          {slot:"m5.1-f17", label:"Figure No. 17", caption:"Familial hypercholesterolemia (second).", describes:"Cholesterol-laden vessels and the hepatic uptake route, showing how failed clearance raises circulating cholesterol."}
        ]},
        {t:"table", title:"Table No. 5 · Autosomal dominant disorders by system", head:["System","Disorders"], rows:[
          ["**Nervous**","Huntington disease; neurofibromatosis; myotonic dystrophy; tuberous sclerosis"],
          ["**Urinary**","Polycystic kidney disease"],
          ["**Gastrointestinal**","Familial polyposis coli"],
          ["**Hematopoietic**","Hereditary spherocytosis; von Willebrand disease"],
          ["**Skeletal**","Marfan syndrome; Ehlers-Danlos syndrome; osteogenesis imperfecta; achondroplasia"],
          ["**Metabolic**","Familial hypercholesterolemia; acute intermittent porphyria"]
        ]},
        {t:"head", text:"Autosomal recessive disorders"},
        {t:"list", items:[
          "Make up the ==largest category of Mendelian disorders==.",
          "Occur when **both alleles** at a given locus are mutated.",
          "Doc: an autosomal recessive condition will not manifest in the presence of a normal (dominant) allele; the individual remains an **unaffected carrier**. The condition will only manifest if an individual inherits two copies of the abnormal recessive allele (**homozygous recessive**).",
          "The trait does not usually affect the **parents** of the affected individual, but **siblings** may show the disease.",
          "Siblings have ==one chance in four== of having the trait.",
          "If a mutant gene occurs with low frequency in the population, there is a strong likelihood of **consanguineous marriage**.",
          "Expression of the defect tends to be **more uniform** than in autosomal dominant disease.",
          "**Complete penetrance is common.**",
          "**Onset is frequently early in life.**",
          "**New mutations are rarely detected clinically.**",
          "==Many of the mutated genes encode enzymes.== {MK}"
        ]},
        {t:"table", title:"Table No. 6 · Autosomal recessive disorders by system", head:["System","Disorders"], rows:[
          ["**Metabolic**","Cystic fibrosis; phenylketonuria; galactosemia; homocystinuria; lysosomal storage disease; alpha-1-antitrypsin deficiency; Wilson disease; hemochromatosis; glycogen storage disease"],
          ["**Hematopoietic**","Sickle cell anemia; thalassemia"],
          ["**Endocrine**","Congenital adrenal hyperplasia"],
          ["**Skeletal**","Ehlers-Danlos syndrome; alkaptonuria"],
          ["**Nervous**","Neurogenic muscular atrophies; Friedreich ataxia; spinal muscular atrophy"]
        ]},
        {t:"ai", title:"Foundation: why dominant disorders hit structural proteins and recessive ones hit enzymes", items:[
          {p:"The trans states both halves separately: autosomal dominant mechanisms involve reduced or dysfunctional protein, and many recessive genes encode enzymes. The link between them is AI-written from standard genetics, because it is the single idea that makes both tables memorable."},
          {h:"It comes down to whether 50% of normal product is enough"},
          {why:[
            {icon:"⚗️", tone:"teal", title:"Enzymes have huge reserve", text:"A heterozygote makes half the normal enzyme and is completely well, so enzyme defects behave recessively.", why:"Enzymes are **catalysts**: one molecule turns over substrate again and again, and most pathways run far below maximum capacity. Halving the amount usually just halves an already excessive rate, so flux through the pathway is unchanged. Only when both alleles fail does product drop and substrate pile up, which is why Tay-Sachs, Gaucher and phenylketonuria are all recessive."},
            {icon:"🏗️", tone:"orange", title:"Structural proteins are used stoichiometrically", text:"A heterozygote for a collagen or fibrillin mutation is clinically affected, so these behave dominantly.", why:"A structural protein is **consumed** in the product: each collagen triple helix needs three chains, each microfibril needs its full complement of fibrillin. Half the normal amount builds half the normal scaffolding, and that is already a weak tissue. This is **haploinsufficiency**."},
            {icon:"☠️", tone:"red", title:"And a bad subunit can poison the good one", text:"Some mutant structural proteins make the heterozygote worse than a simple deletion would.", why:"A mutant chain still assembles into the multimer and then wrecks it, so even the normal chains are wasted. This is the **dominant negative** effect, and it is why Marfan's mutant fibrillin-1 inhibits polymerisation rather than merely being absent."}
          ]},
          {trick:"If the protein is a **worker** (enzyme), expect recessive. If the protein is a **brick** (collagen, fibrillin, spectrin, dystrophin), expect dominant. The exceptions are the ones worth memorising, not the rule."}
        ]},
        {t:"head", text:"X-linked disorders"},
        {t:"list", items:[
          "==All sex-linked disorders are X-linked, and almost all are recessive.== {MK}",
          "Males with mutations affecting Y-linked genes are usually **infertile**, and hence there is **no Y-linked inheritance**. Doc: why? Because they do not survive; usually they are infertile rather.",
          "Mutant genes on the X do not have corresponding alleles on the Y. Thus the male is said to be **hemizygous**: he has only one copy of each X gene, with nothing to mask it.",
          "An affected male does not transmit the disorder to his sons, but ==all his daughters are carriers==.",
          "Sons of heterozygous (carrier) women have a 50% chance of receiving the mutant gene.",
          "Heterozygous females usually do not express the full phenotypic change because of the paired normal allele."
        ]},
        {t:"key", label:"Doc on why the males are the ones affected {HL}", items:[
          "Recall: Queen Victoria.",
          "Notice that it is the **males** that are usually affected; the females are usually **carriers**.",
          "In X-linked recessive conditions, males are primarily affected while females are usually unaffected carriers. This is because females have two X chromosomes (XX); if one X carries the mutated gene, the other normal X chromosome compensates for it.",
          "However, if a son inherits the defective X chromosome from his mother (and a Y chromosome from his father), he will manifest the condition, because he lacks a second X chromosome to compensate."
        ]},
        {t:"figure", slot:"m5.1-f18", label:"Figure No. 18", caption:"Hemizygous, homozygous and heterozygous.", describes:"Three chromosome pairs stacked vertically: a single X with a Y labelled hemizygous, two identical alleles labelled homozygous, and two different alleles labelled heterozygous."},
        {t:"figure", slot:"m5.1-f19", label:"Figure No. 19", caption:"Autosomal dominant and autosomal recessive compared.", describes:"Two pedigree panels side by side; the dominant panel shows one affected parent and two of four children affected, the recessive panel shows two carrier parents with one of four affected and two carriers."},
        {t:"table", title:"Table No. 7 · AI-generated table summary of Figure No. 19, as printed in the trans", head:["Feature","Autosomal dominant","Autosomal recessive"], rows:[
          ["**Parental status**","One affected parent (father); one unaffected parent (mother)","Both parents are carriers (carrier father, carrier mother)"],
          ["**Visual representation of affected individuals**","Solid purple body. Chromosomes show one mutated allele (dark purple band)","Solid purple body. Chromosomes show two mutated alleles (two dark purple bands)"],
          ["**Carrier state present?**","**No.** Individuals are either fully affected or entirely unaffected","**Yes.** Individuals with one normal and one mutated allele are carriers (half purple, half orange bodies)"],
          ["**Offspring outcomes**","2 of 4 are affected children; 2 of 4 are unaffected children","1 of 4 is an affected child; 2 of 4 are carrier children; 1 of 4 is an unaffected child"],
          ["**Inferred probability per pregnancy**","**50% affected**, 50% unaffected","**25% affected**, 50% carrier, 25% unaffected"]
        ]},
        {t:"table", title:"Table No. 8 · X-linked disorders by system", head:["System","Disorders"], rows:[
          ["**Musculoskeletal**","Duchenne muscular dystrophy"],
          ["**Blood**","Hemophilia A and B; chronic granulomatous disease; glucose-6-phosphate dehydrogenase deficiency"],
          ["**Immune**","Agammaglobulinemia; Wiskott-Aldrich syndrome"],
          ["**Metabolic**","Diabetes insipidus; Lesch-Nyhan syndrome"],
          ["**Nervous**","Fragile X syndrome"]
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why can an affected father never pass an X-linked recessive disease to his son, but always passes the gene to every daughter?", answer:"Because of ==which sex chromosome each child must receive from him==. A father has one X and one Y. A son is a son precisely because he received the **Y** from his father; the X he carries came from his mother, so the father's mutant X was never in that child. A daughter is a daughter precisely because she received the father's **X**, and he has only the one mutant X to give, so **every** daughter receives it. She also receives a normal X from her unaffected mother, so she is heterozygous: an unaffected **carrier**. This is why X-linked recessive pedigrees look like they skip generations and move diagonally. The disease appears in the maternal grandfather, vanishes in the daughters, and reappears in half of the grandsons, which is exactly the shape of Queen Victoria's hemophilia pedigree in Figure No. 2."}
      ]
    },
    {
      id: "m5.1-s6",
      title: "VI. Biochemical and Molecular Basis of Single-Gene Disorders",
      blocks: [
        {t:"prose", text:"Genetic defects may lead to the formation of an **abnormal protein** or a reduction in the output of a gene product. The trans then classifies all Mendelian disease by ==what kind of protein was hit==, which is the organising idea for sections VII to X."},
        {t:"list", items:[
          "**Enzyme defects** and their consequences.",
          "**Defects in membrane receptors and transport systems.**",
          "Alteration in structure, function, or quantity of non-enzyme protein.",
          "**Mutations resulting in unusual reactions to drugs.**",
          "Defects themselves come in two kinds: **numerical and structural**."
        ]},
        {t:"key", label:"Doc's analogy: the road that turns to potholes {HL}", items:[
          "Consider a newly paved road that deteriorates into potholes within a few months. While the original architectural blueprint called for a precise ratio, for example two parts cement to two parts sand, a deviation during production resulted in a weaker mixture, say one part cement to three parts sand, causing structural failure.",
          "This serves as an analogy for single-gene (Mendelian) disorders. A defect or mutation in the DNA sequence acts like a compromised recipe, leading to the synthesis of a defective or nonfunctional protein that fails to perform its normal biological role."
        ]},
        {t:"head", text:"Enzyme defects"},
        {t:"list", items:[
          "May result in an enzyme with **reduced activity** or a **reduced amount** of normal enzyme, producing a ==metabolic block==.",
          "Doc's one-liner: ==defect in gene = defect in enzyme==.",
          "An enzyme defect can lead to a metabolic block and a **decreased amount of end product** that may be necessary for normal function.",
          "It can also cause **failure to inactivate a tissue-damaging substrate**. Example: **α1-antitrypsin deficiency**, where the body is unable to inactivate **neutrophil elastase** in the lungs, leading to destruction of elastin in the walls of lung alveoli → ==pulmonary emphysema=="
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f20", label:"Figure No. 20", caption:"Enzyme defects.", describes:"A three-box pathway, substrate to intermediate to product, with the enzyme step marked as the point of failure."},
          {slot:"m5.1-f21", label:"Figure No. 21", caption:"Normal and deficient lysosome.", describes:"Side by side lysosomes: the normal one degrades a complex substrate into small products, the deficient one accumulates undegraded substrate as storage material."}
        ]},
        {t:"prose", text:"The trans explains the lysosomal version in full: when a complex substrate enters the cell, it is broken down by enzymes inside the lysosomes into smaller, usable components. However, if a lysosomal enzyme is defective, the substrate cannot be degraded and begins to accumulate. For example, a deficiency in a lipid-degrading enzyme such as a lipase prevents the breakdown of fats, leading to an abnormal accumulation of lipids inside the cell."},
        {t:"head", text:"Albinism: the end-product deficiency pattern"},
        {t:"figrow", figs:[
          {slot:"m5.1-f22", label:"Figure No. 22", caption:"Albinism.", describes:"A blocked arrow from tyrosine to melanin labelled tyrosinase, beside a photograph of a person with oculocutaneous albinism."},
          {slot:"m5.1-f23", label:"Figure No. 23", caption:"Enzyme defects: end-product deficiency.", describes:"A vertical pathway from tyrosine through L-DOPA to melanin, with tyrosinase marked deficient in albinism at both steps."}
        ]},
        {t:"prose", text:"An enzyme defect causing a pathway block may result in a decreased amount of a key end product. For example, a deficiency of **melanin** may result from lack of **tyrosinase**, which is necessary for the biosynthesis of melanin from its precursor, **tyrosine**, resulting in the clinical condition called **albinism**. {BK}"},
        {t:"head", text:"Defects in receptors and transport systems"},
        {t:"figure", slot:"m5.1-f24", label:"Figure No. 24", caption:"Cystic fibrosis.", describes:"Lungs with thick sticky mucus blocking the airway, the pancreas and bile ducts similarly blocked, and chromosome 7 marked with the CFTR gene locus."},
        {t:"list", items:[
          "In **cystic fibrosis** the transport system for **chloride and bicarbonate ions** in exocrine glands, sweat ducts, lungs and pancreas is defective. By complex mechanisms, impaired anion transport leads to serious injury of the **lungs and pancreas**. {BK}",
          "The gene is located on **chromosome 7**.",
          "A genetic defect in a **receptor-mediated transport system** is exemplified by **familial hypercholesterolemia (FH)**, in which reduced synthesis or function of LDL receptors leads to defective transport of LDL into the cells and secondarily to excessive cholesterol synthesis by complex intermediary mechanisms."
        ]},
        {t:"head", text:"Alterations in structure, function or quantity of non-enzyme proteins"},
        {t:"list", items:[
          "Results in defects in the structure of molecules, for example the **globin molecule** (the **hemoglobinopathies**).",
          "Other proteins can be affected: **collagen**, **spectrin**, **dystrophin** (osteogenesis imperfecta)."
        ]},
        {t:"figure", slot:"m5.1-f25", label:"Figure No. 25", caption:"Osteogenesis imperfecta.", describes:"A clinical photograph of an affected infant beside a radiograph showing multiple fractures and markedly deformed, under-mineralised long bones."},
        {t:"head", text:"Adverse reaction to drugs"},
        {t:"list", items:[
          "This is the domain of **pharmacogenetics**: inherited variation that changes how a person responds to a drug.",
          "A patient with **G6PD deficiency**, when given the antimalarial drug **primaquine**, produces ==severe hemolytic anemia=="
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does the same enzyme deficiency, G6PD, cause no symptoms for years and then sudden hemolysis the day a drug is started?", answer:"Because G6PD does not run the red cell's day-to-day metabolism; it runs its **emergency antioxidant supply**, and that is only tested under stress. G6PD is the first and rate-limiting enzyme of the hexose monophosphate shunt, and its product **NADPH** is what regenerates **reduced glutathione**, the molecule that mops up oxidant free radicals. At rest, a deficient red cell produces just enough NADPH to keep up, so the person is completely well and the deficiency is invisible. Primaquine, sulfonamides, nitrofurantoin, fava beans and the oxidant stress of infection all suddenly multiply the free radical load. The deficient cell cannot regenerate glutathione fast enough; hemoglobin is oxidised and precipitates as **Heinz bodies**, the membrane is damaged, and the spleen removes the cells, producing acute intravascular and extravascular hemolysis. This is the general shape of pharmacogenetics: the mutation sets a **reserve**, and the drug is what calls on it."}
      ]
    },
/* M5.1 part d: sections VII and VIII */
    {
      id: "m5.1-s7",
      title: "VII. Disorders of Structural Proteins: Marfan and Ehlers-Danlos",
      blocks: [
        {t:"head", text:"Marfan syndrome"},
        {t:"list", items:[
          "A **disorder of connective tissues**, manifested principally by changes in the skeleton, eyes and cardiovascular system.",
          "Frequency: **1 in 5,000**.",
          "**70% to 85%** are familial and transmitted by **autosomal dominant** inheritance.",
          "**Pathogenesis**: an inherited defect in an extracellular glycoprotein called ==fibrillin-1==."
        ]},
        {t:"prose", text:"**Fibrillin** is the major component of **microfibrils** in the extracellular matrix. These fibrils provide the **scaffolding** on which **tropoelastin** is deposited to form elastic fibres. The **aorta, ligaments, and circumferential ciliary zonules** that support the eye lens are prominently affected in Marfan syndrome, because all three are tissues in which that scaffolding carries load."},
        {t:"list", items:[
          "Fibrillin occurs in two homologous forms, **fibrillin-1** and **fibrillin-2**, encoded by two separate genes, **FBN1** and **FBN2**, mapped on chromosomes ==15q21.1 and 5q23.31==.",
          "Mutations of **FBN1** underlie Marfan syndrome. Mutations of the related **FBN2** gene are less common, and give rise to **congenital contractural arachnodactyly**, an autosomal dominant disorder characterized by skeletal abnormalities. {BK}"
        ]},
        {t:"head", text:"Two mechanisms of clinical manifestation"},
        {t:"table", title:"How one fibrillin defect produces the Marfan phenotype", head:["Mechanism","What follows"], rows:[
          ["**Loss of structural support** in microfibril-rich connective tissue","The scaffolding for elastic fibres is weakened wherever load is carried: aorta, ligaments, ciliary zonules"],
          ["**Excessive activation of TGF-β signaling**","Loss of microfibrils gives rise to abnormal and excessive activation of **TGF-β**, since normal microfibrils **sequester** this cytokine. {BK} Excessive TGF-β signaling has a deleterious effect on **vascular smooth muscle development**, and also increases the activity of **metalloproteases** → ==loss of extracellular matrix=="]
        ]},
        {t:"figure", slot:"m5.1-f26", label:"Figure No. 26", caption:"Marfan syndrome pathogenesis.", describes:"Two panels: normal fibrillin-1 forms microfibrils that sequester TGF-beta, giving stable connective tissue; mutated fibrillin-1 inhibits polymerization and reduces fibrillin content, releasing TGF-beta, upregulating MMP genes and degrading the extracellular matrix."},
        {t:"head", text:"Clinical features, as Doc lists them"},
        {t:"list", items:[
          "Unusually **tall** with exceptionally **long extremities**.",
          "Ligaments in the hands and feet are **lax**.",
          "The thumb can be hyperextended back to the wrist.",
          "The head is **dolichocephalic** (long-headed) with bossing of the frontal eminence and a prominent supraorbital ridge.",
          "**Kyphosis, scoliosis or slipping of vertebrae** may occur.",
          "**Ocular change**: bilateral subluxation or dislocation of the lens, called ectopia lentis.",
          "**Cardiovascular lesions**: the most life-threatening feature. Mitral valve prolapse and dilation of the ascending aorta.",
          "The majority of deaths are caused by rupture or aortic dissection. {MK}"
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f27", label:"Figure No. 27", caption:"Marfan syndrome.", describes:"A patient with the Marfan habitus, with arm span exceeding height and disproportionately long limbs and digits."},
          {slot:"m5.1-f28", label:"Figure No. 28", caption:"Ectopia lentis.", describes:"A dilated eye examination showing the lens subluxated out of its normal central position, with the zonular fibres stretched on one side."}
        ]},
        {t:"ai", title:"Foundation: why the aorta kills in Marfan but the long fingers do not", items:[
          {p:"The trans gives the features and tells you the deaths come from the aorta; this expansion is AI-written to join the fibrillin defect to that specific lethal lesion."},
          {h:"Follow the pressure"},
          {why:[
            {icon:"💓", tone:"red", title:"The ascending aorta takes the highest pulsatile load in the body", text:"Every systole, the full stroke volume strikes the aortic root at the greatest pressure anywhere in the circulation.", why:"The aortic media resists that load through **elastic lamellae**, which are elastin deposited onto a fibrillin microfibril scaffold. Where the scaffold is defective, the lamellae fragment under repeated stress. Fingers and ligaments carry a fraction of that load, so laxity there is a cosmetic and orthopaedic problem, not a lethal one."},
            {icon:"🧪", tone:"orange", title:"TGF-β then dismantles what is left", text:"The weakened wall is not merely passive; it is actively degraded.", why:"Free TGF-β upregulates **matrix metalloproteases**, which cleave the remaining elastin and collagen. The media loses smooth muscle and fills with mucoid material, the lesion called **cystic medial degeneration**. The wall gets both weaker and thinner over the same years."},
            {icon:"💥", tone:"violet", title:"Weak media plus high pressure equals dissection", text:"Blood splits into the diseased media and strips it longitudinally, or the dilated root simply ruptures.", why:"Once the wall is degraded, the intimal surface tears, and arterial pressure drives blood into the plane between layers. Dissection into the pericardium gives tamponade, which is why this is the single most common cause of death in Marfan syndrome."}
          ]},
          {imp:"This also explains why Marfan patients are followed with **serial echocardiography of the aortic root** and are given beta-blockers or losartan: the whole management plan targets the one lesion that is lethal."}
        ]},
        {t:"head", text:"Ehlers-Danlos syndrome"},
        {t:"list", items:[
          "A defect in the synthesis or structure of fibrillar collagen.",
          "The mode of inheritance ==encompasses all three Mendelian patterns==: it can be autosomal dominant, autosomal recessive, or X-linked.",
          "Tissues rich in **collagen** are frequently involved: **skin, ligaments and joints**.",
          "Abnormal collagen forms **lack tensile strength**.",
          "**Six variants** have been recognized."
        ]},
        {t:"table", title:"Table No. 9 · Six variants of Ehlers-Danlos syndrome", head:["EDS type","Clinical findings","Inheritance","Gene defect"], rows:[
          ["**Classical** (Type I/II)","Hyperextensible skin, widened atrophic scars, easy bruising, generalized joint hypermobility, recurrent dislocations","Autosomal dominant","*COL5A1*, *COL5A2* (occasionally *COL1A1*) → defective **Type V collagen**"],
          ["**Hypermobile** (Type III)","Generalized joint hypermobility, recurrent sprains and dislocations, chronic joint pain, mild skin involvement","Autosomal dominant","Unknown in most patients"],
          ["**Vascular** (Type IV)","Thin translucent skin, easy bruising, arterial rupture, intestinal rupture, uterine rupture","Autosomal dominant","*COL3A1* (occasionally *COL1A1*) → defective **Type III collagen**"],
          ["**Kyphoscoliotic** (Type VI)","Severe hypotonia at birth, progressive kyphoscoliosis, joint laxity, fragile sclera, ocular rupture","Autosomal recessive","*PLOD1* (or *FKBP14*) → defective **collagen cross-linking**"],
          ["**Arthrochalasia** (Type VIIA/B)","Severe congenital hip dislocation, marked generalized joint hypermobility, recurrent dislocations, hyperextensible skin","Autosomal dominant","*COL1A1*, *COL1A2* → abnormal **Type I collagen**"],
          ["**Dermatosparaxis** (Type VIIC)","Extreme skin fragility, redundant or sagging skin, severe bruising, delayed wound healing, large hernias","Autosomal recessive","*ADAMTS2* → defective processing of **Type I procollagen**"]
        ]},
        {t:"head", text:"Clinical features of Ehlers-Danlos"},
        {t:"list", items:[
          "The **skin is hyperextensible**.",
          "The **joints are hypermobile**, similar to Marfan except with a different abnormal protein. Patients are predisposed to **joint dislocation**, and the skin is vulnerable to trauma.",
          "It may lead to serious internal complications and **rupture of the colon, large arteries, cornea**, and renal detachment."
        ]},
        {t:"figure", slot:"m5.1-f29", label:"Figure No. 29", caption:"Inheritance percentage.", describes:"A row of figures illustrating the 50 percent transmission risk from one affected parent in an autosomal dominant condition."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why do Marfan and Ehlers-Danlos look so alike at the bedside, with tall lax patients and dislocating joints, yet kill in different ways?", answer:"Because they damage two different fibres in the same connective tissue, and each fibre has a different job. Marfan hits **fibrillin-1**, the scaffold for **elastic** fibres, so the organs that fail are the ones that must stretch and recoil under pulsatile load: the **ascending aorta** (dissection) and the ciliary zonules holding the lens (ectopia lentis). Ehlers-Danlos hits **collagen**, the fibre that provides ==tensile strength==, so the organs that fail are the ones that must resist being pulled apart: skin that tears, joints that dislocate, and in the vascular (Type IV) form, the ==arteries, bowel and uterus that rupture==. The shared features (laxity, hypermobility) come from both fibres running through the same ligaments. The lethal features separate cleanly: Marfan dissects, vascular EDS ruptures. Knowing which protein is defective also tells you which type is dominant and which is recessive, since collagen and fibrillin are both structural proteins used stoichiometrically."}
      ]
    },
    {
      id: "m5.1-s8",
      title: "VIII. Familial Hypercholesterolemia: a Receptor Disease in Depth",
      blocks: [
        {t:"list", items:[
          "An **autosomal dominant** disorder.",
          "Most commonly caused by LDL receptor (*LDLR*) gene mutations, resulting in reduced hepatic clearance of LDL and elevated plasma cholesterol (approximately **85% of cases**).",
          "Untreated, FH leads to **early heart attacks and heart disease**.",
          "People with FH have a high amount of LDL, or \"bad cholesterol\", due to a mutation in one of the genes that controls the way cholesterol is cleared by the body.",
          "A **\"receptor disease\"**: a mutation in the gene encoding the receptor for LDL.",
          "**Loss of feedback control.**",
          "Elevated levels of cholesterol **induce premature atherosclerosis**, leading to a greatly increased risk of **myocardial infarction**.",
          "The gene is located on **chromosome 19**, and the defective gene can pass to the next generation.",
          "One of the most frequently occurring Mendelian disorders.",
          "Produces ==tendinous xanthomas and premature atherosclerosis=="
        ]},
        {t:"table", title:"Gene dose in familial hypercholesterolemia", head:["Genotype","LDL receptors","Consequence"], rows:[
          ["**Heterozygote**","Possess only `50%` of the normal number of high-affinity LDL receptors","Secondary elevation of cholesterol; premature atherosclerosis in adult life"],
          ["**Homozygote**","Virtually **no** normal LDL receptors","Far more severe; myocardial infarction can occur in childhood"]
        ]},
        {t:"prose", text:"More than **900 mutations** involving the LDL receptor gene have been described, involving **insertions, deletions, missense and nonsense** mutations. They sort into five classes by which step of the receptor's life cycle they break."},
        {t:"table", title:"Table No. 10 · The five classes of LDL receptor mutation", head:["Class","Step that fails"], rows:[
          ["**Class I**","Relatively uncommon. Complete failure of LDL receptor synthesis; no receptor protein is produced"],
          ["**Class II**","Fairly common. Receptor proteins **accumulate in the endoplasmic reticulum** due to folding defects and cannot be transported to the Golgi apparatus"],
          ["**Class III**","Receptors reach the cell surface but are unable to bind LDL particles, because of defective ligand-binding function"],
          ["**Class IV**","Receptors bind LDL normally but cannot be internalized into clathrin-coated pits, preventing endocytosis"],
          ["**Class V**","Receptors bind and internalize LDL normally but **fail to dissociate from LDL in endosomes**, preventing receptor recycling back to the cell surface"]
        ]},
        {t:"flow", label:"Diagram 1", title:"The normal LDL receptor cycle, and where each class breaks it", nodes:[
          {t:"Synthesis in the ER", sub:"Class I: no protein made at all"},
          {t:"Folding and transport to the Golgi", sub:"Class II: misfolded, trapped in the ER"},
          {t:"Insertion into the cell surface", sub:"Reaches the membrane from Class III onward"},
          {t:"Binding of the LDL particle", sub:"Class III: receptor present but cannot bind"},
          {t:"Internalization via clathrin-coated pit", sub:"Class IV: binds but cannot be taken in"},
          {t:"Release of LDL in the endosome", sub:"Class V: cannot let go, so it is not recycled"},
          {t:"Receptor returns to the surface", sub:"Only an intact cycle keeps plasma LDL low"}
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f30", label:"Figure No. 30", caption:"Disease pattern of familial hypercholesterolemia.", describes:"A pedigree showing affected individuals across successive generations in both sexes, the pattern expected of an autosomal dominant trait."},
          {slot:"m5.1-f31", label:"Figure No. 31", caption:"Chromosome involved.", describes:"An ideogram of chromosome 19, the location of the LDL receptor gene."}
        ]},
        {t:"figure", slot:"m5.1-f32", label:"Figure No. 32", caption:"LDL receptor.", describes:"The LDL receptor cycle: receptor binding LDL at a coated pit, endocytosis, release of cholesterol in the endosome, and recycling of the receptor to the surface, with feedback on cholesterol synthesis."},
        {t:"figrow", figs:[
          {slot:"m5.1-f33", label:"Figure No. 33", caption:"Xanthomas.", describes:"Yellowish nodular cholesterol deposits over the extensor tendons of the hands."},
          {slot:"m5.1-f34", label:"Figure No. 34", caption:"Manifestation in the vessels.", describes:"A cut artery showing a yellow lipid-rich atheromatous plaque narrowing the lumen."}
        ]},
        {t:"prose", text:"**Treatment**: **statins** suppress intracellular cholesterol synthesis by inhibiting the enzyme **HMG CoA reductase**, which leads to greater synthesis of LDL receptors"},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does a statin, which blocks cholesterol *synthesis*, lower plasma LDL in a disease whose problem is cholesterol *clearance*?", answer:"Because of the ==feedback loop the trans calls \"loss of feedback control\"==. The hepatocyte does not measure plasma cholesterol; it measures **its own intracellular** cholesterol, and it uses that reading to decide how many LDL receptors to put on its surface. A statin inhibits **HMG CoA reductase**, the rate-limiting enzyme of endogenous synthesis, so intracellular cholesterol falls. The cell reads this as scarcity and responds by **upregulating transcription of the LDL receptor gene**, inserting more receptors into the membrane. In a heterozygote the normal allele is intact, so those extra receptors are functional, and they pull LDL out of the plasma. In other words the statin does not fix the mutation; it exploits the surviving half of the pathway. This is also why a **homozygote responds poorly**: with virtually no normal receptor gene to upregulate, there is nothing for the feedback signal to act on, and such patients need LDL apheresis or therapies that work independently of the receptor."}
      ]
    },
/* M5.1 part e: sections IX and X */
    {
      id: "m5.1-s9",
      title: "IX. Lysosomal Storage Diseases",
      blocks: [
        {t:"head", text:"The lysosome and why its enzymes matter"},
        {t:"list", items:[
          "Lysosomes are the ==\"intracellular digestive tract\"==.",
          "Enzymes are synthesized in the **endoplasmic reticulum** and transported to the **Golgi apparatus**.",
          "Enzymes **catalyze the breakdown of complex macromolecules**.",
          "**Primary accumulation**: catabolism of the substrate of the missing enzyme remains incomplete, leading to its accumulation.",
          "**Secondary accumulation**: impaired **autophagy** gives rise to accumulation of **dysfunctional mitochondria**, which can trigger generation of **free radicals** and **apoptosis**."
        ]},
        {t:"table", title:"Table No. 11 · Lysosomal storage diseases", head:["Disease","Enzyme deficiency","Metabolite accumulation"], rows:[
          ["**Glycogenosis**","Type 2: Pompe disease","Glycogen"],
          ["**Sphingolipidoses**","GM₁ ganglioside beta-galactosidase","GM₁ ganglioside"],
          ["**Sulfatidoses**, e.g. Niemann-Pick disease","Sphingomyelinase","Sphingomyelin"],
          ["**Mucopolysaccharidoses**","Alpha-L-iduronidase","Dermatan sulfate, heparan sulfate"],
          ["**Mucolipidoses**","Enzymes needed for the formation of the mannose-6-phosphate recognition marker","Mucopolysaccharide"],
          ["**Fucosidosis**","Alpha fucosidase","Fucose-containing sphingolipids"]
        ]},
        {t:"head", text:"Tay-Sachs disease (GM2 gangliosidosis: hexosaminidase α-subunit deficiency)"},
        {t:"list", items:[
          "A group of **three** lysosomal storage diseases caused by the inability to catabolize GM2 gangliosides: Tay-Sachs disease, Sandhoff disease, and GM2 gangliosidosis variant AB.",
          "Neurons are **ballooned** with cytoplasmic vacuoles, which are distended lysosomes filled with gangliosides."
        ]},
        {t:"table", title:"Table No. 12 · TAYSACHS, the trans's mnemonic for Tay-Sachs disease", head:["Letter","Stands for"], rows:[
          ["**T**","**T**esting recommended"],
          ["**A**","**A**utosomal recessive"],
          ["**Y**","**Y**oung death (under 4 years)"],
          ["**S**","**S**pot in macula (cherry red spot)"],
          ["**A**","**A**shkenazi Jews"],
          ["**C**","**C**NS degeneration"],
          ["**H**","**H**exosaminidase A deficiency"],
          ["**S**","**S**torage diseases"]
        ]},
        {t:"prose", text:"**Ganglion cells in the retina** are swollen with GM2 ganglioside, which is what produces the ==cherry red spot=="},
        {t:"figrow", figs:[
          {slot:"m5.1-f35", label:"Figure No. 35", caption:"Tay-Sachs disease.", describes:"Histology of cortex showing neurons distended by cytoplasmic vacuoles, the swollen lysosomes filled with stored ganglioside."},
          {slot:"m5.1-f36", label:"Figure No. 36", caption:"Cherry red spot.", describes:"A fundus photograph showing a pale, opacified macula with a central red spot where the thin fovea reveals the underlying choroidal circulation."}
        ]},
        {t:"list", items:[
          "Affected infants appear **normal at birth** but begin to manifest signs and symptoms at about age **6 months**.",
          "**Motor and mental deterioration.**",
          "**Muscular flaccidity, blindness and dementia.**",
          "Complete vegetative state in 1 or 2 years, followed by ==death at age 2 to 3=="
        ]},
        {t:"figure", slot:"m5.1-f37", label:"Figure No. 37", caption:"Hypotonia.", describes:"An infant with decreased muscle tone, held in ventral suspension and draping limply over the examiner's hand."},
        {t:"ai", title:"Foundation: why the cherry red spot is red, and why it recurs in several storage diseases", items:[
          {p:"The trans names the cherry red spot in both Tay-Sachs and Niemann-Pick but does not explain its optics. This is AI-written from standard ophthalmology, because the sign is a classic examination item."},
          {h:"The spot is not a lesion; it is the only part of the retina that is still normal"},
          {why:[
            {icon:"👁️", tone:"teal", title:"Storage material opacifies the retina", text:"The ganglion cell layer swells with undegraded lipid and turns the retina whitish and opaque.", why:"The retinal ganglion cells are among the most metabolically active neurons in the body and are packed with lysosomes. As they accumulate GM2 ganglioside or sphingomyelin, they scatter light instead of transmitting it, so the whole posterior pole looks pale."},
            {icon:"🔴", tone:"red", title:"The fovea has no ganglion cells to swell", text:"At the very centre the retina is thinnest, so nothing there can store lipid.", why:"The fovea is a pit from which the inner retinal layers are displaced aside to let light reach the cones directly. With no ganglion cell layer, there is no storage, no opacity, and the **red choroidal circulation underneath shows straight through**."},
            {icon:"🍒", tone:"violet", title:"Contrast creates the sign", text:"A red centre against a white surround looks like a cherry on a pale background.", why:"The appearance is pure contrast, which is why it is seen in **any** disease that opacifies the inner retina: Tay-Sachs, Sandhoff, Niemann-Pick A, GM1 gangliosidosis, and also **central retinal artery occlusion**, where the opacity is ischaemic oedema rather than storage."}
          ]},
          {trick:"Cherry red spot plus **hepatosplenomegaly** points to Niemann-Pick; cherry red spot with a **normal-sized liver and spleen** points to Tay-Sachs. The trans makes this contrast available by giving organomegaly for Niemann-Pick and none for Tay-Sachs."}
        ]},
        {t:"head", text:"Niemann-Pick disease types A and B"},
        {t:"list", items:[
          "**Lysosomal accumulation of sphingomyelin** due to inherited deficiency of **sphingomyelinase**.",
          "**Type A**: extensive **neurologic involvement**.",
          "**Type B**: **organomegaly but no CNS involvement**."
        ]},
        {t:"prose", text:"**Symptoms of Niemann-Pick disease Type A**: enlarged liver and spleen, or swelling in the abdomen, by around **3 months**, which may progress with age; feeding problems and failure to thrive; frequent respiratory infections; a **red spot in the eye** (a macular cherry-red spot); and irritability."},
        {t:"figure", slot:"m5.1-f38", label:"Figure No. 38", caption:"Niemann-Pick disease.", describes:"A pathway diagram: ceramide plus choline forms sphingomyelin, whose degradation by sphingomyelinase is blocked in Niemann-Pick A and B, so ceramide and phosphorylcholine are not produced."},
        {t:"head", text:"Niemann-Pick disease type C"},
        {t:"list", items:[
          "==More common than Types A and B combined.==",
          "Mutations in two related genes: **NPC1 (95%)** and **NPC2**.",
          "Due to a **primary defect in non-enzymatic lipid transport**, which is what separates it mechanistically from types A and B.",
          "May present as **hydrops fetalis, stillbirth, neonatal hepatitis**, or progressive neurologic damage."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f39", label:"Figure No. 39", caption:"Skipped by Doc in the lecture.", describes:"A comparison chart of Niemann-Pick disease subtypes, which the lecturer passed over."},
          {slot:"m5.1-f40", label:"Figure No. 40", caption:"Vertical supranuclear gaze palsy.", describes:"Paired photographs of a patient's eyes attempting upgaze and downgaze, showing failure of vertical eye movement with preserved horizontal movement."}
        ]},
        {t:"note", label:"Source note", text:"The trans labels Figure No. 39 \"(skipped by doc)\". It is kept here with its original number so the figure numbering continues to match the trans."},
        {t:"head", text:"Gaucher disease"},
        {t:"list", items:[
          "**Autosomal recessive.**",
          "Mutations in the gene encoding **glucocerebrosidase**.",
          "**Glucocerebroside accumulates principally in phagocytes.**",
          "==The most common lysosomal disorder.==",
          "Pathology is not only due to the burden of storage material but also to **activation of macrophages**, with consequent secretion of cytokines, for example **IL-1, IL-6 and tumor necrosis factor (TNF)**."
        ]},
        {t:"table", title:"The three clinical subtypes of Gaucher disease", head:["Type","Name","Key features"], rows:[
          ["**Type I**","Chronic non-neuronopathic form","Most common. Does not involve the brain. Splenic and skeletal involvement dominate. Classically in Jews of European stock"],
          ["**Type II**","Acute neuronopathic Gaucher disease","**No predilection for Jews.** Progressive **CNS involvement** leading to death at an early age. Symptoms: strabismus, retroflexion of the neck, cortical thumbs, visceromegaly, failure to thrive, cachexia"],
          ["**Type III**","Intermediate form","Systemic involvement of Type I **but** with progressive CNS disease that usually begins in **adolescence or early adulthood**"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f41", label:"Figure No. 41", caption:"Gaucher disease.", describes:"A whole-body diagram marking the organs involved: bone marrow and skeleton, liver, spleen, lungs and in the neuronopathic forms the brain."},
          {slot:"m5.1-f42", label:"Figure No. 42", caption:"Type II Gaucher disease.", describes:"A child with the acute neuronopathic form showing retroflexion of the neck and marked visceromegaly."}
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f43", label:"Figure No. 43", caption:"Types of Gaucher disease as a phenotypic continuum.", describes:"A horizontal gradient from Type 1 through Type 3 to Type 2, with asymptomatic and skeletal disease at one end and hydrops fetalis and congenital ichthyosis at the other, and neurologic manifestations increasing across it."},
          {slot:"m5.1-f44", label:"Figure No. 44", caption:"Type II Gaucher cells.", describes:"Bone marrow histology showing large distended macrophages with abundant pale cytoplasm of fibrillary, crumpled-tissue-paper texture."}
        ]},
        {t:"list", items:[
          "**Gaucher cells** are ==distended phagocytic cells==.",
          "Found in spleen, liver, bone marrow, lymph nodes, tonsils, thymus and Peyer's patches.",
          "With a **fibrillary type of cytoplasm**, classically likened to crumpled tissue paper."
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does a lysosomal enzyme deficiency produce such wildly different diseases, from a demented infant to a splenomegalic adult?", answer:"Because the clinical picture is set by ==which cell type normally handles the most of that particular substrate==, not by the fact that a lysosome is involved. Three variables decide it. First, the **substrate's distribution**: GM2 ganglioside is a neuronal membrane lipid, so hexosaminidase A deficiency is a brain disease and Tay-Sachs infants deteriorate neurologically. Glucocerebroside comes mainly from the turnover of senescent blood cell membranes, which happens in macrophages, so Gaucher disease is a disease of the spleen, liver and marrow. Second, the **residual enzyme activity**: a mutation leaving a few per cent of function shifts the same gene from the lethal infantile form to an adult one, which is exactly what produces Gaucher types I, II and III as a continuum rather than three separate diseases. Third, the **secondary response**: in Gaucher, loaded macrophages secrete IL-1, IL-6 and TNF, so some of the damage is inflammatory rather than mechanical. The general rule to carry into exams: substrate tells you the organ, residual activity tells you the age of onset."}
      ]
    },
    {
      id: "m5.1-s10",
      title: "X. Mucopolysaccharidoses and Glycogen Storage Diseases",
      blocks: [
        {t:"head", text:"Mucopolysaccharidoses (MPS)"},
        {t:"list", items:[
          "Deficiencies of enzymes involved in the degradation of mucopolysaccharides (glycosaminoglycans).",
          "These are abundant in the ground matrix of connective tissues: dermatan sulfate, heparan sulfate, keratan sulfate and **chondroitin sulfate**."
        ]},
        {t:"figure", slot:"m5.1-f45", label:"Figure No. 45", caption:"The mucopolysaccharidoses.", describes:"A reference table listing each MPS number with its eponym, the glycosaminoglycan that accumulates, the inheritance pattern, the deficient enzyme and the gene location."},
        {t:"head", text:"Hurler syndrome (MPS 1-H)"},
        {t:"list", items:[
          "**Deficiency of alpha-L-iduronidase.**",
          "Children appear **normal at birth** but develop hepatosplenomegaly by age 6 to 24 months.",
          "**Growth retardation.**",
          "**Coarse facial features and skeletal deformities.**"
        ]},
        {t:"figure", slot:"m5.1-f46", label:"Figure No. 46", caption:"Hurler syndrome.", describes:"A child with the coarse facial features of Hurler syndrome beside a view of the back showing the thoracolumbar skeletal deformity."},
        {t:"head", text:"Glycogen storage diseases (glycogenoses)"},
        {t:"prose", text:"Deficiency of one of the enzymes involved in the synthesis or degradation of glycogen. Traditionally divided into a dozen or so syndromes, of which the trans lists six by number."},
        {t:"table", title:"The glycogenoses listed by the trans", head:["Type","Enzyme deficiency","Eponym"], rows:[
          ["**Glycogenosis type I**","Glucose-6-phosphatase deficiency","von Gierke disease"],
          ["**Glycogenosis type II**","Acid maltase deficiency (AMD)","Pompe disease"],
          ["**Glycogenosis type III**","Debrancher enzyme deficiency","Cori-Forbes disease"],
          ["**Glycogenosis type IV**","Brancher enzyme deficiency","Andersen disease"],
          ["**Glycogenosis type V**","Muscle phosphorylase deficiency","McArdle disease"],
          ["**Glycogenosis type VI**","Liver phosphorylase deficiency","(Hers disease)"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans gives no eponym for **glycogenosis type VI**. The standard eponym for liver phosphorylase deficiency is **Hers disease**; it is added here in brackets for completeness and is not from the trans."},
        {t:"prose", text:"On the basis of **pathophysiology**, glycogenoses can be divided into three major subgroups: the hepatic form, the myopathic forms, and glycogen storage diseases associated with deficiency of α-glucosidase (acid maltase) or lack of branching enzyme"},
        {t:"figrow", figs:[
          {slot:"m5.1-f47", label:"Figure No. 47", caption:"Von Gierke disease (glycogen storage disease type 1).", describes:"A patient with a protuberant abdomen from marked hepatomegaly, beside a diagram of the enlarged, glycogen-laden liver."},
          {slot:"m5.1-f48", label:"Figure No. 48", caption:"Glycogen storage disease.", describes:"Three stacked panels: normal glycogen to glucose flow supplying blood glucose and muscle energy; the hepatic type with low blood glucose; and the myopathic type with low energy output in muscle."}
        ]},
        {t:"prose", text:"The single line Doc draws under all of it: in glycogen storage disease there is low energy output"},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does the same stored molecule, glycogen, cause fasting hypoglycemia in one glycogenosis and exercise intolerance in another?", answer:"Because glycogen serves ==two different customers in two different organs==, and the type tells you which supply line was cut. **Liver** glycogen exists to keep the **blood glucose** of the whole body up between meals: the liver alone has **glucose-6-phosphatase**, the enzyme that releases free glucose into the circulation. Lose that enzyme, as in von Gierke disease (type I), and glycogen can be broken down only as far as glucose-6-phosphate, which cannot leave the cell. The result is a huge glycogen-laden liver with fasting hypoglycemia: this is the **hepatic form**. **Muscle** glycogen exists only for the muscle itself, as a local fuel for glycolysis during contraction, and muscle has no glucose-6-phosphatase, so it never contributes to blood glucose. Lose muscle phosphorylase, as in McArdle disease (type V), and the muscle cannot mobilise its own fuel, giving cramps, exercise intolerance and myoglobinuria with a completely normal blood sugar: the **myopathic form**. Pompe disease (type II) stands apart because the missing enzyme is **lysosomal acid maltase**, so glycogen accumulates inside lysosomes in every tissue, and the dominant lesion is **cardiomegaly** rather than either hypoglycemia or cramps. Doc's summary line, \"low energy output\", is the common thread: in each case stored fuel exists but cannot be reached."}
      ]
    },
/* M5.1 part f: sections XI, XII, XIII */
    {
      id: "m5.1-s11",
      title: "XI. Defects in Growth-Regulating Proteins, and Complex Multigenic Disorders",
      blocks: [
        {t:"head", text:"Disorders associated with defects in proteins that regulate cell growth"},
        {t:"list", items:[
          "**Proto-oncogenes**: the normal genes whose products drive controlled cell growth.",
          "**Tumor-suppressor genes**: the normal genes whose products restrain it."
        ]},
        {t:"figure", slot:"m5.1-f49", label:"Figure No. 49", caption:"Proto-oncogenes and oncogenes.", describes:"A normal proto-oncogene producing controlled growth signals, and the same gene after mutation acting as an oncogene driving uncontrolled proliferation."},
        {t:"list", items:[
          "Proto-oncogenes produce **normal growth secretions**, but when these become mutated they become **oncogenes**, resulting in ==uncontrolled cell growth==.",
          "In the vast majority of cases, cancer-causing mutations affect **somatic cells** and hence are ==not passed in the germ line==.",
          "Most familial cancers are inherited as autosomal dominant."
        ]},
        {t:"head", text:"Complex multigenic disorders"},
        {t:"prose", text:"Caused by interactions between variant forms of genes and environmental factors. Several normal phenotypic characteristics are governed by **multifactorial inheritance**."},
        {t:"list", items:[
          "They involve **multiple genes**, not just a single defective gene.",
          "A person may inherit several **genetic variants**, where the ==combined effect increases the risk== of developing a disease.",
          "The disorder does not result from one gene alone, but from the **interaction of many genes**.",
          "**Environmental factors** can turn certain genes on or off, or alter how they are expressed, **without changing the DNA sequence**.",
          "Examples of environmental factors: smoking, air pollution, poor diet, radiation, exposure to certain chemicals."
        ]},
        {t:"prose", text:"**Example: cancer.** Cancer is a complex multigenic disorder. Multiple genes involved in **cell growth and DNA repair** may become altered, and environmental exposures such as smoking, pollution, UV radiation and carcinogenic chemicals can trigger or worsen these genetic changes, increasing the risk of cancer."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why can a cancer be \"genetic\" in every cell of the tumour and yet carry almost no risk for the patient's children?", answer:"Because the mutation lives in the **wrong lineage to be inherited**. A tumour arises when mutations accumulate in a **somatic** cell: an epithelial cell of the colon, a melanocyte, a bronchial lining cell. Every cell in the resulting tumour is a descendant of that one cell and carries the mutations, so sequencing the tumour shows mutated *KRAS* or *TP53* in all of it. But the patient's **sperm or ova** descend from a different lineage, the germline, which was set aside early in embryogenesis and never contained those mutations. Nothing is transmitted. This is exactly what the trans means by \"cancer-causing mutations affect somatic cells and hence are not passed in the germ line\". The exception proves the rule: in the minority of **familial cancer syndromes**, the first hit *is* in the germline, every cell of the body carries it from conception, and only a second somatic hit is needed. That is why those syndromes are **autosomal dominant** at the level of the pedigree (one mutant allele inherited) while still being recessive at the level of the cell (both alleles must be lost for the tumour to start)."}
      ]
    },
    {
      id: "m5.1-s12",
      title: "XII. Chromosomal Disorders: the Karyotype and Its Language",
      blocks: [
        {t:"prose", text:"A gene is only a small segment of a chromosome. In a single-gene disorder, one mutated gene produces an abnormal protein: if the protein is an enzyme, it results in a defective enzyme; if the protein is involved in growth or development, it can cause abnormal growth or function. The disease occurs because the mutated gene produces an abnormal protein."},
        {t:"key", label:"How chromosomal disorders differ {HL}", items:[
          "The problem is not just one gene, but an entire chromosome or a large part of a chromosome.",
          "This means many genes are affected at the same time, leading to **multiple abnormalities**.",
          "That is why chromosomal syndromes present as recognisable *syndromes*, with facial, cardiac, skeletal and neurological features together, rather than as a single organ defect."
        ]},
        {t:"head", text:"The normal karyotype"},
        {t:"list", items:[
          "**46 chromosomes**: **22 homologous pairs of autosomes** plus **two sex chromosomes**.",
          "An alternating pattern of light and dark bands: **G banding** when stained by Giemsa.",
          "Approximately ==400 to 800 bands per haploid set=="
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f50", label:"Figure No. 50", caption:"Normal karyotype.", describes:"A metaphase spread arranged into 22 numbered autosome pairs plus the sex chromosomes, each showing its characteristic G-banding pattern."},
          {slot:"m5.1-f51", label:"Figure No. 51", caption:"Karyotype banding.", describes:"Individual chromosomes with their light and dark G-bands, with the short p arm above and the long q arm below the centromere."}
        ]},
        {t:"table", title:"Karyotype basics", head:["Element","Convention"], rows:[
          ["**Chromosome arms**","**p** = petite (short arm); **q** = long arm"],
          ["**Banding pattern**","Stained chromosomes show light and dark bands (**G-banding**); each haploid set has about **400 to 800** bands"],
          ["**Band numbering**","Chromosomes are divided into regions (1, 2, and so on) and sub-bands; this numbering helps scientists **locate specific genes**"]
        ]},
        {t:"head", text:"Cytogenetic terminology"},
        {t:"list", items:[
          "Karyotypes are described using a **shorthand system of notations**.",
          "The **total number of chromosomes** is given first.",
          "Followed by the **sex chromosome complement**.",
          "Followed by a **description of abnormalities in ascending numerical order**.",
          "Worked example: ==`47, XY, +21`== is **Trisomy 21**: 47 chromosomes in total, a male sex complement, with an extra chromosome 21.",
          "Each chromosome is divided into **two or more regions** bordered by prominent bands, and the regions are ==numbered from the centromere outwards==.",
          "Each region is further subdivided into **bands and sub-bands**, which are numbered as well.",
          "Worked example: `Xp21.2` is a chromosome segment located on the short arm of the X chromosome, in region 2, band 1, sub-band 2."
        ]},
        {t:"ai", title:"Foundation: how to read any cytogenetic string on sight", items:[
          {p:"The trans gives the rules and two examples. This expansion is AI-written and simply applies the trans's own rules to the other notations that appear later in this module, so that `46, XY, r(14)` and `i(X)(q10)` are not new vocabulary when you meet them."},
          {h:"Read it in three slots, always in the same order"},
          {table:{title:"Decoding the shorthand", head:["Notation","Count","Sex","Abnormality"], rows:[
            ["`46, XX`","46, normal","Female","None: a normal female karyotype"],
            ["`47, XY, +21`","47, one extra","Male","`+21` = an extra whole chromosome 21 → Down syndrome"],
            ["`45, X`","45, one missing","A single X, no second sex chromosome","Monosomy X → Turner syndrome"],
            ["`47, XXY`","47, one extra","Two X plus one Y","Extra X → Klinefelter syndrome"],
            ["`46, XY, r(14)`","46, normal count","Male","`r` = ring; chromosome 14 has fused into a ring"],
            ["`i(X)(q10)`","—","X chromosome","`i` = isochromosome; made of two long (q) arms, so the p arm material is missing and the q arm material is doubled"]
          ]}},
          {imp:"Notice that the **count** and the **abnormality** are independent. `46, XY, r(14)` still counts 46 chromosomes even though genetic material has been lost, because the ring is still one object in the spread. This is exactly why the trans stresses that a normal number does not mean a normal karyotype."}
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why are chromosome regions numbered outward from the centromere rather than from the tip of the chromosome?", answer:"Because the centromere is the only landmark that is fixed and identifiable on every chromosome, while the tips are not. The centromere is visible as the primary constriction in every metaphase spread, it has a defined position for each chromosome (metacentric, submetacentric or acrocentric), and it divides the chromosome unambiguously into a short **p** arm and a long **q** arm. The telomeres, by contrast, look alike on every chromosome, vary in length between individuals and with age, and are the first thing lost in a terminal deletion, so a coordinate counted from the tip would **shift** whenever the tip was damaged. Numbering outward from the centromere means that a band keeps its address even when distal material is deleted, which is precisely the situation in cri-du-chat syndrome (`5p` deletion). It also makes the address readable as a direction: in `Xp21.2`, you start at the X centromere, move onto the short arm, and count outward to region 2, band 1, sub-band 2."}
      ]
    },
    {
      id: "m5.1-s13",
      title: "XIII. Numerical Abnormalities: Aneuploidy and Polyploidy",
      blocks: [
        {t:"head", text:"Structural abnormalities of chromosomes: the two broad failures"},
        {t:"list", items:[
          "**Abnormal number**: normally it is supposed to be 46, but sometimes it becomes 47, 45 or 49.",
          "**Alteration in structure** of one or more chromosomes: a chromosome is of a certain length, but something went wrong and the chromosome ended up becoming shorter, or some portion got deleted or lost."
        ]},
        {t:"table", title:"Table No. 13 · Types of chromosomal aberrations", head:["Numerical","Structural"], rows:[
          ["**Aneuploidy**","**Translocations**"],
          ["**Polyploidy**","**Deletions**"],
          ["","**Insertions**"],
          ["","**Inversions**"],
          ["","**Rings, isochromosomes**"],
          ["","**Different cell lines (mixoploidy)**"],
          ["","**Mosaicism**"],
          ["","**Chimerism**"]
        ]},
        {t:"head", text:"Terminologies"},
        {t:"list", items:[
          "`46, XX` is **female**; `46, XY` is **male**.",
          "**Euploid**: normal; ==any exact multiple of the haploid number (23)==.",
          "**Aneuploidy**: an error in **meiosis or mitosis** causes a cell to have a chromosome complement that is ==not an exact multiple of 23==. The usual causes are **nondisjunction** and **anaphase lag**."
        ]},
        {t:"table", title:"Table No. 14 · Aneuploidy versus polyploidy", head:["Feature","Aneuploidy","Polyploidy"], rows:[
          ["**Definition**","Presence of an **abnormal number** of chromosomes","Presence of **more than two homologous chromosome sets**"],
          ["**Frequency in humans**","**More common** in humans","**Rare** in humans"],
          ["**Types**","Nullisomy, monosomy, disomy, trisomy, tetrasomy","Triploid, tetraploid, hexaploid, octoploid, dodecaploid, and so on"],
          ["**Consequence**","Causes chromosomal disorders; some are **lethal**","**Triploid and tetraploid situations are lethal**"]
        ]},
        {t:"head", text:"Haploid and diploid cells"},
        {t:"table", title:"Haploid versus diploid", head:["","Haploid","Diploid"], rows:[
          ["**Sets of chromosomes**","One set","Two sets"],
          ["**Pairing**","Non-homologous chromosomes","Pairs of homologous chromosomes"],
          ["**Number in humans**","**n = 23**","**2n = 46**"],
          ["**Which cells**","**Gametes**: sperm and ova","**All body cells** other than gametes"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f52", label:"Figure No. 52", caption:"Haploid and diploid.", describes:"A haploid cell with a single set of non-homologous chromosomes beside a diploid cell with homologous pairs."},
          {slot:"m5.1-f53", label:"Figure No. 53", caption:"Formation of a zygote (n + n = 2n).", describes:"A haploid egg cell and a haploid sperm cell fusing at fertilisation to give a diploid zygote."}
        ]},
        {t:"head", text:"A case of aneuploidy"},
        {t:"figure", slot:"m5.1-f54", label:"Figure No. 54", caption:"Aneuploidy.", describes:"A normal egg fertilised by a sperm carrying an abnormal chromosome number, giving an aneuploid zygote."},
        {t:"list", items:[
          "A **normal egg** is fertilized by an **abnormal sperm**.",
          "The sperm is **aneuploid**: it has an abnormal number of chromosomes.",
          "**Cause**: the sperm was exposed to **X-ray radiation**. Radiation exposure to the gonads can damage gametes.",
          "**Result**: formation of an **aneuploid zygote**."
        ]},
        {t:"head", text:"Nondisjunction"},
        {t:"flow", label:"Diagram 2", title:"Proper disjunction versus nondisjunction", nodes:[
          {t:"Proper disjunction", sub:"Chromosomes separate evenly during anaphase"},
          {t:"Each daughter cell receives one copy", sub:"The normal chromosome number results"},
          {t:"Nondisjunction", sub:"Chromosomes or sister chromatids fail to separate"},
          {t:"Both copies move to the same pole", sub:"The opposite pole receives none"},
          {t:"Abnormal chromosome number", sub:"One cell trisomic, the other monosomic: aneuploidy"}
        ]},
        {t:"figure", slot:"m5.1-f55", label:"Figure No. 55", caption:"Nondisjunction.", describes:"Two dividing cells at anaphase: in one, the chromosome pair separates to opposite poles; in the other, both members travel to the same pole."},
        {t:"note", label:"Source note", text:"**Professor's note versus Robbins**, as recorded by the trans. Doc mentioned that the figure (nondisjunction) represented **anaphase lag**. However, according to *Robbins and Cotran Pathologic Basis of Disease*, a figure showing **both chromosomes moving to one pole** is characteristic of **nondisjunction**, not anaphase lag. In **anaphase lag**, chromosomes separate normally, but one chromosome or chromatid **lags behind** during anaphase and is eventually **lost** because it fails to be incorporated into the daughter nucleus. Both mechanisms can produce aneuploidy, but they occur through different processes."},
        {t:"head", text:"Maternal age and nondisjunction {OT}"},
        {t:"list", items:[
          "Since females have a **biological clock**, age appears to be a factor for nondisjunction. {OT}",
          "When women reach the age of `40`, it starts to rise, and the possibility of having a child with Down syndrome is ==1 in 11==. {OT}",
          "Men, since they do not have a biological clock, are **less prone to chromosomal aberration** than females. {OT}"
        ]},
        {t:"ai", title:"Foundation: why maternal age, and not paternal age, drives nondisjunction", items:[
          {p:"The trans states the fact and attributes it to the \"biological clock\". This expansion is AI-written from standard reproductive biology to supply the cell-biological reason, which is a favourite examination point."},
          {h:"The oocyte waits decades in mid-meiosis; the spermatocyte never waits"},
          {why:[
            {icon:"⏸️", tone:"violet", title:"Oocytes are arrested in prophase I from before birth", text:"Every oocyte a woman will ever ovulate entered meiosis in fetal life and then stopped.", why:"They arrest in the first meiotic prophase (dictyotene) and only finish that division at ovulation. An egg ovulated at 40 has therefore been holding its chromosomes paired and under tension for `40 years` before it is asked to separate them."},
            {icon:"🪢", tone:"orange", title:"The cohesins holding the pairs together degrade with time", text:"The protein glue that keeps homologues correctly attached is laid down before birth and is not replaced.", why:"**Cohesin** complexes and the associated spindle-checkpoint proteins are loaded in fetal life. Over decades they are lost, chiasmata slip, and the bivalent can fall apart prematurely or fail to orient on the spindle. When the cell finally divides, both homologues can go to one pole: **nondisjunction**."},
            {icon:"🔁", tone:"teal", title:"Spermatogenesis restarts continuously from stem cells", text:"A sperm produced at 40 completed its meiosis roughly 10 weeks earlier.", why:"Spermatogonial stem cells divide throughout adult life, so every meiosis is fresh and the cohesins are newly made. There is no decades-long arrest, so age-related nondisjunction is minimal. Paternal age does raise the rate of **new point mutations** such as achondroplasia, through accumulated replication errors in the stem cells: a different mechanism with a different consequence."}
          ]},
          {trick:"Maternal age → **aneuploidy** (whole chromosomes, from stale meiosis). Paternal age → **new point mutations** (single genes, from repeated DNA replication). The trans only gives the maternal half; the contrast is what makes it stick."}
        ]},
        {t:"head", text:"Polyploidy"},
        {t:"list", items:[
          "The condition of having **extra complete sets of chromosomes**, as opposed to a simple variation in individual chromosomes.",
          "Such a condition involves ==an exact multiple of the haploid number (n = 23) that exceeds the normal diploid (2n = 46)==.",
          "Haploid (N) is typical for reproductive cells (gametes), while diploid (2N) is the standard for most somatic (body) cells.",
          "Examples: **3n = 69 (triploidy)**, **4n = 92 (tetraploidy)**, **6n = 138 (hexaploid)**."
        ]},
        {t:"figure", slot:"m5.1-f56", label:"Figure No. 56", caption:"Polyploidy.", describes:"Chromosome sets illustrated as haploid, diploid, triploid and tetraploid, each adding one complete set."},
        {t:"head", text:"Plants and polyploidy"},
        {t:"list", items:[
          "Polyploidy can occur in humans, but not so much; it is **more common among plants**.",
          "Botanists make use of this, modifying the genetic structure or characteristics of plants to make them **bigger, sweeter, or more resistant to pests**.",
          "Polyploid plants produce **larger sizes of fruits and seeds**, are resistant to specific diseases compared with normal ones, and show a high degree of variation, which is good for genetic evolution.",
          "Watermelon breeders discovered that crossing a **diploid** plant (the standard two sets) with a **tetraploid** plant (four sets) results in a fruit that produces a **triploid seed** (three sets). ==This triploid seed is the seed that produces seedless watermelons=="
        ]},
        {t:"figure", slot:"m5.1-f57", label:"Figure No. 57", caption:"Common plants exhibiting polyploidy (left), cultivated versus wild strawberries (middle), and seedless watermelon (right).", describes:"Photographs of polyploid crop plants, a size comparison of large cultivated strawberries against small wild ones, and a cut seedless watermelon."},
        {t:"head", text:"Occurrence of polyploidy in humans"},
        {t:"list", items:[
          "Polyploidy can occur in humans, however it would be a **lethal event**. The vast majority of polyploid pregnancies ==end in miscarriage==: they are not compatible with life.",
          "It is important to note that even so, certain specialized tissues in the liver and placenta are polyploid. {OT}",
          "Polyploidy occurs in humans as **triploidy, with 69 chromosomes** (sometimes called `69, XXX`), and **tetraploidy with 92 chromosomes** (sometimes called `92, XXXX`).",
          "**Triploidy, usually due to polyspermy**, occurs in about 2 to 3% of all human pregnancies and about 15% of miscarriages.",
          "**Polyspermy**: one ovum that was fertilized by more than one sperm at the same time, and that is why there are three sets.",
          "Triploidy is a chromosomal abnormality in which an individual has **three complete sets of chromosomes (3N)** instead of the normal two sets (2N). It usually results from fertilization of an egg by two sperm, or from failure of the fertilized egg to divide."
        ]},
        {t:"prose", text:"**Triploidy is associated with multiple congenital malformation.** Nature would try to correct this by means of miscarriage. Major congenital malformations associated with triploidy include:"},
        {t:"table", title:"Major malformations associated with triploidy", head:["System","Malformations"], rows:[
          ["**Musculoskeletal and extremity**","Cutaneous syndactyly, clenched hands and abnormal creases, clubfoot"],
          ["**Craniofacial**","Cleft lip and/or palate, micrognathia, microretrognathia, ocular defects"],
          ["**CNS**","Neural tube defects (NTDs), hydrocephalus, holoprosencephaly"],
          ["**Cardiovascular**","Ventricular septal defect (VSD), atrial septal defect (ASD), tetralogy of Fallot"]
        ]},
        {t:"figure", slot:"m5.1-f58", label:"Figure No. 58", caption:"Congenital abnormalities associated with triploidy.", describes:"Clinical photographs of an affected fetus showing craniofacial anomalies, syndactyly of the digits and clubfoot deformity."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why is triploidy uniformly lethal in humans when polyploidy makes plants larger and hardier?", answer:"Because of ==genomic imprinting and the X-inactivation accounting system, neither of which plants use==. Three reasons stack up. First, **dosage of imprinted genes**: in mammals a set of genes is expressed only from the paternal copy and another set only from the maternal copy. Triploidy almost always arises from **polyspermy**, so the conceptus carries two paternal sets and one maternal. Paternally expressed growth-promoting genes are doubled while maternally expressed restraining genes are not, which deranges placental development: the classic outcome is a **partial hydatidiform mole**. Second, **sex chromosome dosage**: the mechanism that silences extra X chromosomes is calibrated against the number of autosome sets, and a `69, XXX` conceptus breaks that ratio. Third, there is **no benefit to offset the cost**, because animal body plans are built by precisely timed morphogen gradients, where a 50% increase in gene dose shifts boundaries and produces the neural tube, cardiac and limb defects the trans lists. Plants escape all three: they do not imprint in the same way, they have no sex chromosome counting problem, they are modular rather than built to a fixed body plan, and extra gene sets simply give them bigger cells and bigger fruit. That is why a triploid watermelon is a commercial product and a triploid human pregnancy ends in miscarriage."}
      ]
    },
/* M5.1 part g: sections XIV, XV, XVI */
    {
      id: "m5.1-s14",
      title: "XIV. Chromosomal Rearrangements",
      blocks: [
        {t:"list", items:[
          "**Changes in the structure of the chromosome.**",
          "Usually result from **chromosome breakage** followed by loss or rearrangement of material.",
          "Some material can be lost and not replaced.",
          "Sometimes the material that has been lost is transferred to another chromosome, and we call that **translocation**."
        ]},
        {t:"head", text:"Deletion"},
        {t:"list", items:[
          "**Loss of a portion of a chromosome.**",
          "When a part of the chromosome breaks down and does not get reattached, it will be lost, leading to a **shorter chromosome**.",
          "When the genetic material that is supposed to be present is lost, then that genetic material ==will not be expressed in the baby==.",
          "When genes are missing, there may be errors in the development of a baby, since some of the \"instructions\" are missing. Doc's example: if the genetic material that is supposed to produce the cranium or skull is lost, then you would have **anencephaly**."
        ]},
        {t:"figure", slot:"m5.1-f59", label:"Figure No. 59", caption:"Deletion.", describes:"A chromosome before and after deletion, with a segment excised from one arm so that the resulting chromosome is shorter."},
        {t:"head", text:"Cri-du-chat syndrome"},
        {t:"list", items:[
          "Derived from a French phrase meaning ==\"cry of the cat\"==. {OT}",
          "Part of chromosome 5 is missing or deleted. The genetic material in the **distal part** is lost.",
          "The **chromosome number is the same**, but one portion of chromosome 5 has been altered."
        ]},
        {t:"figure", slot:"m5.1-f60", label:"Figure No. 60", caption:"Deletion at the terminal (long) segment of chromosome 5 (left) and the karyotype of cri-du-chat syndrome (right).", describes:"An ideogram of chromosome 5 with the terminal segment removed, beside a full karyotype in which the shortened chromosome 5 is marked."},
        {t:"table", title:"Cri-du-chat syndrome: manifestations and defining characteristics", head:["Group","Findings"], rows:[
          ["**Manifestations**","**High-pitched cry resembling that of a cat**; downward slanting eyes; extremely low birth weight; delayed growth of the child; abnormally shaped ears; intellectual impairment; webbing or fusing of fingers; skin lags in front of the ear; delayed motor development; **microcephaly**; small jaw; wide-set eyes"],
          ["**Characteristics**","**Developmental delays and cognitive defects**; distinct facial abnormalities: round face with low-set ears, **microcephaly**, and hypoplastic nasal bridge"]
        ]},
        {t:"head", text:"Ring chromosome"},
        {t:"list", items:[
          "A **special form of deletion**. Produced when the break occurs at both ends of a chromosome with **fusion of the damaged ends**, forming a ring.",
          "If there is **no fusion**, it is just simply a deletion.",
          "When significant genetic material is lost, **phenotypic abnormalities result**."
        ]},
        {t:"head", text:"Ring chromosome 14 syndrome"},
        {t:"list", items:[
          "Written as ==`46, XY, r(14)`==.",
          "Normal number, normal sex chromosome, but with a ring (r) in chromosome 14."
        ]},
        {t:"figrow", figs:[
          {slot:"m5.1-f61", label:"Figure No. 61", caption:"Ring chromosome 14 with its corresponding karyotype.", describes:"A diagram of breaks at both ends of a chromosome followed by fusion into a ring, beside the karyotype in which chromosome 14 appears as a ring."},
          {slot:"m5.1-f62", label:"Figure No. 62", caption:"A 6-month-old infant with a ring chromosome 14.", describes:"A clinical photograph of an affected infant, from a published case report."}
        ]},
        {t:"head", text:"Inversion"},
        {t:"list", items:[
          "Involves **two breaks within a single chromosome** with reincorporation of the inverted, intervening segment.",
          "Since there is ==no loss of genetic material==, it will not manifest so much.",
          "A few inversions have been demonstrated to result in certain diseases such as **haemophilia A** and **Hunter syndrome**."
        ]},
        {t:"figure", slot:"m5.1-f63", label:"Figure No. 63", caption:"Inversion.", describes:"A chromosome segment breaking out, flipping 180 degrees and rejoining in the opposite orientation."},
        {t:"head", text:"Paracentric and pericentric inversions {OT}"},
        {t:"table", title:"The two kinds of inversion", head:["Type","Where the breaks fall","Consequence"], rows:[
          ["**Paracentric inversion**","An inversion involving **only one arm** of the chromosome; both breakpoints are on the same side of the centromere","In this type of inversion, there would be **no problem**. The inverted chromosome is after the centromere, so when it divides, it will still carry the **complete set of genes**"],
          ["**Pericentric inversion**","The breaks are on opposite sides of the centromere, so the inversion includes the centromere","From the trans's figure: only F and E will be present in the daughter chromosome. The centromere is in the middle of the inverted chromosomes, so when it divides you would only have F and E, and some genetic material will be lost"]
        ]},
        {t:"list", items:[
          "**Centromere**: the area where the chromosomes would split.",
          "The **offspring will have a problem**: the rearranged chromosome may **pair improperly** with a normal chromosome.",
          "But the person carrying it would have no problem, as the genetic material is **not lost or duplicated, just rearranged**."
        ]},
        {t:"figure", slot:"m5.1-f64", label:"Figure No. 64", caption:"Paracentric and pericentric inversions.", describes:"A chromosome mutation diagram: a segment breaks, flips 180 degrees and reattaches, with panel (a) showing a paracentric inversion whose breakpoints lie in the same arm and panel (b) a pericentric inversion whose breakpoints lie on opposite arms, with the key point that inversions change the order of genes without adding or removing genetic material."},
        {t:"head", text:"Isochromosome"},
        {t:"list", items:[
          "When one arm of a chromosome is lost and the remaining arm is duplicated, resulting in a chromosome consisting of two short arms only or of **two long arms**.",
          "If both longer arms are lost, you will have **2 short arms**.",
          "If both short arms are lost, you will have **2 long arms**.",
          "There is going to be a genetic problem because there is either an increase and double gain of function, or a loss of function. {OT}"
        ]},
        {t:"figure", slot:"m5.1-f65", label:"Figure No. 65", caption:"Isochromosome.", describes:"A chromosome splitting across rather than along the centromere, producing one chromosome made of two p arms and another made of two q arms."},
        {t:"head", text:"i(X)(q10)"},
        {t:"list", items:[
          "Associated with monosomy for genes on the short arm of X and trisomy for genes on the long arm of X.",
          "An isochromosome of the X chromosome, long arm, region 10. {OT}",
          "The **p arm was lost**, so there is **duplication of the q long arm**. The genetic material present in the p arm is lost, and the genetic material present in the q arm is duplicated. {OT}"
        ]},
        {t:"figure", slot:"m5.1-f66", label:"Figure No. 66", caption:"i(X)(q10).", describes:"A normal X chromosome with labelled p and q arms beside an isochromosome X made of two q arms joined at the centromere."},
        {t:"head", text:"Translocation"},
        {t:"list", items:[
          "A segment of one chromosome is transferred to another.",
          "Can be either a **balanced (reciprocal)** translocation or a **Robertsonian** translocation."
        ]},
        {t:"figure", slot:"m5.1-f67", label:"Figure No. 67", caption:"Translocation.", describes:"Chromosome 20 and chromosome 4 before translocation, then the two derivative chromosomes after a segment has been exchanged between them."},
        {t:"table", title:"The two kinds of translocation", head:["Type","What happens","Consequence for the carrier"], rows:[
          ["**Balanced (reciprocal) translocation** {OT}","Exchange of two segments of DNA between two nonhomologous chromosomes. No genetic material is lost","Individuals who carry a balanced reciprocal translocation are most often phenotypically normal, because all the genetic material is present"],
          ["**Robertsonian translocation**","Fusion involving the acrocentric chromosomes","Robertsonian **carriers are asymptomatic** but often produce **unbalanced gametes**, which can result in **monosomy or trisomy zygotes**. If the Robertsonian translocation is passed along to a child, it may cause a type of **Down syndrome**. There is also a risk of having a baby with **Patau syndrome**, a rare genetic condition that causes serious birth defects"]
        ]},
        {t:"ai", title:"Foundation: why a balanced carrier is healthy but their pregnancies are not", items:[
          {p:"The trans states both halves, that the carrier is normal and that the gametes are unbalanced, but leaves the step between them to the reader. This expansion is AI-written from standard cytogenetics."},
          {h:"Count the genes in the carrier, then count them in the gamete"},
          {why:[
            {icon:"⚖️", tone:"teal", title:"The carrier has the right total", text:"Nothing is missing and nothing is extra; the pieces are simply attached to the wrong neighbours.", why:"A balanced translocation moves a segment from chromosome A onto chromosome B and vice versa. Gene **dosage** is what matters for the phenotype, and the dosage is unchanged, so the person develops normally. This is also why the trans says a normal chromosome **count** does not guarantee a normal karyotype, and why these carriers are usually found only after investigation for miscarriage."},
            {icon:"🧬", tone:"orange", title:"Meiosis must then split a four-way pairing", text:"The two normal chromosomes and the two derivatives have to pair as a quadrivalent, and only some ways of separating it are balanced.", why:"At meiosis I, homologous regions seek each other out, so the four chromosomes form a cross-shaped figure. Depending on which two of the four travel to each pole, a gamete can receive a balanced set, or one derivative without its partner. The latter is **unbalanced**: it carries one segment in duplicate and another not at all."},
            {icon:"🚼", tone:"red", title:"The unbalanced gamete becomes a partial trisomy or monosomy", text:"The outcome is miscarriage, or a liveborn child with multiple anomalies.", why:"A zygote with extra copies of one segment and missing copies of another has the same problem as any aneuploidy, many genes misdosed at once. Most such conceptions are lost early. The Robertsonian version involving chromosome 21 is the classic survivable case: it gives **translocation Down syndrome**, which the trans notes accounts for 4% of cases."}
          ]},
          {imp:"The counselling point: a balanced translocation carrier is told that **they** are healthy and will remain so, but that they face recurrent miscarriage and a raised risk of an affected child, and that karyotyping the partner and offering prenatal diagnosis is the appropriate response."}
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does an inversion, which loses no genetic material at all, still cause disease in some people?", answer:"By ==three separate routes, only one of which involves losing material==. First, the breakpoint itself can land inside a gene. The chromosome is cut in two places to make an inversion, and if a cut falls within a coding sequence it disrupts that gene exactly as a deletion would. This is the mechanism the trans names: the inversions responsible for **haemophilia A** (the intron 22 inversion of *F8*) and **Hunter syndrome** (*IDS*) both break the gene itself. Second, the breakpoint can separate a gene from its **regulatory elements**, leaving the coding sequence intact but unexpressed, a positional effect. Third, and this is the risk to the *offspring* rather than to the carrier, the inverted chromosome must pair with its normal homologue at meiosis by forming a loop, and crossing over inside that loop produces gametes with duplicated and deleted segments. For a **pericentric** inversion this gives the outcome the trans describes, where only part of the material reaches the daughter chromosome. So the carrier is usually well, as Doc says, but the pregnancy may not be: the same distinction that applies to balanced translocations."}
      ]
    },
    {
      id: "m5.1-s15",
      title: "XV. Cytogenetic Disorders Involving Autosomes",
      blocks: [
        {t:"head", text:"Trisomy 21 (Down syndrome)"},
        {t:"list", items:[
          "==The most common chromosomal disorder.==",
          "**1 in 700 births** in the US.",
          "**95% have Trisomy 21** (the free trisomy form).",
          "Maternal age has a strong influence: 1 in 1,550 live births in women under age 20, rising to 1 in 25 live births for mothers older than 45. This is why doctors advise people to start a family before the age of 40.",
          "Most cases result from meiotic nondisjunction of chromosome 21 in the ovum.",
          "In **4% of cases**, the extra chromosome material derives from a **Robertsonian translocation**."
        ]},
        {t:"table", title:"Down syndrome: the features the trans asks for", head:["Category","Features"], rows:[
          ["**Diagnostic clinical features**","**Flat facial profile**; **oblique palpebral fissures**; **epicanthic folds**"],
          ["**Cardiac**","**40% have congenital heart disease**"],
          ["**Hematologic**","**10-fold to 20-fold increased risk** of developing **acute leukemia**"],
          ["**Neurologic**","Virtually all patients older than **age 40** develop **neuropathologic change**"],
          ["**Immune**","**Abnormal immune responses**"]
        ]},
        {t:"figure", slot:"m5.1-f68", label:"Figure No. 68", caption:"Karyotype and FISH image of trisomy 21.", describes:"A karyotype spread showing three copies of chromosome 21, beside a fluorescence in situ hybridisation nucleus with three red signals and two green control signals."},
        {t:"case", kind:"question", label:"Question", prompt:"Can you identify the pathology of Figure No. 68?", answer:"**Trisomy 21.** A trisomy 21 karyotype shows a total of **47 chromosomes** instead of the typical 46, with **three copies of chromosome 21** present. In **FISH** tests for trisomy 21, the diagnosis is indicated by the presence of ==three red signals for chromosome 21=="},
        {t:"figure", slot:"m5.1-f69", label:"Figure No. 69", caption:"Diagnostic clinical features of trisomy 21.", describes:"Three children with Down syndrome showing the flat facial profile, oblique palpebral fissures and epicanthic folds described in the text."},
        {t:"head", text:"Other trisomies"},
        {t:"list", items:[
          "The trans lists chromosomes **8, 9, 13, 18 and 22**.",
          "**Trisomy 18**: **Edwards syndrome**.",
          "**Trisomy 13**: **Patau syndrome**."
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why is trisomy of chromosome 21 survivable into adulthood when trisomy of most other chromosomes is not?", answer:"Because ==chromosome 21 is the smallest human autosome and carries the fewest genes==, so a third copy misdoses the smallest number of them. Aneuploidy damages a fetus through **gene dosage**: an extra chromosome means roughly 150% of normal expression for every gene on it, and development depends on morphogen and transcription factor concentrations being correct. The more genes involved, the more developmental pathways are derailed at once. Chromosome 21 carries about 200 to 300 genes, the fewest of any autosome, so the insult is survivable, which is why Down syndrome is the **most common** chromosomal disorder among **liveborns**. The pattern holds across the list the trans gives: the next most survivable trisomies are **18 (Edwards)** and **13 (Patau)**, also small chromosomes, and both are usually fatal within the first year. Trisomies of large gene-rich chromosomes such as 1 or 2 are never seen at term because they end in **first-trimester miscarriage**, which is also why the trans says most first-trimester miscarriages are due to a genetic abnormality. It also explains the leukemia and early Alzheimer-type neuropathology in Down syndrome: specific chromosome 21 genes, including *APP*, are present in three copies for life."}
      ]
    },
    {
      id: "m5.1-s16",
      title: "XVI. Cytogenetic Disorders Involving Sex Chromosomes",
      blocks: [
        {t:"head", text:"Klinefelter syndrome"},
        {t:"list", items:[
          "**Male hypogonadism.**",
          "There are two or more X chromosomes and one or more Y chromosomes. Normally, the sex chromosome complement is XY.",
          "**1 in 660 live male births.**",
          "Testicular abnormality does not develop before early puberty.",
          "An important genetic cause of reduced spermatogenesis and male infertility.",
          "The **classic pattern is `47, XXY`**, found in ==90% of cases=="
        ]},
        {t:"figure", slot:"m5.1-f70", label:"Figure No. 70", caption:"Klinefelter syndrome: body habitus and karyotype.", describes:"A tall patient with long limbs, reduced body hair and gynaecomastia, beside a karyotype showing 47 chromosomes with an XXY sex chromosome complement."},
        {t:"note", label:"Source note", text:"The trans gives this figure the same caption it gave Figure No. 69, about the clinical features of trisomy 21, but the image sits under the Klinefelter syndrome heading and shows a `47, XXY` karyotype. The same mislabelling is repeated for Figure No. 71 under Turner syndrome. The captions here describe what the images actually show; the trans's figure numbers are kept unchanged."},
        {t:"head", text:"Turner syndrome"},
        {t:"list", items:[
          "Results from complete or partial monosomy of the X chromosome.",
          "Characterized primarily by **hypogonadism in phenotypic females**.",
          "==The most common sex chromosome abnormality in females.==",
          "**1 in 2,500** live-born females.",
          "57% are missing an entire X chromosome (`45, X`).",
          "**Genotype: XO.**"
        ]},
        {t:"figure", slot:"m5.1-f71", label:"Figure No. 71", caption:"Turner syndrome: appearance and karyotype.", describes:"A short-statured girl with a broad chest and webbed neck, beside a karyotype showing 45 chromosomes with a single X."},
        {t:"table", title:"Klinefelter versus Turner at a glance", head:["Feature","Klinefelter syndrome","Turner syndrome"], rows:[
          ["**Karyotype**","`47, XXY` in 90% of cases","`45, X` in 57% of cases"],
          ["**Chromosome problem**","**Extra** X in a male","**Missing** X in a female"],
          ["**Phenotypic sex**","Male","Female"],
          ["**Core defect**","**Male hypogonadism**, reduced spermatogenesis, infertility","**Hypogonadism in a phenotypic female**"],
          ["**Frequency**","1 in 660 live male births","1 in 2,500 live-born females"],
          ["**Timing**","Testicular abnormality does not develop before **early puberty**","Present from birth"]
        ]},
        {t:"head", text:"Hermaphroditism and pseudohermaphroditism"},
        {t:"list", items:[
          "Genetic sex is determined by the presence or absence of a Y chromosome.",
          "A **true hermaphrodite** implies the presence of both ovarian and testicular tissues.",
          "A **pseudohermaphrodite** represents a disagreement between the phenotypic and gonadal sex. For example, a female pseudohermaphrodite has **ovaries but male external genitalia**. Current clinical usage calls this whole group the **disorders of sex development (DSD)**."
        ]},
        {t:"figure", slot:"m5.1-f72", label:"Figure No. 72", caption:"Hermaphroditism and pseudohermaphroditism.", describes:"Clinical photographs of ambiguous external genitalia at different degrees of virilisation."},
        {t:"note", label:"AI suggests", text:"The terms used by the trans, *hermaphroditism* and *pseudohermaphroditism*, are the classical pathology vocabulary and are the ones to reproduce in this exam. Current clinical and Robbins 11th-edition usage has replaced them with the DSD vocabulary: *ovotesticular DSD* for true hermaphroditism, *46,XX DSD* for female pseudohermaphroditism and *46,XY DSD* for male pseudohermaphroditism. Both sets of terms are given so the older ones are recognisable and the newer ones are not a surprise in clinics."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does an extra X chromosome cause disease in Klinefelter syndrome when every normal female already carries two X chromosomes?", answer:"Because X-inactivation is nearly complete but not entirely complete, and the residue is what causes the phenotype. Early in female development, one X in each cell is randomly silenced into a **Barr body**, so a normal `46, XX` female and a normal `46, XY` male end up with one functionally active X each: this is **dosage compensation**. In `47, XXY` the same machinery silences the extra X, which is why Klinefelter patients are far less severely affected than someone with an extra autosome such as chromosome 21. The trouble is that roughly 15 to 25% of X genes escape inactivation, chiefly those in the **pseudoautosomal regions** that have working Y counterparts. Those escape genes are therefore present in a dose of three rather than two, and the excess is enough to produce the tall stature with long limbs, the gynaecomastia and, crucially, the **testicular dysgenesis**. The timing in the trans fits this: the testis forms normally under *SRY* from the Y, so the abnormality \"does not develop before early puberty\", when the dysgenetic germinal epithelium fails under gonadotrophin drive. The mirror-image logic explains Turner syndrome: `45, X` is abnormal **because** the escape genes are now present in only one copy instead of two, giving short stature and ovarian dysgenesis."}
      ]
    },
/* M5.1 part h: sections XVII and XVIII */
    {
      id: "m5.1-s17",
      title: "XVII. Genetics in Clinical Practice, and the Trans Questions",
      blocks: [
        {t:"head", text:"How will genetics help you as a physician?"},
        {t:"table", title:"The six uses Doc Roman lists", head:["Use","What Doc says about it"], rows:[
          ["**Prenatal diagnosis**","Detecting chromosomal and single-gene disease before birth, which is where the karyotype, FISH and the maternal-age figures from this module are applied"],
          ["**Cancer treatment**","It can be used in **genomics**"],
          ["**Pharmacogenomics**","Some patients will be **adversely affected by drugs**, others will not. This is the G6PD-and-primaquine problem from Section VI, generalised"],
          ["**Genetic counselling**","Explaining recurrence risk to a family, which is what the Punnett squares below are for"],
          ["**Targeted therapy**","Important in the field of **oncology**. Before, when there is cancer, the protocol is that the patient will lose hair and then there will be other manifestations; but now it can be **targeted**, especially in breast cancers"],
          ["**Precision medicine**","Matching treatment to the individual's genotype rather than to the population average"],
          ["**Whole genome sequencing**","Reading the entire genome rather than testing one locus at a time"]
        ]},
        {t:"head", text:"Worked question 1: achondroplastic child (Aa × aa)"},
        {t:"case", kind:"question", label:"Question", prompt:"If Peter Dinklage marries a normal female, what are the chances of having an achondroplastic child? A. 25% · B. 50% · C. 75% · D. 100%", answer:"**B. 50%.** The gene responsible for an achondroplastic child is **dominant**. Genotypic ratio: 2 Aa : 2 aa (1:1). Phenotypic ratio: 50% achondroplasia : 50% average stature"},
        {t:"figure", slot:"m5.1-q1", label:"Question image", caption:"The trans's illustration for the first worked question.", describes:"Two photographs of Peter Dinklage, the achondroplastic parent in the Aa by aa cross."},
        {t:"table", title:"Table No. 15 · Punnett square (Aa × aa)", head:["","a (Normal)","a (Normal)"], rows:[
          ["**A (Achondroplasia)**","**Aa** (Achondroplasia)","**Aa** (Achondroplasia)"],
          ["**a (Normal)**","aa (Average stature)","aa (Average stature)"]
        ]},
        {t:"head", text:"Worked question 2: achondroplastic child (Aa × Aa)"},
        {t:"case", kind:"question", label:"Question", prompt:"If two achondroplastic individuals marry, what are the chances of having an achondroplastic child? A. 100% · B. 67% · C. 50% · D. 25%", answer:"**B. 67%.** An achondroplastic individual mating with another achondroplastic individual has a 67% chance, or 2 out of 3 chances among living offspring, of producing an achondroplastic child."},
        {t:"figure", slot:"m5.1-q2", label:"Question image", caption:"The trans's illustration for the second worked question.", describes:"A couple, both of short stature, representing the Aa by Aa cross in which the homozygous AA offspring does not survive."},
        {t:"table", title:"Table No. 16 · Punnett square (Aa × Aa)", head:["","A (Achondroplasia)","a (Normal)"], rows:[
          ["**A (Achondroplasia)**","**AA** (Achondroplasia)","**Aa** (Achondroplasia)"],
          ["**a (Normal)**","**Aa** (Achondroplasia)","aa (Average stature)"]
        ]},
        {t:"ai", title:"Foundation: why the second answer is 67% and not the 75% the square appears to give", items:[
          {p:"The trans gives the answer and the phrase \"2 out of 3 chances among living offspring\" without saying why the denominator changes. This expansion is AI-written, because the arithmetic is the single most likely place to lose a mark on this item."},
          {h:"Homozygous achondroplasia is lethal, so one box of the square never survives"},
          {ol:[
            "Read the square as written: `AA`, `Aa`, `Aa`, `aa`. Three of four boxes carry at least one **A**, which would give `75%` achondroplasia if all four survived.",
            "But **homozygous achondroplasia (`AA`) is a lethal condition**. Double dosage of the mutant *FGFR3* receptor causes such severe skeletal dysplasia and thoracic narrowing that affected infants die in the perinatal period of respiratory failure.",
            "So the `AA` box is removed from the **living** offspring. The denominator falls from 4 to 3.",
            "Of those three survivors, **two are `Aa`** (achondroplastic) and **one is `aa`** (average stature).",
            "Therefore 2 out of 3, which is 67%, exactly as the trans states."
          ]},
          {imp:"This is the general pattern whenever a dominant allele is **lethal in the homozygote**: the expected 3:1 ratio becomes **2:1 among survivors**. The same adjustment appears with the yellow coat colour allele in mice and is a standard genetics examination item."},
          {trick:"If a question about two affected dominant parents offers both `75%` and `67%`, it is testing exactly this. Ask whether the homozygote survives: if not, pick 67%."}
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does achondroplasia keep appearing in families with no affected relatives, if it is autosomal dominant with full penetrance?", answer:"Because of ==an exceptionally high new-mutation rate==. More than 80% of achondroplasia cases arise as new (de novo) mutations in children of average-stature parents. Two features explain it. First, almost all cases are caused by the same single base change in *FGFR3* (the G380R substitution), so the target is one specific nucleotide rather than anywhere in a large gene; that nucleotide sits in a sequence context particularly prone to mis-replication. Second, the mutation arises almost exclusively in the **paternal germline** and confers a slight proliferative advantage on the spermatogonial stem cells that carry it, so those clones expand over a man's reproductive life. The result is a strong **paternal age effect**, the mirror image of the maternal age effect for trisomy 21 described in Section XIII. The practical consequences follow directly: unaffected parents of an affected child have a recurrence risk close to background, whereas the affected child themselves faces the straightforward `50%` transmission risk of Figure No. 15 and Table No. 15. It is also the single best illustration of the trans's opening claim that 80% of babies with a genetic disease have no family history."}
      ]
    },
    {
      id: "m5.1-s18",
      title: "XVIII. Final Review",
      blocks: [
        {t:"key", label:"The eight lines that carry this module", items:[
          "Congenital means present at birth whatever the cause; inherited means transmitted through the germline. All inherited are congenital, but not all congenital are inherited, and 80% of babies with an inherited genetic disease have no known family history.",
          "The four classes of genetic disease are chromosomal, single-gene, complex multigenic, and somatically acquired. A karyotype sees only the first; gene defects are not detectable by chromosome analysis.",
          "Missense changes one amino acid; nonsense creates a premature stop codon and truncates the protein. Sickle cell anemia is the worked missense example: `CTC`→`CAC` in DNA, `GAG`→`GUG` in mRNA, glutamic acid → valine.",
          "Dominant disorders usually hit structural proteins, recessive disorders usually hit enzymes. Marfan is fibrillin-1 with excess TGF-β and death from aortic rupture or dissection; Ehlers-Danlos is fibrillar collagen across all three Mendelian patterns.",
          "**Familial hypercholesterolemia is the receptor disease**: autosomal dominant, LDL receptor gene on chromosome 19, five mutation classes, heterozygotes with 50% of receptors, treated with statins that upregulate the remaining receptors.",
          "Lysosomal storage diseases are named by the enzyme missing and the metabolite stored. Tay-Sachs (hexosaminidase A, GM2, cherry red spot, death at 2 to 3), Niemann-Pick A and B (sphingomyelinase), Gaucher (glucocerebrosidase, the most common, with crumpled-tissue-paper Gaucher cells).",
          "Aneuploidy is not an exact multiple of 23 and comes from nondisjunction or anaphase lag; polyploidy is an exact extra set and is lethal in humans. Maternal age raises the risk of nondisjunction; triploidy is usually polyspermy and ends in miscarriage.",
          "Learn the four cytogenetic syndromes with their karyotypes: Down `47, XY, +21` (most common, 95% free trisomy, 4% Robertsonian); cri-du-chat (`5p` deletion); Klinefelter `47, XXY` (90%, male hypogonadism); Turner `45, X` (57%, the commonest sex chromosome abnormality in females)."
        ]}
      ]
    }
  ],
/* M5.1 part i: cram sheet */
  summary: [
    "## I. Introduction",
    "Genetic → abnormal genetic material at germ cell or early embryo stage",
    "Inherited → transmitted from parents through the germline",
    "Congenital → present at birth, regardless of cause",
    "All inherited are congenital, not all congenital are inherited",
    "80% of babies with inherited genetic disease → no known family history",
    "Most first-trimester miscarriages → genetic abnormality",
    "Lung cancer → only 8% linked to inherited genes, parent's death raises risk 2 to 3 times",
    "Nick Vujicic → tetra-amelia, Peter Dinklage → achondroplasia",
    "Hemophilia → the royal disease, X-linked, Queen Victoria's line",
    "## II. Vocabulary",
    "Four components → DNA, genes, chromosomes, alleles",
    "Containment chain → cell, nucleus, chromosome, genes, alleles",
    "Trinucleotides → adenine, cytosine, guanine, thymine (ACGT)",
    "20,000 protein-encoding genes plus 9,000 to 10,000 RNA genes",
    "Central dogma → replication, transcription, translation",
    "## III. Mutations",
    "Mutation → any permanent alteration in the genetic material",
    "Germ cell mutation → transmitted to offspring, inheritable disease",
    "Somatic mutation → not passed on, leads to cancer",
    "Mutagens → radiation, chemicals, infectious agents",
    "UV → squamous cell carcinoma, X-rays → thyroid cancer in Hiroshima survivors",
    "HPV → cervical carcinoma, H. pylori → gastric adenocarcinoma, EBV → Burkitt lymphoma",
    "Missense → base substitution changing one amino acid",
    "Sickle cell → CTC to CAC, GAG to GUG, glutamic acid to valine",
    "Nonsense → premature stop codon, incomplete protein",
    "Stop codons → UGA, UAA, UAG",
    "## IV. Four classes of genetic disease",
    "Chromosomal → numerical or structural, seen on karyotype",
    "Single-gene → one gene, not detectable by chromosome analysis",
    "Complex multigenic → genes plus environment, like diabetes and cancer",
    "Somatically acquired → usually the culprit in malignancies",
    "## V. Transmission patterns",
    "Autosomal dominant → heterozygous state, 50% risk, both sexes affected",
    "Incomplete penetrance → carrier shows no phenotype at all",
    "Variable expressivity → everyone shows it, severity differs",
    "AD mechanisms → reduced protein production or dysfunctional protein",
    "Autosomal recessive → largest Mendelian category, both alleles mutated",
    "AR features → siblings 1 in 4, consanguinity, complete penetrance, early onset",
    "Many AR mutated genes encode enzymes",
    "X-linked → almost all recessive, males hemizygous, no Y-linked inheritance",
    "Affected father → no sons affected, all daughters carriers",
    "Carrier mother → 50% of sons receive the mutant gene",
    "## VI. Biochemical basis",
    "Four mechanisms → enzyme defects, receptor and transport defects, non-enzyme protein, drug reactions",
    "Alpha-1-antitrypsin deficiency → neutrophil elastase destroys elastin, pulmonary emphysema",
    "Albinism → tyrosinase missing, no melanin from tyrosine",
    "Cystic fibrosis → chloride and bicarbonate transport, chromosome 7",
    "Non-enzyme proteins → globin, collagen, spectrin, dystrophin",
    "G6PD deficiency plus primaquine → severe hemolytic anemia",
    "## VII. Structural proteins",
    "Marfan → fibrillin-1, FBN1 on chromosome 15q21.1, autosomal dominant 70 to 85%",
    "Marfan mechanisms → loss of structural support and excessive TGF-beta activation",
    "Marfan triad → skeleton, eyes, cardiovascular system",
    "Ectopia lentis → bilateral subluxation of the lens",
    "Marfan deaths → rupture or aortic dissection",
    "Ehlers-Danlos → fibrillar collagen, all three Mendelian patterns, six variants",
    "Vascular EDS Type IV → COL3A1, arterial and intestinal and uterine rupture",
    "EDS clinical → hyperextensible skin, hypermobile joints",
    "## VIII. Familial hypercholesterolemia",
    "FH → autosomal dominant, LDLR gene, chromosome 19",
    "Heterozygote → 50% of receptors, homozygote → virtually none",
    "Five classes → no synthesis, ER trapping, no binding, no internalization, no recycling",
    "FH signs → tendinous xanthomas and premature atherosclerosis",
    "Statins → inhibit HMG CoA reductase, greater synthesis of LDL receptors",
    "## IX. Lysosomal storage diseases",
    "Lysosome → the intracellular digestive tract",
    "Primary accumulation → undegraded substrate, secondary → impaired autophagy",
    "Tay-Sachs → hexosaminidase A, GM2 ganglioside, autosomal recessive",
    "TAYSACHS → testing, autosomal recessive, young death, spot in macula, Ashkenazi, CNS, hexosaminidase, storage",
    "Tay-Sachs course → normal at birth, symptoms at 6 months, death at 2 to 3",
    "Cherry red spot → ganglion cells swollen with GM2 ganglioside",
    "Niemann-Pick A and B → sphingomyelinase, sphingomyelin stored",
    "Type A neurologic, Type B organomegaly without CNS",
    "Niemann-Pick C → more common than A and B combined, NPC1 in 95%, lipid transport defect",
    "Gaucher → glucocerebrosidase, most common lysosomal disorder, autosomal recessive",
    "Gaucher Type I → non-neuronopathic, most common, spleen and skeleton, European Jews",
    "Gaucher Type II → acute neuronopathic, no Jewish predilection, early death",
    "Gaucher cells → distended phagocytes with fibrillary cytoplasm",
    "## X. MPS and glycogenoses",
    "MPS → glycosaminoglycan degradation enzymes, dermatan and heparan and keratan and chondroitin sulfate",
    "Hurler MPS 1-H → alpha-L-iduronidase, hepatosplenomegaly at 6 to 24 months, coarse facies",
    "Type I → glucose-6-phosphatase, von Gierke",
    "Type II → acid maltase, Pompe",
    "Type III → debrancher, Cori-Forbes",
    "Type IV → brancher, Andersen",
    "Type V → muscle phosphorylase, McArdle",
    "Type VI → liver phosphorylase",
    "Glycogenosis subgroups → hepatic, myopathic, acid maltase or branching enzyme",
    "In glycogen storage disease there is low energy output",
    "## XI. Growth regulation and multigenic disease",
    "Proto-oncogene mutated → oncogene → uncontrolled cell growth",
    "Most cancer mutations are somatic, not passed in the germ line",
    "Most familial cancers → inherited as autosomal dominant",
    "Complex multigenic → multiple gene variants plus environment",
    "## XII. The karyotype",
    "Normal → 46 chromosomes, 22 autosome pairs plus two sex chromosomes",
    "G banding by Giemsa → 400 to 800 bands per haploid set",
    "p is petite short arm, q is long arm",
    "Notation order → total number, then sex complement, then abnormalities",
    "47, XY, +21 → trisomy 21",
    "Xp21.2 → X short arm, region 2, band 1, sub-band 2",
    "Regions numbered from the centromere outwards",
    "## XIII. Numerical abnormalities",
    "Euploid → any exact multiple of the haploid number 23",
    "Aneuploidy → not an exact multiple of 23, from nondisjunction or anaphase lag",
    "Nondisjunction → both copies to one pole, opposite pole receives none",
    "Anaphase lag → normal separation but one chromatid lags and is lost",
    "Haploid n equals 23 in gametes, diploid 2n equals 46 in body cells",
    "Maternal age 40 → risk of a child with Down syndrome rises to 1 in 11",
    "Polyploidy → extra complete sets, rare and lethal in humans",
    "Triploidy 69 chromosomes → usually polyspermy, 2 to 3% of pregnancies, 15% of miscarriages",
    "Seedless watermelon → diploid crossed with tetraploid gives a triploid seed",
    "## XIV. Chromosomal rearrangements",
    "Deletion → loss of a portion of a chromosome",
    "Cri-du-chat → part of chromosome 5 deleted, cat-like cry, microcephaly",
    "Ring chromosome → breaks at both ends with fusion, written 46, XY, r(14)",
    "Inversion → two breaks in one chromosome, segment reinserted inverted, no material lost",
    "Paracentric → one arm only, no problem on division",
    "Pericentric → breaks on opposite sides of the centromere, material lost in the daughter",
    "Inversions cause haemophilia A and Hunter syndrome",
    "Isochromosome → one arm lost, the other duplicated, two short or two long arms",
    "i(X)(q10) → monosomy for X short arm genes, trisomy for X long arm genes",
    "Balanced reciprocal translocation → no material lost, carrier phenotypically normal",
    "Robertsonian → carriers asymptomatic, unbalanced gametes, Down and Patau risk",
    "## XV. Autosomal cytogenetic disorders",
    "Down syndrome → most common chromosomal disorder, 1 in 700 US births",
    "95% free trisomy 21, 4% Robertsonian translocation",
    "Maternal age → 1 in 1,550 under 20, 1 in 25 over 45",
    "Down features → flat facial profile, oblique palpebral fissures, epicanthic folds",
    "Down risks → 40% congenital heart disease, 10 to 20 fold acute leukemia",
    "All patients over 40 develop neuropathologic change",
    "Trisomy 18 Edwards, trisomy 13 Patau",
    "## XVI. Sex chromosome disorders",
    "Klinefelter → male hypogonadism, 47 XXY in 90%, 1 in 660 live male births",
    "Klinefelter → reduced spermatogenesis, abnormality appears at early puberty",
    "Turner → complete or partial monosomy of X, 45 X in 57%, genotype XO",
    "Turner → most common sex chromosome abnormality in females, 1 in 2,500",
    "True hermaphrodite → both ovarian and testicular tissue",
    "Pseudohermaphrodite → phenotypic and gonadal sex disagree",
    "## XVII. Clinical genetics",
    "Uses → prenatal diagnosis, cancer treatment, pharmacogenomics, counselling, targeted therapy, precision medicine, whole genome sequencing",
    "Aa times aa → 50% achondroplasia, 50% average stature",
    "Aa times Aa → 67% among living offspring because AA is lethal",
    "## Commonly confused",
    "Congenital versus inherited → timing of presence versus origin of the defect",
    "Missense versus nonsense → one amino acid changed versus protein truncated",
    "Penetrance versus expressivity → whether it shows versus how severely",
    "Nondisjunction versus anaphase lag → both to one pole versus one lags and is lost",
    "Aneuploidy versus polyploidy → not a multiple of 23 versus an exact extra set",
    "Marfan versus Ehlers-Danlos → fibrillin and elastic fibres versus collagen and tensile strength",
    "Marfan dissects, vascular Ehlers-Danlos ruptures",
    "Tay-Sachs versus Niemann-Pick A → cherry red spot without organomegaly versus with it",
    "Niemann-Pick A and B versus C → enzyme deficiency versus lipid transport defect",
    "Von Gierke versus McArdle → fasting hypoglycemia versus exercise intolerance",
    "Paracentric versus pericentric inversion → centromere excluded versus included",
    "Ring versus simple deletion → damaged ends fuse versus no fusion",
    "Balanced versus Robertsonian translocation → segment exchange versus acrocentric fusion",
    "Klinefelter versus Turner → extra X in a male versus missing X in a female",
    "True hermaphrodite versus pseudohermaphrodite → both gonadal tissues versus gonad and phenotype disagreeing"
  ],
/* M5.1 part j: exam bank */
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"In medicine, a genetic disease is one caused by abnormalities of the genetic material at the stage of:", lvl:1, opts:["Any adult somatic tissue", "A germ cell or early embryo", "The placenta after implantation", "The maternal bloodstream"], a:1, r:"Doc defines it as abnormalities at the stage of a **germ cell or early embryo**. (Sec. I)"},
      {q:"What proportion of babies born with an inherited genetic disease have no known family history?", lvl:1, opts:["About 20%, a small minority", "About 40%, roughly two in five", "About 60%, a clear majority", "More than 80%"], a:3, r:"**More than 80%** have no known family history. (Sec. I)"},
      {q:"Congenital means that a condition is:", lvl:1, opts:["Present at birth, whatever the cause", "Caused only by a gene defect inherited from a parent", "Always inherited from a parent in the germline", "Always apparent only in adults after puberty"], a:0, r:"Congenital = present at birth, regardless of cause. (Sec. I)"},
      {q:"Which statement about congenital and inherited disorders is the key point in Table No. 1?", lvl:1, opts:["All congenital disorders are inherited", "All inherited are congenital, but may not manifest at birth", "Neither category ever overlaps the other", "Inherited disorders are always visible on the first day"], a:1, r:"All inherited are congenital, but may not manifest at birth. (Sec. I)"},
      {q:"Thalidomide-induced amelia is classified by the trans as:", lvl:1, opts:["A congenital disorder from drug exposure", "An inherited autosomal dominant trait", "A somatically acquired mutation", "A complex multigenic disorder"], a:0, r:"It is listed as **congenital**, caused by drug exposure in pregnancy. (Sec. I)"},
      {q:"Approximately what proportion of lung cancers is linked to inherited genes?", lvl:1, opts:["About 25%", "About 50%", "About 8%", "About 80%"], a:2, r:"Only about `8%` are linked to inherited genes. (Sec. I)"},
      {q:"Hemophilia is called the royal disease because it is:", lvl:1, opts:["An autosomal dominant trait", "A chromosomal trisomy", "An X-linked disorder", "A mitochondrial disease"], a:2, r:"It is an **X-linked disorder**, traced through Queen Victoria's line. (Sec. I)"},
      {q:"Which of the four fundamental components of genetics is described as different versions of the same gene?", lvl:1, opts:["DNA", "Genes", "Chromosomes", "Alleles"], a:3, r:"**Alleles** are different versions of the same gene. (Sec. II)"},
      {q:"Humans typically have how many chromosomes in almost every cell?", lvl:1, opts:["23 pairs, 46 total", "22 pairs, 44 total", "24 pairs, 48 total", "21 pairs, 42 total"], a:0, r:"**23 pairs, 46 total**, one set from each parent. (Sec. II)"},
      {q:"The four trinucleotide bases of DNA are:", lvl:1, opts:["Adenine, cytosine, guanine, thymine", "Adenine, cytosine, guanine, uracil", "Adenine, cytosine, thymine, uracil", "Cytosine, guanine, thymine, uracil"], a:0, r:"**ACGT**: adenine, cytosine, guanine, thymine. (Sec. II)"},
      {q:"How many protein-encoding genes do humans have, by the trans's figure?", lvl:1, opts:["About 2,000", "About 200,000", "About 2,000,000", "About 20,000"], a:3, r:"Approximately **20,000 protein-encoding genes**, plus 9,000 to 10,000 RNA genes. (Sec. II)"},
      {q:"The central dogma runs in which order?", lvl:1, opts:["Transcription, replication, translation", "Translation, transcription, replication", "Replication, translation, transcription", "Replication, transcription, translation"], a:3, r:"**Replication → transcription → translation.** (Sec. II)"},
      {q:"A mutation is defined by Doc Roman as:", lvl:1, opts:["Any error during protein folding", "Any change in gene expression levels", "Any loss of a whole chromosome", "Any alteration in the genetic material"], a:3, r:"**Any alteration in the genetic material**, a permanent change in the DNA. (Sec. III)"},
      {q:"A mutation occurring in germ cells is characteristically:", lvl:1, opts:["Confined to one organ only", "Repaired before fertilization", "Limited to muscle and bone", "Transmitted to offspring"], a:3, r:"Germ cell mutations are **transmitted to offspring** and can cause inheritable disease. (Sec. III)"},
      {q:"A mutation in somatic cells characteristically leads to:", lvl:1, opts:["Inheritable disease in all children", "Mandatory first-trimester loss", "Normal development in every case", "Cancer and some congenital diseases"], a:3, r:"Somatic mutations are not passed on but can lead to **cancer and some congenital diseases**. (Sec. III)"},
      {q:"Which skin malignancy does the trans link to UV radiation?", lvl:1, opts:["Malignant melanoma of the skin", "Merkel cell tumour of the dermis", "Squamous cell carcinoma", "Kaposi sarcoma of the skin"], a:2, r:"Skin cells that change structure may develop into **squamous cell carcinoma**. (Sec. III)"},
      {q:"Hiroshima and Nagasaki survivors later developed which cancer, according to the trans?", lvl:1, opts:["Colon cancer", "Prostate cancer", "Pancreatic cancer", "Thyroid cancer"], a:3, r:"They later developed **thyroid cancers**. (Sec. III)"},
      {q:"Nitrate and nitrite preservatives in processed meats are linked to:", lvl:1, opts:["Colon cancer risk", "Cervical cancer risk", "Lung cancer risk", "Bladder cancer risk"], a:0, r:"They contribute to **colon cancer** risk. (Sec. III)"},
      {q:"The major cause of cervical cancer among infectious mutagens is:", lvl:1, opts:["Helicobacter pylori", "Epstein-Barr virus", "Hepatitis B virus", "Human papillomavirus"], a:3, r:"**HPV** is the major cause of cervical cancer. (Sec. III)"},
      {q:"Helicobacter pylori carries a long-term risk of:", lvl:1, opts:["Cervical carcinoma", "Gastric cancer", "Hepatocellular carcinoma", "Renal cell carcinoma"], a:1, r:"It causes ulcers and carries a long-term risk of **gastric cancer**. (Sec. III)"},
      {q:"Epstein-Barr virus is listed in Table No. 3 as causing:", lvl:1, opts:["Cervical carcinoma only", "Burkitt lymphoma", "Gastric adenocarcinoma only", "Basal cell carcinoma"], a:1, r:"EBV is listed with gastric MALT lymphoma and **Burkitt lymphoma**. (Sec. III)"},
      {q:"A missense mutation is best defined as a base pair substitution that:", lvl:1, opts:["Creates a premature stop codon", "Deletes an entire exon", "Duplicates a whole chromosome arm", "Changes a single amino acid"], a:3, r:"It changes a single amino acid; it is a type of point mutation. (Sec. III)"},
      {q:"In sickle cell anemia, the mutant mRNA codon is:", lvl:1, opts:["`GAG`", "`CUC`", "`GUG`", "`CAC`"], a:2, r:"`GAG` becomes **`GUG`**, so valine replaces glutamic acid. (Sec. III)"},
      {q:"The amino acid substituted into β-globin in sickle cell anemia is:", lvl:1, opts:["Valine", "Alanine", "Glycine", "Leucine"], a:0, r:"**Valine** replaces glutamic acid at position 6. (Sec. III)"},
      {q:"Which three codons are stop codons?", lvl:1, opts:["`UGA`, `UAA`, `UAG`", "`AUG`, `UAA`, `UAG`", "`UGA`, `AUG`, `UAC`", "`CUU`, `CUC`, `CUG`"], a:0, r:"**`UGA`, `UAA`, `UAG`** encode no amino acid and stop protein production. (Sec. III)"},
      {q:"A nonsense mutation results in the coding for:", lvl:1, opts:["A different single amino acid", "A stop or nonsense codon", "An extra methionine residue", "A longer than normal protein"], a:1, r:"It results in a **stop (nonsense) codon**, giving an incomplete protein. (Sec. III)"},
      {q:"Gastroschisis is described in the trans as:", lvl:1, opts:["An extra sixth finger", "An abdominal wall defect", "A structural heart defect", "A cleft of the palate"], a:1, r:"An **abdominal wall defect** where the intestines protrude outside. (Sec. III)"},
      {q:"Which disease is given as an example of a genetic disease that manifests later in life? {OT}", lvl:1, opts:["Cystic fibrosis", "Tay-Sachs disease", "Cri-du-chat syndrome", "Huntington disease"], a:3, r:"Colour blindness and **Huntington disease** are given as late-manifesting. {OT} (Sec. III)"},
      {q:"Which class of genetic disease is caused by numerical or structural abnormalities of chromosomes?", lvl:1, opts:["Chromosomal disorders", "Single-gene disorders", "Complex multigenic disorders", "Somatically acquired mutations"], a:0, r:"**Chromosomal disorders**, for example Down and Turner syndromes. (Sec. IV)"},
      {q:"A key feature of single-gene disorders is that they are:", lvl:1, opts:["Visible on a routine banded karyotype", "Not detectable by chromosome analysis", "Always caused by the environment alone", "Confined to the two sex chromosomes"], a:1, r:"Gene defects are not detectable by chromosome analysis. (Sec. IV)"},
      {q:"Diabetes mellitus and hypertension are classified as:", lvl:1, opts:["Chromosomal disorders", "Single-gene disorders", "Somatically acquired mutations", "Complex multigenic disorders"], a:3, r:"They are **complex multigenic disorders**: genes plus environment. (Sec. IV)"},
      {q:"Somatically acquired mutations are usually the culprit in:", lvl:1, opts:["Mendelian disorders", "Chromosomal trisomies", "Mitochondrial myopathies", "Malignancies"], a:3, r:"They are **usually the culprit in malignancies**. (Sec. IV)"},
      {q:"An autosomal dominant disorder is manifested in which state?", lvl:1, opts:["Heterozygous", "Homozygous recessive", "Hemizygous only", "Mosaic only"], a:0, r:"It is manifested in the **heterozygous state**. (Sec. V)"},
      {q:"If an affected autosomal dominant individual marries an unaffected person, the risk to each child is:", lvl:1, opts:["25%", "75%", "50%", "100%"], a:2, r:"**50% chance** of having the disease. (Sec. V)"},
      {q:"Incomplete penetrance means that an individual carrying the mutant gene:", lvl:1, opts:["Shows a milder phenotype", "Cannot transmit the gene", "Shows no phenotype at all", "Always dies in childhood"], a:2, r:"A proportion of carriers show no phenotype at all. (Sec. V)"},
      {q:"Variable expressivity means that the trait is:", lvl:1, opts:["Absent in some carriers of the gene entirely", "Only expressed in male carriers of the gene", "Expressed in all, but with differing severity", "Only expressed after the age of forty"], a:2, r:"It is **expressed in everyone who carries it**, but with differing severity. (Sec. V)"},
      {q:"Achondroplasia is inherited as:", lvl:1, opts:["Autosomal dominant", "Autosomal recessive", "X-linked recessive", "X-linked dominant"], a:0, r:"Doc Roman: **achondroplasia is autosomal dominant**. (Sec. V)"},
      {q:"In familial hypercholesterolemia, the mutated gene encodes the:", lvl:1, opts:["Receptor for LDL", "Enzyme HMG CoA reductase", "Apolipoprotein B100 ligand", "Hepatic lipase enzyme"], a:0, r:"It is the gene encoding the **receptor for LDL**. (Sec. V)"},
      {q:"Huntington disease appears in Table No. 5 under which system?", lvl:1, opts:["Urinary", "Skeletal", "Metabolic", "Nervous"], a:3, r:"It is listed under the **nervous** system among autosomal dominant disorders. (Sec. V)"},
      {q:"Which category makes up the largest group of Mendelian disorders?", lvl:1, opts:["Autosomal dominant", "Autosomal recessive", "X-linked recessive", "X-linked dominant"], a:1, r:"**Autosomal recessive** disorders are the largest category. (Sec. V)"},
      {q:"In an autosomal recessive disorder, the risk to each sibling of an affected child is:", lvl:1, opts:["One chance in two", "One chance in three", "One chance in eight", "One chance in four"], a:3, r:"Siblings have **one chance in four** of having the trait. (Sec. V)"},
      {q:"Consanguineous marriage becomes important when a recessive mutant gene is:", lvl:1, opts:["Carried on the Y chromosome instead", "Lethal in the heterozygous state", "Caused by a brand-new mutation", "Of low frequency in the population"], a:3, r:"Low population frequency makes consanguinity a strong likelihood. (Sec. V)"},
      {q:"Many of the genes mutated in autosomal recessive disorders encode:", lvl:1, opts:["Structural collagens", "Cell surface receptors", "Enzymes", "Nuclear transcription factors"], a:2, r:"**Many of the mutated genes encode enzymes.** (Sec. V)"},
      {q:"Cystic fibrosis appears in Table No. 6 under which system?", lvl:1, opts:["Hematopoietic", "Endocrine", "Metabolic", "Nervous"], a:2, r:"It is listed under the **metabolic** autosomal recessive disorders. (Sec. V)"},
      {q:"Almost all sex-linked disorders are:", lvl:1, opts:["X-linked and recessive", "Y-linked and dominant", "X-linked and dominant", "Y-linked and recessive"], a:0, r:"All sex-linked disorders are X-linked, and almost all are recessive. (Sec. V)"},
      {q:"There is essentially no Y-linked inheritance because affected males are:", lvl:1, opts:["Always spontaneously aborted", "Protected by the X chromosome", "Always mosaic for the mutation", "Usually infertile"], a:3, r:"Males with Y-linked mutations are **usually infertile**. (Sec. V)"},
      {q:"A male is said to be hemizygous for X genes because he:", lvl:1, opts:["Carries two copies of each X gene", "Carries no copy of any X gene", "Has one copy with no matching allele", "Inactivates one of his X chromosomes"], a:2, r:"Mutant genes on the X have no corresponding alleles on the Y. (Sec. V)"},
      {q:"An affected male with an X-linked recessive disorder transmits the gene to:", lvl:1, opts:["All of his sons", "Half of his sons", "None of his children", "All of his daughters"], a:3, r:"He does not transmit it to sons, but all daughters are carriers. (Sec. V)"},
      {q:"Duchenne muscular dystrophy appears in Table No. 8 under which system?", lvl:1, opts:["Blood", "Musculoskeletal", "Immune", "Nervous"], a:1, r:"It is the **musculoskeletal** X-linked entry. (Sec. V)"},
      {q:"Fragile X syndrome is listed among X-linked disorders under:", lvl:1, opts:["Nervous", "Blood", "Metabolic", "Immune"], a:0, r:"It is the **nervous** system entry in Table No. 8. (Sec. V)"},
      {q:"Alpha-1-antitrypsin deficiency causes emphysema because the body cannot inactivate:", lvl:1, opts:["Pancreatic amylase", "Neutrophil elastase", "Plasma renin", "Lysosomal protease"], a:1, r:"Failure to inactivate **neutrophil elastase** destroys alveolar elastin. (Sec. VI)"},
      {q:"The enzyme missing in albinism is:", lvl:1, opts:["Tyrosine hydroxylase", "Phenylalanine hydroxylase", "Dopa decarboxylase", "Tyrosinase"], a:3, r:"**Tyrosinase**, needed to make melanin from tyrosine. {BK} (Sec. VI)"},
      {q:"In cystic fibrosis the defective transport system handles:", lvl:1, opts:["Sodium and potassium cations", "Calcium and magnesium cations", "Glucose and amino acid solutes", "Chloride and bicarbonate ions"], a:3, r:"It is the **chloride and bicarbonate** transport system. {BK} (Sec. VI)"},
      {q:"The cystic fibrosis gene is located on which chromosome?", lvl:1, opts:["Chromosome 5", "Chromosome 15", "Chromosome 19", "Chromosome 7"], a:3, r:"It is located on **chromosome 7**. (Sec. VI)"},
      {q:"Osteogenesis imperfecta is given as an example of a defect in which protein?", lvl:1, opts:["Dystrophin", "Globin", "Spectrin", "Fibrillin"], a:0, r:"The trans lists collagen, spectrin and **dystrophin (osteogenesis imperfecta)**. (Sec. VI)"},
      {q:"A patient with G6PD deficiency given primaquine develops:", lvl:1, opts:["Aplastic anemia", "Severe hemolytic anemia", "Megaloblastic anemia", "Iron deficiency anemia"], a:1, r:"Primaquine produces **severe hemolytic anemia** in G6PD deficiency. (Sec. VI)"},
      {q:"Marfan syndrome is a disorder of which extracellular glycoprotein?", lvl:1, opts:["Fibrillin-1", "Collagen type III", "Elastin", "Laminin"], a:0, r:"An inherited defect in **fibrillin-1**. (Sec. VII)"},
      {q:"The gene mutated in Marfan syndrome is:", lvl:1, opts:["*FBN2* on chromosome 5q23.31", "*COL3A1* on chromosome 2q32", "*LDLR* on chromosome 19", "*FBN1* on chromosome 15q21.1"], a:3, r:"**FBN1**, mapped on chromosome **15q21.1**. (Sec. VII)"},
      {q:"What proportion of Marfan cases is familial and autosomal dominant?", lvl:1, opts:["30% to 45%", "50% to 60%", "70% to 85%", "95% to 100%"], a:2, r:"**70% to 85%** are familial and autosomal dominant. (Sec. VII)"},
      {q:"Microfibrils provide the scaffolding on which which protein is deposited?", lvl:1, opts:["Procollagen", "Fibronectin", "Tropomyosin", "Tropoelastin"], a:3, r:"They provide the scaffolding on which **tropoelastin** is deposited. (Sec. VII)"},
      {q:"Loss of microfibrils in Marfan syndrome causes excessive activation of:", lvl:1, opts:["Interleukin-6", "Tumour necrosis factor", "Platelet-derived growth factor", "TGF-β"], a:3, r:"Normal microfibrils sequester TGF-β; losing them releases it. {BK} (Sec. VII)"},
      {q:"The ocular change characteristic of Marfan syndrome is:", lvl:1, opts:["Cherry red spot in the macula", "Bilateral cataract formation", "Ectopia lentis", "Retinal detachment"], a:2, r:"Bilateral subluxation or dislocation of the lens, **ectopia lentis**. (Sec. VII)"},
      {q:"The majority of deaths in Marfan syndrome are caused by:", lvl:1, opts:["Respiratory failure from scoliosis", "Rupture or aortic dissection", "Sudden blindness", "Intracranial haemorrhage"], a:1, r:"**Rupture or aortic dissection** of the aorta. (Sec. VII)"},
      {q:"Ehlers-Danlos syndrome is fundamentally a defect in:", lvl:1, opts:["Fibrillin microfibrils", "Fibrillar collagen", "Elastin cross-links", "Membrane spectrin"], a:1, r:"A defect in the synthesis or structure of **fibrillar collagen**. (Sec. VII)"},
      {q:"The mode of inheritance of Ehlers-Danlos syndrome:", lvl:1, opts:["Encompasses all three Mendelian patterns", "Is always autosomal dominant in every variant", "Is always autosomal recessive in every variant", "Is always X-linked recessive in every variant"], a:0, r:"It **encompasses all three Mendelian patterns**. (Sec. VII)"},
      {q:"How many variants of Ehlers-Danlos syndrome does the trans recognise?", lvl:1, opts:["Six", "Three", "Four", "Nine"], a:0, r:"**Six variants** have been recognised. (Sec. VII)"},
      {q:"Vascular Ehlers-Danlos (Type IV) is caused by a defect in which collagen?", lvl:1, opts:["Type I", "Type III", "Type V", "Type VII"], a:1, r:"*COL3A1* → defective **Type III collagen**. (Sec. VII)"},
      {q:"Which Ehlers-Danlos variant is autosomal recessive with fragile sclera and ocular rupture?", lvl:1, opts:["Classical (Type I/II)", "Hypermobile (Type III)", "Arthrochalasia (Type VIIA/B)", "Kyphoscoliotic (Type VI)"], a:3, r:"**Kyphoscoliotic (Type VI)**, from *PLOD1* or *FKBP14*. (Sec. VII)"},
      {q:"Familial hypercholesterolemia is inherited as:", lvl:1, opts:["Autosomal recessive", "X-linked recessive", "Autosomal dominant", "Mitochondrial"], a:2, r:"It is an **autosomal dominant** disorder. (Sec. VIII)"},
      {q:"Approximately what proportion of FH cases is caused by *LDLR* gene mutations?", lvl:1, opts:["About 25%", "About 50%", "About 85%", "About 65%"], a:2, r:"**Approximately 85%** of cases. (Sec. VIII)"},
      {q:"The LDL receptor gene is located on which chromosome?", lvl:1, opts:["Chromosome 7", "Chromosome 19", "Chromosome 15", "Chromosome 21"], a:1, r:"It is located on **chromosome 19**. (Sec. VIII)"},
      {q:"A heterozygote for familial hypercholesterolemia possesses:", lvl:1, opts:["Fully normal receptor numbers", "25% of normal LDL receptors", "Virtually no LDL receptors", "50% of normal LDL receptors"], a:3, r:"Heterozygotes have `50%` of the normal number of high-affinity receptors. (Sec. VIII)"},
      {q:"In which class of LDL receptor mutation is no receptor protein produced at all?", lvl:1, opts:["Class II", "Class III", "Class IV", "Class I"], a:3, r:"**Class I**: complete failure of LDL receptor synthesis. (Sec. VIII)"},
      {q:"In Class II LDL receptor mutations, the receptor protein accumulates in the:", lvl:1, opts:["Golgi apparatus", "Endoplasmic reticulum", "Clathrin-coated pit", "Late endosome"], a:1, r:"Folding defects trap it in the **endoplasmic reticulum**. (Sec. VIII)"},
      {q:"A Class IV LDL receptor mutation prevents:", lvl:1, opts:["Synthesis of the receptor protein", "Binding of the LDL particle", "Transcription of the gene", "Internalization into coated pits"], a:3, r:"Class IV receptors bind normally but **cannot be internalized**. (Sec. VIII)"},
      {q:"The skin lesion characteristic of familial hypercholesterolemia is:", lvl:1, opts:["Café-au-lait macules", "Tendinous xanthomas", "Hyperextensible skin", "Atrophic widened scars"], a:1, r:"FH produces **tendinous xanthomas** and premature atherosclerosis. (Sec. VIII)"},
      {q:"Statins lower LDL by inhibiting which enzyme?", lvl:1, opts:["HMG CoA reductase", "Lipoprotein lipase", "Cholesterol ester transfer protein", "Acyl-CoA cholesterol acyltransferase"], a:0, r:"Statins inhibit **HMG CoA reductase**, so more LDL receptors are made. (Sec. VIII)"},
      {q:"Lysosomes are described by the trans as the:", lvl:1, opts:["Intracellular digestive tract", "Protein folding factory", "Energy powerhouse of the cell", "Nuclear transport channel"], a:0, r:"The **\"intracellular digestive tract\"**. (Sec. IX)"},
      {q:"Secondary accumulation in lysosomal storage disease arises from impaired:", lvl:1, opts:["Transcription", "Glycolysis", "Autophagy", "Endocytosis"], a:2, r:"Impaired **autophagy** gives dysfunctional mitochondria, free radicals and apoptosis. (Sec. IX)"},
      {q:"In Table No. 11, Pompe disease is the type 2 form of which group?", lvl:1, opts:["Glycogenosis", "Sphingolipidoses", "Mucolipidoses", "Fucosidosis"], a:0, r:"**Glycogenosis** type 2, with glycogen accumulating. (Sec. IX)"},
      {q:"The enzyme deficient in Tay-Sachs disease is:", lvl:1, opts:["Sphingomyelinase", "Hexosaminidase A", "Glucocerebrosidase", "Alpha-L-iduronidase"], a:1, r:"The **hexosaminidase α-subunit**, so GM2 ganglioside cannot be catabolized. (Sec. IX)"},
      {q:"Which ethnic group is classically associated with Tay-Sachs disease?", lvl:1, opts:["Ashkenazi Jews", "Mediterranean populations", "Northern Europeans", "Southeast Asians"], a:0, r:"The A of TAYSACHS stands for Ashkenazi Jews. (Sec. IX)"},
      {q:"Infants with Tay-Sachs disease begin to show signs at about what age?", lvl:1, opts:["At birth", "About 6 months", "About 2 years", "About 5 years"], a:1, r:"They appear normal at birth and manifest at about **6 months**. (Sec. IX)"},
      {q:"Death in Tay-Sachs disease typically occurs at age:", lvl:1, opts:["6 to 8 years", "12 to 15 years", "2 to 3 years", "25 to 30 years"], a:2, r:"A vegetative state in 1 to 2 years, then death at **age 2 to 3**. (Sec. IX)"},
      {q:"The cherry red spot in Tay-Sachs disease arises because which retinal cells are swollen?", lvl:1, opts:["Ganglion cells", "Rod photoreceptors", "Retinal pigment epithelial cells", "Müller glial cells"], a:0, r:"**Ganglion cells** in the retina are swollen with GM2 ganglioside. (Sec. IX)"},
      {q:"Niemann-Pick disease types A and B result from deficiency of:", lvl:1, opts:["Hexosaminidase A", "Sphingomyelinase", "Alpha-fucosidase", "Acid maltase"], a:1, r:"Deficiency of **sphingomyelinase**, so sphingomyelin accumulates. (Sec. IX)"},
      {q:"Which Niemann-Pick type shows organomegaly but no CNS involvement?", lvl:1, opts:["Type A", "Type B", "Type C", "All types equally"], a:1, r:"**Type B**: organomegaly without CNS involvement. (Sec. IX)"},
      {q:"Niemann-Pick disease type C is caused by a primary defect in:", lvl:1, opts:["Enzymatic sphingomyelin cleavage", "Mannose-6-phosphate targeting", "Glycosaminoglycan degradation", "Non-enzymatic lipid transport"], a:3, r:"A primary defect in **non-enzymatic lipid transport**, from *NPC1* or *NPC2*. (Sec. IX)"},
      {q:"Which gene accounts for about 95% of Niemann-Pick type C?", lvl:1, opts:["*NPC2*", "*NPC1*", "*SMPD1*", "*HEXA*"], a:1, r:"**NPC1** accounts for 95%. (Sec. IX)"},
      {q:"Gaucher disease is caused by mutations in the gene encoding:", lvl:1, opts:["Sphingomyelinase", "Beta-galactosidase", "Alpha-L-iduronidase", "Glucocerebrosidase"], a:3, r:"Mutations in **glucocerebrosidase**. (Sec. IX)"},
      {q:"Glucocerebroside in Gaucher disease accumulates principally in:", lvl:1, opts:["Neurons", "Phagocytes", "Hepatocytes", "Renal tubular cells"], a:1, r:"It accumulates principally in **phagocytes**. (Sec. IX)"},
      {q:"Which is the most common lysosomal disorder?", lvl:1, opts:["Tay-Sachs disease", "Gaucher disease", "Niemann-Pick disease", "Hurler syndrome"], a:1, r:"**Gaucher disease** is the most common lysosomal disorder. (Sec. IX)"},
      {q:"Which Gaucher type does not involve the brain and is the most common?", lvl:1, opts:["Type II", "Type III", "Type I", "Type IV"], a:2, r:"**Type I**, the chronic non-neuronopathic form. (Sec. IX)"},
      {q:"Cytokines secreted by activated macrophages in Gaucher disease include:", lvl:1, opts:["IL-4, IL-5 and IL-13", "Interferon-gamma only", "Erythropoietin and G-CSF", "IL-1, IL-6 and TNF"], a:3, r:"**IL-1, IL-6 and tumor necrosis factor (TNF)**. (Sec. IX)"},
      {q:"Gaucher cells are described as having which cytoplasmic texture?", lvl:1, opts:["Foamy and finely vacuolated throughout", "Fibrillary, like crumpled tissue paper", "Granular and strongly eosinophilic", "Clear and distended with glycogen"], a:1, r:"Distended phagocytes with a **fibrillary type of cytoplasm**. (Sec. IX)"},
      {q:"The mucopolysaccharidoses are deficiencies of enzymes degrading:", lvl:1, opts:["Gangliosides", "Glycogen chains", "Glycosaminoglycans", "Sphingomyelin"], a:2, r:"Enzymes degrading **mucopolysaccharides (glycosaminoglycans)**. (Sec. X)"},
      {q:"Hurler syndrome (MPS 1-H) results from deficiency of:", lvl:1, opts:["Hexosaminidase A", "Sphingomyelinase", "Alpha-L-iduronidase", "Acid maltase"], a:2, r:"Deficiency of **alpha-L-iduronidase**. (Sec. X)"},
      {q:"Children with Hurler syndrome develop hepatosplenomegaly by what age?", lvl:1, opts:["Within the first week", "By 6 to 24 months", "By 5 to 7 years", "Only in adolescence"], a:1, r:"They appear normal at birth and develop it by **6 to 24 months**. (Sec. X)"},
      {q:"Glycogenosis type I (von Gierke disease) is a deficiency of:", lvl:1, opts:["Acid maltase", "Glucose-6-phosphatase", "Debrancher enzyme", "Muscle phosphorylase"], a:1, r:"**Glucose-6-phosphatase** deficiency. (Sec. X)"},
      {q:"McArdle disease is which glycogenosis type?", lvl:1, opts:["Type V", "Type II", "Type III", "Type VI"], a:0, r:"**Type V**: muscle phosphorylase deficiency. (Sec. X)"},
      {q:"Andersen disease results from deficiency of the:", lvl:1, opts:["Brancher enzyme", "Debrancher enzyme", "Liver phosphorylase", "Acid maltase"], a:0, r:"Glycogenosis type IV: **brancher enzyme** deficiency. (Sec. X)"},
      {q:"Doc's single summary line for glycogen storage disease is that there is:", lvl:1, opts:["High energy output", "Low energy output", "Normal energy with high fat", "Excess glucose in the blood"], a:1, r:"In glycogen storage disease there is low energy output. (Sec. X)"},
      {q:"When a proto-oncogene becomes mutated, it becomes:", lvl:1, opts:["A tumor-suppressor gene", "An oncogene", "A pseudogene", "A silent allele"], a:1, r:"It becomes an **oncogene**, giving uncontrolled cell growth. (Sec. XI)"},
      {q:"Most familial cancers are inherited as:", lvl:1, opts:["Autosomal recessive", "X-linked recessive", "Mitochondrial", "Autosomal dominant"], a:3, r:"Most familial cancers are inherited as autosomal dominant. (Sec. XI)"},
      {q:"A normal karyotype shows how many homologous pairs of autosomes?", lvl:1, opts:["21 pairs", "23 pairs", "24 pairs", "22 pairs"], a:3, r:"**22 homologous pairs of autosomes** plus two sex chromosomes. (Sec. XII)"},
      {q:"G banding of chromosomes uses which stain?", lvl:1, opts:["Periodic acid-Schiff", "Giemsa", "Congo red", "Prussian blue"], a:1, r:"The alternating light and dark bands are **G banding when stained by Giemsa**. (Sec. XII)"},
      {q:"Approximately how many bands are seen per haploid set?", lvl:1, opts:["40 to 80", "100 to 200", "4,000 to 8,000", "400 to 800"], a:3, r:"Approximately **400 to 800 bands** per haploid set. (Sec. XII)"},
      {q:"In cytogenetic shorthand, the letter p designates the:", lvl:1, opts:["Long arm", "Centromere", "Telomere", "Short arm"], a:3, r:"**p = petite**, the short arm; **q** is the long arm. (Sec. XII)"},
      {q:"In the notation `47, XY, +21`, what does the `+21` indicate?", lvl:1, opts:["A deletion of chromosome 21", "An extra chromosome 21", "A ring chromosome 21", "An inverted chromosome 21"], a:1, r:"An **extra chromosome 21**: trisomy 21. (Sec. XII)"},
      {q:"Chromosome regions are numbered in which direction?", lvl:1, opts:["From the telomere inwards", "From the centromere outwards", "From the p arm to the q arm", "Alphabetically by band darkness"], a:1, r:"Regions are **numbered from the centromere outwards**. (Sec. XII)"},
      {q:"The notation `Xp21.2` refers to a segment located in:", lvl:1, opts:["X long arm, region 2, band 1, sub-band 2", "X short arm, region 2, band 1, sub-band 2", "X centromere, region 21, band 2", "X telomere, region 2, band 1"], a:1, r:"The short arm of X, region 2, band 1, sub-band 2. (Sec. XII)"},
      {q:"Euploid is defined as:", lvl:1, opts:["Any exact multiple of the haploid number 23", "Any number of chromosomes above 46 in total", "Exactly 46 chromosomes and no other number", "Any odd number of complete chromosome sets"], a:0, r:"Any exact multiple of the haploid number (23), which is normal. (Sec. XIII)"},
      {q:"The two usual causes of aneuploidy are:", lvl:1, opts:["Deletion and inversion", "Nondisjunction and anaphase lag", "Translocation and ring formation", "Polyspermy and endoreduplication"], a:1, r:"**Nondisjunction** and **anaphase lag**. (Sec. XIII)"},
      {q:"In nondisjunction, the chromosomes:", lvl:1, opts:["Both move to the same pole", "Separate evenly to both poles", "Are lost entirely from the cell", "Fuse into a single ring"], a:0, r:"Both copies move to the same pole, and the opposite pole receives none. (Sec. XIII)"},
      {q:"In anaphase lag, the abnormality arises because one chromatid:", lvl:1, opts:["Duplicates itself twice over", "Fuses with its homologue", "Lags behind and is lost", "Inverts its central segment"], a:2, r:"It lags behind and is lost, failing to join the daughter nucleus. (Sec. XIII)"},
      {q:"In humans, gametes are:", lvl:1, opts:["Haploid, n = 23", "Diploid, 2n = 46", "Triploid, 3n = 69", "Tetraploid, 4n = 92"], a:0, r:"Gametes are haploid, n = 23; body cells are diploid. (Sec. XIII)"},
      {q:"By the trans's figure, a woman of 40 has what risk of a child with Down syndrome? {OT}", lvl:1, opts:["1 in 25", "1 in 700", "1 in 1,550", "1 in 11"], a:3, r:"The trans gives **1 in 11** at age 40. {OT} (Sec. XIII)"},
      {q:"Triploidy in humans corresponds to how many chromosomes?", lvl:1, opts:["46", "92", "138", "69"], a:3, r:"**69 chromosomes**, sometimes written `69, XXX`. (Sec. XIII)"},
      {q:"Triploidy usually results from:", lvl:1, opts:["Nondisjunction of chromosome 21", "Polyspermy", "Robertsonian translocation", "Terminal deletion of 5p"], a:1, r:"**Polyspermy**: one ovum fertilized by more than one sperm. (Sec. XIII)"},
      {q:"Triploidy accounts for approximately what proportion of miscarriages?", lvl:1, opts:["About 2%", "About 5%", "About 40%", "About 15%"], a:3, r:"About **15% of miscarriages**, and 2 to 3% of all pregnancies. (Sec. XIII)"},
      {q:"Which human tissues are noted by the trans to be normally polyploid? {OT}", lvl:1, opts:["Brain and spinal cord", "Liver and placenta", "Kidney and adrenal", "Skin and bone marrow"], a:1, r:"Specialized tissues in the **liver and placenta** are polyploid. {OT} (Sec. XIII)"},
      {q:"A seedless watermelon is produced by crossing a diploid plant with a:", lvl:1, opts:["Tetraploid plant", "Haploid plant", "Triploid plant", "Hexaploid plant"], a:0, r:"Diploid crossed with **tetraploid** gives a triploid seed. (Sec. XIII)"},
      {q:"Cri-du-chat syndrome results from deletion of part of which chromosome?", lvl:1, opts:["Chromosome 14", "Chromosome 18", "Chromosome 21", "Chromosome 5"], a:3, r:"Part of **chromosome 5** is missing; the distal genetic material is lost. (Sec. XIV)"},
      {q:"The name cri-du-chat derives from a French phrase meaning:", lvl:1, opts:["Cry of the child", "Cry of the cat", "Face of the moon", "Hand of the ape"], a:1, r:"It means **\"cry of the cat\"**. {OT} (Sec. XIV)"},
      {q:"A ring chromosome is produced when breaks occur at:", lvl:1, opts:["One end only, with no fusion of the end", "The centromere alone, splitting the arms", "Two points within one arm of the chromosome", "Both ends, with fusion of the damaged ends"], a:3, r:"Breaks at **both ends** with **fusion** of the damaged ends. (Sec. XIV)"},
      {q:"The notation `46, XY, r(14)` describes a karyotype with:", lvl:1, opts:["An extra chromosome 14", "A missing chromosome 14", "A normal count and a ring chromosome 14", "A translocation involving chromosome 14"], a:2, r:"Normal number, normal sex chromosomes, with a ring in chromosome 14. (Sec. XIV)"},
      {q:"An inversion involves how many breaks within a single chromosome?", lvl:1, opts:["One", "Three", "Four", "Two"], a:3, r:"**Two breaks**, with reincorporation of the inverted intervening segment. (Sec. XIV)"},
      {q:"Which two diseases does the trans attribute to inversions?", lvl:1, opts:["Sickle cell anemia and thalassemia", "Marfan and Ehlers-Danlos syndromes", "Down and Patau syndromes", "Haemophilia A and Hunter syndrome"], a:3, r:"**Haemophilia A** and **Hunter syndrome**. (Sec. XIV)"},
      {q:"A paracentric inversion is one in which the breaks lie:", lvl:1, opts:["On opposite sides of the centromere", "At both telomeres", "Within the centromere itself", "Within only one arm of the chromosome"], a:3, r:"It involves **only one arm**, so the centromere is excluded. (Sec. XIV)"},
      {q:"An isochromosome consists of:", lvl:1, opts:["Two short arms only, or two long arms", "One short and one long arm fused together", "A single chromosome joined end to end", "Three complete chromosome arms in a row"], a:0, r:"One arm is lost and the other duplicated, giving two short or two long arms. (Sec. XIV)"},
      {q:"In `i(X)(q10)`, which arm of the X chromosome has been lost?", lvl:1, opts:["The q long arm", "The p short arm", "Both arms equally", "Neither arm"], a:1, r:"The **p arm was lost**, so the q arm is duplicated. {OT} (Sec. XIV)"},
      {q:"In a balanced reciprocal translocation, the carrier is usually:", lvl:1, opts:["Severely malformed at birth", "Infertile in every case", "Phenotypically normal", "Affected only after puberty"], a:2, r:"Carriers are **most often phenotypically normal**, since no material is lost. {OT} (Sec. XIV)"},
      {q:"Robertsonian translocation carriers are asymptomatic but often produce:", lvl:1, opts:["Triploid gametes", "No gametes at all", "Only female offspring", "Unbalanced gametes"], a:3, r:"They produce **unbalanced gametes** giving monosomy or trisomy zygotes. (Sec. XIV)"},
      {q:"Besides Down syndrome, which condition is a risk when a Robertsonian translocation is passed on?", lvl:1, opts:["Turner syndrome", "Klinefelter syndrome", "Cri-du-chat syndrome", "Patau syndrome"], a:3, r:"There is also a risk of **Patau syndrome**. (Sec. XIV)"},
      {q:"Down syndrome occurs at what frequency in the United States?", lvl:1, opts:["1 in 70 births", "1 in 700 births", "1 in 2,500 births", "1 in 7,000 births"], a:1, r:"**1 in 700 births** in the US. (Sec. XV)"},
      {q:"What proportion of Down syndrome cases is free trisomy 21?", lvl:1, opts:["About 60%", "About 95%", "About 75%", "About 85%"], a:1, r:"`95%` have trisomy 21; 4% derive from a Robertsonian translocation. (Sec. XV)"},
      {q:"For mothers older than 45, the frequency of Down syndrome is:", lvl:1, opts:["1 in 25 live births", "1 in 250 live births", "1 in 700 live births", "1 in 1,550 live births"], a:0, r:"**1 in 25 live births** for mothers older than 45. (Sec. XV)"},
      {q:"Most cases of Down syndrome result from meiotic nondisjunction in the:", lvl:1, opts:["Sperm", "Zygote after fertilization", "Ovum", "Placental trophoblast"], a:2, r:"Most result from meiotic nondisjunction of chromosome 21 **in the ovum**. (Sec. XV)"},
      {q:"Which triad is listed as the diagnostic clinical features of Down syndrome?", lvl:1, opts:["Webbed neck, broad chest and short stature", "Coarse facies, growth retardation and hepatosplenomegaly", "Tall stature, long limbs and lens dislocation", "Flat facial profile, oblique palpebral fissures, epicanthic folds"], a:3, r:"Flat facial profile, oblique palpebral fissures, epicanthic folds. (Sec. XV)"},
      {q:"What proportion of Down syndrome patients has congenital heart disease?", lvl:1, opts:["10%", "25%", "40%", "70%"], a:2, r:"`40%` have congenital heart disease. (Sec. XV)"},
      {q:"The increased risk of acute leukemia in Down syndrome is:", lvl:1, opts:["2-fold to 3-fold", "5-fold to 8-fold", "50-fold to 100-fold", "10-fold to 20-fold"], a:3, r:"A **10-fold to 20-fold** increased risk. (Sec. XV)"},
      {q:"Trisomy 18 is also known as:", lvl:1, opts:["Patau syndrome", "Edwards syndrome", "Turner syndrome", "Hurler syndrome"], a:1, r:"Trisomy 18 is Edwards syndrome; trisomy 13 is Patau syndrome. (Sec. XV)"},
      {q:"Klinefelter syndrome is characterised by:", lvl:1, opts:["Female hypogonadism", "Ambiguous external genitalia", "Male hypogonadism", "Normal gonadal function"], a:2, r:"**Male hypogonadism**, with two or more X and one or more Y. (Sec. XVI)"},
      {q:"The classic karyotype of Klinefelter syndrome is:", lvl:1, opts:["`47, XXY`", "`45, X`", "`46, XY`", "`47, XYY`"], a:0, r:"**`47, XXY`**, found in 90% of cases. (Sec. XVI)"},
      {q:"Klinefelter syndrome occurs in how many live male births?", lvl:1, opts:["1 in 66", "1 in 660", "1 in 2,500", "1 in 7,000"], a:1, r:"**1 in 660 live male births.** (Sec. XVI)"},
      {q:"Testicular abnormality in Klinefelter syndrome does not develop before:", lvl:1, opts:["The neonatal period", "Early childhood", "Early puberty", "The fourth decade"], a:2, r:"It does not develop before **early puberty**. (Sec. XVI)"},
      {q:"Turner syndrome results from:", lvl:1, opts:["An extra X chromosome in a male", "Complete or partial monosomy of X", "Trisomy of chromosome 18", "Deletion of the Y chromosome"], a:1, r:"Complete or partial monosomy of the X chromosome. (Sec. XVI)"},
      {q:"Turner syndrome occurs in how many live-born females?", lvl:1, opts:["1 in 250", "1 in 2,500", "1 in 660", "1 in 10,000"], a:1, r:"**1 in 2,500 live-born females.** (Sec. XVI)"},
      {q:"What proportion of Turner patients is missing an entire X chromosome?", lvl:1, opts:["57%", "17%", "37%", "97%"], a:0, r:"`57%` are `45, X`. (Sec. XVI)"},
      {q:"Genetic sex is determined by the presence or absence of:", lvl:1, opts:["A Y chromosome", "A second X chromosome", "A Barr body", "An autosomal SRY copy"], a:0, r:"Genetic sex is determined by the presence or absence of a Y chromosome. (Sec. XVI)"},
      {q:"A true hermaphrodite is defined by the presence of:", lvl:1, opts:["Male external genitalia with ovaries", "A `47, XXY` karyotype", "Absent gonadal tissue entirely", "Both ovarian and testicular tissues"], a:3, r:"**Both ovarian and testicular tissues.** (Sec. XVI)"},
      {q:"A female pseudohermaphrodite has:", lvl:1, opts:["Testes with female external genitalia", "Ovaries with male external genitalia", "Both ovarian and testicular tissue", "No internal reproductive organs"], a:1, r:"She has **ovaries but male external genitalia**. (Sec. XVI)"},
      {q:"If Peter Dinklage (Aa) marries a woman of average stature (aa), the chance of an achondroplastic child is:", lvl:1, opts:["25%", "75%", "100%", "50%"], a:3, r:"`50%`; the genotypic ratio is 2 Aa : 2 aa. (Sec. XVII)"},
      {q:"If two achondroplastic individuals (Aa × Aa) marry, the chance of an achondroplastic child among living offspring is:", lvl:1, opts:["25%", "50%", "67%", "100%"], a:2, r:"`67%`, or 2 out of 3 chances among living offspring. (Sec. XVII)"},
      {q:"Which clinical use of genetics does the trans tie specifically to oncology?", lvl:1, opts:["Targeted therapy", "Prenatal diagnosis", "Genetic counselling", "Whole genome sequencing"], a:0, r:"**Targeted therapy** is important in the field of oncology, especially breast cancers. (Sec. XVII)"},
      {q:"Pharmacogenomics addresses the fact that:", lvl:1, opts:["All patients respond identically to a given dose of a drug", "Drugs can permanently alter the germline of the patient", "Drug metabolism is entirely unrelated to the genotype", "Some patients are adversely affected by drugs and others are not"], a:3, r:"Some patients will be adversely affected by drugs, others will not. (Sec. XVII)"},
      {q:"Mutagens may produce DNA alterations that are:", lvl:2, opts:["Always harmful, without any exception", "Silent, harmful, or rarely beneficial", "Always repaired before the next mitosis", "Only ever expressed in the germ cells"], a:1, r:"They may be silent, harmful, or rarely beneficial, the basis of evolution. {OT} (Sec. III)"},
      {q:"A patient has a tall habitus, lens dislocation and a dilated aortic root. The defective protein is:", lvl:2, opts:["Type III collagen", "Fibrillin-1", "Dystrophin", "Spectrin"], a:1, r:"The Marfan triad of skeleton, eyes and aorta points to **fibrillin-1**. (Sec. VII)"},
      {q:"A child has coarse facial features, hepatosplenomegaly from 1 year and skeletal deformity. The likely diagnosis is:", lvl:2, opts:["Tay-Sachs disease", "Hurler syndrome", "Gaucher type I", "Marfan syndrome"], a:1, r:"**Hurler syndrome (MPS 1-H)**, alpha-L-iduronidase deficiency. (Sec. X)"},
      {q:"An infant is normal at birth, regresses at 6 months, is blind and flaccid, and has a cherry red spot with a normal-sized liver. The diagnosis is:", lvl:2, opts:["Niemann-Pick type A", "Gaucher type II", "Hurler syndrome", "Tay-Sachs disease"], a:3, r:"**Tay-Sachs disease**: cherry red spot without organomegaly. (Sec. IX)"},
      {q:"A karyotype reads `45, X`. The diagnosis is:", lvl:2, opts:["Turner syndrome", "Klinefelter syndrome", "Down syndrome", "Patau syndrome"], a:0, r:"**Turner syndrome**, complete monosomy of the X. (Sec. XVI)"},
      {q:"A newborn has a high-pitched cat-like cry and microcephaly. The expected cytogenetic finding is:", lvl:2, opts:["A 5p deletion", "Trisomy 21", "A ring chromosome 14", "An X isochromosome"], a:0, r:"**Cri-du-chat syndrome**: part of chromosome 5 is deleted. (Sec. XIV)"},
      {q:"A couple has had three first-trimester miscarriages and both partners are healthy. Which finding best explains this?", lvl:2, opts:["A balanced reciprocal translocation in one partner", "Free trisomy 21 in one partner", "A paracentric inversion with no breakpoint effect", "Homozygous familial hypercholesterolemia"], a:0, r:"A **balanced translocation** carrier is normal but produces unbalanced gametes. (Sec. XIV)"},
      {q:"A tall infertile man with gynaecomastia is found to have 47 chromosomes. The expected complement is:", lvl:2, opts:["`47, XY, +21`", "`47, XYY`", "`47, XXY`", "`47, XX, +18`"], a:2, r:"Klinefelter syndrome, `47, XXY`, the pattern in 90% of cases. (Sec. XVI)"},
      {q:"Which finding would make you favour Niemann-Pick type A over Tay-Sachs disease in an infant with a cherry red spot?", lvl:2, opts:["Normal liver and spleen size on examination", "Onset of regression at about 6 months", "Ashkenazi Jewish ancestry in the family", "Hepatosplenomegaly from about 3 months"], a:3, r:"Hepatosplenomegaly by around 3 months points to Niemann-Pick A. (Sec. IX)"},
      {q:"A man with haemophilia A marries an unaffected non-carrier woman. The expected outcome is:", lvl:2, opts:["All sons affected, all daughters normal", "All daughters carriers, all sons unaffected", "Half the sons and half the daughters affected", "All children affected"], a:1, r:"An affected male gives his X to every daughter, so all daughters are carriers. (Sec. V)"},
      {q:"Which observation would most strongly suggest incomplete penetrance rather than variable expressivity?", lvl:2, opts:["Two affected siblings of differing severity", "An affected mother and a more severely affected child", "An obligate carrier with no detectable features", "A carrier whose disease began unusually late"], a:2, r:"No phenotype at all in a carrier is incomplete penetrance. (Sec. V)"},
      {q:"A statin is least likely to lower LDL effectively in which patient?", lvl:2, opts:["A homozygote with Class I mutations", "A heterozygote with Class III mutations", "A heterozygote with Class II mutations", "A heterozygote with Class IV mutations"], a:0, r:"A Class I homozygote makes no receptor protein for the feedback to upregulate. (Sec. VIII)"},
      {q:"Which pair correctly matches the glycogenosis with its presentation?", lvl:2, opts:["Von Gierke with exercise cramps", "McArdle with fasting hypoglycemia", "Pompe with pure muscle phosphorylase loss", "Von Gierke with fasting hypoglycemia"], a:3, r:"Von Gierke (type I) is hepatic, giving fasting hypoglycemia. (Sec. X)"},
      {q:"Which statement best distinguishes nondisjunction from anaphase lag?", lvl:2, opts:["Chromosomes fail to replicate in anaphase lag", "Nondisjunction only occurs in mitosis", "Anaphase lag always produces trisomy", "Both copies travel to one pole in nondisjunction"], a:3, r:"In nondisjunction both copies move to one pole; in anaphase lag one is lost. (Sec. XIII)"},
      {q:"Why does a pericentric inversion carry more risk to offspring than a paracentric one?", lvl:2, opts:["It always deletes a whole chromosome arm outright", "It duplicates the entire long arm of the chromosome", "It prevents the chromosome from replicating at all", "It includes the centromere, so material can be lost"], a:3, r:"The breaks lie on **opposite sides of the centromere**, so material is lost on division. (Sec. XIV)"},
      {q:"A fetus has triploidy. The most likely mechanism is:", lvl:2, opts:["Meiotic nondisjunction of chromosome 21", "Fertilization of one egg by two sperm", "Terminal deletion of chromosome 5p", "Robertsonian fusion of two acrocentrics"], a:1, r:"**Polyspermy**: fertilization of an egg by two sperm. (Sec. XIII)"},
      {q:"Which mutation type would most likely abolish a protein entirely rather than alter it?", lvl:2, opts:["A missense change late in the gene", "A silent third-base substitution", "A nonsense change early in the gene", "A paracentric inversion elsewhere"], a:2, r:"An early nonsense mutation truncates the protein before its functional domains. (Sec. III)"}
    ]},
/* M5.1 part k: cases and prof banks */
    {key:"cases", label:"Clinical Reasoning", items:[
      {q:"A 3-year-old girl has had three pneumonias, steatorrhoea and poor weight gain. A sweat test is abnormal. Her parents are both well. What is the inheritance and the defective process?", lvl:3, opts:["Autosomal dominant; LDL receptor recycling in the liver", "X-linked recessive; dystrophin production in muscle", "Autosomal recessive; chloride and bicarbonate transport", "Chromosomal; complete monosomy of the X chromosome"], a:2, r:"Cystic fibrosis is **autosomal recessive**, with defective chloride and bicarbonate transport; the gene is on chromosome 7. Well parents are obligate carriers. (Sec. V, VI)"},
      {q:"A 16-year-old boy, 193 cm tall, has arachnodactyly, a thumb that reaches beyond his wrist and a systolic click. Echocardiography shows a dilated aortic root. What must be monitored lifelong?", lvl:3, opts:["Fasting blood glucose", "The aortic root diameter", "Serum alpha-1-antitrypsin", "Urinary glycosaminoglycans"], a:1, r:"Marfan deaths are mostly from **rupture or aortic dissection**, so serial imaging of the aortic root is the priority. (Sec. VII)"},
      {q:"A 35-year-old woman has thin translucent skin, easy bruising and a sudden catastrophic bowel perforation with no trauma. Which variant does this picture fit?", lvl:3, opts:["Classical EDS from COL5A1", "Hypermobile EDS of unknown gene", "Vascular EDS from COL3A1", "Kyphoscoliotic EDS from PLOD1"], a:2, r:"Vascular EDS (Type IV): *COL3A1*, defective Type III collagen, with arterial, intestinal and uterine rupture. (Sec. VII)"},
      {q:"A 9-year-old boy has tendon xanthomas and a total cholesterol of 9 mmol/L. His father had a myocardial infarction at 41. What is the mechanism?", lvl:3, opts:["Overproduction of HMG CoA reductase", "Failure to inactivate neutrophil elastase", "Reduced hepatic clearance of LDL", "Accumulation of glucocerebroside"], a:2, r:"Familial hypercholesterolemia: *LDLR* mutations give **reduced hepatic clearance of LDL**. (Sec. VIII)"},
      {q:"An Ashkenazi infant was normal until 6 months, now cannot sit, is blind, and has a cherry red spot. The liver and spleen are not enlarged. Which enzyme is deficient?", lvl:3, opts:["Hexosaminidase A", "Sphingomyelinase", "Glucocerebrosidase", "Alpha-L-iduronidase"], a:0, r:"Tay-Sachs disease: **hexosaminidase A**, GM2 ganglioside storage, death at 2 to 3 years. (Sec. IX)"},
      {q:"A 4-month-old has a huge liver and spleen, failure to thrive and a cherry red spot. Which disease best fits?", lvl:3, opts:["Tay-Sachs disease", "Niemann-Pick type A", "Gaucher type I", "Von Gierke disease"], a:1, r:"Niemann-Pick type A: sphingomyelinase deficiency with organomegaly from about 3 months plus CNS involvement. (Sec. IX)"},
      {q:"An adult of European Jewish descent has splenomegaly, bone pain and pancytopenia but a normal neurological examination. Marrow shows large cells with crumpled-tissue-paper cytoplasm. The diagnosis is:", lvl:3, opts:["Gaucher disease type I", "Gaucher disease type II", "Niemann-Pick type C", "Hurler syndrome"], a:0, r:"Gaucher type I, chronic non-neuronopathic, with splenic and skeletal involvement and Gaucher cells. (Sec. IX)"},
      {q:"A 20-year-old gets severe cramps and dark urine after sprinting, but his fasting glucose is always normal. Which enzyme is deficient?", lvl:3, opts:["Glucose-6-phosphatase", "Acid maltase", "Debrancher enzyme", "Muscle phosphorylase"], a:3, r:"McArdle disease (type V): **muscle phosphorylase**. Muscle has no glucose-6-phosphatase, so blood sugar is unaffected. (Sec. X)"},
      {q:"An infant has a protuberant abdomen from massive hepatomegaly and documented hypoglycemia after short fasts. Which glycogenosis is this?", lvl:3, opts:["Type I, von Gierke", "Type II, Pompe", "Type V, McArdle", "Type IV, Andersen"], a:0, r:"Von Gierke (type I), glucose-6-phosphatase deficiency: the hepatic form. (Sec. X)"},
      {q:"A newborn has microcephaly, a round face, low-set ears and a cry resembling a cat. The karyotype count is normal. What explains the findings?", lvl:3, opts:["Trisomy of chromosome 21", "Ring formation on chromosome 14", "Reciprocal translocation of 4 and 20", "Deletion of distal chromosome 5p"], a:3, r:"Cri-du-chat: a **5p deletion**. The chromosome number is the same, but distal material is lost. (Sec. XIV)"},
      {q:"A healthy 30-year-old woman has had four miscarriages. Karyotyping shows exchanged segments between chromosomes 4 and 20 with nothing missing. What should she be told?", lvl:3, opts:["She will develop symptoms after age 40", "Her karyotype is a normal variant with no consequence", "She has partial monosomy and needs treatment", "She is a balanced carrier at risk of unbalanced gametes"], a:3, r:"She is a balanced reciprocal translocation carrier: phenotypically normal, but her gametes may be unbalanced. (Sec. XIV)"},
      {q:"A 42-year-old woman is pregnant. Which risk is most increased by her age, and by which mechanism?", lvl:3, opts:["Achondroplasia, from a new FGFR3 mutation in sperm", "Trisomy 21, from meiotic nondisjunction in the ovum", "Cystic fibrosis, from a new CFTR mutation in the ovum", "Cri-du-chat, from a terminal deletion of 5p"], a:1, r:"Maternal age raises **nondisjunction**; the trans gives 1 in 11 at 40 and 1 in 25 over 45. (Sec. XIII, XV)"},
      {q:"A newborn has a flat facial profile, oblique palpebral fissures, epicanthic folds and a murmur. FISH shows three red signals for chromosome 21. What else must be screened for?", lvl:3, opts:["Lens dislocation and aortic dilation", "Ovarian dysgenesis and short stature", "Hepatosplenomegaly and corneal clouding", "Congenital heart disease and leukemia"], a:3, r:"Down syndrome: 40% congenital heart disease and a 10 to 20 fold leukemia risk. (Sec. XV)"},
      {q:"A 15-year-old girl has not begun puberty, is short, and has a webbed neck. Her karyotype shows 45 chromosomes. What is the defect?", lvl:3, opts:["An extra X chromosome in a male", "Trisomy of chromosome 18 in a female", "Complete monosomy of the X chromosome", "A ring formed from the X chromosome"], a:2, r:"**Turner syndrome, `45, X`**: complete or partial monosomy of the X, found in 57% of cases. (Sec. XVI)"},
      {q:"A soldier develops dark urine and jaundice days after starting antimalarial prophylaxis. Which deficiency explains this?", lvl:3, opts:["Glucose-6-phosphate dehydrogenase", "Alpha-1-antitrypsin, the elastase inhibitor", "Hexosaminidase A, the GM2 ganglioside enzyme", "Alpha-L-iduronidase, the Hurler enzyme"], a:0, r:"**G6PD deficiency** plus primaquine produces severe hemolytic anemia: pharmacogenetics. (Sec. VI)"},
      {q:"Two average-stature parents have a child with achondroplasia. What is the most likely explanation?", lvl:3, opts:["Both parents are silent carriers", "A new dominant mutation arose in a gamete", "The child has a chromosomal trisomy", "The condition skipped a generation by imprinting"], a:1, r:"Most achondroplasia arises as a new dominant mutation, chiefly in the paternal germline. (Sec. V, XVII)"},
      {q:"A pedigree shows affected males in several generations, always through unaffected women, with no father-to-son transmission. The pattern is:", lvl:3, opts:["Autosomal dominant", "Autosomal recessive", "Mitochondrial", "X-linked recessive"], a:3, r:"**X-linked recessive**: no male-to-male transmission, carrier daughters, affected grandsons. (Sec. V)"},
      {q:"An albino child has normally pigmented parents. Which classification and mechanism apply?", lvl:3, opts:["Autosomal dominant receptor defect in the LDLR gene", "X-linked recessive transport defect in the CFTR gene", "Autosomal recessive enzyme defect in tyrosinase", "Chromosomal deletion of the distal part of 5p"], a:2, r:"Albinism is an **enzyme defect** (tyrosinase), and enzyme defects characteristically behave recessively. {BK} (Sec. V, VI)"},
      {q:"A smoker aged 60 has a lung adenocarcinoma with KRAS mutations in every tumour cell. His children ask about their risk. What is correct?", lvl:3, opts:["The mutation is somatic and is not transmitted", "Each child has a 50% risk of the same mutation", "All children will be obligate carriers", "The mutation will appear only in sons"], a:0, r:"Cancer-causing mutations usually affect **somatic cells** and are not passed in the germ line. (Sec. XI)"},
      {q:"A patient has 46 chromosomes but one chromosome 14 is circular. How is this written and what is the consequence?", lvl:3, opts:["`47, XY, +14`, with one extra whole chromosome 14", "`45, XY, -14`, with complete monosomy of that pair", "`46, XY, r(14)`, with loss of the fused end segments", "`46, XY, i(14)`, with two identical long arms only"], a:2, r:"**`46, XY, r(14)`**: a ring forms when breaks at both ends fuse, and significant lost material gives abnormalities. (Sec. XIV)"},
      {q:"An X chromosome is found to consist of two long arms joined at the centromere. What is the dosage consequence?", lvl:3, opts:["Trisomy for every gene on the X chromosome equally", "Monosomy for p arm genes and trisomy for q arm genes", "Complete loss of the whole X chromosome from the cell", "A balanced rearrangement leaving dosage entirely normal"], a:1, r:"`i(X)(q10)`: the p arm is lost and the q arm duplicated, giving monosomy for p genes and trisomy for q genes. (Sec. XIV)"},
      {q:"A child of a Robertsonian translocation carrier has Down syndrome. What proportion of Down syndrome arises this way?", lvl:3, opts:["About 25%", "About 4%", "About 57%", "About 95%"], a:1, r:"`4%` of cases derive from a Robertsonian translocation; 95% are free trisomy 21. (Sec. XIV, XV)"},
      {q:"A fetus with multiple malformations including holoprosencephaly, cleft lip and clubfoot miscarries. Karyotype shows 69 chromosomes. What happened?", lvl:3, opts:["Trisomy 13 from nondisjunction", "Tetraploidy from failed cytokinesis", "Monosomy X from paternal loss", "Triploidy, usually from polyspermy"], a:3, r:"Triploidy (69), usually from polyspermy, with CNS, craniofacial, cardiac and limb malformations. (Sec. XIII)"},
      {q:"An infertile man has azoospermia, long limbs and gynaecomastia, with normal childhood development. Why were there no findings before puberty?", lvl:3, opts:["The extra X chromosome is only inherited at puberty", "The karyotype itself changes during adolescence", "Gynaecomastia is always the first sign seen at birth", "Testicular abnormality does not develop before early puberty"], a:3, r:"In Klinefelter syndrome, testicular abnormality does not develop before early puberty. (Sec. XVI)"},
      {q:"A patient with emphysema at 38 has never smoked. Which inherited defect should be considered and why?", lvl:3, opts:["Fibrillin-1 defect, with excessive TGF-beta signalling", "Alpha-1-antitrypsin deficiency, with unopposed elastase", "Hexosaminidase deficiency, with GM2 ganglioside storage", "Glucocerebrosidase defect, with Gaucher cells in marrow"], a:1, r:"**Alpha-1-antitrypsin deficiency**: unopposed **neutrophil elastase** destroys alveolar elastin. (Sec. VI)"},
      {q:"A chromosome has a segment reinserted the wrong way round, with both breakpoints in the long arm. The carrier is well. What is the risk?", lvl:3, opts:["Certain disease in the carrier later in adult life", "Complete infertility in every carrier without exception", "Unbalanced gametes if crossing over occurs in the loop", "Immediate loss of the whole chromosome arm at mitosis"], a:2, r:"An inversion loses no material in the carrier, but crossing over within the inversion loop gives unbalanced gametes. (Sec. XIV)"},
      {q:"Two healthy parents have a child with a lysosomal storage disease. Their next pregnancy carries what risk, and why?", lvl:3, opts:["50%, because one parent carries a dominant disease allele", "Near zero, because the causative mutation was somatic only", "25%, because both parents are carriers of a recessive allele", "100%, because the trait is fully penetrant in every child"], a:2, r:"Lysosomal enzyme defects are **autosomal recessive**, so each sibling has **one chance in four**. (Sec. V, IX)"},
      {q:"A patient's tumour responds to a drug chosen after sequencing the tumour's driver mutation. Which clinical application is this?", lvl:3, opts:["Prenatal diagnosis", "Targeted therapy", "Genetic counselling", "Carrier screening"], a:1, r:"**Targeted therapy**, which Doc notes is important in oncology, especially breast cancers. (Sec. XVII)"},
      {q:"A medical student argues that a child with congenital rubella syndrome has a genetic disease. Why is this wrong?", lvl:3, opts:["Congenital always implies an inherited mutation in the germline", "The genetic material was in fact abnormal in the germ cell", "The damage was caused by a virus, not by abnormal genetic material", "All congenital disease is chromosomal in origin by definition"], a:2, r:"It is congenital but not genetic: the cause was a maternal infection, and the child's DNA is normal. (Sec. I)"},
      {q:"A heterozygote for a lysosomal enzyme deficiency is completely asymptomatic. The best explanation is that enzymes:", lvl:3, opts:["Are consumed stoichiometrically in the product", "Are produced only from the paternal allele", "Have substantial functional reserve as catalysts", "Cannot be made from a single gene copy"], a:2, r:"Enzymes act catalytically, so 50% of normal is usually sufficient; this is why enzyme defects are recessive. (Sec. V)"},
      {q:"A fetus is found to have 92 chromosomes. What is the expected outcome and the correct term?", lvl:3, opts:["Triploidy, which is usually survivable", "Aneuploidy, which is compatible with life", "Euploidy, which is entirely normal", "Tetraploidy, which is a lethal event"], a:3, r:"Tetraploidy (`92, XXXX`) is polyploidy, and triploid and tetraploid situations are **lethal**. (Sec. XIII)"}
    ]},
    {key:"prof", label:"Integration and Exam Patterns", items:[
      {q:"Pattern: a stem gives a tall patient with lax joints and asks what will kill them. The discriminating feature is:", lvl:4, opts:["Whether the defect is in fibrillin or in collagen", "Whether the patient is male or female by sex", "Whether the parents of the patient are consanguineous", "Whether the onset of symptoms was before puberty"], a:0, r:"Fibrillin (Marfan) dissects the aorta; collagen (vascular EDS) ruptures arteries, bowel and uterus. Both give laxity; the fibre decides the lethal lesion. (Sec. VII)"},
      {q:"Pattern: a cherry red spot is described and four storage diseases are offered. The deciding question is:", lvl:4, opts:["Is the affected child male or female", "Was the onset at birth or later on", "Is the liver and spleen enlarged or not", "Is there a family history recorded"], a:2, r:"Cherry red spot with organomegaly → Niemann-Pick A; without it → Tay-Sachs. Both store lipid in retinal ganglion cells. (Sec. IX)"},
      {q:"Pattern: a question offers both 75% and 67% for two affected dominant parents. You should ask:", lvl:4, opts:["Whether the homozygote survives to be counted", "Whether the father or mother is affected", "Whether penetrance is complete in the family", "Whether the gene is on an autosome"], a:0, r:"If the homozygote is lethal, as in achondroplasia, the 3:1 ratio becomes 2:1 among survivors, which is 67%. (Sec. XVII)"},
      {q:"Pattern: a stem describes a healthy adult whose pregnancies keep failing. The usual answer class is:", lvl:4, opts:["A free trisomy in the parent", "A new dominant point mutation", "A balanced structural rearrangement", "A somatic mutation in the ovary"], a:2, r:"A balanced translocation or inversion carrier is well but makes unbalanced gametes. Normal phenotype plus abnormal pregnancies is the signature. (Sec. XIV)"},
      {q:"Pattern: a karyotype is quoted and you must decide whether it explains the phenotype. The first check is:", lvl:4, opts:["Whether the count and the abnormality agree", "Whether the sex chromosomes are listed first", "Whether the bands exceed 800 per haploid set", "Whether the stain used was Giemsa"], a:0, r:"A normal count does not mean a normal karyotype: `46, XY, r(14)` counts 46 yet has lost material. Read count, sex, then abnormality. (Sec. XII, XIV)"},
      {q:"Pattern: a disease is named and you must predict its inheritance without being told. The most reliable rule is:", lvl:4, opts:["Ask whether the protein is an enzyme or a structural protein", "Ask whether the disease is common or rare in the population", "Ask whether it presents in childhood or in adulthood instead", "Ask which organ system the disease is listed under first"], a:0, r:"Enzyme → recessive (half the catalyst is enough); structural protein → dominant (bricks are used stoichiometrically, and mutants can act dominant-negative). (Sec. V)"},
      {q:"Pattern: a parent's age is emphasised in the stem. Which risk is being signalled?", lvl:4, opts:["Both parental ages signal chromosomal aneuploidy to an equal degree", "Maternal age signals aneuploidy, paternal age signals new point mutations", "Maternal age signals new point mutations in the ovum and nothing else", "Paternal age signals polyploidy and early first-trimester miscarriage"], a:1, r:"Oocytes arrest in prophase I for decades, so cohesins decay and nondisjunction rises with maternal age; spermatogonia divide continually, so replication errors rise with paternal age. (Sec. XIII, XVII)"},
      {q:"Pattern: an exam asks why a treatment fails in a homozygote but works in a heterozygote. The general principle is:", lvl:4, opts:["The drug repairs the mutated sequence directly", "Homozygotes metabolise all drugs faster", "Heterozygotes absorb the drug more completely", "The drug exploits the surviving normal allele"], a:3, r:"Statins lower cholesterol by upregulating LDL receptors; a homozygote with no normal LDLR allele has nothing to upregulate. (Sec. VIII)"},
      {q:"Pattern: a question contrasts a trisomy that survives with one that does not. The determining factor is:", lvl:4, opts:["How many genes the chromosome carries", "Which parent contributed the extra copy", "Whether the child is male or female", "Whether banding was done at high resolution"], a:0, r:"Dosage imbalance scales with gene number, so the small, gene-poor chromosomes 21, 18 and 13 are the survivable trisomies. (Sec. XV)"},
      {q:"Pattern: a stem says the mutation was found in every cell of the tumour. The counselling answer is:", lvl:4, opts:["It is germline, so each child has a 50% risk", "It is chromosomal, so a karyotype must be done", "It is multigenic, so lifestyle alone decides risk", "It is somatic, so offspring are not at raised risk"], a:3, r:"Every tumour cell descends from one mutated somatic cell; the germline was never involved, so nothing is transmitted. (Sec. XI)"}
    ]}
  ],
  match: [
    {id:"m5.1-match1", title:"Mutation type and consequence", left:"Term", right:"Consequence", pairs:[
      ["Missense mutation","One amino acid changed in the protein"],["Nonsense mutation","A premature stop codon truncates the protein"],["Germline mutation","Transmitted to the offspring"],["Somatic mutation","Confined to one cell lineage, leads to cancer"],["Silent alteration","No change in the protein product"]
    ]},
    {id:"m5.1-match2", title:"Mutagen and manifestation", left:"Mutagen", right:"Manifestation", pairs:[
      ["UV radiation","Squamous cell carcinoma of the skin"],["X-rays in utero","Microcephaly in the fetus"],["Human papillomavirus","Cervical carcinoma"],["Helicobacter pylori","Gastric adenocarcinoma"],["Epstein-Barr virus","Burkitt lymphoma"]
    ], extra:["Nutmeg liver"]},
    {id:"m5.1-match3", title:"Defective protein and disease", left:"Protein","right":"Disease", pairs:[
      ["Fibrillin-1","Marfan syndrome"],["Type III collagen","Vascular Ehlers-Danlos syndrome"],["LDL receptor","Familial hypercholesterolemia"],["Tyrosinase","Albinism"],["Dystrophin","Osteogenesis imperfecta, as listed by the trans"]
    ]},
    {id:"m5.1-match4", title:"Lysosomal enzyme and stored metabolite", left:"Enzyme deficiency", right:"Metabolite stored", pairs:[
      ["Hexosaminidase A","GM2 ganglioside"],["Sphingomyelinase","Sphingomyelin"],["Glucocerebrosidase","Glucocerebroside in phagocytes"],["Alpha-L-iduronidase","Dermatan and heparan sulfate"],["Alpha-fucosidase","Fucose-containing sphingolipids"]
    ]},
    {id:"m5.1-match5", title:"Glycogenosis type and eponym", left:"Type", right:"Eponym and enzyme", pairs:[
      ["Type I","Von Gierke, glucose-6-phosphatase"],["Type II","Pompe, acid maltase"],["Type III","Cori-Forbes, debrancher enzyme"],["Type IV","Andersen, brancher enzyme"],["Type V","McArdle, muscle phosphorylase"]
    ]},
    {id:"m5.1-match6", title:"Structural rearrangement and definition", left:"Rearrangement", right:"Definition", pairs:[
      ["Deletion","Loss of a portion of a chromosome"],["Ring chromosome","Breaks at both ends with fusion of the damaged ends"],["Inversion","Two breaks with the segment reinserted the wrong way round"],["Isochromosome","One arm lost and the other duplicated"],["Reciprocal translocation","Segments exchanged between two nonhomologous chromosomes"]
    ]},
    {id:"m5.1-match7", title:"Karyotype and syndrome", left:"Karyotype", right:"Syndrome", pairs:[
      ["`47, XY, +21`","Down syndrome"],["`47, XXY`","Klinefelter syndrome"],["`45, X`","Turner syndrome"],["`46, XY, 5p` deletion","Cri-du-chat syndrome"],["`69, XXX`","Triploidy, usually lost as miscarriage"]
    ], extra:["Hurler syndrome"]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m5.1", value: {
  title: "M5.1 · Genetic Disorders",
  tables: [
    {title: "Congenital versus inherited", head: ["Aspect", "Congenital", "Inherited"], rows: [
      ["Definition", "Present at birth, whatever the cause", "Transmitted from parents through the germline"],
      ["Cause", "Genetic or environmental in pregnancy", "Genetic mutation passed between generations"],
      ["Manifestation", "Always apparent at birth", "May appear later, or not at all"],
      ["Example", "Congenital rubella syndrome", "Familial hypercholesterolemia"]
    ]},
    {title: "The four classes of genetic disease", head: ["Class", "Level of damage", "Example"], rows: [
      ["Chromosomal", "A whole chromosome or large part", "Down syndrome, Turner syndrome"],
      ["Single-gene", "One gene, invisible on karyotype", "Sickle cell, thalassemia, hemophilia"],
      ["Complex multigenic", "Many genes plus the environment", "Diabetes, hypertension, cancer"],
      ["Somatically acquired", "A mutation arising after conception", "Most malignancies"]
    ]},
    {title: "Transmission patterns", head: ["Pattern", "Risk", "Typical protein"], rows: [
      ["Autosomal dominant", "50% to each child, heterozygous state", "Structural proteins"],
      ["Autosomal recessive", "1 in 4 siblings, both alleles mutated", "Enzymes"],
      ["X-linked recessive", "50% of sons of a carrier mother", "Varies; males hemizygous"]
    ]},
    {title: "Structural protein disorders", head: ["Feature", "Marfan syndrome", "Ehlers-Danlos syndrome"], rows: [
      ["Protein", "Fibrillin-1, FBN1 on 15q21.1", "Fibrillar collagen"],
      ["Inheritance", "Autosomal dominant in 70 to 85%", "All three Mendelian patterns"],
      ["Eye", "Ectopia lentis", "Fragile sclera in Type VI"],
      ["Cause of death", "Rupture or aortic dissection", "Arterial and visceral rupture in Type IV"]
    ]},
    {title: "Lysosomal storage diseases", head: ["Disease", "Enzyme", "Hallmark"], rows: [
      ["Tay-Sachs", "Hexosaminidase A", "Cherry red spot, no organomegaly, death at 2 to 3"],
      ["Niemann-Pick A and B", "Sphingomyelinase", "A neurologic, B organomegaly without CNS"],
      ["Niemann-Pick C", "Lipid transport, NPC1 in 95%", "More common than A and B combined"],
      ["Gaucher", "Glucocerebrosidase", "Most common; crumpled-tissue-paper cells"],
      ["Hurler, MPS 1-H", "Alpha-L-iduronidase", "Coarse facies, hepatosplenomegaly at 6 to 24 months"]
    ]},
    {title: "Numerical abnormalities", head: ["Feature", "Aneuploidy", "Polyploidy"], rows: [
      ["Definition", "Not an exact multiple of 23", "An exact extra set of 23"],
      ["Causes", "Nondisjunction, anaphase lag", "Polyspermy, failed division"],
      ["In humans", "More common", "Rare and lethal"]
    ]},
    {title: "The cytogenetic syndromes", head: ["Syndrome", "Karyotype", "Core defect"], rows: [
      ["Down syndrome", "`47, XY, +21`", "Most common chromosomal disorder, 1 in 700"],
      ["Cri-du-chat", "Deletion of distal 5p", "Cat-like cry, microcephaly"],
      ["Klinefelter syndrome", "`47, XXY` in 90%", "Male hypogonadism, 1 in 660 male births"],
      ["Turner syndrome", "`45, X` in 57%", "Female hypogonadism, 1 in 2,500"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
