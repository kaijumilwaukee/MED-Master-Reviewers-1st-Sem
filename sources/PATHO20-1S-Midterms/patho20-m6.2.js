/* PATHO20 1st Sem Midterms · M6.2 Autoimmune and Immunodeficiency Diseases
   Source: our batch's trans (Dr. Pierre Givenchy Layson, August 17, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}.
   The trans's "Additional Notes from Batch 2028" boxes are old-trans material and are tagged {OT}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m6.1", module:
{
  id: "m6.2",
  short: "M6.2 · Autoimmune and Immunodeficiency",
  meta: "Module 6.2 · Dr. Pierre Givenchy Layson · August 17, 2026",
  look: "vivid",
  sections: [
    {
      id: "m6.2-s1",
      title: "I. Autoimmune Diseases: The Overview",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Layson; Kumar, Abbas and Aster, Robbins and Cotran Pathologic Basis of Disease, 11th edition (2025); and the Batch 2028 notes. The trans's boxes titled Additional Notes from Batch 2028 are previous-batch material and carry the {OT} pill here. Note also that the file is named Autoimmune and Immunodeficiency while every page header reads MODULE 6.2 - DISEASES OF THE IMMUNE SYSTEM, the same title M6.1 carries; both names describe the same module and it is kept as M6.2 here. One more numbering slip: the trans has two figures numbered 30, so the second is labelled (second) below."},
        {t:"prose", text:"M6.1 ended with hypersensitivity, which is immunity aimed outward too hard. This module takes the two remaining failures. **Autoimmunity** is immunity aimed at the body's own antigens, and **immunodeficiency** is too little immunity. The trans's one-line definition of autoimmune disease is worth memorising exactly: **immune reactions against self antigens**."},
        {t:"head", text:"Organ-specific versus systemic disease {MK}"},
        {t:"prose", text:"The very first split the trans makes is by **how widely the attack is spread**. This matters clinically because it decides whether you are managing one organ or a whole patient."},
        {t:"table", title:"Table · Organ-specific versus systemic autoimmune disease", head:["","Organ-specific disease","Systemic disease"], rows:[
          ["**Target**","Directed against a **single organ or tissue**","Autoimmune reactions are against **widespread antigens** and cover a lot of organ systems"],
          ["**Worked example 1**","Type 1 diabetes mellitus, the **pancreatic islets** are destroyed by autoreactive T cells","**SLE**, the **prototypical** systemic disease, in which multiple organs are attacked by inflammatory cells"],
          ["**Worked example 2**","**Multiple sclerosis**, an attack against **myelin** in the central nervous system","Systemic sclerosis, Sjogren syndrome, mixed connective tissue disease"],
          ["**What you treat**","One organ's function, plus replacement of what it made","The patient as a whole, because any organ may be next"]
        ]},
        {t:"figure", slot:"m6.2-f1", label:"Figure No. 1", caption:"Autoimmune Diseases, the trans's own list, split into organ-specific and systemic", describes:"A two-column table from Robbins. The left column lists organ-specific diseases and the right column lists systemic ones, and each is further split into diseases mediated by antibodies (autoimmune hemolytic anemia, autoimmune thrombocytopenia, autoimmune atrophic gastritis of pernicious anemia, myasthenia gravis, Graves disease, Goodpasture syndrome on the organ-specific side; SLE on the systemic side) and diseases mediated by T cells (type 1 diabetes mellitus and multiple sclerosis on the organ-specific side; rheumatoid arthritis, systemic sclerosis or scleroderma and Sjogren syndrome on the systemic side). A third band lists diseases postulated to be autoimmune, including inflammatory bowel disease (Crohn disease, ulcerative colitis), primary biliary cholangitis and autoimmune (chronic active) hepatitis on one side and polyarteritis nodosa and inflammatory myopathies on the other."},
        {t:"head", text:"The one thing that has gone wrong: loss of self-tolerance"},
        {t:"prose", text:"Every disease in the first half of this module traces back to a single failure. **Loss of self-tolerance** is the central event, the pathogenesis of autoimmune diseases, and the trans says so plainly."},
        {t:"case", kind:"question", label:"Doc Layson", prompt:"How does a lymphocyte that was made in your own body end up attacking your own body?", answer:"As T cells, CD4 cells and B cells mature, these cells already recognise what is part of the body and what is foreign. In this maturity process, the ability to recognise self from nonself is impaired, so certain organs or cells are then treated as foreign."}
      ]
    },
    {
      id: "m6.2-s2",
      title: "II. Immunologic Tolerance: Central and Peripheral",
      blocks: [
        {t:"prose", text:"**Immunologic tolerance** is unresponsiveness to an antigen induced by exposure of lymphocytes to that antigen. Note what the definition does not say: it is not simple ignorance of the antigen. The lymphocyte meets the antigen and is actively taught not to react."},
        {t:"prose", text:"**Self-tolerance** is the narrower term you will use all module: the lack of responsiveness to an individual's own antigens. Dr. Layson's reason for teaching the concept first is practical, knowing this concept allows us to know how to handle patients with autoimmune diseases."},
        {t:"table", title:"Table No. 1 · Central tolerance versus peripheral tolerance {MK}", head:["","Central tolerance","Peripheral tolerance"], rows:[
          ["**Where it happens**","The **central (generative) lymphoid organs**","The **peripheral lymphoid organs**"],
          ["**Which organs**","**Thymus** for T cells; **bone marrow** for B cells","**Lymph nodes**, **spleen**, **Peyer's patches**, **appendix**, and the adenoids of the head and neck"],
          ["**When**","During the maturation of the lymphocyte, before it ever reaches the blood","After the mature lymphocyte has been released and is circulating"],
          ["**What is done to the self-reactive clone**","It is **killed or rendered harmless**, negative selection or clonal deletion","It is **anergised, suppressed, or deleted** by apoptosis"]
        ]},
        {t:"figure", slot:"m6.2-f2", label:"Figure No. 2", caption:"The principal mechanisms of central and peripheral deletion {MK}", describes:"A two-panel schematic. The upper band shows central tolerance in the generative lymphoid organs: in the thymus a maturing T cell that recognises self antigen presented by a thymic APC is either deleted (negative selection) or develops into a regulatory T cell; in the bone marrow a maturing B cell that recognises self antigen either undergoes receptor editing or is deleted. The lower band shows peripheral tolerance in peripheral tissues: a mature self-reactive T cell meeting self antigen without costimulation becomes anergic, is suppressed by a regulatory T cell, or is deleted by apoptosis."},
        {t:"note", label:"Why both layers exist", text:"Central tolerance can only teach a lymphocyte about antigens that are actually present in the thymus or marrow. Antigens expressed only in a peripheral organ, or only at one time of life, are never seen there, so a second line of defence has to operate outside. That is the whole reason peripheral tolerance exists, and it is also why the first break in tolerance is so often peripheral."}
      ]
    },
    {
      id: "m6.2-s3",
      title: "III. Central Tolerance",
      blocks: [
        {t:"prose", text:"The rule of central tolerance in one sentence: self-reactive T and B lymphocyte clones that recognise self antigens during their maturation in the central lymphoid organs are killed or rendered harmless. The classical name for this is **negative selection** or **clonal deletion**."},
        {t:"head", text:"AIRE: the Autoimmune Regulator protein {MK}"},
        {t:"prose", text:"A thymus can only delete a T cell that recognises an antigen the thymus is showing it. **AIRE** solves that problem. The Autoimmune Regulator (AIRE) protein stimulates expression of peripheral tissue-restricted self antigens in the thymus and promotes the differentiation of these thymic epithelial cells. In other words, AIRE makes the thymus display insulin, myelin and the rest, even though none of those tissues is in the thymus."},
        {t:"flow", label:"Diagram 1", title:"What AIRE does, step by step", nodes:[
          {t:"AIRE protein is expressed in thymic epithelial cells", sub:"It also promotes the differentiation of those epithelial cells"},
          {t:"Peripheral tissue-restricted self antigens are displayed in the thymus", sub:"Antigens normally confined to pancreas, nerve, thyroid and so on"},
          {t:"The maturing T cell is tested against them", sub:"AIRE protein allows the thymus to know which T cells are self-reactive"},
          {t:"If that T cell is self-reactive, it undergoes apoptosis", sub:"Self-reactive T cells die before they are released into the peripheral blood system"}
        ]},
        {t:"prose", text:"The clinical consequence of losing AIRE is a named disease: a mutation in the AIRE gene causes autoimmune polyglandular syndrome, in which several endocrine organs are attacked at once because none of their antigens was ever shown in the thymus."},
        {t:"head", text:"The second thymic output: regulatory T cells"},
        {t:"prose", text:"Deletion is not the only fate. Some self-reactive cells of the CD4+ T-cell lineage become regulatory T cells (Treg) instead of dying. As the trans puts it, with Treg you are able to delete your CD4+ T-cell lineage, meaning the self-reactive CD4 cells are neutralised by being converted into suppressors rather than killers."},
        {t:"head", text:"B cells: receptor editing first, apoptosis last"},
        {t:"prose", text:"B cells are given a second chance that T cells do not get. A self-reactive B cell in the marrow first attempts **receptor editing**, which is **antigen receptor gene rearrangement**: it rebuilds its receptor so that it no longer binds self. Self-reacting antibodies are deleted by bone marrow during receptor editing. Only if **no gene rearrangement** is possible does the **last resort** apply, which is apoptosis of the B cell within the bone marrow."},
        {t:"key", label:"Central tolerance in four lines", items:[
          "T cells are tested in the **thymus**; B cells are tested in the **bone marrow**.",
          "**AIRE** brings peripheral antigens into the thymus so they can be tested at all.",
          "Self-reactive T cells are **deleted** or **diverted into Tregs**.",
          "Self-reactive B cells first try **receptor editing**; failing that, **apoptosis**."
        ]}
      ]
    },
/* M6.2 part b: sections IV and V */
    {
      id: "m6.2-s4",
      title: "IV. Peripheral Tolerance: Anergy, Suppression, Deletion",
      blocks: [
        {t:"prose", text:"A self-reactive lymphocyte that slips past the thymus or marrow is caught in the periphery by **three mechanisms**, and the trans numbers them in this order."},
        {t:"checks", label:"Mnemonic", title:"THE THREE ARMS OF PERIPHERAL TOLERANCE", tone:"accent", style:"letters", items:[
          {t:"1 · Anergy", sub:"Functional unresponsiveness, the cell is alive but cannot act"},
          {t:"2 · Suppression by regulatory T cells", sub:"A second cell actively shuts the response down"},
          {t:"3 · Deletion by apoptosis", sub:"The cell is killed by BIM or by Fas-FasL"}
        ]},
        {t:"head", text:"1. Anergy {MK}"},
        {t:"prose", text:"**Anergy** is **functional unresponsiveness**. The mechanism is a failure of the **second signal**, so hold on to the rule that two signals are needed to activate an antigen-specific T cell."},
        {t:"table", title:"Table · The two signals a T cell needs {BK}", head:["Signal","What it is","What happens if it is missing"], rows:[
          ["**Signal 1, recognition**","Recognition of peptide antigen in association with self MHC molecules","No recognition at all; the cell ignores the antigen"],
          ["**Signal 2, costimulation**","**Costimulatory signals**: **B7-1 and B7-2** from APCs binding to **CD28** on the T cell","Recognition without costimulation, so the T cell becomes **anergic**"]
        ]},
        {t:"prose", text:"Dr. Layson's framing is that once something is recognised, such as an antigenic stimulant, it is important to have costimulation, and that costimulation is the one that will show whether the response will be **effective or inhibitory**."},
        {t:"head", text:"The coinhibitory receptors {MK}"},
        {t:"prose", text:"Two receptors do the opposite of CD28 and tip the cell into anergy. These are the same molecules targeted by checkpoint-inhibitor cancer drugs, which is why blocking them causes autoimmune side effects."},
        {t:"table", title:"Table · Coinhibitory receptors", head:["Receptor","Ligand","Mechanism","Result"], rows:[
          ["**CTLA-4**","**B7** molecules","Binds B7 and reduces their availability for CD28","**Inhibits T-cell activation, resulting in anergy**"],
          ["**PD1**","**PDL-1 and PDL-2**","Engagement delivers an inhibitory signal","**Blocks activation of T cells**"]
        ]},
        {t:"prose", text:"The trans sums it up: this type of costimulation by CTLA-4 and PD1 results in **inhibition of your T cell**, so that instead of becoming effector T cells, they are inhibited."},
        {t:"prose", text:"B cells are not exempt. **Mature B cells can also become anergic**, and this is likely when specific helper T-cell signals are absent, the B-cell version of a missing second signal."},
        {t:"head", text:"2. Suppression by regulatory T cells {MK}"},
        {t:"prose", text:"**Regulatory T cells** develop mainly in the **thymus** and suppress immune responses against self antigens, preventing autoimmunity. The two molecules that define and maintain them are the ones to memorise."},
        {t:"table", title:"Table · The Treg molecules and what their loss causes", head:["Molecule","What it is","Disease when it is lost"], rows:[
          ["**CD25**","The alpha chain of the IL-2 receptor; Tregs express it at **high level**","Mutation in **IL-2** or the **IL-2 receptor alpha or beta chain**, rare, causes multiorgan autoimmune disease {BK}"],
          ["**FOXP3**","The Treg transcription factor, also expressed at high level","**IPEX syndrome**, **I**mmune dysregulation, **P**olyendocrinopathy, **E**nteropathy, **X**-linked syndrome"]
        ]},
        {t:"prose", text:"Both CD25 and FOXP3 are required for the development and maintenance of functional CD4 regulatory T cells, and the trans stresses that **mutations in these can cause autoimmune diseases**."},
        {t:"head", text:"Two places Tregs matter outside autoimmunity"},
        {t:"table", title:"Table · Treg targets beyond self antigen", head:["Setting","What Tregs do","What happens if they fail"], rows:[
          ["**The fetus**","They prevent immune attacks on fetal antigens during pregnancy","Defects are possibly linked to **autoimmune disorders and miscarriages**"],
          ["**Commensal microbes**","The colon and gut carry microbes that are **not attacked** because of these regulatory T cells","Loss of tolerance to the gut flora, the mechanism invoked in inflammatory bowel disease"]
        ]},
        {t:"prose", text:"How do they actually suppress? Tregs inhibit immunity by secreting cytokines, specifically **IL-10 and TGF-beta**."},
        {t:"head", text:"3. Deletion by apoptosis"},
        {t:"prose", text:"T cells recognising self antigens can undergo apoptosis by two routes, and the trans names the molecules in each."},
        {t:"table", title:"Table · The two apoptotic routes", head:["Route","Key molecules","Note"], rows:[
          ["**Mitochondrial (intrinsic) pathway**","Expression of **proapoptotic BIM** induces apoptosis; **BAX** acts with it","**BCL-2 and BCL-X** are the **antiapoptotic** receptors, and they are inhibited during the deletion process"],
          ["**Death receptor pathway**","**Fas-FasL**","**Fas** is the death receptor pathway by which T cells that may be autoimmune are deleted"]
        ]}
      ]
    },
    {
      id: "m6.2-s5",
      title: "V. Autoimmunity: Pathogenesis and Susceptibility Genes",
      blocks: [
        {t:"prose", text:"Autoimmune disease is not caused by one thing. The trans's core statement is that it arises from a combination of inherited susceptibility genes and environmental triggers {OT}, and that it is a complex, multigenic disorder, as opposed to a Mendelian one {OT}. Neither factor alone is enough: the genetic component also has to have an environmental trigger for it to manifest."},
        {t:"flow", label:"Diagram 2", title:"The two-hit model", nodes:[
          {t:"Susceptibility genes", sub:"Inherited; make the patient prone to failure of self-tolerance"},
          {t:"Environmental trigger", sub:"Infection, inflammation, tissue injury, UV light"},
          {t:"Activation of self-reactive lymphocytes", sub:"The two factors interplay and promote this activation"},
          {t:"Tissue injury: autoimmune disease", sub:"Chronic, often with relapses and remissions"}
        ]},
        {t:"figure", slot:"m6.2-f3", label:"Figure No. 3", caption:"Pathogenesis influenced by genetic susceptibility and environmental triggers", describes:"A vertical flow diagram. At the top, susceptibility genes lead to failure of self-tolerance and to self-reactive lymphocytes; on the right, environmental triggers such as infections, inflammation and tissue injury act on tissue and cause activation of tissue APCs and an influx of self-reactive lymphocytes into tissues; the two limbs converge on activation of self-reactive lymphocytes and then on tissue injury, labelled autoimmune disease."},
        {t:"prose", text:"The trans lists **three general principles that contribute to autoimmunity**: defective tolerance or defective regulation of self-reactive lymphocytes; an **abnormal display of self antigens**, where self antigens result in the production of self-reactive lymphocytes; and **inflammation or an initial innate immune response**, where a trigger causes inflammation and that causes a cascade of autoimmunity. Remember also that **autoimmune diseases are usually chronic**."},
        {t:"prose", text:"Mechanically, when there is an infection or inflammation the lymphocytes enter the system and there is **activation of tissue antigen-presenting cells (APCs)**. With that influx of lymphocytes, **some of them may be self-reactive**, and those are the ones that cause tissue injury."},
        {t:"head", text:"Susceptibility genes: the HLA-associated group"},
        {t:"prose", text:"These patients carry susceptibility genes associated with the **MHC**. In humans the MHC is the **human leukocyte antigen (HLA) gene** complex, **seen on chromosome 6**."},
        {t:"prose", text:"The classic example is **HLA-B27**, a **class I allele**. But note the caution the trans takes from the book: although different HLA alleles may contribute to a disease, their presence is not, by itself, the cause of any disease {BK}."},
        {t:"table", title:"Table · HLA-B27 and ankylosing spondylitis {BK}", head:["Point","Detail"], rows:[
          ["**The disease**","**Ankylosing spondylitis (AS)** is a chronic autoimmune disease that primarily affects the **spine and sacroiliac joints**"],
          ["**What it does**","Causes **inflammation in the vertebrae**, leading to **pain and stiffness**"],
          ["**Why it deforms**","Over time the inflammation can trigger **new bone formation**, which may fuse sections of the spine together, giving a **rigid, hunched posture and reduced flexibility**"],
          ["**The association**","The **strongest known** HLA association: **HLA-B27**, a class I allele"],
          ["**Size of the risk**","Increases the risk of ankylosing spondylitis by **`100` to `200` times**"],
          ["**The caveat**","Despite this, **most carriers do not develop disease**"]
        ]},
        {t:"figure", slot:"m6.2-f4", label:"Figure No. 4", caption:"Association of HLA alleles and inflammatory diseases {BK}", describes:"A table from Robbins listing diseases against their associated HLA alleles and odds ratios. Rows include rheumatoid arthritis (anti-CCP antibody positive) with DRB1 1 SE alleles at an odds ratio of about 4 and DRB1 3 SE alleles at about 12; type 1 diabetes with several DRB1-DQA1-DQB1 haplotypes at odds ratios of 4, 35 and a high value for haplotype heterozygotes; multiple sclerosis with DRB1*1501 at about 3; systemic lupus erythematosus with DRB1*0301 and DRB1*1501 at about 1.3; ankylosing spondylitis with B*27 (mainly B*2705 and B*2702) at 100 to 200; and celiac disease with the DQA1*0501-DQB1*0201 haplotype at about 7."},
        {t:"head", text:"Susceptibility genes: the non-HLA group {OT}"},
        {t:"prose", text:"These are genes associated with autoimmunity that are **not major histocompatibility complex genes**, although the majority are still HLA-related in the broad sense. The trans gives three worked examples."},
        {t:"table", title:"Table · Selected non-HLA genes {OT}", head:["Gene","Diseases","What the mutation does"], rows:[
          ["**PTPN22**","Development of **rheumatoid arthritis**, type 1 diabetes mellitus and **inflammatory bowel disease**","There is an **alteration in negative selection or clonal deletion**, allowing harmful self-reactive T cells to proliferate"],
          ["**IL2RA** (the **CD25** gene)","Seen in **multiple sclerosis** and **type 1 diabetes mellitus**","The **function of regulatory T cells is affected** because of a mutation in the alpha gene receptor for IL-2R"],
          ["**NOD2**","**Inflammatory bowel disease**, for example **Crohn disease**","The **cytoplasmic sensor of bacteria** expressed in **Paneth** and other intestinal epithelium is affected, so resistance to the gut microbiome is decreased"]
        ]},
        {t:"figure", slot:"m6.2-f5", label:"Figure No. 5", caption:"Selected non-HLA genes associated with autoimmune diseases {OT}", describes:"A table of non-HLA susceptibility genes grouped by the step of the immune response they disturb, with columns for the putative gene, its postulated function or the role of the mutation or polymorphism, and the diseases involved; the rows include PTPN22, NOD2, IL2RA and others against rheumatoid arthritis, type 1 diabetes, inflammatory bowel disease and multiple sclerosis."},
        {t:"head", text:"Roles of infections and other environmental factors {MK}"},
        {t:"prose", text:"Autoimmune reactions may be triggered by infections, and the trans gives two separate mechanisms."},
        {t:"table", title:"Table · How an infection breaks tolerance", head:["Mechanism","How it works","Example"], rows:[
          ["**Breakdown of anergy**","Infection upregulates the expression of costimulators on APCs, which causes a **breakdown of anergy** and **activation of self-reactive T cells**","Any infection that strongly activates APCs in a tissue that holds a quiet self-reactive clone"],
          ["**Molecular mimicry**","Antigens that share amino acid sequences with self antigens: our antibodies attack a self cell because they recognise cells that resemble the antigen of the bacteria, as they share the same amino acid sequence. Most chronic inflammatory diseases are caused by this {BK}","Rheumatic heart disease, antibodies against **streptococcal M protein** cross-react with **myocardial proteins**, causing **myocarditis**"]
        ]},
        {t:"figure", slot:"m6.2-f7", label:"Figure No. 7", caption:"Postulated role of infections in autoimmunity", describes:"A two-panel diagram. Panel A, induction of costimulators on APCs: a microbe activates a self-antigen-presenting APC so that it now expresses costimulators, and the self-reactive T cell that previously would have been anergic is instead activated, producing autoimmunity. Panel B, molecular mimicry: a microbe bearing an epitope resembling a self antigen activates a self-reactive T cell or drives production of cross-reacting antibody, which then attacks self tissue."},
        {t:"prose", text:"There is a twist worth keeping: infections may also protect against some autoimmune diseases, because infections **promote low-level IL-2 production**, and IL-2 is what regulatory T cells live on."},
        {t:"key", label:"The other environmental factors the trans lists", items:[
          "**UV light**, can trigger skin inflammation.",
          "**Gut microbiome**.",
          "**Local tissue injury**."
        ]},
        {t:"head", text:"The sex bias {MK}"},
        {t:"prose", text:"Autoimmunity has a strong sex bias, female greater than male, and is more common in women. In the **childbearing ages of `15` to `49`**, the ratio of female to male patients with autoimmune diseases is **`9` to `1`**."},
        {t:"figure", slot:"m6.2-f6", label:"Figure No. 6", caption:"Sex distribution of major autoimmune diseases", describes:"A grouped bar chart of incidence per million for a series of autoimmune diseases, with a green bar for females and a yellow bar for males in each pair. The female bar exceeds the male bar for almost every disease listed, with the largest disparities at the left of the chart."}
      ]
    },
/* M6.2 part c: sections VI and VII */
    {
      id: "m6.2-s6",
      title: "VI. General Features of Autoimmune Diseases",
      blocks: [
        {t:"prose", text:"Whatever the organ, autoimmune diseases behave alike in three ways: they run a **chronic course, sometimes with relapses and remissions**; the **damage is often progressive**; and the clinical picture is set by the **nature of the underlying immune response**."},
        {t:"head", text:"Why the damage keeps getting worse"},
        {t:"prose", text:"Sometimes patients will have flare-ups and then ebb down, but the trend is downward, and the trans gives two reasons."},
        {t:"table", title:"Table · The two amplifiers", head:["Amplifier","What it is","Consequence"], rows:[
          ["**Intrinsic amplification loops**","The immune system contains many intrinsic amplification loops, which normally allow small numbers of antigen-specific lymphocytes to eradicate complex infections {BK}","The same loops amplify a small autoimmune clone into widespread damage"],
          ["**Epitope spreading**","An immune response against **one self antigen causes tissue damage**, **releasing other antigens**, which activates lymphocytes that recognise these newly encountered epitopes","The disease recruits new targets over time, so one organ becomes many"]
        ]},
        {t:"case", kind:"question", label:"Doc Layson", prompt:"How does epitope spreading move a disease from one organ to another?", answer:"One organ that is flaring up will be attacked by the immune system, releasing self antigens. The immune system attacks the released self antigens and then **surveys the body, attacking other organs**. The immune response will recognise the epitope of that same antigen in other organs, for instance the kidney, and will attack it there too."},
        {t:"head", text:"The nature of the underlying immune response"},
        {t:"prose", text:"The clinical and pathological manifestations of an autoimmune disease are determined by the nature of the underlying immune response. The trans names the two kinds of effector: **autoantibodies (immunoglobulins)**, and **abnormal and excessive Th1 and Th17 responses**. That is the same split you met in M6.1, and it is what decides whether a disease looks like immune-complex vasculitis or like granulomatous inflammation."}
      ]
    },
    {
      id: "m6.2-s7",
      title: "VII. Systemic Lupus Erythematosus: Overview and Criteria",
      blocks: [
        {t:"prose", text:"**SLE** is the prototype of systemic autoimmune disease. The trans's definition packs in the mechanism: it **involves multiple organs** and is characterised by a **vast array of autoantibodies**, particularly **antinuclear antibodies (ANAs)**, with **deposition of immune complexes** and binding of antibodies to various cells and tissues."},
        {t:"note", label:"Which hypersensitivity type is SLE? {MK}", text:"The trans answers this directly: SLE is a mixture of Type II, which is antibody-mediated, and Type III, which is immune complex-mediated, but the majority is Type III. Carry that into the kidney and the vessels, where immune complexes do the damage, and into the cytopenias, where antibodies bound to blood cells do it."},
        {t:"table", title:"Table · SLE at a glance", head:["Feature","Detail"], rows:[
          ["**Onset**","**Acute or insidious**"],
          ["**Course**","**Chronic, remitting and relapsing**, often **febrile**, with **malaise**. It may cause flare-ups or may slowly creep up"],
          ["**Organs prominently injured**","**Skin, joints, kidneys and serosal membranes**, but virtually any organ in the body may be affected"],
          ["**Presentation**","**Heterogeneous**, which is why classification criteria exist at all"],
          ["**Prevalence**","As high as **`1` in `2500`** in certain populations; **`1` in `700`** among women of childbearing age"],
          ["**Sex**","**Predominantly female**; female to male ratio **`9` to `1`**"],
          ["**Ancestry**","**African, Hispanic and Asian** descent have **higher predilection than Caucasians**"],
          ["**Age**","Peak incidence in the **`20`s and `30`s**, but it may develop at any age, even in early childhood"]
        ]},
        {t:"head", text:"Criterion of SLE diagnosis {BK}"},
        {t:"prose", text:"The rule from the trans: a patient is classified or diagnosed as having SLE if four of the clinical and immunologic criteria are present at any time (not necessarily concurrently), including at least one clinical and one immunologic criterion."},
        {t:"table", title:"Table · The two families of criteria", head:["Family","What it contains","Note"], rows:[
          ["**Clinical criteria**","**Clinical symptoms in different organ systems**","At least one is required"],
          ["**Immunologic criteria**","**Antibodies associated with autoimmune diseases**, plus **reduced complement**","At least one is required"]
        ]},
        {t:"prose", text:"Why complement falls is worth saying out loud, because it is a favourite exam point: complement is reduced due to the consumption of complement proteins in an attempt to eliminate antigen-antibody complexes deposited in tissues, for example in **lupus nephritis** {OT}. A low C3 and C4 in a lupus patient therefore means active disease, not a complement deficiency."},
        {t:"table", title:"Table · The immunologic criteria the trans names", head:["Test","What it detects","How it behaves"], rows:[
          ["**Antinuclear antibody (ANA)**","Antibodies against nuclear constituents","Screening method for SLE; not that specific but more sensitive"],
          ["**Anti-dsDNA antibody**","Double-stranded DNA","**More specific** for SLE"],
          ["**Anti-Sm antibody**","The Smith antigen, a non-DNA nuclear constituent","**More specific** for SLE"],
          ["**Direct Coombs test** {MK}","An assay for the detection of antibodies, specifically anti-red cell antibodies, present in the serum {OT}","Positive when autoimmune haemolysis is present"]
        ]},
        {t:"figure", slot:"m6.2-f8", label:"Figure No. 8", caption:"1997 Revised Criteria for Classification of SLE {BK}", describes:"A two-column table listing each criterion against its definition, grouped into clinical criteria (malar rash, discoid rash, photosensitivity, oral ulcers, arthritis, serositis, renal disorder, neurologic disorder, haematologic disorder) and immunologic criteria (anti-double-stranded DNA, anti-Sm antibody, antiphospholipid antibody including lupus anticoagulant and false-positive serologic test for syphilis, low complement, direct Coombs test). The footnote states that a person is classified as having SLE when four or more criteria are present, serially or simultaneously, during any interval of observation."},
        {t:"head", text:"Usual clinical presentations {MK}"},
        {t:"prose", text:"Table No. 2 of the trans is a set of clinical photographs rather than text. The findings it illustrates are the ones you are expected to recognise on sight."},
        {t:"figrow", label:"Table No. 2", caption:"Usual clinical presentations of SLE, as photographed in the trans", figs:[
          {slot:"m6.2-t2a", label:"Malar rash", caption:"The butterfly rash over the cheeks and nasal bridge, sparing the nasolabial folds", describes:"A clinical photograph of a face with confluent erythema across both malar eminences and the bridge of the nose."},
          {slot:"m6.2-t2b", label:"Discoid rash", caption:"Raised, scaly, scarring plaques", describes:"A clinical photograph of well-demarcated erythematous plaques with adherent scale and central atrophy on the skin."},
          {slot:"m6.2-t2c", label:"Alopecia", caption:"Hair loss, a criterion-level finding", describes:"A clinical photograph of the scalp showing patchy loss of hair."},
          {slot:"m6.2-t2d", label:"Haematologic findings", caption:"Thrombocytopenia and anaemia", describes:"A blood film photograph illustrating the cytopenias of lupus, with reduced platelets and red cell changes."}
        ]}
      ]
    },
/* M6.2 part d: sections VIII and IX */
    {
      id: "m6.2-s8",
      title: "VIII. SLE: The Spectrum of Autoantibodies and ANA Staining Patterns",
      blocks: [
        {t:"prose", text:"The **autoantibodies are the hallmark of SLE**. The two that are **virtually diagnostic** are **anti-dsDNA** and antibodies to the **Smith (Sm) antigen**, with the caveat the trans adds immediately: even though anti-dsDNA and Sm are specific, **they are not present all the time**."},
        {t:"head", text:"Which antibody gives which pattern {MK}"},
        {t:"table", title:"Table · The two must-know pairings {MK}", head:["Autoantibody","Immunofluorescence pattern"], rows:[
          ["**Anti-dsDNA**","**Homogenous or diffuse nuclear**, and **rim or peripheral** staining pattern"],
          ["**Smith (Sm) antigen**","**Speckled** pattern"]
        ]},
        {t:"head", text:"Sensitivity and specificity, in the trans's numbers"},
        {t:"table", title:"Table · How the SLE antibodies perform", head:["Antibody","Figure given","Reading"], rows:[
          ["**Anti-dsDNA**","**`40` to `60`% specificity for SLE**","The trans calls this **highly specific**"],
          ["**Anti-Sm**","**`20` to `30`% specificity for SLE**","Specific but insensitive"],
          ["**U1-RNP**","`30` to `40`%","**Not highly specific for SLE**; its high titres instead define mixed connective tissue disease"],
          ["**Generic ANAs**","**`95` to `100`% seen in SLE patients**","**Sensitive but not specific**, as it can be seen in other autoimmune diseases"],
          ["**SS-A and SS-B**","Not quantified","**Not specific to SLE** because they are **also positive in Sjogren**"]
        ]},
        {t:"figure", slot:"m6.2-f9", label:"Figure No. 9", caption:"SLE autoantibodies, with per cent positive and the disease features each is associated with", describes:"A table whose columns are the nature of the antigen, the autoantibody, the per cent positive in SLE, and the association with specific disease features. Rows include anti-double-stranded DNA at 40 to 60 per cent and specific for SLE, anti-Sm at 20 to 30 per cent and specific for SLE, U1-RNP at 30 to 40 per cent, and generic antinuclear antibodies at 95 to 100 per cent but not disease-specific."},
        {t:"figure", slot:"m6.2-f10", label:"Figure No. 10", caption:"Autoantibodies in systemic autoimmune diseases {MK}", describes:"A larger table grouping autoantibodies by disease. Systemic lupus erythematosus is listed with anti-dsDNA, anti-Sm and antihistone antibodies; systemic sclerosis with DNA topoisomerase I and centromeric proteins; Sjogren syndrome with SS-A and SS-B; and rheumatoid arthritis with rheumatoid factor and anti-CCP, each with per cent positive and the disease features they mark."},
        {t:"head", text:"Staining patterns of antinuclear antibodies found in SLE using indirect immunofluorescence assay {MK}"},
        {t:"prose", text:"The method first, because the pattern only makes sense if you know what is being stained. The patient's serum, which contains antibodies, is tested against human epithelial cells. Those human epithelial cells have antigens that are very specific to an area or organelle where they would react. The patient's serum is then given a fluorochrome, which gives the glow to the antibodies attached to the patient's antigens. The whole assay is **indirect immunofluorescence**, read with a special microscope."},
        {t:"table", title:"Table · The three patterns the trans highlights {MK}", head:["Pattern","Antibodies responsible","Notes"], rows:[
          ["**(1) Homogenous or diffuse nuclear**","Antibodies to **chromatin**, double-stranded DNA (SLE) and occasionally **histones**; that is, **anti-dsDNA**","Only a portion of patients with SLE will show this pattern, `40` to `60`%"],
          ["**(2) Coarse speckled nuclear**","Strongly associated with autoantibodies to ribonucleoproteins; that is, **anti-Sm**. Also antibodies to **non-DNA nuclear constituents** such as the **Sm antigen (SLE)**, ribonucleoprotein (SLE and others), and **SS-A and SS-B (Sjogren)**","The speckled pattern is found in Sm of SLE and also in SS-A and SS-B of Sjogren {OT}, so it never stands alone"],
          ["**(3) Rim or peripheral**","Most often indicative of antibodies to dsDNA and sometimes **nuclear envelope proteins**","**Usually seen in SLE** and in **PSC**"]
        ]},
        {t:"figrow", label:"Figures No. 11 to 13", caption:"The three indirect immunofluorescence patterns, as shown in the trans {MK}", figs:[
          {slot:"m6.2-f11", label:"Figure No. 11 · Homogenous", caption:"Anti-dsDNA: the whole nucleus glows evenly", describes:"An immunofluorescence micrograph of cultured epithelial cell nuclei, each nucleus uniformly bright green across its whole area."},
          {slot:"m6.2-f12", label:"Figure No. 12 · Speckled pattern", caption:"Anti-Sm and other anti-ribonucleoprotein antibodies: discrete bright dots within the nucleus", describes:"An immunofluorescence micrograph of nuclei showing many small discrete green speckles scattered through the nucleoplasm rather than uniform staining."},
          {slot:"m6.2-f13", label:"Figure No. 13 · Rim or peripheral pattern", caption:"Anti-dsDNA and nuclear envelope antibodies: a bright ring at the nuclear edge", describes:"An immunofluorescence micrograph in which each nucleus is outlined by an intense yellow-green rim with a darker centre."}
        ]},
        {t:"prose", text:"The caution the trans attaches matters more than the patterns themselves: the obtained staining patterns are **not exclusive or specific to one antibody**; they can also be present in antibodies associated with other diseases, so the pattern must be correlated with the clinical manifestation."},
        {t:"table", title:"Table · Other patterns, listed but not highlighted {BK}", head:["Pattern","Association"], rows:[
          ["**Fine speckled nuclear**","Also a pattern associated with SLE"],
          ["**Nucleolar patterns**, homogenous, clumpy and punctate","**Most often in patients with systemic sclerosis**"],
          ["**Centromeric**","Limited scleroderma (CREST)"],
          ["**Cytoplasmic reticular**","Not SLE-associated"],
          ["**Cytoplasmic dense fine speckled**","Not SLE-associated"]
        ]},
        {t:"key", label:"Patterns associated with SLE", items:[
          "**Homogenous nuclear pattern**",
          "**Fine speckled nuclear pattern**",
          "**Rim nuclear pattern**"
        ]},
        {t:"head", text:"Other autoantibodies: the antiphospholipid group"},
        {t:"prose", text:"**Antiphospholipid antibodies** are present in `30` to `40`% of lupus patients. They attack prothrombin, annexin V, beta-2 glycoprotein I, protein S and protein C when complexed with phospholipids, that is, they target the body's own anticoagulant machinery."},
        {t:"table", title:"Table · What antiphospholipid antibodies produce", head:["Consequence","Explanation"], rows:[
          ["**Antiphospholipid antibody syndrome (APAS)**","The named clinical syndrome"],
          ["**Thrombotic syndrome**","Despite the loss of anticoagulants, the patient still manifests thrombosis, in fact because of it"],
          ["**False-positive syphilis test**","Antibodies against the **phospholipid-beta-2-glycoprotein complex** also **bind to cardiolipin antigen**, and cardiolipin is the antigen used in syphilis serology, so in SLE patients the **syphilis test is a false positive**"],
          ["**Lupus anticoagulant**","The antibodies **interfere with in vitro clotting tests**, such as the **partial thromboplastin time (PTT)** {BK}, so the PTT is deranged because of the autoantibodies"]
        ]},
        {t:"note", label:"The paradox in the name", text:"The lupus anticoagulant prolongs a clotting test in the tube but causes clotting in the patient. The trans puts it as excessive clotting despite lupus anticoagulant, because of the hypercoagulable, inflammatory state of SLE patients. If you remember only one thing: the word anticoagulant describes the laboratory artefact, not the patient."}
      ]
    },
    {
      id: "m6.2-s9",
      title: "IX. SLE: Pathogenesis and Mechanisms of Tissue Injury",
      blocks: [
        {t:"prose", text:"The fundamental defect in SLE is a failure of the mechanisms that maintain self-tolerance. Everything else follows from that one sentence. The trans then groups the contributing factors into three."},
        {t:"table", title:"Table · The three factor groups", head:["Group","Content"], rows:[
          ["**Genetic factors**","The **HLA-DQ locus** has been linked to the production of **anti-double-stranded DNA**, **anti-Sm** and **antiphospholipid** antibodies"],
          ["**Immunologic factors**","**Persistence and uncontrolled activation of self-reactive lymphocytes**. Failure of self-tolerance in B cells results from defective elimination of self-reactive B cells in the bone marrow, so there is loss of self-tolerance not only in self-reactive T cells but also B cells"],
          ["**Environmental factors**","**Exposure to UV light**, the **sex bias**, and **drugs**"]
        ]},
        {t:"head", text:"How UV light triggers lupus {BK}"},
        {t:"flow", label:"Diagram 3", title:"The UV route", nodes:[
          {t:"UV breaks DNA strands", sub:"Direct photochemical damage"},
          {t:"Altered DNA", sub:"Now a modified self antigen the immune system has never been tolerised to"},
          {t:"Induces apoptosis", sub:"Dying cells externalise nuclear antigens"},
          {t:"UV also stimulates keratinocytes to produce IL-1", sub:"Adding the inflammatory second hit"}
        ]},
        {t:"prose", text:"The **sex bias of SLE** is attributed to hormones and genes on the X chromosome {BK}."},
        {t:"head", text:"Drug-induced lupus: the four agents {MK}"},
        {t:"key", label:"Drugs that induce SLE", items:[
          "**Hydralazine**",
          "**Procainamide**",
          "**Isoniazid**",
          "**D-penicillamine**"
        ]},
        {t:"figure", slot:"m6.2-f14", label:"Figure No. 14", caption:"Pathogenesis of SLE, an illustration of loss of self-tolerance, an interplay between susceptibility genes and external triggers", describes:"A vertical model from Robbins. Susceptibility genes on the left and external triggers such as UV radiation on the right both feed into the scheme: UV causes apoptosis and defective clearance of apoptotic bodies, raising the burden of nuclear antigens; susceptibility genes cause ineffective tolerance so that B and T cells specific for self nuclear antigens persist. Endocytosis of antigen-antibody complexes and TLR engagement by nuclear antigens drives TLR stimulation of B cells and dendritic cells and production of type 1 interferons, which further stimulate B and T cells, ending in persistent high-level antinuclear IgG antibody production."},
        {t:"head", text:"Mechanisms of tissue injury {MK}"},
        {t:"prose", text:"Having made the antibodies, lupus damages tissue in four ways, and the trans ranks them."},
        {t:"table", title:"Table · The four mechanisms of injury in SLE {MK}", head:["Mechanism","Hypersensitivity type","Detail"], rows:[
          ["**Immune complexes**","**Type III**","**The most common.** **DNA-anti-DNA complexes** form in the glomeruli and small blood vessels; the DNA-anti-DNA complexes are the ones being attacked. There are **low levels of serum complement**"],
          ["**Autoantibodies specific for RBCs, WBCs and platelets**","**Type II, antibody-mediated**","Anaemia is the most common disorder, `50`%, and it is antibody-mediated. Immune thrombocytopenic purpura (ITP) occurs in `10`%, caused by **autoantibodies that bind platelet membrane glycoproteins** {BK}"],
          ["**Antiphospholipid antibody syndrome (APS)**","Thrombotic","This is **secondary APS**. It causes **venous and arterial thrombosis** associated with **recurrent spontaneous miscarriages** and focal cerebral or ocular ischaemia"],
          ["**Neuropsychiatric manifestations**","Antibody-mediated","**Antibodies cross the blood-brain barrier**"]
        ]},
        {t:"head", text:"LE cells"},
        {t:"prose", text:"An **LE cell (lupus erythematosus cell)** is any phagocytic leukocyte, a blood neutrophil or macrophage, that has engulfed the denatured nucleus of an injured cell {BK}. The ingested material is the **hematoxylin body, also called the LE body**, and it is **ingested by a viable neutrophil**, whose own **nucleus is pushed to the periphery**."},
        {t:"note", label:"How often do you actually see one?", text:"The trans is blunt: LE cells are not present most of the time. They are remnants of injured cells ingested by inflammatory cells, and the test has been replaced in practice by serology. Know the morphology for the exam, not for the ward."},
        {t:"figure", slot:"m6.2-f15", label:"Figure No. 15", caption:"The LE cell", describes:"A labelled drawing of a neutrophil whose cytoplasm contains a large homogeneous purple mass, the hematoxylin or LE body, with the neutrophil's own multilobed nucleus flattened and pushed to the periphery of the cell; surrounding red cells give scale."}
      ]
    },
/* M6.2 part e: section X (SLE clinical features by organ) and XI (other lupus) */
    {
      id: "m6.2-s10",
      title: "X. SLE: Clinical Features, Organ by Organ",
      blocks: [
        {t:"prose", text:"The most characteristic lesions result from immune complex deposition in **blood vessels, kidneys, connective tissue and skin**. The frequencies the trans gives are worth knowing because they tell you what to look for first."},
        {t:"table", title:"Table · Frequency of involvement in SLE {MK}", head:["System","Per cent of patients"], rows:[
          ["**Hematologic**","**`100`%**"],
          ["**Arthritis, arthralgia or myalgia**","**`80` to `90`%**"],
          ["**Skin**","**`85`%**"],
          ["**Renal**","**`50` to `70`%**"]
        ]},
        {t:"figure", slot:"m6.2-f16", label:"Figure No. 16", caption:"Clinical manifestation and prevalence in SLE {BK}", describes:"A table titled Clinical and Pathologic Manifestations of Systemic Lupus Erythematosus listing each manifestation against its prevalence in patients as a percentage: haematologic 100, arthritis arthralgia or myalgia 80 to 90, skin 85, fever 55 to 85, fatigue 80 to 100, weight loss 60, renal 50 to 70, neuropsychiatric 25 to 35, pleuritis 45, pericarditis 25, gastrointestinal 20, Raynaud phenomenon 15 to 40, ocular 5 to 15 and peripheral neuropathy 15."},
        {t:"head", text:"Blood vessels"},
        {t:"table", title:"Table · Vascular lesions of SLE", head:["Stage","Lesion"], rows:[
          ["**Acute**","**Acute necrotizing vasculitis**, characterised by **fibrinoid necrosis**"],
          ["**Chronic**","**Fibrous thickening with luminal narrowing**"]
        ]},
        {t:"figure", slot:"m6.2-f17", label:"Figure No. 17", caption:"Acute necrotizing vasculitis", describes:"A histology micrograph of a small artery whose wall is replaced by bright eosinophilic smudgy material, fibrinoid necrosis, with a surrounding infiltrate of inflammatory cells and a narrowed lumen."},
        {t:"head", text:"Kidney: the six patterns of glomerular disease {MK}"},
        {t:"prose", text:"Lupus nephritis is classified into six classes. Read the table as a severity ladder: how much of the glomerulus is involved, and where the immune deposits sit."},
        {t:"table", title:"Table · The six classes of lupus nephritis {MK}", head:["Class","Name","Light microscopy","Deposits and extras"], rows:[
          ["**I**","**Minimal mesangial lupus nephritis**","**Normal**","**Mesangial deposits** seen only on **immunofluorescence and electron microscopy**"],
          ["**II**","**Mesangial proliferative lupus nephritis**","**Mesangial cell proliferation**","**Mesangial deposits**, granular"],
          ["**III**","**Focal lupus nephritis**","Under `50`% of glomeruli involved, which may be segmental or global; **endothelial and mesangial cell proliferation**; **leukocyte accumulation**","**Capillary necrosis and hyaline thrombi**; **extracapillary proliferation**; **crescent formation**"],
          ["**IV**","**Diffuse lupus nephritis**","**Over `50`% glomerular involvement**; similar to class III but differs in extent; endothelial, mesangial and epithelial cell proliferation","**Crescent formation** due to epithelial cells filling up **Bowman's space**; under H&E the **wire loop lesion**, which is **subendothelial deposits**"],
          ["**V**","**Membranous lupus nephritis**","**Diffuse thickening of capillary walls**","Due to **subepithelial deposits**"],
          ["**VI**","**Advanced sclerosing nephritis**","**Over `90`% glomerular involvement**","**End-stage renal disease**"]
        ]},
        {t:"note", label:"Which class is the one to remember {MK}", text:"Class IV, diffuse lupus nephritis, is flagged by the trans as the severe form and the most common. Pair it with the wire loop lesion and with subendothelial deposits, and you have the three facts most often asked together."},
        {t:"figure", slot:"m6.2-f18", label:"Figure No. 18", caption:"Normal glomerulus, for comparison", describes:"A histology micrograph of a normal glomerular tuft with thin delicate capillary loops, an open urinary space and only scattered nuclei within the mesangium."},
        {t:"prose", text:"Use the normal as your baseline: in a normal glomerulus there are `2` to `3` mesangial cells or `1` endothelial cell per segment. Mesangial cells are supporting structures that provide nourishment to endothelial cells. Normal glomerular capillary loops are thin and delicate, and mesangial and endothelial cells are **normal in number**."},
        {t:"figure", slot:"m6.2-f19", label:"Figure No. 19", caption:"Lupus nephritis, the wire loop lesion", describes:"A histology micrograph of a glomerulus in which several peripheral capillary loops are markedly thickened and refractile, labelled wire-loop lesions, with increased cellularity in the tuft; a caption in the trans states that the wire loop is homogenous and rigid thickening of peripheral capillary loops due to subendothelial immune deposits."},
        {t:"figure", slot:"m6.2-f19b", label:"Figure No. 19 (detail)", caption:"The subendothelial deposits that create the wire loop", describes:"A further micrograph of a glomerulus at higher power in which the thickened capillary walls are shown; the trans notes that these thickenings are the subendothelial deposits and that they are more visible on electron microscopy."},
        {t:"head", text:"Skin"},
        {t:"table", title:"Table · Cutaneous findings in SLE", head:["Finding","Detail"], rows:[
          ["**Erythema**","Over the **face and cheeks**, the **malar or butterfly rash**"],
          ["**Histology of the rash**","Liquefactive degeneration of the basal layer of the epidermis, with **oedema at the dermoepidermal junction**"],
          ["**Other lesions**","**Urticaria, bullae, maculopapular lesions and ulcerations**"],
          ["**Trigger**","Exposure to sunlight incites or accentuates the erythema"],
          ["**Epidermis**","**Vacuolar degeneration**"],
          ["**Vessels**","**Vasculitis with fibrinoid necrosis** may be prominent"],
          ["**Immunofluorescence**","Deposition of immunoglobulin and complement along the dermoepidermal junction, the lupus band"]
        ]},
        {t:"figure", slot:"m6.2-f20", label:"Figure No. 20", caption:"SLE in the skin: histology above, immunofluorescence below", describes:"Two stacked panels. Panel A is an H&E section of skin showing liquefactive degeneration of the basal layer of the epidermis and oedema at the dermoepidermal junction. Panel B is an immunofluorescence micrograph of the same site showing a continuous bright green band of immunoglobulin deposited along the dermoepidermal junction."},
        {t:"head", text:"Cardiovascular system"},
        {t:"prose", text:"SLE can cause damage to any layer of the heart. Two lesions are named."},
        {t:"table", title:"Table · Cardiac lesions", head:["Lesion","Detail"], rows:[
          ["**Valvular abnormalities** (mitral or aortic) {BK}","**Stenosis or regurgitation**, manifesting as **diffuse leaflet thickening leading to dysfunction**"],
          ["**Nonbacterial verrucous endocarditis (Libman-Sacks endocarditis)**","A **valvular endocarditis** with sterile vegetations in the valve leaflets, `1` to `3` mm warty deposits {BK}"]
        ]},
        {t:"table", title:"Table · Telling the three endocarditis vegetations apart {BK}", head:["Disease","Vegetations"], rows:[
          ["**SLE (Libman-Sacks)**","**Sterile**, `1` to `3` mm, **warty**, and classically on **either surface** of the leaflet"],
          ["**Infective endocarditis**","**Larger**"],
          ["**Rheumatic heart disease**","Smaller and more confined to the lines of closure of the leaflets"]
        ]},
        {t:"figure", slot:"m6.2-f21", label:"Figure No. 21", caption:"Libman-Sacks endocarditis of the mitral valve in lupus erythematosus", describes:"A gross photograph of an opened heart showing the mitral valve; small warty vegetations are attached to the margin of the thickened valve leaflet and are indicated by arrows."},
        {t:"head", text:"Joints, CNS, spleen, lungs and other organs"},
        {t:"table", title:"Table · The remaining organ systems", head:["Organ","Finding","Point to hold"], rows:[
          ["**Joints**","**Nonerosive synovitis with little deformity**","Contrast with **rheumatoid arthritis**, where **deformity can be seen** and joints become deviated to the ulnar or radial side"],
          ["**CNS**","**No clear morphologic abnormalities** and **no abnormalities in neurons and astrocytes**","Clinical features are a result of ongoing inflammation by **microglia and macrophages**, and those lead to the CNS manifestations"],
          ["**Spleen**","**Splenomegaly**, **capsular thickening** and **follicular hyperplasia**","The central penicilliary arteries show concentric intimal and smooth muscle hyperplasia, giving **onion-skin lesions** {BK}"],
          ["**Lungs**","**Pleuritis and pleural effusions** in almost **`50`%** of patients","In some cases there is **chronic interstitial fibrosis** and **secondary pulmonary hypertension**, the latter being a result of the interstitial fibrosis"],
          ["**Other organs and tissues** {BK}","LE cells or hematoxylin bodies in the bone marrow","**Lymph nodes may be enlarged** due to **hyperplastic germinal centers**"]
        ]}
      ]
    },
    {
      id: "m6.2-s11",
      title: "XI. The Other Types of Lupus",
      blocks: [
        {t:"prose", text:"Besides full systemic disease there are subforms of lupus erythematosus that are much more localized. The way to keep them apart is by how much skin, how much systemic disease, and which antibody."},
        {t:"head", text:"Chronic discoid lupus erythematosus"},
        {t:"table", title:"Table · Chronic discoid lupus erythematosus", head:["Feature","Detail"], rows:[
          ["**Distribution**","Skin manifestations of SLE but rare systemic manifestations, it **rarely manifests in other organs**, and is **mostly cutaneous**"],
          ["**Lesion**","**Skin plaques** with varying degrees of edema, erythema, scaliness, follicular plugging and skin atrophy, **surrounded by an elevated erythematous border**"],
          ["**Serology**","**Positive generic ANAs**; **negative anti-dsDNA**. Because anti-dsDNA is specific for systemic lupus erythematosus, its absence shows that systemic manifestations are rare in this condition"],
          ["**Immunofluorescence**","Ig and C3 deposition at the dermoepidermal junction, which explains why they have cutaneous manifestations"],
          ["**Progression**","`5` to `10`% develop systemic disease after many years"]
        ]},
        {t:"figure", slot:"m6.2-f22", label:"Figure No. 22", caption:"Chronic discoid lupus erythematosus", describes:"Clinical photographs of the face showing well-demarcated erythematous plaques with scale, follicular plugging and central atrophy, each bordered by a raised erythematous rim."},
        {t:"head", text:"Subacute cutaneous lupus erythematosus"},
        {t:"table", title:"Table · Subacute cutaneous lupus erythematosus", head:["Feature","Detail"], rows:[
          ["**Position on the spectrum**","**Intermediate between SLE and chronic discoid lupus**"],
          ["**Skin**","**Predominant skin involvement**; the rash is **widespread, superficial and non-scarring**"],
          ["**Systemic disease**","**Mild systemic symptoms consistent with SLE**"],
          ["**Markers**","**Positive anti-SSA** and the **HLA-DR3 phenotype**"],
          ["**Course**","May be seen as an early stage of SLE {OT}"]
        ]},
        {t:"head", text:"Drug-induced lupus erythematosus {MK}"},
        {t:"table", title:"Table · Drug-induced lupus erythematosus", head:["Feature","Detail"], rows:[
          ["**Induced by**","Hydralazine, procainamide, isoniazid and D-penicillamine, which have a **high association** with such production of lupus erythematosus; also **anti-TNF therapy**"],
          ["**Serology in exposed patients**","Many develop ANAs but only a subset manifest clinical symptoms"],
          ["**Organs spared**","**Renal and CNS involvement are uncommon**"],
          ["**The defining antibody**","**Positive anti-histone antibodies**"]
        ]},
        {t:"note", label:"The one-line discriminator", text:"Anti-histone is to drug-induced lupus what anti-dsDNA is to systemic lupus. If a lupus-like syndrome has anti-histone antibodies, a normal kidney and a normal CNS, look at the drug chart."}
      ]
    },
/* M6.2 part f: sections XII (Sjogren), XIII (systemic sclerosis), XIV (myositis, MCTD, PAN, IgG4-RD) */
    {
      id: "m6.2-s12",
      title: "XII. Sjogren Syndrome",
      blocks: [
        {t:"prose", text:"**Sjogren syndrome** is a **chronic disease** defined by two dry symptoms: **dry eyes (keratoconjunctivitis sicca)** and **dry mouth (xerostomia)**. It is **relatively rare**, and the lesion is immunologically mediated destruction of the lacrimal and salivary glands."},
        {t:"table", title:"Table · Primary versus secondary Sjogren {OT}", head:["Form","Definition","Note"], rows:[
          ["**Primary**","An **isolated disorder** {OT}","Sjogren alone"],
          ["**Secondary**","**In association with another autoimmune disease** {OT}","**The most common association is rheumatoid arthritis** {OT}"]
        ]},
        {t:"head", text:"Pathogenesis"},
        {t:"prose", text:"The infiltrate is driven by activated CD4+ helper T cells and some B cells, including plasma cells. These are the mediators of inflammation doing the destruction of the lacrimal and salivary glands. One consequence of that heavy B-cell drive matters clinically: there is a **high risk of developing marginal B-zone lymphoma** {OT}."},
        {t:"table", title:"Table · The Sjogren autoantibodies", head:["Antibody","Target","Immunofluorescence"], rows:[
          ["**SS-A (Ro)**","A **ribonucleoprotein antigen**","**Speckled**"],
          ["**SS-B (La)**","A **ribonucleoprotein antigen**","**Speckled**"]
        ]},
        {t:"prose", text:"Sjogren syndrome-like diseases are also seen as a secondary form {OT} in three infections: **human T-lymphotropic virus**, **HIV** and **hepatitis C**."},
        {t:"head", text:"Clinical features"},
        {t:"table", title:"Table · Clinical features of Sjogren syndrome", head:["Site","Features"], rows:[
          ["**Peak incidence**","Females between `50` and `60` years of age"],
          ["**Eyes**","**Blurring of vision, burning and itching**, and thick secretions accumulate in the conjunctival sac"],
          ["**Mouth**","**Difficulty swallowing solid foods**, altered **ability to taste**, cracks and fissures in the mouth, and dryness of the buccal mucosa"],
          ["**Glands and airway**","Parotid gland enlarged; dryness of the nasal mucosa, **epistaxis**, **recurrent bronchitis** and **pneumonitis**"],
          ["**Elsewhere**","**Synovitis** (joint symptoms), **diffuse pulmonary fibrosis** and **peripheral neuropathy**"]
        ]},
        {t:"note", label:"Mikulicz syndrome {OT}", text:"The trans defines it as lacrimal and salivary gland enlargement from any cause. It is a description, not a diagnosis, so finding it sends you looking for the cause rather than ending the workup."},
        {t:"figure", slot:"m6.2-f24", label:"Figure No. 24", caption:"Clinical and histopathologic features of Sjogren syndrome", describes:"Paired panels. The clinical photograph shows marked enlargement of the parotid region of the face from destruction and inflammation of the salivary and parotid glands. The adjacent histology micrograph shows a salivary or lacrimal gland whose acini are replaced by a dense infiltrate of lymphocytes and plasma cells, the T-cell mediated destruction described in the trans."},
        {t:"figure", slot:"m6.2-f23", label:"Figure No. 23", caption:"Anti-centromere immunofluorescence, seen in limited scleroderma and in Sjogren", describes:"An immunofluorescence micrograph of nuclei each showing a small number of discrete bright green dots corresponding to centromeres, distinct from the finer speckling of anti-ribonucleoprotein antibodies."}
      ]
    },
    {
      id: "m6.2-s13",
      title: "XIII. Systemic Sclerosis (Scleroderma)",
      blocks: [
        {t:"prose", text:"**Systemic sclerosis**, commonly called **scleroderma**, is a chronic inflammation thought to be the result of autoimmunity whose end result is fibrosis in the skin and multiple organs. The functional consequence is the one to carry: mobility and function of the organs are affected due to the fibrosis."},
        {t:"table", title:"Table · The three strands of systemic sclerosis", head:["Element","What happens"], rows:[
          ["**Widespread damage to small blood vessels**","**Intimal proliferation** and **narrowing of the microvasculature**"],
          ["**Progressive interstitial and perivascular fibrosis**","In the **skin and multiple organs**"],
          ["**Autoimmunity**","**CD4+ T cells** with overproduction of TGF-beta and IL-13, leading to **fibrosis**"]
        ]},
        {t:"prose", text:"The cause of systemic sclerosis is not known. The fibrotic limb is driven by **activated macrophages**, **fibrogenic cytokines** and **hyperresponsiveness of fibroblasts**. It **most commonly affects the skin**, and also the gastrointestinal tract, kidneys, heart, muscles and lungs."},
        {t:"head", text:"The two categories {MK}"},
        {t:"table", title:"Table · Limited versus diffuse scleroderma {MK}", head:["","Limited scleroderma","Diffuse scleroderma"], rows:[
          ["**Skin**","**Confined to fingers, forearms and face**","**Widespread skin involvement at onset**"],
          ["**Course**","**Visceral involvement occurs late**","**Rapid progression and early visceral involvement**"],
          ["**Named presentation**","**CREST syndrome**","No eponym; defined by extent and speed"],
          ["**Autoantibody**","**Anti-centromere antibody**, `20` to `30`%","**DNA topoisomerase I (anti-Scl 70)**, `10` to `20`%"]
        ]},
        {t:"checks", label:"Mnemonic", title:"CREST SYNDROME {MK}", tone:"accent", style:"letters", items:[
          {t:"C · Calcinosis", sub:"Subcutaneous calcium deposits, often over the fingers"},
          {t:"R · Raynaud phenomenon", sub:"Episodic digital vasospasm, usually the earliest feature"},
          {t:"E · Esophageal dysmotility", sub:"From atrophy and fibrous replacement of the muscularis"},
          {t:"S · Sclerodactyly", sub:"Tight, bound-down skin of the fingers"},
          {t:"T · Telangiectasia", sub:"Dilated superficial vessels on skin and mucosa"}
        ]},
        {t:"figure", slot:"m6.2-f29", label:"Figure No. 29", caption:"CREST syndrome, the limited form of scleroderma", describes:"A five-row graphic, one row per letter of CREST, each pairing the letter and its term with a small illustration: calcinosis shown as nodules under the skin, Raynaud phenomenon as colour change in the fingers, esophageal dysfunction as a narrowed oesophagus, sclerodactyly as tightened clawed fingers and telangiectasia as dilated vessels on the lips and face."},
        {t:"head", text:"Manifestations by organ"},
        {t:"prose", text:"Virtually all organs may be involved in systemic sclerosis. Prominent changes occur in the skin, alimentary tract, musculoskeletal system and kidney, and lesions are often present in the blood vessels, heart, lungs and peripheral nerves {BK}."},
        {t:"table", title:"Table · Organ manifestations of systemic sclerosis", head:["Organ","Findings"], rows:[
          ["**Skin**","Diffuse sclerotic atrophy of the skin which begins at the distal portions of the extremities, for example the fingers; **hyalinized thickening of capillaries and small arteries**; **fibrosis of the dermis**; cutaneous ulcerations due to loss of blood supply, so that **autoamputation can happen**"],
          ["**Gastrointestinal tract**","`90`% of patients have gastrointestinal manifestations. The **lower two-thirds of the esophagus** shows **rubberhose-like inflexibility**. Microscopically the muscularis layer shows progressive atrophy and collagenous fibrous replacement, and **loss of villi** from the same process leads to **malabsorption**"],
          ["**Musculoskeletal system**","**Synovitis** with synovial hypertrophy and hyperplasia, going on to fibrosis in the chronic stage; **usually no joint destruction**; **inflammatory myositis in `10`%**"],
          ["**Kidneys**","**Prominent vascular lesions.** **Thickening of interlobular arteries** by **concentric intimal cell proliferation**, which is **not always associated with hypertension**. Hypertension occurs in `30`% of patients, due to that thickening, and may progress into kidney failure, which overall accounts for about `50`% of deaths from systemic sclerosis"],
          ["**Lungs** {OT}","**Interstitial fibrosis and pulmonary hypertension**"],
          ["**Heart** {OT}","**Pericarditis with effusion** and **myocardial fibrosis**, but **usually no clinical impairment**"]
        ]},
        {t:"figure", slot:"m6.2-f25", label:"Figure No. 25", caption:"Histopathologic features in the skin: normal versus systemic sclerosis", describes:"Two side-by-side H&E sections of skin. Panel A is normal skin with a loose dermis containing hair follicles and other appendages. Panel B is a skin biopsy from a patient with systemic sclerosis showing extensive deposition of dense collagen in the dermis with virtual absence of appendages and a focus of inflammation marked by an arrow."},
        {t:"figure", slot:"m6.2-f26", label:"Figure No. 26", caption:"Patient with scleroderma", describes:"A clinical photograph of a patient's face showing taut, shiny skin, loss of normal facial creases and a narrowed oral aperture; the trans notes that the opening of the patient's mouth is also affected."},
        {t:"figure", slot:"m6.2-f27", label:"Figure No. 27", caption:"Cutaneous ulcerations in systemic sclerosis", describes:"A clinical photograph of the hands in which extensive subcutaneous fibrosis has virtually immobilized the fingers, creating a clawlike flexion deformity, with ulcerated skin over the fingertips where loss of blood supply has led to cutaneous ulcerations."},
        {t:"head", text:"Clinical features and autoantibodies"},
        {t:"table", title:"Table · Clinical profile", head:["Feature","Detail"], rows:[
          ["**Age and sex**","**`50` to `60` years old**, **`3` to `1` female to male**"],
          ["**Ancestry**","**African descent**"],
          ["**Leading cause of death**","**Pulmonary disease**, because of the **interstitial fibrosis**"],
          ["**Autoantibody, diffuse form**","**DNA topoisomerase I (anti-Scl 70)**, `10` to `20`%"],
          ["**Autoantibody, limited form**","**Anti-centromere antibody**, `20` to `30`%"]
        ]},
        {t:"figure", slot:"m6.2-f28", label:"Figure No. 28", caption:"Immunofluorescence pattern: anti-centromere, in limited scleroderma and Sjogren", describes:"An immunofluorescence micrograph of nuclei showing the discrete punctate centromeric dots characteristic of anti-centromere antibodies."},
        {t:"table", title:"Table · Autoantibodies in systemic sclerosis, with per cent positive and disease features {OT}", head:["Autoantibody","Per cent positive","Associated with"], rows:[
          ["**DNA topoisomerase I**","**`30` to `70`**","**Diffuse skin disease**, **lung disease**; **specific for systemic sclerosis**"],
          ["**Centromeric proteins (CENPs) A, B, C**","**`20` to `40`**","**Limited skin disease**, **ischemic digital loss**, **pulmonary hypertension**"],
          ["**RNA polymerase III**","**`15` to `20`**","**Acute onset**, **scleroderma renal crisis**, **cancer**"]
        ]}
      ]
    },
    {
      id: "m6.2-s14",
      title: "XIV. Myositis, Mixed Connective Tissue Disease, Polyarteritis Nodosa and IgG4-Related Disease",
      blocks: [
        {t:"head", text:"Inflammatory myositis"},
        {t:"prose", text:"**Uncommon.** It is an **immunologically mediated inflammation of the muscles**, **mainly skeletal muscle**. The trans names **three types**, and Dr. Layson marks them as good to know, to be discussed further in another lecture."},
        {t:"key", label:"The three inflammatory myositides", items:[
          "**Polymyositis**",
          "**Dermatomyositis**",
          "**Inclusion body myositis**"
        ]},
        {t:"head", text:"Mixed connective tissue disease"},
        {t:"table", title:"Table · Mixed connective tissue disease", head:["Feature","Detail"], rows:[
          ["**Definition**","Clinical features overlap with those of SLE, systemic sclerosis and autoimmune myositis"],
          ["**The defining serology**","**High titers of antibodies to U1-ribonucleoprotein**"],
          ["**Typical findings**","**Synovitis of the fingers**, **Raynaud phenomenon**, **myositis** and **renal involvement**"],
          ["**Course**","The disease may over time evolve into SLE or systemic sclerosis. It is **initially localized**, but later on a small percentage of patients may progress to systemic forms of autoimmune disease"]
        ]},
        {t:"head", text:"Polyarteritis nodosa {OT}"},
        {t:"prose", text:"Listed in the trans but **not discussed by Doc**: an immunologically mediated necrotizing inflammation of the blood vessel walls, and a **noninfectious vasculitis**."},
        {t:"head", text:"IgG4-related disease"},
        {t:"prose", text:"A **constellation of disorders** defined by what the tissue looks like rather than by which organ is hit."},
        {t:"table", title:"Table · IgG4-related disease", head:["Feature","Detail"], rows:[
          ["**Tissue infiltrate**","Dominated by IgG4-antibody producing plasma cells and lymphocytes (T cells)"],
          ["**Stromal change**","**Fibrosis**"],
          ["**Vascular change**","**Obliterative phlebitis**"],
          ["**Serology**","**Increased serum IgG4**"],
          ["**Distribution**","**Affects virtually all organ systems**"],
          ["**Demographics**","**Most often affects middle-aged and older men**"]
        ]},
        {t:"figure", slot:"m6.2-f30", label:"Figure No. 30", caption:"IgG4-related disease: representative lesions {BK}", describes:"Four panels. Panel A is a gross cross section of a bile duct showing a grayish-white area of sclerosing cholangitis with luminal narrowing of the vessels due to fibrosis. Panel B is a histology section of the sclerotic area of the bile duct showing storiform, cartwheel-patterned fibrosis. Panel C is a submandibular gland with infiltrates of lymphocytes and plasma cells and whorls of fibrosis. Panel D is a section of an involved lacrimal gland stained with an antibody against IgG4, showing large numbers of brown-stained IgG4-producing plasma cells. Robbins 11th edition page 198."},
        {t:"figure", slot:"m6.2-t3", label:"Table No. 3", caption:"Autoantibodies in systemic autoimmune diseases, the consolidated table {BK}", describes:"A table listing, for each systemic autoimmune disease, the specificity of the autoantibody, the per cent positive and the disease features it is associated with; it covers systemic lupus erythematosus, systemic sclerosis, Sjogren syndrome, mixed connective tissue disease and rheumatoid arthritis."}
      ]
    },
/* M6.2 part g: sections XV, XVI, XVII (transplant rejection) */
    {
      id: "m6.2-s15",
      title: "XV. Rejection of Tissue Transplants: Recognition and Hyperacute Rejection",
      blocks: [
        {t:"prose", text:"The organising sentence: T lymphocytes and antibodies produced against graft antigens react against and destroy tissue grafts. The trans then works through recognition of graft alloantigen by T and B lymphocytes {OT}, the **patterns and mechanisms of rejection** {OT}, and the **methods of increasing graft survival**."},
        {t:"table", title:"Table · The kinds of graft {OT}", head:["Term","Definition","Example"], rows:[
          ["**Allograft**","**Same species**","Human kidney into a human recipient"],
          ["**Xenograft**","**One species to another**","Heart of a pig transplanted to a human"]
        ]},
        {t:"head", text:"Recognition of graft alloantigens"},
        {t:"prose", text:"The recipient recognises **HLA alleles**, specifically **donor HLA antigens foreign to the recipient**. That recognition activates two populations: **CD8+ T cells, which develop into CTLs**, and CD4+ T cells, which become cytokine-producing effector cells, mainly Th1 cells. These activations attack the transplanted organ."},
        {t:"case", kind:"question", label:"Doc Layson", prompt:"How do you minimise this recognition?", answer:"You need to have a match, that is why you have **tissue typing**, so that the **donor and recipient should match**."},
        {t:"table", title:"Table · Direct versus indirect allorecognition {OT}", head:["","Direct allorecognition","Indirect allorecognition"], rows:[
          ["**Who presents the antigen**","The **donor's own cells** present it","The **recipient's APC** presents it"],
          ["**What the recipient T cell sees**","The **intact donor MHC protein** on the donor cell","A **peptide from the donor** carried on recipient MHC, the donor MHC protein is picked up by the recipient APC and presented to its own recipient T cell"],
          ["**Which rejection it drives**","Important in the development of acute transplant rejection, particularly acute T-cell mediated rejection","**Important in the development of chronic rejection**"]
        ]},
        {t:"figure", slot:"m6.2-f30c", label:"Diagram from the Batch 2028 box", caption:"Direct and indirect allorecognition side by side {OT}", describes:"A two-column schematic. On the left, direct allorecognition: a donor endothelial cell bearing donor MHC class I or II and donor alloantigen is engaged by a recipient T-cell receptor, and the box below reads T-cell activated by intact donor MHC proteins. On the right, indirect allorecognition: a recipient antigen-presenting cell bearing recipient MHC displays a donor alloantigen peptide to a recipient T-cell receptor, and the box below reads T-cell activated by peptide from donor MHC proteins."},
        {t:"head", text:"Hyperacute rejection"},
        {t:"table", title:"Table · Hyperacute rejection", head:["Feature","Detail"], rows:[
          ["**Mechanism**","Preformed antibodies specific for antigens on graft endothelial cells, causing endothelial injury, thrombosis and ischemic necrosis of the graft"],
          ["**Timing**","**Minutes to hours** upon transplantation, and in transfusion reactions, which are antibody-mediated. Since they are preformed, they are ready to attack, that is why it is hyperacute"],
          ["**Gross appearance (kidney)**","The kidney **rapidly becomes cyanotic, mottled and anuric**"],
          ["**Vessels**","**Arterioles and arteries are affected**; they show acute fibrinoid necrosis with narrowing or complete occlusion of the lumen by thrombi"]
        ]},
        {t:"table", title:"Table · Where the preformed antibodies came from, and why this is now rare {OT}", head:["Point","Detail"], rows:[
          ["**Natural antibodies**","**Natural IgM against blood group antigens**"],
          ["**Sensitising events**","Anti-MHC antibodies produced from prior exposure: blood transfusion, pregnancy, or previous transplant"],
          ["**What they do on contact**","Right after transplantation they bind to graft endothelium and activate complement, causing **endothelial damage**, **thrombosis** and **ischemic necrosis of the graft**"],
          ["**Why it is rare today**","Donors and recipients are matched for blood type, and recipients are tested for donor-specific antibodies by crossmatch"],
          ["**Kidney findings**","**Cyanosis and mottling**; the cut surface is markedly swollen and grossly hemorrhagic; there are formations of platelet, fibrin and thrombi within the glomerulus"]
        ]},
        {t:"figure", slot:"m6.2-f30b", label:"Figure No. 30 (second)", caption:"Deposition of antibody on endothelium and activation of complement causes thrombosis", describes:"A schematic of a blood vessel in hyperacute rejection. On the left, alloantigen such as blood group antigen sits on the endothelial cell and circulating alloantigen-specific antibody binds to it; on the right, the labelled consequence is complement activation, endothelial damage, inflammation and thrombosis, with the lumen filled by thrombus. The trans numbers this figure 30, the same number it gives the IgG4-related disease figure, so it is labelled second here."},
        {t:"figure", slot:"m6.2-f31", label:"Figure No. 31", caption:"Kidney allograft showing platelet fibrin thrombi and severe injury in a glomerulus", describes:"A histology micrograph of a glomerulus whose capillary loops are distended and occluded by pink fibrin and platelet thrombi, with loss of normal tuft architecture and surrounding tubular injury."}
      ]
    },
    {
      id: "m6.2-s16",
      title: "XVI. Acute Rejection: Cellular and Antibody-Mediated",
      blocks: [
        {t:"prose", text:"Acute rejection is mediated by T cells and antibodies that react against alloantigens in the graft. It splits into two patterns by which arm does the damage."},
        {t:"head", text:"Acute cellular rejection (T-cell mediated)"},
        {t:"table", title:"Table · Acute cellular rejection", head:["Cell","What it does"], rows:[
          ["**CD8+ or cytotoxic T lymphocytes (CTLs)**","**Mediate to destroy the graft** directly"],
          ["**CD4+ cells**","Produce cytokines and recruit macrophages and neutrophils that cause inflammation"]
        ]},
        {t:"figure", slot:"m6.2-f32", label:"Figure No. 32", caption:"Acute T cell-mediated rejection", describes:"A schematic labelled A. Alloantigen-specific CD8+ and CD4+ T cells are shown at the top. The CD8+ cell performs direct killing of parenchymal cells on the left; the CD4+ cell, activated by an APC presenting graft antigens, releases cytokines that recruit macrophages and neutrophils on the right. Both limbs converge on a box reading parenchymal cell damage and interstitial inflammation."},
        {t:"table", title:"Table · The histologic patterns of acute cellular rejection {OT}", head:["Pattern","Banff type","Appearance"], rows:[
          ["**Tubulointerstitial pattern (tubulitis)**","**Type 1**","CD4+ and CD8+ T lymphocytic inflammation of the interstitium and tubule"],
          ["**Vascular pattern**","**Type 2**","**Inflammation of vessels**, there are inflammatory cells within or in the vessel wall"],
          ["**Vascular pattern, severe**","**Type 3**","**Necrosis of vessel walls**"]
        ]},
        {t:"figure", slot:"m6.2-f33", label:"Figure No. 33", caption:"Acute cellular rejection of a kidney graft (tubulitis)", describes:"A histology micrograph in which mononuclear inflammatory cells have crossed the tubular basement membrane and lie between the tubular epithelial cells, with an arrow marking a lymphocyte within the tubular epithelium and a dense interstitial infiltrate around it."},
        {t:"figure", slot:"m6.2-f34", label:"Figure No. 34", caption:"Vascular pattern: an arteriole with inflammatory cells attacking and undermining the endothelium (endotheliitis)", describes:"A histology micrograph of a small artery cut longitudinally in which lymphocytes have accumulated beneath the endothelial lining and lifted it from the vessel wall, with an arrow pointing to the subendothelial infiltrate."},
        {t:"head", text:"Acute antibody-mediated rejection (B-cell mediated)"},
        {t:"table", title:"Table · Acute antibody-mediated rejection", head:["Feature","Detail"], rows:[
          ["**Other name**","**Vascular or humoral rejection**"],
          ["**Mechanism**","Antibodies bind to vascular endothelium and activate complement via the classical pathway. The resultant inflammation and endothelial damage cause graft failure {OT}"],
          ["**Where the damage is**","**Damage to glomeruli and peritubular capillaries (capillaritis)** {OT}"],
          ["**Vessels**","**Focal thrombosis of small vessels** {OT}"]
        ]},
        {t:"figure", slot:"m6.2-f35", label:"Figure No. 35", caption:"Acute antibody-mediated (humoral) rejection", describes:"A schematic labelled A showing a blood vessel in which alloreactive antibody binds the endothelial cell and activates complement, and on the right the resulting lesion is labelled endotheliitis, with the lumen partly filled by inflammatory cells and fibrin."},
        {t:"figure", slot:"m6.2-f36", label:"Figure No. 36", caption:"Light micrograph showing inflammation (capillaritis) in peritubular capillaries in a kidney graft", describes:"A histology micrograph in which arrows indicate peritubular capillaries distended by mononuclear inflammatory cells lying between renal tubules."},
        {t:"figure", slot:"m6.2-f37", label:"Figure No. 37", caption:"Immunoperoxidase stain shows C4d deposition in peritubular capillaries and a glomerulus", describes:"An immunoperoxidase-stained section in which brown reaction product outlines the peritubular capillaries and the glomerular capillary loops, marking complement split product C4d deposition."},
        {t:"note", label:"Why C4d is the stain that settles it", text:"C4d is a split product left behind when the classical complement pathway is activated on endothelium, and it binds covalently, so it stays after the antibody has gone. Brown C4d lining peritubular capillaries is therefore the footprint of antibody-mediated rejection even when no antibody is still visible."}
      ]
    },
    {
      id: "m6.2-s17",
      title: "XVII. Chronic Rejection, Graft Survival and the Cost of Immunosuppression",
      blocks: [
        {t:"table", title:"Table · Chronic rejection", head:["Feature","Detail"], rows:[
          ["**Tempo**","**Indolent**, **over months or years**"],
          ["**Functional result**","**Progressive loss of graft function**"],
          ["**Structural lesion**","**Interstitial fibrosis** and **narrowing of graft blood vessels (graft arteriosclerosis)**"],
          ["**Mechanism**","T cells that react against graft alloantigens and secrete cytokines, which stimulate the proliferation and activities of fibroblasts and vascular smooth muscle cells in the graft. **Alloantibodies also contribute**"],
          ["**Why kidney is the model** {BK}","Prototypes of transplant rejection are done in kidneys because it is the most common solid organ involved in solid organ transplant"]
        ]},
        {t:"figure", slot:"m6.2-f38", label:"Figure No. 38", caption:"Chronic rejection", describes:"A schematic labelled A of a blood vessel in chronic rejection: antibody binds to endothelial antigens and an APC presenting graft antigens activates an alloantigen-specific CD4+ T cell, whose cytokines act on vascular smooth muscle; the box on the right reads chronic inflammatory reaction in vessel wall, intimal smooth muscle proliferation and vessel occlusion, and the vessel drawn beside it has a thickened wall and a narrowed lumen."},
        {t:"figure", slot:"m6.2-f39", label:"Figure No. 39", caption:"Graft arteriosclerosis in a cardiac transplant", describes:"A histology micrograph of an artery whose intima is greatly expanded by concentric layers of smooth muscle and matrix, reducing the lumen to a small central channel, with the original media and elastic lamina still visible at the periphery."},
        {t:"figure", slot:"m6.2-f40", label:"Figure No. 40", caption:"Transplant glomerulopathy", describes:"A histology micrograph of a glomerulus showing inflammatory cells within the capillary loops, accumulation of mesangial matrix and thickened capillary walls with a double contour."},
        {t:"figure", slot:"m6.2-f41", label:"Figure No. 41", caption:"Interstitial fibrosis and tubular atrophy (Masson trichrome stain)", describes:"A Masson trichrome-stained section in which blue-staining collagen fills the interstitium around shrunken atrophic tubules marked by an asterisk, with a focus of lymphocytes; normal tubules stained red are visible at the upper right for comparison."},
        {t:"table", title:"Table · What the two chronic lesions look like {OT}", head:["Lesion","Description"], rows:[
          ["Graft arteriosclerosis with duplication of basement membrane (PAS)","Chronically rejecting kidney grafts show glomerulopathy, with duplication of the basement membrane, likely secondary to chronic endothelial injury. The glomerulus shows **inflammatory cells within the capillary loops (glomerulitis)**, **accumulation of mesangial matrix** and **duplication of the capillary basement membrane**"],
          ["**Interstitial fibrosis and tubular atrophy (Masson trichrome)**","**Normal** tubules at the **upper right**; **atrophy** marked by an **asterisk**, where **tubules have atrophied** and the field presents with fibrosis and lymphocytes"]
        ]},
        {t:"head", text:"Methods of increasing graft survival"},
        {t:"table", title:"Table · The four approaches", head:["Method","Detail"], rows:[
          ["**HLA matching between donor and recipient**","Match **HLA-A, HLA-B and HLA-DR**, with **at least 6-antigen matching**. HLA matching is very important in kidney transplants, but usually not required for liver, heart or lung transplants, where factors like anatomy, illness severity and storage time are prioritized"],
          ["**Immunosuppressive therapy**","**Steroids** reduce inflammation; **mycophenolate mofetil** inhibits lymphocyte proliferation; **tacrolimus** is an **inhibitor of calcineurin**, which is responsible for T-cell responses"],
          ["T and B cell depleting antibodies and pooled IVIG","**Suppresses inflammation by unknown mechanisms**"],
          ["**Plasmapheresis**","**For severe antibody-mediated rejection**, it removes the circulating antibody itself"]
        ]},
        {t:"head", text:"Consequences of immunosuppression"},
        {t:"prose", text:"Suppressing rejection suppresses tumour and viral surveillance too, so the price is paid in infection and cancer."},
        {t:"table", title:"Table · What immunosuppression costs", head:["Complication","Detail"], rows:[
          ["**Reactivation of polyoma virus (BK polyoma)**","Can also cause rejection of the graft, so it both infects and threatens the organ"],
          ["**EBV-induced lymphomas**","Increased risk"],
          ["**HPV-induced squamous cell carcinomas**","Increased risk"],
          ["**Kaposi sarcoma**","Increased risk"]
        ]},
        {t:"figure", slot:"m6.2-f41b", label:"Figure in the Consequences of Immunosuppression box", caption:"Virally driven lesions in the immunosuppressed graft recipient", describes:"Two paired micrographs. The left panel is an H&E section showing a dense infiltrate of atypical lymphoid cells; the right panel is an immunostain in which numerous nuclei are labelled dark brown and marked SV40, identifying polyomavirus infection."}
      ]
    },
/* M6.2 part h: sections XVIII (HSC transplant and GVHD), XIX (primary immunodeficiency: innate) */
    {
      id: "m6.2-s18",
      title: "XVIII. Transplantation of Hematopoietic Stem Cells and GVHD",
      blocks: [
        {t:"table", title:"Table · Hematopoietic stem cell transplantation {OT}", head:["Point","Detail"], rows:[
          ["**Indications**","**Hematologic malignancies**, **bone marrow failure syndromes** and **inherited bone marrow disorders**"],
          ["**Source of the cells**","**Bone marrow**, **peripheral blood** or **umbilical cord blood** {OT}"],
          ["**Preparing the recipient**","The recipient is **irradiated or treated with chemotherapy**"],
          ["**Why that is done**","Dr. Layson: so that their stem cell niche in the bone marrow goes back to zero"],
          ["**What makes engraftment work**","Stem cell niches in the marrow within which the transplanted HSCs engraft, giving the transplanted cells a **survival and proliferative advantage**"]
        ]},
        {t:"head", text:"Graft-versus-host disease"},
        {t:"prose", text:"GVHD occurs when immunologically competent cells (donor HSCs) or their precursors are transplanted into an immunologically compromised recipient, and the transferred cells recognise alloantigens in the host and attack host tissues. Note the reversal: in solid organ rejection the host attacks the graft; here the graft attacks the host."},
        {t:"table", title:"Table · Acute versus chronic GVHD {MK}", head:["","Acute GVHD","Chronic GVHD"], rows:[
          ["**Effector cell**","**CD8+** {OT}, **cytotoxic T lymphocytes** {OT}","**CD4+** {OT}"],
          ["**Timing**","**Days to weeks**","Later, and prolonged"],
          ["**Target tissue**","Immune-mediated injury of the epithelial cells of the skin, bile ducts and intestines","Extensive cutaneous injury with destruction of skin appendages and fibrosis of the dermis"],
          ["**Histologic paradox**","Severe tissue injury but not heavily infiltrated by lymphocytes {OT}","Fibrosis dominates rather than infiltrate"],
          ["**Infection risk**","Present","Recurrent and life-threatening infections due to a depleted immune system {OT}"]
        ]},
        {t:"note", label:"Why acute GVHD looks emptier than it is", text:"A tissue can be destroyed by a small number of cytotoxic T cells because each CTL kills many targets and then moves on, and because the killing is by apoptosis, which produces little inflammation. That is why the trans stresses severe tissue injury but not heavily infiltrated by lymphocytes; a sparse infiltrate does not mean mild disease."},
        {t:"figure", slot:"m6.2-f42", label:"Figure No. 42", caption:"Acute GVHD involving the skin", describes:"A histology micrograph of skin in which arrows mark apoptotic keratinocytes within the epidermis, with vacuolar change at the dermoepidermal junction and only a sparse lymphocytic infiltrate in the papillary dermis."},
        {t:"figure", slot:"m6.2-f43", label:"Figure No. 43", caption:"Chronic GVHD involving the skin, showing epithelial cells being attacked by lymphocytes", describes:"A histology micrograph of skin showing a thinned epidermis with lymphocytes at the dermoepidermal junction and a dense band of pink dermal collagen beneath, the fibrosis of chronic disease, with loss of skin appendages."}
      ]
    },
    {
      id: "m6.2-s19",
      title: "XIX. Primary (Congenital) Immunodeficiency: Defects in Innate Immunity",
      blocks: [
        {t:"prose", text:"**Immunodeficiency diseases** are the other half of this module. **Primary (congenital) immunodeficiency** involves defects in innate immunity, **defects in adaptive immunity**, and immunodeficiencies associated with systemic diseases {OT}."},
        {t:"table", title:"Table · General features of primary immunodeficiency", head:["Feature","Detail"], rows:[
          ["**Cause**","Caused by single-gene defects; the modern name is **inborn errors of immunity**"],
          ["**Innate arm affected**","Genetic, inherited defects that affect the defense mechanisms of innate immunity: **phagocytes, NK cells, or complement**"],
          ["**Adaptive arm affected**","Humoral and/or cellular arms of adaptive immunity, mediated by **B and T lymphocytes**"],
          ["**When it shows**","**Manifests early**, in **neonates**, **infants** and **childhood**"],
          ["**Summary** {OT}","Primary immunodeficiencies are usually inherited defects that affect those mechanisms"]
        ]},
        {t:"key", label:"The five categories of innate defect", items:[
          "**Inherited defects in leukocyte adhesion**",
          "**Inherited defects in phagolysosome function**",
          "**Inherited defects in microbicidal activity**",
          "**Defects in TLR signaling**",
          "**Cytokine defects**"
        ]},
        {t:"figure", slot:"m6.2-t4", label:"Table No. 4", caption:"Defects in innate immunity, the consolidated table {MK}", describes:"A two-column table of disease against defect, in two bands. Under defects in leukocyte function: leukocyte adhesion deficiency 1, defective leukocyte adhesion because of mutations in the beta chain of CD11 and CD18 integrins; leukocyte adhesion deficiency 2, defective leukocyte adhesion because of mutations in fucosyl transferase required for synthesis of sialylated oligosaccharide, the receptor for selectins; Chediak-Higashi syndrome, decreased leukocyte functions because of mutations affecting protein involved in lysosomal membrane traffic; chronic granulomatous disease with decreased oxidative burst, X-linked from the phagocyte oxidase membrane component and autosomal recessive from the cytoplasmic components. Under defects in the complement system: C2 and C4 deficiency, defective classical pathway activation resulting in reduced resistance to infection and reduced clearance of immune complexes; C3 deficiency, defects in all complement functions; deficiency of complement regulatory proteins, excessive complement activation with clinical syndromes including angioedema and paroxysmal hemoglobinuria."},
        {t:"head", text:"Defects in leukocyte adhesion"},
        {t:"table", title:"Table · The two leukocyte adhesion deficiencies {MK}", head:["","LAD 1","LAD 2"], rows:[
          ["**Molecular defect**","Defects in the biosynthesis of beta-2 chain integrins shared by **LFA-1 and Mac-1**","**Absence of sialyl-Lewis X** due to **mutations of fucosyl transferase**"],
          ["**Step of adhesion lost**","**Firm adhesion**, which integrins mediate","**Rolling**, which selectin ligands mediate"],
          ["**Shared consequence**","Because of the lack of leukocyte adhesion, they cannot go to the site of inflammation","Because of the lack of leukocyte adhesion, they cannot go to the site of inflammation"]
        ]},
        {t:"figure", slot:"m6.2-f44", label:"Figure No. 44", caption:"Defects in leukocyte adhesion, mapped onto the adhesion cascade", describes:"A horizontal schematic of a leukocyte moving along an endothelial surface through the sequential steps capture, rolling, slow rolling, firm adhesion and transmigration, with chemoattractants shown above and below; a green bar labelled selectins spans the early steps and a second green bar labelled integrins spans the later ones, showing which molecules mediate which step."},
        {t:"head", text:"Defects in phagolysosome function: Chediak-Higashi syndrome"},
        {t:"table", title:"Table · Chediak-Higashi syndrome {MK}", head:["Feature","Detail"], rows:[
          ["**The cell you look for**","**Pointed cell: giant granules in leukocytes**"],
          ["**Core defect**","**Defect in fusion of phagosomes and lysosomes**, inherited **autosomal recessive**"],
          ["**Gene**","**LYST mutations**, a **cytosolic protein**, leading to **impaired lysosomal trafficking**"],
          ["**Blood**","**Neutropenia**, and giant granules in leukocytes that result from aberrant phagolysosome fusion"],
          ["**Other lineages affected**","Abnormalities in melanocytes, CNS and platelets: **melanocytes** leading to **albinism**, **CNS cells** giving **nerve defects**, and **platelets** causing **bleeding**"]
        ]},
        {t:"figure", slot:"m6.2-f45", label:"Figure No. 45", caption:"Chediak-Higashi syndrome", describes:"Two panels. The left is a clinical photograph of a child with pale, silvery hair and very light skin and irides, the partial albinism of the syndrome. The right is a blood film at high power in which a leukocyte contains several large coarse purple granules, arrowed, far bigger than normal granules, among surrounding red cells."},
        {t:"head", text:"Defects in microbicidal activity: chronic granulomatous disease"},
        {t:"table", title:"Table · Chronic granulomatous disease", head:["Feature","Detail"], rows:[
          ["**Defect**","Defect in genes encoding components of phagocyte oxidase, the phagolysosomal enzyme, **which generates superoxide**"],
          ["**Consequence**","**Impaired microbicidal activity**"],
          ["**X-linked form**","Defect in the **membrane component**"],
          ["**Autosomal recessive form**","Defect in the **cytoplasmic component**"]
        ]},
        {t:"head", text:"Deficiencies affecting the complement system"},
        {t:"table", title:"Table · Complement deficiencies and what each causes {MK}", head:["Deficiency","Position in the cascade","Clinical consequence"], rows:[
          ["**C2, C4**","**Early components of the classical pathway**","C2 deficiency is the most common complement protein deficiency. It ranges from no clinical manifestations to increased bacterial and viral infections"],
          ["**C3**","The central component","**Serious and pyogenic infections**, plus **immune-complex glomerulonephritis**"],
          ["**C5, 6, 7, 8, 9**","The **membrane attack complex**","**MAC deficiency** gives **recurrent Neisseria** infection"],
          ["**C1 inhibitor (C1 INH)**","A regulator, not an effector","**Hereditary angioedema**, through **increased bradykinin** {OT}"],
          ["**C1q**","Early classical pathway","**SLE-like autoimmune disease** {OT}"]
        ]},
        {t:"note", label:"Why losing a regulator and losing an effector feel so different", text:"C2, C3 and the MAC components are effectors: lose them and you cannot kill microbes, so you get infection. C1 inhibitor is a brake: lose it and the cascade runs unchecked, so you get swelling rather than infection. The trans's own cross-reference is worth following, since Doc points you back to the Defects in Innate Immunity table for the complement entries."},
        {t:"head", text:"Defects in TLR signaling {OT}"},
        {t:"table", title:"Table · TLR signaling defects {OT}", head:["Defect","What the molecule does","Clinical result"], rows:[
          ["**TLR3 defect**","**A receptor for viral RNA**","**Recurrent herpes simplex encephalitis**"],
          ["**Defects in MyD88**","The **signaling molecule of TLR**","**Destructive bacterial pneumonias**"]
        ]}
      ]
    },
/* M6.2 part i: section XX (defects in adaptive immunity) */
    {
      id: "m6.2-s20",
      title: "XX. Primary Immunodeficiency: Defects in Adaptive Immunity",
      blocks: [
        {t:"prose", text:"These immunodeficiencies result from abnormalities in lymphocyte maturation or activation. The trans's roll-call is **X-linked agammaglobulinemia**, **hyper-IgM syndrome**, **DiGeorge syndrome**, X-linked severe combined immune deficiency and **common variable immunodeficiency**."},
        {t:"figure", slot:"m6.2-f46", label:"Figure No. 46", caption:"Primary immune deficiency diseases, mapped onto lymphocyte maturation {BK}", describes:"A schematic of B-cell development in the bone marrow along the lower half and T-cell development in the thymus along the upper half, with each named immunodeficiency placed at the maturation step it blocks: X-linked agammaglobulinemia at the pro-B to pre-B transition, severe combined immunodeficiency at the earliest lymphoid progenitor, DiGeorge syndrome at the thymus itself, hyper-IgM syndrome at class switching in the periphery and common variable immunodeficiency at the differentiation of B cells into plasma cells."},
        {t:"note", label:"Doc's instruction on this figure", text:"Doc Layson says this is from the book and asks you to study this section on primary immunodeficiencies, as these represent the principal pathways where primary deficiencies can occur during lymphocyte maturation. Reading the figure as a map of maturation steps is the fastest way to keep the diseases apart."},
        {t:"head", text:"Severe combined immunodeficiency (SCID)"},
        {t:"table", title:"Table · SCID in outline {MK}", head:["Feature","Detail"], rows:[
          ["**Arms affected**","**Both humoral and cell-mediated**"],
          ["**Presentation in infants**","Prominent thrush (oral candidiasis), extensive diaper rash and **failure to thrive**; a **morbilliform rash** develops"],
          ["**Why the rash**","Maternal T cells are transferred across the placenta and attack the fetus, which is **GVHD: graft-versus-host disease**"],
          ["**Infections**","Recurrent, severe infections with **Candida albicans**, **Pneumocystis jirovecii**, **Pseudomonas**, **cytomegalovirus**, **varicella** and a host of bacteria"],
          ["**Treatment**","Hematopoietic stem cell (HSC) transplantation and **gene therapy**; HSC transplantation is the mainstay of treatment"]
        ]},
        {t:"figure", slot:"m6.2-f47", label:"Figure No. 47", caption:"SCID manifestations", describes:"Three clinical photographs side by side, each labelled: a morbilliform rash over the trunk, an extensive erythematous diaper rash, and an open infant mouth coated with the white plaques of oral thrush."},
        {t:"table", title:"Table · The two main genetic forms of SCID {MK}", head:["","X-linked SCID","Autosomal recessive SCID"], rows:[
          ["**Frequency**","The most common, `50` to `60`% of cases; more common in boys than in girls","The remainder"],
          ["**Gene**","Mutation in the common gamma-chain subunit of cytokine receptors","Deficiency of the enzyme adenosine deaminase (ADA) is the most common cause"],
          ["**Mechanism**","**Defective IL-7 signaling**, so **antibody synthesis is defective**. IL-7 is required for the survival and proliferation of lymphoid progenitors, particularly T-cell precursors, so there is a profound defect in the earliest stages of lymphocyte development, especially T-cell development","Deficiency of the enzyme leads to accumulation of deoxyadenosine and its derivatives, for example deoxy-ATP, which are toxic to rapidly dividing immature lymphocytes, especially those of the T-cell lineage {BK}"],
          ["**NK cells**","IL-15 is important for the maturation and proliferation of NK cells, and because the common gamma chain is a component of the receptor for IL-15, these individuals often have a deficiency of NK cells as well","Variable"]
        ]},
        {t:"table", title:"Table · The less common causes of autosomal recessive SCID {BK}", head:["Gene or molecule","What it normally does","Why its loss causes SCID"], rows:[
          ["**Recombinase-activating genes (RAG)** and other components of the antigen receptor gene recombination machinery","Carry out somatic gene rearrangement","They prevent the somatic gene rearrangements that are essential for the assembly of TCR and Ig genes, which blocks the development of T and B cells"],
          ["**JAK3**","An intracellular kinase essential for signal transduction through cytokine receptors containing the common gamma chain","Mutations of JAK3 therefore have the same effects as mutations in the gamma-c chain"],
          ["**Signaling molecules**","**Kinases associated with the T-cell antigen receptor** and components of calcium channels required for entry of calcium and activation of many signaling pathways","Activation fails downstream of an intact receptor"]
        ]},
        {t:"table", title:"Table · The thymus in SCID", head:["Form","Thymic morphology"], rows:[
          ["**Both common forms** (gamma-c mutation and ADA deficiency)","The thymus is small and devoid of lymphoid cells, with lobules of undifferentiated epithelial cells resembling fetal thymus"],
          ["**ADA deficiency specifically**","**Remnants of Hassall's corpuscles can be found**"]
        ]},
        {t:"head", text:"X-linked agammaglobulinemia (Bruton agammaglobulinemia)"},
        {t:"table", title:"Table · X-linked agammaglobulinemia {MK}", head:["Feature","Detail"], rows:[
          ["**The block**","Failure of B-cell precursors (pro-B and pre-B cells) to mature"],
          ["**Laboratory and histology**","Absent or markedly decreased B cells; **absent plasma cells**; underdeveloped germinal centers of lymph nodes; **normal T-cell mediated reactions**"],
          ["**Gene**","**Mutations in Bruton tyrosine kinase (BTK)**, located at **Xq21.22** {BK}"],
          ["**Sex**","Boys are more affected than girls, the memory hook is **Boys = Bruton**"],
          ["**When it appears**","Does not become apparent until `6` months, because of the **transplacental migration of maternal immunoglobulin IgG**"],
          ["**Bacterial infections**","Recurrent bacterial infections of the respiratory tract with **H. influenzae**, **S. pneumoniae** and **S. aureus**"],
          ["**Protozoal infection**","**Giardia lamblia**, an intestinal protozoan normally resisted by secreted IgA, **causes persistent infections** in persons with this disorder {BK}"],
          ["**Viral infections**","**Echovirus**, **poliovirus** and **coxsackievirus**"],
          ["**Autoimmunity**","In **`30`%**, **arthritis and dermatomyositis** manifest"],
          ["**Treatment**","**IVIG therapy**, because of the lack of plasma cells producing the immunoglobulins"]
        ]},
        {t:"head", text:"DiGeorge syndrome (thymic hypoplasia)"},
        {t:"table", title:"Table · DiGeorge syndrome", head:["Feature","Detail"], rows:[
          ["**The immune defect**","Variable loss of T cell-mediated immunity, resulting from **hypoplasia or lack of the thymus**"],
          ["**Embryologic lesion**","Failure of development of the third and fourth pharyngeal pouches, which give the **thymus**, the **parathyroids**, **some C cells of the thyroid** and the **ultimobranchial body**"],
          ["**Metabolic consequence**","**Derangement in PTH causes hypocalcemia**, and hence **tetany**"],
          ["**Infections**","**Fungal and viral**"],
          ["**Genetics**","In **`90`% of cases**, a germline deletion that maps to chromosome 22q11"],
          ["**Other malformations** {BK}","Congenital defects of the heart and great vessels"]
        ]},
        {t:"checks", label:"Mnemonic", title:"CATCH 22, Table No. 5", tone:"accent", style:"letters", items:[
          {t:"C · Cardiac anomalies", sub:"Conotruncal defects such as truncus arteriosus and tetralogy of Fallot"},
          {t:"A · Abnormal facies", sub:"Characteristic facial dysmorphism"},
          {t:"T · Thymic hypoplasia", sub:"The source of the T-cell deficiency"},
          {t:"C · Cleft palate", sub:"From the same pharyngeal arch field"},
          {t:"H · Hypocalcemia", sub:"From absent parathyroids, presenting as tetany"},
          {t:"22 · 22q11 deletion", sub:"The germline deletion found in 90 per cent"}
        ]},
        {t:"head", text:"Hyper-IgM syndrome"},
        {t:"table", title:"Table · Hyper-IgM syndrome", head:["Feature","Detail"], rows:[
          ["**The immunoglobulin pattern**","Normal or elevated IgM; no IgA or IgE; **low levels of IgG**"],
          ["**X-linked form**","**Approximately `70`% have the X-linked form**, caused by mutations in the gene encoding CD40L located on Xq26 that interfere with CD4+ helper T cell function {BK}"],
          ["**Autosomal recessive form**","The remaining patients. Most have loss-of-function mutations involving either CD40 or activation-induced cytidine deaminase (AID), a DNA-editing enzyme expressed in B cells that is required for Ig class switching and affinity maturation {BK}"],
          ["**Infections**","**Recurrent pyogenic infections**; susceptible to pneumonia caused by the intracellular organism Pneumocystis jirovecii"],
          ["**Cytopenias**","**Autoimmune hemolytic anemia** (IgM cross-reacts with RBCs), **thrombocytopenia** and **neutropenia**"],
          ["**In older patients**","Proliferation of IgM-producing plasma cells in the mucosa of the GI tract {OT}"]
        ]},
        {t:"note", label:"Why the IgM is high when everything else is low", text:"IgM is the isotype a B cell makes before it switches. Class switching needs CD40 on the B cell to be engaged by CD40L on the helper T cell, and needs AID to cut and rejoin the heavy chain gene. Break either and the B cell can still make IgM but can never move on to IgG, IgA or IgE, so IgM accumulates while the rest disappear."},
        {t:"head", text:"Common variable immunodeficiency"},
        {t:"table", title:"Table · Common variable immunodeficiency", head:["Feature","Detail"], rows:[
          ["**Core abnormality**","Hypogammaglobulinemia, generally affecting all the antibody classes but sometimes only IgG"],
          ["**Inheritance**","**Familial and sporadic forms**; **male and female incidence equal**"],
          ["**The cellular block**","Normal or near-normal numbers of B cells but not able to differentiate into plasma cells"],
          ["**Onset**","**Later than in X-linked agammaglobulinemia**, **usually in childhood or adolescence**"],
          ["**Lymph node histology**","**Hyperplastic germinal centers** {OT}, presumably because the B cells can proliferate in response to antigen but are unable to differentiate into plasma cells"],
          ["**Infections**","**Recurrent sinopulmonary pyogenic infections**; `20`% have recurrent herpesvirus infections; persistent diarrhea caused by G. lamblia"],
          ["**Long-term risk**","High risk of autoimmune disease and gastric cancer {OT}"]
        ]},
        {t:"note", label:"The one-line contrast with Bruton", text:"Both end in too little antibody, but X-linked agammaglobulinemia has no B cells and empty germinal centres, while common variable immunodeficiency has normal B cells and hyperplastic germinal centres. Same endpoint, opposite histology, and a later onset."},
        {t:"head", text:"Selective (isolated) IgA deficiency"},
        {t:"table", title:"Table · Selective IgA deficiency", head:["Feature","Detail"], rows:[
          ["**Frequency**","A **common immunodeficiency**"],
          ["**Mechanism**","Impaired differentiation of naive B lymphocytes to IgA-producing plasma cells"],
          ["**Laboratory**","Extremely low levels of both serum and secretory IgA {BK}"],
          ["**Genetics**","The molecular basis of this defect in most patients is unknown {BK}; defects in a receptor for a B cell-activating cytokine, BAFF, have been described in some patients {OT}"],
          ["**Usual course**","**Most individuals with IgA deficiency are asymptomatic**"],
          ["**Why some are not**","Because IgA is the major antibody in mucosal secretions, mucosal defenses are weakened, and infections occur in the **respiratory, gastrointestinal and urogenital tracts**"],
          ["**Symptomatic presentation**","**Recurrent sinopulmonary infections and diarrhea**"],
          ["**The transfusion hazard**","When transfused with blood containing normal IgA, some patients develop severe, even fatal, anaphylactic reactions, because the IgA behaves like a foreign antigen. The disease is **usually detected during blood transfusion**"]
        ]},
        {t:"head", text:"X-linked lymphoproliferative disease"},
        {t:"table", title:"Table · X-linked lymphoproliferative disease", head:["Feature","Detail"], rows:[
          ["**Defining failure**","Inability to eliminate EBV, eventually leading to **fulminant infectious mononucleosis** and the **development of B-cell tumors**"],
          ["**Gene**","In **about `80`% of cases**, mutations in the gene encoding an adapter molecule called SLAM-associated protein (SAP)"],
          ["**What SAP does**","It is involved in the activation of NK cells and T and B lymphocytes, including the **signaling lymphocyte activation molecule (SLAM)**; SAP is also required for the development of T follicular helper cells"],
          ["**Consequence of losing it**","Patients are unable to form germinal centers or produce high-affinity antibodies, additional abnormalities that also likely contribute to susceptibility to viral infection"],
          ["**Clinical picture** {BK}","Most commonly manifested by severe EBV infection, with **severe and often fatal infectious mononucleosis**, and not other viral infections, for reasons that are not clear"],
          ["**Net effect**","**Increased susceptibility to viral infections**"]
        ]},
        {t:"head", text:"Other defects in lymphocyte activation"},
        {t:"table", title:"Table · Th1 and Th17 defects", head:["Defect","Disease"], rows:[
          ["**Th1 defects**","**Mendelian susceptibility to mycobacterial infection**"],
          ["**Th17 defects**","**Job syndrome**, with chronic mucocutaneous candidiasis and bacterial infections of the skin"]
        ]},
        {t:"figure", slot:"m6.2-f48", label:"Figure No. 48", caption:"Defects in lymphocyte activation, shown clinically", describes:"Three clinical photographs in a row: an infant's face with the eczematous and infected skin of Job syndrome, a trunk with widespread chronic scaly candidal plaques, and a further area of skin with confluent chronic mucocutaneous lesions."}
      ]
    },
/* M6.2 part j: sections XXI (systemic-disease immunodeficiencies), XXII (secondary; HIV part 1) */
    {
      id: "m6.2-s21",
      title: "XXI. Immunodeficiencies Associated with Systemic Diseases",
      blocks: [
        {t:"head", text:"Wiskott-Aldrich syndrome"},
        {t:"table", title:"Table · Wiskott-Aldrich syndrome (WAS)", head:["Feature","Detail"], rows:[
          ["**Inheritance**","**X-linked recessive**"],
          ["**Gene**","Mutations in the gene encoding Wiskott-Aldrich syndrome protein (WASP), located at **Xp11.23**"],
          ["**What WASP does**","It is involved in cytoskeleton-dependent responses, including cell migration and signal transduction"],
          ["**Immunoglobulins**","**Elevated IgA and IgE**"]
        ]},
        {t:"checks", label:"Mnemonic", title:"WA-TER: THE WISKOTT-ALDRICH TRIAD", tone:"accent", style:"letters", items:[
          {t:"T · Thrombocytopenia", sub:"Decreased platelets, classically with small platelets"},
          {t:"E · Eczema", sub:"Chronic atopic dermatitis, fitting the elevated IgE"},
          {t:"R · Recurrent bacterial infections", sub:"From the combined cellular and humoral defect"}
        ]},
        {t:"head", text:"Ataxia telangiectasia"},
        {t:"table", title:"Table · Ataxia telangiectasia", head:["Feature","Detail"], rows:[
          ["**Inheritance and phenotype**","**Autosomal-recessive disorder characterized by abnormal gait (ataxia)** {OT}"],
          ["**The two words**","Ataxia is loss of motor control; telangiectasia is spider veins"],
          ["**Gene**","A neurodegenerative, inherited disease caused by mutation in the ATM gene, **located on chromosome `11`**, which encodes a **protein kinase called ATM (ataxia telangiectasia mutated)** {BK}"],
          ["**What losing ATM does**","Causes tumor formation, **impairs the cerebellum** and prevents repair of broken DNA"],
          ["**Symptoms**","**Nystagmus** (rapid involuntary eye movement) and **ocular telangiectasia**"],
          ["**Immune defect**","Defective IgA and IgG2 antibodies as well as T-cell defects"]
        ]},
        {t:"note", label:"Why one gene gives neurons, vessels, cancer and immunodeficiency at once", text:"ATM is the kinase that senses double-strand DNA breaks. Lymphocytes make deliberate double-strand breaks during V(D)J recombination and class switching, so they fail without ATM, giving the immunodeficiency. Every other dividing cell also loses its break-repair checkpoint, which is why tumours follow. Purkinje cells, which cannot be replaced, degenerate, giving the ataxia."}
      ]
    },
    {
      id: "m6.2-s22",
      title: "XXII. Secondary Immunodeficiency and HIV: Virus, Entry and T-Cell Depletion",
      blocks: [
        {t:"prose", text:"Secondary (acquired) immunodeficiency may arise as complications of cancers, infections or malnutrition, or as side effects of immunosuppression, irradiation, or chemotherapy for cancer, graft rejection and other diseases. The trans's longer list adds cancer, diabetes and other metabolic diseases, malnutrition, aging, chronic infection, and patients receiving chemotherapy or radiation therapy for cancer, or immunosuppressive drugs to prevent graft rejection or to treat autoimmune diseases."},
        {t:"figure", slot:"m6.2-t6", label:"Table No. 6", caption:"Causes of secondary (acquired) immunodeficiencies {BK}", describes:"A two-column table of cause against mechanism: human immunodeficiency virus infection with depletion of CD4+ helper T cells; irradiation and chemotherapy treatments for cancer with reduced leukocyte production; involvement of bone marrow by cancers such as metastases and leukemias with reduced leukocyte production; protein-calorie malnutrition with metabolic derangements that inhibit lymphocyte maturation and function; and removal of the spleen with decreased phagocytosis of blood-borne microbes."},
        {t:"head", text:"Acquired immunodeficiency syndrome (AIDS)"},
        {t:"prose", text:"AIDS is caused by the **human immunodeficiency virus (HIV)**. Its **hallmark** is profound immunosuppression that leads to opportunistic infection, tumors and neurologic manifestations."},
        {t:"table", title:"Table · Epidemiology, in the trans's own figures", head:["Source","Figure"], rows:[
          ["**WHO/UNAIDS, Philippine setting**","Approximately **`29,600` new HIV infections in 2024**"],
          ["**WHO, 2025**","At least `57` Filipinos were newly diagnosed with HIV every day"]
        ]},
        {t:"key", label:"The five groups of adults at high risk", items:[
          "**Males who have sex with males**, the majority, accounting for more than `50`% of the reported cases {BK}",
          "**Heterosexual transmission**",
          "**Intravenous drug users**",
          "**HIV infection of the newborn**",
          "**Recipients of blood and blood components**, now rare because of screening"
        ]},
        {t:"head", text:"Three major routes of transmission"},
        {t:"prose", text:"The three routes are **sexual contact**, **parenteral inoculation**, and passage of the virus from infected mothers to their newborns."},
        {t:"table", title:"Table · The three routes in detail", head:["Route","Detail"], rows:[
          ["**Sexual transmission**","The dominant mode of infection worldwide, accounting for more than `75`% of all cases. Transmission occurs in two ways: direct inoculation into blood vessels breached by trauma, and infection of dendritic cells or CD4+ cells within the mucosa. It covers **male-to-male, male-to-female and female-to-male** transmission"],
          ["**Parenteral transmission**","Occurred in **three groups**: **intravenous drug users**, hemophiliacs who received factor VIII and factor IX concentrates, and **recipients of blood transfusion**"],
          ["**Mother-to-infant transmission**","**The major cause of pediatric AIDS.** Three routes: **in utero transplacental spread**, during delivery through an infected birth canal, and after birth by ingestion of breast milk"]
        ]},
        {t:"head", text:"Properties of HIV"},
        {t:"table", title:"Table · The virus itself", head:["Feature","Detail"], rows:[
          ["**Classification**","A nontransforming human retrovirus belonging to the lentivirus family"],
          ["**HIV-1 versus HIV-2**","HIV-1 is the most common type associated with AIDS in the United States, Europe and Central Africa, whereas HIV-2 causes a similar disease principally in West Africa and India"],
          ["**Core contents**","(1) the major capsid protein p24; **(2) nucleocapsid protein p7/p9**; **(3) two copies of viral RNA**; (4) three viral enzymes, protease, reverse transcriptase and integrase"],
          ["**Why p24 matters**","p24 is the most abundant viral antigen and is detected by an ELISA that is widely used to diagnose HIV infection"],
          ["**Matrix**","The viral core is surrounded by a matrix protein called p17, which lies **underneath the virion envelope**"],
          ["**Envelope glycoproteins**","**gp120 and gp41**, which are **critical for HIV infection of cells**"],
          ["**Shape** {BK}","The HIV-1 virion is **spherical** and contains an **electron-dense, cone-shaped core** surrounded by a lipid envelope derived from the host cell membrane"]
        ]},
        {t:"figure", slot:"m6.2-f49", label:"Figure No. 49", caption:"The structure of the HIV-1 virion", describes:"A cutaway drawing of a spherical virion. The outer lipid bilayer is studded with gp120 knobs anchored by gp41 stalks; beneath it lies the p17 matrix; within is a cone-shaped p24 capsid enclosing two strands of viral RNA bound to p7 nucleocapsid protein together with reverse transcriptase, integrase and protease."},
        {t:"head", text:"The viral genome"},
        {t:"table", title:"Table · HIV genes and their products {MK}", head:["Gene","Products the trans flags"], rows:[
          ["**gag**","**p17, p24, p7 and p6**"],
          ["**pol** (polymerase)","**p10, reverse transcriptase, RNAse H and p32**"],
          ["**env** (envelope)","**gp41 and gp120**"]
        ]},
        {t:"prose", text:"The HIV-1 RNA genome contains the LTR, gag, pol and env genes, which are typical of retroviruses. The products of the gag and pol genes are large precursor proteins that are cleaved by the viral protease to yield the mature proteins, which is exactly why protease inhibitors work. HIV also **contains several other accessory genes** for the synthesis and assembly of infectious viral particles and the pathogenicity of the virus."},
        {t:"figure", slot:"m6.2-f50", label:"Figure No. 50", caption:"The HIV genome", describes:"A linear map of the proviral genome flanked by long terminal repeats, with the gag, pol and env reading frames drawn as coloured boxes and the accessory genes between them; beneath each gene the encoded proteins are listed, gag giving the matrix, capsid and nucleocapsid proteins, pol giving protease, reverse transcriptase and integrase, and env giving gp120 and gp41."},
        {t:"head", text:"Infection of cells by HIV {MK}"},
        {t:"prose", text:"HIV infects cells by using the CD4 molecule as a receptor and various chemokine receptors as coreceptors. The trans is emphatic that binding to CD4 is not sufficient for infection: HIV gp120 must also bind to other cell surface molecules (coreceptors) for entry into the cell, namely the **chemokine receptors, particularly CCR5 and CXCR4**."},
        {t:"table", title:"Table · The viral strains by coreceptor {MK}", head:["Strain","Coreceptor","Tropism"], rows:[
          ["**R5 strains**","**CCR5**","**M-tropic**, macrophage-tropic"],
          ["**X4 strains**","**CXCR4**","**T-tropic**"],
          ["**R5X4 strains**","**Both**","Dual-tropic"]
        ]},
        {t:"flow", label:"Diagram 4", title:"The HIV replication cycle, in the trans's steps", nodes:[
          {t:"gp120 binds CD4 and then the chemokine coreceptor", sub:"Binding induces a conformational change; gp41 then penetrates the membrane"},
          {t:"Fusion and internalisation", sub:"The viral core enters the cytoplasm"},
          {t:"Reverse transcription", sub:"The RNA genome undergoes reverse transcription, giving double-stranded complementary DNA, the proviral DNA"},
          {t:"Integration into the host genome", sub:"The provirus may then lie latent"},
          {t:"Completion only after cell activation", sub:"Completion of the viral life cycle in latently infected cells occurs only after cell activation"},
          {t:"Replication, shedding and lysis", sub:"In most CD4+ T cells, viral replication and shedding result in cell lysis"}
        ]},
        {t:"table", title:"Table · Three more facts about entry and replication", head:["Fact","Detail"], rows:[
          ["**Which T cells are infected efficiently**","HIV infects memory and activated T cells but is inefficient at productively infecting naive (resting) T cells"],
          ["**The host's own restriction factor**","APOBEC3G introduces cytosine to uracil mutations in viral DNA"],
          ["**Why activation feeds the virus**","HIV thrives when the host T cells and macrophages are physiologically activated, so a vicious cycle is set up that culminates in inexorable destruction of the immune system"]
        ]},
        {t:"figure", slot:"m6.2-f51", label:"Figure No. 51", caption:"The HIV life cycle", describes:"A full-cycle schematic across a cell membrane. Along the top, virus entry: gp120 binds CD4, a conformational change follows, gp120 and CD4 bind CCR5, gp41 penetrates the membrane and the viral membrane fuses with the host membrane, letting the genome into the cytoplasm. In the middle, virus replication: reverse transcriptase makes proviral DNA from the HIV RNA genome, the provirus integrates into the host genome in the nucleus, and cytokine activation of the cell drives transcription of the HIV genome and transport of viral RNAs to the cytoplasm. At the bottom, virus release: synthesis of HIV proteins and assembly of the virion core structure is followed by budding and release of the mature virion as a new HIV virion."}
      ]
    },
/* M6.2 part k: sections XXIII (HIV pathogenesis and natural history), XXIV (amyloidosis) */
    {
      id: "m6.2-s23",
      title: "XXIII. HIV: Depletion of T Cells, Other Targets, and the Natural History",
      blocks: [
        {t:"head", text:"Mechanism of T-cell depletion"},
        {t:"table", title:"Table · How the CD4 count falls {MK}", head:["Mechanism or fact","Detail"], rows:[
          ["**Direct killing**","**Loss of infected CD4+ T cells** through direct cytopathic effects of the replicating virus"],
          ["**The daily arithmetic**","`100` billion new viral particles are produced and `1` to `2` billion CD4+ T cells die every `24` hours"],
          ["**Why the count eventually falls**","As disease progresses, renewal of CD4+ T cells cannot keep up with their loss"],
          ["**The latent pool**","Latent virus lurks within as many as `0.05`% of CD4+ cells in the lymph nodes, a **persistent reservoir of virus**"],
          ["**Where it hides**","**Virus lurks in follicular helper T cells**, and CD8+ CTLs tend to be excluded from these germinal centers"]
        ]},
        {t:"figure", slot:"m6.2-t7", label:"Table No. 7", caption:"Major abnormalities of immune function in AIDS {BK}", describes:"A banded table. Under lymphopenia: predominantly caused by death of the CD4+ helper T-cell subset. Under decreased T-cell function in vivo: preferential loss of activated and memory T cells, decreased delayed-type hypersensitivity, susceptibility to opportunistic infections, susceptibility to neoplasms. Under altered T-cell function in vitro: decreased proliferative response to mitogens, alloantigens and soluble antigens, decreased cytotoxicity, decreased helper function for B-cell antibody production, decreased IL-2 and IFN-gamma production. Under polyclonal B-cell activation: hypergammaglobulinemia and circulating immune complexes, inability to mount de novo antibody response to new antigens, poor responses to normal B-cell activation signals in vitro. Under altered monocyte or macrophage functions: decreased chemotaxis and phagocytosis, decreased class II HLA expression, diminished capacity to present antigen to T cells."},
        {t:"head", text:"HIV infection of non-T cells"},
        {t:"table", title:"Table · Macrophages and dendritic cells as targets", head:["Point","Detail"], rows:[
          ["**Why macrophages can be infected**","Macrophages express coreceptors and low levels of CD4"],
          ["**The gene that makes it possible**","The Vpr gene allows HIV-1 to infect and multiply in terminally differentiated non-dividing macrophages {OT}"],
          ["**Burden**","In the lungs and brain, `10`% or more of macrophages are infected"],
          ["**Role**","Macrophages may be an important reservoir for viral persistence, and **may act as portals of infection**, because in more than `20`% of cases acute HIV infection is by M-tropic strains"],
          ["**Dendritic cells**","Mucosal DCs and follicular dendritic cells (FDCs) are also important targets for the initiation and maintenance of HIV infection; FDCs in the germinal centers of lymph nodes are potential reservoirs of HIV"],
          ["**The trans's figure** {OT}","**`90`% of infection is by M-tropic strain**"]
        ]},
        {t:"head", text:"B-cell function in HIV infection"},
        {t:"prose", text:"**B-cell activation may result from multiple mechanisms**: reactivation of or reinfection with EBV, which is a polyclonal B-cell activator; viral gp41 may stimulate B-cell growth and differentiation; and increased production of IL-6 from HIV-infected macrophages stimulates proliferation of B cells. Plasma cells also increase in number, leading to hypergammaglobulinemia and bone marrow plasmacytosis."},
        {t:"key", label:"What that B-cell derangement may result in {OT}", items:[
          "**ITP**, immune thrombocytopenic purpura",
          "**Reactivation of EBV**",
          "**Susceptibility to S. pneumoniae and H. influenzae**"
        ]},
        {t:"note", label:"The paradox worth stating", text:"An HIV patient has too much immunoglobulin and yet cannot make a useful antibody. The B cells are polyclonally driven, so total gammaglobulin rises, but the CD4 help needed for a specific, affinity-matured response is gone. That is why encapsulated organisms, which need good antibody, still cause disease despite hypergammaglobulinemia."},
        {t:"head", text:"Pathogenesis of central nervous system involvement"},
        {t:"table", title:"Table · HIV in the brain {MK}", head:["Point","Detail"], rows:[
          ["**The syndrome**","**HIV-associated neurocognitive disorder (HAND)**"],
          ["**The key negative**","**Neurons are not infected** {OT}"],
          ["**Indirect injury**","Neurologic deficit is caused indirectly by viral products and by soluble factors produced by infected microglia, specifically **IL-1, TNF and IL-6**"],
          ["**Direct injury postulated**","Direct damage of neurons by soluble HIV gp120 has also been postulated"],
          ["**Another mediator**","**Nitric oxide induced by gp41**"]
        ]},
        {t:"head", text:"Natural history of HIV infection"},
        {t:"prose", text:"The course has three parts: an acute viral syndrome; a middle chronic phase, in which most individuals are symptomatic; and clinical AIDS."},
        {t:"figure", slot:"m6.2-f52", label:"Figure No. 52", caption:"Natural history of HIV infection {MK}", describes:"A dual-axis graph with CD4+ T cells per cubic millimetre on the left axis as a dotted blue line and viremia as HIV RNA copies per millilitre of plasma on the right axis as a yellow line, plotted against time in weeks and then years. Three phases are banded across the top: acute, latency and AIDS. In the acute phase the viral load spikes and the CD4 count dips, annotated primary infection, acute HIV syndrome, wide dissemination of virus and seeding of lymphoid organs. Through clinical latency the CD4 count declines steadily while viremia is low. In the final phase constitutional symptoms and opportunistic diseases appear, viremia rises sharply and the curve ends at death."},
        {t:"head", text:"Primary infection, virus dissemination and the acute retroviral syndrome"},
        {t:"table", title:"Table · The acute phase", head:["Point","Detail"], rows:[
          ["**Where it starts**","**Acute (early) infection** of memory CD4+ T cells in mucosal lymphoid tissues, with **death of many infected cells**"],
          ["**Then**","Local infection is followed by dissemination of the virus and the development of host immune responses; the virus disseminates throughout the body and infects helper T cells and macrophages in peripheral lymphoid tissues"],
          ["**Seroconversion**","Antiviral humoral and cell-mediated immune responses lead to seroconversion, usually within `3` to `7` weeks of exposure, and to the development of **virus-specific CD8+ cytotoxic T cells**"],
          ["**Acute retroviral syndrome**","Occurs **`3` to `6` weeks after infection** and **resolves spontaneously**; it is a nonspecific, self-limited acute illness with flulike symptoms"]
        ]},
        {t:"table", title:"Table · The two laboratory markers, and what each is for {MK}", head:["Marker","What it measures","Clinical use"], rows:[
          ["**HIV-1 RNA (viral load)**","The level of HIV-1 RNA in the blood","**A useful marker of HIV disease progression** and of clinical value in the management of people with HIV infection {OT}. The level of steady-state viremia, called the viral set point, is a predictor of the rate of decline of CD4+ T cells and therefore of progression"],
          ["**CD4+ T-cell count**","The number of helper T cells in blood","Perhaps the most reliable short-term indicator of disease progression {OT}, and historically used to determine when to start antiretroviral therapy"]
        ]},
        {t:"note", label:"A point the trans itself flags as outdated", text:"The trans states that the CD4+ count rather than viral load is the primary clinical measurement used to decide when to start ART, and then Doc Layson says this is outdated and asks you to research it. The trans's own correction, with its reference to the US HIV clinical guidelines, is that in current practice ART is initiated in all individuals with HIV regardless of CD4+ T-cell count or plasma viral load. CD4+ count remains important for assessing immune status, identifying advanced HIV disease and estimating the risk of opportunistic infections, whereas plasma HIV RNA is the principal measure of virologic response to ART. Answer by the current guideline, and keep the old rule only to recognise it."},
        {t:"head", text:"Chronic infection: the phase of clinical latency"},
        {t:"table", title:"Table · What is happening during latency", head:["Point","Detail"], rows:[
          ["**Where**","Lymph nodes and the spleen are sites of continuous HIV replication and cell destruction"],
          ["**How fast**","HIV destroys up to `2` times `10` to the `9` CD4+ T cells every day"],
          ["**Trend**","Steady decline in the number of CD4+ T cells in the lymphoid tissues and the circulation, while **HIV RNA levels increase**"]
        ]},
        {t:"figure", slot:"m6.2-f53", label:"Figure No. 53", caption:"Mechanism of chronic infection", describes:"A vertical flow diagram beginning with infection of mucosal memory CD4+ T cells and dendritic cells, then death of mucosal memory CD4+ cells, infection established in lymphoid tissue such as lymph nodes, spread of infection throughout the body, an immune response with CD8+ cytotoxic T lymphocytes and anti-HIV antibodies giving partial control of viral replication, clinical latency with other microbial infections and cytokines leading to increased viral replication, and finally AIDS with destruction of lymphoid tissues and depletion of CD4+ T cells."},
        {t:"figure", slot:"m6.2-t8", label:"Table No. 8", caption:"CDC classification of HIV infection", describes:"A table of CDC classification categories of HIV infection, with clinical categories A for asymptomatic, acute HIV or persistent generalised lymphadenopathy, B for symptomatic conditions that are not A or C, and C for AIDS-indicator conditions, crossed against CD4+ T-cell categories of greater than 500 cells, 200 to 499 cells and fewer than 200 cells per microlitre."},
        {t:"head", text:"AIDS"},
        {t:"table", title:"Table · The final phase and the rates of progression {MK}", head:["Point","Detail"], rows:[
          ["**What defines it**","**Progression to AIDS**: breakdown of host defense, increase in viral load, and **severe, life-threatening clinical disease**"],
          ["**Typical progression**","Most patients with HIV infection progress to AIDS, with a chronic phase lasting from `7` to `10` years, the common course"],
          ["**Rapid progressors**","The middle, chronic phase is **telescoped to `2` to `3` years**"],
          ["**Nonprogressors**","`1`% remain asymptomatic for `10` years or more, with stable CD4+ T-cell counts and low viral loads, even without ART"]
        ]},
        {t:"table", title:"Table · Clinical features of AIDS", head:["Feature","Detail"], rows:[
          ["**Constitutional**","**Fever, weight loss, diarrhea, generalized lymphadenopathy**"],
          ["**Then**","**Multiple opportunistic infections**, **neurologic disease**, and in many cases **secondary neoplasms**"],
          ["**Leading cause of death**","Opportunistic infections account for most deaths in untreated patients with AIDS"],
          ["**The commonest one**","`15` to `30`% of untreated HIV-infected people develop pneumonia caused by the fungus Pneumocystis jirovecii"],
          ["**The rest of the list**","**Candida**, **cytomegalovirus**, atypical and typical mycobacteria, Cryptococcus neoformans, **Toxoplasma gondii**, **Cryptosporidium**, herpes simplex virus, **papovaviruses** and **Histoplasma capsulatum**"]
        ]},
        {t:"figure", slot:"m6.2-t9", label:"Table No. 9", caption:"AIDS-defining opportunistic infections and neoplasms found in patients with HIV infection {BK}", describes:"A long table listing AIDS-defining conditions grouped by organism type: protozoal and helminthic infections such as cryptosporidiosis and toxoplasmosis of the brain; fungal infections including candidiasis of the oesophagus, trachea or lungs, cryptococcosis, coccidioidomycosis, histoplasmosis and Pneumocystis pneumonia; bacterial infections including disseminated Mycobacterium avium complex and Mycobacterium tuberculosis and recurrent Salmonella septicaemia; viral infections including cytomegalovirus, herpes simplex virus and progressive multifocal leukoencephalopathy; and neoplasms including Kaposi sarcoma, primary lymphoma of the brain, other non-Hodgkin lymphomas and invasive cervical carcinoma."},
        {t:"head", text:"Tumors in AIDS {MK}"},
        {t:"table", title:"Table · The AIDS-associated tumours", head:["Tumour","Detail"], rows:[
          ["**Kaposi sarcoma**","**Caused by HHV8** {OT}; **widespread and aggressive in AIDS**; the most common neoplasm in AIDS patients. The same virus is linked to primary effusion lymphoma (PEL) and **Castleman disease**"],
          ["**Lymphoma**","The **overall rate is elevated despite antiretroviral therapy**"],
          ["**Cervical cancer**","In **females**"],
          ["**Anal cancer**","In **males**"]
        ]},
        {t:"figure", slot:"m6.2-f54", label:"Figure No. 54", caption:"Pathogenesis of lymphoma in HIV infection", describes:"A schematic model in which HIV infection leads on one limb to loss of CD4+ helper T cells and impaired immune surveillance and on the other to chronic B-cell activation and proliferation, with EBV infection of B cells; the two limbs converge so that mutations accumulate in proliferating B cells and a monoclonal B-cell lymphoma emerges."},
        {t:"head", text:"Antiretroviral therapy"},
        {t:"table", title:"Table · What ART does", head:["Effect","Detail"], rows:[
          ["**Suppresses HIV replication**","Combination ART targeting reverse transcriptase, protease and integrase reduces viral load to undetectable levels and limits emergence of drug resistance"],
          ["**Restores immune function**","Viral suppression halts CD4+ T-cell decline, allowing **gradual recovery of CD4+ T-cell counts** and markedly reducing AIDS-related opportunistic infections and mortality"],
          ["**Long-term considerations**","ART reduces HIV transmission, but lifelong treatment is required; complications may include **immune reconstitution inflammatory syndrome (IRIS)** and drug-related metabolic, cardiovascular, renal, hepatic and neurologic adverse effects"]
        ]},
        {t:"table", title:"Table · The practical detail from the Batch 2028 notes {OT}", head:["Point","Detail"], rows:[
          ["**The regimen**","A **combination of at least `3` effective drugs**, with which HIV viral load may be reduced to below the level of detection, under **`50` copies of RNA per mL**"],
          ["**IRIS**","**Immune reconstitution inflammatory syndrome**: a paradoxical deterioration in clinical condition despite increasing CD4 counts and decreasing viral load"],
          ["**Complications of long-term ART**","**Lipoatrophy** (loss of facial fat), **lipoaccumulation** (central fat deposition), elevated lipids, **insulin resistance** and **peripheral neuropathy**"]
        ]}
      ]
    },
/* M6.2 part l: section XXIV (amyloidosis) */
    {
      id: "m6.2-s24",
      title: "XXIV. Amyloidosis",
      blocks: [
        {t:"prose", text:"**Amyloidosis** closes the module. Proteins with the propensity to aggregate form fibrils and deposit in extracellular tissues, causing tissue damage and functional compromise. The process is **aggregation of proteins that are often misfolded**, though **soluble in their normal folded configuration**, forming oligomers and then large aggregates that coalesce into insoluble fibrils. The **immune system cannot eliminate such aggregates**, which is why they persist."},
        {t:"table", title:"Table · What amyloid is, physically and chemically {MK}", head:["Property","Detail"], rows:[
          ["**Location**","**Deposited in the extracellular space**"],
          ["**Light microscopy**","**An amorphous, eosinophilic, hyaline, extracellular substance**"],
          ["**Special stain**","**Seen prominently in Congo red stains**"],
          ["**Ultrastructure**","Under electron microscopy, all types of amyloid appear as continuous, nonbranching fibrils measuring approximately `8` to `10` nm in diameter"],
          ["**Fibril substructure**","Each fibril is made of stacked protofilaments arranged in a beta-pleated sheet structure"],
          ["**Why Congo red works**","The beta-pleated sheet configuration is responsible for the characteristic Congo red staining of amyloid"],
          ["**Composition**","**Approximately `95`% consists of fibrillar proteins**, while the remaining `5`% consists of serum amyloid P and other glycoproteins"]
        ]},
        {t:"head", text:"The three common forms of amyloid {MK}"},
        {t:"table", title:"Table · AL, ATTR and AA {MK}", head:["Form","Derived from","Associated with"], rows:[
          ["**AL (amyloid light chain)**","Immunoglobulin light chains or their fragments, produced by a **monoclonal population of plasma cells**","**Plasma cell disorders and tumours**"],
          ["**ATTR (transthyretin amyloid)**","**Transthyretin**, a protein that **transports thyroxine and retinol**","Wild-type ATTR commonly affects the heart of older adults, while variant ATTR can affect the heart, peripheral nerves and other tissues"],
          ["**AA (amyloid-associated protein)**","**Serum amyloid A (SAA)**, an **acute-phase protein produced by the liver**","**Chronic inflammatory conditions**"]
        ]},
        {t:"head", text:"Pathogenesis of amyloidosis"},
        {t:"prose", text:"Amyloidosis results from abnormal protein folding, causing proteins to become insoluble, aggregate and deposit as fibrils in extracellular tissues. Normally, misfolded proteins are removed by intracellular proteasomes or extracellular macrophages. In amyloidosis, these quality-control mechanisms fail."},
        {t:"table", title:"Table · The two categories of amyloid-forming protein", head:["Category","Description"], rows:[
          ["**Normal proteins with a tendency to misfold**","Especially when produced in excessive amounts or when their **degradation is impaired**"],
          ["**Variant (mutated) proteins**","**Inherently prone to misfolding and aggregation**"]
        ]},
        {t:"table", title:"Table · Where deposits form, and how they injure", head:["Point","Detail"], rows:[
          ["**Localized amyloidosis**","Deposits occur locally, at the site where the protein is produced"],
          ["**Systemic amyloidosis**","Deposits occur **in distant organs and tissues**"],
          ["**Main mechanism of injury**","Organ dysfunction mainly results from distortion of normal tissue architecture by amyloid deposits"],
          ["**Additional mechanism**","Some amyloid proteins may also cause cellular injury through increased reactive oxygen species (ROS) and abnormal calcium homeostasis"],
          ["**How the forms are named**","The most common forms of amyloidosis are classified according to the biochemical nature of the deposited amyloid protein"]
        ]},
        {t:"figure", slot:"m6.2-f55", label:"Figure No. 55", caption:"Mechanism of amyloid deposition {BK}", describes:"A vertical schematic. At the top, three sources of protein are shown: light chain proteins, normal proteins such as SAA and TTR, and variant proteins such as mutated TTR. These pass through proteolysis or altered amino acid sequence to give misfolded proteins, which oligomerize into oligomers; glycosaminoglycans and serum amyloid P join as the oligomers aggregate into an amyloid fibril, drawn as a stack of beta-pleated sheets. The bottom panel shows the fibril depositing beside cardiac muscle, labelled extracellular amyloid deposition with disruption of architecture and tissue damage."},
        {t:"figure", slot:"m6.2-f56", label:"Figure No. 56", caption:"Pathogenesis of amyloidosis {BK}", describes:"A multi-column diagram contrasting the routes to each amyloid type: on the left, a monoclonal B lymphocyte proliferation produces immunoglobulin light chains that aggregate into AL amyloid; in the middle, chronic inflammation drives macrophage activation, interleukin-1 and interleukin-6, which drive hepatic production of SAA protein that aggregates into AA amyloid; on the right, normal or mutated transthyretin aggregates into ATTR amyloid, with separate arrows for the wild-type and genetic variants."},
        {t:"head", text:"Classification of amyloidosis {OT}"},
        {t:"figure", slot:"m6.2-t10", label:"Table No. 10", caption:"Classification of amyloidosis {OT}", describes:"A table of clinicopathologic category against associated disease, major fibril protein and the chemically related precursor protein; it covers systemic (generalised) amyloidoses including immunocyte dyscrasias with AL from immunoglobulin light chains and reactive systemic amyloidosis with AA from SAA, hemodialysis-associated amyloidosis with beta-2-microglobulin, hereditary amyloidoses including familial Mediterranean fever and familial amyloidotic neuropathies with ATTR, and localized amyloidoses including senile cerebral amyloid and endocrine amyloid of medullary carcinoma of the thyroid and of type 2 diabetes."},
        {t:"head", text:"AL (light chain) amyloidosis {OT}"},
        {t:"table", title:"Table · AL amyloidosis {OT}", head:["Point","Detail"], rows:[
          ["**Old name and scope**","**Previously called primary amyloidosis**; it is **usually systemic** and is the most common form of amyloidosis"],
          ["**Cause**","A clonal proliferation of plasma cells that produce immunoglobulin light chains prone to misfolding and forming amyloid"],
          ["**Association**","**Associated with multiple myeloma**, occurring in approximately `5` to `15`% of affected patients"],
          ["**The M spike**","Malignant plasma cells may produce excessive amounts of a single immunoglobulin, resulting in an M (myeloma) protein spike on serum electrophoresis"],
          ["**Bence-Jones proteins**","They may also produce **excess free light chains, called Bence-Jones proteins**, which can be **detected in the blood and urine**. In AL amyloidosis these abnormal free light chains misfold and deposit in tissues as amyloid fibrils"],
          ["**The important caveat**","Not all patients with multiple myeloma or Bence-Jones proteins develop amyloidosis. The tendency to form amyloid depends largely on the specific amino acid sequence of the light chain"],
          ["**Without overt myeloma**","Many patients with AL amyloidosis do not have overt multiple myeloma. Instead they have an underlying monoclonal proliferation of immunoglobulin-producing plasma cells (monoclonal gammopathy) that produces the amyloid-forming light chains"]
        ]},
        {t:"head", text:"ATTR (transthyretin) amyloidosis {OT}"},
        {t:"prose", text:"ATTR amyloidosis is caused by the deposition of transthyretin (TTR) amyloid fibrils in various tissues. Aging or genetic mutations can cause TTR proteins to misfold, aggregate and form insoluble amyloid fibrils."},
        {t:"table", title:"Table · Wild-type versus variant ATTR {OT}", head:["","Wild-type ATTR (ATTRwt)","Variant ATTR (ATTRv)"], rows:[
          ["**Cause**","Aggregation of normal (wild-type) TTR due to aging","An autosomal dominant inherited disorder caused by mutations in the TTR gene"],
          ["**Organs**","Mainly affects the heart, causing cardiac amyloidosis; deposits may also occur in **connective tissues such as ligaments**","Different TTR variants tend to affect different organs: peripheral and autonomic nerves, giving **familial amyloid polyneuropathy**, or the **heart**, giving **familial cardiomyopathy (ATTRv-CM)**"],
          ["**Who gets it**","Usually occurs in men older than `70` years","Depends on the variant inherited"],
          ["**Rank**","The second most common form of systemic amyloidosis","Rarer"],
          ["**Severity**","Progressive with age","Disease severity varies because the penetrance of the mutation differs among individuals; some develop severe disease while others may remain asymptomatic"]
        ]},
        {t:"head", text:"AA (amyloid-associated) amyloidosis {OT}"},
        {t:"prose", text:"AA amyloidosis, previously called secondary amyloidosis, is a systemic form caused by deposition of AA protein. It **occurs secondary to chronic inflammatory conditions**."},
        {t:"table", title:"Table · Conditions associated with AA amyloidosis {OT}", head:["Group","Examples"], rows:[
          ["**Connective tissue disease**","Rheumatoid arthritis, the most common association; other connective tissue diseases such as **ankylosing spondylitis**"],
          ["**Inflammatory bowel disease**","Including **Crohn disease** and **ulcerative colitis**"],
          ["**Chronic infections**","**Tuberculosis, bronchiectasis and chronic osteomyelitis** were previously important causes"],
          ["**Cancers**","Especially **renal cell carcinoma** and **Hodgkin lymphoma**"]
        ]},
        {t:"flow", label:"Diagram 5", title:"AA amyloidosis, in the trans's short form", nodes:[
          {t:"Chronic inflammation", sub:"Rheumatoid arthritis, inflammatory bowel disease, chronic infection"},
          {t:"Increased IL-1 and IL-6", sub:"Cytokines released during chronic inflammation"},
          {t:"Increased SAA production by the liver", sub:"Persistent inflammation leads to continuously elevated SAA levels"},
          {t:"Incomplete degradation of SAA", sub:"Normally SAA is broken down by macrophage-derived enzymes; incomplete degradation or structural abnormalities of SAA allow the insoluble AA protein to form"},
          {t:"AA amyloid deposition in tissues", sub:"Systemic deposits follow"}
        ]},
        {t:"head", text:"Other types of amyloidosis {OT}"},
        {t:"table", title:"Table · The remaining categories {OT}", head:["Type","Detail"], rows:[
          ["**Familial**","For example **FMF**, where **chronic inflammation** leads to **AA amyloid**"],
          ["**Hemodialysis-associated**","**Beta-2-microglobulin deposition**, often causing **carpal tunnel syndrome**"],
          ["**Localized**","**Deposits limited to one organ**, commonly lung, larynx, skin, bladder or tongue"],
          ["**Endocrine**","Seen in some **endocrine tumors** and in **type 2 diabetes**; amyloid in medullary thyroid carcinoma is diagnostically helpful"]
        ]},
        {t:"head", text:"Morphology and diagnosis"},
        {t:"table", title:"Table · Which organs, by amyloid type {OT}", head:["Type","Organs commonly affected"], rows:[
          ["**AA amyloidosis**","Kidneys, liver, spleen, lymph nodes, adrenals and thyroid"],
          ["**AL amyloidosis**","Heart, GI tract, respiratory tract, peripheral nerves, skin and tongue"]
        ]},
        {t:"prose", text:"Amyloid deposits are extracellular and gradually compress and damage surrounding cells."},
        {t:"table", title:"Table · Diagnosis {MK}", head:["Method","Finding"], rows:[
          ["**Congo red stain, ordinary light**","**Pink or red deposits**; the trans also describes **salmon-pink deposits** in the kidney {OT}"],
          ["**Congo red stain, polarized light**","**Apple-green birefringence**, which is **characteristic of amyloid**"],
          ["**Electron microscopy, immunohistochemistry and mass spectrometry**","**Can help identify the amyloid type**"],
          ["**Biopsy sites**","Diagnosis is **confirmed by biopsy and Congo red staining**; abdominal fat aspiration may also help diagnose systemic amyloidosis"]
        ]},
        {t:"figrow", label:"Figures No. 57 to 59", caption:"Congo red staining and the kidney in amyloidosis", figs:[
          {slot:"m6.2-f57", label:"Figure No. 57 · Congo red, light microscopy", caption:"Salmon-pink extracellular deposits", describes:"A Congo red-stained section photographed under ordinary light in which vessel walls and interstitial deposits take up a homogeneous pink-red colour against paler surrounding tissue."},
          {slot:"m6.2-f58", label:"Figure No. 58 · Congo red, polarizing microscopy", caption:"Apple-green birefringence", describes:"The same kind of Congo red-stained section viewed under polarized light, in which the amyloid deposits glow a distinctive green against a dark background."},
          {slot:"m6.2-f59", label:"Figure No. 59 · Amyloidosis of the kidney", caption:"Deposits in glomeruli and vessels", describes:"A histology micrograph of renal cortex in which the glomerular tufts are expanded and largely replaced by homogeneous pink acellular material, with similar deposits thickening the walls of adjacent arterioles."}
        ]},
        {t:"table", title:"Table · Organ findings in amyloidosis {OT}", head:["Organ","Finding"], rows:[
          ["**Kidney**","The most common and serious site. Deposits are **mainly in the glomeruli**, causing progressive damage and narrowing of capillaries. In the kidney, deposits are seen **in vessels and glomeruli**"],
          ["**Spleen**","**May cause splenomegaly**; patterns include **sago spleen** and **lardaceous spleen**"],
          ["**Liver**","**Causes hepatomegaly**; deposits **compress and cause atrophy of hepatocytes**, and on Congo red there are pink-red deposits in the walls of blood vessels and along hepatic sinusoids"],
          ["**Heart**","Deposits in the **myocardium** can cause **cardiac dysfunction** and damage the conduction system, leading to **ECG abnormalities**"],
          ["**Tongue**","**Macroglossia**"],
          ["**Peripheral nerves**","**Neuropathy**"],
          ["**Carpal ligament and joints in long-term hemodialysis**","**Carpal tunnel syndrome**"]
        ]},
        {t:"head", text:"Clinical features and prognosis {OT}"},
        {t:"table", title:"Table · Clinical features of amyloidosis {OT}", head:["System","Features"], rows:[
          ["**General**","Symptoms depend on the amount and location of amyloid deposits. Early symptoms may include **weakness, weight loss, lightheadedness and syncope**"],
          ["**Kidneys**","**Proteinuria**, then **nephrotic syndrome**, then **progressive kidney failure and uremia**"],
          ["**Heart**","**Heart failure, conduction abnormalities, arrhythmias** and sometimes **restrictive cardiomyopathy**"],
          ["**Gastrointestinal tract**","**Malabsorption, diarrhea and digestive problems**; tongue involvement may cause macroglossia, difficulty speaking and swallowing"],
          ["**Blood vessels**","**Increased vascular fragility can cause bleeding.** In AL amyloidosis, binding of factor X may cause severe bleeding"],
          ["**Prognosis**","**Generalized amyloidosis has a poor prognosis**; the outcome depends on the type and control of the underlying disease"]
        ]}
      ]
    },
/* M6.2 part m: section XXV mnemonics and final review, closing the sections array */
    {
      id: "m6.2-s25",
      title: "XXV. Final Review: The Whole Module on Two Screens",
      blocks: [
        {t:"prose", text:"Four questions carry this module. Why did tolerance fail? Which effector is doing the damage? Which organ pays? And what is the one-line marker? Run the tables below against each disease and the module collapses into something you can hold."},
        {t:"table", title:"Table · The systemic autoimmune diseases, side by side {MK}", head:["Disease","Defining antibody","Signature lesion","One-line hook"], rows:[
          ["**SLE**","**Anti-dsDNA** and **anti-Sm**, with ANA as the screen","**Immune complex deposition**; diffuse lupus nephritis class IV with the **wire loop**","Type III mostly, with some Type II; `9` to `1` female; four of the criteria"],
          ["**Drug-induced lupus**","**Anti-histone**","Skin and serositis, **renal and CNS spared**","Hydralazine, procainamide, isoniazid, D-penicillamine"],
          ["**Chronic discoid lupus**","**ANA positive, anti-dsDNA negative**","Scarring plaques with follicular plugging","`5` to `10`% go systemic"],
          ["**Sjogren syndrome**","**SS-A (Ro)** and **SS-B (La)**, speckled","**Lymphocytic destruction of lacrimal and salivary glands**","Dry eyes, dry mouth, risk of marginal zone lymphoma"],
          ["**Systemic sclerosis, diffuse**","**DNA topoisomerase I (anti-Scl 70)**","**Dense dermal collagen**, interstitial lung fibrosis","Pulmonary disease is the leading cause of death"],
          ["**Systemic sclerosis, limited**","**Anti-centromere**","Skin confined to fingers, forearms and face","**CREST**"],
          ["**Mixed connective tissue disease**","**High titre anti-U1-RNP**","Overlap of SLE, sclerosis and myositis","May evolve into SLE or systemic sclerosis"],
          ["**IgG4-related disease**","**Raised serum IgG4**","**Storiform fibrosis** with **obliterative phlebitis**","Middle-aged and older men, any organ"]
        ]},
        {t:"table", title:"Table · The four graft rejections {MK}", head:["Pattern","Timing","Effector","Lesion"], rows:[
          ["**Hyperacute**","**Minutes to hours**","**Preformed antibody** plus complement","Fibrinoid necrosis, thrombosis, cyanotic mottled anuric kidney"],
          ["**Acute cellular**","Days to weeks","**CD8+ CTLs and CD4+ cells**","**Tubulitis** (type 1), **endotheliitis** (type 2), vessel necrosis (type 3)"],
          ["**Acute antibody-mediated**","Days to weeks","**Antibody plus classical complement**","**Capillaritis**, **C4d** in peritubular capillaries, focal thrombosis"],
          ["**Chronic**","Months to years","**T cells and alloantibody**, via cytokines","**Graft arteriosclerosis**, interstitial fibrosis, transplant glomerulopathy"]
        ]},
        {t:"table", title:"Table · The primary immunodeficiencies in one grid {MK}", head:["Disease","Gene or defect","Immunologic finding","Clinical hook"], rows:[
          ["**LAD 1**","**Beta-2 integrins** of LFA-1 and Mac-1","Leukocytes cannot adhere firmly","Cannot reach the site of inflammation"],
          ["**LAD 2**","**Fucosyl transferase**, absent sialyl-Lewis X","Rolling fails","Same end result as LAD 1"],
          ["**Chediak-Higashi**","**LYST**, autosomal recessive","**Giant granules in leukocytes**, neutropenia","Albinism, nerve defects, bleeding"],
          ["**Chronic granulomatous disease**","**Phagocyte oxidase**","No oxidative burst","X-linked membrane component, AR cytoplasmic component"],
          ["**C2 deficiency**","Early classical pathway","Most common complement deficiency","Ranges from silent to recurrent infection"],
          ["**C5 to C9 deficiency**","Membrane attack complex","Cannot lyse","**Recurrent Neisseria**"],
          ["**C1 inhibitor deficiency**","Regulator","Unchecked bradykinin","**Hereditary angioedema**"],
          ["**X-linked SCID**","**Common gamma chain**, defective **IL-7** signalling","No T cells, low NK cells (IL-15)","`50` to `60`% of SCID; boys"],
          ["**AR SCID**","**ADA deficiency**","Toxic deoxyadenosine kills immature lymphocytes","Hassall's corpuscle remnants in the thymus"],
          ["**X-linked agammaglobulinemia**","**BTK** at Xq21.22","No B cells, no plasma cells, empty germinal centres","Appears at `6` months; Boys = Bruton; IVIG"],
          ["**DiGeorge**","**22q11 deletion**","Thymic hypoplasia, variable T-cell loss","**CATCH 22**, tetany from hypocalcemia"],
          ["**Hyper-IgM**","**CD40L** (X-linked, `70`%), **CD40 or AID** (AR)","High IgM, no IgA or IgE, low IgG","Pyogenic infection plus Pneumocystis"],
          ["**Common variable immunodeficiency**","Unknown; B cells cannot become plasma cells","Hypogammaglobulinemia, **hyperplastic germinal centres**","Childhood or adolescence; gastric cancer risk"],
          ["**Selective IgA deficiency**","Impaired naive B to IgA plasma cell","Very low serum and secretory IgA","Usually silent; **anaphylaxis on transfusion**"],
          ["**X-linked lymphoproliferative disease**","**SAP**","Cannot clear EBV, no germinal centres","Fatal infectious mononucleosis, B-cell tumours"],
          ["**Wiskott-Aldrich**","**WASP** at Xp11.23","Elevated IgA and IgE","**WA-TER**: thrombocytopenia, eczema, recurrent infection"],
          ["**Ataxia telangiectasia**","**ATM** on chromosome `11`","Defective IgA and IgG2, T-cell defects","Ataxia, ocular telangiectasia, tumours"]
        ]},
        {t:"table", title:"Table · HIV in one column {MK}", head:["Question","Answer"], rows:[
          ["**Receptor and coreceptors**","**CD4** plus **CCR5 (R5, M-tropic)** or **CXCR4 (X4, T-tropic)**"],
          ["**Envelope proteins**","**gp120** binds, **gp41** fuses"],
          ["**Diagnostic core antigen**","**p24**, detected by ELISA"],
          ["**Three enzymes**","**Protease, reverse transcriptase, integrase**"],
          ["**Daily turnover**","**`100` billion virions**, `1` to `2` billion CD4+ T cells per `24` hours"],
          ["**Marker of progression**","**Viral load** for progression and virologic response; **CD4 count** for immune status and short-term progression"],
          ["**Seroconversion**","`3` to `7` weeks; acute retroviral syndrome at **`3` to `6` weeks**"],
          ["**Chronic phase**","`7` to `10` years; rapid progressors **`2` to `3` years**; nonprogressors **`1`%**"],
          ["**Commonest opportunistic pneumonia**","**Pneumocystis jirovecii**, in `15` to `30`% of untreated patients"],
          ["**Commonest neoplasm**","**Kaposi sarcoma**, caused by **HHV8**"],
          ["**CNS**","**Neurons are not infected**; injury is by **microglial** IL-1, TNF, IL-6 and by gp120 and gp41"]
        ]},
        {t:"table", title:"Table · Amyloid in one column {MK}", head:["Question","Answer"], rows:[
          ["**Three forms**","**AL** from light chains, **ATTR** from transthyretin, **AA** from serum amyloid A"],
          ["**Fibril width**","**`8` to `10` nm**, continuous and nonbranching"],
          ["**Structure that stains**","**Beta-pleated sheet**"],
          ["**Stain, ordinary light**","**Congo red**, pink to salmon-red"],
          ["**Stain, polarized light**","**Apple-green birefringence**"],
          ["**Composition**","`95`% fibrillar protein, `5`% serum amyloid P and glycoproteins"],
          ["**Most common form overall**","**AL**, previously called primary amyloidosis"],
          ["**Second most common systemic form**","**Wild-type ATTR**, in men over `70`, affecting the heart"],
          ["**Commonest association of AA**","**Rheumatoid arthritis**"],
          ["**Most common and serious organ**","**Kidney**, with deposits mainly in the glomeruli"]
        ]},
        {t:"key", label:"Ten lines that cover the most marks", items:[
          "**AIRE** puts peripheral antigens in the thymus; its loss gives **autoimmune polyglandular syndrome**.",
          "**FOXP3** loss gives **IPEX**; **CD25** is the IL-2 receptor alpha chain Tregs need.",
          "**Anergy** is recognition without **costimulation** by B7 to CD28; **CTLA-4** and **PD1** enforce it.",
          "SLE is mostly Type III, and **class IV diffuse lupus nephritis** is the severe and most common renal pattern.",
          "**Anti-dsDNA** gives homogenous and rim patterns; **anti-Sm** gives speckled; **anti-histone** means drug-induced.",
          "**Libman-Sacks** vegetations are **sterile, `1` to `3` mm and warty**; infective ones are larger and rheumatic ones smaller and on the lines of closure.",
          "**Hyperacute rejection** is **preformed antibody**; **C4d** marks **antibody-mediated** rejection.",
          "In **GVHD** the graft attacks the host: **CD8+** in acute, **CD4+** in chronic.",
          "**Bruton** has **no B cells**; **common variable immunodeficiency** has normal B cells that cannot become plasma cells.",
          "HIV needs CD4 plus a chemokine coreceptor, and **neurons are never infected**."
        ]}
      ]
    }
  ],
/* M6.2 part n: cram sheet */
  summary: [
    "## I. Autoimmune diseases overview",
    "Autoimmune disease → immune reactions against self antigens",
    "Organ-specific → directed against a single organ or tissue",
    "Type 1 DM → pancreatic islets destroyed by autoreactive T cells",
    "Multiple sclerosis → attack against myelin in the central nervous system",
    "Systemic → reactions against widespread antigens, many organ systems",
    "SLE is the prototypical systemic disease, multiple organs attacked",
    "Loss of self tolerance is the central pathogenesis of autoimmune disease",
    "## II. Immunologic tolerance",
    "Tolerance → unresponsiveness to an antigen induced by exposure of lymphocytes to it",
    "Self-tolerance → lack of responsiveness to an individual's own antigens",
    "Central tolerance happens in central lymphoid organs",
    "Thymus for T cells, bone marrow for B cells",
    "Peripheral tolerance in lymph nodes, spleen, Peyer's patches, appendix, adenoids",
    "## III. Central tolerance",
    "Self-reactive clones recognizing self antigens during maturation are killed or rendered harmless",
    "Also called negative selection or clonal deletion",
    "AIRE stimulates expression of peripheral tissue-restricted self antigens in the thymus",
    "AIRE promotes differentiation of thymic epithelial cells",
    "Self-reactive T cell → apoptosis before release into peripheral blood",
    "AIRE gene mutation → autoimmune polyglandular syndrome",
    "CD4+ T-cell lineage → regulatory T cells",
    "B cells → receptor editing, antigen receptor gene rearrangement",
    "No gene rearrangement → apoptosis of B cell within the bone marrow",
    "## IV. Peripheral tolerance",
    "Three arms → anergy, suppression by regulatory T cells, deletion by apoptosis",
    "Anergy → functional unresponsiveness",
    "Two signals needed → peptide with self MHC, plus costimulation",
    "Costimulation → B7-1 and B7-2 from APCs binding CD28 on T cells",
    "CTLA-4 binds B7 and reduces availability for CD28, causing anergy",
    "PD1 binds PDL-1 and PDL-2 and blocks activation of T cells",
    "Mature B cells can become anergic when helper T-cell signals are absent",
    "Regulatory CD4+ T cells express CD25, the alpha chain of the IL-2 receptor, and FOXP3",
    "FOXP3 mutation → IPEX, immune dysregulation polyendocrinopathy enteropathy X-linked",
    "IL-2 or IL-2 receptor mutation → rare multiorgan autoimmune disease",
    "Tregs protect the fetus and tolerate commensal microbes",
    "Tregs inhibit immunity by secreting IL-10 and TGF-beta",
    "Deletion by apoptosis → BIM mitochondrial pathway, Fas-FasL death receptor",
    "BCL-2 and BCL-X are antiapoptotic and are inhibited during deletion",
    "## V. Autoimmunity: pathogenesis",
    "Arises from inherited susceptibility genes plus environmental triggers",
    "Complex multigenic disorder, not Mendelian",
    "Principles → defective tolerance, abnormal display of self antigens, inflammation",
    "MHC in humans is the HLA gene complex on chromosome 6",
    "HLA-B27 is a class I allele; strongest association is ankylosing spondylitis",
    "HLA-B27 raises ankylosing spondylitis risk 100 to 200 times",
    "Most HLA-B27 carriers do not develop disease",
    "PTPN22 → rheumatoid arthritis, type 1 DM, inflammatory bowel disease",
    "PTPN22 alters negative selection, letting self-reactive T cells proliferate",
    "IL2RA or CD25 mutation → multiple sclerosis and type 1 DM, Treg function affected",
    "NOD2 → inflammatory bowel disease, cytoplasmic bacterial sensor in Paneth cells",
    "Infections upregulate costimulators on APCs → breakdown of anergy",
    "Molecular mimicry → antigens sharing amino acid sequences with self antigens",
    "Rheumatic heart disease → anti-streptococcal M protein cross-reacts with myocardium",
    "Infections may also protect, by promoting low-level IL-2 production",
    "Other triggers → UV light, gut microbiome, local tissue injury",
    "Autoimmunity female to male 9 to 1 in childbearing ages 15 to 49",
    "## VI. General features",
    "Chronic course with relapses and remissions, damage often progressive",
    "Epitope spreading → damage releases other antigens, recruiting new clones",
    "Effectors → autoantibodies, and abnormal excessive Th1 and Th17 responses",
    "## VII. SLE overview",
    "SLE → multiple organs, vast array of autoantibodies, especially ANAs",
    "Mixture of Type II and Type III, but majority is Type III",
    "Skin, joints, kidneys and serosal membranes are prominently injured",
    "Prevalence up to 1 in 2500; 1 in 700 among women of childbearing age",
    "Female to male 9 to 1; African, Hispanic and Asian predilection",
    "Peak incidence in the 20s and 30s",
    "Diagnosis → four criteria at any time, at least one clinical and one immunologic",
    "Complement is reduced because it is consumed by deposited immune complexes",
    "ANA is the screening test, sensitive but not specific",
    "Anti-dsDNA and anti-Sm are more specific",
    "Direct Coombs test detects anti-red cell antibodies in the serum",
    "## VIII. SLE autoantibodies and ANA patterns",
    "Autoantibodies are the hallmark of SLE",
    "Anti-dsDNA and Smith antigen are virtually diagnostic but not always present",
    "Anti-dsDNA → homogenous or diffuse nuclear, and rim or peripheral pattern",
    "Smith antigen → speckled pattern",
    "Anti-dsDNA specificity 40 to 60 per cent; anti-Sm 20 to 30 per cent",
    "U1-RNP 30 to 40 per cent, not highly specific for SLE",
    "Generic ANAs seen in 95 to 100 per cent, sensitive but not specific",
    "SS-A and SS-B are also positive in Sjogren",
    "Indirect immunofluorescence uses patient serum against human epithelial cells",
    "A fluorochrome gives the glow to antibodies attached to the antigens",
    "Homogenous pattern → chromatin, double-stranded DNA, occasionally histones",
    "Only 40 to 60 per cent of SLE patients show the homogenous pattern",
    "Coarse speckled → ribonucleoproteins, Sm, SS-A and SS-B",
    "Rim or peripheral → dsDNA and nuclear envelope proteins, SLE and PSC",
    "Patterns are not exclusive and must be correlated with clinical manifestation",
    "Nucleolar patterns are most often seen in systemic sclerosis",
    "Antiphospholipid antibodies in 30 to 40 per cent of lupus patients",
    "They attack prothrombin, annexin V, beta-2 glycoprotein I, protein S and protein C",
    "Antiphospholipid antibody syndrome gives thrombosis despite loss of anticoagulants",
    "Antibodies bind cardiolipin, giving a false-positive syphilis test",
    "Lupus anticoagulant derangea the partial thromboplastin time in vitro",
    "## IX. SLE pathogenesis and tissue injury",
    "Fundamental defect is failure of the mechanisms that maintain self tolerance",
    "HLA-DQ locus linked to anti-dsDNA, anti-Sm and antiphospholipid antibodies",
    "Failure of B-cell tolerance from defective elimination of self-reactive B cells in marrow",
    "UV breaks DNA strands, alters DNA and induces apoptosis",
    "UV also stimulates keratinocytes to produce IL-1",
    "Sex bias due to hormones and genes on the X chromosome",
    "Drug-induced SLE → hydralazine, procainamide, isoniazid, D-penicillamine",
    "Immune complexes are the most common mechanism of injury, Type III",
    "DNA-anti-DNA complexes in glomeruli and small blood vessels, low serum complement",
    "Autoantibodies to RBCs, WBCs and platelets are Type II",
    "Anemia is the most common disorder at 50 per cent",
    "Immune thrombocytopenic purpura in 10 per cent",
    "Secondary APS → venous and arterial thrombosis, miscarriages, cerebral or ocular ischemia",
    "Neuropsychiatric manifestations → antibodies cross the blood-brain barrier",
    "LE cell → phagocytic leukocyte that engulfed the denatured nucleus of an injured cell",
    "Hematoxylin or LE body ingested by a viable neutrophil, nucleus pushed to periphery",
    "## X. SLE clinical features",
    "Hematologic 100 per cent, arthritis 80 to 90, skin 85, renal 50 to 70",
    "Blood vessels → acute necrotizing vasculitis with fibrinoid necrosis",
    "Chronic vessels → fibrous thickening with luminal narrowing",
    "Class I minimal mesangial, normal on light microscopy",
    "Class II mesangial proliferative, mesangial cell proliferation",
    "Class III focal, under 50 per cent of glomeruli, crescent formation",
    "Class IV diffuse, over 50 per cent, severe form and most common",
    "Class IV shows wire loop lesions from subendothelial deposits",
    "Class V membranous, diffuse capillary wall thickening from subepithelial deposits",
    "Class VI advanced sclerosing, over 90 per cent, end-stage renal disease",
    "Normal glomerulus has 2 to 3 mesangial cells or 1 endothelial cell",
    "Skin → liquefactive degeneration of the basal layer, edema at dermoepidermal junction",
    "Immunofluorescence shows Ig and complement along the dermoepidermal junction",
    "CVS → valvular thickening, and Libman-Sacks nonbacterial verrucous endocarditis",
    "Libman-Sacks vegetations are sterile, 1 to 3 mm, warty",
    "Infective endocarditis vegetations are larger",
    "Rheumatic vegetations are smaller and confined to lines of closure",
    "Joints → nonerosive synovitis with little deformity, unlike rheumatoid arthritis",
    "CNS → no clear morphologic abnormality, inflammation by microglia and macrophages",
    "Spleen → splenomegaly, capsular thickening, follicular hyperplasia, onion-skin lesions",
    "Lungs → pleuritis and pleural effusion in almost 50 per cent",
    "## XI. Other types of lupus",
    "Chronic discoid lupus → skin plaques, follicular plugging, elevated erythematous border",
    "Discoid is ANA positive but anti-dsDNA negative; 5 to 10 per cent become systemic",
    "Subacute cutaneous lupus → widespread superficial non-scarring rash",
    "Subacute cutaneous lupus is anti-SSA positive with HLA-DR3 phenotype",
    "Drug-induced lupus → anti-histone antibodies, renal and CNS involvement uncommon",
    "## XII. Sjogren syndrome",
    "Dry eyes keratoconjunctivitis sicca, dry mouth xerostomia",
    "Immunologically mediated destruction of lacrimal and salivary glands",
    "Primary is isolated; secondary is with another autoimmune disease",
    "Most common association of secondary Sjogren is rheumatoid arthritis",
    "Driven by activated CD4+ helper T cells and some B cells and plasma cells",
    "High risk of developing marginal B-zone lymphoma",
    "SS-A (Ro) and SS-B (La) are ribonucleoprotein antigens, speckled pattern",
    "Sjogren-like disease with human T-lymphotropic virus, HIV and hepatitis C",
    "Peak incidence females between 50 and 60 years",
    "Mikulicz syndrome → lacrimal and salivary gland enlargement from any cause",
    "## XIII. Systemic sclerosis",
    "Chronic inflammation from autoimmunity ending in fibrosis of skin and organs",
    "Widespread damage to small blood vessels, intimal proliferation, narrowing",
    "CD4+ T cells overproduce TGF-beta and IL-13, driving fibrosis",
    "Limited scleroderma → fingers, forearms and face, late visceral involvement",
    "Limited form presents as CREST, anti-centromere antibody 20 to 30 per cent",
    "Diffuse scleroderma → widespread skin at onset, early visceral involvement",
    "Diffuse form has DNA topoisomerase I or anti-Scl 70, 10 to 20 per cent",
    "Skin → diffuse sclerotic atrophy beginning distally, fibrosis of dermis",
    "Cutaneous ulceration from loss of blood supply, autoamputation can happen",
    "GI tract involved in 90 per cent, lower two-thirds of esophagus rubberhose-like",
    "Loss of villi from collagenous fibrous replacement causes malabsorption",
    "Musculoskeletal → synovitis, usually no joint destruction, myositis in 10 per cent",
    "Kidney → thickening of interlobular arteries by concentric intimal proliferation",
    "Hypertension in 30 per cent; renal failure causes about 50 per cent of deaths",
    "Clinical 50 to 60 years old, female to male 3 to 1, African descent",
    "Pulmonary disease is the major cause of death, from interstitial fibrosis",
    "RNA polymerase III → acute onset, scleroderma renal crisis, cancer",
    "## XIV. Myositis, MCTD, PAN and IgG4",
    "Inflammatory myositis → polymyositis, dermatomyositis, inclusion body myositis",
    "Mixed connective tissue disease overlaps SLE, systemic sclerosis and myositis",
    "MCTD has high titers of antibodies to U1-ribonucleoprotein",
    "MCTD may evolve into SLE or systemic sclerosis over time",
    "Polyarteritis nodosa → necrotizing inflammation of blood vessel walls, noninfectious",
    "IgG4-related disease → IgG4 plasma cells, fibrosis, obliterative phlebitis, high serum IgG4",
    "IgG4-related disease most often affects middle-aged and older men",
    "## XV. Transplant rejection and hyperacute rejection",
    "T lymphocytes and antibodies against graft antigens destroy tissue grafts",
    "Allograft is same species; xenograft is one species to another",
    "Recognition of donor HLA antigens foreign to the recipient",
    "CD8+ become CTLs; CD4+ become cytokine-producing Th1 effectors",
    "Direct allorecognition → recipient T cell sees intact donor MHC on donor cells",
    "Direct allorecognition drives acute T-cell mediated rejection",
    "Indirect allorecognition → recipient APC presents donor peptide",
    "Indirect allorecognition drives chronic rejection",
    "Hyperacute rejection → preformed antibodies against graft endothelial antigens",
    "Hyperacute rejection occurs minutes to hours after transplantation",
    "Kidney becomes cyanotic, mottled and anuric, with fibrinoid necrosis and thrombi",
    "Preformed antibodies are natural IgM against blood groups or anti-MHC from exposure",
    "Hyperacute rejection is rare because of blood typing and crossmatch",
    "## XVI. Acute rejection",
    "Acute rejection is mediated by T cells and antibodies against graft alloantigens",
    "CD8+ CTLs destroy the graft directly",
    "CD4+ produce cytokines recruiting macrophages and neutrophils",
    "Tubulointerstitial pattern or tubulitis is type 1",
    "Vascular pattern type 2 is inflammation of vessels",
    "Vascular pattern type 3 is necrosis of vessel walls",
    "Acute antibody-mediated rejection is vascular or humoral rejection",
    "Antibodies bind endothelium and activate complement by the classical pathway",
    "Damage to glomeruli and peritubular capillaries is capillaritis",
    "C4d deposition in peritubular capillaries marks antibody-mediated rejection",
    "## XVII. Chronic rejection and graft survival",
    "Chronic rejection is indolent, over months or years, with progressive loss of function",
    "Interstitial fibrosis and narrowing of graft blood vessels, graft arteriosclerosis",
    "T cells secrete cytokines stimulating fibroblasts and vascular smooth muscle",
    "Kidney is the prototype because it is the most common solid organ transplanted",
    "Transplant glomerulopathy shows duplication of the capillary basement membrane",
    "HLA matching uses HLA-A, HLA-B and HLA-DR, at least 6-antigen matching",
    "HLA matching matters most in kidney, not usually required for liver, heart or lung",
    "Steroids reduce inflammation; mycophenolate mofetil inhibits lymphocyte proliferation",
    "Tacrolimus inhibits calcineurin, which is responsible for T-cell responses",
    "Plasmapheresis is used for severe antibody-mediated rejection",
    "Immunosuppression → BK polyoma reactivation, EBV lymphoma, HPV carcinoma, Kaposi sarcoma",
    "## XVIII. HSC transplantation and GVHD",
    "HSC transplant treats hematologic malignancies and bone marrow failure syndromes",
    "Cells from bone marrow, peripheral blood or umbilical cord blood",
    "Recipient is irradiated or given chemotherapy so the stem cell niche goes back to zero",
    "GVHD → donor cells recognize host alloantigens and attack host tissues",
    "Acute GVHD is CD8+ and cytotoxic T lymphocytes, days to weeks",
    "Acute GVHD injures epithelium of skin, bile ducts and intestines",
    "Acute GVHD gives severe injury but is not heavily infiltrated by lymphocytes",
    "Chronic GVHD is CD4+, with cutaneous injury and dermal fibrosis",
    "Chronic GVHD gives recurrent life-threatening infections from a depleted immune system",
    "## XIX. Primary immunodeficiency: innate",
    "Primary immunodeficiency is caused by single-gene defects, inborn errors of immunity",
    "Manifests early in neonates, infants and childhood",
    "LAD 1 → beta-2 chain integrins shared by LFA-1 and Mac-1",
    "LAD 2 → absence of sialyl-Lewis X from fucosyl transferase mutations",
    "Without adhesion, leukocytes cannot reach the site of inflammation",
    "Chediak-Higashi → giant granules in leukocytes, autosomal recessive",
    "Chediak-Higashi is a defect in fusion of phagosomes and lysosomes",
    "LYST mutations impair lysosomal trafficking",
    "Chediak-Higashi affects melanocytes giving albinism, CNS, and platelets",
    "Chronic granulomatous disease → defect in phagocyte oxidase generating superoxide",
    "CGD X-linked is the membrane component, autosomal recessive the cytoplasmic",
    "C2 deficiency is the most common complement protein deficiency",
    "C3 deficiency → serious pyogenic infections and immune-complex glomerulonephritis",
    "C5 to C9 → MAC deficiency with recurrent Neisseria",
    "C1 inhibitor deficiency → hereditary angioedema with increased bradykinin",
    "C1q deficiency → SLE-like autoimmune disease",
    "TLR3 defect → recurrent herpes simplex encephalitis",
    "MyD88 defects → destructive bacterial pneumonias",
    "## XX. Primary immunodeficiency: adaptive",
    "SCID affects both humoral and cell-mediated immunity",
    "SCID infants have thrush, diaper rash and failure to thrive",
    "Maternal T cells crossing the placenta attack the fetus, a form of GVHD",
    "X-linked SCID is most common, 50 to 60 per cent, more common in boys",
    "X-linked SCID is a mutation in the common gamma chain of cytokine receptors",
    "Defective IL-7 signaling blocks the earliest stages of T-cell development",
    "The common gamma chain is also in the IL-15 receptor, so NK cells are deficient",
    "Autosomal recessive SCID is most often adenosine deaminase deficiency",
    "ADA deficiency accumulates deoxyadenosine, toxic to immature lymphocytes",
    "RAG mutations block assembly of TCR and Ig genes, stopping T and B development",
    "JAK3 mutations have the same effect as gamma chain mutations",
    "In SCID the thymus is small and devoid of lymphoid cells",
    "HSC transplantation is the mainstay of SCID treatment",
    "X-linked agammaglobulinemia → pro-B and pre-B cells fail to mature",
    "Bruton has absent B cells, absent plasma cells, underdeveloped germinal centers",
    "Bruton tyrosine kinase BTK is located at Xq21.22",
    "Bruton does not become apparent until 6 months, because of maternal IgG",
    "Bruton infections → H. influenzae, S. pneumoniae, S. aureus, Giardia lamblia",
    "Bruton is treated with IVIG therapy",
    "DiGeorge → failure of the third and fourth pharyngeal pouches",
    "DiGeorge gives thymic hypoplasia, hypocalcemia from absent parathyroids, tetany",
    "DiGeorge is a 22q11 germline deletion in 90 per cent of cases",
    "CATCH 22 → cardiac anomalies, abnormal facies, thymic hypoplasia, cleft palate, hypocalcemia",
    "Hyper-IgM → normal or elevated IgM, no IgA or IgE, low IgG",
    "Hyper-IgM X-linked form is CD40L on Xq26, about 70 per cent",
    "Autosomal recessive hyper-IgM involves CD40 or activation-induced cytidine deaminase",
    "AID is required for Ig class switching and affinity maturation",
    "Common variable immunodeficiency → hypogammaglobulinemia, normal B-cell numbers",
    "CVID B cells cannot differentiate into plasma cells, germinal centers are hyperplastic",
    "CVID onset is later, in childhood or adolescence, with equal sex incidence",
    "CVID carries high risk of autoimmune disease and gastric cancer",
    "Selective IgA deficiency → impaired naive B to IgA plasma cell differentiation",
    "Most IgA-deficient individuals are asymptomatic",
    "Transfusion of IgA-containing blood can cause fatal anaphylaxis",
    "X-linked lymphoproliferative disease → inability to eliminate EBV",
    "XLP is due to mutations in SLAM-associated protein in about 80 per cent",
    "SAP is required for development of T follicular helper cells",
    "Th1 defects → Mendelian susceptibility to mycobacterial infection",
    "Th17 defects → Job syndrome and chronic mucocutaneous candidiasis",
    "## XXI. Immunodeficiency with systemic disease",
    "Wiskott-Aldrich is X-linked recessive, WASP gene at Xp11.23",
    "WASP is involved in cytoskeleton-dependent cell migration and signal transduction",
    "Wiskott-Aldrich has elevated IgA and IgE",
    "WA-TER triad → thrombocytopenia, eczema, recurrent bacterial infections",
    "Ataxia telangiectasia is autosomal recessive with abnormal gait",
    "ATM gene on chromosome 11 encodes a protein kinase",
    "Loss of ATM causes tumor formation, impairs cerebellum, prevents DNA repair",
    "Ataxia telangiectasia has defective IgA and IgG2 as well as T-cell defects",
    "## XXII. Secondary immunodeficiency and HIV",
    "Secondary immunodeficiency from cancer, infection, malnutrition, immunosuppression",
    "AIDS hallmark → profound immunosuppression, opportunistic infection, tumors, neurologic disease",
    "Philippines had about 29,600 new HIV infections in 2024",
    "At least 57 Filipinos newly diagnosed with HIV every day in 2025",
    "Males who have sex with males account for more than 50 per cent of reported cases",
    "Three routes → sexual contact, parenteral inoculation, mother to newborn",
    "Sexual transmission accounts for more than 75 per cent of all cases worldwide",
    "Mother-to-infant by transplacental spread, delivery, or breast milk",
    "HIV is a nontransforming retrovirus of the lentivirus family",
    "HIV-1 predominates in the US, Europe and Central Africa; HIV-2 in West Africa and India",
    "Core contains p24 capsid, p7 or p9 nucleocapsid, two RNA copies, three enzymes",
    "p24 is the most abundant viral antigen, detected by ELISA",
    "Matrix protein p17 lies beneath the envelope",
    "Envelope glycoproteins gp120 and gp41 are critical for infection",
    "gag encodes p17, p24, p7 and p6",
    "pol encodes p10, reverse transcriptase, RNAse H and p32",
    "env encodes gp41 and gp120",
    "HIV uses CD4 as receptor and chemokine receptors CCR5 and CXCR4 as coreceptors",
    "R5 strains use CCR5 and are M-tropic; X4 strains use CXCR4 and are T-tropic",
    "Reverse transcription gives double-stranded cDNA, the proviral DNA",
    "HIV infects memory and activated T cells, inefficiently infects naive resting T cells",
    "APOBEC3G introduces cytosine to uracil mutations in viral DNA",
    "Viral life cycle completes only after cell activation, and replication lyses the cell",
    "## XXIII. HIV pathogenesis and natural history",
    "100 billion virions and 1 to 2 billion CD4+ T cells die every 24 hours",
    "Latent virus lurks in as many as 0.05 per cent of CD4+ cells in lymph nodes",
    "Virus lurks in follicular helper T cells, and CD8+ CTLs are excluded from germinal centers",
    "Macrophages express coreceptors and low levels of CD4",
    "Vpr gene allows HIV-1 to infect terminally differentiated non-dividing macrophages",
    "In lungs and brain 10 per cent or more of macrophages are infected",
    "Follicular dendritic cells in germinal centers are potential reservoirs",
    "B-cell activation from EBV reactivation, gp41, and IL-6 from infected macrophages",
    "Plasma cells increase, giving hypergammaglobulinemia and marrow plasmacytosis",
    "HIV-associated neurocognitive disorder is HAND",
    "Neurons are not infected; injury is by microglial IL-1, TNF and IL-6",
    "Nitric oxide induced by gp41 also damages neurons",
    "Seroconversion usually within 3 to 7 weeks of exposure",
    "Acute retroviral syndrome 3 to 6 weeks after infection, resolves spontaneously",
    "Viral set point predicts the rate of CD4 decline",
    "CD4 count is the most reliable short-term indicator of disease progression",
    "Current practice starts ART in all individuals regardless of CD4 count or viral load",
    "During latency HIV destroys up to 2 billion CD4+ T cells every day",
    "Chronic phase lasts 7 to 10 years in the common course",
    "Rapid progressors telescope the chronic phase to 2 to 3 years",
    "Nonprogressors are 1 per cent, asymptomatic 10 years or more",
    "Opportunistic infections account for most deaths in untreated AIDS",
    "15 to 30 per cent of untreated patients develop Pneumocystis jirovecii pneumonia",
    "Kaposi sarcoma is caused by HHV8 and is the most common neoplasm in AIDS",
    "HHV8 is also linked to primary effusion lymphoma and Castleman disease",
    "Cervical cancer in females and anal cancer in males are increased",
    "ART targets reverse transcriptase, protease and integrase",
    "ART uses a combination of at least 3 effective drugs",
    "IRIS is paradoxical deterioration despite rising CD4 and falling viral load",
    "Long-term ART → lipoatrophy, lipoaccumulation, elevated lipids, insulin resistance",
    "## XXIV. Amyloidosis",
    "Misfolded proteins aggregate into fibrils deposited in extracellular tissues",
    "Amyloid is amorphous, eosinophilic, hyaline and extracellular",
    "Fibrils are continuous and nonbranching, 8 to 10 nm in diameter",
    "Protofilaments are arranged in a beta-pleated sheet structure",
    "The beta-pleated sheet is responsible for Congo red staining",
    "95 per cent fibrillar protein, 5 per cent serum amyloid P and other glycoproteins",
    "AL amyloid derives from immunoglobulin light chains of monoclonal plasma cells",
    "ATTR amyloid derives from transthyretin, which transports thyroxine and retinol",
    "AA amyloid derives from serum amyloid A, an acute-phase protein from the liver",
    "Misfolded proteins are normally removed by proteasomes or macrophages",
    "Localized amyloidosis deposits at the site of production; systemic deposits distantly",
    "Organ dysfunction results from distortion of normal tissue architecture",
    "AL amyloidosis was previously called primary amyloidosis and is most common",
    "AL is associated with multiple myeloma in about 5 to 15 per cent of patients",
    "Free light chains in blood and urine are Bence-Jones proteins",
    "Wild-type ATTR affects the heart of men older than 70, second most common systemic form",
    "Variant ATTR is autosomal dominant from TTR gene mutations",
    "Variant ATTR gives familial amyloid polyneuropathy or familial cardiomyopathy",
    "AA amyloidosis was previously called secondary amyloidosis",
    "Rheumatoid arthritis is the most common association of AA amyloidosis",
    "Chronic inflammation raises IL-1 and IL-6, driving hepatic SAA production",
    "Hemodialysis-associated amyloidosis is beta-2-microglobulin, causing carpal tunnel syndrome",
    "Amyloid in medullary thyroid carcinoma is diagnostically helpful",
    "Congo red gives pink-red deposits under ordinary light",
    "Apple-green birefringence under polarized light is characteristic of amyloid",
    "Abdominal fat aspiration may help diagnose systemic amyloidosis",
    "Kidney is the most common and most serious site, deposits mainly in glomeruli",
    "Spleen patterns are sago spleen and lardaceous spleen",
    "Tongue involvement causes macroglossia",
    "In AL amyloidosis, binding of factor X may cause severe bleeding",
    "Generalized amyloidosis has a poor prognosis"
  ],
/* M6.2 part o: exam bank, sections I to XIII */
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Autoimmune disease is defined by the trans as:", lvl:1, opts:["Immune reactions against transplanted tissue", "Immune reactions against self antigens", "Absence of any immune response to microbes", "Excessive responses to inhaled allergens"], a:1, r:"The trans's definition is **immune reactions against self antigens**. (Sec. I)"},
      {q:"Which disease is given as the prototypical systemic autoimmune disease?", lvl:1, opts:["Type 1 diabetes mellitus", "Systemic lupus erythematosus", "Multiple sclerosis", "Autoimmune hemolytic anemia"], a:1, r:"**SLE** is the prototypical systemic disease, with multiple organs attacked by inflammatory cells. (Sec. I)"},
      {q:"In type 1 diabetes mellitus, which structure is destroyed by autoreactive T cells?", lvl:1, opts:["The exocrine acini", "The pancreatic islets", "The common bile duct", "The hepatic sinusoids"], a:1, r:"The **pancreatic islets** are destroyed by autoreactive T cells, making it organ-specific. (Sec. I)"},
      {q:"Multiple sclerosis is an organ-specific attack against:", lvl:1, opts:["Myelin in the central nervous system", "Peripheral nerve axons only", "Cerebral blood vessel endothelium", "Astrocyte intermediate filaments"], a:0, r:"There is an attack against myelin in the central nervous system. (Sec. I)"},
      {q:"The central event in the pathogenesis of autoimmune disease is:", lvl:1, opts:["Loss of innate immunity", "Failure of complement regulation", "Loss of self tolerance", "Excess production of regulatory T cells"], a:2, r:"Loss of self tolerance is the central pathogenesis of autoimmune diseases. (Sec. I)"},
      {q:"Immunologic tolerance is defined as:", lvl:1, opts:["Unresponsiveness to an antigen induced by exposure of lymphocytes to that antigen", "Complete ignorance of an antigen that the immune system has never encountered", "The ability to produce antibody of several different isotypes against one antigen", "The destruction of any lymphocyte that leaves the thymus after maturation"], a:0, r:"Tolerance is unresponsiveness to an antigen induced by exposure of lymphocytes to that antigen. (Sec. II)"},
      {q:"Self-tolerance refers specifically to:", lvl:1, opts:["Lack of responsiveness to all protein antigens encountered", "Lack of responsiveness to an individual's own antigens", "Suppression of antibody production of every isotype", "Deletion of every lymphocyte that passes through the thymus"], a:1, r:"**Self-tolerance** is the lack of responsiveness to an individual's own antigens. (Sec. II)"},
      {q:"Central tolerance for T cells occurs in which organ?", lvl:1, opts:["The spleen", "The lymph nodes", "The thymus", "The Peyer's patches"], a:2, r:"**Thymus for T cells**, bone marrow for B cells. (Sec. II)"},
      {q:"Central tolerance for B cells occurs in which organ?", lvl:1, opts:["The thymic cortex and medulla", "The bone marrow", "The appendix and other gut lymphoid tissue", "The adenoids of the nasopharynx"], a:1, r:"**Bone marrow for B cells**. (Sec. II)"},
      {q:"Which of the following is NOT listed as a site of peripheral tolerance?", lvl:2, opts:["The spleen", "The thymus", "Peyer's patches", "The appendix"], a:1, r:"Peripheral tolerance happens in the **peripheral lymphoid organs**: lymph nodes, spleen, Peyer's patches, appendix and adenoids. The thymus is a central lymphoid organ. (Sec. II)"},
      {q:"Negative selection is also known as:", lvl:1, opts:["Clonal expansion", "Clonal deletion", "Receptor editing", "Affinity maturation"], a:1, r:"The trans gives **negative selection or clonal deletion** as the mechanism of central tolerance. (Sec. III)"},
      {q:"What does the AIRE protein do?", lvl:1, opts:["Stimulates expression of peripheral tissue-restricted self antigens in the thymus", "Deletes every T cell that recognises any microbial antigen in the periphery", "Transports secretory antibody across the mucosal epithelial barrier", "Blocks the costimulatory molecule CD28 on recently activated T cells"], a:0, r:"AIRE stimulates expression of peripheral tissue-restricted self antigens in the thymus and promotes differentiation of thymic epithelial cells. (Sec. III)"},
      {q:"A mutation in the AIRE gene causes:", lvl:1, opts:["Severe combined immunodeficiency", "Hereditary angioedema", "Autoimmune polyglandular syndrome", "Chronic granulomatous disease"], a:2, r:"Mutation in AIRE gene leads to autoimmune polyglandular syndrome. (Sec. III)"},
      {q:"If a maturing T cell is found to be self-reactive in the thymus, what happens to it?", lvl:1, opts:["It is exported and anergised later", "It undergoes apoptosis", "It becomes a cytotoxic T cell", "It is converted into a B lymphocyte"], a:1, r:"If that T cell is self-reactive it undergoes apoptosis, dying before release into the peripheral blood system. (Sec. III)"},
      {q:"Besides deletion, which cell type can a self-reactive CD4+ lineage cell become?", lvl:1, opts:["A plasma cell", "A natural killer cell", "A regulatory T cell", "A follicular dendritic cell"], a:2, r:"The CD4+ T-cell lineage can become regulatory T cells (Treg). (Sec. III)"},
      {q:"In the bone marrow, a self-reactive B cell first attempts:", lvl:1, opts:["Immediate apoptosis, without any attempt at receptor repair", "Class switching from the IgM isotype to the IgA isotype", "Receptor editing, which is antigen receptor gene rearrangement", "Migration to the thymus for a second round of re-education"], a:2, r:"B cells undergo receptor editing, and apoptosis is the last resort if no gene rearrangement is possible. (Sec. III)"},
      {q:"The three mechanisms of peripheral tolerance are:", lvl:1, opts:["Deletion, receptor editing, and immunoglobulin class switching in the marrow", "Opsonisation, phagocytosis, and complement-mediated lysis of the target", "Anergy, suppression by regulatory T cells, and deletion by apoptosis", "Clonal selection, affinity maturation, and the generation of memory cells"], a:2, r:"The trans numbers them anergy, suppression by regulatory T cells, and deletion by apoptosis. (Sec. IV)"},
      {q:"Anergy is best defined as:", lvl:1, opts:["Programmed cell death of the lymphocyte", "Functional unresponsiveness", "Complete absence of the antigen receptor", "Active suppression by a second cell"], a:1, r:"**Anergy is functional unresponsiveness**. (Sec. IV)"},
      {q:"Which pair of molecules provides the costimulatory second signal to a T cell?", lvl:1, opts:["B7-1 and B7-2 binding to CD28", "CD40 binding to CD40 ligand", "MHC class I binding to CD8", "Fas binding to Fas ligand"], a:0, r:"Costimulatory signals are B7-1 and B7-2 from APCs that bind to CD28 in T cells. (Sec. IV)"},
      {q:"CTLA-4 inhibits T-cell activation by:", lvl:2, opts:["Degrading the T-cell receptor complex on the lymphocyte surface", "Blocking expression of MHC class II on the antigen-presenting cell", "Binding B7 molecules and reducing their availability for CD28", "Preventing the entry of calcium into the activated T lymphocyte"], a:2, r:"CTLA-4 binds B7 molecules and reduces their availability for CD28, inhibiting T-cell activation and resulting in anergy. (Sec. IV)"},
      {q:"PD1 delivers its inhibitory signal by binding:", lvl:1, opts:["B7-1 and B7-2", "CD40 ligand", "PDL-1 and PDL-2", "The IL-2 receptor"], a:2, r:"PD1 binds PDL-1 and PDL-2 and blocks activation of T cells. (Sec. IV)"},
      {q:"Mature B cells become anergic most readily when:", lvl:2, opts:["Complement C3b is bound to the antigen", "Specific helper T-cell signals are absent", "The antigen is presented on MHC class I", "Interferon gamma concentrations are high"], a:1, r:"Mature B cells can also become anergic; likely when specific helper T-cell signals are absent. (Sec. IV)"},
      {q:"Regulatory CD4+ T cells are identified by which two molecules?", lvl:1, opts:["CD4 and CD8", "CD40 and CD40L", "CD19 and CD20", "CD25 and FOXP3"], a:3, r:"Regulatory CD4+ T cells express CD25, the alpha chain of the IL-2 receptor, and FOXP3, both at high level. (Sec. IV)"},
      {q:"CD25 is best described as:", lvl:1, opts:["The beta chain of the IL-7 receptor", "A Toll-like receptor on dendritic cells", "The transcription factor of Th17 cells", "The alpha chain of the IL-2 receptor"], a:3, r:"CD25 is the alpha chain of the IL-2 receptor. (Sec. IV)"},
      {q:"A mutation in FOXP3 causes which syndrome?", lvl:1, opts:["IPEX syndrome", "IPEX-like angioedema", "Job syndrome", "Chediak-Higashi syndrome"], a:0, r:"**IPEX syndrome**: immune dysregulation, polyendocrinopathy, enteropathy, X-linked syndrome. (Sec. IV)"},
      {q:"What does the acronym IPEX stand for?", lvl:1, opts:["Immunodeficiency, pancytopenia, eczema and X-linked inheritance", "Interstitial pneumonitis with eosinophilia and X-linked inheritance", "Inflammasome polymorphism with enteritis and X-linked inheritance", "Immune dysregulation, polyendocrinopathy, enteropathy, X-linked"], a:3, r:"**Immune dysregulation, Polyendocrinopathy, Enteropathy, X-linked syndrome**. (Sec. IV)"},
      {q:"Regulatory T cells suppress immunity by secreting which cytokines?", lvl:1, opts:["IL-2 and IL-15", "IL-10 and TGF-beta", "IFN-gamma and IL-12", "IL-4 and IL-5"], a:1, r:"Tregs inhibit immunity by secreting cytokines like IL-10 and TGF-beta. (Sec. IV)"},
      {q:"Besides self antigens, Tregs maintain tolerance to which two things named by the trans?", lvl:1, opts:["Vaccines and transfused blood", "Inhaled allergens and drugs", "The fetus and commensal microbes", "Transplanted organs and tumours"], a:2, r:"Regulatory T cells: fetus and commensal microbes. (Sec. IV)"},
      {q:"Which proapoptotic molecule is named as the mitochondrial route of lymphocyte deletion?", lvl:1, opts:["BIM", "BCL-2", "BCL-X", "CTLA-4"], a:0, r:"T cells recognising self antigens can undergo apoptosis via the BIM mitochondrial pathway. (Sec. IV)"},
      {q:"Which pair are the antiapoptotic molecules inhibited during deletion?", lvl:2, opts:["BIM and BAX", "BCL-2 and BCL-X", "Fas and FasL", "Caspase 1 and caspase 3"], a:1, r:"BCL-2 and BCL-X are antiapoptotic receptors that are inhibited via the deletion process. (Sec. IV)"},
      {q:"The death receptor pathway that deletes potentially autoimmune T cells is:", lvl:1, opts:["BIM-BAX", "Fas-FasL", "TNF-alpha and its soluble receptor", "Perforin and granzyme"], a:1, r:"**Fas is the death receptor pathway** in which T cells that may be autoimmune are deleted. (Sec. IV)"},
      {q:"Autoimmunity arises from a combination of:", lvl:1, opts:["Two independent germline mutations inherited from both parents", "A single Mendelian gene defect acting without outside influence", "Loss of all innate immune pattern recognition receptors at once", "Inherited susceptibility genes and environmental triggers"], a:3, r:"It arises from a combination of inherited susceptibility genes and environmental triggers. (Sec. V)"},
      {q:"Autoimmune disease is described genetically as:", lvl:1, opts:["A classic single-gene Mendelian disorder of high penetrance", "A complex, multigenic disorder as opposed to a Mendelian one", "A purely mitochondrial disorder inherited from the mother", "A disorder caused by expansion of a trinucleotide repeat"], a:1, r:"It is a complex, multigenic disorder, as opposed to a Mendelian one. (Sec. V)"},
      {q:"In humans, the MHC genes are found on which chromosome?", lvl:1, opts:["Chromosome 11", "Chromosome 6", "Chromosome 22", "The X chromosome"], a:1, r:"The human leukocyte antigen genes are **seen on chromosome 6**. (Sec. V)"},
      {q:"HLA-B27 belongs to which MHC class?", lvl:1, opts:["Class II", "Class III", "Class I", "It is not an MHC molecule"], a:2, r:"HLA-B27 is a class I allele. (Sec. V)"},
      {q:"HLA-B27 has its strongest association with which disease?", lvl:1, opts:["Systemic lupus erythematosus", "Ankylosing spondylitis", "Multiple sclerosis", "Celiac disease"], a:1, r:"The strongest known association is HLA-B27 with ankylosing spondylitis. (Sec. V)"},
      {q:"By how much does HLA-B27 increase the risk of ankylosing spondylitis?", lvl:1, opts:["100 to 200 times", "2 to 3 times", "10 to 20 times", "1000 to 2000 times"], a:0, r:"It increases risk of ankylosing spondylitis by `100` to `200` times. (Sec. V)"},
      {q:"Ankylosing spondylitis primarily affects which structures?", lvl:1, opts:["The small joints of the hands", "The hip and knee cartilage", "The temporomandibular joints", "The spine and sacroiliac joints"], a:3, r:"It primarily affects the spine and sacroiliac joints, causing pain and stiffness. (Sec. V)"},
      {q:"What is the long-term structural consequence of inflammation in ankylosing spondylitis?", lvl:2, opts:["Complete resorption of the vertebral bodies with collapse", "Formation of large intervertebral disc herniations at many levels", "Replacement of the vertebral bone by amyloid deposits", "New bone formation that may fuse sections of the spine together"], a:3, r:"The inflammation can trigger new bone formation, which may fuse sections of the spine together, giving a rigid hunched posture. (Sec. V)"},
      {q:"Which statement about HLA alleles and disease is correct?", lvl:2, opts:["Carrying the susceptibility allele is sufficient to cause the disease", "They exert their effect only through the complement cascade", "Their presence is not, by itself, the cause of any disease", "They are found only in the systemic autoimmune diseases"], a:2, r:"Although different HLA alleles may contribute to a disease, their presence is not, by itself, the cause of any disease. (Sec. V)"},
      {q:"The PTPN22 gene mutation produces autoimmunity by:", lvl:2, opts:["Blocking cleavage of complement C3 and so impairing opsonisation", "Removing MHC class II from the surface of dendritic cells", "Preventing immunoglobulin class switching in germinal centre B cells", "Altering negative selection, allowing self-reactive T cells to proliferate"], a:3, r:"There is an alteration in negative selection or clonal deletion, allowing harmful self-reactive T cells to proliferate. (Sec. V)"},
      {q:"IL2RA, the CD25 gene, is associated with which diseases?", lvl:1, opts:["Crohn disease and ulcerative colitis", "Ankylosing spondylitis and psoriasis", "Multiple sclerosis and type 1 diabetes mellitus", "Celiac disease and dermatitis herpetiformis"], a:2, r:"IL2RA mutation is seen in multiple sclerosis and type 1 diabetes mellitus, affecting regulatory T-cell function. (Sec. V)"},
      {q:"NOD2 mutations are associated with which disease?", lvl:1, opts:["Systemic lupus erythematosus with class IV nephritis", "Graves disease with thyroid-stimulating immunoglobulins", "Myasthenia gravis with antibodies to the acetylcholine receptor", "Inflammatory bowel disease such as Crohn disease"], a:3, r:"NOD2 is linked to inflammatory bowel disease, for example Crohn disease. (Sec. V)"},
      {q:"NOD2 normally functions as:", lvl:2, opts:["A surface receptor for complement C3b on circulating phagocytes", "A cytoplasmic sensor of bacteria in Paneth and other intestinal epithelium", "A transcription factor driving regulatory T cell development in the thymus", "An enzyme that edits B-cell receptor genes during receptor editing"], a:1, r:"It is the cytoplasmic sensor of bacteria expressed in Paneth and other intestinal epithelium, and its loss decreases resistance to the gut microbiome. (Sec. V)"},
      {q:"How do infections break anergy?", lvl:2, opts:["They delete the regulatory T cell population in the thymus", "They upregulate the expression of costimulators on APCs", "They mutate the rearranged T-cell receptor gene sequence", "They prevent antigen processing and presentation altogether"], a:1, r:"Infections upregulate the expression of costimulators on APCs, causing breakdown of anergy and activation of self-reactive T cells. (Sec. V)"},
      {q:"Molecular mimicry refers to:", lvl:1, opts:["Antigens that share amino acid sequences with self antigens", "Viruses that integrate their genome into the host chromosome", "Bacteria that evade phagocytosis by means of a thick capsule", "Antibodies that change isotype in the course of a response"], a:0, r:"**Molecular mimicry** is antigens that share amino acid sequences with self antigens. (Sec. V)"},
      {q:"Which disease is the trans's example of molecular mimicry?", lvl:1, opts:["Rheumatic heart disease", "Ankylosing spondylitis", "Hashimoto thyroiditis", "Pernicious anemia"], a:0, r:"**Rheumatic heart disease**: antibodies against streptococcal M protein cross-react with myocardial proteins, causing myocarditis. (Sec. V)"},
      {q:"How can infections protect against some autoimmune diseases?", lvl:2, opts:["They promote low-level IL-2 production", "They delete all self-reactive B cells", "They permanently suppress MHC expression", "They remove the gut microbiome"], a:0, r:"**Infections promote low-level IL-2 production**, which supports regulatory T cells. (Sec. V)"},
      {q:"In the childbearing ages of 15 to 49, the female to male ratio of autoimmune disease is:", lvl:1, opts:["3 to 1", "2 to 1", "9 to 1", "1 to 1"], a:2, r:"The ratio of female to male patients with autoimmune diseases is **`9` to `1`**. (Sec. V)"},
      {q:"Epitope spreading describes:", lvl:2, opts:["A single autoreactive clone expanding until it fills the whole lymph node", "Antibody of a response changing from IgM to IgG as affinity matures", "Damage releasing other antigens, activating lymphocytes against new epitopes", "Antigen draining from one lymph node to the next along lymphatic channels"], a:2, r:"An immune response against one self antigen causes tissue damage, releasing other antigens, resulting in activation of lymphocytes that recognise these newly encountered epitopes. (Sec. VI)"},
      {q:"The clinical and pathological manifestations of an autoimmune disease are determined by:", lvl:2, opts:["The patient's total serum protein concentration", "The number of HLA susceptibility alleles inherited", "The nature of the underlying immune response", "The absolute neutrophil count at presentation"], a:2, r:"They are determined by the nature of the underlying immune response, autoantibodies, or abnormal and excessive Th1 and Th17 responses. (Sec. VI)"},
      {q:"SLE is best characterised immunologically as:", lvl:2, opts:["A purely Type I hypersensitivity driven by IgE on tissue mast cells", "A mixture of Type II and Type III, but majority Type III", "A purely Type IV hypersensitivity mediated by CD4+ and CD8+ T cells", "A disorder of innate immunity alone, with intact adaptive responses"], a:1, r:"SLE is a mixture of Type II (antibody-mediated) and Type III (immune complex-mediated), but majority is Type III. (Sec. VII)"},
      {q:"Which organs are prominently injured in SLE?", lvl:1, opts:["Skin, joints, kidneys and serosal membranes", "Bone marrow, thymus and spleen, sparing other organs", "Liver, pancreas and gallbladder of the upper abdomen", "Adrenal glands and the anterior pituitary gland"], a:0, r:"Injury to the skin, joints, kidneys and serosal membranes is prominent, though virtually any organ may be affected. (Sec. VII)"},
      {q:"The prevalence of SLE may be as high as:", lvl:1, opts:["1 in 25 in certain populations", "1 in 250000 in certain populations", "1 in 10 among all adults", "1 in 2500 in certain populations"], a:3, r:"Prevalence may be as high as **`1` in `2500`** in certain populations. (Sec. VII)"},
      {q:"Among women of childbearing age, the prevalence of SLE is approximately:", lvl:1, opts:["1 in 70", "1 in 7000", "1 in 70000", "1 in 700"], a:3, r:"`1` in `700` among childbearing age. (Sec. VII)"},
      {q:"Which ancestries have a higher predilection for SLE than Caucasians?", lvl:1, opts:["Scandinavian, Baltic and Finnish populations", "African, Hispanic and Asian", "Inuit and Sami populations of the far north", "Ashkenazi Jewish populations in particular"], a:1, r:"African, Hispanic and Asian descents have higher predilection than Caucasians. (Sec. VII)"},
      {q:"Peak incidence of SLE occurs in which decades?", lvl:1, opts:["The 50s and 60s", "The first decade of life", "The 20s and 30s", "The 70s and 80s"], a:2, r:"People in their `20`s and `30`s are affected, though it may develop at any age. (Sec. VII)"},
      {q:"How many criteria are needed to classify a patient as having SLE?", lvl:1, opts:["Two, provided both are clinical and persist beyond six months", "Six, of which all must be immunologic and serologically confirmed", "Four, including at least one clinical and one immunologic", "Three, in any combination of clinical and immunologic findings"], a:2, r:"Four of the clinical and immunologic criteria present at any time, including at least one clinical and one immunologic criterion. (Sec. VII)"},
      {q:"Why is serum complement reduced in active SLE?", lvl:2, opts:["The liver stops synthesising complement proteins during an acute flare", "It is consumed eliminating antigen-antibody complexes deposited in tissues", "The genes for the early complement components are deleted in lupus", "Complement is inhibited directly by circulating antihistone antibodies"], a:1, r:"Reduced complement is due to consumption of complement proteins in an attempt to eliminate antigen-antibody complexes deposited in tissues, for example in lupus nephritis. (Sec. VII)"},
      {q:"The ANA test in SLE is best described as:", lvl:2, opts:["A screening method that is not that specific but more sensitive", "A highly specific assay that is therefore diagnostic on its own", "An assay that turns positive only in drug-induced lupus", "A test that detects antibodies against the red cell surface"], a:0, r:"ANA is the screening method for SLE; not that specific but more sensitive. (Sec. VII)"},
      {q:"The direct Coombs test detects:", lvl:1, opts:["Antinuclear antibodies", "Complement C3 levels", "Circulating immune complexes", "Anti-red cell antibodies"], a:3, r:"It is an assay for the detection of antibodies, specifically anti-red cell antibodies. (Sec. VII)"},
      {q:"Which two antibodies are described as virtually diagnostic of SLE?", lvl:1, opts:["Anti-SSA and anti-SSB", "Anti-centromere and anti-Scl 70", "Anti-dsDNA and anti-Smith", "Rheumatoid factor and anti-CCP"], a:2, r:"Presence of anti-dsDNA and Smith (Sm) antigen are virtually diagnostic. (Sec. VIII)"},
      {q:"Anti-dsDNA produces which immunofluorescence patterns?", lvl:1, opts:["Coarse speckled nuclear staining with nucleolar sparing", "Discrete centromeric dots in dividing and resting nuclei", "Fine cytoplasmic reticular staining of the perinuclear region", "Homogenous or diffuse nuclear, and rim or peripheral"], a:3, r:"Anti-dsDNA has homogenous or diffuse nuclear, and ring or peripheral staining pattern. (Sec. VIII)"},
      {q:"The Smith antigen produces which immunofluorescence pattern?", lvl:1, opts:["Homogenous", "Rim", "Nucleolar", "Speckled"], a:3, r:"Smith (Sm) antigen has a speckled pattern. (Sec. VIII)"},
      {q:"Generic ANAs are seen in what proportion of SLE patients?", lvl:1, opts:["40 to 60 per cent", "20 to 30 per cent", "5 to 10 per cent", "95 to 100 per cent"], a:3, r:"Generic ANAs are `95` to `100`% seen in SLE patients, sensitive but not specific. (Sec. VIII)"},
      {q:"The specificity of anti-dsDNA for SLE is given as:", lvl:1, opts:["40 to 60 per cent", "95 to 100 per cent", "20 to 30 per cent", "10 to 15 per cent"], a:0, r:"Anti-dsDNA has a `40` to `60`% specificity for SLE. (Sec. VIII)"},
      {q:"Why are SS-A and SS-B not specific for SLE?", lvl:2, opts:["They are also positive in Sjogren syndrome", "They are only found in healthy controls", "They give a nucleolar rather than nuclear pattern", "They are antibodies against cytoplasmic enzymes"], a:0, r:"SS-A and SS-B are not specific to SLE because they are also positive in Sjogren. (Sec. VIII)"},
      {q:"In indirect immunofluorescence, the patient's serum is tested against:", lvl:2, opts:["The patient's own red blood cells", "Cultured hepatocytes from mice", "Human epithelial cells", "Purified bacterial antigens on a plate"], a:2, r:"The patient's serum, which contains antibodies, is tested against human epithelial cells. (Sec. VIII)"},
      {q:"What gives the glow in indirect immunofluorescence?", lvl:1, opts:["A radioactive isotope covalently bound to the test antigen", "An enzyme-linked chromogen developed in a second step", "The natural autofluorescence of the cell nucleus itself", "A fluorochrome added to the patient's serum antibodies"], a:3, r:"The patient's serum will be given a fluorochrome, which then gives the glow to the antibodies attached to the patient's antigens. (Sec. VIII)"},
      {q:"The coarse speckled nuclear pattern is strongly associated with antibodies to:", lvl:1, opts:["Ribonucleoproteins", "Double-stranded DNA", "Centromeric proteins", "Nuclear envelope lamins"], a:0, r:"It is strongly associated with autoantibodies to ribonucleoproteins, that is anti-Sm. (Sec. VIII)"},
      {q:"Nucleolar patterns are most often seen in which disease?", lvl:2, opts:["Systemic lupus erythematosus", "Sjogren syndrome", "Systemic sclerosis", "Rheumatoid arthritis"], a:2, r:"Nucleolar patterns are most often seen in patients with systemic sclerosis. (Sec. VIII)"},
      {q:"Antiphospholipid antibodies are present in what proportion of lupus patients?", lvl:1, opts:["5 to 10 per cent", "60 to 80 per cent", "30 to 40 per cent", "95 to 100 per cent"], a:2, r:"They are present in `30` to `40`% of lupus patients. (Sec. VIII)"},
      {q:"Antiphospholipid antibodies attack all of the following EXCEPT:", lvl:2, opts:["Prothrombin", "Beta-2 glycoprotein I", "Protein S and protein C", "Myelin basic protein"], a:3, r:"They attack prothrombin, annexin V, beta-2 glycoprotein I, protein S and protein C when complexed with phospholipids. Myelin basic protein is the target in multiple sclerosis. (Sec. VIII)"},
      {q:"Why do SLE patients sometimes have a false-positive syphilis test?", lvl:2, opts:["Antiphospholipid antibodies also bind the cardiolipin antigen", "Treponemal surface antigens cross-react with double-stranded DNA", "The antinuclear antibody interferes with the enzyme reagent used", "A low serum complement level invalidates the result of the assay"], a:0, r:"Antibodies against the phospholipid-beta-2-glycoprotein complex also bind to cardiolipin antigen, so the syphilis test is a false positive. (Sec. VIII)"},
      {q:"The term lupus anticoagulant refers to antibodies that:", lvl:2, opts:["Prevent clotting in the patient and cause bleeding", "Destroy platelets by opsonisation", "Activate complement on the red cell surface", "Interfere with in vitro clotting tests such as the PTT"], a:3, r:"Antibodies interfere with in vitro clotting tests, such as partial thromboplastin time, hence the name; the patient is in fact hypercoagulable. (Sec. VIII)"},
      {q:"The fundamental defect in SLE is:", lvl:1, opts:["A deficiency of complement component C3 in the serum", "A failure of the mechanisms that maintain self-tolerance", "An absence of circulating mature B lymphocytes in the blood", "An isolated mutation in the Fas death receptor gene"], a:1, r:"The fundamental defect in SLE is a failure of the mechanisms that maintain self-tolerance. (Sec. IX)"},
      {q:"Which HLA locus has been linked to anti-dsDNA, anti-Sm and antiphospholipid antibodies?", lvl:1, opts:["HLA-DQ", "HLA-B27", "HLA-A2", "HLA-C"], a:0, r:"The **HLA-DQ locus** has been linked to the production of those antibodies. (Sec. IX)"},
      {q:"UV light contributes to SLE by all of the following EXCEPT:", lvl:2, opts:["Deleting regulatory T cells in the thymus", "Breaking DNA strands", "Inducing apoptosis", "Stimulating keratinocytes to produce IL-1"], a:0, r:"UV breaks DNA strands, alters DNA, induces apoptosis, and stimulates keratinocytes to produce IL-1. It does not act on the thymus. (Sec. IX)"},
      {q:"The sex bias of SLE is attributed to:", lvl:1, opts:["Hormones and genes on the X chromosome", "A Y-linked protective gene", "Differences in gut microbiome alone", "Greater sun exposure in women"], a:0, r:"It is due to hormones and genes on the X chromosome. (Sec. IX)"},
      {q:"Which drug is NOT listed as a cause of drug-induced lupus?", lvl:2, opts:["Amoxicillin", "Hydralazine", "Procainamide", "Isoniazid"], a:0, r:"The trans lists **hydralazine, procainamide, isoniazid and D-penicillamine**, plus anti-TNF therapy. (Sec. IX)"},
      {q:"The most common mechanism of tissue injury in SLE is:", lvl:1, opts:["Antibody-mediated cytotoxicity, Type II", "Immune complex deposition, Type III", "IgE-mediated degranulation, Type I", "Delayed hypersensitivity, Type IV"], a:1, r:"Immune complexes (Type III hypersensitivity) are the most common, with DNA-anti-DNA complexes in glomeruli and small vessels. (Sec. IX)"},
      {q:"The most common haematologic disorder in SLE is:", lvl:1, opts:["Anemia, in about 50 per cent", "Immune thrombocytopenic purpura, in about 50 per cent", "Neutropenia, in about 80 per cent", "Polycythemia, in about 20 per cent"], a:0, r:"Anemia at `50`% is the most common, and it is antibody-mediated. (Sec. IX)"},
      {q:"Immune thrombocytopenic purpura occurs in what proportion of SLE patients?", lvl:1, opts:["50 per cent", "80 per cent", "1 per cent", "10 per cent"], a:3, r:"**ITP occurs in `10`%**, from autoantibodies that bind platelet membrane glycoproteins. (Sec. IX)"},
      {q:"Secondary antiphospholipid antibody syndrome is associated with all of the following EXCEPT:", lvl:2, opts:["Venous and arterial thrombosis at several sites", "Recurrent spontaneous miscarriages in early pregnancy", "Macrocytic anemia with neurological signs", "Focal cerebral or ocular ischaemia from vascular occlusion"], a:2, r:"Secondary APS gives venous and arterial thrombosis with recurrent spontaneous miscarriages and focal cerebral or ocular ischaemia. Macrocytic anemia with neurological signs is pernicious anemia. (Sec. IX)"},
      {q:"Neuropsychiatric manifestations in SLE arise because:", lvl:2, opts:["Immune complexes form inside the neuron", "Neurons express high levels of MHC class II", "Antibodies cross the blood-brain barrier", "The cerebral arteries undergo fibrinoid necrosis only"], a:2, r:"**Antibodies cross the blood-brain barrier.** (Sec. IX)"},
      {q:"An LE cell is:", lvl:1, opts:["A plasma cell packed with immunoglobulin inclusions, also called a Mott cell", "A lymphocyte whose nucleus is deeply cleaved and convoluted", "A phagocytic leukocyte that has engulfed the denatured nucleus of an injured cell", "An endothelial cell showing fibrinoid change and karyorrhectic debris"], a:2, r:"Any phagocytic leukocyte, blood neutrophil or macrophage, that has engulfed the denatured nucleus of an injured cell. (Sec. IX)"},
      {q:"In an LE cell, the neutrophil's own nucleus is:", lvl:1, opts:["Completely dissolved", "Replaced by the hematoxylin body", "Pushed to the periphery", "Extruded from the cell"], a:2, r:"The nucleus of the neutrophil is pushed to the periphery by the ingested hematoxylin body. (Sec. IX)"},
      {q:"Hematologic involvement occurs in what proportion of SLE patients?", lvl:1, opts:["100 per cent", "85 per cent", "50 to 70 per cent", "25 to 35 per cent"], a:0, r:"**Hematologic: `100`%.** (Sec. X)"},
      {q:"Renal involvement occurs in what proportion of SLE patients?", lvl:1, opts:["100 per cent", "50 to 70 per cent", "85 per cent", "10 to 20 per cent"], a:1, r:"**Renal: `50` to `70`%.** (Sec. X)"},
      {q:"The acute vascular lesion of SLE is:", lvl:1, opts:["Acute necrotizing vasculitis with fibrinoid necrosis", "Granulomatous arteritis with giant cells", "Thrombotic microangiopathy without inflammation", "Lipid-rich atheroma formation"], a:0, r:"**Acute necrotizing vasculitis, characterised by fibrinoid necrosis.** (Sec. X)"},
      {q:"Which class of lupus nephritis is described as the severe form and the most common?", lvl:1, opts:["Class II, mesangial proliferative", "Class V, membranous", "Class IV, diffuse lupus nephritis", "Class VI, advanced sclerosing"], a:2, r:"Class IV: diffuse lupus nephritis is the severe form and the most common. (Sec. X)"},
      {q:"Class III focal lupus nephritis involves what proportion of glomeruli?", lvl:1, opts:["Over 50 per cent", "Over 90 per cent", "Under 50 per cent", "Exactly 100 per cent"], a:2, r:"Class III: under `50`% of glomeruli involved, which may be segmental or global. (Sec. X)"},
      {q:"The wire loop lesion in lupus nephritis is produced by:", lvl:2, opts:["Subepithelial deposits", "Mesangial deposits only", "Linear basement membrane antibody", "Subendothelial deposits"], a:3, r:"Under H&E the wire loop lesion is subendothelial deposits, seen in class IV. (Sec. X)"},
      {q:"Class V membranous lupus nephritis is caused by deposits in which location?", lvl:1, opts:["Subendothelial", "Mesangial", "Subepithelial", "Intraluminal"], a:2, r:"Class V: diffuse thickening of capillary walls due to subepithelial deposits. (Sec. X)"},
      {q:"Class VI advanced sclerosing lupus nephritis involves:", lvl:1, opts:["Under 50 per cent of glomeruli, and is usually fully reversible", "Only the mesangium, with entirely normal renal function preserved", "Over 90 per cent of glomeruli, with end-stage renal disease", "Only the tubules and interstitium, with the glomeruli left intact"], a:2, r:"Class VI: over `90`% glomerular involvement, end-stage renal disease. (Sec. X)"},
      {q:"In class IV lupus nephritis, crescent formation is due to:", lvl:2, opts:["Fibrin filling the capillary lumen", "Mesangial cells migrating into the tubule", "Epithelial cells filling up Bowman's space", "Neutrophils accumulating in the interstitium"], a:2, r:"Crescent formation due to epithelial cells filling up the Bowman's space. (Sec. X)"},
      {q:"A normal glomerulus contains approximately how many mesangial cells per segment?", lvl:1, opts:["10 to 12", "20 to 30", "None at all", "2 to 3"], a:3, r:"In a normal glomerulus there are `2` to `3` mesangial cells or `1` endothelial cell. (Sec. X)"},
      {q:"The histologic hallmark of the lupus skin lesion is:", lvl:2, opts:["Full-thickness epidermal necrosis with subepidermal separation", "Granuloma formation in the dermis with palisading histiocytes", "Amyloid deposition within the papillary dermis and vessel walls", "Liquefactive degeneration of the basal layer of the epidermis"], a:3, r:"Liquefactive degeneration of the basal layer of the epidermis, with oedema at the dermoepidermal junction. (Sec. X)"},
      {q:"Immunofluorescence of lupus skin shows:", lvl:1, opts:["Smooth linear IgG along the basement membrane of the dermal capillaries", "Granular IgA confined to the tips of the dermal papillae", "Deposition of immunoglobulin and complement along the dermoepidermal junction", "No immune deposits of any kind in lesional or uninvolved skin"], a:2, r:"Deposition of immunoglobulin and complement along the dermoepidermal junction. (Sec. X)"},
      {q:"Libman-Sacks endocarditis is characterised by:", lvl:1, opts:["Large destructive vegetations with abscess formation", "Vegetations confined to the lines of closure", "Calcific nodules at the aortic annulus", "Sterile vegetations of 1 to 3 mm on the valve leaflets"], a:3, r:"Nonbacterial verrucous endocarditis with sterile vegetations in the valve leaflets, `1` to `3` mm warty deposits. (Sec. X)"},
      {q:"Compared with Libman-Sacks vegetations, those of infective endocarditis are:", lvl:2, opts:["Larger", "Smaller", "Identical in size", "Always absent"], a:0, r:"Infective endocarditis vegetations are **larger**; rheumatic ones are smaller and confined to lines of closure. (Sec. X)"},
      {q:"The joint disease of SLE is best described as:", lvl:1, opts:["Erosive arthritis with ulnar deviation", "Nonerosive synovitis with little deformity", "Granulomatous synovitis with giant cells", "Septic arthritis with pus formation"], a:1, r:"**Nonerosive synovitis with little deformity**, in contrast to rheumatoid arthritis. (Sec. X)"},
      {q:"CNS manifestations of SLE result from:", lvl:2, opts:["Direct necrosis of neurons and astrocytes", "Amyloid deposition in cerebral vessels", "Demyelination identical to multiple sclerosis", "Ongoing inflammation by microglia and macrophages"], a:3, r:"There are no clear morphologic abnormalities and no abnormalities in neurons and astrocytes; the features result from ongoing inflammation by microglia and macrophages. (Sec. X)"},
      {q:"Onion-skin lesions in the lupus spleen are found in which vessels?", lvl:2, opts:["The tributaries of the main splenic vein", "The lymphatic channels of the splenic capsule", "The hilar arterioles at the splenic hilum", "The central penicilliary arteries"], a:3, r:"Central penicilliary arteries show concentric intimal and smooth muscle hyperplasia, giving onion-skin lesions. (Sec. X)"},
      {q:"Pleuritis and pleural effusion are present in what proportion of SLE patients?", lvl:1, opts:["Almost 100 per cent", "About 10 per cent", "Almost 50 per cent", "About 85 per cent"], a:2, r:"They are present in almost `50`% of patients. (Sec. X)"},
      {q:"Chronic discoid lupus erythematosus has which serologic profile?", lvl:1, opts:["Positive generic ANAs with negative anti-dsDNA", "Positive anti-dsDNA in the setting of a negative ANA", "Positive anti-histone antibody with a negative generic ANA", "Negative generic ANA together with negative anti-dsDNA"], a:0, r:"**Positive generic ANAs; negative anti-dsDNA**, which shows that systemic manifestations are rare. (Sec. XI)"},
      {q:"What proportion of chronic discoid lupus patients develop systemic disease?", lvl:1, opts:["50 to 60 per cent within a year", "5 to 10 per cent after many years", "Over 90 per cent eventually", "None at all"], a:1, r:"`5` to `10`% develop systemic disease after many years. (Sec. XI)"},
      {q:"Subacute cutaneous lupus erythematosus is marked by which antibody and HLA phenotype?", lvl:1, opts:["Anti-histone with HLA-B27", "Anti-centromere with HLA-DQ2", "Anti-Scl 70 with HLA-DR4", "Anti-SSA with HLA-DR3"], a:3, r:"Positive anti-SSA and HLA-DR3 phenotype. (Sec. XI)"},
      {q:"The antibody that marks drug-induced lupus erythematosus is:", lvl:1, opts:["Anti-dsDNA", "Anti-Smith", "Anti-centromere", "Anti-histone"], a:3, r:"**Positive anti-histone antibodies.** (Sec. XI)"},
      {q:"In drug-induced lupus, which organ involvements are uncommon?", lvl:1, opts:["Renal and CNS", "Skin and joints", "Lungs and pleura", "Blood and marrow"], a:0, r:"**Renal and CNS involvement are uncommon.** (Sec. XI)"},
      {q:"The two cardinal dry symptoms of Sjogren syndrome are:", lvl:1, opts:["Generalised xerosis of the skin with complete anhidrosis", "Keratoconus with atrophic glossitis of the tongue surface", "Chronic blepharitis with angular cheilitis of the lips", "Keratoconjunctivitis sicca and xerostomia"], a:3, r:"Dry eyes (keratoconjunctivitis sicca) and dry mouth (xerostomia). (Sec. XII)"},
      {q:"Secondary Sjogren syndrome is most commonly associated with:", lvl:1, opts:["Rheumatoid arthritis", "Systemic sclerosis", "Multiple sclerosis", "Type 1 diabetes mellitus"], a:0, r:"**The most common association is rheumatoid arthritis.** (Sec. XII)"},
      {q:"Which malignancy are Sjogren patients at high risk of developing?", lvl:1, opts:["Marginal B-zone lymphoma", "Squamous carcinoma of the tongue", "Parotid adenoid cystic carcinoma", "Acute myeloid leukemia"], a:0, r:"There is a high risk of developing marginal B-zone lymphoma. (Sec. XII)"},
      {q:"The two Sjogren ribonucleoprotein antigens are:", lvl:1, opts:["SS-A (Ro) and SS-B (La)", "Smith antigen and U1-ribonucleoprotein", "Scl-70 topoisomerase and CENP-B centromere protein", "Jo-1 synthetase and the Mi-2 helicase antigen"], a:0, r:"Two ribonucleoprotein antigens, SS-A (Ro) and SS-B (La), giving a speckled pattern. (Sec. XII)"},
      {q:"Which infection is NOT listed as giving Sjogren-like disease?", lvl:2, opts:["Mycobacterium tuberculosis", "Human T-lymphotropic virus", "HIV", "Hepatitis C"], a:0, r:"The trans lists human T-lymphotropic virus, HIV and hepatitis C. (Sec. XII)"},
      {q:"Peak incidence of Sjogren syndrome is in females aged:", lvl:1, opts:["20 to 30 years", "50 to 60 years", "30 to 40 years", "70 to 80 years"], a:1, r:"Females between `50` and `60` years of age. (Sec. XII)"},
      {q:"Mikulicz syndrome refers to:", lvl:1, opts:["Dry eyes with a positive anti-SSA only", "Lacrimal and salivary gland enlargement from any cause", "Bilateral parotid lymphoma", "Sclerosing sialadenitis from IgG4 disease alone"], a:1, r:"Mikulicz syndrome: lacrimal and salivary gland enlargement from any cause. (Sec. XII)"},
      {q:"The end result of systemic sclerosis is:", lvl:1, opts:["Granuloma formation throughout the lung parenchyma", "Amyloid deposition in the glomeruli of the kidney", "Caseous necrosis within the draining lymph nodes", "Fibrosis in the skin and multiple organs"], a:3, r:"The end result is fibrosis in the skin and multiple organs, affecting mobility and function. (Sec. XIII)"},
      {q:"Which two cytokines are overproduced by CD4+ T cells in systemic sclerosis?", lvl:1, opts:["IFN-gamma and IL-12", "IL-4 and IL-5", "IL-1 and IL-6", "TGF-beta and IL-13"], a:3, r:"Overproduction of TGF-beta and IL-13 leads to fibrosis. (Sec. XIII)"},
      {q:"Limited scleroderma confines skin involvement to:", lvl:1, opts:["Trunk and proximal limbs", "Scalp and neck only", "Fingers, forearms and face", "Lower limbs only"], a:2, r:"Skin involvement is confined to fingers, forearms and face, with visceral involvement occurring late. (Sec. XIII)"},
      {q:"What does the E in CREST stand for?", lvl:1, opts:["Eczema of the flexural skin", "Endocarditis of the mitral valve", "Esophageal dysmotility", "Erythema nodosum of the shins"], a:2, r:"**Calcinosis, Raynaud phenomenon, Esophageal dysmotility, Sclerodactyly, Telangiectasia.** (Sec. XIII)"},
      {q:"Diffuse scleroderma is characterised by:", lvl:1, opts:["Widespread skin involvement at onset with early visceral involvement", "Skin change limited to the digits, with visceral disease appearing late", "Complete sparing of the skin, with isolated renal failure at onset", "Involvement of the joints alone, without skin or visceral disease"], a:0, r:"Widespread skin involvement at onset, with rapid progression and early visceral involvement. (Sec. XIII)"},
      {q:"What proportion of systemic sclerosis patients have gastrointestinal manifestations?", lvl:1, opts:["50 per cent", "30 per cent", "10 per cent", "90 per cent"], a:3, r:"**`90`% of patients have gastrointestinal manifestations.** (Sec. XIII)"},
      {q:"The esophagus in systemic sclerosis is described as:", lvl:1, opts:["Rubberhose-like inflexibility of the lower two-thirds", "Dilated and completely atonic along its whole length", "Strictured at the upper third with preserved distal motility", "Lined throughout by metaplastic columnar intestinal mucosa"], a:0, r:"**Lower two-thirds of the esophagus: rubberhose-like inflexibility.** (Sec. XIII)"},
      {q:"Malabsorption in systemic sclerosis is caused by:", lvl:2, opts:["Deficiency of pancreatic digestive enzyme secretion", "Loss of villi from collagenous fibrous replacement", "Bacterial invasion of the small intestinal mucosa", "Autoantibodies directed against gastric intrinsic factor"], a:1, r:"Loss of villi due to collagenous fibrous replacement leads to malabsorption. (Sec. XIII)"},
      {q:"Joint involvement in systemic sclerosis usually shows:", lvl:2, opts:["Erosive destruction of articular cartilage and subchondral bone", "Synovitis with hypertrophy but usually no joint destruction", "Granulomatous synovitis with caseating necrosis of the joint lining", "Complete bony ankylosis of the affected joints within the first year"], a:1, r:"There is synovitis, synovial hypertrophy and hyperplasia going on to fibrosis, but usually no joint destruction. (Sec. XIII)"},
      {q:"Hypertension occurs in what proportion of systemic sclerosis patients?", lvl:1, opts:["90 per cent", "50 per cent", "5 per cent", "30 per cent"], a:3, r:"**Hypertension occurs in `30`% of patients**, due to thickening of the interlobular arteries. (Sec. XIII)"},
      {q:"Renal failure accounts for what proportion of deaths in systemic sclerosis?", lvl:1, opts:["About 50 per cent", "About 10 per cent", "About 90 per cent", "Almost none"], a:0, r:"It accounts for about `50`% of deaths from systemic sclerosis. (Sec. XIII)"},
      {q:"The major cause of death in systemic sclerosis is:", lvl:1, opts:["Pericarditis progressing to cardiac tamponade and arrest", "Gastrointestinal haemorrhage from mucosal telangiectasias", "Pulmonary disease from interstitial fibrosis", "Cerebral vasculitis with multifocal ischemic infarction"], a:2, r:"Pulmonary disease is the major cause of death, because of the interstitial fibrosis. (Sec. XIII)"},
      {q:"The autoantibody of diffuse systemic sclerosis is:", lvl:1, opts:["Anti-centromere antibody of the CREST syndrome", "Anti-U1-ribonucleoprotein at high titre", "Anti-histone antibody of drug-induced disease", "DNA topoisomerase I, anti-Scl 70"], a:3, r:"Diffuse: DNA topoisomerase I (anti-Scl 70), `10` to `20`%. (Sec. XIII)"},
      {q:"RNA polymerase III antibodies are associated with which complication?", lvl:2, opts:["Pulmonary hypertension without interstitial fibrosis", "Ischemic loss of the digits without renal involvement", "Scleroderma renal crisis and cancer", "Sicca symptoms of the eyes and mouth in isolation"], a:2, r:"RNA polymerase III: acute onset, scleroderma renal crisis, cancer, at `15` to `20`%. (Sec. XIII)"},
      {q:"The three types of inflammatory myositis are:", lvl:1, opts:["Polymyositis, myasthenia and myotonia", "Dermatomyositis, fibromyalgia and polymyalgia", "Inclusion body myositis, rhabdomyolysis and myopathy", "Polymyositis, dermatomyositis and inclusion body myositis"], a:3, r:"**Polymyositis, dermatomyositis, inclusion body myositis.** (Sec. XIV)"},
      {q:"Mixed connective tissue disease is defined serologically by:", lvl:1, opts:["High titers of antibodies to U1-ribonucleoprotein", "High titre anti-double-stranded DNA with low serum complement", "Anti-centromere antibody with nucleolar immunofluorescence", "Rheumatoid factor alone, in the absence of any antinuclear antibody"], a:0, r:"**High titers of antibodies to U1-ribonucleoprotein.** (Sec. XIV)"},
      {q:"Mixed connective tissue disease may over time evolve into:", lvl:1, opts:["Rheumatoid arthritis or gout", "SLE or systemic sclerosis", "Sjogren syndrome or amyloidosis", "Polyarteritis nodosa or vasculitis"], a:1, r:"The disease may over time evolve into SLE or systemic sclerosis. (Sec. XIV)"},
      {q:"Polyarteritis nodosa is described as:", lvl:1, opts:["Immunologically mediated necrotizing inflammation of blood vessel walls", "A granulomatous arteritis of the temporal artery causing visual loss", "An infectious vasculitis of small veins following bacteraemic spread", "A bland thrombotic occlusion occurring without any mural inflammation"], a:0, r:"It is an immunologically mediated necrotizing inflammation of the blood vessel walls and a noninfectious vasculitis. (Sec. XIV)"},
      {q:"Which triad of tissue findings defines IgG4-related disease?", lvl:1, opts:["IgG4 plasma cell infiltrate, fibrosis and obliterative phlebitis", "Granulomas with central caseation and multinucleated giant cells", "Neutrophil-rich abscess formation with liquefactive necrosis", "Amyloid deposition with dystrophic calcification and metaplasia"], a:0, r:"IgG4-antibody producing plasma cells and lymphocytes, fibrosis and obliterative phlebitis, with increased serum IgG4. (Sec. XIV)"},
      {q:"IgG4-related disease most often affects which group?", lvl:1, opts:["Middle-aged and older men", "Young women of childbearing age", "Children under five", "Adolescent boys"], a:0, r:"It **most often affects middle-aged and older men**. (Sec. XIV)"}
    ]},
/* M6.2 part p: exam bank, sections XV to XXIV */
      {key:"exam2", label:"Recall and Understanding (continued)", items:[
        {q:"A graft between two members of the same species is called:", lvl:1, opts:["A xenograft, such as a pig heart into a human recipient", "An autograft, such as skin moved on the same patient", "An isograft, such as tissue between identical twins", "An allograft, such as a human kidney into a human recipient"], a:3, r:"An **allograft** is between members of the **same species**. (Sec. XV)"},
        {q:"The heart of a pig transplanted into a human is an example of:", lvl:1, opts:["An allograft, a graft within the same species", "An autograft, tissue returned to the same person", "A xenograft, a graft from one species to another", "A syngeneic graft between genetically identical hosts"], a:2, r:"A **xenograft** is **one species to another**, the trans's example being the heart of a pig transplanted to a human. (Sec. XV)"},
        {q:"Which graft antigens does the recipient's immune system recognise as foreign?", lvl:1, opts:["ABO blood group antigens on donor red cells only", "Donor HLA antigens that are foreign to the recipient", "Donor cytoplasmic enzymes released after reperfusion", "Collagen fibrils exposed in the donor vascular wall"], a:1, r:"The recipient recognises **HLA alleles**, specifically the donor HLA antigens foreign to the recipient. (Sec. XV)"},
        {q:"Recognition of graft alloantigens activates which two T-cell populations?", lvl:1, opts:["CD8+ cells that become CTLs and CD4+ cells that become Th1 effectors", "CD8+ regulatory cells and CD4+ anergic cells that suppress the response", "Gamma-delta T cells and natural killer T cells of the innate lymphoid lineage", "Double-negative cortical thymocytes and immature marrow-derived B cells"], a:0, r:"CD8+ T cells develop into CTLs and CD4+ T cells become cytokine-producing effector cells, mainly Th1 cells. (Sec. XV)"},
        {q:"Doc Layson's answer to how allorecognition is minimised is:", lvl:1, opts:["Tissue typing, so that donor and recipient match", "Pretreatment of the donor organ with steroids", "Perfusion of the graft with cold preservation fluid", "Removal of all passenger leukocytes from the graft"], a:0, r:"You need to have a match, that is why there is **tissue typing**, so that the **donor and recipient should match**. (Sec. XV)"},
        {q:"In direct allorecognition, the recipient T cell sees:", lvl:1, opts:["A donor peptide presented on a recipient MHC molecule", "A soluble donor MHC fragment bound to complement", "Donor antigen cross-linked to recipient immunoglobulin", "The intact donor MHC protein displayed on the donor's own cell"], a:3, r:"In direct allorecognition the donor's own cells present it and the T cell sees the **intact donor MHC protein**. (Sec. XV)"},
        {q:"Indirect allorecognition is most important in the development of:", lvl:1, opts:["Hyperacute rejection", "Chronic rejection", "Acute T cell-mediated rejection", "Graft-versus-host disease"], a:1, r:"Indirect allorecognition is **important in the development of chronic rejection**, whereas direct allorecognition drives acute T cell-mediated rejection. (Sec. XV)"},
        {q:"Hyperacute rejection is mediated by:", lvl:1, opts:["Newly primed cytotoxic T lymphocytes against graft parenchyma", "Macrophages recruited by Th1 cytokines over several days", "Preformed antibodies against antigens on graft endothelial cells", "Fibroblast proliferation driven by alloreactive cytokines"], a:2, r:"Preformed antibodies specific for antigens on graft endothelial cells cause **endothelial injury, thrombosis and ischemic necrosis**. (Sec. XV)"},
        {q:"The time course of hyperacute rejection after transplantation is:", lvl:1, opts:["Five to seven days", "Several weeks to months", "Many months to years", "Minutes to hours"], a:3, r:"**Minutes to hours**; since the antibodies are preformed they are ready to attack, which is why it is hyperacute. (Sec. XV)"},
        {q:"The gross appearance of a kidney undergoing hyperacute rejection is:", lvl:1, opts:["Pale, firm and uniformly shrunken", "Enlarged, smooth and polyuric", "Yellow, greasy and lobulated", "Rapidly cyanotic, mottled and anuric"], a:3, r:"The kidney **rapidly becomes cyanotic, mottled and anuric**. (Sec. XV)"},
        {q:"The vessels in hyperacute rejection characteristically show:", lvl:1, opts:["Concentric proliferation of intimal smooth muscle narrowing the lumen", "Lymphocytes undermining and lifting the endothelium from the vessel wall", "Acute fibrinoid necrosis with narrowing or occlusion by thrombi", "Duplication of the glomerular capillary basement membrane with glomerulitis"], a:2, r:"Arterioles and arteries show acute fibrinoid necrosis with narrowing or complete occlusion of the lumen by thrombi. (Sec. XV)"},
        {q:"Which naturally occurring antibodies contribute to hyperacute rejection?", lvl:1, opts:["Natural IgA against mucosal glycoproteins", "Natural IgE against environmental allergens", "Natural IgD on the surface of naive B cells", "Natural IgM against blood group antigens"], a:3, r:"**Natural IgM against blood group antigens** is one source of the preformed antibody. (Sec. XV)"},
        {q:"Which three events sensitise a recipient by producing anti-MHC antibodies?", lvl:1, opts:["Vaccination, viral infection and splenectomy", "Dialysis, chemotherapy and radiation therapy", "Blood transfusion, pregnancy and previous transplant", "Smoking, alcohol use and chronic malnutrition"], a:2, r:"Anti-MHC antibodies are produced from prior exposure: blood transfusion, pregnancy, or previous transplant. (Sec. XV)"},
        {q:"Hyperacute rejection is rare today mainly because:", lvl:1, opts:["Donors and recipients are blood-type matched and crossmatched for antibody", "Calcineurin inhibitors are now given before every transplant", "Grafts are perfused with complement inhibitors before implantation", "Only living related donors are used for solid organ transplants"], a:0, r:"Donors and recipients are matched for blood type and recipients are tested for donor-specific antibodies by crossmatch. (Sec. XV)"},
        {q:"Acute rejection is mediated by:", lvl:1, opts:["T cells and antibodies reacting against alloantigens in the graft", "Preformed natural antibodies against blood group antigens", "Fibroblasts and vascular smooth muscle cells in the graft", "Donor lymphocytes attacking the recipient's epithelium"], a:0, r:"Acute rejection is mediated by T cells and antibodies that react against alloantigens in the graft. (Sec. XVI)"},
        {q:"In acute cellular rejection, what do the CD4+ cells contribute?", lvl:1, opts:["Direct lysis of graft parenchymal cells by perforin and granzyme", "Cytokines that recruit macrophages and neutrophils causing inflammation", "Preformed antibody that fixes complement on the endothelium", "Collagen deposition leading to interstitial fibrosis"], a:1, r:"CD4+ cells produce cytokines and recruit macrophages and neutrophils that cause inflammation, while CTLs kill directly. (Sec. XVI)"},
        {q:"Tubulitis, the tubulointerstitial pattern of acute cellular rejection, is Banff:", lvl:1, opts:["Type 2", "Type 3", "Type 4", "Type 1"], a:3, r:"The **tubulointerstitial pattern (tubulitis)** is Banff type 1, with CD4+ and CD8+ lymphocytic inflammation of the interstitium and tubule. (Sec. XVI)"},
        {q:"Necrosis of vessel walls in acute cellular rejection corresponds to Banff:", lvl:1, opts:["Type 1", "Type 2", "Type 3", "Type 0"], a:2, r:"The severe vascular pattern, necrosis of vessel walls, is **type 3**. (Sec. XVI)"},
        {q:"Endotheliitis in a graft arteriole is best described as:", lvl:1, opts:["Inflammatory cells undermining and lifting the endothelium", "Fibrinoid necrosis of the full thickness of the media", "Concentric layers of intimal smooth muscle narrowing the lumen", "Amorphous eosinophilic material within the vessel wall"], a:0, r:"The vascular pattern shows inflammatory cells within or in the vessel wall, classically **undermining the endothelium**. (Sec. XVI)"},
        {q:"Acute antibody-mediated rejection is also called:", lvl:1, opts:["Tubulointerstitial or cellular rejection", "Vascular or humoral rejection", "Hyperacute or preformed rejection", "Indolent or fibrosing rejection"], a:1, r:"Its other names are **vascular or humoral rejection**. (Sec. XVI)"},
        {q:"In acute antibody-mediated rejection, antibodies activate complement by:", lvl:1, opts:["The classical pathway, after binding vascular endothelium", "The alternative pathway, after spontaneous C3 hydrolysis", "The lectin pathway, after mannose-binding lectin binds sugars", "No complement pathway; damage is entirely cell-mediated"], a:0, r:"Antibodies bind to vascular endothelium and activate complement via the classical pathway. (Sec. XVI)"},
        {q:"Capillaritis in antibody-mediated rejection refers to damage in:", lvl:1, opts:["Arcuate and interlobular arteries", "The renal pelvis and collecting ducts", "Glomeruli and peritubular capillaries", "The medullary vasa recta only"], a:2, r:"There is **damage to glomeruli and peritubular capillaries (capillaritis)**. (Sec. XVI)"},
        {q:"Which immunostain marks antibody-mediated rejection in peritubular capillaries?", lvl:1, opts:["CD3", "SV40", "Congo red", "C4d"], a:3, r:"Immunoperoxidase staining shows C4d deposition in peritubular capillaries and the glomerulus. (Sec. XVI)"},
        {q:"Chronic rejection develops over what time course?", lvl:1, opts:["Minutes to hours, explosively", "Three to seven days after grafting", "Months to years, indolently", "Within the first forty-eight hours"], a:2, r:"Chronic rejection is **indolent**, **over months or years**, with progressive loss of graft function. (Sec. XVII)"},
        {q:"The two structural lesions of chronic rejection are:", lvl:1, opts:["Fibrinoid necrosis and luminal thrombosis", "Tubulitis and interstitial lymphocytic infiltrate", "Interstitial fibrosis and graft arteriosclerosis", "Capillaritis and C4d deposition"], a:2, r:"**Interstitial fibrosis** and narrowing of graft blood vessels (graft arteriosclerosis). (Sec. XVII)"},
        {q:"Which cells do the cytokines of chronic rejection stimulate?", lvl:1, opts:["Neutrophils and eosinophils in the graft interstitium", "Donor dendritic cells within the germinal centres", "Recipient plasma cells in the bone marrow", "Fibroblasts and vascular smooth muscle cells in the graft"], a:3, r:"Cytokines stimulate the proliferation and activities of fibroblasts and vascular smooth muscle cells in the graft; **alloantibodies also contribute**. (Sec. XVII)"},
        {q:"Why is the kidney the prototype organ for studying transplant rejection?", lvl:1, opts:["It is the only organ with a reliable crossmatch test", "It has no lymphatic drainage, simplifying the analysis", "Its rejection is purely antibody-mediated and easy to grade", "It is the most common solid organ involved in solid organ transplant"], a:3, r:"Prototypes of transplant rejection are done in kidneys because it is the most common solid organ involved in solid organ transplant. (Sec. XVII)"},
        {q:"Transplant glomerulopathy classically shows:", lvl:1, opts:["Crescents filling Bowman space with fibrinoid necrosis", "Nodular mesangial sclerosis with Kimmelstiel-Wilson nodules", "Duplication of the capillary basement membrane with glomerulitis", "Amyloid deposits with apple-green birefringence"], a:2, r:"Chronically rejecting grafts show glomerulopathy with **duplication of the basement membrane**, **glomerulitis** and mesangial matrix accumulation, likely secondary to chronic endothelial injury. (Sec. XVII)"},
        {q:"Which HLA loci are matched, and to what minimum, for kidney transplantation?", lvl:1, opts:["HLA-C, HLA-DQ and HLA-DP, with at least four-antigen matching", "HLA-E, HLA-F and HLA-G, with at least two-antigen matching", "Only HLA-DR, with a single-antigen match sufficing", "HLA-A, HLA-B and HLA-DR, with at least six-antigen matching"], a:3, r:"Match HLA-A, HLA-B and HLA-DR, with **at least 6-antigen matching**. (Sec. XVII)"},
        {q:"For which organs is HLA matching usually NOT required?", lvl:1, opts:["Kidney and pancreas, where a crossmatch replaces matching entirely", "Liver, heart and lung, where anatomy and illness severity are prioritised", "Cornea and skin, both of which are highly vascular graft tissues", "Bone marrow and cord blood, which carry no HLA molecules at all"], a:1, r:"HLA matching is vital in kidney transplants but usually not required for liver, heart or lung transplants, where anatomy, illness severity and storage time are prioritized. (Sec. XVII)"},
        {q:"Tacrolimus prevents rejection by inhibiting:", lvl:1, opts:["Calcineurin, which is responsible for T-cell responses", "Inosine monophosphate dehydrogenase in lymphocytes", "The proteasome of activated plasma cells", "Complement C5 cleavage at the endothelial surface"], a:0, r:"**Tacrolimus is an inhibitor of calcineurin**, which is responsible for T-cell responses. (Sec. XVII)"},
        {q:"Mycophenolate mofetil acts by:", lvl:1, opts:["Depleting preformed circulating antibody", "Blocking the calcineurin phosphatase", "Inhibiting lymphocyte proliferation", "Reducing inflammation by a steroid receptor"], a:2, r:"**Mycophenolate mofetil inhibits lymphocyte proliferation.** (Sec. XVII)"},
        {q:"Which treatment is reserved for severe antibody-mediated rejection?", lvl:1, opts:["Plasmapheresis, which removes the circulating antibody", "High-dose steroids, which reduce interstitial inflammation", "Mycophenolate, which blocks lymphocyte proliferation", "Tacrolimus, which inhibits calcineurin signalling"], a:0, r:"**Plasmapheresis** is **for severe antibody-mediated rejection**. (Sec. XVII)"},
        {q:"Which virus reactivates under immunosuppression and can itself cause graft rejection?", lvl:1, opts:["BK polyoma virus", "Epstein-Barr virus", "Human papillomavirus", "Human herpesvirus 8"], a:0, r:"Reactivation of polyoma virus (BK polyoma) can also **cause rejection of the graft**. (Sec. XVII)"},
        {q:"EBV in a transplant recipient is associated with which complication?", lvl:1, opts:["Squamous cell carcinomas", "Kaposi sarcoma", "Graft arteriosclerosis", "Lymphomas"], a:3, r:"**EBV-induced lymphomas** are among the consequences of immunosuppression. (Sec. XVII)"},
        {q:"Hematopoietic stem cells for transplantation may be obtained from:", lvl:1, opts:["Thymus, spleen or the mesenteric lymph node chain", "Fetal liver, yolk sac or the chorionic placental villi", "Bone marrow, peripheral blood or umbilical cord blood", "Tonsil, adenoid or the Peyer patches of the ileum"], a:2, r:"The sources are bone marrow, peripheral blood or umbilical cord blood. (Sec. XVIII)"},
        {q:"Why is the recipient irradiated or given chemotherapy before HSC transplantation?", lvl:1, opts:["To destroy the preformed antibodies circulating in the recipient's plasma", "So that the stem cell niche in the bone marrow goes back to zero", "To deplete the donor T cells before the graft is infused into the patient", "To induce tolerance through a second round of thymic negative selection"], a:1, r:"Dr. Layson: so that their stem cell niche in the bone marrow goes back to zero. (Sec. XVIII)"},
        {q:"Graft-versus-host disease occurs when:", lvl:1, opts:["The host's T cells recognise and destroy donor parenchymal cells", "Preformed host antibodies bind donor endothelium and fix complement", "Donor fibroblasts proliferate and obliterate the graft vasculature", "Transplanted competent donor cells recognise and attack host tissues"], a:3, r:"GVHD occurs when immunologically competent donor cells are transplanted into an immunologically compromised recipient and recognise alloantigens in the host, attacking host tissues. (Sec. XVIII)"},
        {q:"The effector cell of acute GVHD is:", lvl:1, opts:["The CD4+ helper T lymphocyte", "The CD8+ cytotoxic T lymphocyte", "The host alveolar macrophage", "The donor plasma cell"], a:1, r:"Acute GVHD is **CD8+ cytotoxic T lymphocyte** mediated; chronic GVHD is **CD4+**. (Sec. XVIII)"},
        {q:"The three target tissues of acute GVHD are the epithelia of:", lvl:1, opts:["Skin, bile ducts and intestines", "Lung, kidney and bladder", "Thyroid, adrenal and pancreas", "Cornea, cochlea and synovium"], a:0, r:"Acute GVHD causes immune-mediated injury of the epithelial cells of the skin, bile ducts and intestines. (Sec. XVIII)"},
        {q:"Chronic GVHD of the skin is characterised by:", lvl:1, opts:["A transient morbilliform rash that resolves spontaneously within days", "Sharply demarcated vesicles distributed along a single dermatome", "Extensive cutaneous injury with loss of appendages and dermal fibrosis", "Palpable purpura with leukocytoclastic vasculitis of dermal venules"], a:2, r:"Chronic GVHD gives extensive cutaneous injury with destruction of skin appendages and fibrosis of the dermis. (Sec. XVIII)"},
        {q:"The histologic paradox of acute GVHD is that the tissue shows:", lvl:1, opts:["Dense infiltrate with minimal epithelial damage", "Severe injury without a heavy lymphocytic infiltrate", "Granulomas with central caseous necrosis", "Amyloid deposits with little cellular reaction"], a:1, r:"There is severe tissue injury but it is not heavily infiltrated by lymphocytes. (Sec. XVIII)"},
        {q:"Primary immunodeficiencies are now more correctly called:", lvl:1, opts:["Inborn errors of immunity, since they are single-gene defects", "Acquired immune dysregulation syndromes of childhood", "Idiopathic immune insufficiency states of the newborn", "Transient hypogammaglobulinemias of infancy"], a:0, r:"They are caused by single-gene defects and the modern name is **inborn errors of immunity**. (Sec. XIX)"},
        {q:"Which three innate components are affected in primary innate immunodeficiency?", lvl:1, opts:["B cells, T cells and plasma cells", "Mast cells, basophils and eosinophils", "Erythrocytes, platelets and megakaryocytes", "Phagocytes, NK cells and complement"], a:3, r:"The inherited defects affect **phagocytes, NK cells, or complement**. (Sec. XIX)"},
        {q:"Primary immunodeficiencies usually manifest:", lvl:1, opts:["In the fourth and fifth decades of life", "Only after an intercurrent viral infection in adults", "Early, in neonates, infants and childhood", "At puberty, when sex hormone levels change"], a:2, r:"They manifest early, in **neonates, infants and childhood**. (Sec. XIX)"},
        {q:"LAD 1 results from a defect in the biosynthesis of:", lvl:1, opts:["Sialyl-Lewis X carried on selectin ligands", "Phagocyte oxidase membrane components", "Beta-2 chain integrins shared by LFA-1 and Mac-1", "The LYST lysosomal trafficking protein"], a:2, r:"LAD 1 is a defect in the biosynthesis of beta-2 chain integrins shared by **LFA-1 and Mac-1**, losing **firm adhesion**. (Sec. XIX)"},
        {q:"LAD 2 is caused by mutations of fucosyl transferase, resulting in:", lvl:1, opts:["Absence of beta-2 integrins, so firm adhesion is lost", "Absence of sialyl-Lewis X, so rolling is lost", "Absence of phagocyte oxidase, so killing is lost", "Absence of CD40 ligand, so class switching is lost"], a:1, r:"LAD 2 is the absence of sialyl-Lewis X due to mutations of fucosyl transferase, and the step lost is rolling. (Sec. XIX)"},
        {q:"The shared consequence of both leukocyte adhesion deficiencies is that leukocytes:", lvl:1, opts:["Cannot kill ingested organisms", "Cannot fuse phagosomes with lysosomes", "Cannot go to the site of inflammation", "Cannot switch immunoglobulin class"], a:2, r:"Because of the lack of leukocyte adhesion, they cannot go to the site of inflammation. (Sec. XIX)"},
        {q:"The cell you look for in Chediak-Higashi syndrome shows:", lvl:1, opts:["Auer rods in myeloblasts", "Basophilic stippling of red cells", "Hypersegmented neutrophil nuclei", "Giant granules in leukocytes"], a:3, r:"The pointed cell is the giant granules in leukocytes, from **aberrant phagolysosome fusion**. (Sec. XIX)"},
        {q:"The gene mutated in Chediak-Higashi syndrome is:", lvl:1, opts:["BTK, encoding a cytoplasmic tyrosine kinase in B cells", "LYST, encoding a cytosolic protein of lysosomal trafficking", "WASP, encoding a cytoskeletal signalling protein", "ATM, encoding a DNA damage response kinase"], a:1, r:"**LYST mutations**, a **cytosolic protein**, lead to impaired lysosomal trafficking; inheritance is **autosomal recessive**. (Sec. XIX)"},
        {q:"Besides leukocytes, which three cell types are abnormal in Chediak-Higashi syndrome?", lvl:1, opts:["Melanocytes, CNS cells and platelets", "Hepatocytes, myocytes and chondrocytes", "Enterocytes, pneumocytes and podocytes", "Osteoblasts, osteoclasts and fibroblasts"], a:0, r:"**Melanocytes** give **albinism**, CNS cells give **nerve defects**, and **platelets** cause **bleeding**. (Sec. XIX)"},
        {q:"Chronic granulomatous disease is caused by defects in genes encoding:", lvl:1, opts:["Components of the phagolysosomal fusion machinery", "Beta-2 integrins needed for firm leukocyte adhesion", "The common gamma chain of cytokine receptors", "Components of phagocyte oxidase, which generates superoxide"], a:3, r:"It is a defect in genes encoding components of phagocyte oxidase, which generates superoxide, giving **impaired microbicidal activity**. (Sec. XIX)"},
        {q:"In the X-linked form of chronic granulomatous disease, the defect lies in:", lvl:1, opts:["The cytoplasmic component of phagocyte oxidase", "The membrane component of phagocyte oxidase", "The lysosomal trafficking protein LYST", "The fucosyl transferase enzyme"], a:1, r:"The **X-linked form** is a defect in the **membrane component**; the **autosomal recessive form** affects the **cytoplasmic component**. (Sec. XIX)"},
        {q:"The most common complement protein deficiency is:", lvl:1, opts:["C3 deficiency", "C5 deficiency", "C1 inhibitor deficiency", "C2 deficiency"], a:3, r:"C2 deficiency is the most common complement protein deficiency, ranging from no manifestations to increased bacterial and viral infections. (Sec. XIX)"},
        {q:"C3 deficiency causes which two problems?", lvl:1, opts:["Serious pyogenic infections and immune-complex glomerulonephritis", "Recurrent Neisseria infection together with hereditary angioedema", "Hereditary angioedema together with an SLE-like autoimmune disease", "Recurrent herpes encephalitis with destructive bacterial pneumonia"], a:0, r:"C3 deficiency gives serious and pyogenic infections plus **immune-complex glomerulonephritis**. (Sec. XIX)"},
        {q:"Deficiency of C5 through C9, the membrane attack complex, predisposes to:", lvl:1, opts:["Recurrent Pneumocystis pneumonia", "Recurrent Neisseria infection", "Recurrent herpes simplex encephalitis", "Recurrent candidal esophagitis"], a:1, r:"**MAC deficiency gives recurrent Neisseria infection.** (Sec. XIX)"},
        {q:"Hereditary angioedema results from deficiency of C1 inhibitor acting through:", lvl:1, opts:["Increased bradykinin", "Increased histamine", "Increased leukotriene C4", "Increased nitric oxide"], a:0, r:"C1 inhibitor deficiency causes hereditary angioedema through increased bradykinin. (Sec. XIX)"},
        {q:"C1q deficiency is associated with:", lvl:1, opts:["Recurrent Neisseria meningitis", "Hereditary angioedema of the bowel", "An SLE-like autoimmune disease", "Chronic mucocutaneous candidiasis"], a:2, r:"C1q deficiency gives an SLE-like autoimmune disease. (Sec. XIX)"},
        {q:"A defect in TLR3, the receptor for viral RNA, causes:", lvl:1, opts:["Destructive bacterial pneumonias", "Mendelian susceptibility to mycobacteria", "Recurrent herpes simplex encephalitis", "Chronic mucocutaneous candidiasis"], a:2, r:"TLR3 defect gives recurrent herpes simplex encephalitis; MyD88 defects give destructive bacterial pneumonias. (Sec. XIX)"},
        {q:"Severe combined immunodeficiency affects:", lvl:1, opts:["Humoral immunity alone, with intact T cells", "Both humoral and cell-mediated immunity", "Cell-mediated immunity alone, with intact antibody", "Only the innate phagocytic defences"], a:1, r:"**Both humoral and cell-mediated** arms are affected. (Sec. XX)"},
        {q:"The infant with SCID classically presents with:", lvl:1, opts:["Prominent thrush, extensive diaper rash and failure to thrive", "Tetany, abnormal facies and a conotruncal cardiac murmur", "Eczema, thrombocytopenia and bloody diarrhoea from early infancy", "Ataxia, nystagmus and ocular telangiectasia in the first years"], a:0, r:"The presentation is prominent thrush (oral candidiasis), extensive diaper rash and failure to thrive. (Sec. XX)"},
        {q:"Why does a morbilliform rash develop in an infant with SCID?", lvl:1, opts:["Maternal IgG crosses the placenta and forms immune complexes", "The infant's own CTLs attack keratinocytes after a viral trigger", "Maternal T cells cross the placenta and attack the fetus, causing GVHD", "Complement deposits in dermal vessels cause fibrinoid necrosis"], a:2, r:"Maternal T cells are transferred across the placenta and attack the fetus, which is **graft-versus-host disease**. (Sec. XX)"},
        {q:"The mainstay of treatment for SCID is:", lvl:1, opts:["Hematopoietic stem cell transplantation", "Lifelong intravenous immunoglobulin", "Combination antiretroviral therapy", "Plasmapheresis with steroid cover"], a:0, r:"HSC transplantation is the mainstay of treatment, with **gene therapy** as the other option. (Sec. XX)"},
        {q:"X-linked SCID accounts for what proportion of cases, and in which sex?", lvl:1, opts:["Twenty to thirty per cent, more common in girls than boys", "Ninety per cent of cases, equally in boys and girls", "Fifty to sixty per cent, more common in boys than girls", "Five to ten per cent, exclusively in girls"], a:2, r:"It is the most common form, `50` to `60`% of cases, and **more common in boys than in girls**. (Sec. XX)"},
        {q:"The mutated gene in X-linked SCID encodes:", lvl:1, opts:["Adenosine deaminase, a purine salvage enzyme", "Bruton tyrosine kinase, a B-cell signalling kinase", "The common gamma-chain subunit of cytokine receptors", "The recombinase-activating gene product RAG1"], a:2, r:"X-linked SCID is a mutation in the common gamma-chain subunit of cytokine receptors, with **defective IL-7 signaling**. (Sec. XX)"},
        {q:"Why is IL-7 signalling so critical in SCID?", lvl:1, opts:["It keeps lymphoid progenitors alive and dividing, above all T-cell precursors", "It is required for immunoglobulin class switching from IgM to IgG in germinal centres", "It drives the terminal differentiation of plasma cells within the bone marrow", "It is the principal survival factor for tissue-resident macrophage populations"], a:0, r:"IL-7 is required for the survival and proliferation of lymphoid progenitors, particularly T-cell precursors, so there is a profound defect in the earliest stages of lymphocyte development. (Sec. XX)"},
        {q:"Why are NK cells also deficient in X-linked SCID?", lvl:1, opts:["NK cells require adenosine deaminase to handle their purine metabolism", "The common gamma chain is part of the IL-15 receptor, and IL-15 matures NK cells", "NK cells depend on RAG-mediated antigen receptor gene rearrangement", "NK cells need CD40 ligand delivered by helper T cells in order to survive"], a:1, r:"IL-15 is important for the maturation and proliferation of NK cells, and the common gamma chain is a component of the receptor for IL-15. (Sec. XX)"},
        {q:"The most common cause of autosomal recessive SCID is deficiency of:", lvl:1, opts:["Purine nucleoside phosphorylase", "Bruton tyrosine kinase", "Activation-induced cytidine deaminase", "Adenosine deaminase"], a:3, r:"**Deficiency of the enzyme adenosine deaminase (ADA)** is the most common cause of autosomal recessive SCID. (Sec. XX)"},
        {q:"Adenosine deaminase deficiency kills lymphocytes because:", lvl:1, opts:["Toxic deoxyadenosine and deoxy-ATP build up in dividing immature lymphocytes", "Superoxide can no longer be generated inside the phagolysosome of the cell", "Lymphoid progenitors become unable to respond to either IL-7 or IL-15", "Antigen receptor genes can no longer undergo somatic rearrangement"], a:0, r:"Deficiency leads to accumulation of deoxyadenosine and its derivatives, for example deoxy-ATP, which are toxic to rapidly dividing immature lymphocytes, especially the T-cell lineage. (Sec. XX)"},
        {q:"Mutations in the recombinase-activating genes cause SCID because they:", lvl:1, opts:["Block transduction of cytokine receptor signals through the kinase JAK3", "Allow toxic deoxyadenosine metabolites to accumulate in the lymphocyte", "Prevent the somatic rearrangements needed to assemble TCR and Ig genes", "Prevent the calcium entry that lymphocyte activation depends upon"], a:2, r:"RAG mutations prevent the somatic gene rearrangements essential for the assembly of TCR and Ig genes, blocking **development of T and B cells**. (Sec. XX)"},
        {q:"Why do JAK3 mutations mimic common gamma chain mutations?", lvl:1, opts:["JAK3 is one of the signalling components of the T-cell antigen receptor complex", "JAK3 is the kinase transducing signals through gamma-c-containing receptors", "JAK3 is the enzyme that degrades toxic purine metabolites inside lymphocytes", "JAK3 is one of the proteins required for V(D)J recombination in the thymus"], a:1, r:"JAK3 is an intracellular kinase essential for signal transduction through cytokine receptors containing the common gamma chain, so its mutation has the same effects as mutations in the gamma-c chain. (Sec. XX)"},
        {q:"The thymus in both common forms of SCID is:", lvl:1, opts:["Enlarged, with florid lymphoid hyperplasia of the thymic cortex", "Normal in size but with complete absence of the medullary epithelium", "Replaced by dense fibrous tissue with dystrophic calcification", "Small and devoid of lymphoid cells, with undifferentiated epithelial lobules"], a:3, r:"The thymus is small and devoid of lymphoid cells, with lobules of undifferentiated epithelial cells resembling fetal thymus. (Sec. XX)"},
        {q:"Remnants of Hassall's corpuscles are found in which form of SCID?", lvl:1, opts:["Adenosine deaminase deficiency", "Common gamma chain mutation", "RAG1 or RAG2 mutation", "JAK3 deficiency"], a:0, r:"In ADA deficiency specifically, remnants of Hassall's corpuscles can be found. (Sec. XX)"},
        {q:"The developmental block in X-linked agammaglobulinemia is:", lvl:1, opts:["Failure of B cells to differentiate into plasma cells", "Failure of class switching from IgM to IgG", "Failure of pro-B and pre-B cells to mature", "Failure of thymocytes to leave the cortex"], a:2, r:"There is failure of B-cell precursors (pro-B and pre-B cells) to mature. (Sec. XX)"},
        {q:"The lymph node histology of X-linked agammaglobulinemia shows:", lvl:1, opts:["Hyperplastic germinal centres with abundant plasma cells", "Granulomas with multinucleated giant cells", "Effacement by sheets of atypical lymphoid cells", "Underdeveloped germinal centres with absent plasma cells"], a:3, r:"There are absent or markedly decreased B cells, absent plasma cells and underdeveloped germinal centers, with **normal T-cell mediated reactions**. (Sec. XX)"},
        {q:"The gene mutated in Bruton agammaglobulinemia and its locus are:", lvl:1, opts:["Wiskott-Aldrich syndrome protein at Xp11.23", "CD40 ligand at Xq26", "SLAM-associated protein at Xq25", "Bruton tyrosine kinase at Xq21.22"], a:3, r:"The disease is caused by mutations in Bruton tyrosine kinase (BTK), located at Xq21.22. (Sec. XX)"},
        {q:"Why does X-linked agammaglobulinemia only become apparent at about six months?", lvl:1, opts:["Maternal T cells are cleared from the circulation by then", "The thymus does not involute until the second half of infancy", "Transplacental maternal IgG protects the infant until then", "Complement components only reach adult levels at six months"], a:2, r:"It does not become apparent until `6` months because of the transplacental migration of maternal immunoglobulin IgG. (Sec. XX)"},
        {q:"Which protozoan causes persistent infection in X-linked agammaglobulinemia?", lvl:1, opts:["Toxoplasma gondii, normally resisted by Th1 immunity", "Cryptosporidium parvum, normally cleared by CD4+ cells", "Giardia lamblia, normally resisted by secreted IgA", "Plasmodium falciparum, normally limited by splenic filtration"], a:2, r:"Giardia lamblia, an intestinal protozoan normally resisted by secreted IgA, causes persistent infections in this disorder. (Sec. XX)"},
        {q:"The treatment of X-linked agammaglobulinemia is:", lvl:1, opts:["Hematopoietic stem cell transplantation in early infancy", "Lifelong prophylactic antifungal and antiviral therapy", "Splenectomy followed by pneumococcal vaccination", "Intravenous immunoglobulin, replacing absent plasma cell output"], a:3, r:"**IVIG therapy**, because of the lack of plasma cells producing the immunoglobulins. (Sec. XX)"},
        {q:"DiGeorge syndrome arises from failure of development of:", lvl:1, opts:["The first and second branchial arches", "The neural crest of the midbrain", "The third and fourth pharyngeal pouches", "The yolk sac hematopoietic islands"], a:2, r:"There is failure of development of the third and fourth pharyngeal pouches, which give the thymus, the parathyroids, some C cells of the thyroid and the ultimobranchial body. (Sec. XX)"},
        {q:"Hypocalcemia and tetany in DiGeorge syndrome result from:", lvl:1, opts:["Deranged parathyroid hormone from absent parathyroids", "Loss of the calcitonin-producing C cells of the thyroid", "Vitamin D malabsorption from chronic diarrhoea", "Renal phosphate wasting from tubular dysfunction"], a:0, r:"**Derangement in PTH causes hypocalcemia**, and hence **tetany**. (Sec. XX)"},
        {q:"In 90 per cent of DiGeorge syndrome cases, the genetic lesion is:", lvl:1, opts:["A trisomy of chromosome 21", "An expansion of a CGG repeat on the X chromosome", "A germline deletion mapping to chromosome 22q11", "A balanced translocation involving chromosome 11"], a:2, r:"In `90`% of cases there is a germline deletion that maps to chromosome 22q11. (Sec. XX)"},
        {q:"The immunoglobulin pattern of hyper-IgM syndrome is:", lvl:1, opts:["Normal or elevated IgM, absent IgA and IgE, low IgG", "Elevated IgA and IgE with normal IgM and IgG", "Absent IgM with elevated IgG and normal IgA", "Low levels of every immunoglobulin class"], a:0, r:"There is normal or elevated IgM, no IgA or IgE, and low levels of IgG. (Sec. XX)"},
        {q:"The X-linked form of hyper-IgM syndrome, about 70 per cent of cases, is caused by mutations in:", lvl:1, opts:["CD40 on the B cell surface, blocking antigen presentation", "Activation-induced cytidine deaminase, a DNA-editing enzyme", "CD40 ligand on Xq26, interfering with CD4+ helper T cell function", "Bruton tyrosine kinase, needed for pre-B receptor signalling"], a:2, r:"Approximately `70`% have the X-linked form, caused by mutations in the gene encoding CD40L located on Xq26 that **interfere with CD4+ helper T cell function**. (Sec. XX)"},
        {q:"Activation-induced cytidine deaminase is required for:", lvl:1, opts:["Immunoglobulin class switching and affinity maturation", "Somatic V(D)J recombination of receptor genes in the marrow", "Generation of superoxide within the neutrophil phagolysosome", "Transport of thyroxine and retinol through the plasma"], a:0, r:"AID is a DNA-editing enzyme expressed in B cells that is required for Ig class switching and affinity maturation. (Sec. XX)"},
        {q:"Which organism causes pneumonia in hyper-IgM syndrome?", lvl:1, opts:["Mycobacterium tuberculosis, an acid-fast bacillus", "Pneumocystis jirovecii, an intracellular organism", "Streptococcus pyogenes, a pyogenic coccus", "Aspergillus fumigatus, a filamentous mould"], a:1, r:"Patients are susceptible to pneumonia caused by the intracellular organism Pneumocystis jirovecii. (Sec. XX)"},
        {q:"The cellular block in common variable immunodeficiency is that B cells:", lvl:1, opts:["Are absent because pre-B cells fail to mature", "Are normal in number but cannot differentiate into plasma cells", "Cannot switch from IgM to the other immunoglobulin classes", "Are destroyed by autoantibodies in the germinal centres"], a:1, r:"There are normal or near-normal numbers of B cells but they are not able to differentiate into plasma cells. (Sec. XX)"},
        {q:"The lymph node in common variable immunodeficiency shows:", lvl:1, opts:["Underdeveloped germinal centres", "Hyperplastic germinal centres", "Complete follicular effacement", "Granulomatous replacement"], a:1, r:"There are hyperplastic germinal centers, presumably because the B cells can proliferate in response to antigen but are unable to differentiate into plasma cells. (Sec. XX)"},
        {q:"Common variable immunodeficiency differs from X-linked agammaglobulinemia in that it:", lvl:2, opts:["Affects both sexes equally and presents later, in childhood or adolescence", "Affects only boys and presents within the first six months of life", "Spares antibody production but destroys cell-mediated immunity instead", "Is caused by one well-defined mutation found in every single patient"], a:0, r:"CVID has **male and female incidence equal** and an onset later than in X-linked agammaglobulinemia, usually in childhood or adolescence. (Sec. XX)"},
        {q:"The long-term risks in common variable immunodeficiency include:", lvl:1, opts:["Kaposi sarcoma and cervical cancer", "Medullary thyroid carcinoma and pheochromocytoma", "Autoimmune disease and gastric cancer", "Osteosarcoma and acute myeloid leukaemia"], a:2, r:"There is a high risk of autoimmune disease and gastric cancer. (Sec. XX)"},
        {q:"Selective IgA deficiency results from:", lvl:1, opts:["Failure of pre-B cells in the marrow to mature into mature circulating B cells", "Loss of the CD40 ligand needed for immunoglobulin class switching", "Deletion of the whole gene cluster encoding the alpha heavy chain", "Impaired differentiation of naive B cells to IgA-producing plasma cells"], a:3, r:"The mechanism is impaired differentiation of naive B lymphocytes to IgA-producing plasma cells, with extremely low serum and secretory IgA. (Sec. XX)"},
        {q:"The transfusion hazard in selective IgA deficiency is:", lvl:1, opts:["Delayed haemolysis from anti-Kell alloantibodies formed in earlier pregnancies", "Transfusion-associated graft-versus-host disease from donor lymphocytes", "Severe, even fatal anaphylaxis, because transfused IgA acts as a foreign antigen", "Progressive iron overload from repeated red cell unit transfusion"], a:2, r:"When transfused with blood containing normal IgA, some patients develop severe, even fatal, anaphylactic reactions, because the IgA behaves like a foreign antigen, and the disease is usually detected during blood transfusion. (Sec. XX)"},
        {q:"X-linked lymphoproliferative disease is defined by inability to eliminate:", lvl:1, opts:["Cytomegalovirus", "Human herpesvirus 8", "Epstein-Barr virus", "BK polyoma virus"], a:2, r:"The defining failure is inability to eliminate EBV, leading to **fulminant infectious mononucleosis** and **B-cell tumors**. (Sec. XX)"},
        {q:"About 80 per cent of X-linked lymphoproliferative disease is caused by mutations in the gene encoding:", lvl:1, opts:["Bruton tyrosine kinase, a cytoplasmic kinase", "Wiskott-Aldrich syndrome protein, a cytoskeletal regulator", "SLAM-associated protein, an adapter molecule", "Activation-induced cytidine deaminase, a DNA-editing enzyme"], a:2, r:"In about `80`% of cases there are mutations in the gene encoding an adapter molecule called SLAM-associated protein (SAP). (Sec. XX)"},
        {q:"Loss of SAP leaves patients unable to:", lvl:2, opts:["Generate superoxide within the neutrophil phagolysosome", "Rearrange their antigen receptor genes in the bone marrow", "Express MHC class II on their antigen-presenting cells", "Form germinal centres or produce high-affinity antibodies"], a:3, r:"SAP is required for the development of T follicular helper cells, so patients are unable to form germinal centers or produce high-affinity antibodies. (Sec. XX)"},
        {q:"Th1 defects give rise to:", lvl:1, opts:["Chronic mucocutaneous candidiasis and skin abscesses", "Mendelian susceptibility to mycobacterial infection", "Recurrent Neisseria meningitis and sepsis", "Severe Epstein-Barr virus mononucleosis"], a:1, r:"Th1 defects cause Mendelian susceptibility to mycobacterial infection; Th17 defects cause Job syndrome. (Sec. XX)"},
        {q:"Job syndrome, from a Th17 defect, presents with:", lvl:1, opts:["Disseminated atypical mycobacterial disease with granulomas", "Fulminant infectious mononucleosis followed by B-cell lymphoma", "Recurrent Neisseria infection with meningitis and septicaemia", "Chronic mucocutaneous candidiasis and bacterial skin infections"], a:3, r:"Th17 defects give Job syndrome, with chronic mucocutaneous candidiasis and bacterial infections of the skin. (Sec. XX)"},
        {q:"Wiskott-Aldrich syndrome is inherited as:", lvl:1, opts:["An autosomal recessive disorder", "An autosomal dominant disorder", "A mitochondrial disorder", "An X-linked recessive disorder"], a:3, r:"Wiskott-Aldrich syndrome is **X-linked recessive**, from mutations in WASP at Xp11.23. (Sec. XXI)"},
        {q:"The WASP protein is involved in:", lvl:1, opts:["Cytoskeleton-dependent responses, including migration and signal transduction", "Repair of double-strand DNA breaks arising in rapidly dividing cells", "Fusion of phagosomes with lysosomes inside neutrophils and monocytes", "Transport of thyroxine and retinol through the circulating plasma"], a:0, r:"WASP is involved in cytoskeleton-dependent responses, including cell migration and signal transduction. (Sec. XXI)"},
        {q:"The immunoglobulin pattern in Wiskott-Aldrich syndrome is:", lvl:1, opts:["Elevated IgA and IgE", "Elevated IgM with absent IgA", "Absent IgG with normal IgM", "All classes uniformly reduced"], a:0, r:"There is **elevated IgA and IgE**. (Sec. XXI)"},
        {q:"The triad of Wiskott-Aldrich syndrome is:", lvl:1, opts:["Thrombocytopenia, eczema and recurrent bacterial infections", "Ataxia, telangiectasia and recurrent sinopulmonary infection", "Thymic hypoplasia, hypocalcemia and cardiac anomalies", "Albinism, neuropathy and giant leukocyte granules"], a:0, r:"The WA-TER triad is thrombocytopenia, eczema and recurrent bacterial infections, taught in a diagram. (Sec. XXI)"},
        {q:"Ataxia telangiectasia is caused by mutation of the ATM gene on chromosome:", lvl:1, opts:["Twenty-two", "Seven", "Twenty-one", "Eleven"], a:3, r:"It is caused by mutation in the ATM gene, located on chromosome `11`, encoding the protein kinase ATM. (Sec. XXI)"},
        {q:"Losing the ATM kinase does all of the following EXCEPT:", lvl:2, opts:["Cause tumour formation in rapidly dividing somatic cells", "Impair fusion of phagosomes with lysosomes in neutrophils", "Impair the cerebellum, producing a progressive abnormal gait", "Prevent the repair of broken double-stranded DNA in lymphocytes"], a:1, r:"Losing ATM causes tumor formation, impairs the cerebellum and prevents repair of broken DNA; phagolysosome fusion is the defect of Chediak-Higashi syndrome. (Sec. XXI)"},
        {q:"The immune defect in ataxia telangiectasia involves:", lvl:1, opts:["Absent B cells with intact T-cell mediated reactions", "Isolated complement membrane attack complex deficiency", "Defective IgA and IgG2 antibodies together with T-cell defects", "Pure phagocyte oxidase deficiency"], a:2, r:"There are defective IgA and IgG2 antibodies as well as T-cell defects. (Sec. XXI)"},
        {q:"Secondary immunodeficiency may complicate all of the following EXCEPT:", lvl:2, opts:["Cancer and the chemotherapy given to treat it", "A germline mutation in the common gamma chain", "Malnutrition and long-standing chronic infection", "Immunosuppression given to prevent graft rejection"], a:1, r:"Secondary immunodeficiency follows cancers, infections, malnutrition, immunosuppression, irradiation or chemotherapy; a germline gamma-c mutation is primary (X-linked SCID). (Sec. XXII)"},
        {q:"The hallmark of AIDS is:", lvl:1, opts:["Polyclonal hypergammaglobulinemia with entirely normal cellular immunity", "Granulomatous inflammation of the lymph nodes, spleen and bone marrow", "Profound immunosuppression with opportunistic infection and tumours", "Autoantibody formation against double-stranded DNA and nuclear histones"], a:2, r:"The hallmark is profound immunosuppression that leads to opportunistic infection, tumors and neurologic manifestations. (Sec. XXII)"},
        {q:"According to the trans, how many Filipinos were newly diagnosed with HIV each day in 2025?", lvl:1, opts:["About twenty-nine new diagnoses daily", "About one hundred new diagnoses daily", "At least fifty-seven", "About two hundred new diagnoses daily"], a:2, r:"WHO 2025: at least `57` Filipinos were newly diagnosed with HIV every day, with roughly `29,600` new infections in 2024. (Sec. XXII)"},
        {q:"Which risk group accounts for more than half of reported HIV cases?", lvl:1, opts:["Males who have sex with males", "Intravenous drug users sharing needles", "Recipients of blood and blood components", "Newborns of untreated infected mothers"], a:0, r:"**Males who have sex with males** are the majority, more than `50`% of the reported cases. (Sec. XXII)"},
        {q:"Sexual transmission accounts for what share of HIV cases worldwide?", lvl:1, opts:["About fifty per cent of reported cases", "About twenty-five per cent of reported cases", "More than seventy-five per cent", "Fewer than ten per cent of reported cases"], a:2, r:"Sexual transmission is the dominant mode of infection worldwide, accounting for more than `75`% of all cases. (Sec. XXII)"},
        {q:"The major cause of pediatric AIDS is:", lvl:1, opts:["Transfusion of contaminated blood", "Needle-stick injury in a clinical setting", "Sexual abuse in early childhood", "Mother-to-infant transmission"], a:3, r:"Mother-to-infant transmission is the major cause of pediatric AIDS, by transplacental spread, delivery through an infected birth canal, or breast milk. (Sec. XXII)"},
        {q:"HIV is classified as:", lvl:1, opts:["A transforming DNA virus of the herpesvirus family", "A nonenveloped RNA virus of the picornavirus family", "A nontransforming human retrovirus of the lentivirus family", "A double-stranded DNA virus of the polyomavirus family"], a:2, r:"HIV is a nontransforming human retrovirus belonging to the lentivirus family. (Sec. XXII)"},
        {q:"HIV-2 causes a similar disease principally in:", lvl:1, opts:["The United States and Europe", "Central Africa and Brazil", "West Africa and India", "Southeast Asia and Japan"], a:2, r:"HIV-2 causes a similar disease principally in West Africa and India, while HIV-1 predominates in the United States, Europe and Central Africa. (Sec. XXII)"},
        {q:"Which viral antigen is the most abundant and is detected by the diagnostic ELISA?", lvl:1, opts:["gp41", "p17", "p24", "p7"], a:2, r:"p24 is the most abundant viral antigen and is detected by an ELISA that is widely used to diagnose HIV infection. (Sec. XXII)"},
        {q:"The three viral enzymes carried in the HIV core are:", lvl:1, opts:["Protease, neuraminidase and polymerase", "Reverse transcriptase, ligase and helicase", "Integrase, topoisomerase and primase", "Protease, reverse transcriptase and integrase"], a:3, r:"The core contains three viral enzymes, protease, reverse transcriptase and integrase. (Sec. XXII)"},
        {q:"The matrix protein lying beneath the HIV virion envelope is:", lvl:1, opts:["p24", "p7", "gp120", "p17"], a:3, r:"The viral core is surrounded by a matrix protein called p17, which lies underneath the virion envelope. (Sec. XXII)"},
        {q:"Which gene encodes gp41 and gp120?", lvl:1, opts:["env", "gag", "pol", "nef"], a:0, r:"The env (envelope) gene gives **gp41 and gp120**. (Sec. XXII)"},
        {q:"Why are protease inhibitors effective against HIV?", lvl:2, opts:["Protease is the molecule required for the virus to bind CD4 on the target cell", "Protease is the enzyme that inserts the proviral DNA into the host cell genome", "The gag and pol products are precursors cleaved by viral protease into mature proteins", "Protease is the enzyme that copies the viral RNA genome into complementary DNA"], a:2, r:"The products of the gag and pol genes are large precursor proteins that are cleaved by the viral protease to yield the mature proteins. (Sec. XXII)"},
        {q:"Binding of gp120 to CD4 alone is:", lvl:1, opts:["Sufficient on its own for fusion and entry of the viral core", "Sufficient in macrophages but not in circulating memory T cells", "Not sufficient; a chemokine coreceptor must also be engaged", "Irrelevant, since the virus enters the cell by endocytosis"], a:2, r:"Binding to CD4 is not sufficient for infection: gp120 must also bind coreceptors, the chemokine receptors CCR5 and CXCR4. (Sec. XXII)"},
        {q:"R5 strains of HIV use which coreceptor, and what is their tropism?", lvl:1, opts:["CXCR4, and they are T-cell tropic", "CCR5, and they are macrophage-tropic", "CCR7, and they are dendritic cell tropic", "CD4 alone, and they are dual-tropic"], a:1, r:"R5 strains use CCR5 and are M-tropic; X4 strains use CXCR4 and are T-tropic. (Sec. XXII)"},
        {q:"After reverse transcription, the proviral DNA:", lvl:1, opts:["Integrates into the host genome and may lie latent", "Is exported and translated directly into capsid proteins", "Circularises and replicates as an extrachromosomal plasmid", "Is degraded unless the cell is already activated"], a:0, r:"The provirus **integrates into the host genome** and **may then lie latent**; completion of the life cycle in latently infected cells occurs only after cell activation. (Sec. XXII)"},
        {q:"HIV infects which T cells efficiently?", lvl:1, opts:["Memory and activated T cells, but not naive resting T cells", "Naive resting T cells, but not memory or activated cells", "Double-negative thymocytes in the cortex", "Regulatory T cells exclusively"], a:0, r:"HIV infects memory and activated T cells but is inefficient at productively infecting naive (resting) T cells. (Sec. XXII)"},
        {q:"APOBEC3G restricts HIV by:", lvl:2, opts:["Degrading the viral protease before it can cleave precursors", "Blocking the binding of gp120 to the CD4 molecule on the cell", "Preventing integration of the proviral DNA into the host genome", "Introducing cytosine to uracil mutations in viral DNA"], a:3, r:"APOBEC3G introduces cytosine to uracil mutations in viral DNA. (Sec. XXII)"},
        {q:"How many CD4+ T cells die every 24 hours in HIV infection, by the trans's figures?", lvl:1, opts:["One to two million", "One to two billion", "Ten to twenty thousand", "One hundred billion"], a:1, r:"`100` billion new viral particles are produced and `1` to `2` billion CD4+ T cells die every `24` hours. (Sec. XXIII)"},
        {q:"Latent HIV lurks within what proportion of CD4+ cells in lymph nodes?", lvl:1, opts:["5 per cent of circulating helper cells", "15 per cent of circulating helper cells", "50 per cent of circulating helper cells", "0.05 per cent"], a:3, r:"Latent virus lurks within as many as `0.05`% of CD4+ cells in the lymph nodes, a **persistent reservoir of virus**. (Sec. XXIII)"},
        {q:"Why is the follicular helper T cell a favoured hiding place for HIV?", lvl:2, opts:["Follicular helper cells lack the CD4 molecule entirely", "CD8+ CTLs tend to be excluded from the germinal centres", "Germinal centres have no blood supply for drug delivery", "Follicular helper cells cannot be activated by antigen"], a:1, r:"Virus lurks in follicular helper T cells, and CD8+ CTLs tend to be excluded from these germinal centers. (Sec. XXIII)"},
        {q:"Which HIV gene allows infection of terminally differentiated non-dividing macrophages?", lvl:1, opts:["Nef", "Tat", "Rev", "Vpr"], a:3, r:"The Vpr gene allows HIV-1 to infect and multiply in terminally differentiated non-dividing macrophages. (Sec. XXIII)"},
        {q:"What proportion of macrophages are infected in the lungs and brain?", lvl:1, opts:["One per cent or fewer", "Fifty per cent or more", "Ninety per cent or more", "Ten per cent or more"], a:3, r:"In the lungs and brain, `10`% or more of macrophages are infected. (Sec. XXIII)"},
        {q:"Follicular dendritic cells in germinal centres act as:", lvl:1, opts:["Potential reservoirs of HIV", "The main site of reverse transcription", "The source of circulating p24 antigen", "Cells that are completely resistant to HIV"], a:0, r:"FDCs in the germinal centers of lymph nodes are potential reservoirs of HIV, and mucosal DCs are targets for initiation and maintenance of infection. (Sec. XXIII)"},
        {q:"Which mechanism does NOT contribute to B-cell activation in HIV infection?", lvl:2, opts:["Direct infection of B cells through the CD4 molecule", "Reactivation of or reinfection with EBV, a polyclonal activator", "Stimulation of B-cell growth and differentiation by viral gp41", "Increased IL-6 from HIV-infected macrophages"], a:0, r:"B-cell activation comes from **EBV reactivation, gp41 stimulation and macrophage-derived IL-6**; B cells are not the direct CD4 target. (Sec. XXIII)"},
        {q:"Polyclonal B-cell activation in HIV leads to:", lvl:1, opts:["Hypogammaglobulinemia and absent plasma cells", "Isolated IgA deficiency with normal IgG", "Hypergammaglobulinemia and bone marrow plasmacytosis", "Elevated IgE with eosinophilia"], a:2, r:"Plasma cells also increase in number, leading to hypergammaglobulinemia and bone marrow plasmacytosis. (Sec. XXIII)"},
        {q:"The B-cell derangement in HIV increases susceptibility to:", lvl:1, opts:["Mycobacterium leprae and Nocardia", "S. pneumoniae and H. influenzae", "Aspergillus and Mucor species", "Plasmodium and Babesia species"], a:1, r:"It results in ITP, reactivation of EBV, and susceptibility to S. pneumoniae and H. influenzae. (Sec. XXIII)"},
        {q:"In HIV-associated neurocognitive disorder, the key negative finding is that:", lvl:1, opts:["Microglia are spared by the virus", "The blood-brain barrier remains intact", "No cytokines are produced in the brain", "Neurons themselves are not infected"], a:3, r:"**Neurons are not infected**; the deficit is caused indirectly by viral products and soluble factors produced by infected microglia. (Sec. XXIII)"},
        {q:"Which three cytokines from infected microglia mediate neurologic injury in HIV?", lvl:1, opts:["IL-4, IL-5 and IL-13", "IL-2, IL-7 and IL-15", "TGF-beta, IL-10 and IL-35", "IL-1, TNF and IL-6"], a:3, r:"The soluble factors are **IL-1, TNF and IL-6**, with direct damage by soluble gp120 postulated and **nitric oxide induced by gp41**. (Sec. XXIII)"},
        {q:"Seroconversion after HIV exposure usually occurs within:", lvl:1, opts:["Three to seven days", "Six to twelve months", "Three to seven weeks", "Two to three years"], a:2, r:"Antiviral humoral and cell-mediated responses lead to seroconversion, usually within `3` to `7` weeks of exposure. (Sec. XXIII)"},
        {q:"The acute retroviral syndrome occurs how long after infection?", lvl:1, opts:["Three to six days, and requires hospitalisation", "Six to twelve months, and progresses to AIDS", "Two to three years, and marks the latent phase", "Three to six weeks, and resolves spontaneously"], a:3, r:"It occurs **`3` to `6` weeks after infection** and **resolves spontaneously**, a nonspecific, self-limited acute illness with flulike symptoms. (Sec. XXIII)"},
        {q:"The viral set point predicts:", lvl:2, opts:["The likelihood of transmission by the sexual route", "The rate of decline of CD4+ T cells and therefore progression", "The response of the central nervous system to the virus", "The chance of developing Kaposi sarcoma"], a:1, r:"The level of steady-state viremia, called the viral set point, is a predictor of the rate of decline of CD4+ T cells. (Sec. XXIII)"},
        {q:"According to current guidelines cited in the trans, antiretroviral therapy is started:", lvl:2, opts:["In all individuals with HIV, regardless of CD4 count or viral load", "Only once the CD4 count falls below 200 cells per microlitre", "Only once an AIDS-defining opportunistic infection appears", "Only when the viral load exceeds 100,000 copies per millilitre"], a:0, r:"Doc Layson flags the CD4-threshold rule as outdated: ART is initiated in all individuals with HIV regardless of CD4+ T-cell count or plasma viral load, with CD4 count used to assess immune status. (Sec. XXIII)"},
        {q:"During clinical latency, the sites of continuous HIV replication are:", lvl:1, opts:["The bone marrow and the thymus", "The liver and the kidneys", "The lymph nodes and the spleen", "The skin and the mucosal epithelium"], a:2, r:"Lymph nodes and the spleen are sites of continuous HIV replication and cell destruction. (Sec. XXIII)"},
        {q:"In most patients the chronic phase of HIV infection lasts:", lvl:1, opts:["Seven to ten years", "Two to three years", "Ten to twenty years", "Six to twelve months"], a:0, r:"Most patients progress to AIDS, with a chronic phase lasting from `7` to `10` years; rapid progressors are telescoped to `2` to `3` years. (Sec. XXIII)"},
        {q:"Nonprogressors are defined as:", lvl:1, opts:["One per cent who stay asymptomatic ten years or more with stable CD4 counts", "Ten per cent who clear the virus entirely without treatment", "Half of patients whose viral load stays under 50 copies on therapy", "Those whose acute retroviral syndrome never occurs"], a:0, r:"`1`% remain asymptomatic for `10` years or more, with stable CD4+ T-cell counts and low viral loads, even without ART. (Sec. XXIII)"},
        {q:"The commonest opportunistic infection in untreated AIDS is pneumonia caused by:", lvl:1, opts:["Cryptococcus neoformans, in 15 to 30 per cent", "Histoplasma capsulatum, in 15 to 30 per cent", "Pneumocystis jirovecii, in 15 to 30 per cent", "Toxoplasma gondii, in 15 to 30 per cent"], a:2, r:"`15` to `30`% of untreated HIV-infected people develop pneumonia caused by the fungus Pneumocystis jirovecii. (Sec. XXIII)"},
        {q:"The most common neoplasm in AIDS patients is:", lvl:1, opts:["Kaposi sarcoma, caused by HHV8", "Non-Hodgkin lymphoma, caused by EBV", "Cervical carcinoma, caused by HPV", "Anal carcinoma, caused by HPV"], a:0, r:"Kaposi sarcoma, caused by HHV8, is the most common neoplasm in AIDS patients, and the same virus is linked to primary effusion lymphoma and Castleman disease. (Sec. XXIII)"},
        {q:"Combination antiretroviral therapy targets which three enzymes?", lvl:1, opts:["Reverse transcriptase, neuraminidase and ligase", "Protease, helicase and topoisomerase", "Integrase, primase and RNAse H", "Reverse transcriptase, protease and integrase"], a:3, r:"Combination ART targeting reverse transcriptase, protease and integrase reduces viral load to undetectable levels and limits emergence of drug resistance. (Sec. XXIII)"},
        {q:"Immune reconstitution inflammatory syndrome is:", lvl:1, opts:["Rapid decline of the CD4 count despite apparently suppressive therapy", "An allergic hypersensitivity reaction to the protease inhibitor component", "Progressive lipoatrophy of the face developing after long-term therapy", "Paradoxical clinical deterioration despite rising CD4 and falling viral load"], a:3, r:"IRIS is a paradoxical deterioration in clinical condition despite increasing CD4 counts and decreasing viral load. (Sec. XXIII)"},
        {q:"Under effective ART, HIV viral load may fall below:", lvl:1, opts:["Five hundred copies of RNA per millilitre", "Five thousand copies of RNA per millilitre", "Fifty thousand copies of RNA per millilitre", "Fifty copies of RNA per millilitre"], a:3, r:"A **combination of at least `3` effective drugs** may reduce viral load below the level of detection, under `50` copies of RNA per mL. (Sec. XXIII)"},
        {q:"Which is NOT a listed metabolic complication of long-term antiretroviral therapy?", lvl:2, opts:["Macroglossia", "Lipoatrophy of the face", "Insulin resistance", "Peripheral neuropathy"], a:0, r:"The complications are lipoatrophy, lipoaccumulation, elevated lipids, insulin resistance and peripheral neuropathy; macroglossia belongs to amyloidosis. (Sec. XXIII)"},
        {q:"Amyloid is deposited in which compartment?", lvl:1, opts:["The cytoplasm of parenchymal cells", "The nucleus of affected cells", "The extracellular space", "The lumen of blood vessels only"], a:2, r:"Amyloid is **deposited in the extracellular space** as an amorphous, eosinophilic, hyaline substance. (Sec. XXIV)"},
        {q:"Under electron microscopy, all types of amyloid appear as:", lvl:1, opts:["Branching tubular structures about 50 nm in diameter", "Continuous nonbranching fibrils about 8 to 10 nm in diameter", "Dense membrane-bound granules about 1 micrometre across", "Paired helical filaments about 20 nm in diameter"], a:1, r:"All types of amyloid appear as continuous, nonbranching fibrils measuring approximately `8` to `10` nm in diameter. (Sec. XXIV)"},
        {q:"What structural feature explains the Congo red staining of amyloid?", lvl:1, opts:["The alpha-helical coiling of its constituent heavy chains", "Its covalent linkage to the serum amyloid P component", "Its high content of sulfated glycosaminoglycan matrix", "The beta-pleated sheet configuration of its protofilaments"], a:3, r:"The beta-pleated sheet configuration is responsible for the characteristic Congo red staining of amyloid. (Sec. XXIV)"},
        {q:"The composition of amyloid is approximately:", lvl:1, opts:["50 per cent fibrillar protein and 50 per cent proteoglycan matrix", "80 per cent immunoglobulin light chain and 20 per cent transthyretin", "95 per cent fibrillar protein and 5 per cent serum amyloid P and glycoproteins", "Entirely fibrillar protein, with no accessory components"], a:2, r:"**Approximately `95`% consists of fibrillar proteins**, while `5`% consists of serum amyloid P and other glycoproteins. (Sec. XXIV)"},
        {q:"AL amyloid is derived from:", lvl:1, opts:["Transthyretin, the plasma transporter of thyroxine and retinol", "Serum amyloid A, an acute-phase protein from the liver", "Immunoglobulin light chains made by a monoclonal plasma cell population", "Beta-2-microglobulin retained during hemodialysis"], a:2, r:"AL amyloid comes from immunoglobulin light chains or their fragments, produced by a monoclonal population of plasma cells. (Sec. XXIV)"},
        {q:"Transthyretin normally transports:", lvl:1, opts:["Iron and copper", "Cortisol and aldosterone", "Cholesterol and triglyceride", "Thyroxine and retinol"], a:3, r:"Transthyretin transports thyroxine and retinol. (Sec. XXIV)"},
        {q:"AA amyloid is derived from serum amyloid A, which is:", lvl:1, opts:["An acute-phase protein produced by the liver", "A chemokine released by activated macrophages", "A complement regulatory protein in plasma", "An immunoglobulin fragment from plasma cells"], a:0, r:"AA amyloid derives from serum amyloid A (SAA), an acute-phase protein produced by the liver, in **chronic inflammatory conditions**. (Sec. XXIV)"},
        {q:"Normally, misfolded proteins are removed by:", lvl:1, opts:["Renal glomerular filtration and excretion into the urine", "Biliary excretion following conjugation in the liver", "Intracellular proteasomes or extracellular macrophages", "Complement-mediated lysis within the circulating plasma"], a:2, r:"Normally, misfolded proteins are removed by intracellular proteasomes or extracellular macrophages. In amyloidosis, these quality-control mechanisms fail. (Sec. XXIV)"},
        {q:"Organ dysfunction in amyloidosis mainly results from:", lvl:1, opts:["Antibody-mediated destruction of parenchymal cells", "Distortion of normal tissue architecture by the deposits", "Granulomatous inflammation around the deposits", "Thrombotic occlusion of the supplying arteries"], a:1, r:"Organ dysfunction mainly results from distortion of normal tissue architecture by amyloid deposits, with **ROS and abnormal calcium homeostasis** as additional mechanisms. (Sec. XXIV)"},
        {q:"AL amyloidosis, previously called primary amyloidosis, is:", lvl:1, opts:["The most common form of amyloidosis, and usually systemic", "The second most common form, and usually cardiac", "A localised form confined to the larynx and bladder", "A hereditary form transmitted as autosomal dominant"], a:0, r:"It was **previously called primary amyloidosis**, is **usually systemic**, and is the most common form of amyloidosis. (Sec. XXIV)"},
        {q:"AL amyloidosis occurs in what proportion of patients with multiple myeloma?", lvl:1, opts:["Thirty to forty per cent", "Sixty to seventy per cent", "Fewer than one per cent", "Five to fifteen per cent"], a:3, r:"It is associated with multiple myeloma, occurring in approximately `5` to `15`% of affected patients. (Sec. XXIV)"},
        {q:"Bence-Jones proteins are:", lvl:1, opts:["Intact monoclonal immunoglobulins forming the M spike", "Excess free light chains detectable in blood and urine", "Transthyretin tetramers dissociated by aging", "Acute-phase proteins released during inflammation"], a:1, r:"Malignant plasma cells may produce excess free light chains, called Bence-Jones proteins, which can be **detected in the blood and urine**. (Sec. XXIV)"},
        {q:"Why do only some patients with Bence-Jones proteins develop amyloidosis?", lvl:2, opts:["Amyloid forms only when the total light chain burden exceeds a threshold", "The tendency depends largely on the amino acid sequence of the light chain", "Only kappa light chains, never lambda, can form amyloid fibrils", "Amyloid forms only in patients who also have chronic inflammation"], a:1, r:"Not all patients with multiple myeloma or Bence-Jones proteins develop amyloidosis. The tendency to form amyloid depends largely on the specific amino acid sequence of the light chain. (Sec. XXIV)"},
        {q:"Wild-type ATTR amyloidosis typically occurs in:", lvl:1, opts:["Women of childbearing age, affecting mainly the kidney", "Children with a family history, affecting peripheral nerves", "Men older than seventy years, affecting mainly the heart", "Adults on long-term hemodialysis, affecting the carpal ligament"], a:2, r:"ATTRwt usually occurs in men older than `70` years and **mainly affects the heart, causing cardiac amyloidosis**. (Sec. XXIV)"},
        {q:"Variant ATTR amyloidosis is inherited as:", lvl:1, opts:["An autosomal recessive disorder from TTR gene deletions", "An X-linked recessive disorder of light chain genes", "A mitochondrial disorder of transthyretin synthesis", "An autosomal dominant disorder from TTR gene mutations"], a:3, r:"ATTRv is an autosomal dominant inherited disorder caused by mutations in the TTR gene, and penetrance differs among individuals. (Sec. XXIV)"},
        {q:"ATTR amyloidosis ranks as:", lvl:1, opts:["The most common form of systemic amyloidosis", "The commonest localised amyloidosis of the skin", "The second most common form of systemic amyloidosis", "A purely hereditary form with no sporadic cases"], a:2, r:"Wild-type ATTR is the second most common form of systemic amyloidosis. (Sec. XXIV)"},
        {q:"The most common connective tissue disease association of AA amyloidosis is:", lvl:1, opts:["Ankylosing spondylitis", "Rheumatoid arthritis", "Systemic lupus erythematosus", "Systemic sclerosis"], a:1, r:"Rheumatoid arthritis is the most common association of AA amyloidosis. (Sec. XXIV)"},
        {q:"Which cytokines drive hepatic SAA production in AA amyloidosis?", lvl:1, opts:["IL-4 and IL-5", "IL-2 and IL-7", "IL-10 and TGF-beta", "IL-1 and IL-6"], a:3, r:"Chronic inflammation raises IL-1 and IL-6, which increase SAA production by the liver, and incomplete degradation of SAA allows AA deposition. (Sec. XXIV)"},
        {q:"Hemodialysis-associated amyloidosis is caused by deposition of:", lvl:1, opts:["Serum amyloid A, often causing nephrotic syndrome", "Transthyretin, often causing restrictive cardiomyopathy", "Beta-2-microglobulin, often causing carpal tunnel syndrome", "Immunoglobulin light chain, often causing macroglossia"], a:2, r:"Hemodialysis-associated amyloidosis is beta-2-microglobulin deposition, often causing carpal tunnel syndrome. (Sec. XXIV)"},
        {q:"Amyloid deposition in medullary thyroid carcinoma is:", lvl:1, opts:["Diagnostically helpful", "A sign of systemic AL amyloidosis", "An indication for immediate dialysis", "Evidence of an underlying plasma cell tumour"], a:0, r:"Amyloid in medullary thyroid carcinoma is diagnostically helpful, under the endocrine category of localised amyloid. (Sec. XXIV)"},
        {q:"Which organs are commonly affected in AA amyloidosis?", lvl:1, opts:["Kidneys, liver, spleen, lymph nodes, adrenals and thyroid", "Heart, GI tract, respiratory tract, nerves, skin and tongue", "Brain, spinal cord, retina and optic nerve", "Bone, cartilage, synovium and skeletal muscle"], a:0, r:"AA amyloidosis affects kidneys, liver, spleen, lymph nodes, adrenals and thyroid; AL affects heart, GI tract, respiratory tract, peripheral nerves, skin and tongue. (Sec. XXIV)"},
        {q:"Under polarised light, Congo red-stained amyloid shows:", lvl:1, opts:["Apple-green birefringence", "Golden-yellow autofluorescence", "Blue metachromasia", "Black argyrophilia"], a:0, r:"Congo red under polarized light gives apple-green birefringence, which is characteristic of amyloid, and salmon-pink deposits under ordinary light. (Sec. XXIV)"},
        {q:"Which minimally invasive procedure may help diagnose systemic amyloidosis?", lvl:1, opts:["Abdominal fat aspiration", "Bone marrow trephine biopsy", "Open renal cortical biopsy", "Endomyocardial catheter biopsy"], a:0, r:"Abdominal fat aspiration may also help diagnose systemic amyloidosis, with diagnosis confirmed by biopsy and Congo red staining. (Sec. XXIV)"},
        {q:"Renal amyloidosis progresses through which sequence?", lvl:2, opts:["Hematuria, then nephritic syndrome, then rapid crescentic failure", "Polyuria, then concentrating defect, then renal tubular acidosis", "Oliguria, then acute tubular necrosis, then spontaneous recovery", "Proteinuria, then nephrotic syndrome, then kidney failure and uremia"], a:3, r:"The kidney shows proteinuria, then nephrotic syndrome, then progressive kidney failure and uremia. (Sec. XXIV)"},
        {q:"Severe bleeding in AL amyloidosis may result from:", lvl:2, opts:["Binding of factor X by the amyloid deposits", "Autoantibodies against platelet glycoprotein IIb/IIIa", "Consumption of fibrinogen by intravascular coagulation", "Deficiency of von Willebrand factor cleaving protease"], a:0, r:"**Increased vascular fragility can cause bleeding**, and in AL amyloidosis, binding of factor X may cause severe bleeding. (Sec. XXIV)"},
        {q:"Macroglossia in amyloidosis may cause:", lvl:1, opts:["Difficulty speaking and swallowing", "Obstructive hydrocephalus of the lateral ventricles", "Recurrent epistaxis from the posterior nasal vessels", "Conductive hearing loss from ossicular involvement"], a:0, r:"Tongue involvement may cause macroglossia, difficulty speaking and swallowing. (Sec. XXIV)"},
        {q:"The prognosis of generalized amyloidosis is:", lvl:1, opts:["Excellent, since deposits resolve once inflammation is treated", "Poor, depending on the type and control of the underlying disease", "Unaffected by the type of amyloid protein deposited", "Good, provided Congo red staining is negative on repeat biopsy"], a:1, r:"**Generalized amyloidosis has a poor prognosis**; the outcome depends on the type and control of the underlying disease. (Sec. XXIV)"}
      ]},
/* M6.2 part q: cases, pattern recognition, matching, summary tables */
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 26-year-old woman has a malar rash, oral ulcers, arthritis of the hands and `3` grams of proteinuria daily. Her ANA is positive with a rim pattern. Which antibody is most specific for her diagnosis?", lvl:3, opts:["Anti-histone antibody", "Anti-centromere antibody", "Anti-double-stranded DNA", "Anti-Scl-70 (topoisomerase I)"], a:2, r:"The rim or peripheral ANA pattern reflects antibodies to double-stranded DNA, which with anti-Smith is virtually diagnostic of SLE. (Sec. VIII)"},
      {q:"A woman with lupus has had three first-trimester miscarriages and now presents with a deep vein thrombosis. Her PTT is prolonged and does not correct with mixing. What explains this?", lvl:3, opts:["Disseminated intravascular coagulation consuming clotting factors", "Antiphospholipid antibodies acting as a lupus anticoagulant", "Factor X binding by circulating amyloid light chains", "Heparin-induced thrombocytopenia with platelet activation"], a:1, r:"**Antiphospholipid antibodies** prolong clotting tests in vitro, the **lupus anticoagulant**, yet cause thrombosis and recurrent fetal loss in vivo. (Sec. VIII)"},
      {q:"A patient on hydralazine develops arthralgia, serositis and a positive ANA. Renal and CNS disease are absent and symptoms remit when the drug is stopped. Which antibody is characteristic?", lvl:3, opts:["Anti-double-stranded DNA antibody", "Anti-Smith antibody", "Anti-ribonucleoprotein antibody", "Anti-histone antibody"], a:3, r:"**Drug-induced lupus** from hydralazine, procainamide, isoniazid or D-penicillamine shows **anti-histone antibodies** and spares the kidney and CNS. (Sec. XI)"},
      {q:"A 55-year-old woman reports gritty, dry eyes and a dry mouth, with bilateral parotid enlargement. Which antibodies would you expect?", lvl:3, opts:["Anti-Jo-1 and anti-Mi-2", "Anti-U1 ribonucleoprotein alone", "Anti-centromere and anti-RNA polymerase III", "Anti-SS-A (Ro) and anti-SS-B (La)"], a:3, r:"**Sjogren syndrome** shows anti-SS-A (Ro) and anti-SS-B (La), with keratoconjunctivitis sicca and xerostomia. (Sec. XII)"},
      {q:"A patient has thickened, tight skin of the fingers, Raynaud phenomenon, esophageal dysmotility and telangiectasias, but no renal or lung disease. Which antibody fits best?", lvl:3, opts:["Anti-centromere antibody", "Anti-Scl-70 antibody", "Anti-double-stranded DNA antibody", "Anti-histone antibody"], a:0, r:"This is limited scleroderma, the CREST syndrome, which carries the anticentromere antibody; anti-Scl-70 marks the diffuse form with visceral disease. (Sec. XIII)"},
      {q:"Minutes after a kidney graft is reperfused, it turns cyanotic and mottled and produces no urine. Histology shows fibrinoid necrosis of arterioles with luminal thrombi. What happened?", lvl:3, opts:["Preformed antibodies bound graft endothelium and activated complement", "Recipient CTLs crossed the tubular basement membrane", "Alloreactive cytokines drove intimal smooth muscle proliferation", "Donor lymphocytes attacked the recipient's epithelium"], a:0, r:"This is **hyperacute rejection**: preformed antibodies on graft endothelium, with endothelial injury, thrombosis and ischemic necrosis within minutes to hours. (Sec. XV)"},
      {q:"Two weeks after transplantation a kidney graft shows lymphocytes between tubular epithelial cells and a dense interstitial infiltrate. Which process is this?", lvl:3, opts:["Acute antibody-mediated rejection with capillaritis", "Chronic rejection with interstitial fibrosis", "Acute cellular rejection, Banff type 1 tubulitis", "Hyperacute rejection with fibrinoid necrosis"], a:2, r:"**Tubulitis**, the **tubulointerstitial pattern**, is Banff type 1 acute cellular rejection. (Sec. XVI)"},
      {q:"A graft biopsy shows inflammatory cells within peritubular capillaries and strong brown C4d lining them on immunoperoxidase. Which rejection pattern is this?", lvl:3, opts:["Acute T cell-mediated rejection", "Chronic allograft arteriosclerosis", "Acute antibody-mediated rejection", "Recurrent original glomerular disease"], a:2, r:"Capillaritis with C4d deposition is the footprint of **acute antibody-mediated (humoral) rejection** by the classical complement pathway. (Sec. XVI)"},
      {q:"Three years after a cardiac transplant, coronary arteries show concentric intimal thickening narrowing the lumen, with interstitial fibrosis in the myocardium. What is the diagnosis?", lvl:3, opts:["Chronic rejection with graft arteriosclerosis", "Acute cellular rejection, Banff type 2", "Hyperacute rejection with luminal thrombosis", "Cytomegalovirus myocarditis of the graft"], a:0, r:"**Chronic rejection** is **indolent over months or years**, with interstitial fibrosis and graft arteriosclerosis. (Sec. XVII)"},
      {q:"Three weeks after a bone marrow transplant a patient develops a skin rash, diarrhoea and rising bilirubin. Biopsy shows epithelial injury with sparse lymphocytes. What is the diagnosis?", lvl:3, opts:["Chronic graft-versus-host disease", "Cytomegalovirus colitis and hepatitis", "Drug reaction to the conditioning regimen", "Acute graft-versus-host disease"], a:3, r:"**Acute GVHD** targets the epithelial cells of skin, bile ducts and intestines within **days to weeks**, with severe injury but a sparse lymphocytic infiltrate. (Sec. XVIII)"},
      {q:"A boy has recurrent pyogenic infections with no pus formation and delayed separation of the umbilical cord. Neutrophil counts are high. Which defect is most likely?", lvl:3, opts:["Chronic granulomatous disease, so ingested organisms are not killed", "Chediak-Higashi syndrome, so phagolysosomes do not fuse", "Complement C3 deficiency, so organisms are not opsonised", "Leukocyte adhesion deficiency, so leukocytes cannot reach the tissue"], a:3, r:"In **LAD**, the lack of leukocyte adhesion means the cells cannot go to the site of inflammation, so neutrophils stay in blood and do not form pus. (Sec. XIX)"},
      {q:"A child with partial albinism and a peripheral bleeding tendency has neutropenia and giant granules in circulating leukocytes. Which gene is mutated?", lvl:3, opts:["CYBB, encoding a phagocyte oxidase subunit", "FUT (fucosyl transferase), removing sialyl-Lewis X", "ITGB2, encoding the beta-2 integrin chain", "LYST, impairing lysosomal trafficking"], a:3, r:"**Chediak-Higashi syndrome** is **LYST mutation** with defective phagosome-lysosome fusion, giving giant granules, albinism, nerve defects and bleeding. (Sec. XIX)"},
      {q:"A young man has had three episodes of meningococcal meningitis. His CH50 is markedly low. Which deficiency should be sought?", lvl:3, opts:["An early classical pathway component, C2 or C4", "The regulatory protein C1 inhibitor", "The central component C3 alone", "A membrane attack complex component, C5 through C9"], a:3, r:"MAC deficiency (C5, 6, 7, 8, 9) gives recurrent Neisseria infection. (Sec. XIX)"},
      {q:"A woman has recurrent episodes of non-pruritic facial and laryngeal swelling with abdominal colic, with no urticaria and no response to antihistamines. What is the mechanism?", lvl:3, opts:["IgE-mediated mast cell degranulation with histamine release", "C1 inhibitor deficiency with increased bradykinin", "Immune complex deposition in dermal venules", "Cytotoxic T cell injury to the dermal epithelium"], a:1, r:"C1 inhibitor deficiency causes hereditary angioedema through increased bradykinin, which is why antihistamines do not work. (Sec. XIX)"},
      {q:"A 5-month-old boy has oral thrush, severe diaper rash, failure to thrive and a morbilliform rash. The thymus is small and devoid of lymphocytes. What is the diagnosis and the best treatment?", lvl:3, opts:["X-linked agammaglobulinemia, treated with immunoglobulin replacement", "DiGeorge syndrome, treated with calcium and thymic transplantation", "Hyper-IgM syndrome, treated with antimicrobial prophylaxis", "Severe combined immunodeficiency, treated with HSC transplantation"], a:3, r:"**SCID** gives thrush, diaper rash, failure to thrive, a GVHD morbilliform rash from maternal T cells, and an empty thymus; **HSC transplantation is the mainstay**. (Sec. XX)"},
      {q:"An 8-month-old boy has recurrent otitis and pneumonia with H. influenzae and S. pneumoniae. B cells are absent, germinal centres are underdeveloped and T-cell tests are normal. Which gene is affected?", lvl:3, opts:["The common gamma chain of cytokine receptors", "CD40 ligand on the helper T cell", "Wiskott-Aldrich syndrome protein", "Bruton tyrosine kinase on the X chromosome"], a:3, r:"**X-linked agammaglobulinemia**: BTK mutation at Xq21.22, with absent B cells and plasma cells but normal T-cell reactions, appearing after **`6` months**. (Sec. XX)"},
      {q:"A neonate has tetany, a conotruncal cardiac defect, abnormal facies and a cleft palate. T cells are reduced. Which test confirms the diagnosis?", lvl:3, opts:["Fluorescence in situ hybridisation for a 22q11 deletion", "Flow cytometry for the common gamma chain", "Serum immunoglobulin electrophoresis with a free light chain assay", "Nitroblue tetrazolium testing of neutrophils"], a:0, r:"DiGeorge syndrome (CATCH 22) has a germline deletion mapping to chromosome 22q11 in `90`% of cases, with thymic hypoplasia and absent parathyroids. (Sec. XX)"},
      {q:"A boy has recurrent pyogenic infections and Pneumocystis pneumonia. His IgM is high while IgG is low and IgA and IgE are absent. Which molecule is defective?", lvl:3, opts:["Bruton tyrosine kinase in the B cell", "The common gamma chain of cytokine receptors", "CD40 ligand on the helper T cell", "SLAM-associated protein in lymphocytes"], a:2, r:"**Hyper-IgM syndrome**: about `70`% have X-linked CD40L mutations at Xq26 that **interfere with CD4+ helper T cell function**, so class switching fails. (Sec. XX)"},
      {q:"A 19-year-old has recurrent sinopulmonary infections and giardiasis. B cells are normal in number, germinal centres are hyperplastic, and all immunoglobulin classes are low. What is the diagnosis?", lvl:3, opts:["Common variable immunodeficiency", "X-linked agammaglobulinemia of Bruton", "Selective immunoglobulin A deficiency", "Hyper-IgM syndrome of the X-linked type"], a:0, r:"CVID: normal B-cell numbers that cannot differentiate into plasma cells, with hyperplastic germinal centers and onset in childhood or adolescence. (Sec. XX)"},
      {q:"A previously well adult develops anaphylaxis during a blood transfusion. Serum and secretory IgA are undetectable. What is the explanation?", lvl:3, opts:["Transfused IgA behaves as a foreign antigen in an IgA-deficient recipient", "Transfused leukocytes have mounted a graft-versus-host reaction", "Recipient antibodies have destroyed transfused red cells", "Complement has been activated by the preservative solution"], a:0, r:"In **selective IgA deficiency**, transfused normal IgA behaves like a foreign antigen, giving **severe, even fatal anaphylactic reactions**; the disease is often detected during transfusion. (Sec. XX)"},
      {q:"A boy develops fulminant infectious mononucleosis and later a B-cell lymphoma, but handles other viruses normally. Which molecule is defective?", lvl:3, opts:["Activation-induced cytidine deaminase, needed for class switching", "The ATM kinase, needed for DNA break repair", "SLAM-associated protein, an adapter needed for Tfh development", "Phagocyte oxidase, needed for superoxide generation"], a:2, r:"**X-linked lymphoproliferative disease**: SAP mutations in about `80`%, so patients cannot eliminate EBV or **form germinal centers**. (Sec. XX)"},
      {q:"A boy has eczema, easy bruising with a low platelet count, and recurrent bacterial infections. IgA and IgE are elevated. What is the diagnosis?", lvl:3, opts:["Ataxia telangiectasia", "Hyper-IgM syndrome", "Chronic granulomatous disease", "Wiskott-Aldrich syndrome"], a:3, r:"The WA-TER triad is thrombocytopenia, eczema and recurrent bacterial infections, with **elevated IgA and IgE** and X-linked recessive WASP mutation. (Sec. XXI)"},
      {q:"A child has an unsteady gait, spider veins on the conjunctiva, nystagmus and recurrent sinopulmonary infection with low IgA. Which kinase is lost?", lvl:3, opts:["BTK, the pre-B cell receptor kinase", "ATM, the sensor of double-strand DNA breaks", "JAK3, the cytokine receptor kinase", "Calcineurin, the T-cell phosphatase"], a:1, r:"**Ataxia telangiectasia** is caused by mutation in the ATM gene on chromosome `11`, giving ataxia, telangiectasia, tumours and defective IgA and IgG2. (Sec. XXI)"},
      {q:"A patient presents three weeks after a high-risk exposure with fever, sore throat, rash and lymphadenopathy that resolve on their own. Which test is most likely to be positive now?", lvl:3, opts:["HIV antibody ELISA, which is already strongly positive", "CD4 count below 200, which is diagnostic at this stage", "HIV-1 RNA viral load, before antibody has appeared", "Western blot for p24 antibody, which precedes the RNA"], a:2, r:"The acute retroviral syndrome occurs `3` to `6` weeks after infection, while seroconversion takes `3` to `7` weeks, so viral RNA is detectable before antibody. (Sec. XXIII)"},
      {q:"An untreated HIV patient with a CD4 count of 80 develops progressive dyspnoea with diffuse interstitial infiltrates. Which organism is most likely?", lvl:3, opts:["Pneumocystis jirovecii, a fungus", "Streptococcus pneumoniae, a pyogenic coccus", "Mycobacterium tuberculosis, an acid-fast bacillus", "Cryptococcus neoformans, an encapsulated yeast"], a:0, r:"`15` to `30`% of untreated HIV-infected people develop pneumonia caused by the fungus Pneumocystis jirovecii, the commonest opportunistic infection. (Sec. XXIII)"},
      {q:"An HIV patient started on antiretroviral therapy deteriorates clinically two weeks later even though the CD4 count is rising and viral load is falling. What is this?", lvl:3, opts:["Antiretroviral drug hypersensitivity reaction", "Immune reconstitution inflammatory syndrome", "Progression to AIDS despite therapy", "A new opportunistic infection unrelated to therapy"], a:1, r:"IRIS is a paradoxical deterioration in clinical condition despite increasing CD4 counts and decreasing viral load. (Sec. XXIII)"},
      {q:"An HIV patient has violaceous cutaneous plaques that are widespread and aggressive. Which virus causes this lesion?", lvl:3, opts:["Human papillomavirus", "Epstein-Barr virus", "Cytomegalovirus", "Human herpesvirus 8"], a:3, r:"Kaposi sarcoma is caused by HHV8 and is **the most common neoplasm in AIDS patients**, the same virus being linked to primary effusion lymphoma and Castleman disease. (Sec. XXIII)"},
      {q:"A 68-year-old with multiple myeloma develops nephrotic-range proteinuria, cardiac failure and an enlarged tongue. Fat pad aspirate stains with Congo red. Which amyloid is this?", lvl:3, opts:["AA amyloid, from serum amyloid A", "ATTR amyloid, from transthyretin", "Beta-2-microglobulin amyloid, from dialysis", "AL amyloid, from immunoglobulin light chains"], a:3, r:"**AL amyloidosis** is **associated with multiple myeloma** in `5` to `15`% of patients, and affects the heart, GI tract, nerves, skin and tongue. (Sec. XXIV)"},
      {q:"A patient with 20 years of poorly controlled rheumatoid arthritis develops proteinuria and hepatosplenomegaly. Renal biopsy shows Congo red-positive deposits. Which protein forms the fibrils?", lvl:3, opts:["Immunoglobulin light chain from a plasma cell clone", "Transthyretin released by aging tetramers", "Serum amyloid A, an acute-phase protein from the liver", "Beta-2-microglobulin retained by failing kidneys"], a:2, r:"**AA amyloidosis** follows **chronic inflammation**, most commonly **rheumatoid arthritis**, through IL-1 and IL-6 driving hepatic SAA. (Sec. XXIV)"},
      {q:"A 76-year-old man has heart failure with a thick, stiff ventricle and bilateral carpal tunnel syndrome. He has no paraprotein and no chronic inflammatory disease. Which amyloid is most likely?", lvl:3, opts:["AL amyloid from an occult plasma cell clone", "AA amyloid from subclinical chronic infection", "Beta-2-microglobulin amyloid from dialysis", "Wild-type ATTR amyloid of the aging heart"], a:3, r:"Wild-type ATTR usually occurs in men older than `70`, **mainly affects the heart**, and deposits in **connective tissues such as ligaments**. (Sec. XXIV)"},
      {q:"A long-term hemodialysis patient develops bilateral carpal tunnel syndrome and shoulder pain. Which protein is deposited?", lvl:3, opts:["Beta-2-microglobulin", "Serum amyloid A", "Transthyretin", "Immunoglobulin light chain"], a:0, r:"Hemodialysis-associated amyloidosis is beta-2-microglobulin deposition, often causing carpal tunnel syndrome. (Sec. XXIV)"}
    ]},
    {key:"prof", label:"Pattern Recognition", items:[
      {q:"Pattern: a self-reactive lymphocyte is deleted in the organ where it was made.", lvl:4, opts:["Peripheral tolerance by anergy in lymph nodes", "Suppression by regulatory T cells in tissue", "Activation-induced cell death in the circulation", "Central tolerance in the thymus and bone marrow"], a:3, r:"**Central tolerance** acts in the generative (central) lymphoid organs, the thymus for T cells and bone marrow for B cells. (Sec. III)"},
      {q:"Pattern: one transcription factor fails and many unrelated endocrine organs are attacked at once.", lvl:4, opts:["Loss of FOXP3, so regulatory T cells never develop and enteropathy follows", "Loss of CTLA-4, so T-cell costimulation is never properly terminated", "Loss of AIRE, so tissue-restricted self antigens are never displayed in the thymus", "Loss of Fas, so autoreactive lymphocytes are never deleted by apoptosis"], a:2, r:"AIRE drives expression of peripheral tissue-restricted self antigens in the thymus; losing it gives autoimmune polyendocrine syndrome. (Sec. III)"},
      {q:"Pattern: a newborn boy with intractable diarrhoea, dermatitis and endocrinopathy, and no suppressor cells at all.", lvl:4, opts:["AIRE mutation causing APS-1", "CTLA-4 haploinsufficiency", "BTK mutation causing agammaglobulinemia", "FOXP3 mutation causing IPEX"], a:3, r:"FOXP3 is the master transcription factor of regulatory T cells, and its mutation gives IPEX: immune dysregulation, polyendocrinopathy, enteropathy, X-linked. (Sec. IV)"},
      {q:"Pattern: an infection ends but the autoimmune disease it triggered continues against a self antigen that resembles the microbe.", lvl:4, opts:["Epitope spreading", "Polyclonal lymphocyte activation", "Failure of central tolerance", "Molecular mimicry"], a:3, r:"**Molecular mimicry** is cross-reaction between microbial antigens and self antigens, the classic example being rheumatic heart disease after streptococcal infection. (Sec. V)"},
      {q:"Pattern: a disease that began against one self antigen widens over time to attack several others in the same tissue.", lvl:4, opts:["Epitope spreading", "Molecular mimicry", "Bystander complement activation", "Clonal anergy reversal"], a:0, r:"**Epitope spreading** explains why autoimmune diseases, once triggered, tend to be progressive and chronic. (Sec. VI)"},
      {q:"Pattern: an autoimmune disease with a strong female predominance that flares in pregnancy and in sunlight.", lvl:4, opts:["Systemic lupus erythematosus", "Ankylosing spondylitis of the sacroiliac joints", "Reactive arthritis following enteric infection", "IgG4-related disease of the pancreas and glands"], a:0, r:"**SLE** is far commoner in women, and UV light and estrogens are among its triggers; **IgG4-related disease** by contrast favours **older men**. (Sec. VII and XIV)"},
      {q:"Pattern: a rejection whose damage is done before the surgeon has closed, because the weapon was already in the blood.", lvl:4, opts:["Hyperacute rejection by preformed antibody", "Acute cellular rejection by newly primed CTLs", "Chronic rejection by cytokine-driven fibrosis", "Graft-versus-host disease by donor T cells"], a:0, r:"Preformed antibodies are ready to attack, which is why it is hyperacute, within **minutes to hours**. (Sec. XV)"},
      {q:"Pattern: the graft attacks the host rather than the host attacking the graft.", lvl:4, opts:["Graft-versus-host disease after HSC transplantation", "Acute antibody-mediated rejection of a kidney", "Chronic allograft arteriosclerosis of a heart", "Hyperacute rejection of a xenograft"], a:0, r:"**GVHD** reverses the usual direction: transferred donor cells recognise alloantigens in the host and attack host tissues. (Sec. XVIII)"},
      {q:"Pattern: neutrophils are plentiful in the blood yet no pus ever forms at the site of infection.", lvl:4, opts:["A leukocyte adhesion deficiency", "A phagocyte oxidase deficiency", "A complement C3 deficiency", "A lysosomal trafficking defect"], a:0, r:"Without adhesion molecules the leukocytes **cannot go to the site of inflammation**, so they accumulate in blood instead of tissue. (Sec. XIX)"},
      {q:"Pattern: an immunodeficiency in which a single immunoglobulin class rises while every other class disappears.", lvl:4, opts:["Common variable immunodeficiency from a plasma cell block", "Hyper-IgM syndrome from failed class switching", "Selective IgA deficiency from impaired differentiation", "X-linked agammaglobulinemia from absent B cells"], a:1, r:"Break CD40, CD40L or AID and the B cell can still make **IgM** but never switches, so IgM is normal or high while IgG, IgA and IgE fall. (Sec. XX)"},
      {q:"Pattern: two antibody deficiencies with the same endpoint but opposite lymph node histology.", lvl:4, opts:["X-linked agammaglobulinemia with empty germinal centres versus CVID with hyperplastic ones", "Hyper-IgM with empty germinal centres versus IgA deficiency with hyperplastic ones", "SCID with empty thymus versus DiGeorge with hyperplastic thymus", "Wiskott-Aldrich with small platelets versus ITP with large platelets"], a:0, r:"X-linked agammaglobulinemia has no B cells and underdeveloped germinal centers, while CVID has normal B cells and hyperplastic germinal centers. (Sec. XX)"},
      {q:"Pattern: a virus is cleared normally except for one, which causes fatal disease.", lvl:4, opts:["Chronic granulomatous disease and cytomegalovirus infection", "X-linked lymphoproliferative disease and Epstein-Barr virus", "Selective IgA deficiency and paralytic poliovirus infection", "Hyper-IgM syndrome and disseminated varicella zoster virus"], a:1, r:"XLP is **most commonly manifested by severe EBV infection**, with severe and often fatal infectious mononucleosis, and not other viral infections. (Sec. XX)"},
      {q:"Pattern: total immunoglobulin is high and yet the patient cannot make a useful antibody.", lvl:4, opts:["Common variable immunodeficiency with a plasma cell block", "HIV infection with polyclonal B-cell activation", "X-linked agammaglobulinemia with absent plasma cells", "Selective IgA deficiency with normal IgG"], a:1, r:"In HIV, EBV, gp41 and macrophage IL-6 drive polyclonal activation, giving **hypergammaglobulinemia**, while the CD4 help needed for specific antibody is gone. (Sec. XXIII)"},
      {q:"Pattern: a neurologic disease caused by a virus that never enters the cells that are dying.", lvl:4, opts:["Herpes simplex encephalitis", "Progressive multifocal leukoencephalopathy", "HIV-associated neurocognitive disorder", "Rabies encephalitis"], a:2, r:"In HAND, **neurons are not infected**; injury is indirect, from viral products and from IL-1, TNF and IL-6 produced by infected microglia. (Sec. XXIII)"},
      {q:"Pattern: an extracellular eosinophilic deposit that is invisible on routine stain until polarised light is used.", lvl:4, opts:["Fibrinoid necrosis, giving bright eosinophilia with H&E", "Hyaline arteriolosclerosis, giving PAS positivity", "Dystrophic calcification, giving basophilic staining", "Amyloid, giving apple-green birefringence with Congo red"], a:3, r:"Amyloid is amorphous, eosinophilic and hyaline, stains salmon-pink with Congo red and gives apple-green birefringence under polarized light. (Sec. XXIV)"},
      {q:"Pattern: the same deposited protein, but one form is inherited and attacks nerves while the other comes with age and attacks the heart.", lvl:4, opts:["AL versus AA amyloidosis", "Variant versus wild-type ATTR amyloidosis", "Localised versus systemic amyloidosis", "Endocrine versus hemodialysis amyloidosis"], a:1, r:"ATTRv is autosomal dominant and may give familial amyloid polyneuropathy, while ATTRwt comes with aging and mainly affects the heart. (Sec. XXIV)"}
    ]}
  ],
  match: [
    {title:"Autoantibody to disease", pairs:[
      ["Anti-double-stranded DNA and anti-Smith","Systemic lupus erythematosus"],
      ["Anti-histone","Drug-induced lupus"],
      ["Anti-SS-A (Ro) and anti-SS-B (La)","Sjogren syndrome"],
      ["Anti-Scl-70 (DNA topoisomerase I)","Diffuse systemic sclerosis"],
      ["Anticentromere","Limited scleroderma (CREST)"],
      ["Anti-U1 ribonucleoprotein","Mixed connective tissue disease"],
      ["Anti-Jo-1","Inflammatory myopathy"]
    ]},
    {title:"ANA pattern to target", pairs:[
      ["Homogeneous or diffuse","Chromatin, histones and double-stranded DNA"],
      ["Rim or peripheral","Double-stranded DNA"],
      ["Speckled","Non-DNA nuclear constituents, including Sm, RNP and SS-A and SS-B"],
      ["Nucleolar","Nucleolar RNA, typical of systemic sclerosis"],
      ["Centromeric","Centromeres, typical of limited scleroderma"]
    ]},
    {title:"Tolerance mechanism to molecule", pairs:[
      ["Thymic expression of tissue-restricted self antigens","AIRE"],
      ["Regulatory T cell development","FOXP3"],
      ["Termination of T-cell costimulation","CTLA-4"],
      ["Inhibition of effector T cells in tissue","PD-1"],
      ["Deletion of self-reactive cells by apoptosis","BIM and the Fas-FasL pathway"]
    ]},
    {title:"Rejection pattern to lesion", pairs:[
      ["Hyperacute rejection","Fibrinoid necrosis of arterioles with luminal thrombi, in minutes to hours"],
      ["Acute cellular rejection","Tubulitis and endotheliitis from CD4+ and CD8+ T cells"],
      ["Acute antibody-mediated rejection","Capillaritis with C4d deposition in peritubular capillaries"],
      ["Chronic rejection","Interstitial fibrosis and graft arteriosclerosis over months to years"]
    ]},
    {title:"Innate immunodeficiency to defect", pairs:[
      ["LAD 1","Beta-2 chain integrins of LFA-1 and Mac-1, losing firm adhesion"],
      ["LAD 2","Sialyl-Lewis X from fucosyl transferase mutation, losing rolling"],
      ["Chediak-Higashi syndrome","LYST mutation with defective phagolysosome fusion"],
      ["Chronic granulomatous disease","Phagocyte oxidase components, losing superoxide generation"],
      ["TLR3 defect","Receptor for viral RNA, giving herpes simplex encephalitis"],
      ["MyD88 defect","TLR signaling molecule, giving destructive bacterial pneumonias"]
    ]},
    {title:"Complement deficiency to consequence", pairs:[
      ["C2","The most common complement deficiency, from none to increased infections"],
      ["C3","Serious pyogenic infections and immune-complex glomerulonephritis"],
      ["C5 through C9","Recurrent Neisseria infection"],
      ["C1 inhibitor","Hereditary angioedema through increased bradykinin"],
      ["C1q","An SLE-like autoimmune disease"]
    ]},
    {title:"Adaptive immunodeficiency to gene or molecule", pairs:[
      ["X-linked SCID","Common gamma chain of cytokine receptors, with defective IL-7 signaling"],
      ["Autosomal recessive SCID","Adenosine deaminase, with toxic deoxyadenosine metabolites"],
      ["X-linked agammaglobulinemia","Bruton tyrosine kinase at Xq21.22"],
      ["DiGeorge syndrome","22q11 deletion with failure of the third and fourth pharyngeal pouches"],
      ["Hyper-IgM syndrome","CD40 ligand at Xq26, or CD40 and AID"],
      ["X-linked lymphoproliferative disease","SLAM-associated protein"],
      ["Wiskott-Aldrich syndrome","WASP at Xp11.23"],
      ["Ataxia telangiectasia","ATM on chromosome 11"]
    ]},
    {title:"HIV component to function", pairs:[
      ["gp120","Binds CD4 and then the chemokine coreceptor"],
      ["gp41","Penetrates the target cell membrane for fusion"],
      ["p24","The most abundant viral antigen, detected by the diagnostic ELISA"],
      ["p17","The matrix protein beneath the virion envelope"],
      ["Reverse transcriptase, protease and integrase","The three core enzymes targeted by combination therapy"],
      ["Vpr","Allows infection of terminally differentiated non-dividing macrophages"]
    ]},
    {title:"Amyloid type to precursor protein", pairs:[
      ["AL","Immunoglobulin light chains from a monoclonal plasma cell population"],
      ["ATTR","Transthyretin, the transporter of thyroxine and retinol"],
      ["AA","Serum amyloid A, a hepatic acute-phase protein"],
      ["Hemodialysis-associated","Beta-2-microglobulin"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m6.2", value: {
  title: "M6.2 · Autoimmune and Immunodeficiency",
  tables: [
    {title: "Central versus peripheral tolerance", head: ["Feature", "Central tolerance", "Peripheral tolerance"], rows: [
      ["Where", "Generative organs: thymus for T cells, bone marrow for B cells", "Secondary lymphoid organs and peripheral tissues"],
      ["T-cell mechanisms", "Negative selection or deletion, and development of regulatory T cells", "Anergy, suppression by Tregs, and deletion by apoptosis"],
      ["B-cell mechanisms", "Receptor editing and deletion", "Anergy and deletion of self-reactive B cells"],
      ["Key molecules", "AIRE, which displays tissue-restricted self antigens in the thymus", "CTLA-4, PD-1, FOXP3, IL-2 and CD25, BIM and Fas-FasL"],
      ["Disease when it fails", "Autoimmune polyendocrine syndrome from AIRE mutation", "IPEX from FOXP3 mutation; lymphoproliferative disease from Fas defects"]
    ]},
    {title: "The autoantibodies and the diseases they mark", head: ["Antibody", "Disease", "Note"], rows: [
      ["Antinuclear antibody", "Screening test for autoimmune disease", "Sensitive but not specific; the pattern suggests the target"],
      ["Anti-double-stranded DNA and anti-Smith", "Systemic lupus erythematosus", "Virtually diagnostic of SLE"],
      ["Anti-histone", "Drug-induced lupus", "Hydralazine, procainamide, isoniazid and D-penicillamine; kidney and CNS spared"],
      ["Antiphospholipid antibodies", "Antiphospholipid antibody syndrome", "Lupus anticoagulant in vitro, thrombosis and fetal loss in vivo"],
      ["Anti-SS-A (Ro) and anti-SS-B (La)", "Sjogren syndrome", "With keratoconjunctivitis sicca and xerostomia"],
      ["Anti-Scl-70", "Diffuse systemic sclerosis", "Widespread skin and early visceral involvement"],
      ["Anticentromere", "Limited scleroderma, the CREST syndrome", "Calcinosis, Raynaud, esophageal dysmotility, sclerodactyly, telangiectasia"],
      ["Anti-U1 ribonucleoprotein", "Mixed connective tissue disease", "May evolve into SLE or systemic sclerosis"]
    ]},
    {title: "The four patterns of transplant rejection", head: ["Pattern", "Mediator", "Timing", "Lesion"], rows: [
      ["Hyperacute", "Preformed antibody on graft endothelium", "Minutes to hours", "Fibrinoid necrosis of arterioles, thrombosis, ischemic necrosis; cyanotic mottled anuric kidney"],
      ["Acute cellular", "CD8+ CTLs and CD4+ cytokine producers", "Days to weeks", "Tubulitis (Banff 1), endotheliitis (Banff 2), vessel necrosis (Banff 3)"],
      ["Acute antibody-mediated", "Antibody plus classical complement pathway", "Days to weeks", "Glomerulitis and capillaritis, focal thrombosis, C4d deposition"],
      ["Chronic", "T-cell cytokines on fibroblasts and smooth muscle, plus alloantibody", "Months to years", "Interstitial fibrosis, graft arteriosclerosis, transplant glomerulopathy"]
    ]},
    {title: "Acute versus chronic graft-versus-host disease", head: ["Feature", "Acute GVHD", "Chronic GVHD"], rows: [
      ["Effector cell", "CD8+ cytotoxic T lymphocytes", "CD4+ T cells"],
      ["Timing", "Days to weeks", "Later and prolonged"],
      ["Targets", "Epithelium of skin, bile ducts and intestines", "Extensive cutaneous injury with loss of appendages and dermal fibrosis"],
      ["Histology", "Severe injury with a sparse lymphocytic infiltrate", "Fibrosis dominates rather than infiltrate"],
      ["Infection", "Present", "Recurrent and life-threatening, from a depleted immune system"]
    ]},
    {title: "Primary immunodeficiencies of innate immunity", head: ["Disease", "Defect", "Clinical clue"], rows: [
      ["LAD 1", "Beta-2 integrin biosynthesis, losing firm adhesion", "Recurrent infection without pus; high blood neutrophil count"],
      ["LAD 2", "Sialyl-Lewis X from fucosyl transferase mutation, losing rolling", "Same failure to reach the site of inflammation"],
      ["Chediak-Higashi syndrome", "LYST mutation, defective phagolysosome fusion", "Giant leukocyte granules, albinism, nerve defects, bleeding"],
      ["Chronic granulomatous disease", "Phagocyte oxidase, losing superoxide", "X-linked membrane component; autosomal recessive cytoplasmic component"],
      ["Complement deficiencies", "C2 commonest; C3; C5 to C9; C1 INH; C1q", "Pyogenic infection, Neisseria, angioedema or an SLE-like disease"],
      ["TLR signaling defects", "TLR3 or MyD88", "Herpes simplex encephalitis, or destructive bacterial pneumonias"]
    ]},
    {title: "Primary immunodeficiencies of adaptive immunity", head: ["Disease", "Gene or molecule", "Hallmark"], rows: [
      ["X-linked SCID", "Common gamma chain, defective IL-7 signaling", "50 to 60 per cent of SCID; NK cells also low through IL-15"],
      ["Autosomal recessive SCID", "Adenosine deaminase", "Toxic deoxyadenosine metabolites; Hassall's corpuscle remnants"],
      ["X-linked agammaglobulinemia", "Bruton tyrosine kinase at Xq21.22", "No B cells or plasma cells; onset after 6 months; Giardia"],
      ["Hyper-IgM syndrome", "CD40L at Xq26 in 70 per cent; CD40 or AID", "High IgM, absent IgA and IgE, low IgG; Pneumocystis"],
      ["Common variable immunodeficiency", "Heterogeneous; BAFF receptor in some", "Normal B cells, hyperplastic germinal centres, gastric cancer risk"],
      ["Selective IgA deficiency", "Mostly unknown", "Usually asymptomatic; anaphylaxis on transfusion of IgA"],
      ["DiGeorge syndrome", "22q11 deletion in 90 per cent", "CATCH 22: cardiac, abnormal facies, thymic hypoplasia, cleft palate, hypocalcemia"],
      ["X-linked lymphoproliferative disease", "SLAM-associated protein in 80 per cent", "Fulminant EBV mononucleosis and B-cell tumours"],
      ["Wiskott-Aldrich syndrome", "WASP at Xp11.23", "Thrombocytopenia, eczema, recurrent infection; high IgA and IgE"],
      ["Ataxia telangiectasia", "ATM on chromosome 11", "Ataxia, telangiectasia, tumours, low IgA and IgG2"]
    ]},
    {title: "HIV: virus, entry and course", head: ["Point", "Detail"], rows: [
      ["Virus", "Nontransforming human retrovirus of the lentivirus family"],
      ["Core", "p24 capsid, p7/p9 nucleocapsid, two RNA copies, and protease, reverse transcriptase and integrase"],
      ["Envelope", "gp120 binds CD4 then a coreceptor; gp41 mediates fusion"],
      ["Coreceptors", "R5 strains use CCR5 and are M-tropic; X4 strains use CXCR4 and are T-tropic"],
      ["Acute phase", "Acute retroviral syndrome 3 to 6 weeks after infection; seroconversion within 3 to 7 weeks"],
      ["Latent phase", "Continuous replication in lymph nodes and spleen with falling CD4 and rising RNA"],
      ["AIDS", "Chronic phase 7 to 10 years typically; rapid progressors 2 to 3 years; 1 per cent nonprogressors"],
      ["Commonest infection", "Pneumocystis jirovecii pneumonia in 15 to 30 per cent of untreated patients"],
      ["Commonest tumour", "Kaposi sarcoma, caused by HHV8"]
    ]},
    {title: "The three common amyloids", head: ["Form", "Precursor", "Setting"], rows: [
      ["AL", "Immunoglobulin light chains from a plasma cell clone", "Most common form; myeloma in 5 to 15 per cent; heart, GI tract, nerves, skin, tongue"],
      ["ATTR", "Transthyretin, transporter of thyroxine and retinol", "Wild-type in men over 70, mainly cardiac; variant autosomal dominant, nerves or heart"],
      ["AA", "Serum amyloid A, a hepatic acute-phase protein", "Chronic inflammation, most commonly rheumatoid arthritis"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
