/* PATHO20 1st Sem Midterms · M5.2 Single Gene Disorders
   Source: our batch's trans (Dr. Ricardo Eclarin, August 12, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m5.1", module:
{
  id: "m5.2",
  short: "M5.2 · Single Gene Disorders",
  meta: "Module 5.2 · Dr. Ricardo Eclarin · August 12, 2026",
  look: "vivid",
  sections: [
    {
      id: "m5.2-s1",
      title: "I. Single Gene Disorders with Nonclassic Inheritance",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Ricardo Eclarin; Kumar, V., Abbas, A. K., and Aster, J. C. (2020), Robbins and Cotran Pathologic Basis of Disease, 10th edition, Elsevier. Note that this module cites the 10th edition, while M5.1 cites the 11th. The trans is also inconsistent about its own module number: the page-1 header reads MODULE 1 and every page footer reads MODULE 6, while the file itself is named [5.2]. It is kept here as M5.2 so that it sits beside M5.1 in the Midterms sequence."},
        {t:"prose", text:"M5.1 built the four classic Mendelian patterns. This module is the other half of single gene disease: the disorders where a single gene is still at fault but the ==pattern of transmission does not obey Mendel==. Doc Eclarin's framing is simple and worth holding onto. The gene is still the problem. What changes is *how the defect travels between generations*, and because it travels differently, the pedigree you draw on the ward looks wrong for every Mendelian pattern you were taught."},
        {t:"head", text:"What classic Mendelian transmission looks like {MK}"},
        {t:"list", items:[
          "**Autosomal dominant**: one mutant allele is enough, both sexes affected, every generation involved.",
          "**Autosomal recessive**: both alleles must be mutant, parents are usually silent carriers, siblings cluster.",
          "**X-linked recessive**: males hemizygous and affected, carrier females transmit.",
          "**X-linked dominant**: an affected father transmits to all daughters and no sons."
        ]},
        {t:"prose", text:"**Nonclassic inheritance** means none of those four templates fits. Doc's own words: these disorders are still caused by defects in genes, but they do not necessarily follow the usual Mendelian inheritance, and ==non-classical inheritance has its own patterns of transmission==."},
        {t:"head", text:"The four mechanisms of nonclassic inheritance {MK}"},
        {t:"table", title:"Table No. 1 · The four nonclassic mechanisms", head:["Mechanism","What is actually wrong","Why the pedigree looks odd"], rows:[
          ["**Trinucleotide-repeat mutations**","A short three-base sequence is repeated far more times than normal and the repeat *grows* as it passes down the family","Each generation is affected earlier and more severely, because the repeat expands rather than being copied faithfully"],
          ["**Mutations in mitochondrial genes**","The defect is in **mitochondrial DNA (mtDNA)**, not nuclear DNA","Inheritance is **maternal**: an affected mother passes it to every child, an affected father passes it to none"],
          ["**Disorders associated with genomic imprinting**","The gene is intact but silenced depending on which parent it came from","Whether the child is sick depends on whether the surviving copy is the maternal or the paternal one"],
          ["**Disorders associated with gonadal mosaicism**","A new mutation arises after fertilisation and lands only in the germ cell line","Two phenotypically normal parents have more than one affected child, which no Mendelian pattern predicts"]
        ]},
        {t:"ai", title:"Why mitochondrial disease is maternally inherited", items:[
          {p:"The trans states the rule and the sperm-tail fact. This expansion is AI-written to join them into a mechanism; the trans itself gives only the bullets quoted below."},
          {h:"Follow the mitochondria through fertilisation"},
          {why:[
            {icon:"🥚", tone:"violet", title:"The ovum brings thousands of mitochondria", text:"The oocyte is the largest human cell and its cytoplasm is packed with mitochondria.", why:"Every mitochondrion carries its own small circular genome, so the zygote's entire mtDNA pool is maternal from the first moment."},
            {icon:"🏊", tone:"orange", title:"The sperm brings almost none, and loses even those", text:"As the trans puts it, the head enters and the tail does not become part of the developing embryo.", why:"The sperm's mitochondria sit in the midpiece of the tail. The midpiece is excluded at fertilisation, and the few paternal mitochondria that do enter are tagged with ubiquitin and destroyed."},
            {icon:"👩‍👧‍👦", tone:"teal", title:"So only mothers transmit, and only daughters continue", text:"An affected mother passes the mutation to all her children; an affected father passes it to none.", why:"Sons inherit the disease but cannot pass it on, because their own sperm will not contribute mitochondria. This is the single feature that separates a mitochondrial pedigree from an X-linked one at a glance."}
          ]},
          {imp:"On a pedigree: if transmission runs only through women but *both* sons and daughters are affected, think mitochondrial. X-linked dominant would also skip male-to-male transmission, but an affected father there would give it to every daughter."}
        ]}
      ]
    },
    {
      id: "m5.2-s2",
      title: "II. Trinucleotide-Repeat Disorders: The Basic Rules",
      blocks: [
        {t:"prose", text:"Start with the vocabulary, because the whole topic is built on one word. A **trinucleotide** is a sequence composed of three nucleotides, for example CGG or CAG. In a **trinucleotide repeat disorder**, that sequence of three nucleotides is ==repeated successively or multiple times==, far beyond the number a normal gene carries."},
        {t:"key", label:"The first thing Doc says about repeats {MK}", items:[
          "Trinucleotide repeats are **not necessarily abnormal**. They occur as part of normal genetic variation.",
          "A repeat is considered **normal** when it remains within the normal range for that particular gene.",
          "Disease comes from **expansion**: the number of copies growing past that range. In Doc's shorthand, expansion pertains to a full mutation already."
        ]},
        {t:"head", text:"The FMR1 repeat ranges {MK}"},
        {t:"prose", text:"The worked example throughout the module is **fragile X syndrome (FXS)**, whose mutation is localised to **Xq27.3**, the site of the **FMR1 gene**. Doc gives three bands of CGG repeat number, and the boundaries are examinable."},
        {t:"table", title:"Table No. 2 · CGG repeat number at FMR1 (Xq27.3)", head:["Category","Number of CGG repeats","What it means"], rows:[
          ["**Normal**","`6` to `55`","Within the normal range for this gene; no disease, stable transmission"],
          ["**Premutation**","`55` to `200`","Repeat number has grown past the normal range but is not yet a full mutation. The trans notes other books spell it *permutation*"],
          ["**Full mutation (FXS)**","`200` to `4000`","Abnormal gene function, clinical manifestations, and development of the genetic disorder"]
        ]},
        {t:"figure", slot:"m5.2-f1", label:"Figure No. 1", caption:"Examples of trinucleotide-repeat disorders, grouped into expansions affecting noncoding regions and expansions affecting coding regions.", describes:"A Robbins table listing each disease with its gene, locus, protein, repeat sequence, and the number of repeats in normal and in disease states."},
        {t:"table", title:"Table No. 3 · Figure No. 1 typed out: trinucleotide-repeat disorders", fromFig:"m5.2-f1", head:["Disease","Gene","Locus","Protein","Repeat","Normal repeats","Disease repeats"], rows:[
          ["*Expansions affecting noncoding regions*","","","","","",""],
          ["Fragile X syndrome","*FMR1* (*FRAXA*)","Xq27.3","FMR-1 protein (FMRP)","CGG","`6` to `55`","`55` to `200` (premutation); more than `230` (full)"],
          ["Friedreich ataxia","*FXN*","9q21.1","Frataxin","GAA","`7` to `34`","`34` to `80` (pre); more than `100` (full)"],
          ["Myotonic dystrophy","*DMPK*","19q13.3","Myotonic dystrophy protein kinase (DMPK)","CTG","`5` to `37`","`34` to `80` (pre); more than `100` (full)"],
          ["*Expansions affecting coding regions*","","","","","",""],
          ["Spinobulbar muscular atrophy (Kennedy disease)","*AR*","Xq12","Androgen receptor (AR)","CAG","`9` to `36`","`38` to `62`"],
          ["Huntington disease","*HTT*","4p16.3","Huntingtin","CAG","`6` to `35`","`36` to `121`"],
          ["Dentatorubral-pallidoluysian atrophy (Haw River syndrome)","*ATN1*","12p13.31","Atrophin-1","CAG","`6` to `35`","`49` to `88`"],
          ["Spinocerebellar ataxia type 1","*ATXN1*","6p23","Ataxin-1","CAG","`6` to `44`","more than `39`"],
          ["Spinocerebellar ataxia type 2","*ATXN2*","12q24.1","Ataxin-2","CAG","`15` to `31`","more than `32`"],
          ["Spinocerebellar ataxia type 3 (Machado-Joseph disease)","*ATXN3*","14q21","Ataxin-3","CAG","`12` to `40`","`55` to `84`"],
          ["Spinocerebellar ataxia type 6","*CACNA1A*","19p13.2","Alpha-1A voltage-dependent calcium channel subunit","CAG","`4` to `18`","`21` to `33`"],
          ["Spinocerebellar ataxia type 7","*ATXN7*","3p14.1","Ataxin-7","CAG","`4` to `19`","`37` to `306`"]
        ]},
        {t:"head", text:"Which parent expands the repeat {MK}"},
        {t:"prose", text:"This is the detail Doc returns to, and it is the classic exam point. **Expansion varies by the transmitting parent's sex.** In fragile X syndrome, the expansion happens during **oogenesis**, not spermatogenesis. In Huntington disease, the expansion happens during **spermatogenesis**."},
        {t:"key", label:"Consequence for the family {MK}", items:[
          "Because the repeat only expands in the mother's germ cells, a male carrying a premutation passes it on essentially unchanged to his daughters.",
          "Those daughters are carriers whose own oocytes *can* expand the premutation into a full mutation.",
          "Hence Doc's rule: grandsons of transmitting males are more likely to have a full mutation."
        ]},
        {t:"ai", title:"Why the repeat expands in one parent's germ line and not the other", items:[
          {p:"The trans gives the rule (FXS in oogenesis, Huntington in spermatogenesis) without the mechanism. This explanation is AI-written."},
          {h:"It comes down to how many divisions the germ cell goes through"},
          {why:[
            {icon:"🧫", tone:"violet", title:"Spermatogenesis is division-heavy", text:"Spermatogonia divide continuously from puberty onward, producing hundreds of replication cycles by middle age.", why:"Repeat expansion happens when the DNA polymerase slips on a repetitive template during replication. More replication cycles means more chances to slip, which is why CAG repeats in Huntington disease expand through fathers."},
            {icon:"⏸️", tone:"orange", title:"Oogenesis is arrest-heavy", text:"Oocytes complete their divisions early and then sit arrested for decades.", why:"With few replications, slippage during DNA synthesis is not the main route. In fragile X the expansion is instead favoured during the long arrest and the post-fertilisation divisions of a maternally transmitted premutation, which is why it is maternal transmission that converts premutation to full mutation."},
            {icon:"👶", tone:"teal", title:"The clinical signature is anticipation", text:"Each generation can be affected earlier and more severely than the last.", why:"If the repeat grows every time it is transmitted through the expanding parent, repeat length, and therefore severity, ratchets upward down the pedigree."}
          ]},
          {imp:"Pair the two: fragile X expands through the **mother**, Huntington expands through the **father**. Getting these the wrong way round is the commonest error on this topic."}
        ]}
      ]
    }
,
/* M5.2 part b: sections III, IV and V */
    {
      id: "m5.2-s3",
      title: "III. Where the Repeat Sits: Coding versus Noncoding Regions",
      blocks: [
        {t:"prose", text:"Doc's history line matters here. As additional repeat-expansion diseases were discovered, they were classified ==according to where the repeat occurs==, not according to which organ fails. There are two important categories: **noncoding-region repeat disorders** and **coding-region repeat disorders**. A **coding region** is the part of a gene that contains the information used to produce a protein."},
        {t:"head", text:"The central dogma of molecular biology {MK}"},
        {t:"flow", label:"Diagram 1", title:"The central dogma", nodes:[
          {t:"Replication", sub:"DNA → DNA"},
          {t:"Transcription", sub:"DNA → RNA"},
          {t:"Translation", sub:"RNA → Protein"}
        ]},
        {t:"prose", text:"The dogma tells you what a repeat can break. A repeat in a **coding** region ends up inside the finished protein, so it changes the protein's structure. A repeat in a **noncoding** region never reaches the protein at all, so it must act on transcription or on the RNA itself."},
        {t:"head", text:"How much of the genome actually codes"},
        {t:"list", items:[
          "Only about ==1.5% of the genome is protein-coding DNA==.",
          "The majority is **non-coding DNA**, which includes **regulatory sequences** that help control gene expression.",
          "Coding regions are relatively **conserved between species**, while differences in non-coding and regulatory regions contribute to the differences *between* species."
        ]},
        {t:"prose", text:"That last bullet is the reason noncoding repeats matter clinically. If 98.5% of the genome is noncoding and that fraction carries the control switches, a mutation there can silence a perfectly normal gene without touching a single codon of it. Fragile X is exactly that disease."},
        {t:"head", text:"Exons and introns {MK}"},
        {t:"table", title:"Table No. 4 · Doc's shorthand for the parts of a gene", head:["Term","Doc's definition","Consequence"], rows:[
          ["**Exon**","Express","The sequence that is kept in the mature mRNA and translated into protein"],
          ["**Intron**","Intervening area","Spliced out; does not manifest the disorder or the characteristic traits by itself"],
          ["**UTR**","Untranslated region, at the 5' and 3' ends of the mRNA","Transcribed but not translated; this is where the fragile X CGG repeat sits"]
        ]},
        {t:"prose", text:"Doc adds one pattern-recognition line that is worth memorising: the ==usual affected area is C and G==. The causative mutations in this whole family of diseases are **expansions of G-rich and C-rich trinucleotides**, which is why CGG, CTG and CAG dominate the list in Table No. 3."},
        {t:"figure", slot:"m5.2-f3", label:"Figure (unnumbered)", caption:"Sites of expansion and the affected sequence in selected diseases caused by nucleotide-repeat mutations (Robbins Fig. 5.27).", describes:"A gene diagram running 5' to 3' with promoter, UTR, intron and exon segments. Arrows mark where the expansion occurs in each disease, with the repeat sequence, the mechanism and the resulting disease listed underneath each site."},
        {t:"table", title:"Table No. 5 · The unnumbered Robbins figure typed out", fromFig:"m5.2-f3", head:["Site of expansion","Repeat sequence","Mechanism","Protein consequence","Disease"], rows:[
          ["5' UTR","CGG triplet","Transcriptional silencing","Loss of protein function","Fragile X syndrome"],
          ["5' UTR","CGG triplet","Transcriptional dysregulation","Accumulation of toxic mRNA","Fragile X tremor ataxia; fragile X-associated primary ovarian insufficiency"],
          ["Intron","GAA triplet","Transcriptional silencing","Loss of protein function","Friedreich ataxia"],
          ["Exon","CAG triplet","Polyglutamine expansions with misfolding","Toxic gain of function","Huntington disease"]
        ]}
      ]
    },
    {
      id: "m5.2-s4",
      title: "IV. Three Mechanisms by Which Unstable Repeats Cause Disease",
      blocks: [
        {t:"prose", text:"This is the organising framework of the whole topic, and Doc lists it as three mechanisms with one named disease each. Learn the pairs together: the mechanism tells you where the repeat sits, and where it sits tells you what the protein does or fails to do."},
        {t:"table", title:"Table No. 6 · The three mechanisms {MK}", head:["Mechanism","Where the repeat sits","What happens to the protein","Disease"], rows:[
          ["**Loss of function by transcriptional silencing**","Noncoding, 5' UTR","The gene is switched off, so no protein is made at all","Fragile X syndrome"],
          ["Toxic gain of function via altered protein structure","Coding exon","Protein is still made but misfolds and becomes harmful","Huntington disease"],
          ["**Toxic RNA-mediated gain of function**","Noncoding, 5' UTR","Protein is largely normal; the *mRNA itself* accumulates and poisons the cell","Fragile X-associated tremor/ataxia syndrome"]
        ]},
        {t:"ai", title:"How one gene, FMR1, produces two opposite diseases", items:[
          {p:"The trans lists fragile X syndrome and fragile X tremor/ataxia under two different mechanisms without explaining how the same gene does both. This reconciliation is AI-written."},
          {h:"Repeat length decides which mechanism operates"},
          {why:[
            {icon:"🔇", tone:"red", title:"Full mutation, more than 200 repeats: the gene goes silent", text:"The hugely expanded CGG tract becomes heavily methylated, and the FMR1 promoter is shut down. No FMRP is made.", why:"Dense CGG methylation recruits repressive chromatin, so transcription never starts. The cell loses FMRP, a protein needed to regulate translation at the synapse, and the child has fragile X syndrome: intellectual disability from birth."},
            {icon:"📢", tone:"orange", title:"Premutation, 55 to 200 repeats: the gene is overactive", text:"The promoter is not methylated, so FMR1 is transcribed, and in fact transcribed at higher than normal levels.", why:"The moderately expanded CGG mRNA is produced in excess and folds into hairpins that sequester RNA-binding proteins into nuclear aggregates. The protein is still made, so there is no intellectual disability; instead the toxic RNA accumulates slowly in neurons, giving late-onset tremor and ataxia (FXTAS) and, in ovarian granulosa cells, primary ovarian insufficiency."},
            {icon:"⚖️", tone:"teal", title:"So the premutation is not a mild version of the full mutation", text:"It is a different disease with a different mechanism, a different age of onset and a different organ.", why:"This is why a grandmother can have tremor and early menopause while her grandson has intellectual disability, from the same gene in the same family. The repeat expanded between them, and crossing 200 flipped the mechanism from toxic RNA to transcriptional silencing."}
          ]},
          {imp:"Premutation equals too much toxic mRNA and a late-onset neurologic or ovarian disease. Full mutation equals no mRNA at all and intellectual disability from childhood."}
        ]},
        {t:"head", text:"Coding-region repeats in detail {MK}"},
        {t:"prose", text:"Doc expands on the coding-region group because its diseases share one chemistry. Coding region mutations involve CAG repeats, forming polyglutamine tracts. CAG is the codon for glutamine, so an expanded CAG tract is translated into a long chain of glutamines inside the finished protein."},
        {t:"list", items:[
          "Clinical result: **neurodegeneration**, because, in Doc's words, these are the areas common in the **CNS, liver, kidney, skeletal or cardiac muscles**.",
          "Mechanism: **toxic gain of function**, not loss of function.",
          "What the protein does: **protein misfolding, aggregation**, and possibly transcriptional repression, mitochondrial dysfunction, or apoptosis.",
          "Morphologic hallmark: ==intracellular inclusions==."
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does a polyglutamine expansion cause *neuro*degeneration specifically, when the mutant protein is present in every cell of the body?", answer:"Because neurons are **post-mitotic** and therefore cannot dilute the damage. Every other tissue that accumulates a misfolded, aggregation-prone protein can divide, splitting the aggregate load between daughter cells and replacing worn-out cells entirely. A neuron formed before birth must keep the same cytoplasm for eighty years, so an aggregate that forms at a slow but steady rate accumulates without limit. Add to that the neuron's very high energy demand, which makes it the cell least able to tolerate the **mitochondrial dysfunction** Doc lists, and its dependence on precise transcriptional programmes, which the **transcriptional repression** mechanism disrupts. The **intracellular inclusions** Doc names as the morphologic hallmark are the visible endpoint of that accumulation."}
      ]
    },
    {
      id: "m5.2-s5",
      title: "V. Point Mutations: Missense, Nonsense and Silent",
      blocks: [
        {t:"prose", text:"Doc inserts a short revision of point mutations here, because the repeat disorders above are the *opposite* kind of lesion: expansions rather than single-base substitutions. A **point mutation** is a change in a single nucleotide base."},
        {t:"figure", slot:"m5.2-f2", label:"Figure No. 2", caption:"Point mutations: missense, nonsense and silent, shown on the same codon sequence.", describes:"A slide showing one DNA sequence (ATC TTC AGC TGC GAG CTA TAT, reading Leu Phe Ser Cys Glu Leu Tyr) repeated three times, with one base changed in red on each line to demonstrate a missense change, a nonsense change and a silent change."},
        {t:"table", title:"Table No. 7 · The three point mutations {MK}", head:["Type","What changes","Effect on the protein","Doc's worked example"], rows:[
          ["**Missense**","One base is substituted, changing the codon to a *different* amino acid","A change in one of your amino acids can cause a change in function","Phenylalanine (**TTC**) becomes leucine if C is changed to A"],
          ["**Nonsense**","One base is substituted, turning the codon into a **premature stop codon**","Early termination of protein synthesis, so a truncated and usually useless protein","RNA stop codons are **UAA, UGA, UAG**"],
          ["**Silent**","One base is substituted but the new codon still codes the *same* amino acid","No change in the protein, so it will not manifest as a disorder","CTA to CTG still produces leucine (same interpretation)"]
        ]},
        {t:"ai", title:"Why a silent mutation is silent: the degeneracy of the genetic code", items:[
          {p:"The trans gives the CTA to CTG example without saying why two different codons give the same amino acid. This is AI-written background."},
          {h:"Sixty-one codons encode only twenty amino acids"},
          {ol:[
            "There are four bases and three positions, so `4 × 4 × 4 = 64` possible codons. Three are stop codons, leaving `61` to specify `20` amino acids.",
            "Most amino acids therefore have more than one codon. Leucine has six: CTT, CTC, CTA, CTG, TTA and TTG.",
            "The redundancy is concentrated in the **third base** of the codon. For leucine, any base in the third position of CT_ gives leucine.",
            "So a substitution at the third position is often **silent**, while the same substitution at the first or second position is usually **missense**."
          ]},
          {trick:"When an exam gives you a point mutation, look at *which position in the codon* changed. Third position: suspect silent. First or second: suspect missense, unless the new codon is TAA, TAG or TGA, which makes it nonsense."}
        ]},
        {t:"key", label:"The link back to repeats", items:[
          "Point mutations change **one** amino acid or stop the chain **once**.",
          "Repeat expansions change the **length** of a tract, and they get worse with every generation.",
          "Both are single-gene lesions; only the repeat disorders show **anticipation**."
        ]}
      ]
    },
/* M5.2 part c: sections VI and VII */
    {
      id: "m5.2-s6",
      title: "VI. Fragile X Syndrome",
      blocks: [
        {t:"prose", text:"Fragile X syndrome is the disease the whole first half of the module has been building toward. It is the ==most common genetic cause of intellectual disability in males==, and it was the first repeat-expansion disease to be discovered, which is why Doc uses it as the template for every other one."},
        {t:"head", text:"The gene and the lesion {MK}"},
        {t:"list", items:[
          "Gene: **FMR1**, at **Xq27.3** on the long arm of the X chromosome.",
          "Lesion: expansion of a **CGG** trinucleotide repeat in the **5' untranslated region**.",
          "Full mutation: ==200 to 4000 repeats==, which silences the gene and abolishes production of **FMRP** (FMR-1 protein).",
          "Doc's framing: fragile X syndrome is caused by a trinucleotide repeat expansion, specifically an expansion of the CGG repeat, and as the number of CGG repeats increases into the full-mutation range, it leads to the clinical manifestations."
        ]},
        {t:"head", text:"Frequency {MK}"},
        {t:"table", title:"Table No. 8 · Frequency of fragile X syndrome", head:["Group","Frequency"], rows:[
          ["Males","`1` in `1550`"],
          ["Females","`1` in `8000`"]
        ]},
        {t:"prose", text:"The male-to-female ratio follows directly from the X-linked position of *FMR1*. A male has one X, so a full mutation on it leaves him with no normal copy. A female has two, so a full mutation on one X is partly compensated by the normal allele on the other, and whether she is affected depends on the pattern of X inactivation in her brain."},
        {t:"head", text:"Physical features in males {MK}"},
        {t:"list", items:[
          "**Long face** with a **large mandible**.",
          "**Large everted ears**.",
          "**Macroorchidism**: enlarged testes, classically most obvious after puberty.",
          "**Hyperextensible joints**.",
          "**High arched palate**.",
          "**Mitral valve prolapse**."
        ]},
        {t:"figure", slot:"m5.2-f4", label:"Figure No. 3", caption:"Patient with fragile X syndrome, from a fragile X awareness poster.", describes:"A photograph of a boy with the facial features of fragile X syndrome, alongside a list of features used in awareness campaigns."},
        {t:"head", text:"Neurologic and psychiatric features {MK}"},
        {t:"table", title:"Table No. 9 · Neurologic and psychiatric features, with frequencies", head:["Feature","Proportion affected"], rows:[
          ["**Aggressive behavior**","`90%`"],
          ["**Autism spectrum disorder, anxiety and hyperactivity**","`50` to `75%`"],
          ["**Epilepsy**","`30%`"]
        ]},
        {t:"prose", text:"Note the ordering: aggressive behaviour is the commonest neurobehavioural finding at 90%, not the intellectual disability that names the disease. The autism and anxiety band at 50 to 75% is the one most often tested."},
        {t:"head", text:"Why it is called *fragile* X {MK}"},
        {t:"prose", text:"The name comes from how the chromosome looks under the microscope, not from how the patient looks. When the cells of a patient with FXS are cultured in a folate-deficient medium and karyotyped, the tip of the long arm of the X chromosome fails to stain properly and appears to hang off the rest of the chromosome. Doc's note: ==this can be seen when you do a karyotyping of a patient with FXS==."},
        {t:"figrow", figs:[
          {t:"figure", slot:"m5.2-f5", label:"Figure No. 4", caption:"The fragile site in patients with FXS: a normal X chromosome beside a fragile X chromosome.", describes:"Two chromosome diagrams side by side. The normal X is continuous; the fragile X shows a narrow constriction near the tip of the long arm with the distal fragment appearing almost detached."},
          {t:"figure", slot:"m5.2-f6", label:"Figure No. 5", caption:"Fragile X seen as a discontinuity of staining (courtesy Dr. Patricia Howard-Peebles, University of Texas Southwestern Medical Center, Dallas, Texas).", describes:"A banded metaphase chromosome photomicrograph in which the fragile X site appears as a gap in the stained banding pattern near the end of the long arm, with an arrow marking the site."}
        ]},
        {t:"head", text:"Inheritance pattern {MK}"},
        {t:"table", title:"Table No. 10 · Who is affected and who is not", head:["Group","Finding"], rows:[
          ["**Carrier males**","`20%` are clinically normal; these are the **normal transmitting males**"],
          ["**Affected females**","`30` to `50%` of female carriers of the full mutation show clinical features"]
        ]},
        {t:"figure", slot:"m5.2-f7", label:"Figure No. 6", caption:"Fragile X pattern of inheritance, showing a premutation passing unchanged through a transmitting male and expanding to a full mutation in his daughters' children.", describes:"A three-generation pedigree with chromosome icons at each individual. The first generation shows a premutation male and a normal female, both phenotypically normal. The second generation shows carrier females with normal or premutation chromosomes. The third generation shows individuals with the full mutation, with affected males and about half of full-mutation females mildly affected."},
        {t:"note", label:"Doc Eclarin", text:"Fragile X syndrome cannot actually be classified as autosomal dominant or recessive; it belongs to another category."},
        {t:"ai", title:"Reading the fragile X pedigree: the Sherman paradox", items:[
          {p:"The trans gives the pedigree and the normal transmitting male without naming the phenomenon. This expansion is AI-written."},
          {h:"Why risk rises as you move down the pedigree"},
          {why:[
            {icon:"🧔", tone:"violet", title:"A transmitting male is normal and his daughters are normal", text:"He carries the premutation, makes enough FMRP, and passes the premutation to all of his daughters and none of his sons.", why:"He has one X, which goes to every daughter. The premutation does not expand in spermatogenesis, so it arrives in her genome at roughly the same length it left his."},
            {icon:"👩", tone:"orange", title:"His daughters are carriers whose oocytes can expand", text:"They are usually unaffected but their children are at substantial risk.", why:"Expansion happens in oogenesis. The longer the premutation she received, the more likely it crosses into the full-mutation range in her ova."},
            {icon:"👦", tone:"red", title:"So his grandsons are the ones who are affected", text:"The risk of a full mutation is higher in the grandchildren of a transmitting male than in his own children.", why:"Two steps were needed: inheritance of the premutation from grandfather to mother, then expansion in the mother's germ line. This generation-skipping rise in risk is the Sherman paradox, and it is exactly what Doc means by saying grandsons of transmitting males are more likely to have a full mutation."}
          ]},
          {imp:"The pedigree therefore looks X-linked, but with unaffected obligate male carriers and a risk that climbs down the generations. That combination is why Doc says it fits neither dominant nor recessive."}
        ]}
      ]
    },
    {
      id: "m5.2-s7",
      title: "VII. The Premutation Disorders: FXTAS and FXPOI",
      blocks: [
        {t:"prose", text:"Fragile X syndrome is the full-mutation disease. The premutation, 55 to 200 repeats, causes two entirely different conditions, and Doc lists them as the disorders in which *FMR1* is also implicated. Both are late-onset, and both are explained by the toxic RNA mechanism from Table No. 6."},
        {t:"table", title:"Table No. 11 · The two premutation disorders {MK}", head:["Feature","Fragile X-associated tremor/ataxia syndrome (FXTAS)","Fragile X-associated primary ovarian insufficiency (FXPOI)"], rows:[
          ["**Who is affected**","Affects mostly males but can also affect females","Only affects females"],
          ["**Proportion of carriers**","About `50%` of male premutation carriers","About `20%` of female carriers"],
          ["**Core clinical picture**","**Intention tremor** and **cerebellar ataxia**, which may progress to **parkinsonism**","**Menstrual irregularities** and **decreased fertility**"],
          ["**Supporting findings**","Progressive cerebellar and extrapyramidal signs","**Elevated FSH**, **low AMH**, menopause about `5` years earlier than expected"],
          ["**Mechanism**","Nuclear aggregates form in the **CNS and PNS**","***FMR1* mRNA aggregates** found in **granulosa and stromal cells**, causing **premature follicle death**"]
        ]},
        {t:"prose", text:"Define the two hormone markers, because the pair is the examinable signature of ovarian failure. **FSH (follicle-stimulating hormone)** rises because the pituitary is no longer restrained by ovarian feedback: fewer follicles means less estradiol and less inhibin B, so the pituitary pushes harder. **AMH (anti-Mullerian hormone)** is secreted by the granulosa cells of small growing follicles, so it is a direct readout of how many follicles remain; it falls as the pool empties."},
        {t:"key", label:"Doc's explanation of the early menopause", items:[
          "Early menopause is due to ==early follicular depletion==.",
          "In primary ovarian insufficiency, *FMR1* mRNA aggregates are found in **granulosa and stromal cells**.",
          "Those aggregates cause **premature follicle death**, so the fixed lifetime pool of follicles runs out about five years sooner."
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does a *premutation* carrier develop tremor and ataxia in old age, while a *full mutation* carrier has intellectual disability from childhood and no tremor?", answer:"Because the two repeat lengths act through opposite mechanisms. At **55 to 200 repeats** the promoter is unmethylated, so the gene is transcribed, in fact at higher than normal levels. The expanded CGG-containing mRNA accumulates and sequesters RNA-binding proteins into **nuclear aggregates in the CNS and PNS**, a slow, cumulative poisoning that only becomes symptomatic after decades: hence **FXTAS at 50% of male carriers**, late in life. At **more than 200 repeats** the repeat becomes methylated and the promoter is silenced, so no mRNA is made at all. There is nothing to aggregate, so no FXTAS; instead FMRP is absent from the developing synapse and the child has intellectual disability from the start. More repeats is therefore not simply worse; past a threshold it changes the disease."}
      ]
    },
/* M5.2 part d: sections VIII, IX and X */
    {
      id: "m5.2-s8",
      title: "VIII. Mitochondrial Mutations: Leber Hereditary Optic Neuropathy",
      blocks: [
        {t:"prose", text:"The second nonclassic mechanism moves the defect out of the nucleus entirely. Doc marks the contrast in one line: in the nucleus, genes are inherited in **Mendelian fashion**; mitochondrial genes are inherited differently, because of **maternal inheritance**."},
        {t:"head", text:"Why mtDNA is maternal {MK}"},
        {t:"list", items:[
          "**Ova contain many mitochondria; spermatozoa contain few.**",
          "The mtDNA of the zygote comes entirely from the ovum.",
          "During fertilisation, as the sperm penetrates the ovum, ==the head enters and the tail does not become part of the developing embryo==, so the mitochondria associated with the sperm are not normally transmitted.",
          "Mothers transmit mtDNA to all offspring, but only daughters continue the transmission."
        ]},
        {t:"head", text:"Leber hereditary optic neuropathy (LHON) {MK}"},
        {t:"table", title:"Table No. 12 · Leber hereditary optic neuropathy", head:["Feature","Detail"], rows:[
          ["**What it is**","A **neurodegenerative disease** with **progressive bilateral loss of central vision**"],
          ["**Age of onset**","Ages `13` to `35`"],
          ["**Site of damage**","Affects the **macula**, and therefore causes **central vision loss**"],
          ["**Other names**","Optic neuropathy is also called **optic atrophy**"],
          ["**Associated findings**","May include **cardiac conduction defects** and **minor neurologic signs**"],
          ["**Inheritance**","Mitochondrial, so strictly **maternal**"]
        ]},
        {t:"prose", text:"Define the anatomy, because it explains the symptom exactly. The **macula** is the small central region of the retina packed with cones and responsible for sharp, detailed, straight-ahead vision. Its output travels in the **papillomacular bundle** of retinal ganglion cell axons, which is the part of the optic nerve most dependent on oxidative phosphorylation. A mitochondrial defect that cripples ATP production hits that bundle first, which is why the patient loses the *centre* of the visual field while peripheral vision is preserved."},
        {t:"figure", slot:"m5.2-f8", label:"Figure No. 7", caption:"Pedigree of Leber hereditary optic neuropathy.", describes:"A multigeneration pedigree in which every child of an affected mother, male and female, is affected to a variable degree, while none of the children of affected males are affected."},
        {t:"key", label:"How to read the LHON pedigree {MK}", items:[
          "All progeny of an **affected male** (shaded squares) are **normal**.",
          "**All children**, male and female, of an **affected female** (shaded circles) manifest the disease, to a variable degree.",
          "Doc's summary: if a male is affected, no manifestation in his children; if a female is affected, all children will manifest."
        ]},
        {t:"ai", title:"Heteroplasmy: why mitochondrial disease severity varies so much within one family", items:[
          {p:"The trans says children of an affected mother manifest the disease to a variable degree, without naming the reason. This explanation is AI-written."},
          {h:"A cell carries hundreds of mitochondrial genomes, not two alleles"},
          {why:[
            {icon:"🔢", tone:"violet", title:"Heteroplasmy", text:"Mutant and normal mtDNA molecules coexist in the same cell in varying proportions.", why:"Nuclear genes come in exactly two copies, so a genotype is discrete. mtDNA comes in hundreds of copies per cell, so the genotype is a *percentage*. Two siblings can inherit very different mutant loads from the same mother."},
            {icon:"🎲", tone:"orange", title:"The mitochondrial bottleneck", text:"Only a small, random sample of the mother's mitochondria seeds each oocyte.", why:"Because the sample is small, chance alone can give one oocyte 20% mutant mtDNA and the next 80%. This is the source of the variable degree Doc describes."},
            {icon:"📉", tone:"red", title:"The threshold effect", text:"Symptoms appear only once the mutant load passes a tissue-specific threshold.", why:"A cell copes while enough normal genomes remain. Tissues with the highest energy demand, retina, brain, cardiac conduction system, have the lowest threshold, which is exactly the organ list in Table No. 12."}
          ]},
          {imp:"Heteroplasmy explains three things at once: variable severity between siblings, variable age of onset, and why the same mutation damages the optic nerve and the cardiac conduction system but spares most other tissues."}
        ]}
      ]
    },
    {
      id: "m5.2-s9",
      title: "IX. Genomic Imprinting: Prader-Willi and Angelman Syndromes",
      blocks: [
        {t:"prose", text:"The third mechanism is the most conceptually difficult, so take the definitions slowly. Two copies of each autosomal gene are inherited, one maternal and one paternal. Classical genetics treats them as interchangeable. **Genomic imprinting** is the observation that for a minority of genes they are *not* interchangeable: one parental copy is switched off before fertilisation, so only the other copy is ever used."},
        {t:"head", text:"Imprinting is epigenetic {MK}"},
        {t:"list", items:[
          "Imprinting is an **epigenetic process** creating functional differences between the maternal and paternal copy.",
          "It is associated with **DNA methylation** and **histone modifications**: chemical marks placed on DNA and on the proteins that package it, which change whether a gene can be transcribed without changing its sequence.",
          "**Maternal imprinting** silences the maternal allele; paternal imprinting silences the paternal allele.",
          "It **occurs before fertilisation** and is **stably inherited in somatic cells**, so every cell of the child keeps the same pattern."
        ]},
        {t:"note", label:"Naming trap", text:"The term names the allele that is *silenced*, not the one that is working. Maternal imprinting means the copy from the mother is the one switched off, so the child depends entirely on the father's copy of that gene."},
        {t:"figure", slot:"m5.2-f9", label:"Figure No. 8", caption:"Genomic imprinting at the chromosome 15 locus, showing the maternal and paternal chromosomes and which genes are active on each.", describes:"A diagram of a pair of chromosome 15 homologues. On the maternal chromosome one set of genes is active and the Prader-Willi region is silenced; on the paternal chromosome the opposite set is active, illustrating that the two copies are not functionally equivalent."},
        {t:"head", text:"The two syndromes {MK}"},
        {t:"table", title:"Table No. 13 · Prader-Willi versus Angelman syndrome", head:["Feature","Prader-Willi syndrome","Angelman syndrome"], rows:[
          ["**Genetic defect**","**Paternal deletion** in **15q11.2-q13**, in `65` to `70%` of cases","**Maternal imprinting**: loss of the maternal contribution at the same locus"],
          ["**Cognition**","**Intellectual disability**","**Intellectual disability**"],
          ["**Growth and tone**","**Short stature**, **hypotonia**","**Microcephaly**, **ataxia**"],
          ["**Feeding and weight**","**Hyperphagia** leading to **obesity**","Not a feature"],
          ["**Neurologic**","Not a feature","**Seizures**"],
          ["**Behaviour**","Food-seeking, temper tantrums","**Inappropriate laughter**, the historical *happy puppet* description"],
          ["**Other physical findings**","**Small hands and feet**, **hypogonadism**","Wide mouth, protruding tongue"]
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m5.2-f11", label:"Figure (unnumbered)", caption:"Prader-Willi syndrome versus Angelman syndrome, compared feature by feature with patient photographs.", describes:"A comparison table slide with two columns. It lists genetic defect, main feature, behaviour, muscle tone and facial features for each syndrome, with a photograph of a child with each syndrome at the bottom."},
          {t:"figure", slot:"m5.2-f10", label:"Figure No. 9", caption:"Diagnostic representation of Prader-Willi syndrome and Angelman syndrome.", describes:"A paired diagram of chromosome 15 showing the deleted segment on the paternal chromosome producing Prader-Willi syndrome and the deleted segment on the maternal chromosome producing Angelman syndrome."}
        ]},
        {t:"ai", title:"Why one deleted region gives two completely different diseases", items:[
          {p:"The trans gives both syndromes and the same locus without spelling out the logic that links them. This explanation is AI-written."},
          {h:"Two neighbouring genes, imprinted in opposite directions"},
          {ol:[
            "At **15q11.2-q13** sit two different imprinted gene clusters. One cluster is expressed **only from the paternal chromosome**, because the maternal copy is silenced. The other, containing *UBE3A*, is expressed **only from the maternal chromosome** in neurons, because the paternal copy is silenced.",
            "A person therefore has exactly **one working copy** of each cluster, and there is no spare.",
            "Delete the region on the **paternal** chromosome and the paternally expressed cluster is lost. The maternal copy of that cluster is imprinted and silent, so nothing compensates. The result is **Prader-Willi syndrome**.",
            "Delete the same region on the **maternal** chromosome and *UBE3A* is lost. The paternal copy is silent in neurons, so again nothing compensates. The result is **Angelman syndrome**.",
            "The parent of origin of the deletion, not its size or position, decides which disease the child has."
          ]},
          {trick:"**P**rader-Willi follows the **P**aternal deletion. The remaining letters then pair up: Prader-Willi gives hyperphagia and obesity; Angelman, from the maternal side, gives ataxia, seizures and laughter."}
        ]},
        {t:"case", kind:"question", label:"Why?", prompt:"Why does imprinting break the Mendelian rule that a single normal allele is enough to stay healthy?", answer:"Because for an imprinted gene the patient does not functionally *have* two alleles. Mendelian recessive logic assumes both copies are available and that one working copy can carry the load, which is why carriers of recessive disease are healthy. Imprinting switches one parental copy off before fertilisation and keeps it off in every somatic cell, so the effective gene dosage for that locus is **one, not two**. Any lesion on the active copy, whether a deletion, a point mutation, or inheriting both chromosomes from the wrong parent, produces complete loss of function in a person who is technically only heterozygous. That is why a deletion at 15q11.2-q13 behaves like a dominant disorder while the identical deletion on the other parent's chromosome produces a different disease rather than no disease at all."}
      ]
    },
    {
      id: "m5.2-s10",
      title: "X. Gonadal Mosaicism",
      blocks: [
        {t:"prose", text:"The fourth mechanism explains a specific, recurring clinical puzzle. In **autosomal dominant disorders**, some patients lack affected parents because of **new mutations in the egg or sperm**. That is expected and causes exactly one affected child. The puzzle is the **exception**: in some conditions, for example **osteogenesis imperfecta**, ==unaffected parents have more than one affected child==."},
        {t:"head", text:"What gonadal mosaicism is {MK}"},
        {t:"list", items:[
          "The mutation occurs **postzygotically**, during **embryonic development**, rather than being inherited.",
          "It affects **gonadal cells only**, so the gametes carry the mutation but the somatic cells are normal.",
          "A **phenotypically normal parent** with gonadal mosaicism can therefore transmit the disorder.",
          "The risk of multiple affected children depends on the proportion of mutant germ cells in that parent's gonad."
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m5.2-f12", label:"Figure (unnumbered)", caption:"Pedigree chart of gonadal mosaicism.", describes:"A pedigree showing two clinically unaffected parents with more than one affected child, the pattern that cannot be explained by a single new germline mutation."},
          {t:"figure", slot:"m5.2-f13", label:"Figure (unnumbered)", caption:"Osteogenesis imperfecta, the condition the trans uses as the example of gonadal mosaicism.", describes:"A photograph of the eyes of a patient with osteogenesis imperfecta showing the characteristic blue sclerae."}
        ]},
        {t:"ai", title:"Why gonadal mosaicism changes the recurrence risk you quote the family", items:[
          {p:"The trans states that risk depends on the proportion of mutant germ cells. This expansion is AI-written and shows why the distinction matters at the bedside."},
          {h:"Three explanations for an affected child of unaffected parents"},
          {why:[
            {icon:"🆕", tone:"teal", title:"A brand-new germline mutation", text:"The mutation arose in the single sperm or ovum that made this child.", why:"Nothing is left in the parent's gonad to pass on, so recurrence risk for the next pregnancy is back to the population background. This is the reassuring scenario, and it is what counselling defaults to."},
            {icon:"🌱", tone:"orange", title:"Gonadal mosaicism", text:"The mutation arose early in the parent's own embryonic life and colonised part of the gonad.", why:"Every gamete derived from that mutant clone carries the mutation. If `10%` of the germ cells are mutant, roughly `10%` of pregnancies are at risk, which is far above background and is why a second affected child appears."},
            {icon:"🫥", tone:"violet", title:"Non-penetrance in a parent", text:"A parent actually carries the mutation in every cell but shows no phenotype.", why:"Here recurrence risk is the full `50%` of autosomal dominant transmission. Distinguishing this from mosaicism needs testing of the parent's own somatic DNA, which is normal in true gonadal mosaicism."}
          ]},
          {imp:"The practical point: two unaffected parents with two affected children do not disprove autosomal dominant inheritance. They point to gonadal mosaicism, and the recurrence risk is meaningfully higher than the background figure you would otherwise quote."}
        ]}
      ]
    },
/* M5.2 part e: sections XI, XII and XIII */
    {
      id: "m5.2-s11",
      title: "XI. Molecular Genetic Diagnosis: When and Why to Test",
      blocks: [
        {t:"prose", text:"The second half of the module changes register. Having described the diseases, Doc turns to the laboratory: how a genetic lesion is actually found in a patient. Start with the question that comes before any technique, which is whether a test is worth ordering at all."},
        {t:"head", text:"What to ask of any diagnostic method {MK}"},
        {t:"list", items:[
          "**Sensitivity**: the proportion of truly affected people the test calls positive.",
          "**Specificity**: the proportion of truly unaffected people the test calls negative.",
          "**Accuracy** and **reliability**: whether the result is correct, and whether repeating it gives the same answer.",
          "**Turnaround**: how long the result takes, which decides whether it can change management."
        ]},
        {t:"prose", text:"Doc adds a point that is easy to miss and often examined: testing is based on population genetics. His example is that ==CFTR sensitivity varies by ethnicity==. A **CFTR** panel is built from the mutations commonest in the population it was designed for, so the same panel that detects most cystic fibrosis alleles in one population detects far fewer in another. He also warns that some mutations are missed by NGS and need alternative methods, which is the reason karyotyping and FISH have not been retired."},
        {t:"head", text:"Indications in older patients"},
        {t:"list", items:[
          "**Cancer syndromes**.",
          "**Mild monogenic diseases**.",
          "**Neurodegenerative disorders**."
        ]},
        {t:"head", text:"Acquired genetic alterations {MK}"},
        {t:"prose", text:"Not every clinically useful mutation is inherited. **Acquired** (somatic) genetic alterations are important for **cancer** and for **infectious disease**, and this is where most molecular testing volume actually sits."},
        {t:"table", title:"Table No. 14 · Uses of acquired genetic alteration testing", head:["Use","Doc's example","Why it matters"], rows:[
          ["**Cancer diagnosis**","Establishing that a proliferation is neoplastic","Confirms the diagnosis when morphology alone is equivocal"],
          ["**Tumour-specific mutations**","**BCR-ABL**, seen in **chronic myelogenous leukemia**","A fusion gene that is both the diagnostic marker and the drug target"],
          ["**Clonality and therapeutic targeting**","**HER2** in **breast cancer**; **EGFR**","A molecular test used to determine whether a patient will respond"],
          ["**Treatment efficacy and drug resistance**","Resistance mutations arising on therapy","Tells you when to switch to second-line treatment"],
          ["**Infection diagnosis**","**HIV**, **HPV** and others","Detects the organism's own nucleic acid rather than the host response"],
          ["**Viral load monitoring**","Monitoring the response of an HIV patient to treatment","Quantitative, so it tracks response over time"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes viral load monitoring with the abbreviation CT4. Read it as CD4: the CD4 count and the HIV viral load are the paired markers followed on antiretroviral therapy. CD4 is the T-helper cell surface marker that HIV uses to enter the cell; there is no CT4."}
      ]
    },
    {
      id: "m5.2-s12",
      title: "XII. PCR and the Detection of DNA Sequence Alterations",
      blocks: [
        {t:"prose", text:"**PCR (polymerase chain reaction)** is **short fragment amplification**, and it is the engine under almost every other technique in this section. Doc's definition of the principle is worth quoting in full: you are ==looking for a fragment of DNA in the serum or specimen and amplifying it several times to get a profile==. By amplifying a particular fragment of DNA, a **template** is obtained, and that leads to the diagnosis of a particular organism."},
        {t:"head", text:"Doc's worked example: COVID-19"},
        {t:"prose", text:"A **template** is followed using a fragment which is duplicated by a machine, resulting in doubled DNA with each cycle, and that is how cases are diagnosed. Each cycle doubles the copy number, so a handful of starting molecules becomes a detectable signal after about thirty cycles. That exponential amplification is why PCR can find a virus present at a few copies per millilitre."},
        {t:"head", text:"Common analyses built on PCR {MK}"},
        {t:"table", title:"Table No. 15 · PCR-based analyses listed by the trans", head:["Analysis","What it does"], rows:[
          ["**Sanger sequencing**","Reads the actual base-by-base sequence of a region of interest"],
          ["**NGS (next-generation sequencing)**","Sequences the entire or desired genetic material of an individual in parallel"],
          ["**Single-base extension**","Interrogates one known base position at a time"],
          ["**Restriction fragment length**","Uses enzymes that cut at specific sequences, so a mutation changes the fragment pattern"],
          ["**Amplicon length analysis**","Measures the *size* of the amplified product rather than its sequence; the trans names **FXS** as the example"],
          ["**Real-time PCR**","Measures product as it accumulates during the reaction, so it is quantitative"]
        ]},
        {t:"ai", title:"Why fragile X is diagnosed by amplicon length and not by sequencing", items:[
          {p:"The trans lists amplicon length analysis with fragile X in brackets. This explanation of why that pairing is the right one is AI-written."},
          {h:"The lesion is a length, not a letter"},
          {why:[
            {icon:"📏", tone:"violet", title:"The question is how many repeats, not which base", text:"Normal is `6` to `55` CGG repeats, premutation `55` to `200`, full mutation `200` to `4000`.", why:"Every one of those alleles has the identical sequence, CGG over and over. Sequencing would return the same three letters repeatedly and answer nothing. What you need is a measurement of size, which is exactly what amplicon length analysis gives."},
            {icon:"🧪", tone:"orange", title:"PCR alone struggles with very long GC-rich repeats", text:"Full mutations of thousands of repeats often fail to amplify.", why:"A long, extremely GC-rich template forms stable secondary structures that stall the polymerase. In practice a failed amplification in a male is itself informative, and Southern blot or specialised repeat-primed PCR is used to size the largest alleles."},
            {icon:"🧬", tone:"teal", title:"Methylation status adds the second half of the answer", text:"It separates a large premutation from a true full mutation.", why:"The clinical difference between FXTAS and fragile X syndrome is whether the promoter is methylated and silenced, so a methylation-sensitive assay, as in Section XV, is run alongside the sizing."}
          ]},
          {imp:"Match the lesion to the method: point mutation needs sequencing, repeat expansion needs sizing, large deletion needs FISH or an array, whole-chromosome change needs a karyotype."}
        ]}
      ]
    },
    {
      id: "m5.2-s13",
      title: "XIII. Molecular Analysis of Genomic Alterations: FISH and Arrays",
      blocks: [
        {t:"prose", text:"PCR is good at small lesions. **Large deletions and duplications** need methods that look at a whole chromosome region at once, and Doc gives two: **FISH** and **cytogenetic array technology**."},
        {t:"head", text:"Fluorescence in situ hybridization (FISH) {MK}"},
        {t:"list", items:[
          "Uses **probes specific to chromosome regions**, labelled with a fluorescent dye, which bind their complementary sequence on the patient's chromosomes.",
          "Detects **aneuploidy** (an abnormal chromosome number), **translocations** and **amplifications**.",
          "Is used for **rapid diagnosis**, because it does not need the cells to reach metaphase in culture the way a full karyotype does."
        ]},
        {t:"head", text:"Conditions detected using FISH, by the trans"},
        {t:"list", items:[
          "Detection of changes in **multiple myeloma**.",
          "Detection of **deletion or insertion of specific regions** on chromosomes, for example the microdeletion of chromosome band **17p11.2** in **Smith-Magenis syndrome**.",
          "**Translocations** and **gene fusions** such as **BCR-ABL**, causing **chronic myeloid leukemia**.",
          "**Trisomy 21**, where FISH is also used to confirm chromosome abnormalities and rearrangements."
        ]},
        {t:"figrow", figs:[
          {t:"figure", slot:"m5.2-f15", label:"Figure No. 11", caption:"Trisomy 21 demonstrated by FISH: three signals for chromosome 21 in a single interphase nucleus.", describes:"A fluorescence photomicrograph of a blue-stained interphase nucleus containing three red signals, one for each copy of chromosome 21, and two green control signals."},
          {t:"figure", slot:"m5.2-f16", label:"Figure No. 11 (second)", caption:"An infant with trisomy 21.", describes:"A photograph of a newborn with the facial features of Down syndrome, swaddled in a blanket."}
        ]},
        {t:"note", label:"Source note", text:"The trans places two images under the single caption Figure No. 11 Trisomy 21: the FISH nucleus and the photograph of the infant. Both are kept here, and the second is labelled Figure No. 11 (second)."},
        {t:"head", text:"Cytogenetic array technology {MK}"},
        {t:"table", title:"Table No. 16 · The two array platforms", head:["Platform","How it works","What it detects"], rows:[
          ["**Array CGH** (comparative genomic hybridization)","Compares **test DNA against reference DNA** by competitive fluorescent hybridization","Gains and losses of genetic material across the whole genome"],
          ["**SNP arrays**","Interrogate thousands of single-nucleotide polymorphism positions","**Copy number**, **zygosity** and **mosaicism**"]
        ]},
        {t:"list", items:[
          "Clinical uses: **congenital anomalies**, **developmental delay** and **autism**.",
          "Also used for **uniparental disomy detection**, where both copies of a chromosome come from one parent. This is the third route to Prader-Willi and Angelman syndromes from Section IX, and only a SNP array can see it, because the chromosome count is normal."
        ]}
      ]
    },
/* M5.2 part f: sections XIV, XV and XVI */
    {
      id: "m5.2-s14",
      title: "XIV. Karyotyping",
      blocks: [
        {t:"prose", text:"**Karyotyping** is a method or procedure to examine the **size, structure or number** of the human chromosomes. It is the oldest technique in the section and the only one that looks at the whole genome at once, at very low resolution."},
        {t:"head", text:"The steps {MK}"},
        {t:"flow", label:"Diagram 2", title:"How a karyotype is made", nodes:[
          {t:"Draw blood", sub:"From the individual"},
          {t:"Culture", sub:"Blood cells for 2 to 3 days"},
          {t:"Arrest at metaphase", sub:"And stain the chromosomes"},
          {t:"Metaphase spread", sub:"Drop the sample onto a glass slide"},
          {t:"Observe", sub:"Under the microscope"}
        ]},
        {t:"prose", text:"Each step exists for a reason. Chromosomes are only visible as discrete bodies during **metaphase**, when they are maximally condensed, so the cells must be dividing, which is why they are cultured for two to three days and then chemically arrested. Dropping the suspension onto a slide bursts the cells and spreads the chromosomes apart so they can be counted and paired."},
        {t:"figure", slot:"m5.2-f14", label:"Figure No. 10", caption:"Normal human karyotype.", describes:"A standard karyotype image with the 22 autosome pairs arranged in order of decreasing size and the sex chromosomes at the end, each pair showing its characteristic banding pattern."},
        {t:"head", text:"Conditions detected by karyotyping {MK}"},
        {t:"table", title:"Table No. 17 · Examples of medical conditions detected using karyotyping", head:["Condition","Chromosomal abnormality"], rows:[
          ["**Klinefelter syndrome**","One extra copy of the X chromosome in males"],
          ["**Edward syndrome**","Trisomy of chromosome `18`"],
          ["**Turner syndrome**","Monosomy of chromosome X"],
          ["**Patau syndrome**","Trisomy of chromosome `13`"],
          ["**Down syndrome**","Trisomy of chromosome `21`"]
        ]},
        {t:"head", text:"Advantages and limitations {MK}"},
        {t:"table", title:"Table No. 18 · Karyotyping weighed up", head:["Advantages","Limitations"], rows:[
          ["Can detect **large numerical and structural anomalies** in the chromosomes of an individual","Chromosomal preparation **varies depending on the tissue type**"],
          ["**Easily accessible and affordable**","**Labour intensive and low-throughput**"],
          ["Surveys the whole genome in one test","**Limit of detection is low**: only changes of roughly `5` to `10` million bases are visible"],
          ["Needs no prior hypothesis about which gene is at fault","==Microdeletions cannot be detected=="]
        ]},
        {t:"prose", text:"That final limitation is the reason the other techniques exist. A **microdeletion** such as the 17p11.2 loss of Smith-Magenis syndrome, or the 15q11.2-q13 loss behind Prader-Willi syndrome, is far below the resolution of a light microscope, so the karyotype is reported as normal and FISH or an array is required."},
        {t:"figure", slot:"m5.2-f17", label:"Figure No. 12", caption:"The Philippine Genome Center, University of the Philippines.", describes:"A photograph of the Philippine Genome Center building, the national facility Doc names as where this kind of testing is done locally."}
      ]
    },
    {
      id: "m5.2-s15",
      title: "XV. Epigenetic Alterations and RNA Analysis",
      blocks: [
        {t:"head", text:"Epigenetic alterations {MK}"},
        {t:"prose", text:"**Epigenetics** means **heritable changes without DNA sequence alteration**: the sequence of bases is normal, but whether the gene is read has changed, and that change is copied to daughter cells. This is the same machinery that produced genomic imprinting in Section IX."},
        {t:"list", items:[
          "Includes **DNA methylation** and **histone modifications**.",
          "**Silences gene expression**, for example ==*FMR1* in fragile X syndrome==.",
          "Diagnoses: **Prader-Willi syndrome** and **Angelman syndrome**.",
          "Detected via **bisulfite conversion**, which distinguishes methylated from unmethylated DNA."
        ]},
        {t:"prose", text:"**Sodium bisulfite** is a chemical that converts **unmethylated cytosine (C) to uracil (U)**, which then acts like **thymine (T)** in downstream reactions. **Methylated** cytosine is protected and stays a C. After conversion, the two states read as two different sequences, so an ordinary sequencing or PCR readout can report which parental allele was silenced."},
        {t:"case", kind:"question", label:"Why?", prompt:"Why can a methylation test diagnose both Prader-Willi and Angelman syndromes when an ordinary sequencing test cannot?", answer:"Because what distinguishes the two syndromes is **which parent's copy is working**, and that is invisible in the sequence itself. Both parental chromosomes at 15q11.2-q13 have the same bases; what differs is the methylation mark laid down before fertilisation. A **bisulfite** test converts unmethylated cytosine to uracil and leaves methylated cytosine untouched, so the maternal and paternal alleles come back as two distinguishable sequences. A normal person shows **both** patterns, one methylated and one unmethylated. A Prader-Willi patient shows only the **maternal (methylated)** pattern because the paternal contribution is missing; an Angelman patient shows only the **paternal (unmethylated)** pattern. One test therefore gives the diagnosis whether the cause was a deletion, uniparental disomy, or an imprinting defect, which is why it is the recommended first-line test for both."},
        {t:"head", text:"RNA analysis {MK}"},
        {t:"list", items:[
          "Used when **DNA is unstable or inaccessible**.",
          "Key in **RNA viruses**: **HIV** and **HCV** (hepatitis C virus).",
          "Important in **cancer profiling** and **translocation detection**.",
          "Example: the **BCR-ABL fusion transcript**, detected via **cDNA and PCR**."
        ]},
        {t:"prose", text:"The BCR-ABL example repays a moment. An RNA virus has no DNA to amplify at all, so its genome must first be copied into **cDNA (complementary DNA)** by reverse transcriptase before PCR can run. For BCR-ABL the reason is different: the breakpoint in the DNA can fall anywhere within a large intron, so the DNA fragment to amplify is unpredictably long and variable. In the **mRNA** the introns have been spliced out, so the BCR and ABL exons sit directly next to each other and the fusion is a short, consistent, easily amplified target."},
        {t:"note", label:"Source note", text:"The trans runs the words RNA viruses straight into the first example with a stray capital L where a colon belongs. Read that line as RNA viruses, then HIV and HCV."}
      ]
    },
    {
      id: "m5.2-s16",
      title: "XVI. Next-Generation Sequencing, Bioinformatics and Clinical Use",
      blocks: [
        {t:"head", text:"Sanger sequencing and NGS {MK}"},
        {t:"table", title:"Table No. 19 · The two sequencing approaches", head:["Technique","Definition from the trans","Scale"], rows:[
          ["**Sanger sequencing**","A technique to sequence the region of interest from the whole genome","One region at a time; the reference method for a single known gene"],
          ["**Next-generation sequencing**","A **high-throughput, massively parallel** technique to sequence the entire or desired genetic material of an individual","Millions of fragments at once"]
        ]},
        {t:"note", label:"Source note", text:"The trans renders the NGS definition as \"massiveness parallel\". The standard term is **massively parallel**, meaning millions of sequencing reactions run side by side in a single run."},
        {t:"head", text:"How NGS works {MK}"},
        {t:"list", items:[
          "Characteristics: **massively parallel**, **low-cost**, **high-throughput**.",
          "Uses **heterogeneous DNA samples**, which is what makes it suitable for tumours containing a mixture of normal and malignant cells.",
          "Produces **short reads**, under `500` base pairs."
        ]},
        {t:"flow", label:"Diagram 3", title:"The three NGS steps", nodes:[
          {t:"Spatial separation", sub:"Fragments are physically separated on a surface"},
          {t:"Local amplification", sub:"Each fragment is copied in place into a cluster"},
          {t:"Parallel sequencing", sub:"All clusters are read simultaneously"}
        ]},
        {t:"head", text:"Clinical application of NGS {MK}"},
        {t:"list", items:[
          "**Any DNA sample** can be analysed by NGS.",
          "A **library** of short DNA sequences is prepared, **enriched for genomic regions of interest**, for example the **exons**.",
          "Most applications are for **constitutional genetic disease** (the inherited disorders a person is born with) and for **cancer diagnostics**."
        ]},
        {t:"head", text:"Targeted sequencing {MK}"},
        {t:"list", items:[
          "A **selected panel of genes**, chosen to maximise sequencing depth and minimise costs.",
          "Enrichment by **hybrid capture or multiplex PCR**.",
          "**Single-gene NGS assays** for inherited disorders are increasing.",
          "Applied to genetic diseases such as **cardiomyopathy** and **congenital diseases**.",
          "Also used for **tumour profiling** to detect somatic mutations, and for drug resistance and guiding second-line therapies."
        ]},
        {t:"prose", text:"**Sequencing depth** is the number of times each base is read. A panel covering twenty genes spreads the same number of reads over a far smaller target than a whole genome, so each base is read hundreds of times rather than thirty. That depth is what allows a mutation present in only a small fraction of tumour cells to be called with confidence."},
        {t:"head", text:"Bioinformatics {MK}"},
        {t:"prose", text:"**Bioinformatics** is needed to process the large datasets NGS produces. A single run generates far more sequence than any person can inspect, so the interpretation is a defined computational pipeline."},
        {t:"table", title:"Table No. 20 · The bioinformatics pipeline", head:["Step","What it does"], rows:[
          ["**Alignment to reference genome**","The process by which the sequencing reads from a sample are **mapped to a reference genome**, allowing them to be viewed and interpreted in context"],
          ["**Variant calling**","A **systematic comparison** of the sequence data from a sample with the reference sequence, to list where they differ"],
          ["**Annotation and interpretation**","Variants are annotated with the **gene name**, the **coding change**, **protein effect predictions**, information from **databases** listing commonly occurring and pathogenic variants, and **clinical information**"],
          ["**Clinical reporting**","Turning the annotated variant list into a report a clinician can act on"],
          ["**Mutational signature analysis**","Algorithms detect patterns of mutations that point to particular environmental exposures or underlying defects in DNA repair; the trans names MSI for immune therapy eligibility"]
        ]},
        {t:"prose", text:"**MSI** means **microsatellite instability**: a pattern of length changes at short repeated sequences that appears when the cell's **mismatch repair** system has failed. It is listed here because tumours with high MSI respond well to **immune checkpoint inhibitors**, so the signature is not merely descriptive; it selects treatment."},
        {t:"ai", title:"Choosing the right test: a decision map for this section", items:[
          {p:"The trans lists the techniques one after another without ranking them. This comparison is AI-written to make the choice explicit."},
          {h:"Match the size of the lesion to the resolution of the test"},
          {table:{title:"From whole chromosome down to a single base", head:["Size of lesion","Test","Example from this module"], rows:[
            ["A whole chromosome, gained or lost","**Karyotype**","Trisomy 21, Turner syndrome, Klinefelter syndrome"],
            ["A named region of a few million bases","**FISH**","17p11.2 in Smith-Magenis syndrome, BCR-ABL fusion"],
            ["Any gain or loss, genome-wide, below karyotype resolution","**Array CGH or SNP array**","Developmental delay, autism, uniparental disomy"],
            ["A length change at a repeat","**Amplicon length analysis**","CGG repeat number at FMR1"],
            ["A silenced but structurally intact gene","**Bisulfite methylation testing**","Prader-Willi and Angelman syndromes"],
            ["One known gene, base by base","**Sanger sequencing**","Confirming a single familial mutation"],
            ["Many genes at once, or an unknown gene","**NGS panel or exome**","Cardiomyopathy panel, tumour profiling"]
          ]}},
          {trick:"The commonest exam error is reaching for sequencing when the lesion has no sequence change: imprinting disorders and repeat expansions both look normal on a sequence read."}
        ]}
      ]
    },
/* M5.2 part g: sections XVII and XVIII */
    {
      id: "m5.2-s17",
      title: "XVII. The Trans Questions",
      blocks: [
        {t:"prose", text:"The trans ends with four questions, two pedigree-reading items and two clinical vignettes. Work through them with the figures beside you, because pedigree questions are pattern recognition and the pattern is only learnable by doing it."},
        {t:"figure", slot:"m5.2-q1", label:"Question 1 pedigree", caption:"The pedigree given with Question 1.", describes:"A four-generation pedigree in which affected individuals, both male and female, appear in every generation, with affected children born to one affected parent."},
        {t:"case", kind:"question", label:"Question", prompt:"The given pedigree shows which type of inheritance? (a) Autosomal dominant (b) Autosomal recessive (c) X-linked dominant (d) X-linked recessive", answer:"**(a) Autosomal dominant.** The trans's rationale: for every generation there is a changed gene, and there would be a `50%` chance of inheriting the trait. Read the pedigree for the two features that give it away. First, the disease appears in **every generation** with no skipping, which is what a dominant allele does, because a single copy is enough to show the phenotype. Second, both sexes are affected in roughly equal numbers and an affected father transmits to sons as well as daughters, which excludes both X-linked patterns. Each child of an affected heterozygote has a one in two chance of receiving the mutant allele."},
        {t:"case", kind:"question", label:"Question", prompt:"A 15-year-old girl has developed multiple nodules on her skin over the past 10 years. On examination there are 20 scattered firm nodules 0.3 to 1 cm on the trunk and extremities, and 12 light brown macules averaging 2 to 5 cm on the trunk. Slit-lamp examination shows pigmented nodules in the iris. A sibling and a parent are similarly affected. Genetic analysis shows a loss-of-function mutation. Which inheritance pattern is most likely? (a) Autosomal dominant (b) Autosomal recessive (c) Mitochondrial (d) X-linked recessive", answer:"**(a) Autosomal dominant.** The trans's rationale: a parent and a sibling are affected, and this is **neurofibromatosis**. Name the three findings first, because each is a diagnostic criterion for **neurofibromatosis type 1 (NF-1)**: the firm skin nodules are **neurofibromas**, the light brown macules are **café-au-lait spots**, and the pigmented iris nodules are **Lisch nodules**. With both a parent and a sibling affected, transmission is vertical and the disease is in consecutive generations, which is the autosomal dominant signature. Mitochondrial inheritance would require the mother to be affected and all her children to be at risk; X-linked recessive would make the patient's sex unlikely."},
        {t:"figure", slot:"m5.2-f19", label:"Rationale slide", caption:"The answer slide for Question 2, from Robbins Basic Pathology 10th edition, page 245.", describes:"A photographed answer slide reading: Ans. (a) Autosomal dominant. It explains that NF-1 is characterised by multiple neurofibromas and pigmented skin lesions, that patients may develop a malignant peripheral nerve sheath tumour, that NF-1 is a tumour suppressor with an autosomal dominant pattern, and that it shows variable expressivity."},
        {t:"key", label:"What the Question 2 answer slide adds {BK}", items:[
          "**NF-1** is characterised by the development of **multiple neurofibromas** and **pigmented skin lesions**. Neurofibromas are most numerous in the **dermis** but may also occur in **visceral organs**.",
          "Patients with NF-1 may develop a sarcomatous neoplasm known as a **malignant peripheral nerve sheath tumour (MPNST)**.",
          "*NF-1* is a **tumour suppressor** that appears with an **autosomal dominant** pattern of inheritance, though some cases result from **spontaneous new mutations** with no prior family members carrying the mutation.",
          "NF-1 exhibits **variable expressivity**, because the location and types of neoplasms are not the same in all patients.",
          "The other forms of inheritance listed are not associated with tumour suppressor genes."
        ]},
        {t:"case", kind:"question", label:"Question", prompt:"An 8-year-old girl experiences sudden severe dyspnea. On examination she has upper airway obstruction from soft tissue swelling in her neck, and a radiograph shows a hematoma compressing the trachea. She is diagnosed with hemophilia A. Both parents and two female siblings are unaffected, but a male sibling has experienced a similar episode. Which genetic abnormality most likely accounts for the findings in this girl? (a) Autosomal dominant mutation (b) Genomic imprinting (c) Germline mosaicism (d) Random X inactivation", answer:"**(d) Random X inactivation.** The trans's own note reads only \"This is Hemophilia A\"; the full answer is on the photographed answer slide. **Hemophilia A** is an **X-linked recessive** condition, expected in males who inherit the one maternal X carrying the mutation and who have no second X with a normal functional allele, exactly as in her brother. Hemophilia in a **female** is explained by the **Lyon hypothesis**: only one X chromosome in a female is active for most genes, the switched-off X being the **Barr body**, and that inactivation is a **random event**. Some unlucky females fall at the tail end of the distribution and have very few active X chromosomes carrying the normal allele, leading to markedly diminished **factor VIII** activity. The other choices do not explain this phenomenon."},
        {t:"figure", slot:"m5.2-f20", label:"Rationale slide", caption:"The answer slide for Question 3, from Robbins Basic Pathology 10th edition, page 267.", describes:"A photographed answer slide reading: (d) Random X inactivation, with a paragraph explaining the Lyon hypothesis, the Barr body, the random nature of inactivation, and the resulting reduction in factor VIII activity in rare female carriers."},
        {t:"ai", title:"Why a carrier female can have clinical hemophilia", items:[
          {p:"The answer slide names the Lyon hypothesis and the Poisson distribution. This step-by-step version is AI-written; the facts are from the slide."},
          {h:"Lyonization turns a binary genotype into a continuous one"},
          {ol:[
            "Early in female embryonic life, each cell independently and randomly inactivates **one** of its two X chromosomes, condensing it into the **Barr body**.",
            "That choice is then inherited by all the descendants of that cell, so the adult woman is a mosaic of two cell populations.",
            "On average about half her hepatocytes and endothelial cells express the normal **factor VIII** allele, which is comfortably enough for normal clotting. This is why carriers are normally asymptomatic.",
            "But the choice is random, so the proportion varies around that average. A small number of women, by chance alone, inactivate the normal X in the large majority of the relevant cells.",
            "Those women express mostly the **mutant** allele and have **markedly diminished factor VIII activity**, which is why this girl bleeds like an affected male while her two sisters do not."
          ]},
          {imp:"The phrase to recognise in a stem is an affected female in a family with a clearly X-linked recessive disease and unaffected parents. Skewed X inactivation is the answer; germline mosaicism would explain multiple affected siblings of unaffected parents, not a female expressing an X-linked disease."}
        ]},
        {t:"figure", slot:"m5.2-q2", label:"Question 4 pedigree", caption:"The pedigree given with Question 4.", describes:"A three-generation pedigree in which unaffected carriers appear in every generation and affected individuals appear only where two carriers have children."},
        {t:"case", kind:"question", label:"Question", prompt:"The given pedigree shows which type of inheritance? (a) Autosomal dominant (b) Autosomal recessive (c) X-linked dominant (d) X-linked recessive", answer:"**(b) Autosomal recessive.** The trans's rationale: there is a carrier in every generation. Contrast this with Question 1. There, affected people appeared in every generation; here, **carriers** appear in every generation while **affected** people cluster in a single sibship. That horizontal rather than vertical pattern is the autosomal recessive signature: both parents must each contribute a mutant allele, so the disease appears to skip generations, and each child of two carriers has a one in four risk. Both sexes are affected equally, which excludes the X-linked options."},
        {t:"note", label:"Study note", text:"Questions 1 and 4 are deliberately paired. Compare the two pedigrees side by side and name, in one sentence each, what made you choose dominant for one and recessive for the other. Vertical transmission in every generation points to dominant; affected siblings born to unaffected parents points to recessive."}
      ]
    },
    {
      id: "m5.2-s18",
      title: "XVIII. The Mnemonic Slides: Important Dominant and Recessive Diseases",
      blocks: [
        {t:"prose", text:"The trans pastes two mnemonic slides into the question pages. They do not belong to any one question, so they are collected here. Both are classic board mnemonics for the diseases most often asked under each Mendelian pattern, and the superscript q on several entries marks items that have been asked before."},
        {t:"head", text:"Autosomal dominant: HEAVY DOMINANT {OT}"},
        {t:"figure", slot:"m5.2-f18", label:"Mnemonic slide", caption:"Important autosomal dominant diseases: the HEAVY DOMINANT mnemonic.", describes:"A photographed slide titled Important Autosomal Dominant Diseases, listing one or more diseases against each letter of the phrase HEAVY DOMINANT."},
        {t:"checks", label:"Mnemonic", title:"HEAVY DOMINANT", tone:"accent", style:"letters", items:[
          {t:"H · Hypercholesterolemia", sub:"Also hereditary spherocytosis and HNPCC"},
          {t:"E · Ehlers-Danlos syndrome", sub:"Except type VI, which is recessive"},
          {t:"A · Adenomatous polyposis coli", sub:"Familial adenomatous polyposis"},
          {t:"V · Von Willebrand disease", sub:"The commonest inherited bleeding disorder"},
          {t:"Y · Pseudohypoparathyroidism", sub:"The letter is taken from inside the word"},
          {t:"D · Dystrophia myotonica", sub:"Myotonic dystrophy, a CTG repeat disorder"},
          {t:"O · Osteogenesis imperfecta", sub:"The gonadal mosaicism example from Section X"},
          {t:"M · Marfan syndrome", sub:"Fibrillin-1 defect"},
          {t:"I · Intermittent porphyria", sub:"Acute intermittent porphyria"},
          {t:"N · Neurofibromatosis 1 and 2", sub:"The Question 2 diagnosis"},
          {t:"A · Achondroplasia", sub:"Also adult polycystic kidney disease"},
          {t:"N · Noonan syndrome", sub:"Turner-like features with a normal karyotype"},
          {t:"T · Tuberous sclerosis", sub:"Hamartomas in brain, skin and kidney"}
        ]},
        {t:"note", label:"How the mnemonic works", text:"The letters are taken from inside the disease names rather than from their first letters, which is why Y stands for pseudoh**y**poparathyroidism and E for **E**hler Danlos. Read the slide for the underlined letter in each entry."},
        {t:"head", text:"Autosomal recessive: ABCDEFGHI {OT}"},
        {t:"figure", slot:"m5.2-f21", label:"Mnemonic slide", caption:"Important autosomal recessive diseases: the ABCDEFGHI mnemonic.", describes:"A photographed slide titled Important Autosomal Recessive Diseases, listing diseases alphabetically from A to I."},
        {t:"checks", label:"Mnemonic", title:"ABCDEFGHI", tone:"accent", style:"letters", items:[
          {t:"A · Albinism", sub:"Also alkaptonuria and ataxia telangiectasia"},
          {t:"B · Beta thalassemia", sub:"Grouped on the slide with sickle cell anemia"},
          {t:"C · Cystic fibrosis", sub:"Also congenital adrenal hyperplasia"},
          {t:"D · Deafness", sub:"Sensorineural"},
          {t:"E · Emphysema", sub:"From alpha-1 antitrypsin deficiency"},
          {t:"F · Friedreich ataxia", sub:"A GAA intronic repeat disorder"},
          {t:"G · Gaucher disease", sub:"Also galactosemia"},
          {t:"H · Homocystinuria", sub:"Also hemochromatosis"},
          {t:"I · Inborn errors of metabolism", sub:"The enzyme deficiencies as a group"}
        ]},
        {t:"prose", text:"The two lists together restate the rule from M5.1: dominant disorders tend to involve **structural proteins and receptors**, which is why the dominant list is full of collagen, fibrillin, spectrin and receptor diseases, while recessive disorders tend to involve **enzymes**, which is why the recessive list is full of metabolic deficiencies. A half-normal amount of an enzyme is usually enough, so a single mutant allele is silent; a half-normal amount of a structural protein that must assemble into a fibre is not."},
        {t:"note", label:"Source note", text:"These two slides sit on the question pages of the trans without captions or figure numbers. They are previous-batch material carried into our trans, so they carry the {OT} pill. Ehlers-Danlos appears on the dominant list with the stated exception of type VI, which is autosomal recessive; M5.1's Table No. 9 gives the full variant-by-variant breakdown."}
      ]
    },
/* M5.2 part h: section XIX, final review */
    {
      id: "m5.2-s19",
      title: "XIX. Final Review",
      blocks: [
        {t:"prose", text:"Eight lines that carry the module. If you can reconstruct the reasoning behind each one, the rest of the material follows."},
        {t:"key", label:"The eight lines {MK}", items:[
          "Nonclassic inheritance has **four** mechanisms: trinucleotide repeats, mitochondrial mutations, genomic imprinting and gonadal mosaicism.",
          "*FMR1* sits at **Xq27.3**; normal is `6` to `55` CGG repeats, premutation `55` to `200`, full mutation `200` to `4000`.",
          "Fragile X expands in **oogenesis**, Huntington expands in **spermatogenesis**, so grandsons of transmitting males are the ones at risk.",
          "Three repeat mechanisms: **transcriptional silencing** gives fragile X syndrome, toxic protein gain of function gives Huntington, toxic RNA gain of function gives fragile X tremor/ataxia.",
          "Mitochondrial disease is **maternal**: an affected mother transmits to all her children, an affected father to none, as in **Leber hereditary optic neuropathy**.",
          "**Prader-Willi** follows the **paternal** deletion at 15q11.2-q13; **Angelman** follows the maternal loss at the same locus.",
          "**Gonadal mosaicism** explains two unaffected parents with more than one affected child, as in **osteogenesis imperfecta**.",
          "Match the test to the lesion: **karyotype** for whole chromosomes, **FISH** for named regions, **arrays** for submicroscopic gains and losses, **amplicon sizing** for repeats, **bisulfite** for imprinting, **sequencing** for base changes."
        ]}
      ]
    }
  ],
/* M5.2 part i: cram sheet */
  summary: [
    "## I. Nonclassic inheritance",
    "Four mechanisms → trinucleotide repeats, mitochondrial mutations, genomic imprinting, gonadal mosaicism",
    "Still single-gene defects, but they do not follow Mendel",
    "Classic Mendelian → autosomal dominant, autosomal recessive, X-linked recessive, X-linked dominant",
    "Mitochondrial → maternal inheritance, mtDNA transmitted almost exclusively from the mother",
    "Sperm head enters the ovum, the tail does not, so sperm mitochondria are not transmitted",
    "## II. Trinucleotide repeats",
    "Trinucleotide → a sequence of three nucleotides, repeated successively in these disorders",
    "Repeats are not necessarily abnormal; disease comes from expansion past the normal range",
    "FMR1 at Xq27.3 → normal 6 to 55, premutation 55 to 200, full mutation 200 to 4000 CGG repeats",
    "Expansion varies by the transmitting parent's sex",
    "Fragile X → expansion in oogenesis; Huntington → expansion in spermatogenesis",
    "Grandsons of transmitting males are more likely to have a full mutation",
    "About 40 repeat-expansion diseases identified",
    "## III. Coding versus noncoding",
    "Central dogma → replication DNA to DNA, transcription DNA to RNA, translation RNA to protein",
    "Only about 1.5% of the genome is protein-coding DNA",
    "Non-coding DNA holds the regulatory sequences that control gene expression",
    "Coding regions are conserved between species; noncoding regions make species differ",
    "Exon → express; intron → intervening area; UTR → transcribed but not translated",
    "Usual affected area is C and G",
    "## IV. Three repeat mechanisms",
    "Loss of function by transcriptional silencing → fragile X syndrome",
    "Toxic gain of function via altered protein structure → Huntington disease",
    "Toxic RNA-mediated gain of function → fragile X-associated tremor/ataxia syndrome",
    "Coding-region mutations involve CAG repeats, forming polyglutamine tracts",
    "Polyglutamine → neurodegeneration, protein misfolding and aggregation",
    "Morphologic hallmark → intracellular inclusions",
    "## V. Point mutations",
    "Missense → one amino acid changes, so function can change; TTC phenylalanine to leucine",
    "Nonsense → premature stop codon, early termination; stop codons UAA, UGA, UAG",
    "Silent → CTA to CTG still gives leucine, will not manifest as a disorder",
    "## VI. Fragile X syndrome",
    "Most common genetic cause of intellectual disability in males",
    "Frequency → 1 in 1550 males, 1 in 8000 females",
    "Males → long face, large mandible, large everted ears, macroorchidism",
    "Also hyperextensible joints, high arched palate, mitral valve prolapse",
    "Aggressive behavior 90%, autism and anxiety and hyperactivity 50 to 75%, epilepsy 30%",
    "Carrier males → 20% clinically normal, the normal transmitting males",
    "Affected females → 30 to 50%",
    "Fragile site seen on karyotype as a discontinuity of staining near the tip of Xq",
    "Doc Eclarin → FXS fits neither autosomal dominant nor recessive, it is its own category",
    "## VII. Premutation disorders",
    "FXTAS → about 50% of male premutation carriers, intention tremor, cerebellar ataxia, may progress to parkinsonism",
    "FXTAS mechanism → nuclear aggregates in CNS and PNS",
    "FXPOI → about 20% of female carriers, menstrual irregularities, decreased fertility",
    "FXPOI labs → elevated FSH, low AMH, menopause about 5 years earlier",
    "FXPOI mechanism → FMR1 mRNA aggregates in granulosa and stromal cells, premature follicle death",
    "## VIII. Mitochondrial disorders",
    "Ova contain many mitochondria, spermatozoa contain few",
    "mtDNA of the zygote comes entirely from the ovum",
    "Mothers transmit to all offspring, only daughters continue the transmission",
    "Leber hereditary optic neuropathy → progressive bilateral loss of central vision, ages 13 to 35",
    "Affects the macula, also called optic atrophy",
    "May include cardiac conduction defects and minor neurologic signs",
    "Affected male → no manifestation in children; affected female → all children manifest",
    "## IX. Genomic imprinting",
    "Epigenetic process creating functional differences between the maternal and paternal copy",
    "Associated with DNA methylation and histone modifications",
    "Maternal imprinting silences the maternal allele; paternal imprinting silences the paternal allele",
    "Occurs before fertilization, stably inherited in somatic cells",
    "Prader-Willi → paternal deletion 15q11.2-q13 in 65 to 70% of cases",
    "Prader-Willi → intellectual disability, short stature, hypotonia, hyperphagia, obesity",
    "Also small hands and feet, hypogonadism",
    "Angelman → maternal imprinting, intellectual disability, microcephaly, ataxia",
    "Angelman → seizures and inappropriate laughter, the happy puppet",
    "## X. Gonadal mosaicism",
    "In autosomal dominant disorders, some patients lack affected parents due to new mutations",
    "Exception → unaffected parents with more than one affected child, as in osteogenesis imperfecta",
    "Mutation occurs postzygotically during embryonic development",
    "Affects gonadal cells only, so gametes carry it but somatic cells are normal",
    "Risk of multiple affected children depends on the proportion of mutant germ cells",
    "## XI. Molecular diagnosis",
    "Judge a method by sensitivity, specificity, accuracy, reliability, turnaround",
    "Testing is based on population genetics; CFTR sensitivity varies by ethnicity",
    "Some mutations are missed by NGS and need alternative methods",
    "Older patients → cancer syndromes, mild monogenic diseases, neurodegenerative disorders",
    "Acquired alterations → BCR-ABL in chronic myelogenous leukemia, HER2 in breast cancer, EGFR",
    "Also infection diagnosis and viral load monitoring",
    "## XII. PCR",
    "Short fragment amplification; amplify a fragment to get a template and a profile",
    "Doc's example → COVID-19 diagnosis",
    "Analyses → Sanger, NGS, single-base extension, restriction fragment length, amplicon length, real-time PCR",
    "Amplicon length analysis → the method for fragile X",
    "## XIII. FISH and arrays",
    "FISH → probes specific to chromosome regions, detects aneuploidy, translocations, amplifications",
    "FISH is used for rapid diagnosis",
    "FISH uses → multiple myeloma, 17p11.2 in Smith-Magenis syndrome, BCR-ABL, trisomy 21",
    "Array CGH → compares test against reference DNA by fluorescent hybridization",
    "SNP arrays → copy number, zygosity, mosaicism",
    "Array uses → congenital anomalies, developmental delay, autism, uniparental disomy detection",
    "## XIV. Karyotyping",
    "Examines the size, structure or number of the human chromosomes",
    "Steps → draw blood, culture 2 to 3 days, arrest at metaphase and stain, metaphase spread, observe",
    "Detects Klinefelter, Edward trisomy 18, Turner, Patau trisomy 13, Down trisomy 21",
    "Advantages → detects large numerical and structural anomalies, easily accessible and affordable",
    "Limitations → tissue-dependent preparation, labour intensive, low-throughput, low limit of detection",
    "Microdeletions cannot be detected",
    "## XV. Epigenetics and RNA",
    "Epigenetic → heritable changes without DNA sequence alteration",
    "Includes DNA methylation and histone modifications; silences FMR1 in fragile X",
    "Diagnoses Prader-Willi and Angelman",
    "Sodium bisulfite converts unmethylated cytosine to uracil, which acts like thymine",
    "RNA analysis → used when DNA is unstable or inaccessible",
    "Key in RNA viruses HIV and HCV; BCR-ABL fusion transcript via cDNA and PCR",
    "## XVI. NGS and bioinformatics",
    "Sanger → sequences the region of interest from the whole genome",
    "NGS → massively parallel, low-cost, high-throughput, short reads under 500 bp",
    "NGS steps → spatial separation, local amplification, parallel sequencing",
    "Targeted sequencing → selected gene panel, hybrid capture or multiplex PCR",
    "Targeted uses → cardiomyopathy, congenital disease, tumour profiling, drug resistance",
    "Bioinformatics → alignment, variant calling, annotation and interpretation, clinical reporting",
    "Mutational signature analysis → MSI for immune therapy eligibility",
    "## XVII to XVIII. Questions and mnemonics",
    "Q1 pedigree → autosomal dominant, a changed gene in every generation, 50% risk",
    "Q2 nodules plus cafe-au-lait plus Lisch nodules → neurofibromatosis, autosomal dominant",
    "Q3 girl with hemophilia A → random X inactivation, the Lyon hypothesis",
    "Q4 pedigree → autosomal recessive, a carrier in every generation",
    "HEAVY DOMINANT → the autosomal dominant mnemonic",
    "ABCDEFGHI → the autosomal recessive mnemonic",
    "## Commonly confused",
    "Premutation versus full mutation → toxic mRNA and late onset versus silencing and childhood disability",
    "Oogenesis expands fragile X, spermatogenesis expands Huntington",
    "Maternal imprinting silences the maternal allele, it does not mean maternal inheritance",
    "Prader-Willi is the paternal deletion, Angelman is the maternal loss",
    "Mitochondrial versus X-linked dominant → both skip male-to-male, but an affected father transmits in neither",
    "Gonadal mosaicism versus new germline mutation → recurrence risk differs",
    "Karyotype versus FISH versus array → whole chromosome, named region, submicroscopic genome-wide"
  ],
/* M5.2 part j: exam bank */
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Nonclassic inheritance means that a disorder:", lvl:1, opts:["Has no genetic basis at all and is purely environmental in origin", "Is always acquired after birth in somatic rather than germ tissue", "Is caused by a gene defect but does not follow Mendel", "Can only be transmitted by an affected father to his daughters"], a:2, r:"These disorders are still caused by defects in genes, but they do not necessarily follow the usual Mendelian inheritance. (Sec. I)"},
      {q:"How many major mechanisms of nonclassic inheritance does the trans list?", lvl:1, opts:["Four, each with its own pattern of transmission", "Two, covering only repeats and imprinting", "Three, excluding gonadal mosaicism from the list", "Six, including the classic Mendelian patterns"], a:0, r:"**Four**: trinucleotide repeats, mitochondrial mutations, genomic imprinting and gonadal mosaicism. (Sec. I)"},
      {q:"Which of the following is NOT one of the four classic Mendelian transmission patterns?", lvl:1, opts:["Autosomal dominant transmission", "Autosomal recessive transmission", "X-linked recessive transmission", "Maternal mitochondrial transmission"], a:3, r:"Mitochondrial transmission is **nonclassic**; the four Mendelian patterns are AD, AR, XLR and XLD. (Sec. I)"},
      {q:"Mitochondrial disorders are also referred to as having:", lvl:1, opts:["Paternal inheritance through the sperm midpiece", "Biparental inheritance in equal proportions", "Maternal inheritance from the ovum", "Somatic inheritance acquired after birth"], a:2, r:"They are described as having **maternal inheritance**, with mtDNA transmitted almost exclusively from the mother. (Sec. I)"},
      {q:"Why are the sperm's mitochondria not transmitted to the embryo?", lvl:1, opts:["They are degraded by maternal antibodies before fertilization", "The head enters the ovum but the tail does not become part of the embryo", "They lack any DNA of their own to contribute", "The ovum has no cytoplasm in which they could survive"], a:1, r:"As the sperm penetrates the ovum, the head enters and the tail does not become part of the developing embryo. (Sec. I)"},
      {q:"A trinucleotide is best defined as:", lvl:1, opts:["A protein built from three amino acid residues", "A sequence composed of three nucleotides", "Three consecutive genes on one chromosome arm", "A chromosome carrying three centromeres"], a:1, r:"A **trinucleotide** is a sequence composed of three nucleotides, such as CGG or CAG. (Sec. II)"},
      {q:"According to the trans, trinucleotide repeats are:", lvl:1, opts:["Always pathological wherever they are found in the genome", "Found only in patients who already have a neurologic disease", "Not necessarily abnormal, since they occur as normal genetic variation", "Present exclusively on the X chromosome"], a:2, r:"They are **not necessarily abnormal** and can occur as part of normal genetic variation. (Sec. II)"},
      {q:"A repeat is considered normal when it:", lvl:1, opts:["Contains fewer than three nucleotides in total", "Is located outside any protein-coding region", "Remains within the normal range for that particular gene", "Is inherited from the father rather than the mother"], a:2, r:"A repeat is normal when it remains within the normal range for that particular gene. (Sec. II)"},
      {q:"The fragile X mutation is localized to which locus?", lvl:1, opts:["Xp21.2, the site of the dystrophin gene", "Xq27.3, the site of the FMR1 gene", "15q11.2-q13, the Prader-Willi region", "4p16.3, the site of the huntingtin gene"], a:1, r:"The mutation is localized to Xq27.3 (FMR1 gene). (Sec. II)"},
      {q:"The normal CGG repeat number at FMR1 is:", lvl:1, opts:["6 to 55 repeats", "Fewer than 5 repeats in every normal individual", "55 to 200 repeats, which is the premutation band", "200 to 4000 repeats, which is the full mutation"], a:0, r:"Normal is **`6` to `55`** CGG repeats. (Sec. II)"},
      {q:"The premutation range at FMR1 is:", lvl:1, opts:["6 to 55 repeats, which is the normal range", "55 to 200 repeats", "200 to 4000 repeats, the full mutation range", "More than 4000 repeats in all carriers"], a:1, r:"**`55` to `200`** repeats, spelled *permutation* in some books. (Sec. II)"},
      {q:"A full mutation at FMR1 is defined by which repeat number?", lvl:1, opts:["6 to 55 repeats", "34 to 80 repeats", "200 to 4000 repeats", "55 to 200 repeats"], a:2, r:"**`200` to `4000`** repeats, which causes abnormal gene function and clinical manifestations. (Sec. II)"},
      {q:"In fragile X syndrome, repeat amplification occurs during:", lvl:1, opts:["Oogenesis, not spermatogenesis", "Spermatogenesis, not oogenesis", "Both equally in either parent", "Mitosis of somatic cells only"], a:0, r:"Oogenesis causes repeat amplification, not spermatogenesis. (Sec. II)"},
      {q:"In Huntington disease, the expansion occurs during:", lvl:1, opts:["Oogenesis in the affected mother", "Spermatogenesis in the affected father", "Fertilization itself", "Implantation of the blastocyst"], a:1, r:"Huntington: expansion in spermatogenesis. (Sec. II)"},
      {q:"Which relatives of a normal transmitting male are most likely to have a full mutation?", lvl:1, opts:["His own sons, who receive his Y chromosome", "His grandsons, through his carrier daughters", "His own daughters, who are always affected", "His brothers, who share his premutation"], a:1, r:"**Grandsons of transmitting males** are more likely to have a full mutation. (Sec. II)"},
      {q:"Fragile X syndrome is caused by expansion of which repeat?", lvl:1, opts:["A CAG repeat in a coding exon", "A GAA repeat within an intron", "A CGG repeat in the 5' untranslated region", "A CTG repeat in the 3' untranslated region"], a:2, r:"Specifically an expansion of the **CGG** repeat. (Sec. II)"},
      {q:"Approximately how many repeat-expansion diseases have been identified?", lvl:1, opts:["About 4", "About 400", "About 4000", "About 40"], a:3, r:"Approximately **`40`** diseases have been identified. (Sec. II)"},
      {q:"Causative mutations in this family of disorders are expansions of trinucleotides rich in which bases?", lvl:1, opts:["Adenine and thymine", "Thymine and uracil", "Adenine and uracil", "Guanine and cytosine"], a:3, r:"Expansion of **G-rich and C-rich** trinucleotides; Doc's line is that the usual affected area is C and G. (Sec. II and III)"},
      {q:"Friedreich ataxia involves which repeat and gene?", lvl:1, opts:["A CGG repeat in FMR1 on Xq27.3", "A CAG repeat in HTT on 4p16.3", "A GAA repeat in FXN on 9q21.1", "A CTG repeat in DMPK on 19q13.3"], a:2, r:"Friedreich ataxia: **GAA** repeat in ***FXN*** at 9q21.1, encoding frataxin. (Table No. 3, Sec. II)"},
      {q:"Myotonic dystrophy involves which repeat sequence?", lvl:1, opts:["CGG", "GAA", "CAG", "CTG"], a:3, r:"Myotonic dystrophy is a **CTG** repeat disorder in *DMPK* at 19q13.3. (Table No. 3, Sec. II)"},
      {q:"Which protein is encoded by the gene expanded in Huntington disease?", lvl:1, opts:["Frataxin", "Ataxin-1", "The androgen receptor", "Huntingtin"], a:3, r:"*HTT* at 4p16.3 encodes **huntingtin**. (Table No. 3, Sec. II)"},
      {q:"Spinobulbar muscular atrophy (Kennedy disease) involves an expansion in which gene?", lvl:1, opts:["The frataxin gene FXN at 9q21.1", "The huntingtin gene HTT at 4p16.3", "The androgen receptor gene AR at Xq12", "The atrophin-1 gene ATN1 at 12p13.31"], a:2, r:"Kennedy disease: CAG expansion in ***AR*** at Xq12, encoding the androgen receptor. (Table No. 3, Sec. II)"},
      {q:"Repeat-expansion diseases were classified according to:", lvl:1, opts:["Where in the gene the repeat occurs", "The age at which symptoms first appear", "Which parent transmitted the disease", "How many organs are eventually involved"], a:0, r:"They were classified **according to where the repeat occurs**: coding versus noncoding region. (Sec. III)"},
      {q:"A coding region is defined as the part of a gene that:", lvl:1, opts:["Contains information used to produce a protein", "Binds transcription factors but is never transcribed", "Is removed from the mRNA before translation", "Marks the boundary between two chromosomes"], a:0, r:"A coding region contains information that is used to produce a protein. (Sec. III)"},
      {q:"The central dogma runs in which order?", lvl:1, opts:["Transcription, replication, translation", "Translation, transcription, replication", "Replication, transcription, translation", "Replication, translation, transcription"], a:2, r:"Replication (DNA to DNA), transcription (DNA to RNA), translation (RNA to protein). (Sec. III)"},
      {q:"What proportion of the human genome is protein-coding DNA?", lvl:1, opts:["About 15%", "About 50%", "About 1.5%", "About 85%"], a:2, r:"Only about **`1.5%`** of the genome is protein-coding DNA. (Sec. III)"},
      {q:"The majority of the genome that is non-coding includes:", lvl:1, opts:["Regulatory sequences controlling gene expression", "Only inert spacer sequence with no known biological function", "Exclusively mitochondrial DNA sequences inherited from the ovum", "Only the centromeres and the telomeres of each chromosome"], a:0, r:"It includes **regulatory sequences** that help control gene expression. (Sec. III)"},
      {q:"Differences between species are attributed mainly to differences in:", lvl:1, opts:["Protein-coding regions, which vary widely", "Non-coding and regulatory regions", "The number of chromosomes alone", "Mitochondrial genome size"], a:1, r:"Coding regions are relatively conserved between species; **non-coding and regulatory** differences contribute to species differences. (Sec. III)"},
      {q:"In Doc's shorthand, an exon is the part that:", lvl:1, opts:["Intervenes, and is spliced out", "Is transcribed but never translated", "Binds the ribosome before initiation", "Expresses, and is kept in the mature mRNA"], a:3, r:"Exons express; **introns** are the intervening area. (Sec. III)"},
      {q:"Introns are described in the trans as areas that:", lvl:1, opts:["Always carry the disease-causing mutation in single gene disease", "Encode the majority of the amino acids of the finished protein", "Do not manifest the disorder or the traits", "Are present only in prokaryotic genes and not in human genes"], a:2, r:"Introns are the intervening area and do not manifest the disorder or characteristic traits. (Sec. III)"},
      {q:"Which mechanism of repeat disease produces fragile X syndrome?", lvl:1, opts:["Toxic gain of function via altered protein structure", "Toxic RNA-mediated gain of function", "Loss of function by transcriptional silencing", "Loss of a whole chromosome by nondisjunction"], a:2, r:"**Loss of function by transcriptional silencing.** (Sec. IV)"},
      {q:"Which mechanism of repeat disease produces Huntington disease?", lvl:1, opts:["Loss of function by transcriptional silencing", "Toxic RNA-mediated gain of function", "Toxic gain of function via altered protein structure", "Failure of DNA mismatch repair"], a:2, r:"Toxic gain of function via altered protein structure. (Sec. IV)"},
      {q:"Which mechanism of repeat disease produces fragile X-associated tremor/ataxia syndrome?", lvl:1, opts:["Loss of function by transcriptional silencing", "Toxic gain of function via altered protein structure", "Uniparental disomy of the X chromosome", "Toxic RNA-mediated gain of function"], a:3, r:"**Toxic RNA-mediated gain of function.** (Sec. IV)"},
      {q:"Coding-region repeat mutations characteristically involve which repeat?", lvl:1, opts:["CGG repeats forming methylated promoters", "CAG repeats forming polyglutamine tracts", "CTG repeats forming hairpin RNA", "GAA repeats forming triple helices"], a:1, r:"Coding region mutations involve **CAG repeats, forming polyglutamine tracts**. (Sec. IV)"},
      {q:"Doc lists the tissues affected by polyglutamine disease as:", lvl:1, opts:["Skin, hair follicles and nails and nothing else besides", "CNS, liver, kidney and muscle", "Bone marrow and spleen exclusively, sparing the nervous system", "Lung and pleura alone, with no involvement of other organs"], a:1, r:"These are the areas common in the **CNS, liver, kidney, skeletal or cardiac muscles**. (Sec. IV)"},
      {q:"The morphologic hallmark of polyglutamine disease is:", lvl:1, opts:["Extracellular amyloid plaques", "Intracellular inclusions", "Fatty change in hepatocytes", "Granulomatous inflammation"], a:1, r:"**Intracellular inclusions** are the morphologic hallmark. (Sec. IV)"},
      {q:"Besides misfolding and aggregation, polyglutamine proteins may cause:", lvl:1, opts:["Transcriptional repression or apoptosis", "Immediate chromosomal nondisjunction at the next cell division", "Loss of the entire short arm of chromosome 4 during mitosis", "Reversion of the expanded repeat back to the normal range"], a:0, r:"Possibly **transcriptional repression, mitochondrial dysfunction, or apoptosis**. (Sec. IV)"},
      {q:"A missense mutation is best described as:", lvl:1, opts:["A base change that creates a premature stop codon in the message", "A base change that leaves the encoded amino acid unchanged", "Deletion of an entire exon from the mature mRNA transcript", "A base change that alters one amino acid"], a:3, r:"A change in one of your amino acids can cause a change in function. (Sec. V)"},
      {q:"In Doc's example of a missense mutation, phenylalanine is encoded by TTC and becomes leucine when:", lvl:1, opts:["T is changed to G", "The codon is deleted entirely", "Two codons are duplicated", "C is changed to A"], a:3, r:"Phenylalanine (TTC) becomes leucine if **C is changed to A**. (Sec. V)"},
      {q:"A nonsense mutation causes:", lvl:1, opts:["An amino acid substitution with preserved length", "Early termination of protein synthesis", "A protein of normal sequence but excess quantity", "Complete loss of the promoter region"], a:1, r:"It changes a codon into a **premature stop codon**, causing early termination. (Sec. V)"},
      {q:"The RNA stop codons are:", lvl:1, opts:["UAA, UGA and UAG", "AUG, GUG and UUG", "CAG, CGG and CTG", "GAA, GAG and GAC"], a:0, r:"**UAA, UGA, UAG.** (Sec. V)"},
      {q:"Doc's example of a silent mutation is:", lvl:1, opts:["TTC to TTA, which produces leucine instead of phenylalanine", "CAG to UAG, which stops translation", "GAG to GUG, as in sickle cell anemia", "CTA to CTG, which still produces leucine"], a:3, r:"**CTA to CTG** still produces leucine, the same interpretation. (Sec. V)"},
      {q:"A silent mutation characteristically:", lvl:1, opts:["Will not manifest as a disorder", "Always produces a truncated protein", "Always alters protein function severely", "Converts the gene into a pseudogene"], a:0, r:"It **will not manifest as a disorder**. (Sec. V)"},
      {q:"Fragile X syndrome is described as:", lvl:1, opts:["The most common chromosomal disorder of any kind in liveborn infants", "The most common autosomal recessive disease worldwide by far", "The most common mitochondrial disorder of childhood onset", "The commonest genetic cause of intellectual disability in males"], a:3, r:"It is the most common genetic cause of intellectual disability in males. (Sec. VI)"},
      {q:"The frequency of fragile X syndrome in males is:", lvl:1, opts:["1 in 1550", "1 in 155", "1 in 8000", "1 in 15500"], a:0, r:"**`1` in `1550`** males. (Sec. VI)"},
      {q:"The frequency of fragile X syndrome in females is:", lvl:1, opts:["1 in 8000", "1 in 800", "1 in 1550", "1 in 80000"], a:0, r:"**`1` in `8000`** females. (Sec. VI)"},
      {q:"Which of the following is a characteristic physical feature of fragile X syndrome in males?", lvl:1, opts:["Short face with a small receding mandible", "Macroorchidism with a long face and large everted ears", "Small low-set ears with absent lobes", "Webbed neck with a broad shield chest"], a:1, r:"Long face, large mandible, large everted ears and **macroorchidism**. (Sec. VI)"},
      {q:"Which connective tissue and cardiac features accompany fragile X syndrome?", lvl:1, opts:["Joint contractures, cleft palate and aortic stenosis", "Hyperextensible joints, high arched palate and mitral valve prolapse", "Fused cervical vertebrae and pulmonic stenosis", "Osteopetrosis and tricuspid atresia"], a:1, r:"Hyperextensible joints, high arched palate, mitral valve prolapse. (Sec. VI)"},
      {q:"What proportion of fragile X patients have epilepsy?", lvl:1, opts:["About 30%", "About 10%", "About 50%", "About 90%"], a:0, r:"Epilepsy in **`30%`**. (Sec. VI)"},
      {q:"Aggressive behavior occurs in what proportion of fragile X patients?", lvl:1, opts:["About 90%", "About 30%", "About 50%", "About 70%"], a:0, r:"Aggressive behavior in **`90%`**. (Sec. VI)"},
      {q:"Autism spectrum disorder, anxiety and hyperactivity occur in what proportion?", lvl:1, opts:["50 to 75%", "10 to 25%", "30 to 40%", "90 to 95%"], a:0, r:"**`50` to `75%`**. (Sec. VI)"},
      {q:"What proportion of carrier males are clinically normal, the so-called normal transmitting males?", lvl:1, opts:["40%", "60%", "20%", "80%"], a:2, r:"**`20%`** of carrier males are clinically normal. (Sec. VI)"},
      {q:"What proportion of female carriers of the full mutation are affected?", lvl:1, opts:["5 to 10%", "60 to 80%", "30 to 50%", "Over 95%"], a:2, r:"Affected females: **`30` to `50%`**. (Sec. VI)"},
      {q:"The fragile site of fragile X syndrome is demonstrated by:", lvl:1, opts:["Karyotyping, as a discontinuity of staining", "Routine light microscopy of a peripheral blood smear with Wright stain", "Serum electrophoresis of hemoglobin on a cellulose acetate strip", "Urine screening for reducing substances after an overnight fast"], a:0, r:"It is seen when you do a **karyotype**, as a discontinuity of staining. (Sec. VI)"},
      {q:"According to Doc Eclarin, fragile X syndrome:", lvl:1, opts:["Is a textbook autosomal dominant disorder with full penetrance", "Is a textbook autosomal recessive disorder needing two alleles", "Cannot be classified as autosomal dominant or recessive", "Follows strictly mitochondrial inheritance through the mother"], a:2, r:"Doc states it cannot be classified as autosomal dominant or recessive. (Sec. VI)"},
      {q:"Fragile X-associated tremor/ataxia syndrome affects approximately what proportion of male premutation carriers?", lvl:1, opts:["5%", "20%", "95%", "50%"], a:3, r:"About **`50%`** of male premutation carriers. (Sec. VII)"},
      {q:"The core clinical features of FXTAS are:", lvl:1, opts:["Intention tremor and cerebellar ataxia", "Resting tremor with early dementia but no cerebellar ataxia at all", "Chorea with psychiatric disturbance beginning in early childhood", "Spastic paraparesis with optic atrophy and bladder dysfunction"], a:0, r:"Intention tremor, cerebellar ataxia, may progress to **parkinsonism**. (Sec. VII)"},
      {q:"The mechanism of FXTAS is:", lvl:1, opts:["Complete silencing of the FMR1 promoter", "Deletion of the entire FMR1 gene", "Nuclear aggregates forming in the CNS and PNS", "Trisomy of the X chromosome"], a:2, r:"Nuclear aggregates form in CNS and PNS. (Sec. VII)"},
      {q:"Fragile X-associated primary ovarian insufficiency affects approximately what proportion of female carriers?", lvl:1, opts:["20%", "2%", "50%", "80%"], a:0, r:"About **`20%`** of female carriers. (Sec. VII)"},
      {q:"Which hormone pattern is seen in fragile X-associated primary ovarian insufficiency?", lvl:1, opts:["Low FSH with elevated AMH", "Normal FSH with elevated estradiol", "Elevated FSH with low AMH", "Low FSH with low prolactin"], a:2, r:"**Elevated FSH, low AMH.** (Sec. VII)"},
      {q:"In FXPOI, menopause occurs approximately how much earlier than expected?", lvl:1, opts:["5 years earlier", "1 year earlier", "15 years earlier", "25 years earlier"], a:0, r:"Menopause about **`5` years earlier**, due to early follicular depletion. (Sec. VII)"},
      {q:"In primary ovarian insufficiency, FMR1 mRNA aggregates are found in which cells?", lvl:1, opts:["Oocytes alone, sparing all somatic cells", "Endometrial glandular cells", "Granulosa and stromal cells", "Pituitary gonadotrophs"], a:2, r:"**Granulosa and stromal cells**, causing premature follicle death. (Sec. VII)"},
      {q:"FXPOI affects which group?", lvl:1, opts:["Only males", "Males more than females", "Males and females equally", "Only females"], a:3, r:"It **only affects females**, while FXTAS affects mostly males but can also affect females. (Sec. VII)"},
      {q:"Which statement about mitochondrial content of gametes is correct?", lvl:1, opts:["Spermatozoa contain many mitochondria and ova contain few", "Both contain equal numbers of mitochondria", "Ova contain many mitochondria and spermatozoa contain few", "Neither gamete contains any mitochondria"], a:2, r:"**Ova contain many mitochondria; spermatozoa contain few.** (Sec. VIII)"},
      {q:"The mtDNA of the zygote comes:", lvl:1, opts:["Entirely from the ovum", "Entirely from the sperm", "Half from each parent", "From the placenta after implantation"], a:0, r:"The mtDNA of the zygote comes entirely from the ovum. (Sec. VIII)"},
      {q:"In mitochondrial inheritance, who continues the transmission?", lvl:1, opts:["Only sons of an affected mother", "Only daughters of an affected mother", "Both sons and daughters equally", "Only the grandchildren, skipping one generation"], a:1, r:"Mothers transmit to all offspring, but **only daughters continue the transmission**. (Sec. VIII)"},
      {q:"Leber hereditary optic neuropathy is characterized by:", lvl:1, opts:["Progressive bilateral loss of central vision", "Sudden unilateral loss of peripheral vision", "Night blindness with ring scotoma", "Painful monocular visual loss with proptosis"], a:0, r:"**Progressive bilateral loss of central vision.** (Sec. VIII)"},
      {q:"The usual age of onset of Leber hereditary optic neuropathy is:", lvl:1, opts:["Birth to 2 years", "40 to 55 years", "Over 70 years", "13 to 35 years"], a:3, r:"Ages **`13` to `35`**. (Sec. VIII)"},
      {q:"Central vision loss in Leber hereditary optic neuropathy reflects damage to the:", lvl:1, opts:["Peripheral retina", "Macula", "Lens capsule", "Lacrimal apparatus"], a:1, r:"This affects the **macula**, hence central vision loss. (Sec. VIII)"},
      {q:"Optic neuropathy is also called:", lvl:1, opts:["Optic neuritis", "Papilledema", "Retinitis pigmentosa", "Optic atrophy"], a:3, r:"Optic neuropathy is also called **optic atrophy**. (Sec. VIII)"},
      {q:"Leber hereditary optic neuropathy may also include:", lvl:1, opts:["Cardiac conduction defects and minor neurologic signs", "Renal failure and nephrotic syndrome", "Hepatic cirrhosis and portal hypertension", "Bronchiectasis and chronic sinusitis"], a:0, r:"May include **cardiac conduction defects and minor neurologic signs**. (Sec. VIII)"},
      {q:"On the Leber pedigree, the progeny of an affected male are:", lvl:1, opts:["All affected", "All normal", "Only the daughters affected", "Only the sons affected"], a:1, r:"All progeny of an affected male are normal. (Sec. VIII)"},
      {q:"On the Leber pedigree, the children of an affected female are:", lvl:1, opts:["All normal, since mtDNA is paternal", "All affected, male and female, to a variable degree", "Only daughters affected, sons spared", "Affected only if the father also carries the mutation"], a:1, r:"All children, male and female, of an affected female manifest the disease, to a variable degree. (Sec. VIII)"},
      {q:"How many copies of each autosomal gene are inherited?", lvl:1, opts:["One, from the mother only", "Two, one maternal and one paternal", "Three, with one spare copy", "It varies between individuals"], a:1, r:"Two copies of each autosomal gene are inherited, maternal and paternal. (Sec. IX)"},
      {q:"Genomic imprinting is best described as:", lvl:1, opts:["An epigenetic process creating functional differences", "A mutation that deletes one parental chromosome entirely", "A failure of chromosomes to separate at meiosis I or II", "A change in the DNA base sequence of one parental allele"], a:0, r:"It is an **epigenetic process creating functional differences** between the maternal and paternal copy. (Sec. IX)"},
      {q:"Imprinting is associated with which molecular marks?", lvl:1, opts:["Point mutations and frameshifts", "Chromosomal translocations and inversions", "Telomere shortening and centromere duplication", "DNA methylation and histone modifications"], a:3, r:"Associated with **DNA methylation and histone modifications**. (Sec. IX)"},
      {q:"Maternal imprinting silences which allele?", lvl:1, opts:["The paternal allele", "Both alleles equally", "The maternal allele", "Whichever allele carries a mutation"], a:2, r:"**Maternal imprinting silences the maternal allele**; paternal imprinting silences the paternal allele. (Sec. IX)"},
      {q:"When does imprinting occur?", lvl:1, opts:["After birth, in response to the postnatal environment and diet", "Only during puberty, under the control of the sex hormones", "At each cell division, randomly and reversibly in every tissue", "Before fertilization, and it is stably inherited"], a:3, r:"It occurs before fertilization and is stably inherited in somatic cells. (Sec. IX)"},
      {q:"Prader-Willi syndrome is caused in 65 to 70% of cases by:", lvl:1, opts:["A paternal deletion in 15q11.2-q13", "A maternal deletion in 15q11.2-q13", "Trisomy of chromosome 15", "A point mutation in UBE3A"], a:0, r:"Paternal deletion in 15q11.2-q13 in `65` to `70%` of cases. (Sec. IX)"},
      {q:"Which clinical feature belongs to Prader-Willi syndrome?", lvl:1, opts:["Seizures with inappropriate laughter", "Microcephaly with ataxia and a wide mouth", "Progressive central visual loss", "Hyperphagia with obesity and small hands and feet"], a:3, r:"Intellectual disability, short stature, hypotonia, hyperphagia, obesity, small hands and feet, hypogonadism. (Sec. IX)"},
      {q:"Which clinical feature belongs to Angelman syndrome?", lvl:1, opts:["Inappropriate laughter, the happy puppet description", "Hyperphagia with marked obesity", "Macroorchidism with large everted ears", "Blue sclerae with recurrent fractures"], a:0, r:"Intellectual disability, microcephaly, ataxia, seizure, inappropriate laughter (happy puppet). (Sec. IX)"},
      {q:"Angelman syndrome arises from which imprinting pattern?", lvl:1, opts:["Maternal imprinting with loss of the maternal contribution", "Paternal imprinting with loss of the paternal copy", "Biallelic expression of both parental copies", "Random X inactivation of the maternal X"], a:0, r:"The trans lists Angelman under **maternal imprinting**. (Sec. IX)"},
      {q:"In autosomal dominant disorders, a patient with no affected parents usually has:", lvl:1, opts:["Two silent carrier parents", "A mitochondrial mutation instead", "An imprinting defect at 15q11.2", "A new mutation in the egg or sperm"], a:3, r:"Some patients lack affected parents due to new mutations in egg or sperm. (Sec. X)"},
      {q:"Which condition does the trans name as the exception where unaffected parents have more than one affected child?", lvl:1, opts:["Marfan syndrome", "Huntington disease", "Neurofibromatosis type 2", "Osteogenesis imperfecta"], a:3, r:"**Osteogenesis imperfecta.** (Sec. X)"},
      {q:"In gonadal mosaicism, the mutation occurs:", lvl:1, opts:["In the grandparental generation only", "At the moment of fertilization in every cell", "After puberty in mature gametes alone", "Postzygotically during embryonic development"], a:3, r:"The mutation occurs **postzygotically during embryonic development**. (Sec. X)"},
      {q:"In gonadal mosaicism, which cells carry the mutation?", lvl:1, opts:["All somatic cells but none of the mature gametes", "Only the cells of the affected child, not the parent", "Only the mitochondria contributed by the ovum", "Gonadal cells only, so the gametes carry it"], a:3, r:"It **affects gonadal cells only**: gametes carry mutations, somatic cells are normal. (Sec. X)"},
      {q:"The risk of multiple affected children in gonadal mosaicism depends on:", lvl:1, opts:["The proportion of mutant germ cells", "The age of the mother at conception", "The sex of the first affected child", "The number of previous pregnancies"], a:0, r:"Risk depends on the proportion of mutant germ cells. (Sec. X)"},
      {q:"Which parameter describes the proportion of truly affected people a test calls positive?", lvl:1, opts:["Specificity", "Sensitivity", "Reliability", "Turnaround"], a:1, r:"**Sensitivity.** The trans lists sensitivity, specificity, accuracy, reliability and turnaround. (Sec. XI)"},
      {q:"Doc's example that testing must be based on population genetics is:", lvl:1, opts:["CFTR sensitivity varies by ethnicity", "FMR1 repeat size varies by ethnicity", "Karyotype resolution varies by laboratory", "Viral load varies with the time of day"], a:0, r:"**CFTR sensitivity varies by ethnicity.** (Sec. XI)"},
      {q:"Which indication for genetic testing in older patients does the trans list?", lvl:1, opts:["Routine antenatal screening in the first trimester", "Newborn hearing screening before hospital discharge", "Pre-sports participation cardiovascular testing", "Cancer syndromes and neurodegenerative disorders"], a:3, r:"**Cancer syndromes, mild monogenic diseases, neurodegenerative disorders.** (Sec. XI)"},
      {q:"BCR-ABL is a tumour-specific mutation seen in:", lvl:1, opts:["Acute lymphoblastic lymphoma of childhood only", "Multiple myeloma", "Chronic myelogenous leukemia", "Hepatocellular carcinoma"], a:2, r:"**BCR-ABL** is seen in **chronic myelogenous leukemia**. (Sec. XI)"},
      {q:"HER2 testing is used in which malignancy?", lvl:1, opts:["Prostate cancer", "Breast cancer", "Thyroid carcinoma", "Osteosarcoma"], a:1, r:"**HER2 in breast cancer**, as a molecular test to determine whether a patient will respond. (Sec. XI)"},
      {q:"PCR is best described as:", lvl:1, opts:["Short fragment amplification", "Whole chromosome visualization", "Protein separation by charge", "Antibody-based antigen detection"], a:0, r:"PCR is **short fragment amplification**, useful for DNA analysis. (Sec. XII)"},
      {q:"Doc's clinical example of PCR-based diagnosis is:", lvl:1, opts:["Tuberculosis by sputum smear", "Malaria by thick film", "Syphilis by dark-field microscopy", "COVID-19"], a:3, r:"**COVID-19**: a template is followed using a fragment duplicated by a machine. (Sec. XII)"},
      {q:"Which PCR-based analysis does the trans name specifically for fragile X?", lvl:1, opts:["Amplicon length analysis", "Restriction fragment length analysis", "Single-base extension", "Real-time PCR"], a:0, r:"Amplicon length analysis (e.g. FXS). (Sec. XII)"},
      {q:"Which PCR variant is quantitative, measuring product as it accumulates?", lvl:1, opts:["Sanger sequencing", "Real-time PCR", "Restriction fragment length analysis", "Single-base extension"], a:1, r:"**Real-time PCR.** (Sec. XII)"},
      {q:"FISH uses:", lvl:1, opts:["Probes specific to chromosome regions", "Antibodies specific to cell surface antigens", "Enzymes that cut DNA at palindromic sites", "Mass spectrometry of digested peptides"], a:0, r:"FISH: probes specific to chromosome regions. (Sec. XIII)"},
      {q:"FISH detects which abnormalities?", lvl:1, opts:["Only single base substitutions", "Only methylation changes", "Only RNA splicing defects", "Aneuploidy, translocations and amplifications"], a:3, r:"It detects aneuploidy, translocations, amplifications and is used for rapid diagnosis. (Sec. XIII)"},
      {q:"The microdeletion of chromosome band 17p11.2 causes:", lvl:1, opts:["Prader-Willi syndrome", "Smith-Magenis syndrome", "Cri-du-chat syndrome", "DiGeorge syndrome"], a:1, r:"Microdeletion of **17p11.2** in **Smith-Magenis syndrome**, detected by FISH. (Sec. XIII)"},
      {q:"Array CGH works by:", lvl:1, opts:["Sequencing every base of the whole genome in a single parallel run", "Counting the chromosomes seen in a stained metaphase spread", "Measuring the length of a product amplified by the polymerase", "Comparing test DNA against reference DNA"], a:3, r:"Array CGH compares test versus reference DNA via fluorescent hybridization. (Sec. XIII)"},
      {q:"SNP arrays detect:", lvl:1, opts:["Only balanced translocations", "Copy number, zygosity and mosaicism", "Only mitochondrial mutations", "Only methylation marks"], a:1, r:"SNP arrays detect copy number, zygosity and mosaicism. (Sec. XIII)"},
      {q:"Cytogenetic arrays are used clinically in:", lvl:1, opts:["Acute appendicitis with localised peritonitis", "Congenital anomalies and developmental delay", "Community-acquired pneumonia in young adults", "Iron deficiency anemia from chronic blood loss"], a:1, r:"Used in congenital anomalies, developmental delay, autism, and for uniparental disomy detection. (Sec. XIII)"},
      {q:"Karyotyping examines which features of chromosomes?", lvl:1, opts:["Methylation and acetylation status", "Base sequence of every exon", "Protein products of each gene", "Size, structure or number"], a:3, r:"It examines the **size, structure or number** of the human chromosomes. (Sec. XIV)"},
      {q:"For how long are blood cells cultured in the karyotyping protocol?", lvl:1, opts:["2 to 3 hours", "2 to 3 weeks", "2 to 3 months", "2 to 3 days"], a:3, r:"Cells are cultured for **`2` to `3` days**. (Sec. XIV)"},
      {q:"At which stage of the cell cycle are cells arrested for karyotyping?", lvl:1, opts:["Interphase", "Prophase", "Telophase", "Metaphase"], a:3, r:"Cells are arrested at metaphase and the chromosomes are stained. (Sec. XIV)"},
      {q:"Klinefelter syndrome is detected on karyotype as:", lvl:1, opts:["Monosomy of chromosome X in a phenotypic female", "One extra copy of the X chromosome in males", "Trisomy of chromosome 18, also called Edward syndrome", "Trisomy of chromosome 13, also called Patau syndrome"], a:1, r:"One extra copy of the X chromosome in males. (Sec. XIV)"},
      {q:"Edward syndrome is:", lvl:1, opts:["Trisomy of chromosome 13", "Trisomy of chromosome 21", "Monosomy of chromosome X", "Trisomy of chromosome 18"], a:3, r:"**Trisomy of chromosome `18`.** (Sec. XIV)"},
      {q:"Patau syndrome is:", lvl:1, opts:["Trisomy of chromosome 18", "Trisomy of chromosome 13", "Trisomy of chromosome 21", "One extra X chromosome in males"], a:1, r:"**Trisomy of chromosome `13`.** (Sec. XIV)"},
      {q:"Turner syndrome is detected on karyotype as:", lvl:1, opts:["Trisomy of chromosome X", "Trisomy of chromosome 21", "Monosomy of chromosome X", "Deletion of the Y chromosome long arm"], a:2, r:"**Monosomy of chromosome X.** (Sec. XIV)"},
      {q:"Which is listed as an advantage of karyotyping?", lvl:1, opts:["It is easily accessible and affordable", "It detects microdeletions reliably", "It is high-throughput and rapid", "It needs no cell culture at all"], a:0, r:"Advantages: detects large numerical and structural anomalies, and is **easily accessible and affordable**. (Sec. XIV)"},
      {q:"Which is listed as a limitation of karyotyping?", lvl:1, opts:["It cannot detect trisomies", "Microdeletions cannot be detected", "It requires next-generation sequencers", "It cannot be performed on blood"], a:1, r:"Microdeletions can't be detected, and the limit of detection is low. (Sec. XIV)"},
      {q:"Epigenetic alterations are defined as:", lvl:1, opts:["Any change in the DNA base sequence", "Changes confined to mitochondrial DNA", "Changes that cannot be passed to daughter cells", "Heritable changes without DNA sequence alteration"], a:3, r:"**Heritable changes without DNA sequence alteration.** (Sec. XV)"},
      {q:"Sodium bisulfite converts:", lvl:1, opts:["Methylated cytosine to guanine in both strands", "Thymine to uracil in every sequence context", "Unmethylated cytosine to uracil", "Adenine to inosine in messenger RNA transcripts"], a:2, r:"Sodium bisulfite converts unmethylated cytosine (C) to uracil (U), which acts like thymine. (Sec. XV)"},
      {q:"Which conditions are diagnosed using methylation testing?", lvl:1, opts:["Prader-Willi and Angelman syndromes", "Turner and Klinefelter syndromes", "Marfan and Ehlers-Danlos syndromes", "Huntington and Friedreich ataxia"], a:0, r:"Prader-Willi, Angelman. (Sec. XV)"},
      {q:"RNA analysis is used when:", lvl:1, opts:["The patient has no detectable protein", "DNA is unstable or inaccessible", "The karyotype is normal", "Only formalin-fixed tissue is available"], a:1, r:"**Used when DNA is unstable or inaccessible.** (Sec. XV)"},
      {q:"RNA analysis is key in which viruses?", lvl:1, opts:["HIV and HCV", "HPV and HBV", "EBV and CMV", "HSV and VZV"], a:0, r:"Key in RNA viruses: HIV, HCV. (Sec. XV)"},
      {q:"The BCR-ABL fusion transcript is detected via:", lvl:1, opts:["cDNA and PCR", "Direct karyotype banding alone", "Serum protein electrophoresis", "Flow cytometry of surface markers"], a:0, r:"Example: BCR-ABL fusion transcript via cDNA and PCR. (Sec. XV)"},
      {q:"Sanger sequencing is described as a technique to:", lvl:1, opts:["Sequence the region of interest from the whole genome", "Sequence the entire genome in one massively parallel run", "Count chromosomes in a metaphase spread", "Measure methylation across a promoter"], a:0, r:"Sanger sequencing: sequence the region of interest from the whole genome. (Sec. XVI)"},
      {q:"Next-generation sequencing is characterized as:", lvl:1, opts:["A single-reaction, single-region technique", "A protein-based detection method", "A high-throughput, massively parallel technique", "A cytogenetic staining method"], a:2, r:"**A high-throughput, massively parallel technique** to sequence the entire or desired genetic material. (Sec. XVI)"},
      {q:"NGS reads are characteristically:", lvl:1, opts:["Long, over 10,000 base pairs", "Variable, always exceeding one gene", "Short, under 500 base pairs", "Equal to the length of a whole chromosome"], a:2, r:"Short reads, under `500` bp. (Sec. XVI)"},
      {q:"The three steps of NGS are:", lvl:1, opts:["Denaturation, annealing and extension, as in any PCR", "Separation, local amplification, parallel sequencing", "Culture, metaphase arrest and spreading on a slide", "Alignment, variant calling and clinical annotation"], a:1, r:"**Spatial separation, local amplification, parallel sequencing.** (Sec. XVI)"},
      {q:"Targeted sequencing uses a selected gene panel in order to:", lvl:1, opts:["Maximize sequencing depth and minimize costs", "Avoid the need for any bioinformatics", "Replace karyotyping entirely", "Detect imprinting defects directly"], a:0, r:"A selected panel of genes to maximize sequencing depth and minimize costs. (Sec. XVI)"},
      {q:"Enrichment for targeted sequencing is achieved by:", lvl:1, opts:["Sodium bisulfite treatment", "Metaphase arrest and staining", "Fluorescent in situ hybridization", "Hybrid capture or multiplex PCR"], a:3, r:"**Hybrid capture or multiplex PCR.** (Sec. XVI)"},
      {q:"Which diseases does the trans name as targets for single-gene NGS assays?", lvl:1, opts:["Cardiomyopathy and congenital diseases", "Appendicitis and cholecystitis", "Asthma and allergic rhinitis", "Gout and pseudogout"], a:0, r:"Genetic diseases like **cardiomyopathy and congenital diseases**. (Sec. XVI)"},
      {q:"Alignment in the bioinformatics pipeline means:", lvl:1, opts:["Mapping sequencing reads to a reference genome", "Comparing a sample against a healthy sibling", "Sorting variants by clinical significance", "Removing duplicate PCR products"], a:0, r:"Reads from a sample are mapped to a reference genome, so they can be interpreted in context. (Sec. XVI)"},
      {q:"Variant calling involves:", lvl:1, opts:["Assigning a final clinical diagnosis to the patient", "Measuring the total amount of RNA in the specimen", "Selecting which genes will be sequenced in the panel", "Comparing sample sequence with the reference"], a:3, r:"A systematic comparison of the sequence data from a sample with the reference sequence. (Sec. XVI)"},
      {q:"Mutational signature analysis can point to:", lvl:1, opts:["The patient's blood group and rhesus status", "The age of the tumour in years since it began", "The exact size in millimetres of the primary lesion", "Exposures or defects in DNA repair"], a:3, r:"Algorithms detect patterns that point to environmental exposures or underlying defects in DNA repair. (Sec. XVI)"},
      {q:"MSI is used in the clinic to determine:", lvl:1, opts:["Immune therapy eligibility", "Blood transfusion compatibility", "Antibiotic resistance", "Renal clearance of a drug"], a:0, r:"**MSI for immune therapy eligibility.** (Sec. XVI)"},
      {q:"Most applications of NGS are for:", lvl:1, opts:["Routine bacterial culture and sensitivity testing", "Imaging of soft tissue tumours before resection", "Constitutional disease and cancer diagnostics", "Measuring serum electrolytes in acute illness"], a:2, r:"Constitutional genetic disease and cancer diagnostics. (Sec. XVI)"},
      {q:"In the Question 1 pedigree, which finding supports autosomal dominant inheritance?", lvl:2, opts:["Affected children born only to two unaffected parents", "Transmission exclusively from the mother to all children", "Affected males only, with unaffected carrier females", "A changed gene appearing in every generation"], a:3, r:"The trans's rationale: for every generation there is a changed gene, with a `50%` chance of inheriting the trait. (Sec. XVII)"},
      {q:"In the Question 4 pedigree, which finding supports autosomal recessive inheritance?", lvl:2, opts:["An affected individual in every single generation", "Only the sons of affected mothers being affected", "Affected fathers transmitting to all of their daughters", "A carrier in every generation of the pedigree"], a:3, r:"The trans's rationale: there is a carrier in every generation. (Sec. XVII)"},
      {q:"The pigmented iris nodules seen on slit-lamp examination in neurofibromatosis type 1 are called:", lvl:2, opts:["Brushfield spots", "Kayser-Fleischer rings", "Roth spots", "Lisch nodules"], a:3, r:"They are **Lisch nodules**, one of the diagnostic criteria for NF-1. (Sec. XVII)"},
      {q:"According to the answer slide, NF-1 is best classified as:", lvl:2, opts:["An oncogene with autosomal recessive inheritance", "A mitochondrial gene with maternal inheritance", "An imprinted gene on chromosome 15", "A tumour suppressor gene with autosomal dominant inheritance"], a:3, r:"*NF-1* is a **tumour suppressor** with an **autosomal dominant** pattern. (Sec. XVII)"},
      {q:"The sarcomatous neoplasm that may develop in NF-1 is:", lvl:2, opts:["Osteosarcoma arising in the metaphysis of the distal femur", "Malignant peripheral nerve sheath tumour", "Ewing sarcoma arising in the pelvis or the diaphysis of a long bone", "Kaposi sarcoma of the skin in an immunosuppressed patient"], a:1, r:"A **malignant peripheral nerve sheath tumour (MPNST)**. (Sec. XVII)"},
      {q:"NF-1 shows variable expressivity because:", lvl:2, opts:["Neoplasm location and type differ between patients", "Some carriers of the mutation show no clinical features whatsoever", "The gene is silenced on the maternal chromosome in every neuron", "The mutation is present only in the gonadal cells of the parent"], a:0, r:"**Variable expressivity**: location and types of neoplasms differ between patients. (Sec. XVII)"},
      {q:"In the Question 3 vignette, the girl with hemophilia A is best explained by:", lvl:2, opts:["Genomic imprinting", "Random X inactivation", "Germline mosaicism", "An autosomal dominant mutation"], a:1, r:"**Random X inactivation**, explained by the Lyon hypothesis. (Sec. XVII)"},
      {q:"The inactivated X chromosome in a female somatic cell is known as the:", lvl:2, opts:["Nissl body", "Lewy body", "Barr body", "Heinz body"], a:2, r:"The turned-off X chromosome is the **Barr body**. (Sec. XVII)"},
      {q:"In the Question 3 answer, the clotting factor that is markedly diminished is:", lvl:2, opts:["Factor IX", "Factor VIII", "Factor XI", "Von Willebrand factor"], a:1, r:"Markedly diminished **factor VIII** activity, which is hemophilia A. (Sec. XVII)"},
      {q:"In the HEAVY DOMINANT mnemonic, which disease stands for the letter O?", lvl:2, opts:["Osteogenesis imperfecta", "Osteopetrosis, or marble bone disease", "Ochronosis, the pigment deposit of alkaptonuria", "Osteomalacia from vitamin D deficiency"], a:0, r:"O: Osteogenesis imperfecta, which is also the gonadal mosaicism example. (Sec. XVIII)"},
      {q:"In the HEAVY DOMINANT mnemonic, Ehlers-Danlos syndrome is listed with which exception?", lvl:2, opts:["Except type IV", "Except type I", "No exception is listed", "Except type VI"], a:3, r:"E: Ehler Danlos syndrome (except type VI), which is recessive. (Sec. XVIII)"},
      {q:"In the ABCDEFGHI mnemonic, emphysema is listed because of which deficiency?", lvl:2, opts:["Alpha-1 antitrypsin deficiency", "Alpha-L-iduronidase deficiency", "Hexosaminidase A deficiency", "Glucocerebrosidase deficiency"], a:0, r:"E: Emphysema (alpha-1 antitrypsin deficiency). (Sec. XVIII)"},
      {q:"Which disease appears on the autosomal recessive mnemonic under the letter F?", lvl:2, opts:["Familial hypercholesterolemia", "Friedreich ataxia", "Fabry disease", "Familial adenomatous polyposis"], a:1, r:"F: Friedreich's Ataxia, which is also the GAA intronic repeat disorder. (Sec. XVIII)"},
      {q:"Which pair of diseases appears under the letter H on the autosomal recessive mnemonic?", lvl:2, opts:["Homocystinuria and hemochromatosis", "Hypercholesterolemia and hereditary spherocytosis", "Huntington disease and HNPCC", "Hemophilia A and hemophilia B"], a:0, r:"H: Homocystinuria, Hemochromatosis. Hypercholesterolemia and spherocytosis sit on the *dominant* list. (Sec. XVIII)"},
      {q:"Why does a premutation carrier develop FXTAS while a full mutation carrier does not?", lvl:2, opts:["The premutation is longer and therefore much more toxic", "FXTAS requires a second independent mutation on the other X", "The premutation is transcribed, the full mutation is silenced", "The full mutation is spontaneously repaired within neurons"], a:2, r:"Premutation gives **toxic RNA-mediated gain of function**; full mutation gives **transcriptional silencing**, so there is no mRNA to aggregate. (Sec. IV and VII)"},
      {q:"Why is a karyotype normal in Prader-Willi syndrome caused by uniparental disomy?", lvl:2, opts:["The deletion is far too large to see under the microscope", "The patient's cells cannot be cultured through to metaphase", "Chromosome 15 is not visible on standard Giemsa staining", "Only the parental origin is wrong"], a:3, r:"Uniparental disomy gives two structurally normal chromosome 15s, so only a SNP array or methylation test detects it. (Sec. XIII and XV)"},
      {q:"Why does an affected father never transmit Leber hereditary optic neuropathy?", lvl:2, opts:["The mutation is repaired during spermatogenesis", "His sperm does not contribute mitochondria to the embryo", "The mutation is lethal in his sperm", "His sons inactivate the mutant gene"], a:1, r:"The sperm head enters but the tail, carrying the mitochondria, does not become part of the developing embryo. (Sec. I and VIII)"},
      {q:"Why can two clinically normal parents have two children with osteogenesis imperfecta?", lvl:2, opts:["Both parents are silent carriers of a dominant allele", "One parent has gonadal mosaicism", "The disease is mitochondrial and both parents inherited it", "The same mutation arose independently twice by coincidence"], a:1, r:"**Gonadal mosaicism**: the mutation arose postzygotically and colonised part of one parent's germ line. (Sec. X)"},
      {q:"Why is amplicon length analysis, rather than sequencing, used for fragile X?", lvl:2, opts:["Sequencing cannot read the X chromosome in a female patient reliably", "The lesion is a change in repeat number, not sequence", "The CGG repeat is simply not present in the genome of normal people", "Sequencing is not available anywhere in the Philippines at present"], a:1, r:"Every allele has the identical CGG sequence; what differs is how many copies, which is a size measurement. (Sec. XII)"},
      {q:"Why is FISH preferred over a full karyotype when a rapid answer is needed?", lvl:2, opts:["It reads every single base along the length of the whole chromosome", "It is cheaper than every other genetic test available in the laboratory", "It detects point mutations just as well as it detects large deletions", "It does not require culture and metaphase arrest"], a:3, r:"FISH is **used for rapid diagnosis**, while karyotyping requires 2 to 3 days of culture. (Sec. XIII and XIV)"},
      {q:"Why does an exon mutation in a CAG repeat disorder cause a gain of function rather than a loss?", lvl:2, opts:["The repeat silences the promoter of the gene completely", "The polyglutamine tract is translated and misfolds", "The repeat prevents transcription from ever beginning", "The repeat deletes the entire downstream coding sequence"], a:1, r:"Coding region CAG repeats form **polyglutamine tracts**, causing protein misfolding and aggregation: a toxic gain of function. (Sec. IV)"},
      {q:"Why does a third-base substitution in a codon often produce no disease?", lvl:2, opts:["The third base of a codon is never transcribed into the mRNA at all", "Third-base changes are always repaired before translation can begin", "The genetic code is degenerate", "The ribosome reads only the first two bases of every codon it meets"], a:2, r:"This is the basis of the silent mutation: CTA to CTG still produces leucine. (Sec. V)"},
      {q:"Why do siblings with the same mitochondrial mutation differ in severity?", lvl:2, opts:["Each child inherits a different nuclear modifier allele", "Heteroplasmy: each oocyte receives a different proportion", "The mutation expands further with each new generation", "Only the firstborn child receives the full mutant load"], a:1, r:"The trans says children of an affected female manifest **to a variable degree**; heteroplasmy and the mitochondrial bottleneck explain it. (Sec. VIII)"},
      {q:"Why does a deletion at 15q11.2-q13 cause disease despite the other chromosome being intact?", lvl:2, opts:["The deletion always occurs on both parental chromosomes together", "The intact chromosome is destroyed shortly after fertilization occurs", "The region is present in only a single copy in every normal person", "The remaining copy is imprinted and silenced"], a:3, r:"For an imprinted locus the effective dosage is **one, not two**, so any lesion on the active copy is complete loss of function. (Sec. IX)"},
      {q:"Why is methylation testing the single best first test for both Prader-Willi and Angelman syndromes?", lvl:2, opts:["It sequences the UBE3A gene directly in both parents", "It reports which parental allele is active", "It counts the number of chromosome 15 copies present", "It measures the exact size of the deleted chromosome segment"], a:1, r:"A bisulfite methylation test distinguishes the maternal from the paternal pattern, so it detects deletion, uniparental disomy and imprinting defects alike. (Sec. XV)"}
    ]},
/* M5.2 part k: cases, prof, matching, closing and summary tables */
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 7-year-old boy has intellectual disability, a long face with a large mandible, large everted ears and hyperextensible joints. His testes are large for his age. His mother's father had a late-onset intention tremor. Which gene and locus are involved?", lvl:3, opts:["FMR1 at Xq27.3", "HTT at 4p16.3", "DMPK at 19q13.3", "FXN at 9q21.1"], a:0, r:"The phenotype is **fragile X syndrome**, from CGG expansion in ***FMR1* at Xq27.3. The grandfather's tremor is FXTAS** from his premutation, which expanded in the mother's oogenesis. (Sec. II, VI, VII)"},
      {q:"A 62-year-old man has a progressive intention tremor and cerebellar ataxia. His daughter's son has intellectual disability and macroorchidism. What is the man's most likely FMR1 repeat number?", lvl:3, opts:["6 to 55 repeats", "200 to 4000 repeats", "55 to 200 repeats", "More than 4000 repeats"], a:2, r:"He has **FXTAS**, a premutation disorder, so **`55` to `200`** repeats. His grandson's full mutation arose by expansion in the daughter's oogenesis. (Sec. II, VII)"},
      {q:"A 34-year-old woman has menstrual irregularity and infertility. FSH is elevated and AMH is low. Her brother has a late-onset tremor and her nephew has intellectual disability. What is her diagnosis?", lvl:3, opts:["Polycystic ovary syndrome", "Premature ovarian failure from autoimmune oophoritis", "Fragile X-associated primary ovarian insufficiency", "Turner syndrome mosaicism"], a:2, r:"**FXPOI**, affecting about `20%` of female premutation carriers: elevated FSH, low AMH, menopause about `5` years earlier. (Sec. VII)"},
      {q:"A 19-year-old man has progressive painless bilateral loss of central vision. His mother and his maternal uncle have the same problem; his father's family is unaffected and his own future children would not be at risk from him. What is the diagnosis?", lvl:3, opts:["Retinitis pigmentosa", "Leber hereditary optic neuropathy", "Optic neuritis from multiple sclerosis", "Open-angle glaucoma"], a:1, r:"**Leber hereditary optic neuropathy**: mitochondrial, maternally inherited, ages `13` to `35`, affecting the macula. Affected males do not transmit. (Sec. VIII)"},
      {q:"A newborn has marked hypotonia and poor feeding. By age 4 he is obese with relentless food-seeking, short stature, small hands and feet, and hypogonadism. Which defect is most likely?", lvl:3, opts:["Maternal deletion in 15q11.2-q13", "Trisomy 21", "Paternal deletion in 15q11.2-q13", "A CGG expansion in FMR1"], a:2, r:"**Prader-Willi syndrome**, from a **paternal deletion** in 15q11.2-q13 in `65` to `70%` of cases. (Sec. IX)"},
      {q:"A 3-year-old girl has severe intellectual disability, microcephaly, ataxia, seizures and frequent inappropriate laughter. Which defect is most likely?", lvl:3, opts:["Loss of the paternal contribution at 15q11.2-q13", "A CAG expansion in HTT", "Loss of the maternal contribution at 15q11.2-q13", "Monosomy of the X chromosome"], a:2, r:"**Angelman syndrome**, the *happy puppet*, from **maternal imprinting** at the same locus. (Sec. IX)"},
      {q:"Two clinically normal parents have two sons with blue sclerae and recurrent fractures. Parental DNA from blood is normal. What is the best explanation?", lvl:3, opts:["Autosomal recessive inheritance of a collagen gene", "Two independent new mutations by coincidence", "Gonadal mosaicism in one parent", "Mitochondrial inheritance from the mother"], a:2, r:"**Gonadal mosaicism** in **osteogenesis imperfecta**: the mutation sits in the germ line but not the somatic cells, which is why parental blood DNA is normal. (Sec. X)"},
      {q:"A 9-year-old girl presents with a neck hematoma compressing the trachea and is found to have hemophilia A. Her parents and two sisters are unaffected; one brother had a similar episode. What explains her disease?", lvl:3, opts:["A new autosomal dominant mutation", "Genomic imprinting of the factor VIII gene", "Skewed random X inactivation", "Gonadal mosaicism in her father"], a:2, r:"**Random X inactivation** (the Lyon hypothesis): by chance most of her cells inactivated the X carrying the normal allele, leaving markedly diminished **factor VIII**. (Sec. XVII)"},
      {q:"A 15-year-old girl has multiple firm dermal nodules, 12 café-au-lait macules and pigmented iris nodules. A parent and a sibling are similarly affected. Which inheritance pattern applies?", lvl:3, opts:["Autosomal recessive", "Mitochondrial", "X-linked recessive", "Autosomal dominant"], a:3, r:"**Neurofibromatosis type 1**, a tumour suppressor disorder with **autosomal dominant** inheritance and variable expressivity. (Sec. XVII)"},
      {q:"A child has developmental delay and dysmorphic features. The karyotype is reported as normal. Which test is most likely to find the lesion?", lvl:3, opts:["Repeat karyotype on a second specimen", "Serum amino acid profile", "Mitochondrial DNA sequencing", "Chromosomal microarray"], a:3, r:"Karyotyping cannot detect microdeletions, so an **array** is the next step; arrays are used in congenital anomalies, developmental delay and autism. (Sec. XIII, XIV)"},
      {q:"A 4-year-old boy with hypotonia and hyperphagia has a normal chromosomal microarray. Which test will still establish the diagnosis?", lvl:3, opts:["Whole-exome sequencing of the father", "Methylation testing after bisulfite conversion", "Amplicon length analysis of FMR1", "A repeat karyotype"], a:1, r:"He likely has **uniparental disomy** causing Prader-Willi syndrome, which an array may miss for copy number but methylation testing detects, because it reports which parental allele is active. (Sec. XV)"},
      {q:"A hematologist needs to confirm chronic myelogenous leukemia and monitor the response to therapy. Which approach fits both needs?", lvl:3, opts:["A single karyotype performed once at diagnosis", "Serum protein electrophoresis repeated every month", "Quantification of the BCR-ABL fusion transcript", "Methylation testing of the promoter region of ABL"], a:2, r:"**BCR-ABL** is both the diagnostic marker and the drug target; the fusion transcript is detected via **cDNA and PCR** and quantified for monitoring. (Sec. XI, XV)"},
      {q:"A 40-year-old woman with newly diagnosed breast cancer is being considered for targeted therapy. Which molecular test determines whether she will respond?", lvl:3, opts:["FMR1 repeat sizing", "HER2 testing", "Methylation testing of 15q11.2", "Mitochondrial DNA sequencing"], a:1, r:"**HER2** in breast cancer is listed as a molecular test used to determine whether a patient will respond. (Sec. XI)"},
      {q:"A patient on antiretroviral therapy needs monitoring of treatment response. Which molecular application applies?", lvl:3, opts:["Karyotyping of lymphocytes", "Viral load monitoring", "Methylation analysis of the CD4 promoter", "Array CGH of peripheral blood"], a:1, r:"**Viral load monitoring**, listed under acquired genetic alterations, tracks the response of an HIV patient to treatment. (Sec. XI)"},
      {q:"A child has intellectual disability and a distinctive behavioural phenotype. FISH shows a microdeletion at 17p11.2. What is the diagnosis?", lvl:3, opts:["Prader-Willi syndrome", "Cri-du-chat syndrome", "Angelman syndrome", "Smith-Magenis syndrome"], a:3, r:"**Smith-Magenis syndrome**, the trans's named example of a FISH-detected microdeletion. (Sec. XIII)"},
      {q:"A newborn has hypotonia, a flat facial profile and a single palmar crease. A rapid confirmation is needed before the karyotype returns. Which test fits?", lvl:3, opts:["Interphase FISH for chromosome 21", "Methylation testing", "Amplicon length analysis", "Sanger sequencing of chromosome 21"], a:0, r:"FISH is used for **rapid diagnosis** and the trans names **trisomy 21** among its uses. (Sec. XIII)"},
      {q:"A 20-year-old man with primary infertility and tall stature has a karyotype showing an extra X chromosome. What is the diagnosis?", lvl:3, opts:["Turner syndrome", "Klinefelter syndrome", "Patau syndrome", "Edward syndrome"], a:1, r:"**Klinefelter syndrome**: one extra copy of the X chromosome in males, detectable by karyotype. (Sec. XIV)"},
      {q:"A 16-year-old girl has short stature and primary amenorrhea. Her karyotype shows monosomy of the X chromosome. What is the diagnosis?", lvl:3, opts:["Klinefelter syndrome", "Fragile X syndrome in a female", "Angelman syndrome", "Turner syndrome"], a:3, r:"**Turner syndrome**: monosomy of chromosome X. (Sec. XIV)"},
      {q:"A family requests testing for cystic fibrosis. The panel used was developed in a different population. What is the main limitation?", lvl:3, opts:["Specificity falls to near zero when used in other populations", "Sensitivity varies by ethnicity", "The test cannot be run on a peripheral blood sample from a child", "The result cannot be interpreted without a simultaneous karyotype"], a:1, r:"Testing is based on **population genetics**, and the trans's example is that **CFTR sensitivity varies by ethnicity**. (Sec. XI)"},
      {q:"A tumour sample contains a mixture of malignant and normal cells, and a mutation present in only a minority of cells must be found. Which approach is most suitable?", lvl:3, opts:["A targeted NGS panel with high depth", "A single Sanger read across the region of clinical interest", "A standard metaphase karyotype of the resected tumour tissue", "Serum tumour marker measurement repeated at monthly intervals"], a:0, r:"NGS uses **heterogeneous DNA samples**, and a targeted panel maximises sequencing depth, which is what allows a low-fraction variant to be called. (Sec. XVI)"},
      {q:"An NGS run has produced millions of short reads from a patient. Which step comes first in interpretation?", lvl:3, opts:["Variant calling against the reference", "Alignment of the reads to a reference genome", "Clinical reporting of pathogenic findings", "Mutational signature analysis"], a:1, r:"The pipeline runs alignment, then variant calling, then annotation and interpretation, then clinical reporting. (Sec. XVI)"},
      {q:"A colorectal tumour shows a high level of microsatellite instability. What does this most directly inform?", lvl:3, opts:["The need for a repeat colonoscopy next week", "The patient's blood group", "The stage of the primary tumour", "Eligibility for immune therapy"], a:3, r:"**MSI** is listed under mutational signature analysis as a marker for **immune therapy eligibility**. (Sec. XVI)"},
      {q:"A man with a known familial point mutation wants his single variant confirmed before surgery. Which method is most appropriate?", lvl:3, opts:["Sanger sequencing of the region", "A whole-genome NGS run with deep coverage", "Chromosomal microarray of peripheral blood DNA", "Methylation testing after bisulfite conversion"], a:0, r:"**Sanger sequencing** sequences the **region of interest** from the whole genome, which is exactly what confirming one known mutation requires. (Sec. XVI)"},
      {q:"A patient's specimen contains degraded DNA but intact RNA from a translocation-positive leukemia. Which analysis fits?", lvl:3, opts:["Direct DNA sequencing of the breakpoint", "RNA analysis via cDNA and PCR", "Karyotyping of the specimen", "Bisulfite methylation testing"], a:1, r:"RNA analysis is used when DNA is unstable or inaccessible and is important in **translocation detection**, as with the BCR-ABL fusion transcript. (Sec. XV)"},
      {q:"A 55-year-old woman develops progressive dementia and chorea. Her father died of the same disease at 60 and her own onset is earlier than his. Which mechanism explains the earlier onset?", lvl:3, opts:["Expansion of the CAG repeat in spermatogenesis", "Expansion during her mother's oogenesis instead", "Random X inactivation skewed against the normal allele", "Gonadal mosaicism in her clinically normal mother"], a:0, r:"**Huntington disease** expands in **spermatogenesis**, so paternal transmission lengthens the repeat and brings the onset forward. (Sec. II)"},
      {q:"A young adult has progressive ataxia and cardiomyopathy. Testing shows a GAA expansion in an intron. What is the diagnosis and mechanism?", lvl:3, opts:["Huntington disease, by a toxic gain of function", "Friedreich ataxia, by transcriptional silencing", "Fragile X syndrome, by methylation of the promoter", "Myotonic dystrophy, by a toxic RNA mechanism"], a:1, r:"**Friedreich ataxia**: GAA repeat in ***FXN*** at 9q21.1, intronic, causing **transcriptional silencing** and loss of frataxin. (Table No. 3 and Table No. 5, Sec. II and III)"},
      {q:"A 30-year-old man has myotonia, frontal balding and cataracts. A CTG expansion is found. Which gene is involved?", lvl:3, opts:["FMR1 at Xq27.3", "ATXN1 at 6p23", "AR at Xq12", "DMPK at 19q13.3"], a:3, r:"**Myotonic dystrophy**: CTG repeat in ***DMPK*** at 19q13.3. (Table No. 3, Sec. II)"},
      {q:"A couple's first child has an autosomal dominant skeletal dysplasia and neither parent is affected. They ask about the risk to a second pregnancy. What is the most important consideration?", lvl:3, opts:["Whether the child's mutation can somehow be reversed", "Whether the mother should avoid all medication next time", "Whether the disease is mitochondrial rather than nuclear", "Whether one parent has gonadal mosaicism"], a:3, r:"A single new germline mutation leaves background risk, but **gonadal mosaicism** means a proportion of that parent's gametes carry the mutation and recurrence risk is substantially higher. (Sec. X)"},
      {q:"A pathologist needs to know whether an interphase nucleus carries three copies of chromosome 21 without waiting for cell culture. Which technique applies?", lvl:3, opts:["A standard metaphase karyotype", "FISH with a chromosome 21 probe", "Sanger sequencing of chromosome 21", "Real-time PCR of a housekeeping gene"], a:1, r:"**FISH** uses probes specific to chromosome regions and works on interphase nuclei, which is why it gives a rapid answer. (Sec. XIII)"},
      {q:"A woman carries a premutation and asks why her daughter's children, rather than her own, are the ones at risk of a full mutation.", lvl:3, opts:["Expansion occurs only after birth in somatic tissue", "Expansion occurs in oogenesis", "The premutation is silenced in her own children entirely", "Only male carriers are able to expand the repeat further"], a:1, r:"Oogenesis causes repeat amplification, so risk climbs with each maternal transmission; this is also why grandsons of transmitting males are at risk. (Sec. II)"},
      {q:"A tumour is being profiled for somatic mutations to guide second-line therapy after resistance developed. Which approach does the trans name?", lvl:3, opts:["Routine karyotyping of the tumour", "Targeted NGS of a selected gene panel", "Methylation testing of the whole genome", "Amplicon length analysis"], a:1, r:"Targeted sequencing is used for **tumour profiling to detect somatic mutations** and for drug resistance and guiding second-line therapies. (Sec. XVI)"}
    ]},
    {key:"prof", label:"Pattern Recognition", items:[
      {q:"Pattern: unaffected parents, more than one affected child, an autosomal dominant disease, and normal parental blood DNA.", lvl:4, opts:["Autosomal recessive inheritance", "Genomic imprinting", "Mitochondrial inheritance", "Gonadal mosaicism"], a:3, r:"The combination of a dominant disease with recurrence in a sibship and normal parental somatic DNA is the signature of **gonadal mosaicism**. (Sec. X)"},
      {q:"Pattern: transmission only through women, but both sons and daughters affected, and affected men never transmit.", lvl:4, opts:["X-linked dominant inheritance", "Autosomal dominant inheritance with incomplete penetrance", "Mitochondrial inheritance", "Genomic imprinting"], a:2, r:"Only **mitochondrial inheritance** gives maternal-only transmission with both sexes affected; an affected father in X-linked dominant disease would transmit to every daughter. (Sec. VIII)"},
      {q:"Pattern: the same deleted region on chromosome 15 produces two entirely different syndromes depending on the parent of origin.", lvl:4, opts:["Genomic imprinting", "Gonadal mosaicism", "Trinucleotide repeat expansion", "Random X inactivation"], a:0, r:"**Genomic imprinting**: Prader-Willi follows the paternal deletion, Angelman the maternal loss. (Sec. IX)"},
      {q:"Pattern: each generation is affected earlier and more severely than the last.", lvl:4, opts:["A mitochondrial disorder with heteroplasmy", "An imprinted disorder with a shifting methylation mark", "An autosomal recessive disorder with consanguinity", "A trinucleotide repeat disorder showing anticipation"], a:3, r:"Only repeats **expand** on transmission, so only repeat disorders produce **anticipation**. (Sec. II)"},
      {q:"Pattern: a clinically affected female in a family with an unmistakably X-linked recessive disease, with unaffected parents.", lvl:4, opts:["A new autosomal dominant mutation", "Gonadal mosaicism in the mother", "Uniparental disomy of the X chromosome", "Skewed random X inactivation"], a:3, r:"The **Lyon hypothesis**: by chance most cells inactivate the X carrying the normal allele. (Sec. XVII)"},
      {q:"Pattern: a late-onset neurologic disease in a grandparent and a childhood neurodevelopmental disease in the grandchild, from the same gene.", lvl:4, opts:["A premutation that expanded to a full mutation", "Two completely unrelated mutations arising in the same family", "A mitochondrial mutation with variable heteroplasmy between siblings", "An imprinting defect that reversed itself between the generations"], a:0, r:"The *FMR1* premutation gives **FXTAS** or **FXPOI** late in life; expansion through oogenesis gives the grandchild **fragile X syndrome**. (Sec. VII)"},
      {q:"Pattern: a disease gene whose protein is absent entirely, with a heavily methylated and silenced promoter.", lvl:4, opts:["Toxic gain of function via altered protein structure", "Toxic RNA-mediated gain of function", "Loss of function by transcriptional silencing", "Haploinsufficiency from a single missense change"], a:2, r:"**Transcriptional silencing**, the fragile X syndrome mechanism. (Sec. IV)"},
      {q:"Pattern: a neurodegenerative disease whose hallmark is intracellular inclusions of an aggregated protein with a long glutamine tract.", lvl:4, opts:["A noncoding CGG repeat disorder", "A mitochondrial point mutation", "An imprinting defect", "A coding-region CAG repeat disorder"], a:3, r:"Coding region mutations involve CAG repeats, forming polyglutamine tracts, with **intracellular inclusions** as the morphologic hallmark. (Sec. IV)"},
      {q:"Pattern: a clinical question about which parental allele is active, where the DNA sequence itself is entirely normal.", lvl:4, opts:["Methylation testing after bisulfite", "Sanger sequencing of the locus on both chromosomes", "A standard metaphase karyotype of cultured lymphocytes", "Amplicon length analysis of the repeat region"], a:0, r:"An imprinting question is answered by methylation testing, since the sequence is identical on both chromosomes. (Sec. XV)"},
      {q:"Pattern: a lesion too small for a karyotype but too large for sequencing, with no candidate gene in mind.", lvl:4, opts:["FISH using a single named region-specific probe", "Chromosomal microarray, CGH or SNP", "A targeted NGS gene panel chosen on clinical suspicion", "Real-time PCR of a candidate housekeeping gene"], a:1, r:"Arrays survey the whole genome below karyotype resolution without needing a named target, which is why they are used in developmental delay and autism. (Sec. XIII)"}
    ]}
  ],
  match: [
    {title:"Repeat disorder to repeat sequence", pairs:[
      ["Fragile X syndrome","CGG"],
      ["Friedreich ataxia","GAA"],
      ["Myotonic dystrophy","CTG"],
      ["Huntington disease","CAG"]
    ]},
    {title:"Gene to locus", pairs:[
      ["FMR1","Xq27.3"],
      ["HTT","4p16.3"],
      ["FXN","9q21.1"],
      ["DMPK","19q13.3"],
      ["AR, in Kennedy disease","Xq12"]
    ]},
    {title:"Mechanism to disease", pairs:[
      ["Loss of function by transcriptional silencing","Fragile X syndrome"],
      ["Toxic gain of function via altered protein structure","Huntington disease"],
      ["Toxic RNA-mediated gain of function","Fragile X-associated tremor/ataxia syndrome"]
    ]},
    {title:"FMR1 repeat number to category", pairs:[
      ["6 to 55 repeats","Normal"],
      ["55 to 200 repeats","Premutation"],
      ["200 to 4000 repeats","Full mutation"]
    ]},
    {title:"Syndrome to parental origin of the defect", pairs:[
      ["Prader-Willi syndrome","Paternal deletion at 15q11.2-q13"],
      ["Angelman syndrome","Loss of the maternal contribution at 15q11.2-q13"],
      ["Leber hereditary optic neuropathy","Maternal mitochondrial transmission"],
      ["Osteogenesis imperfecta in two siblings of normal parents","Gonadal mosaicism in one parent"]
    ]},
    {title:"Technique to the lesion it detects", pairs:[
      ["Karyotyping","Whole chromosome gains and losses"],
      ["FISH","A named region such as 17p11.2"],
      ["Array CGH or SNP array","Submicroscopic gains and losses genome-wide"],
      ["Amplicon length analysis","Repeat number at FMR1"],
      ["Bisulfite methylation testing","Which parental allele is silenced"]
    ]},
    {title:"Karyotype finding to syndrome", pairs:[
      ["One extra X chromosome in a male","Klinefelter syndrome"],
      ["Trisomy 18","Edward syndrome"],
      ["Monosomy X","Turner syndrome"],
      ["Trisomy 13","Patau syndrome"],
      ["Trisomy 21","Down syndrome"]
    ]},
    {title:"Point mutation to effect", pairs:[
      ["Missense","One amino acid changes, function may change"],
      ["Nonsense","Premature stop codon, early termination"],
      ["Silent","Same amino acid, no disorder"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m5.2", value: {
  title: "M5.2 · Single Gene Disorders",
  tables: [
  {title: "The four nonclassic mechanisms", head: ["Mechanism", "Hallmark of the pedigree", "Example"], rows: [
    ["Trinucleotide repeats", "Anticipation: earlier and worse each generation", "Fragile X syndrome, Huntington disease"],
    ["Mitochondrial mutations", "Maternal only; affected fathers transmit to nobody", "Leber hereditary optic neuropathy"],
    ["Genomic imprinting", "Disease depends on which parent gave the lesion", "Prader-Willi, Angelman"],
    ["Gonadal mosaicism", "Normal parents with more than one affected child", "Osteogenesis imperfecta"]
  ]},
  {title: "FMR1 repeat ranges", head: ["Category", "Repeats", "Clinical state"], rows: [
    ["Normal", "`6` to `55`", "No disease"],
    ["Premutation", "`55` to `200`", "FXTAS in men, FXPOI in women"],
    ["Full mutation", "`200` to `4000`", "Fragile X syndrome"]
  ]},
  {title: "Three mechanisms of repeat disease", head: ["Mechanism", "Repeat location", "Disease"], rows: [
    ["Transcriptional silencing", "Noncoding 5' UTR", "Fragile X syndrome"],
    ["Toxic protein gain of function", "Coding exon, CAG", "Huntington disease"],
    ["Toxic RNA gain of function", "Noncoding 5' UTR", "Fragile X tremor/ataxia syndrome"]
  ]},
  {title: "Fragile X syndrome at a glance", head: ["Feature", "Detail"], rows: [
    ["Frequency", "`1` in `1550` males, `1` in `8000` females"],
    ["Face and ears", "Long face, large mandible, large everted ears"],
    ["Gonads and joints", "Macroorchidism, hyperextensible joints, high arched palate"],
    ["Behaviour", "Aggression `90%`, autism and anxiety `50` to `75%`, epilepsy `30%`"],
    ["Carriers", "`20%` of carrier males normal; `30` to `50%` of females affected"]
  ]},
  {title: "The two premutation disorders", head: ["Feature", "FXTAS", "FXPOI"], rows: [
    ["Who", "About `50%` of male carriers", "About `20%` of female carriers"],
    ["Picture", "Intention tremor, cerebellar ataxia, parkinsonism", "Menstrual irregularity, decreased fertility"],
    ["Labs", "Clinical diagnosis", "Elevated FSH, low AMH"],
    ["Aggregates", "CNS and PNS nuclei", "Granulosa and stromal cells"]
  ]},
  {title: "Prader-Willi versus Angelman", head: ["Feature", "Prader-Willi", "Angelman"], rows: [
    ["Defect", "Paternal deletion 15q11.2-q13, `65` to `70%`", "Maternal imprinting at the same locus"],
    ["Feeding", "Hyperphagia leading to obesity", "Not a feature"],
    ["Neurologic", "Hypotonia, short stature", "Microcephaly, ataxia, seizures"],
    ["Behaviour", "Food-seeking, temper tantrums", "Inappropriate laughter, happy puppet"]
  ]},
  {title: "Choosing the test", head: ["Lesion", "Test"], rows: [
    ["Whole chromosome", "Karyotype"],
    ["A named region", "FISH"],
    ["Submicroscopic, genome-wide", "Array CGH or SNP array"],
    ["Repeat number", "Amplicon length analysis"],
    ["Which parental allele is active", "Bisulfite methylation testing"],
    ["One known base change", "Sanger sequencing"],
    ["Many genes or an unknown gene", "NGS panel"]
  ]},
  {title: "Karyotype syndromes", head: ["Syndrome", "Abnormality"], rows: [
    ["Klinefelter", "One extra X in a male"],
    ["Edward", "Trisomy `18`"],
    ["Turner", "Monosomy X"],
    ["Patau", "Trisomy `13`"],
    ["Down", "Trisomy `21`"]
  ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
