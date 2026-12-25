/* PATHO20 1st Sem Finals · M11.2 Blood Vessel 2 (Vascular Tumor)
   Source: our batch's trans (Dr. Ricardo Eclarin, October 7, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m11.2",
  short: "M11.2 · Blood Vessel 2",
  meta: "Module 11.2 · Dr. Ricardo Eclarin · October 7, 2026",
  look: "vivid",
  sections: [
    {
      id: "m11.2-s1",
      title: "I. Vessel Wall Inflammation",
      blocks: [
        {t:"note", label:"Source note", text:"This module follows our batch's trans for Module 11.2, Blood Vessel 2, Vascular Tumor, from the discussion by Dr. Ricardo Eclarin on October 7, 2026, with material carried over from the Batch 2028 trans. Its book reference is Kumar, Abbas and Aster, Robbins and Cotran Pathologic Basis of Disease, 10th edition, 2020, Elsevier. Note that Module 11.1 cites the 11th edition from 2025 while this module cites the 10th; both are kept as written. The trans numbers 16 figures and 3 tables, and carries one further unnumbered figure of a vascular graft, printed as Figure No. (A), which is reproduced here with its own caption. Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}."},
        {t:"prose", text:"**Vasculitis** means **inflammations of the vascular wall**. The trans's first distinction is how much of the wall is involved."},
        {t:"key", label:"Extent of wall involvement", items:[
          "**Transmural**, meaning through the **thickness of the blood vessel**",
          "**Inner portion of the mucosa**"
        ]},
        {t:"key", label:"Extent of body involvement", items:[
          "**Systemic**, that is multiple vascular beds, or **limited**, that is **a single organ**",
          "**Systemic feature: fever, myalgias, arthralgias, malaise**"
        ]},
        {t:"table", title:"Table · The two mechanisms of vasculitis", caption:"Everything that follows in this module is one or the other.", head:["Mechanism","Detail"], rows:[
          ["**Direct invasion by infectious pathogens**","Covered under **infectious vasculitis**"],
          ["**Immune-mediated, non-infectious**","**Activates the complement system**, and covered under **noninfectious vasculitis**"]
        ]},
        {t:"prose", text:"The two are not fully separate, because infections may also trigger immune vasculitis through immune complexes and cross-reactivity. The trans traces that chain: interaction between antigen and antibodies forms a complex, which is deposited in the blood vessels and can cause inflammation or destruction which leads to vasculitis."},
        {t:"key", label:"A third route", items:[
          "**Physical or chemical injury: radiation, trauma, toxins**",
          "For example a **stent** or a **coronary bypass**"
        ]},
        {t:"head", text:"Infectious vasculitis"},
        {t:"key", label:"Infectious vasculitis", items:[
          "Agents: bacteria such as Pseudomonas, and fungi such as Aspergillus and Mucor",
          "**Mechanism: direct invasion of pathogens**",
          "From local infection, septicemia, or endocarditis emboli, for example **UTI, endocarditis, myocarditis, surgical procedures**",
          "Can cause mycotic aneurysms, thrombosis, infarction, for example **meningitis leading to brain infarction**"
        ]},
        {t:"note", label:"Mycotic aneurysm", text:"Despite the name, a **mycotic aneurysm** is any aneurysm caused by infection weakening the wall, bacterial as well as fungal. The infected wall loses its medial support, so it dilates and may rupture, which is the same mechanical endpoint described for aneurysms in Module 11.1."},
        {t:"head", text:"Noninfectious vasculitis"},
        {t:"key", label:"How it is classified and caused", items:[
          "Classified by vessel size or diameter: large, medium, small",
          "Mechanism one: **immune complexes**. This form of vasculitis is seen in immunologic disorders such as SLE that are associated with autoantibody production {BK}",
          "Mechanism two: **ANCAs, anti-neutrophilic cytoplasmic antigen**, where the antibody attacks components of neutrophils seen in the blood vessels, classified based on location",
          "Mechanism three: **anti-endothelial cell antibodies**, where autoreactive T cells cause injury in some forms of vasculitis characterized by formation of granulomas, such as in Kawasaki disease {BK}",
          "Mechanism four: **autoreactive T cells**"
        ]},
        {t:"table", title:"Table · The two ANCA types", caption:"Named by their target and by where the stain sits in the neutrophil.", head:["ANCA","Target and pattern","Associated disease"], rows:[
          ["**Antiproteinase-3, PR3-ANCA**","**Cytoplasmic.** A neutrophil azurophilic granule constituent that shares homology with numerous microbial peptides","**Granulomatosis with polyangiitis**"],
          ["**Antimyeloperoxidase, MPO-ANCA**","**Perinuclear.** A lysosomal granule constituent involved in oxygen free radical generation","**Microscopic polyangiitis** and eosinophilic granulomatosis with polyangiitis, also called Churg-Strauss syndrome"]
        ]},
        {t:"prose", text:"The trans notes that there are 25 or more primary forms with overlapping features, which is why the classification tables below matter more than any single disease name."},
        {t:"figure", slot:"m11.2-t1", label:"Table No. 1", caption:"Classification and characteristic pathologic features of vasculitides.", describes:"A reference table in three blocks. The large vessel vasculitis block lists giant cell arteritis, described as predominantly affecting large arteries, and Takayasu arteritis, with granulomatous inflammation of the aorta and its major branches in patients younger than 50. The medium vessel vasculitis block lists polyarteritis nodosa with necrotizing arteritis sparing the lungs, Kawasaki disease with arteritis associated with mucocutaneous lymph node syndrome and a predilection for the coronary arteries in young children, and thromboangiitis obliterans. The small vessel vasculitis block lists the ANCA-associated vasculitides, namely microscopic polyangiitis, granulomatosis with polyangiitis and eosinophilic granulomatosis with polyangiitis, each with its antibody association, and then the immune complex vasculitides, namely anti-glomerular basement membrane disease, cryoglobulinemic vasculitis, IgA vasculitis of Henoch-Schonlein and hypocomplementemic urticarial vasculitis."},
        {t:"figure", slot:"m11.2-f1", label:"Figure No. 1", caption:"Vascular sites typically involved with more common forms of vasculitis {HL}.", describes:"A diagram of a vessel running from aorta through artery, arteriole, capillary, venule and vein, drawn red on the arterial side and blue on the venous side. Brackets beneath mark the territory of each vasculitis group. Large vessel vasculitis, giant cell arteritis and Takayasu arteritis, brackets the aorta and large arteries. Medium vessel vasculitis, immune complex vasculitis such as polyarteritis nodosa and Kawasaki disease and thromboangiitis obliterans, brackets the medium arteries. Small vessel vasculitis brackets the arterioles, capillaries and venules, and is subdivided into vasculitis with or without granulomas, paucity of immune complexes often with ANCA, and the immune complex mediated group including IgA, SLE, anti-GBM, cryoglobulinemic and Goodpasture disease."},
        {t:"figure", slot:"m11.2-f2", label:"Figure No. 2", caption:"2012 Revised Chapel Hill Consensus Conference nomenclature for vasculitis.", describes:"A second vessel diagram, red on the arterial side and purple on the venous side, with brackets naming each class. Large vessel vasculitis brackets Takayasu arteritis and giant cell arteritis. Medium vessel vasculitis brackets polyarteritis nodosa and Kawasaki disease. ANCA-associated small vessel vasculitis brackets microscopic polyangiitis, granulomatosis with polyangiitis of Wegener, and eosinophilic granulomatosis with polyangiitis of Churg-Strauss. Immune complex small vessel vasculitis brackets cryoglobulinemic vasculitis, IgA vasculitis of Henoch-Schonlein and hypocomplementemic urticarial vasculitis of anti-C1q vasculitis, with anti-GBM disease spanning the junction."}
      ]
    },
    {
      id: "m11.2-s2",
      title: "II. The 2012 Revised Chapel Hill Nomenclature",
      blocks: [
        {t:"table", title:"Table · Vessel size and the vasculitides in each class", caption:"The definition of each size class, with its named diseases.", head:["Class","Vessels included","Vasculitides"], rows:[
          ["**Large vessels**","**Aorta, its major branches, analogous veins**","**Giant cell arteritis**, **Takayasu arteritis**"],
          ["**Medium vessels**","**Main visceral arteries, veins, and initial branches**","**Polyarteritis nodosa**, **Kawasaki disease**"],
          ["**Small vessels**","**Intraparenchymal arteries, arterioles, capillaries, venules, and veins**","**ANCA-associated vasculitis**, namely microscopic polyangiitis, granulomatosis with polyangiitis of Wegener, and eosinophilic granulomatosis with polyangiitis of Churg-Strauss; and **immune-complex vasculitis**, namely anti-GBM disease, cryoglobulinemic vasculitis, IgA vasculitis of Henoch-Schonlein, and anti-C1q vasculitis"]
        ]},
        {t:"key", label:"Variable vessel vasculitis", items:[
          "It does not only involve the arterial side but also the venous side, as Doc REE puts it",
          "**Behcet's disease**",
          "**Cogan syndrome**",
          "**Includes arteries single-organ vasculitis**"
        ]},
        {t:"table", title:"Table · The remaining Chapel Hill categories", caption:"Three further classes that are defined by site, by association or by cause.", head:["Category","Members"], rows:[
          ["**Single-organ vasculitis**","Cutaneous leukocytoclastic angiitis, cutaneous arteritis, primary central nervous system vasculitis, isolated aortitis, and others"],
          ["**Vasculitis associated with systemic disease**","Lupus vasculitis, rheumatoid vasculitis, sarcoid vasculitis, and others"],
          ["**Vasculitis associated with probable etiology**","Hepatitis C virus-associated cryoglobulinemic vasculitis, hepatitis B virus-associated vasculitis, drug-associated immune complex vasculitis, drug-associated ANCA-associated vasculitis, cancer-associated vasculitis, and others"]
        ]}
      ]
    },
    {
      id: "m11.2-s3",
      title: "III. Large Vessel Vasculitis: Giant Cell (Temporal) Arteritis",
      blocks: [
        {t:"key", label:"Who and where", items:[
          "Most common in elderly, 50 years old or above",
          "Affects large and medium arteries: temporal, vertebral, ophthalmic, aorta",
          "Can also involve the aorta, giving giant cell aortitis {OT}",
          "**Ophthalmic artery involvement gives blindness risk**"
        ]},
        {t:"key", label:"Pathogenesis", items:[
          "T-cell immune response, cytokines IFN-gamma and IL-17, granulomatous inflammation",
          "**Associated with MHC class II haplotypes** {OT}"
        ]},
        {t:"key", label:"Morphology {OT}", items:[
          "Patchy lesions, intimal thickening, granulomas, giant cells, present in `75%` and a **pathognomonic sign**",
          "**Fragmentation of internal elastic laminate**"
        ]},
        {t:"key", label:"Clinical", items:[
          "Over 50 years, fever, fatigue, headache, facial pain, ocular symptoms, with **diplopia progressing to blindness**"
        ]},
        {t:"key", label:"Diagnosis and treatment", items:[
          "**Biopsy**, where the **patchy involvement makes a false negative possible**",
          "**Treatment: steroids, anti-TNF**"
        ]},
        {t:"note", label:"The lecturer on biopsy technique", text:"Doc: The problem with your biopsy is you have to take a bigger chunk of the tissue because you know it's a segmental involvement, so it's possible that you may miss it. If the biopsy is negative it does not rule out your temporal arteritis, so you get a bigger chunk of the vessel. The trans repeats the point: when you do biopsy, make sure you get a bigger chunk of tissue to not miss the pathology, and there is **thrombus formation and disruption of elastic vessel**."},
        {t:"figure", slot:"m11.2-f3", label:"Figure No. 3", caption:"Temporal giant cell arteritis.", describes:"Three panels. Panel A is a hematoxylin and eosin section of temporal artery showing giant cells and degenerated internal elastic lamina within a thickened inflamed wall. Panel B is an elastic tissue stain of the same artery, in which the black elastic lamina is focally destroyed and the lumen is narrowed by intimal fibrosis. Panel C is a clinical photograph of the side of a patient's head showing the temporal artery as a thickened, nodular, tender cord beneath the skin."},
        {t:"prose", text:"The trans gives its own reading of this figure: very prominent temporal giant cell arteritis is figure C, if you take that portion you will see granulomatous formation, which is figure A, and if you look at special staining, figure B, you can see that there is disruption of your elastic component of vessel."},
        {t:"figure", slot:"m11.2-f4", label:"Figure No. 4", caption:"Biopsy of giant cell arteritis.", describes:"Two panels. The first is a gross photograph of a biopsied segment of temporal artery laid on a blue surface beside a centimetre ruler, the vessel appearing thickened and irregular. The second is a low-power cross-section of the same artery showing a markedly thickened wall with a slit-like residual lumen."},
        {t:"figure", slot:"m11.2-f5", label:"Figure No. 5", caption:"Obliterated lumen because of granuloma formation.", describes:"A low-power cross-section of an artery whose lumen has been reduced to a narrow irregular slit by circumferential thickening of the wall, with dense inflammatory and granulomatous tissue filling the intima all the way round."},
        {t:"figure", slot:"m11.2-fq", label:"Questions panel", caption:"Image shown with the Questions box in the trans.", describes:"A high-power histology image of a vessel wall containing multinucleated giant cells among spindled and inflammatory cells, shown beside the trans's question about where giant cells are seen."},
        {t:"table", title:"Table · The Questions box", caption:"The trans poses two questions at this point and answers them.", head:["Question","Answer"], rows:[
          ["**Where do you see giant cells?**","**TB**"],
          ["**How to differentiate a giant cell of TB from a giant cell of a tumor**","**TB: horseshoe.** Giant cell tumor: doc says it is whole, that is the nuclei fill the cell"]
        ]},
        {t:"note", label:"The lecturer's rule {HL}", text:"According to doc, it is more reliable to look at the shape rather than to count the number of nuclei. A **Langhans giant cell** of tuberculosis arranges its nuclei in a horseshoe or ring at the periphery, while the giant cell of a giant cell tumor has its nuclei scattered through the whole cell body."},
        {t:"figure", slot:"m11.2-f6", label:"Figure No. 6", caption:"Normal vessel, top left; granuloma angiitis, bottom right.", describes:"Paired elastic-stained sections. The upper left panel shows a normal artery whose internal elastic lamina forms an unbroken continuous black ring around the lumen. The lower right panels show an affected artery in which that black line is interrupted and fragmented, with granulomatous inflammation occupying the gaps in the wall."},
        {t:"prose", text:"The trans reads it this way: left side shows the normal elastic layer of the vessel, and the figure below shows the destruction, so there is no continuity of the black, which is a positive reaction compounded with granuloma angiitis."}
      ]
    },
    {
      id: "m11.2-s4",
      title: "IV. Large Vessel Vasculitis: Takayasu Arteritis",
      blocks: [
        {t:"prose", text:"**Same with giant cell**, the trans begins, and then gives the one feature that separates them."},
        {t:"note", label:"The distinguishing feature {MK}", text:"The distinguishing feature is the age of the patient: over 50 years old means temporal giant cell arteritis, and under 50 years old means Takayasu arteritis."},
        {t:"key", label:"Takayasu arteritis", items:[
          "Granulomatous vasculitis of the aorta and its branches",
          "**Pulseless disease, giving weak upper extremity pulses**",
          "**Global distribution, autoimmune, T cell mediated**",
          "Morphology: aortic arch, pulmonary, coronary and renal arteries; intimal hyperplasia with narrowing, giving weak upper limb pulses",
          "Clinical: fatigue, fever, decreased pulses, ocular symptoms, neurologic deficits, claudication, myocardial infarction, hypertension",
          "**Course: variable, either progressive or quiescent**"
        ]},
        {t:"figure", slot:"m11.2-f7", label:"Figure No. 7", caption:"Narrowing vessel (A), obstruction (B), destruction of vessel and fibrosis (C).", describes:"Three stacked panels. Panel A is an angiographic image showing a long smooth narrowing of a large artery. Panel B is a gross cross-section of two vessel segments whose lumens are almost completely obstructed by concentric pale thickening. Panel C is a histology section showing destruction of the wall architecture with dense pink fibrosis replacing the normal layers."},
        {t:"prose", text:"The trans's own reading: so you can see here you have your narrowing, so no blood is coming out. And if you look at the pathology, it is already obstructed. And if you look there, there is already destruction of your vessel and your fibrosis. It adds that there is **granulomatous inflammation also**."},
        {t:"table", title:"Table · Giant cell arteritis against Takayasu arteritis", caption:"Two granulomatous large vessel vasculitides, separated mainly by age.", head:["Feature","Giant cell (temporal) arteritis","Takayasu arteritis"], rows:[
          ["Age","**50 years old or above**","**Under 50 years old**"],
          ["Vessels","**Temporal, vertebral, ophthalmic, aorta**","Aorta and its branches: aortic arch, pulmonary, coronary, renal"],
          ["Hallmark","Giant cells in 75%, a pathognomonic sign, with fragmentation of the internal elastic lamina","**Intimal hyperplasia with narrowing, giving pulseless disease**"],
          ["Classic clinical sign","**Headache, facial pain, diplopia progressing to blindness**","**Weak upper extremity pulses**"],
          ["Inflammation","**Granulomatous**","**Granulomatous**"]
        ]}
      ]
    }
    ,
    {
      id: "m11.2-s5",
      title: "V. Medium Vessel Vasculitis: Thromboangiitis Obliterans and Polyarteritis Nodosa",
      blocks: [
        {t:"head", text:"Thromboangiitis obliterans, Buerger disease"},
        {t:"key", label:"Thromboangiitis obliterans", items:[
          "**Young male smokers, under 35 years**",
          "Involves the tibial and radial nerve, causing extremity ischemia",
          "**Pathogenesis: tobacco hypersensitivity, immune response**",
          "Morphology: acute and chronic inflammation, thrombosis, microabscesses, and fibrosis of vessels, veins, and nerves",
          "Clinical: Raynaud, which is a vasoconstriction reaction of the vessel triggered by cold or hot, claudication, phlebitis, severe pain, ulcers progressing to gangrene"
        ]},
        {t:"note", label:"Why nerves are involved", text:"The trans names **vessels, veins and nerves** together in the morphology. That is characteristic of Buerger disease: the inflammation and thrombosis extend from the artery into the adjacent vein and nerve as a single neurovascular bundle, which explains the **severe pain** out of proportion to the ischemia."},
        {t:"head", text:"Polyarteritis nodosa"},
        {t:"key", label:"Polyarteritis nodosa, PAN", items:[
          "**Immune complex reaction disease**",
          "**Systemic vasculitis of small and medium arteries**",
          "Affects renal and visceral vessels except the LUNGS {MK}",
          "One third of cases are linked to chronic hepatitis B, through an **HBsAg and antibody complex**",
          "Morphology: segmental necrotizing inflammation, aneurysms, thrombosis, fibrinoid necrosis",
          "Clinical: young adults, hypertension from renal involvement, abdominal pain, bloody stools, myalgias, neuritis"
        ]},
        {t:"note", label:"The lecturer on the hepatitis B link", text:"Doc REE: The antigen in hepatitis B, surface antigen, is taken by the antibodies to attack your vessels. So you had an infection with hepatitis B and the antibodies develop against the hepatitis surface antigen. However, it does not only attack the virus but it also attacks your blood vessel. This is the immune complex mechanism from section I, with a named antigen."},
        {t:"figure", slot:"m11.2-f8", label:"Figure No. 8", caption:"Fibrinoid necrosis.", describes:"A high-power histology image of a medium-sized artery whose wall is replaced in one segment by bright eosinophilic smudgy material, the fibrinoid necrosis, with surrounding inflammatory cells and nuclear debris, while the adjacent segment of the same vessel appears preserved."},
        {t:"prose", text:"**Fibrinoid necrosis** is the deposition of plasma proteins, including fibrin, in a wall whose structure has been destroyed, so it stains deeply pink and smudgy. The trans stresses that PAN is **segmental**, which is why one part of a vessel can be necrotic while the next looks normal, and why lesions in PAN are of **different ages**, in contrast to the diseases in the next section."}
      ]
    },
    {
      id: "m11.2-s6",
      title: "VI. Medium Vessel Vasculitis: Kawasaki Disease",
      blocks: [
        {t:"key", label:"Kawasaki disease", items:[
          "**Also known as mucocutaneous lymph node syndrome**",
          "Acute febrile illness in children under 5 years",
          "Includes your mucous membrane and cutaneous skin, hence mucocutaneous disease in children",
          "**Affects medium and large arteries**, and coronary artery involvement gives aneurysm, myocardial infarction, sudden death",
          "**Trigger: infection, viral, with an immune response**",
          "Morphology: resembles PAN but with less necrosis, and possible aneurysms",
          "**Clinical: conjunctivitis, oral erythema, rash, lymphadenopathy**",
          "**Complications: 20% untreated progress to coronary disease**",
          "**Treatment: IV immunoglobulin plus aspirin**"
        ]},
        {t:"note", label:"Lesions of the same age {MK}", text:"Doc REE: So usually with Kawasaki they have the same stage of development. Development of your vasculitis usually comes into stages. So they have early and late stages of the disease, but for your Kawasaki it is always the same stage. This is the same point made for microscopic polyangiitis below, and it is the morphological way of telling a single-hit disease from one driven by repeated immune complex deposition such as PAN."},
        {t:"table", title:"Table · The three medium vessel vasculitides", caption:"Who gets each, and what it does.", head:["Disease","Patient","Key features"], rows:[
          ["**Thromboangiitis obliterans, Buerger**","**Young male smokers under 35**","**Tobacco hypersensitivity**, **thrombosis with microabscesses**, **Raynaud, claudication, ulcers and gangrene**"],
          ["**Polyarteritis nodosa**","**Young adults**","**Immune complex disease**, one third linked to hepatitis B, **spares the lungs**, segmental necrotizing inflammation with fibrinoid necrosis, lesions of different ages"],
          ["**Kawasaki disease**","**Children under 5**","Mucocutaneous lymph node syndrome, **coronary aneurysms**, lesions all of the same stage, treated with **IV immunoglobulin plus aspirin**"]
        ]}
      ]
    },
    {
      id: "m11.2-s7",
      title: "VII. Small Vessel Vasculitis: Immune Complex and ANCA Types",
      blocks: [
        {t:"key", label:"Small vessel vasculitis", items:[
          "**Involves capillaries, arterioles and venules**",
          "Two groups: **immune complex-mediated** and **ANCA-associated, which is pauci immune**",
          "The ANCA group includes **microscopic polyangiitis**"
        ]},
        {t:"head", text:"Immune complex vasculitis"},
        {t:"prose", text:"Mechanism: immune complex deposition, then complement activation, then neutrophil damage {OT}. The sequence is worth tracing: the deposited complex fixes complement, complement fragments attract neutrophils, and the neutrophils release enzymes and free radicals that damage the wall they were called to."},
        {t:"table", title:"Table · Examples of immune complex vasculitis", caption:"Each with the trigger the trans names.", head:["Group","Examples"], rows:[
          ["**Drug hypersensitivity**","**Penicillin, streptokinase**"],
          ["**Infection**","**Hepatitis B in PAN**"],
          ["**Autoimmune**","**SLE, rheumatoid arthritis, IgA vasculitis, cryoglobulinemia**"],
          ["**Anti-GBM, Goodpasture**","Attacks the basement membrane of the glomerulus and involves the lungs"],
          ["**IgA vasculitis**","**Henoch-Schonlein**"],
          ["**Cryoglobulinemic vasculitis**","Listed as its own entity"]
        ]},
        {t:"head", text:"ANCA-associated vasculitis"},
        {t:"prose", text:"Autoantibodies activate neutrophils, which then cause vessel damage. The crucial descriptive term here is **pauci-immune**."},
        {t:"note", label:"Pauci-immune {OT}", text:"Pauci-immune means the vascular lesions do not typically contain demonstrable antibody and complement, that is little or no immune deposits, with direct attack on the antigen and no immune complex formed. This is the direct opposite of the immune complex group above, where deposits are the whole mechanism, and it is why immunofluorescence is negative in these diseases. The trans adds that titers track disease activity, so they are used to monitor treatment."},
        {t:"figure", slot:"m11.2-t3", label:"Table No. 3", caption:"Classification of vascular tumors and tumor-like conditions.", describes:"A classification table in three bands. The benign neoplasms, developmental and acquired conditions band lists hemangioma with its capillary, cavernous and pyogenic granuloma forms; lymphangioma with its simple or capillary and cavernous or cystic hygroma forms; glomus tumor; vascular ectasias with nevus flammeus, spider telangiectasia or arterial spider, and hereditary hemorrhagic telangiectasia of Rendu-Osler-Weber disease; and reactive vascular proliferations with bacillary angiomatosis. The intermediate-grade neoplasms band lists Kaposi sarcoma and hemangioendothelioma. The malignant neoplasms band lists angiosarcoma."},
        {t:"table", title:"Table No. 2 · Types of ANCA-associated small vessel vasculitis", caption:"The trans's own Table No. 2, reproduced in full.", head:["Type","Main antibody","Key features"], rows:[
          ["**Granulomatosis with polyangiitis, GPA**","**PR3-ANCA, c-ANCA**","**Previously Wegener granulomatosis.** **C stands for cytoplasmic.** Necrotizing granulomas in upper and lower respiratory tract, crescentic glomerulonephritis, sinus and nasal ulcers, lung nodules, renal disease"],
          ["**Microscopic polyangiitis, MPA**","**MPO-ANCA, p-ANCA**","**P stands for perinuclear.** Necrotizing small vessel vasculitis, glomerulonephritis plus pulmonary capillaritis, no granulomas, lesions all the same age {OT}"],
          ["**Eosinophilic granulomatosis with polyangiitis, EGPA**","**MPO-ANCA, p-ANCA, in 40 to 60%**","Asthma, eosinophilia, necrotizing granulomas; heart involvement giving cardiomyopathy {OT}"]
        ]}
      ]
    },
    {
      id: "m11.2-s8",
      title: "VIII. The Three ANCA-Associated Vasculitides in Detail",
      blocks: [
        {t:"head", text:"1. Microscopic polyangiitis"},
        {t:"key", label:"Microscopic polyangiitis", items:[
          "**Necrotizing vasculitis of capillaries, arterioles and venules**",
          "**MPO-ANCA positive**",
          "**Lesions all the same age, unlike PAN** {MK}",
          "**Morphology: fibrinoid necrosis, leukocytoclastic vasculitis, no granulomas**",
          "Clinical: hemoptysis, hematuria, bowel pain, muscle weakness, purpura",
          "**Treatment: immunosuppression**"
        ]},
        {t:"prose", text:"**Leukocytoclastic** means that the infiltrating neutrophils break up, leaving nuclear dust in the vessel wall. It is the microscopic signature of small vessel vasculitis of this type."},
        {t:"head", text:"2. Granulomatosis with polyangiitis, Wegener"},
        {t:"key", label:"The triad {MK}", items:[
          "**1. Granulomas of the respiratory tract**, which are collections or aggregates of cells like macrophages, eosinophils and others",
          "2. Necrotizing vasculitis of lungs, airways and other organs, described as **leukocytoclastic with destruction of the vessels**",
          "**3. Glomerulonephritis**"
        ]},
        {t:"key", label:"The rest of GPA", items:[
          "**PR3-ANCA positive in 95%**",
          "Clinical: pneumonitis, sinusitis, ulcers, renal disease, rash, fever",
          "**Untreated: fatal in 1 year in 80%**",
          "**Treatment: steroids, cyclophosphamide, TNF, anti-B cell therapy**",
          "Fatal if untreated; leads to immunosuppression with 80% 5-year survival"
        ]},
        {t:"figure", slot:"m11.2-f9", label:"Figure No. 9", caption:"Granulomatosis with polyangiitis. (A) Vasculitis of a small artery with adjacent granulomatous inflammation including giant cells, arrows. (B) Lung from a patient with granulomatosis with polyangiitis, demonstrating large nodular cavitating lesions.", describes:"Two panels. Panel A is a histology image of a small artery surrounded by granulomatous inflammation, with arrows pointing to multinucleated giant cells beside the inflamed vessel. Panel B is a gross photograph of a cut lung containing several large pale nodules, two of which have broken down centrally to form cavities."},
        {t:"prose", text:"The trans's own reading of the figure: right picture is the lung with granuloma, the whitish part, and **left picture shows the giant cells pointed**."},
        {t:"head", text:"3. Eosinophilic granulomatosis with polyangiitis, Churg-Strauss"},
        {t:"key", label:"EGPA", items:[
          "**Asthma, allergic rhinitis, eosinophilia**, where a lot of the white blood cells are eosinophils instead of neutrophils or macrophages",
          "**Small vessel necrotizing vasculitis plus granulomas**",
          "**MPO-ANCA positive in 40 to 60%**",
          "Clinical: purpura, GI bleeding, renal disease, cardiomyopathy, which is the **major cause of death**",
          "The cardiomyopathy is because of the infiltration of eosinophils to the cardiac muscle"
        ]},
        {t:"table", title:"Table · Separating the three ANCA vasculitides", caption:"Granulomas, antibody and the organ that defines each.", head:["","Microscopic polyangiitis","Granulomatosis with polyangiitis","Eosinophilic granulomatosis with polyangiitis"], rows:[
          ["Antibody","**MPO-ANCA, perinuclear**","**PR3-ANCA, cytoplasmic, in 95%**","**MPO-ANCA, perinuclear, in 40 to 60%**"],
          ["Granulomas","**None**","Necrotizing granulomas of upper and lower respiratory tract","**Granulomas with eosinophils**"],
          ["Defining clinical picture","Hemoptysis, hematuria, purpura, with lesions all the same age","The triad of respiratory granulomas, necrotizing vasculitis and glomerulonephritis","Asthma, allergic rhinitis and eosinophilia, with cardiomyopathy as the major cause of death"],
          ["Course","**Treated with immunosuppression**","**Untreated, fatal in 1 year in 80%**","Driven by **eosinophil infiltration**"]
        ]}
      ]
    },
    {
      id: "m11.2-s9",
      title: "IX. Variable Vessel Vasculitis: Behcet Syndrome",
      blocks: [
        {t:"key", label:"Behcet syndrome", items:[
          "**Not common in the Philippines**",
          "Systemic inflammatory vasculitis involving veins and arteries, and therefore **part of your variable vessels**",
          "Oral and genital ulcers, eye inflammation, skin lesions, arthritis, CNS, GI and cardiovascular involvement",
          "**Common in European countries, in Turkish people**",
          "Can be mistaken for other sexually transmitted diseases",
          "Cause: abnormal Th17 cell response in the genetically predisposed",
          "Onset around 30 years, more severe in males",
          "Clinical: ulcers, uveitis, skin lesions, CNS damage, vascular complications such as aneurysm and thrombosis"
        ]},
        {t:"note", label:"The triad {OT}", text:"Triad: oral ulcers, genital ulcers, uveitis, and these are transient and self-healing. That last point is what makes the diagnosis difficult, since each component may have resolved by the time the next appears."}
      ]
    },
    {
      id: "m11.2-s10",
      title: "X. Disorders of Blood Vessel Hyperreactivity: Raynaud Phenomenon",
      blocks: [
        {t:"prose", text:"**Hyperreactivity** means **inappropriate constrictions of the vessel**. In Raynaud phenomenon that becomes exaggerated vasoconstriction of arteries and arterioles in response to **cold or emotion**."},
        {t:"key", label:"Sites and signs", items:[
          "Common in fingers and toes; also nose, earlobes, lips",
          "**Color changes red to white to blue**"
        ]},
        {t:"table", title:"Table · Primary against secondary Raynaud phenomenon", caption:"The same colour change, two very different meanings.", head:["","Primary","Secondary"], rows:[
          ["Frequency and patient","3 to 5% of the population, young females","Follows an underlying disease"],
          ["Pattern","**Symmetric, benign, non-progressive**","**Asymmetric, progressive**"],
          ["Cause","**Idiopathic, due to smooth muscle cell hyperreactivity** {OT}","Due to underlying arterial disease like SLE, scleroderma, Buerger, atherosclerosis"],
          ["Consequences","May cause skin or muscle atrophy, rarely ulcers or gangrene","**May precede immune-mediated vasculitis**, with **10% having an underlying disease**"]
        ]},
        {t:"prose", text:"**Treatment: refrain from smoking.**"},
        {t:"figure", slot:"m11.2-f10", label:"Figure No. 10", caption:"Raynaud's phenomenon.", describes:"Two clinical photographs of a hand. Panel A shows the fingers during an attack, the distal portions sharply blanched white against the normally coloured proximal fingers, with a clear demarcation line. Panel B shows the same hand after the attack, with the fingertips flushed red during the reperfusion phase."},
        {t:"head", text:"Myocardial vessel vasospasm"},
        {t:"key", label:"Myocardial vessel vasospasm", items:[
          "**Can be mistaken as myocardial infarction**",
          "**Excessive constriction gives ischemia, infarction, sudden death**",
          "Causes: intrinsic smooth muscle cell hyperreactivity; vasoactive mediators such as epinephrine, cocaine and phenylephrine; thyroid hormone; autoimmune disease such as scleroderma; and stress through catecholamines",
          "**Usually only temporary**",
          "Cardiac Raynaud: prolonged, 20 to 30 minutes, giving myocardial infarction or sudden death"
        ]},
        {t:"key", label:"Triggers {OT}", items:[
          "**Endogenous: catecholamines, as in pheochromocytoma**",
          "**Exogenous: cocaine, phenylephrine**",
          "**Thyrotoxicosis, through increased catecholamine sensitivity**",
          "**Autoantibodies in scleroderma**",
          "**Emotional stress**"
        ]}
      ]
    },
    {
      id: "m11.2-s11",
      title: "XI. Venous Disorders",
      blocks: [
        {t:"head", text:"Varicose veins"},
        {t:"key", label:"Varicose veins", items:[
          "Dilated, tortuous veins from increased intraluminal pressure and valve incompetence",
          "**Sites: superficial leg veins**, with risk increased by obesity, pregnancy and family history",
          "Clinical features: stasis, congestion, edema, pain, thrombosis, leading to dermatitis, ulceration, poor healing, infection"
        ]},
        {t:"table", title:"Table · Complications of varicosity by site", caption:"The same mechanism in two different venous beds.", head:["Site","Complication"], rows:[
          ["**Esophageal varices**","**Rupture with fatal hemorrhage.** Usually secondary to portal hypertension due to an increase in pressure inside the hepatic vessel because of cirrhosis, caused by alcoholism or hepatitis, leading to scarring and eventually a disturbance in blood flow"],
          ["**Hemorrhoids**","**Bleeding, thrombosis, ulceration**"]
        ]},
        {t:"head", text:"Thrombophlebitis and phlebothrombosis"},
        {t:"key", label:"Deep vein thrombosis, DVT", items:[
          "**Venous thrombosis with concomitant secondary inflammation** {OT}",
          "Thrombophlebitis and phlebothrombosis are **interchangeable terms**, and the entity is abbreviated **DVT**",
          "Over 90% in deep leg veins; also pelvic, prostatic, dural, portal",
          "Causes: immobilization, treated with leg exercises; surgery; congestive heart failure; pregnancy; oral contraceptive pills; obesity; cancer, as Trousseau syndrome; and hypercoagulability",
          "Symptoms often absent; may show pain, swelling, and a positive Homan sign",
          "Complication: pulmonary embolism, giving sudden death or pulmonary hypertension"
        ]},
        {t:"head", text:"Vena caval syndromes"},
        {t:"table", title:"Table · Superior against inferior vena caval syndrome", caption:"Cause and consequence for each.", head:["Syndrome","Cause","Features"], rows:[
          ["**SVC syndrome**","**Compression by lung cancer or lymphoma**","Venous dilation of head, neck and arms; cyanosis; respiratory distress"],
          ["**IVC syndrome**","Tumors such as renal cell or hepatocellular carcinoma, or thrombosis","**Leg edema, collateral vein dilation, proteinuria**"]
        ]}
      ]
    },
    {
      id: "m11.2-s12",
      title: "XII. Lymphatic Disorders",
      blocks: [
        {t:"head", text:"Lymphangitis"},
        {t:"key", label:"Lymphangitis", items:[
          "**Acute inflammation, usually Group A strep**",
          "Affected lymphatics are dilated and filled with an exudate of neutrophils and monocytes {OT}",
          "Red, painful streaks, tender lymph nodes; can progress to bacteremia and sepsis",
          "Due to decreased circulation in areas affected, it may progress to cellulitis, abscess or sepsis {OT}"
        ]},
        {t:"head", text:"Lymphedema"},
        {t:"key", label:"Lymphedema", items:[
          "Interstitial fluid accumulation due to impaired lymphatic drainage, giving chronic swelling and fibrosis {OT}",
          "Increases the hydrostatic pressure in the lymphatics distal to the obstruction and causes edema {OT}",
          "**Primary: congenital, as Milroy disease**, from lymphatic hypoplasia or agenesis of the lymphatic channels",
          "Secondary: tumors, surgery such as mastectomy, radiation, filariasis, scarring {OT}",
          "Chronic edema leads to fibrosis, then peau d'orange skin, ulceration, and chylous effusions in ascites, thorax and pericardium",
          "Effects: increased hydrostatic pressure giving edema, fibrosis, peau d'orange, ulcers",
          "Chylous effusions in ascites, thorax and pericardium if rupture occurs"
        ]},
        {t:"note", label:"Peau d'orange", text:"**Peau d'orange** is French for orange peel. Chronic lymphedema fixes the skin at the points where hair follicles tether it, while the tissue between those points swells, so the surface becomes dimpled like the skin of an orange."}
      ]
    }
    ,
    {
      id: "m11.2-s13",
      title: "XIII. Vascular Tumors: Benign Tumors and Vascular Ectasias",
      blocks: [
        {t:"prose", text:"Table No. 3, shown in section VII, is the classification the rest of the module follows: **benign neoplasms and developmental or acquired conditions**, then **intermediate-grade neoplasms**, then **malignant neoplasms**."},
        {t:"head", text:"Vascular ectasias"},
        {t:"table", title:"Table · The vascular ectasias", caption:"Each lesion with its defining feature.", head:["Lesion","Features"], rows:[
          ["**Nevus flammeus**, the birthmark","**Most common vascular ectasia.** Light pink to deep purple flat lesion on the head or neck"],
          ["**Port wine stain**","**Persists over time**, with **possible Sturge-Weber syndrome**, from a mutation in GNAQ that is gain-of-function {OT}"],
          ["**Spider telangiectasias**","**Hyperestrogenism.** Central arteriole with radiating small vessels, often pulsatile, seen commonly on face, neck, and chest. **Blanches with pressure**"],
          ["**Hereditary hemorrhagic telangiectasia**, Osler-Weber-Rendu","**Autosomal dominant, causes bleeding.** **Mutations in TGF-beta pathway genes** {OT}"]
        ]},
        {t:"note", label:"Why spider telangiectasia blanches", text:"The lesion is fed by a **central arteriole**, so pressure empties it from the centre outward and it refills from the centre when released. That is the bedside test that separates it from an extravasation of blood such as a petechia, which does not blanch. The association with **hyperestrogenism** is why it appears in pregnancy and in cirrhosis."},
        {t:"head", text:"Hemangiomas"},
        {t:"table", title:"Table · The hemangiomas", caption:"Four types with their sites and behaviour.", head:["Type","Features"], rows:[
          ["**Capillary**","**Skin, mucosa, liver.** **Most common type**"],
          ["**Juvenile**, strawberry","**Common, regresses by age 7**"],
          ["**Cavernous**","**Deeper, non-regressing, associated with von Hippel-Lindau**"],
          ["**Pyogenic granuloma**","Rapid-growing, bleeds, may occur in pregnancy. It is a **tumor** and presents with **bloody gums**"]
        ]},
        {t:"figure", slot:"m11.2-f11", label:"Figure No. 11", caption:"Hemangioma.", describes:"Two panels. The left panel is a clinical photograph of a raised red vascular lesion on mucosa being held with an instrument. The right panel is a histology image showing a dense mass of small thin-walled capillary channels packed together and filled with red blood cells, separated by scant connective tissue."},
        {t:"figure", slot:"m11.2-f12", label:"Figure No. 12", caption:"Cavernous hemangioma.", describes:"Two panels. The left panel is a histology image showing large dilated thin-walled vascular spaces filled with blood and separated by thin fibrous septa, the cavernous pattern. The right panel is a clinical photograph of a deep red-purple vascular lesion on mucosal surface."},
        {t:"head", text:"Lymphangiomas"},
        {t:"key", label:"Simple, capillary lymphangioma", items:[
          "Slightly elevated, sometimes pedunculated and commonly seen on the head and neck",
          "Networks of endothelial-lined spaces that are VEGFR-3 positive and LYVE-1 positive, while RBCs are absent {OT}"
        ]},
        {t:"key", label:"Cavernous lymphangioma, cystic hygroma", items:[
          "**Large, in the neck or axilla**",
          "Associated with Turner syndrome, which forms these lesions called cystic hygromas, usually found in the neck or axilla of children {OT}"
        ]},
        {t:"note", label:"Why the markers matter", text:"**VEGFR-3** and **LYVE-1** are lymphatic endothelial markers, so staining positive for them proves the spaces are lymphatic rather than vascular. The **absence of red blood cells** is the same point made with the naked eye on the slide: a lymphatic space is empty because lymph does not stain."},
        {t:"head", text:"Glomus tumor and bacillary angiomatosis"},
        {t:"key", label:"Glomus tumor, glomangioma", items:[
          "Painful tumors under fingernails, benign, from smooth muscle cells",
          "Resembles hemangioma in histology but arises from smooth muscle cells of glomus bodies, which are supporting structures {OT}"
        ]},
        {t:"key", label:"Bacillary angiomatosis", items:[
          "**In AIDS and the immunocompromised**",
          "**Caused by Bartonella henselae or quintana**",
          "Red papules or nodules with vascular proliferation, cleared by antibiotics"
        ]},
        {t:"note", label:"Why bacillary angiomatosis matters clinically", text:"It is a **bacterial infection that mimics a vascular tumor**, and the trans's last phrase is the reason to know it: it is **cleared by antibiotics**. Mistaking it for Kaposi sarcoma, which it resembles clinically in the same patient group, means missing a curable disease."},
        {t:"figure", slot:"m11.2-f13", label:"Figure No. 13", caption:"Bacillary angiomatosis.", describes:"Three panels. Panel A is a clinical photograph of a protuberant dark red nodular skin lesion. Panel B is a silver-stained section in which clusters of small dark bacilli are visible against a pale background. Panel C is a histology image showing a proliferation of small capillary-sized vessels lined by plump endothelial cells within an inflamed stroma."}
      ]
    },
    {
      id: "m11.2-s14",
      title: "XIV. Intermediate-Grade Tumors: Kaposi Sarcoma and Hemangioendothelioma",
      blocks: [
        {t:"prose", text:"**Kaposi sarcoma** is caused by **HHV-8**, human herpesvirus 8, and the trans divides it into four clinical forms."},
        {t:"table", title:"Table · The four forms of Kaposi sarcoma", caption:"Same virus, four very different patient groups.", head:["Form","Patients","Behaviour"], rows:[
          ["**Classic**","Elderly men of Mediterranean or Eastern European origin","**Localized lesion**"],
          ["**Endemic African**","**Young children**","**Aggressive**, and **commonly seen in the lymph nodes**"],
          ["**Transplant associated**","Patients under **immunosuppression**","**Aggressive, visceral**"],
          ["**AIDS-associated**","HIV patients","**Common HIV malignancy, widespread**"]
        ]},
        {t:"key", label:"Pathogenesis and progression", items:[
          "Pathogenesis: HHV-8 plus altered immunity, giving increased VEGF and endothelial cell proliferation",
          "Lesions: patch, then plaque, then nodular, which is progressive"
        ]},
        {t:"figure", slot:"m11.2-f14", label:"Figure No. 14", caption:"Kaposi sarcoma.", describes:"Four panels. The upper left panel is a clinical photograph of skin carrying coalescent dark violaceous patches and raised plaques. The upper right panel is a histology image showing a proliferation of spindle cells with slit-like vascular spaces containing red blood cells. The two lower panels are higher-power views of the same spindle cell proliferation, with cells arranged in intersecting fascicles and extravasated red cells between them."},
        {t:"prose", text:"The trans's reading of the histology: you see macules and plaque, and you only see fibrosis of vessels in the gross, and if you are not aware of the diagnosis you would not properly identify this."},
        {t:"key", label:"Hemangioendothelioma", items:[
          "**Borderline, intermediate malignancy**",
          "**Epithelioid variant has 25% mortality**"
        ]}
      ]
    },
    {
      id: "m11.2-s15",
      title: "XV. Malignant Tumors: Angiosarcoma",
      blocks: [
        {t:"key", label:"Angiosarcoma", items:[
          "**Malignant endothelial neoplasms**",
          "Ranges from highly differentiated tumors, resembling hemangiomas, to profoundly anaplastic lesions",
          "**Affects older adults**",
          "Can arise after lymphedema, for instance post-mastectomy or after radiation, and is then called lymphangiosarcoma",
          "Induced by radiation, rarely with foreign materials such as prosthetic devices"
        ]},
        {t:"key", label:"Sites, risks and outcome", items:[
          "**Skin, soft tissue, breast, liver**",
          "Risk: lymphedema, post-mastectomy; radiation; toxins such as arsenic and PVC",
          "Aggressive, poor prognosis, with 5-year survival of 10 to 30%, meaning 10 to 30 patients out of 100 survive or live after 5 years"
        ]},
        {t:"key", label:"Hepatic angiosarcomas", items:[
          "Linked to carcinogens like arsenic, a pesticide; thorotrast, a contrast medium in X-ray; and polyvinyl chloride",
          "**Long latency between exposure and tumor development**",
          "Locally invasive, metastasize easily, approximately 30% 5-year survival"
        ]},
        {t:"key", label:"Cutaneous angiosarcomas", items:[
          "**Small, red papules or nodules**",
          "**Advanced: large, fleshy masses with blurred margins**",
          "**Common: necrosis and hemorrhage**",
          "Microscopically: from plump, atypical endothelial cells to undifferentiated tumors",
          "**Identified by immunohistochemistry: CD31, von Willebrand factor**"
        ]},
        {t:"figure", slot:"m11.2-f15", label:"Figure No. 15", caption:"Angiosarcoma of the ventricular wall.", describes:"Three panels. Panel A is a gross photograph of an opened heart whose ventricular wall is infiltrated by a hemorrhagic fleshy tumor mass. The middle panel is a histology image showing a proliferation of spindle-like cells forming irregular vascular channels filled with red blood cells. The right panel is an immunohistochemical stain in which the tumor cells are coloured brown for the endothelial marker CD31."},
        {t:"prose", text:"The trans's own caption notes for this figure are **proliferation of spindle-like cells with vascular channels** {OT} and immunohistochemical staining for the endothelial cell marker CD31 demonstrating the endothelial nature of the tumor cells {OT}."},
        {t:"table", title:"Table · Function of von Willebrand factor", caption:"Why vWF is both a clotting protein and an endothelial marker.", head:["Function","Mechanism"], rows:[
          ["**Platelet adhesion**","vWF binds exposed subendothelial collagen to platelet GPIb receptors, helping platelets adhere to damaged blood vessels"],
          ["**Factor VIII stabilization**","vWF binds and stabilizes coagulation factor VIII in circulation, protecting it from degradation"]
        ]},
        {t:"note", label:"Why these two markers identify an angiosarcoma", text:"Both **CD31** and **von Willebrand factor** are made by endothelial cells and by almost nothing else. When a tumor is so anaplastic that no vascular channels can be seen, staining positive for them proves the cells are endothelial in origin, which is what makes the diagnosis."},
        {t:"figure", slot:"m11.2-f16", label:"Figure No. 16", caption:"Angiosarcoma of the skin.", describes:"Two panels. The left panel is a clinical photograph of a red nodular lesion on the skin surface. The right panel is a histology image showing irregular anastomosing vascular channels lined by plump atypical endothelial cells, dissecting between collagen bundles and containing red blood cells."}
      ]
    },
    {
      id: "m11.2-s16",
      title: "XVI. Pathology of Vascular Intervention",
      blocks: [
        {t:"prose", text:"**Key mechanism: endothelial injury** {OT}. The trans points out that the mechanism is similar to atherosclerosis and chronic vascular insults, since **atherosclerosis is itself endothelial injury**, which is the response-to-injury model from Module 11.1 applied to a procedure instead of a risk factor."},
        {t:"flow", title:"What a stent does to the wall", nodes:[
          {t:"Stent inserted", sub:"Inserting a stent can result in endothelial injury in the vessel"},
          {t:"Smooth muscle recruited", sub:"Leads to recruitment of smooth muscle cells from the media to the intima"},
          {t:"Matrix laid down", sub:"**Extracellular matrix deposition**"},
          {t:"Intimal thickening", sub:"**Intimal thickening or vessel narrowing**"}
        ]},
        {t:"key", label:"Stenting", items:[
          "**Angioplasty plus stent prevents dissection and spasm**",
          "Complications: thrombosis, which is immediate, and restenosis at 6 to 12 months",
          "Drug-eluting stents decrease restenosis, but give delayed healing, so prolonged anticoagulation is needed"
        ]},
        {t:"figure", slot:"m11.2-f17", label:"Figure No. (A) and (B)", caption:"(A) Gross specimen: narrowing at the graft-vessel junction due to abnormal intimal tissue growth. (B) Histology: the arrow in the photograph appears to indicate the graft material or graft-associated region, rather than definitively identifying a thrombus.", describes:"Three panels. The top left is a gross photograph of a vascular graft opened at its junction with the native vessel, where pale firm tissue narrows the lumen. The top right is a histology image in which an arrow points to a dark band of graft material embedded within the wall. The lower panels show an angiographic image of a long narrowed grafted segment and a low-power histology section of the graft-vessel junction with a pale nodule of intimal tissue."},
        {t:"note", label:"Source note on the figure numbering", text:"This figure is printed in the trans without a figure number, captioned only as **Figure No. (A)** and **(B)**, and it falls between Figure No. 16 and the Vascular Replacement section. Its caption is reproduced exactly as written, including the hedged wording of panel B. The trans's other figures run from Figure No. 1 to Figure No. 16."},
        {t:"head", text:"Vascular replacement"},
        {t:"table", title:"Table · Grafts and their patency", caption:"Which conduit works, and for how long.", head:["Graft","Performance"], rows:[
          ["**Synthetic grafts**","Work for large arteries, fail in small vessels under 8 mm"],
          ["**Autologous saphenous vein**","50% patent at 10 years; prone to thrombosis and atherosclerosis"],
          ["**Internal mammary artery**","Over 90% patent at 10 years, and preferred"]
        ]},
        {t:"note", label:"Why the mammary artery wins", text:"The internal mammary artery is an **artery**, built to take arterial pressure, while the saphenous vein is a thin-walled capacitance vessel. Put into the arterial circulation, the vein undergoes exactly the injury-and-repair cycle described above, which is why it is **prone to thrombosis and atherosclerosis** and why its patency is half that of the artery."}
      ]
    },
    {
      id: "m11.2-s17",
      title: "XVII. Final Review",
      blocks: [
        {t:"head", text:"Vasculitis in general"},
        {t:"key", label:"Framework", items:[
          "Vasculitis is inflammation of the vascular wall, either **transmural** or of the inner portion of the mucosa, and either **systemic** or **limited to a single organ**",
          "Systemic features are fever, myalgias, arthralgias and malaise",
          "Two mechanisms: direct invasion by infectious pathogens, and immune-mediated injury that activates complement",
          "**Infectious vasculitis** comes from Pseudomonas, Aspergillus and Mucor and causes mycotic aneurysms, thrombosis and infarction",
          "Noninfectious vasculitis is classified by vessel size, and its mechanisms are immune complexes, ANCAs, anti-endothelial cell antibodies and autoreactive T cells",
          "PR3-ANCA is cytoplasmic and goes with granulomatosis with polyangiitis; MPO-ANCA is perinuclear and goes with microscopic polyangiitis and Churg-Strauss"
        ]},
        {t:"head", text:"The named vasculitides"},
        {t:"key", label:"Large and medium vessel", items:[
          "Giant cell arteritis: 50 or over, temporal and ophthalmic arteries, giant cells in 75% as a pathognomonic sign, biopsy may be falsely negative because lesions are patchy, treated with steroids and anti-TNF",
          "Takayasu arteritis: under 50, aorta and branches, pulseless disease with weak upper extremity pulses",
          "Thromboangiitis obliterans: young male smokers under 35, tobacco hypersensitivity, vessels veins and nerves, ulcers and gangrene",
          "Polyarteritis nodosa: immune complex disease, one third linked to hepatitis B, spares the lungs, fibrinoid necrosis, lesions of different ages",
          "Kawasaki disease: children under 5, mucocutaneous lymph node syndrome, coronary aneurysms, lesions all the same stage, IV immunoglobulin plus aspirin"
        ]},
        {t:"key", label:"Small and variable vessel", items:[
          "Immune complex vasculitis: deposition, then complement activation, then neutrophil damage",
          "**ANCA-associated vasculitis is pauci-immune**, meaning the lesions do not contain demonstrable antibody and complement, and **titers track disease activity**",
          "Microscopic polyangiitis: MPO-ANCA, no granulomas, lesions all the same age",
          "Granulomatosis with polyangiitis: PR3-ANCA in 95%, the triad of respiratory granulomas, necrotizing vasculitis and glomerulonephritis, fatal in 1 year in 80% untreated",
          "Eosinophilic granulomatosis with polyangiitis: asthma, eosinophilia, granulomas, with cardiomyopathy the major cause of death",
          "Behcet syndrome: veins and arteries, Th17 driven, with the triad of oral ulcers, genital ulcers and uveitis, transient and self-healing"
        ]},
        {t:"head", text:"Hyperreactivity, veins and lymphatics"},
        {t:"key", label:"Three groups", items:[
          "Raynaud phenomenon: red to white to blue. Primary is symmetric, benign and idiopathic in 3 to 5% of the population; secondary is asymmetric, progressive and due to underlying arterial disease",
          "Myocardial vessel vasospasm can be mistaken for myocardial infarction, and cardiac Raynaud lasting 20 to 30 minutes gives infarction or sudden death",
          "Varicose veins come from raised intraluminal pressure and valve incompetence, and give esophageal varices and hemorrhoids",
          "Deep vein thrombosis is over 90% in deep leg veins, often silent, and its complication is pulmonary embolism",
          "Lymphangitis is usually Group A strep with red painful streaks; lymphedema gives peau d'orange, ulceration and chylous effusions"
        ]},
        {t:"head", text:"Vascular tumors"},
        {t:"key", label:"Benign to malignant", items:[
          "Nevus flammeus is the most common vascular ectasia; port wine stain persists and may mean Sturge-Weber from a GNAQ gain-of-function mutation",
          "Spider telangiectasia follows hyperestrogenism and blanches with pressure; hereditary hemorrhagic telangiectasia is autosomal dominant with TGF-beta pathway mutations",
          "Capillary hemangioma is the most common; juvenile strawberry hemangioma regresses by age 7; cavernous hemangioma does not regress and goes with von Hippel-Lindau",
          "Lymphangioma spaces are VEGFR-3 and LYVE-1 positive with no red cells; cystic hygroma goes with Turner syndrome",
          "Glomus tumor is a painful subungual benign tumor of glomus body smooth muscle",
          "Bacillary angiomatosis is caused by Bartonella in AIDS and is cleared by antibiotics",
          "Kaposi sarcoma is HHV-8 driven in four forms, progressing patch to plaque to nodule",
          "Angiosarcoma is a malignant endothelial neoplasm identified by CD31 and von Willebrand factor, with 5-year survival of 10 to 30%, and hepatic forms linked to arsenic, thorotrast and polyvinyl chloride"
        ]},
        {t:"head", text:"Vascular intervention"},
        {t:"key", label:"Stents and grafts", items:[
          "Endothelial injury is the key mechanism, giving smooth muscle recruitment, matrix deposition and intimal thickening",
          "Stent complications are immediate thrombosis and restenosis at 6 to 12 months",
          "Drug-eluting stents reduce restenosis but delay healing, so anticoagulation must be prolonged",
          "Synthetic grafts fail under 8 mm; saphenous vein is 50% patent at 10 years; internal mammary artery is over 90% patent and preferred"
        ]},
        {t:"note", label:"Source notes", text:"Two points about this source. First, the references are the notes from Dr. Ricardo Eclarin's discussion together with the Batch 2028 trans, and the book is Robbins and Cotran, 10th edition, 2020, while Module 11.1 of the same block cites the 11th edition, 2025; both are kept as written. Second, the trans carries one unnumbered figure of a vascular graft, captioned only as Figure No. (A) and (B), which is reproduced in section XVI with its caption as written. Its numbered figures run from 1 to 16, and it has three numbered tables."}
      ]
    }
  ],
  summary: [
    "Vasculitis is inflammation of the vascular wall, either transmural through the thickness of the vessel or confined to the inner portion of the mucosa.",
    "Vasculitis is either systemic or limited to a single organ, and its systemic features are fever, myalgias, arthralgias and malaise.",
    "The two mechanisms of vasculitis are direct invasion by infectious pathogens and immune-mediated inflammatory injury that activates complement.",
    "Infectious vasculitis comes from Pseudomonas, Aspergillus and Mucor, and gives mycotic aneurysms, thrombosis and infarction.",
    "Noninfectious vasculitis is classified by the size of the vessel involved.",
    "The immune mechanisms of noninfectious vasculitis are immune complex deposition, antineutrophil cytoplasmic antibodies, anti-endothelial cell antibodies and autoreactive T cells.",
    "PR3-ANCA is cytoplasmic, called c-ANCA, and is associated with granulomatosis with polyangiitis.",
    "MPO-ANCA is perinuclear, called p-ANCA, and is associated with microscopic polyangiitis and with Churg-Strauss.",
    "The 2012 Revised Chapel Hill Consensus Conference nomenclature groups vasculitides by vessel size into large, medium, small and variable vessel disease.",
    "Large vessel vasculitis covers Takayasu arteritis and giant cell or temporal arteritis.",
    "Medium vessel vasculitis covers polyarteritis nodosa and Kawasaki disease.",
    "Small vessel vasculitis is split into ANCA-associated and immune complex types.",
    "Variable vessel vasculitis covers Behcet syndrome and Cogan syndrome.",
    "Single-organ vasculitis includes cutaneous leukocytoclastic angiitis, cutaneous arteritis, primary CNS vasculitis and isolated aortitis.",
    "Vasculitis associated with systemic disease includes lupus, rheumatoid and sarcoid vasculitis.",
    "Vasculitis of probable etiology includes hepatitis C associated cryoglobulinemic vasculitis, hepatitis B associated vasculitis, syphilis associated aortitis and drug associated vasculitis.",
    "Giant cell temporal arteritis is the most common vasculitis in older adults.",
    "Giant cell arteritis affects patients 50 years and older and involves the temporal and ophthalmic arteries.",
    "The pathogenesis of giant cell arteritis is a T cell mediated immune response to a vessel wall antigen.",
    "Giant cell arteritis shows granulomatous inflammation with multinucleated giant cells in about 75 percent of cases, and this is the pathognomonic sign.",
    "Giant cell arteritis also shows intimal thickening and fragmentation of the internal elastic lamina.",
    "Giant cell arteritis presents with headache, facial pain, jaw claudication and diplopia, and may progress to blindness.",
    "Diagnosis of giant cell arteritis needs a biopsy of 2 to 3 centimeters, and a negative biopsy does not exclude the disease because the lesions are patchy.",
    "Treatment of giant cell arteritis is corticosteroids and anti-TNF therapy.",
    "Takayasu arteritis is granulomatous vasculitis of the aorta and its major branches.",
    "The feature that distinguishes Takayasu arteritis from giant cell arteritis is age under 50 years.",
    "Takayasu arteritis is called pulseless disease because of weakening of the pulses in the upper extremities.",
    "Takayasu arteritis causes ocular disturbances and neurologic deficits.",
    "Thromboangiitis obliterans, also called Buerger disease, occurs in young male smokers under 35 years.",
    "Buerger disease involves the tibial and radial nerve and causes extremity ischemia.",
    "The pathogenesis of Buerger disease is tobacco hypersensitivity with an immune response.",
    "Buerger disease shows acute and chronic inflammation, thrombosis, microabscesses and fibrosis of vessels, veins and nerves.",
    "Buerger disease presents with Raynaud, claudication, phlebitis, severe pain and ulcers that progress to gangrene.",
    "Polyarteritis nodosa is an immune complex reaction disease affecting small and medium arteries.",
    "Polyarteritis nodosa affects renal and visceral vessels but spares the lungs.",
    "One third of polyarteritis nodosa cases are linked to chronic hepatitis B through a complex of hepatitis B surface antigen and antibody.",
    "Polyarteritis nodosa shows segmental necrotizing inflammation, aneurysms, thrombosis and fibrinoid necrosis.",
    "Polyarteritis nodosa presents in young adults with hypertension from renal involvement, abdominal pain, bloody stools, myalgias and neuritis.",
    "Fibrinoid necrosis is the deposition of plasma proteins including fibrin in a destroyed vessel wall, which stains deeply pink and smudgy.",
    "Kawasaki disease is also called mucocutaneous lymph node syndrome and is an acute febrile illness of children under 5 years.",
    "Kawasaki disease affects medium and large arteries, and coronary involvement gives aneurysm, myocardial infarction and sudden death.",
    "The trigger of Kawasaki disease is thought to be a viral infection with an immune response.",
    "Kawasaki disease resembles polyarteritis nodosa morphologically but with less necrosis.",
    "Kawasaki disease presents with conjunctivitis, oral erythema, rash and lymphadenopathy.",
    "Twenty percent of untreated Kawasaki disease progresses to coronary disease.",
    "Kawasaki disease is treated with intravenous immunoglobulin plus aspirin.",
    "In Kawasaki disease the lesions are all at the same stage of development, unlike polyarteritis nodosa where lesions are of different ages.",
    "Small vessel vasculitis involves capillaries, arterioles and venules.",
    "Immune complex vasculitis works by immune complex deposition, then complement activation, then neutrophil damage.",
    "Causes of immune complex vasculitis include drug hypersensitivity to penicillin or streptokinase, hepatitis B in polyarteritis nodosa, and autoimmune disease such as lupus and rheumatoid arthritis.",
    "Anti-GBM disease, also called Goodpasture, attacks the basement membrane of the glomerulus and involves the lungs.",
    "IgA vasculitis is also called Henoch-Schonlein purpura.",
    "In ANCA-associated vasculitis autoantibodies activate neutrophils, which then damage the vessel.",
    "Pauci-immune means the vascular lesions do not typically contain demonstrable antibody and complement, so there is direct attack on the antigen with no immune complex formed.",
    "ANCA titers track disease activity and are used to monitor treatment.",
    "Granulomatosis with polyangiitis was previously called Wegener granulomatosis and is PR3-ANCA or c-ANCA positive.",
    "Granulomatosis with polyangiitis shows necrotizing granulomas of the upper and lower respiratory tract, crescentic glomerulonephritis, sinus and nasal ulcers, lung nodules and renal disease.",
    "Microscopic polyangiitis is MPO-ANCA or p-ANCA positive and shows necrotizing small vessel vasculitis with glomerulonephritis and pulmonary capillaritis but no granulomas.",
    "Eosinophilic granulomatosis with polyangiitis is MPO-ANCA positive in 40 to 60 percent and shows asthma, eosinophilia and necrotizing granulomas.",
    "Heart involvement in eosinophilic granulomatosis with polyangiitis gives cardiomyopathy and is the major cause of death.",
    "Microscopic polyangiitis shows fibrinoid necrosis and leukocytoclastic vasculitis, and leukocytoclastic means the infiltrating neutrophils break up and leave nuclear dust.",
    "Microscopic polyangiitis presents with hemoptysis, hematuria, bowel pain, muscle weakness and purpura, and is treated with immunosuppression.",
    "The triad of granulomatosis with polyangiitis is granulomas of the respiratory tract, necrotizing vasculitis of lungs and airways and other organs, and glomerulonephritis.",
    "Granulomatosis with polyangiitis is PR3-ANCA positive in 95 percent of cases.",
    "Untreated granulomatosis with polyangiitis is fatal within 1 year in 80 percent of patients.",
    "Granulomatosis with polyangiitis is treated with steroids, cyclophosphamide, anti-TNF and anti-B cell therapy, giving an 80 percent five year survival.",
    "Eosinophilic granulomatosis with polyangiitis is also called Churg-Strauss and presents with asthma, allergic rhinitis and eosinophilia.",
    "The cardiomyopathy of Churg-Strauss is caused by infiltration of eosinophils into the cardiac muscle.",
    "Behcet syndrome is a systemic inflammatory vasculitis involving both veins and arteries, so it belongs to the variable vessel group.",
    "The triad of Behcet syndrome is oral ulcers, genital ulcers and uveitis, and these are transient and self-healing.",
    "Behcet syndrome is common in European countries and in Turkish people and can be mistaken for a sexually transmitted disease.",
    "Behcet syndrome is caused by an abnormal Th17 cell response in genetically predisposed patients, begins around 30 years of age and is more severe in males.",
    "Hyperreactivity of a blood vessel means inappropriate constriction of that vessel.",
    "Raynaud phenomenon is exaggerated vasoconstriction of arteries and arterioles in response to cold or emotion.",
    "Raynaud phenomenon is most common in the fingers and toes and also affects the nose, earlobes and lips, with colour changes from red to white to blue.",
    "Primary Raynaud phenomenon affects 3 to 5 percent of the population, mostly young females, and is symmetric, benign and non-progressive.",
    "Primary Raynaud phenomenon is idiopathic and due to smooth muscle cell hyperreactivity, and may cause skin or muscle atrophy with rare ulcers or gangrene.",
    "Secondary Raynaud phenomenon is asymmetric and progressive and follows underlying arterial disease such as lupus, scleroderma, Buerger disease or atherosclerosis.",
    "Ten percent of patients with secondary Raynaud phenomenon have an underlying disease, and it may precede immune-mediated vasculitis.",
    "Treatment of Raynaud phenomenon starts with refraining from smoking.",
    "Myocardial vessel vasospasm can be mistaken for myocardial infarction, and excessive constriction gives ischemia, infarction and sudden death.",
    "Causes of myocardial vasospasm include intrinsic smooth muscle hyperreactivity, vasoactive mediators such as epinephrine, cocaine and phenylephrine, thyroid hormone, autoimmune disease such as scleroderma, and stress acting through catecholamines.",
    "Cardiac Raynaud is a prolonged vasospasm of 20 to 30 minutes that gives myocardial infarction or sudden death.",
    "Varicose veins are dilated tortuous veins caused by increased intraluminal pressure and valve incompetence, most often in the superficial leg veins.",
    "Risk factors for varicose veins are obesity, pregnancy and family history.",
    "Varicose veins cause stasis, congestion, edema, pain and thrombosis, leading to dermatitis, ulceration, poor healing and infection.",
    "Esophageal varices may rupture with fatal hemorrhage and are usually secondary to portal hypertension.",
    "Portal hypertension follows cirrhosis from alcoholism or hepatitis, where scarring disturbs blood flow and raises pressure in the hepatic vessels.",
    "Hemorrhoids are varicosities that bleed, thrombose and ulcerate.",
    "Thrombophlebitis and phlebothrombosis are interchangeable terms for venous thrombosis with secondary inflammation.",
    "Over 90 percent of deep vein thrombosis occurs in the deep leg veins, and it also affects pelvic, prostatic, dural and portal veins.",
    "Causes of deep vein thrombosis include immobilization, surgery, congestive heart failure, pregnancy, oral contraceptives, obesity, cancer as Trousseau syndrome, and hypercoagulability.",
    "Immobilization as a cause of deep vein thrombosis is treated with leg exercises.",
    "Deep vein thrombosis is often silent but may give pain, swelling and a positive Homan sign, and its complication is pulmonary embolism with sudden death or pulmonary hypertension.",
    "Superior vena cava syndrome comes from compression by lung cancer or lymphoma and gives venous dilation of the head, neck and arms with cyanosis and respiratory distress.",
    "Inferior vena cava syndrome comes from tumors such as renal cell or hepatocellular carcinoma, or from thrombosis, and gives leg edema, collateral vein dilation and proteinuria.",
    "Lymphangitis is acute inflammation of lymphatics, usually by Group A streptococcus, with dilated lymphatics filled with an exudate of neutrophils and monocytes.",
    "Lymphangitis gives red painful streaks and tender lymph nodes and can progress to cellulitis, abscess, bacteremia and sepsis.",
    "Lymphedema is interstitial fluid accumulation from impaired lymphatic drainage, giving chronic swelling and fibrosis.",
    "Lymphedema raises the hydrostatic pressure in the lymphatics distal to the obstruction and so causes edema.",
    "Primary lymphedema is congenital, as in Milroy disease, from lymphatic hypoplasia or agenesis of the lymphatic channels.",
    "Secondary lymphedema follows tumors, surgery such as mastectomy, radiation, filariasis or scarring.",
    "Chronic lymphedema leads to fibrosis, peau d orange skin and ulceration, and to chylous effusions in the abdomen, thorax and pericardium if rupture occurs.",
    "Peau d orange is dimpled skin that looks like orange peel, because the skin stays tethered at hair follicles while the tissue between them swells.",
    "Nevus flammeus, the birthmark, is the most common vascular ectasia and appears as a light pink to deep purple flat lesion on the head or neck.",
    "A port wine stain persists over time and may indicate Sturge-Weber syndrome, which follows a gain-of-function mutation in GNAQ.",
    "Spider telangiectasia follows hyperestrogenism and shows a central arteriole with radiating small vessels, often pulsatile, on the face, neck and chest, and it blanches with pressure.",
    "Hereditary hemorrhagic telangiectasia, also called Osler-Weber-Rendu, is autosomal dominant, causes bleeding and follows mutations in TGF-beta pathway genes.",
    "Capillary hemangioma is the most common type of hemangioma and appears in skin, mucosa and liver.",
    "Juvenile or strawberry hemangioma is common and regresses by age 7.",
    "Cavernous hemangioma is deeper, does not regress and is associated with von Hippel-Lindau disease.",
    "Pyogenic granuloma is a rapid-growing tumor that bleeds, may occur in pregnancy and presents with bloody gums.",
    "Simple or capillary lymphangioma is slightly elevated, sometimes pedunculated, and is commonly seen on the head and neck.",
    "Lymphangioma spaces are lined by endothelium positive for VEGFR-3 and LYVE-1, and red blood cells are absent.",
    "Cavernous lymphangioma, also called cystic hygroma, is large, sits in the neck or axilla and is associated with Turner syndrome.",
    "Glomus tumor, also called glomangioma, is a painful benign tumor under the fingernails arising from the smooth muscle cells of glomus bodies.",
    "Bacillary angiomatosis occurs in AIDS and other immunocompromised patients, is caused by Bartonella henselae or Bartonella quintana, and gives red papules or nodules with vascular proliferation that clear with antibiotics.",
    "Kaposi sarcoma is caused by human herpesvirus 8 and has four clinical forms.",
    "Classic Kaposi sarcoma is a localized lesion in elderly men of Mediterranean or Eastern European origin.",
    "Endemic African Kaposi sarcoma is aggressive, affects young children and is commonly seen in the lymph nodes.",
    "Transplant associated Kaposi sarcoma occurs under immunosuppression and is aggressive and visceral.",
    "AIDS-associated Kaposi sarcoma is a common HIV malignancy and is widespread.",
    "The pathogenesis of Kaposi sarcoma is HHV-8 infection plus altered immunity, giving increased VEGF and endothelial cell proliferation.",
    "Kaposi sarcoma lesions progress from patch to plaque to nodule.",
    "Hemangioendothelioma is a borderline tumor of intermediate malignancy, and its epithelioid variant carries 25 percent mortality.",
    "Angiosarcoma is a malignant endothelial neoplasm ranging from highly differentiated tumors that resemble hemangiomas to profoundly anaplastic lesions.",
    "Angiosarcoma affects older adults and arises in skin, soft tissue, breast and liver.",
    "Angiosarcoma can arise after lymphedema, for instance post-mastectomy or after radiation, and is then called lymphangiosarcoma.",
    "Angiosarcoma can be induced by radiation and rarely by foreign materials such as prosthetic devices, and by toxins such as arsenic and polyvinyl chloride.",
    "Angiosarcoma is aggressive with a poor prognosis and a five year survival of 10 to 30 percent.",
    "Hepatic angiosarcoma is linked to arsenic as a pesticide, thorotrast as an X-ray contrast medium, and polyvinyl chloride.",
    "Hepatic angiosarcoma has a long latency between exposure and tumor development, is locally invasive, metastasizes easily and has about 30 percent five year survival.",
    "Cutaneous angiosarcoma begins as small red papules or nodules and advances to large fleshy masses with blurred margins, commonly with necrosis and hemorrhage.",
    "Microscopically angiosarcoma ranges from plump atypical endothelial cells to undifferentiated tumors, and is identified by immunohistochemistry for CD31 and von Willebrand factor.",
    "Von Willebrand factor binds exposed subendothelial collagen to platelet GPIb receptors, helping platelets adhere to damaged blood vessels.",
    "Von Willebrand factor also binds and stabilizes coagulation factor VIII in the circulation, protecting it from degradation.",
    "The key mechanism in the pathology of vascular intervention is endothelial injury, the same mechanism as in atherosclerosis.",
    "Inserting a stent injures the endothelium, which recruits smooth muscle cells from the media into the intima, leads to extracellular matrix deposition and then intimal thickening with narrowing.",
    "Angioplasty with a stent prevents dissection and spasm, and its complications are immediate thrombosis and restenosis at 6 to 12 months.",
    "Drug-eluting stents decrease restenosis but delay healing, so prolonged anticoagulation is needed.",
    "Synthetic vascular grafts work for large arteries but fail in small vessels under 8 millimetres.",
    "An autologous saphenous vein graft is 50 percent patent at 10 years and is prone to thrombosis and atherosclerosis.",
    "An internal mammary artery graft is over 90 percent patent at 10 years and is the preferred conduit."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Vasculitis is defined in this module as inflammation of which structure?", lvl:1, opts:["The perivascular soft tissue surrounding the neurovascular bundle", "The endothelial basement membrane of the glomerulus only", "The vascular wall", "The lymphatic channels draining the affected limb"], a:2, r:"**Vasculitis** means **inflammations of the vascular wall** (Sec. I)."},
      {q:"Inflammation that runs through the entire thickness of the blood vessel is described as what?", lvl:1, opts:["Confined to the inner portion of the mucosa alone", "Transmural", "Limited strictly to the adventitial layer of the vessel", "Restricted to the perivascular lymphatic plexus"], a:1, r:"**Transmural**, meaning through the **thickness of the blood vessel** (Sec. I)."},
      {q:"Which set of findings represents the systemic features of vasculitis?", lvl:1, opts:["Fever, myalgias, arthralgias and malaise", "Hypotension, bradycardia, jaundice and hepatomegaly", "Polyuria, polydipsia, weight loss and blurred vision", "Chest pain radiating to the jaw with diaphoresis and nausea"], a:0, r:"Systemic features are fever, myalgias, arthralgias and malaise (Sec. I)."},
      {q:"Which pair are the two mechanisms of vasculitis given in the trans?", lvl:1, opts:["Hydrostatic overload and oncotic pressure failure of the capillary bed", "Direct pathogen invasion and immune-mediated injury", "Atheromatous plaque rupture and distal cholesterol embolization", "Congenital elastic lamina deficiency and acquired medial degeneration"], a:1, r:"Two mechanisms: direct invasion by infectious pathogens, and immune-mediated injury that activates complement (Sec. I)."},
      {q:"Which organisms are named as causes of infectious vasculitis?", lvl:1, opts:["Streptococcus pneumoniae, Haemophilus influenzae and Moraxella catarrhalis", "Mycobacterium leprae, Treponema pallidum and Borrelia burgdorferi", "Plasmodium falciparum, Toxoplasma gondii and Entamoeba histolytica", "Pseudomonas, Aspergillus and Mucor"], a:3, r:"**Infectious vasculitis** comes from Pseudomonas, Aspergillus and Mucor (Sec. I, XVII)."},
      {q:"Infectious vasculitis is said to give which group of complications?", lvl:1, opts:["Progressive valvular stenosis with chordal rupture and regurgitation", "Mycotic aneurysms, thrombosis and infarction", "Diffuse interstitial fibrosis with honeycombing of both lung bases", "Membranous nephropathy with heavy proteinuria and hypoalbuminemia"], a:1, r:"Mycotic aneurysms, thrombosis and infarction (Sec. I)."},
      {q:"Noninfectious vasculitis is classified primarily on what basis?", lvl:1, opts:["Vessel size", "The serum titer of circulating complement components C3 and C4", "Whether the patient has received corticosteroid therapy previously", "The presence or absence of palpable purpura on the lower extremities"], a:0, r:"Noninfectious vasculitis is classified by vessel size (Sec. I, XVII)."},
      {q:"Which of the following is NOT one of the immune mechanisms of noninfectious vasculitis listed in the trans?", lvl:3, opts:["Immune complex deposition within the vessel wall", "Antineutrophil cytoplasmic antibodies activating neutrophils", "Autoreactive T cells directed at a vessel wall antigen", "Hydrostatic pressure overload of the venule"], a:3, r:"The mechanisms are immune complexes, ANCAs, anti-endothelial cell antibodies and autoreactive T cells (Sec. I)."},
      {q:"PR3-ANCA is associated with which staining pattern and disease?", lvl:1, opts:["Perinuclear, with microscopic polyangiitis and with Churg-Strauss syndrome", "Cytoplasmic, with granulomatosis with polyangiitis", "Nucleolar, with limited cutaneous systemic sclerosis and CREST syndrome", "Homogeneous nuclear, with drug-induced lupus and procainamide exposure"], a:1, r:"PR3-ANCA is cytoplasmic and goes with granulomatosis with polyangiitis (Sec. I, VII)."},
      {q:"MPO-ANCA is associated with which staining pattern?", lvl:1, opts:["Perinuclear", "Cytoplasmic, the same pattern that is seen with proteinase 3 antibodies", "Speckled nuclear, as in mixed connective tissue disease with anti-RNP", "Membranous, as in anti-glomerular basement membrane disease"], a:0, r:"MPO-ANCA is perinuclear and goes with microscopic polyangiitis and Churg-Strauss (Sec. I)."},
      {q:"Which nomenclature system does this module use to classify the vasculitides?", lvl:1, opts:["The American College of Rheumatology 1990 classification criteria set", "The 2012 Revised Chapel Hill Consensus Conference nomenclature", "The Birmingham Vasculitis Activity Score version 3 scoring system", "The Five Factor Score prognostic classification for necrotizing vasculitis"], a:1, r:"The module follows the 2012 Revised Chapel Hill Consensus Conference nomenclature (Sec. II)."},
      {q:"Which two diseases make up the large vessel vasculitis group?", lvl:1, opts:["Polyarteritis nodosa and Kawasaki disease of the medium vessel group", "Microscopic polyangiitis and granulomatosis with polyangiitis", "Takayasu arteritis and giant cell arteritis", "Behcet syndrome and Cogan syndrome of the variable vessel group"], a:2, r:"Large vessel vasculitis covers Takayasu arteritis and giant cell or temporal arteritis (Sec. II)."},
      {q:"Which two diseases make up the medium vessel vasculitis group in the Chapel Hill scheme?", lvl:1, opts:["Takayasu arteritis and giant cell or temporal arteritis of the large vessels", "Polyarteritis nodosa and Kawasaki disease", "Immune complex vasculitis and ANCA-associated vasculitis of small vessels", "Behcet syndrome and Cogan syndrome, which affect vessels of any size"], a:1, r:"Medium vessel vasculitis covers polyarteritis nodosa and Kawasaki disease (Sec. II)."},
      {q:"Small vessel vasculitis is divided into which two subgroups?", lvl:1, opts:["Granulomatous and non-granulomatous types based on giant cell content", "Infectious and noninfectious types based on the responsible pathogen", "Primary idiopathic and secondary drug-associated types", "ANCA-associated and immune complex types"], a:3, r:"Small vessel vasculitis is split into ANCA-associated and immune complex types (Sec. II)."},
      {q:"Which two syndromes are listed under variable vessel vasculitis?", lvl:1, opts:["Goodpasture and Henoch-Schonlein syndromes of the immune complex group", "Behcet and Cogan syndromes", "Churg-Strauss and Wegener syndromes of the ANCA-associated group", "Trousseau and Milroy syndromes of the venous and lymphatic groups"], a:1, r:"Variable vessel vasculitis covers Behcet syndrome and Cogan syndrome (Sec. II)."},
      {q:"Which of these is given as an example of single-organ vasculitis?", lvl:1, opts:["Rheumatoid vasculitis arising in long-standing seropositive arthritis", "Hepatitis C associated cryoglobulinemic vasculitis of probable etiology", "Drug associated immune complex vasculitis following penicillin exposure", "Primary CNS vasculitis"], a:3, r:"Single-organ vasculitis includes cutaneous leukocytoclastic angiitis, cutaneous arteritis, primary CNS vasculitis and isolated aortitis (Sec. II)."},
      {q:"Syphilis associated aortitis falls into which Chapel Hill category?", lvl:3, opts:["Single-organ vasculitis confined to the thoracic aorta alone", "Vasculitis associated with a defined systemic autoimmune disease", "Large vessel vasculitis alongside Takayasu and giant cell arteritis", "Vasculitis of probable etiology"], a:3, r:"Vasculitis of probable etiology includes hepatitis C associated cryoglobulinemic vasculitis, hepatitis B associated vasculitis, syphilis associated aortitis and drug associated vasculitis (Sec. II)."},
      {q:"Which is the most common vasculitis in older adults?", lvl:1, opts:["Takayasu arteritis, which involves the aorta and its major branches", "Giant cell temporal arteritis", "Thromboangiitis obliterans, seen in heavy smokers of either sex", "Kawasaki disease, the mucocutaneous lymph node syndrome"], a:1, r:"Giant cell temporal arteritis is the most common vasculitis in older adults (Sec. III)."},
      {q:"Giant cell arteritis affects patients of what age?", lvl:1, opts:["Under 50 years, which is the age that defines Takayasu arteritis instead", "50 years and older", "Under 35 years, as in young male smokers with Buerger disease", "Under 5 years, the age group affected by Kawasaki disease"], a:1, r:"Giant cell arteritis affects patients 50 years and older (Sec. III)."},
      {q:"Which arteries are characteristically involved in giant cell arteritis?", lvl:1, opts:["The aorta and its major branches, giving upper extremity pulse loss", "The temporal and ophthalmic arteries", "The tibial and radial vessels together with the adjacent nerves", "The coronary arteries, with aneurysm formation and sudden death"], a:1, r:"Giant cell arteritis involves the temporal and ophthalmic arteries (Sec. III)."},
      {q:"What is the pathogenesis of giant cell arteritis?", lvl:1, opts:["Deposition of circulating hepatitis B surface antigen and antibody complexes", "Direct bacterial invasion of the adventitia with microabscess formation", "Hypersensitivity to tobacco constituents in a genetically susceptible host", "A T cell mediated immune response to a vessel wall antigen"], a:3, r:"The pathogenesis is a T cell mediated immune response to a vessel wall antigen (Sec. III)."},
      {q:"In giant cell arteritis, multinucleated giant cells are found in approximately what proportion of cases, and what is their significance?", lvl:3, opts:["About 20 percent, and they indicate progression to coronary involvement", "About 95 percent, and they confirm an underlying hepatitis B infection", "About 40 to 60 percent, and they predict a positive MPO-ANCA titer", "About 75 percent, and they are the pathognomonic sign"], a:3, r:"Granulomatous inflammation with giant cells in `75%` of cases is the **pathognomonic sign** (Sec. III)."},
      {q:"Besides granulomatous inflammation, which two morphologic changes are named in giant cell arteritis?", lvl:1, opts:["Fibrinoid necrosis of segments with aneurysm formation and thrombosis", "Microabscess formation with fibrosis of vessels, veins and adjacent nerves", "Leukocytoclastic debris within capillaries, arterioles and small venules", "Intimal thickening and fragmentation of the internal elastic lamina"], a:3, r:"Giant cell arteritis shows intimal thickening and fragmentation of the internal elastic lamina (Sec. III, XVII)."},
      {q:"Which clinical picture fits giant cell arteritis?", lvl:1, opts:["Weak upper extremity pulses with ocular disturbance and neurologic deficits", "Headache, facial pain, jaw claudication and diplopia", "Conjunctivitis, oral erythema, rash and cervical lymphadenopathy", "Asthma with allergic rhinitis and a striking peripheral eosinophilia"], a:1, r:"Giant cell arteritis presents with headache, facial pain, jaw claudication and diplopia, progressing to blindness (Sec. III)."},
      {q:"Why does a negative temporal artery biopsy fail to exclude giant cell arteritis?", lvl:3, opts:["The lesions are patchy", "Because the inflammation is confined to the adventitia, which is not sampled", "Because corticosteroids given before biopsy always abolish the granulomas", "Because the disease affects only the ophthalmic branch and not the temporal"], a:0, r:"Diagnosis needs a biopsy of 2 to 3 cm, and a negative biopsy does not exclude the disease because the lesions are patchy (Sec. III)."},
      {q:"What length of temporal artery segment does the trans say the biopsy should take?", lvl:1, opts:["Half a centimeter, taken as a punch from the most tender point", "At least 10 centimeters, to be certain of sampling the involved segment", "2 to 3 centimeters", "A full circumferential ring of the vessel at the level of the zygoma"], a:2, r:"Diagnosis of giant cell arteritis needs a biopsy of 2 to 3 centimeters (Sec. III)."},
      {q:"Giant cell arteritis is treated with which therapy?", lvl:1, opts:["Intravenous immunoglobulin combined with high dose aspirin therapy", "Cyclophosphamide with anti-B cell therapy and prolonged anticoagulation", "Corticosteroids and anti-TNF therapy", "Smoking cessation alone, with no pharmacologic treatment required"], a:2, r:"Treatment of giant cell arteritis is corticosteroids and anti-TNF therapy (Sec. III)."},
      {q:"Takayasu arteritis is granulomatous vasculitis of which vessels?", lvl:1, opts:["The aorta and its major branches", "The temporal and ophthalmic arteries of patients over 50 years of age", "The capillaries, arterioles and venules of the kidney and the lung", "The coronary arteries of children with mucocutaneous lymph node syndrome"], a:0, r:"Takayasu arteritis is granulomatous vasculitis of the aorta and its major branches (Sec. IV)."},
      {q:"Which single feature best distinguishes Takayasu arteritis from giant cell arteritis?", lvl:3, opts:["The presence of granulomatous inflammation within the arterial wall", "Age under 50 years", "A positive proteinase 3 antineutrophil cytoplasmic antibody titer", "Response of the symptoms to corticosteroid therapy within several days"], a:1, r:"The feature that distinguishes Takayasu arteritis from giant cell arteritis is age under 50 years (Sec. IV)."},
      {q:"Why is Takayasu arteritis called pulseless disease?", lvl:1, opts:["Because the upper extremity pulses weaken", "Because cardiac output falls so far that no peripheral pulse is palpable", "Because the radial and tibial vessels thrombose along with their nerves", "Because coronary aneurysms cause sudden death before pulses are felt"], a:0, r:"Takayasu arteritis is called pulseless disease because of weakening of the pulses in the upper extremities (Sec. IV)."},
      {q:"Which two additional clinical problems are named in Takayasu arteritis?", lvl:1, opts:["Ocular disturbances and neurologic deficits", "Bloody stools with abdominal pain and a peripheral sensory neuritis", "Hemoptysis with hematuria and a palpable purpuric rash on the legs", "Oral and genital ulceration with recurrent anterior uveitis"], a:0, r:"Takayasu arteritis causes ocular disturbances and neurologic deficits (Sec. IV)."},
      {q:"Thromboangiitis obliterans occurs in which patient group?", lvl:1, opts:["Elderly men of Mediterranean or Eastern European descent with skin lesions", "Young male smokers under 35 years", "Children under 5 years presenting with fever and cervical adenopathy", "Young women with symmetric colour change of the fingers in cold weather"], a:1, r:"Thromboangiitis obliterans, also called Buerger disease, occurs in young male smokers under 35 years (Sec. V)."},
      {q:"Which structures does Buerger disease involve, giving extremity ischemia?", lvl:1, opts:["The aortic arch together with the subclavian and carotid arterial branches", "The temporal artery and the posterior ciliary branch of the ophthalmic", "The tibial and radial nerve", "The capillary bed of the glomerulus and of the pulmonary alveolar septum"], a:2, r:"Buerger disease involves the tibial and radial nerve, causing extremity ischemia (Sec. V)."},
      {q:"What is the pathogenesis of thromboangiitis obliterans?", lvl:1, opts:["Immune complex deposition of hepatitis B surface antigen and antibody", "A T cell mediated reaction against an antigen in the elastic lamina", "Tobacco hypersensitivity with an immune response", "An abnormal Th17 cell response in a genetically predisposed patient"], a:2, r:"**Pathogenesis: tobacco hypersensitivity, immune response** (Sec. V)."},
      {q:"Which morphologic description fits Buerger disease?", lvl:3, opts:["Segmental necrotizing inflammation with aneurysms and fibrinoid necrosis", "Inflammation with thrombosis, microabscesses and fibrosis of vessels, veins and nerves", "Granulomatous inflammation with giant cells and elastic lamina fragmentation", "Necrotizing granulomas of the respiratory tract with crescentic glomerulonephritis"], a:1, r:"Morphology: acute and chronic inflammation, thrombosis, microabscesses, and fibrosis of vessels, veins, and nerves (Sec. V)."},
      {q:"Which clinical features belong to Buerger disease?", lvl:1, opts:["Headache with jaw claudication and diplopia progressing on to blindness", "Fever with conjunctivitis, oral erythema, rash and lymph node enlargement", "Asthma with allergic rhinitis, eosinophilia and a resulting cardiomyopathy", "Raynaud, claudication, phlebitis, severe pain, ulcers and gangrene"], a:3, r:"Clinical: Raynaud, claudication, phlebitis, severe pain, ulcers progressing to gangrene (Sec. V)."},
      {q:"Polyarteritis nodosa is fundamentally which kind of disease?", lvl:1, opts:["A pauci-immune disease in which no immune deposits can be demonstrated", "An immune complex reaction disease", "A granulomatous T cell mediated reaction to a vessel wall antigen", "A direct infectious invasion of the vessel wall by an opportunistic fungus"], a:1, r:"Polyarteritis nodosa is an immune complex reaction disease affecting small and medium arteries (Sec. V)."},
      {q:"Which organ is characteristically SPARED in polyarteritis nodosa?", lvl:3, opts:["The kidneys, despite the hypertension that the disease produces", "The gastrointestinal tract, despite the abdominal pain and bloody stools", "The lungs", "The peripheral nerves, despite the neuritis described in the clinical picture"], a:2, r:"PAN affects renal and visceral vessels except the LUNGS {MK} (Sec. V)."},
      {q:"What proportion of polyarteritis nodosa cases is linked to chronic hepatitis B?", lvl:1, opts:["Ninety five percent, the same figure quoted for PR3-ANCA positivity in GPA", "Forty to sixty percent, the figure quoted for MPO-ANCA in Churg-Strauss", "One third", "Twenty percent, the figure quoted for untreated Kawasaki coronary disease"], a:2, r:"One third of cases are linked to chronic hepatitis B, through an **HBsAg and antibody complex** (Sec. V)."},
      {q:"According to Dr. Eclarin, why does hepatitis B infection lead to vasculitis in polyarteritis nodosa?", lvl:4, opts:["The virus replicates directly within endothelial cells and lyses them", "Chronic hepatitis causes portal hypertension that ruptures the vasa vasorum", "Antibodies against the surface antigen also attack the blood vessel", "Hepatic failure removes the complement inhibitors that protect the vessel wall"], a:2, r:"The antigen in hepatitis B, surface antigen, is taken by the antibodies to attack your vessels… it does not only attack the virus but it also attacks your blood vessel (Sec. V)."},
      {q:"Which morphologic features define polyarteritis nodosa?", lvl:1, opts:["Granulomatous inflammation with multinucleated giant cells in three quarters of cases", "Microabscess formation with thrombosis extending into adjacent veins and nerves", "Dilated lymphatic channels filled with an exudate of neutrophils and monocytes", "Segmental necrotizing inflammation, aneurysms, thrombosis and fibrinoid necrosis"], a:3, r:"Morphology: segmental necrotizing inflammation, aneurysms, thrombosis, fibrinoid necrosis (Sec. V)."},
      {q:"Which clinical picture fits polyarteritis nodosa?", lvl:1, opts:["Hypertension, abdominal pain, bloody stools, myalgias and neuritis", "Weak upper extremity pulses with ocular disturbance in a woman under fifty", "Recurrent oral and genital ulceration with uveitis that heals spontaneously", "Red painful streaks up the limb with tender regional lymph node enlargement"], a:0, r:"Clinical: young adults, hypertension from renal involvement, abdominal pain, bloody stools, myalgias, neuritis (Sec. V)."},
      {q:"What is fibrinoid necrosis?", lvl:3, opts:["Breakdown of infiltrating neutrophils leaving nuclear dust within the wall", "Replacement of the media by granulomatous tissue containing giant cells", "Laying down of extracellular matrix by smooth muscle cells in the intima", "Deposition of plasma proteins including fibrin in a destroyed vessel wall"], a:3, r:"**Fibrinoid necrosis** is the deposition of plasma proteins, including fibrin, in a wall whose structure has been destroyed (Sec. V)."},
      {q:"Kawasaki disease is also known by which name?", lvl:1, opts:["Pulseless disease, from the weak pulses felt in the upper extremities", "Osler-Weber-Rendu disease, an autosomal dominant bleeding disorder", "Trousseau syndrome, the migratory thrombophlebitis of occult malignancy", "Mucocutaneous lymph node syndrome"], a:3, r:"Kawasaki disease is also known as mucocutaneous lymph node syndrome (Sec. VI)."},
      {q:"Kawasaki disease is an acute febrile illness of which age group?", lvl:1, opts:["Children under 5 years", "Young adult males under 35 years who smoke heavily", "Adults aged 50 years and above with temporal headache", "Women under 50 years with absent upper limb pulses"], a:0, r:"Acute febrile illness in children under 5 years (Sec. VI)."},
      {q:"Which vessels does Kawasaki disease affect, and what is the feared consequence?", lvl:1, opts:["Capillaries and venules, with pulmonary capillaritis and hemoptysis", "Medium and large arteries, with coronary aneurysm and sudden death", "The aorta alone, with progressive loss of the upper extremity pulses", "The superficial leg veins, with stasis dermatitis and chronic ulceration"], a:1, r:"**Affects medium and large arteries**, and coronary artery involvement gives aneurysm, myocardial infarction, sudden death (Sec. VI)."},
      {q:"What is thought to trigger Kawasaki disease?", lvl:1, opts:["A viral infection with an immune response", "Hypersensitivity to the constituents of tobacco smoke", "Circulating hepatitis B surface antigen and antibody complexes", "An autoreactive Th17 response in a genetically predisposed child"], a:0, r:"**Trigger: infection, viral, with an immune response** (Sec. VI)."},
      {q:"How does the morphology of Kawasaki disease compare with that of polyarteritis nodosa?", lvl:3, opts:["It resembles PAN but with less necrosis", "It resembles PAN but with abundant granulomas containing giant cells", "It differs completely, showing only lymphatic dilation with exudate", "It resembles PAN but with lesions of widely differing ages side by side"], a:0, r:"Morphology: resembles PAN but with less necrosis, and possible aneurysms (Sec. VI)."},
      {q:"Which clinical signs belong to Kawasaki disease?", lvl:1, opts:["Jaw claudication with diplopia and progression toward permanent blindness", "Asthma with allergic rhinitis and marked peripheral blood eosinophilia", "A central arteriole with radiating vessels that blanches under pressure", "Conjunctivitis, oral erythema, rash and lymphadenopathy"], a:3, r:"**Clinical: conjunctivitis, oral erythema, rash, lymphadenopathy** (Sec. VI)."},
      {q:"What proportion of untreated Kawasaki disease progresses to coronary disease?", lvl:1, opts:["80 percent, the figure quoted for one year mortality in untreated GPA", "20 percent", "95 percent, the figure quoted for PR3-ANCA positivity in Wegener disease", "50 percent, the figure quoted for saphenous vein graft patency at ten years"], a:1, r:"**Complications: 20% untreated progress to coronary disease** (Sec. VI)."},
      {q:"Kawasaki disease is treated with which regimen?", lvl:1, opts:["Corticosteroids combined with anti-tumor necrosis factor therapy", "Intravenous immunoglobulin plus aspirin", "Cyclophosphamide with steroids and prolonged anti-B cell treatment", "Immediate and permanent cessation of all tobacco product exposure"], a:1, r:"**Treatment: IV immunoglobulin plus aspirin** (Sec. VI)."},
      {q:"What is distinctive about the age of the lesions in Kawasaki disease?", lvl:3, opts:["They are of widely differing ages, early lesions beside healed scars", "They never progress beyond the earliest acute inflammatory stage", "They are all at the same stage of development", "They begin as granulomas and only later become necrotizing lesions"], a:2, r:"With Kawasaki they have the same stage of development… but for your Kawasaki it is always the same stage {MK} (Sec. VI)."},
      {q:"Small vessel vasculitis involves which vessels?", lvl:1, opts:["The aorta together with the innominate, carotid and subclavian branches", "Capillaries, arterioles and venules", "Medium muscular arteries of the kidney, gut and peripheral nerve only", "The superficial and deep veins of the lower extremity and the pelvis"], a:1, r:"**Involves capillaries, arterioles and venules** (Sec. VII)."},
      {q:"What is the correct sequence of events in immune complex vasculitis?", lvl:3, opts:["Neutrophil activation by autoantibody, then direct attack on the antigen", "Complex deposition, complement activation, then neutrophil damage", "T cell recognition of a wall antigen, then granuloma formation", "Endothelial injury, smooth muscle recruitment, then intimal thickening"], a:1, r:"Mechanism: immune complex deposition, then complement activation, then neutrophil damage {OT} (Sec. VII)."},
      {q:"Which two drugs are named as causes of immune complex vasculitis by hypersensitivity?", lvl:1, opts:["Cyclophosphamide and the anti-B cell monoclonal antibody therapies", "Epinephrine and phenylephrine, which act as vasoactive mediators", "Penicillin and streptokinase", "Thorotrast and polyvinyl chloride, which are hepatic carcinogens"], a:2, r:"**Drug hypersensitivity: Penicillin, streptokinase** (Sec. VII)."},
      {q:"Anti-GBM disease, also called Goodpasture, attacks which structure?", lvl:1, opts:["The internal elastic lamina of the temporal and ophthalmic arteries", "The basement membrane of the glomerulus, with lung involvement", "The endothelium of medium muscular arteries, sparing the lungs", "The lymphatic endothelium, which is VEGFR-3 and LYVE-1 positive"], a:1, r:"Anti-GBM, Goodpasture: attacks the basement membrane of the glomerulus and involves the lungs (Sec. VII)."},
      {q:"IgA vasculitis is also known as which eponymous disease?", lvl:1, opts:["Churg-Strauss syndrome, now called eosinophilic granulomatosis with polyangiitis", "Henoch-Schonlein purpura", "Osler-Weber-Rendu disease, also called hereditary hemorrhagic telangiectasia", "Milroy disease, the congenital form of primary lymphedema"], a:1, r:"**IgA vasculitis: Henoch-Schonlein** (Sec. VII)."},
      {q:"In ANCA-associated vasculitis, how do the autoantibodies cause damage?", lvl:3, opts:["They form complexes that deposit in the wall and fix complement", "They bind the vessel wall antigen and recruit autoreactive T cells", "They opsonize endothelial cells for phagocytosis by tissue macrophages", "They activate neutrophils, which then damage the vessel"], a:3, r:"Autoantibodies activate neutrophils, which then cause vessel damage (Sec. VII)."},
      {q:"What does pauci-immune mean?", lvl:3, opts:["The lesions contain abundant immune complexes but very few neutrophils", "The patient has few circulating immunoglobulins because of immunosuppression", "The disease responds poorly to immunosuppressive drug therapy", "The lesions do not typically contain demonstrable antibody and complement"], a:3, r:"Pauci-immune means the vascular lesions do not typically contain demonstrable antibody and complement {OT} (Sec. VII)."},
      {q:"What is the clinical use of serial ANCA titers?", lvl:1, opts:["They establish the vessel size involved and so the Chapel Hill category", "They track disease activity and monitor treatment", "They predict whether granulomas will be found on the diagnostic biopsy", "They distinguish an infectious vasculitis from a noninfectious one"], a:1, r:"Titers track disease activity, so they are used to monitor treatment (Sec. VII)."},
      {q:"Granulomatosis with polyangiitis was previously known by which name?", lvl:1, opts:["Churg-Strauss syndrome, the asthma and eosinophilia vasculitis", "Buerger disease, the thromboangiitis obliterans of young smokers", "Wegener granulomatosis", "Cogan syndrome, one of the variable vessel vasculitides"], a:2, r:"**Previously Wegener granulomatosis** (Sec. VII)."},
      {q:"In the ANCA nomenclature, what does the c in c-ANCA stand for?", lvl:1, opts:["Complement, reflecting the complement fixation that follows binding", "Crescentic, reflecting the glomerular lesion the antibody produces", "Circulating, to distinguish it from antibody bound within the tissue", "Cytoplasmic"], a:3, r:"**C stands for cytoplasmic** (Sec. VII)."},
      {q:"In the ANCA nomenclature, what does the p in p-ANCA stand for?", lvl:1, opts:["Proteinase, since the antigen is proteinase 3 within the granule", "Pauci-immune, describing the absence of deposits in the lesions", "Pulmonary, describing the capillaritis that accompanies the disease", "Perinuclear"], a:3, r:"**P stands for perinuclear** (Sec. VII)."},
      {q:"Which findings belong to granulomatosis with polyangiitis in Table No. 2?", lvl:1, opts:["Necrotizing small vessel vasculitis with pulmonary capillaritis and no granulomas", "Asthma with eosinophilia, necrotizing granulomas and a resulting cardiomyopathy", "Necrotizing granulomas of the respiratory tract with crescentic glomerulonephritis", "Segmental necrotizing inflammation with aneurysms that spares the lungs"], a:2, r:"GPA shows necrotizing granulomas in upper and lower respiratory tract, crescentic glomerulonephritis, sinus and nasal ulcers, lung nodules, renal disease (Sec. VII)."},
      {q:"Which description fits microscopic polyangiitis in Table No. 2?", lvl:1, opts:["Necrotizing small vessel vasculitis with glomerulonephritis and no granulomas", "Necrotizing granulomas of the upper and lower respiratory tract with nasal ulcers", "Asthma and eosinophilia with granulomas and cardiac involvement at death", "Granulomatous inflammation of the aorta with upper extremity pulse loss"], a:0, r:"MPA shows necrotizing small vessel vasculitis, glomerulonephritis plus pulmonary capillaritis, no granulomas, lesions all the same age {OT} (Sec. VII)."},
      {q:"Eosinophilic granulomatosis with polyangiitis is MPO-ANCA positive in what proportion?", lvl:1, opts:["95 percent, the figure quoted for PR3-ANCA positivity in Wegener disease", "One third, the figure quoted for the hepatitis B link in polyarteritis nodosa", "10 to 30 percent, the figure quoted for angiosarcoma five year survival", "40 to 60 percent"], a:3, r:"EGPA is **MPO-ANCA, p-ANCA, in 40 to 60%** (Sec. VII)."},
      {q:"Which organ involvement is the major cause of death in eosinophilic granulomatosis with polyangiitis?", lvl:3, opts:["The kidney, through a rapidly progressive crescentic glomerulonephritis", "The heart", "The lung, through massive alveolar hemorrhage from capillaritis", "The brain, through infarction of the territory of a cerebral artery"], a:1, r:"Clinical: purpura, GI bleeding, renal disease, cardiomyopathy, which is the **major cause of death** (Sec. VIII)."},
      {q:"Why does eosinophilic granulomatosis with polyangiitis cause cardiomyopathy?", lvl:4, opts:["Eosinophils infiltrate the cardiac muscle", "Coronary aneurysms form and thrombose, infarcting the ventricular wall", "Immune complexes deposit along the endocardial basement membrane", "Granulomas replace the conduction system and provoke fatal arrhythmia"], a:0, r:"The cardiomyopathy is because of the infiltration of eosinophils to the cardiac muscle (Sec. VIII)."},
      {q:"What does leukocytoclastic mean?", lvl:3, opts:["Plasma proteins including fibrin are deposited in a destroyed wall", "Macrophages aggregate with eosinophils to form a granuloma", "Smooth muscle cells migrate from the media into the intimal layer", "Infiltrating neutrophils break up and leave nuclear dust in the wall"], a:3, r:"**Leukocytoclastic** means that the infiltrating neutrophils break up, leaving nuclear dust in the vessel wall (Sec. VIII)."},
      {q:"Which clinical features belong to microscopic polyangiitis?", lvl:1, opts:["Headache with jaw claudication, diplopia and progression to blindness", "Fever with conjunctivitis, oral erythema, rash and cervical adenopathy", "Hemoptysis, hematuria, bowel pain, muscle weakness and purpura", "Recurrent oral and genital ulcers with a self-healing anterior uveitis"], a:2, r:"Clinical: hemoptysis, hematuria, bowel pain, muscle weakness, purpura (Sec. VIII)."},
      {q:"Which is NOT part of the triad of granulomatosis with polyangiitis?", lvl:3, opts:["Peripheral blood eosinophilia", "Granulomas of the respiratory tract", "Necrotizing vasculitis of lungs, airways and other organs", "Glomerulonephritis"], a:0, r:"Triad: granulomas of the respiratory tract, necrotizing vasculitis, glomerulonephritis {MK}. Eosinophilia belongs to EGPA (Sec. VIII)."},
      {q:"A granuloma is defined in this module as what?", lvl:1, opts:["A segment of vessel wall replaced by smudgy eosinophilic fibrin material", "A mass of spindle cells forming slit-like spaces filled with red cells", "A collection or aggregate of cells such as macrophages and eosinophils", "A dilated channel lined by endothelium that contains no red blood cells"], a:2, r:"Granulomas are collections or aggregates of cells like macrophages, eosinophils and others (Sec. VIII)."},
      {q:"PR3-ANCA is positive in what proportion of granulomatosis with polyangiitis?", lvl:1, opts:["40 to 60 percent, which is the figure for MPO-ANCA in Churg-Strauss", "20 percent, the figure for coronary disease in untreated Kawasaki disease", "95 percent", "One third, the figure for the hepatitis B link in polyarteritis nodosa"], a:2, r:"**PR3-ANCA positive in 95%** (Sec. VIII)."},
      {q:"Untreated granulomatosis with polyangiitis carries what outcome?", lvl:1, opts:["Spontaneous remission in most patients within several months", "A five year survival of 10 to 30 percent with widespread metastasis", "Progression to coronary aneurysm in one fifth of those affected", "Fatal within 1 year in 80 percent of patients"], a:3, r:"**Untreated: fatal in 1 year in 80%** (Sec. VIII)."},
      {q:"Which treatments are listed for granulomatosis with polyangiitis?", lvl:1, opts:["Intravenous immunoglobulin together with high dose aspirin therapy", "Prolonged anticoagulation following placement of a drug-eluting stent", "Steroids, cyclophosphamide, anti-TNF and anti-B cell therapy", "Complete tobacco cessation with no additional pharmacologic therapy"], a:2, r:"**Treatment: steroids, cyclophosphamide, TNF, anti-B cell therapy** (Sec. VIII)."},
      {q:"Which clinical triad defines Behcet syndrome?", lvl:1, opts:["Oral ulcers, genital ulcers and uveitis", "Asthma, allergic rhinitis and peripheral blood eosinophilia", "Conjunctivitis, oral erythema and cervical lymphadenopathy", "Respiratory granulomas, necrotizing vasculitis and glomerulonephritis"], a:0, r:"Triad: oral ulcers, genital ulcers, uveitis {OT} (Sec. IX)."},
      {q:"What makes the Behcet triad difficult to recognize clinically?", lvl:3, opts:["The lesions are transient and self-healing", "The lesions appear only after the patient has become immunosuppressed", "The ulcers are painless and are therefore never brought to attention", "All three components must appear simultaneously or the diagnosis fails"], a:0, r:"These are transient and self-healing (Sec. IX)."},
      {q:"Why is Behcet syndrome placed in the variable vessel group?", lvl:3, opts:["It involves both veins and arteries", "It affects vessels of only one organ at a time in any given patient", "Its vessel size changes as the disease progresses from patch to nodule", "It can be either infectious or noninfectious depending on the trigger"], a:0, r:"It is a systemic inflammatory vasculitis involving veins and arteries, and therefore **part of your variable vessels** (Sec. IX)."},
      {q:"Behcet syndrome is said to be common in which population?", lvl:1, opts:["Children under five years of age in Japan and in Korea", "European countries, in Turkish people", "Young male smokers of South and Southeast Asian descent", "Elderly men of Mediterranean or Eastern European origin"], a:1, r:"**Common in European countries, in Turkish people** (Sec. IX)."},
      {q:"What immune abnormality underlies Behcet syndrome?", lvl:1, opts:["Circulating antineutrophil cytoplasmic antibodies that activate neutrophils", "An abnormal Th17 cell response in the genetically predisposed", "Deposition of hepatitis B surface antigen and antibody immune complexes", "Hypersensitivity to tobacco constituents with secondary thrombosis"], a:1, r:"Cause: abnormal Th17 cell response in the genetically predisposed (Sec. IX)."},
      {q:"Hyperreactivity of a blood vessel means what?", lvl:1, opts:["Excessive dilation of the vessel with a resulting drop in blood pressure", "Proliferation of the endothelial lining with new channel formation", "Inappropriate constriction of the vessel", "Loss of the valve competence that normally prevents retrograde flow"], a:2, r:"**Hyperreactivity** means **inappropriate constrictions of the vessel** (Sec. X)."},
      {q:"Raynaud phenomenon is triggered by what?", lvl:1, opts:["Prolonged standing with raised intraluminal venous pressure", "Cold or emotion", "Exposure to arsenic, thorotrast or polyvinyl chloride", "Infection with Bartonella henselae or Bartonella quintana"], a:1, r:"Exaggerated vasoconstriction of arteries and arterioles in response to **cold or emotion** (Sec. X)."},
      {q:"What is the classic colour sequence of Raynaud phenomenon?", lvl:1, opts:["Blue to yellow to green as the haemoglobin pigment breaks down", "Light pink deepening to purple and then persisting unchanged", "Red to white to blue", "Pale through dusky to frank black gangrene within a single attack"], a:2, r:"**Color changes red to white to blue** (Sec. X)."},
      {q:"Besides the fingers and toes, which sites are affected in Raynaud phenomenon?", lvl:1, opts:["The gums, which bleed from a rapidly growing vascular lesion", "The head and neck, where a flat pink to purple lesion appears", "The neck and axilla, where a large cystic swelling develops", "The nose, earlobes and lips"], a:3, r:"Common in fingers and toes; also nose, earlobes, lips (Sec. X)."},
      {q:"Primary Raynaud phenomenon affects what proportion of the population?", lvl:1, opts:["3 to 5 percent", "Ten percent, the proportion with an underlying disease in the secondary form", "Over ninety percent, the figure for internal mammary graft patency", "Twenty percent, the figure for coronary disease in untreated Kawasaki"], a:0, r:"3 to 5% of the population, young females (Sec. X)."},
      {q:"Which pattern distinguishes primary from secondary Raynaud phenomenon?", lvl:3, opts:["Primary is asymmetric and progressive, secondary symmetric and benign", "Primary is symmetric and non-progressive, secondary asymmetric and progressive", "Primary affects only men and secondary affects only women", "Primary always ends in gangrene while secondary never does"], a:1, r:"Primary is **symmetric, benign, non-progressive**; secondary is **asymmetric, progressive** (Sec. X)."},
      {q:"What is the cause of primary Raynaud phenomenon?", lvl:1, opts:["Underlying arterial disease such as lupus, scleroderma or Buerger disease", "Immune complex deposition with complement activation in the arteriole", "Idiopathic smooth muscle cell hyperreactivity", "Autoantibodies to proteinase 3 that activate circulating neutrophils"], a:2, r:"**Idiopathic, due to smooth muscle cell hyperreactivity** {OT} (Sec. X)."},
      {q:"Which diseases are named as causes of secondary Raynaud phenomenon?", lvl:1, opts:["Lupus, scleroderma, Buerger disease and atherosclerosis", "Hepatitis B, hepatitis C, syphilis and drug hypersensitivity reactions", "Turner syndrome, von Hippel-Lindau disease and Sturge-Weber syndrome", "Milroy disease, filariasis and post-mastectomy lymphatic obstruction"], a:0, r:"Due to underlying arterial disease like SLE, scleroderma, Buerger, atherosclerosis (Sec. X)."},
      {q:"What proportion of patients with secondary Raynaud phenomenon have an underlying disease?", lvl:1, opts:["Eighty percent, the figure quoted for untreated one year mortality in GPA", "Fifty percent, the figure quoted for saphenous vein graft patency", "Ninety five percent, the figure quoted for PR3-ANCA positivity in GPA", "10 percent"], a:3, r:"**10% having an underlying disease** (Sec. X)."},
      {q:"What is the first treatment measure given for Raynaud phenomenon?", lvl:1, opts:["Begin immediate high dose corticosteroid and anti-TNF therapy", "Refrain from smoking", "Place a drug-eluting stent in the affected digital artery", "Give intravenous immunoglobulin together with high dose aspirin"], a:1, r:"**Treatment: refrain from smoking** (Sec. X)."},
      {q:"Myocardial vessel vasospasm is most easily mistaken for which condition?", lvl:3, opts:["Giant cell arteritis of the temporal and ophthalmic arteries", "Myocardial infarction", "Kawasaki disease with coronary aneurysm in a young child", "Eosinophilic granulomatosis with polyangiitis with cardiomyopathy"], a:1, r:"**Can be mistaken as myocardial infarction** (Sec. X)."},
      {q:"How long does the prolonged vasospasm of cardiac Raynaud last?", lvl:1, opts:["6 to 12 months, the interval at which stent restenosis appears", "20 to 30 minutes", "2 to 3 centimeters, which is instead the biopsy length in giant cell arteritis", "10 years, the interval at which graft patency is conventionally measured"], a:1, r:"Cardiac Raynaud: prolonged, 20 to 30 minutes, giving myocardial infarction or sudden death (Sec. X)."},
      {q:"Which exogenous agents are listed as triggers of myocardial vasospasm?", lvl:1, opts:["Arsenic, thorotrast and polyvinyl chloride as hepatic carcinogens", "Penicillin and streptokinase as drug hypersensitivity triggers", "Cyclophosphamide and anti-B cell monoclonal antibody therapies", "Cocaine and phenylephrine"], a:3, r:"**Exogenous: cocaine, phenylephrine** {OT} (Sec. X)."},
      {q:"Which endogenous trigger of vasospasm is named, and in which tumor?", lvl:3, opts:["Thyroid hormone, as in a follicular thyroid carcinoma", "Catecholamines, as in pheochromocytoma", "Vascular endothelial growth factor, as in Kaposi sarcoma", "Von Willebrand factor, as in a cutaneous angiosarcoma"], a:1, r:"**Endogenous: catecholamines, as in pheochromocytoma** {OT} (Sec. X)."},
      {q:"How does thyrotoxicosis trigger vasospasm?", lvl:4, opts:["By directly constricting the smooth muscle of the coronary artery", "By increasing catecholamine sensitivity", "By generating autoantibodies that attack the endothelial lining", "By raising the circulating level of vascular endothelial growth factor"], a:1, r:"**Thyrotoxicosis, through increased catecholamine sensitivity** {OT} (Sec. X)."},
      {q:"What causes varicose veins?", lvl:1, opts:["Inflammation of the vessel wall with secondary mural thrombosis", "Increased intraluminal pressure with valve incompetence", "Impaired lymphatic drainage with interstitial fluid accumulation", "Proliferation of endothelial cells driven by human herpesvirus 8"], a:1, r:"Dilated, tortuous veins from increased intraluminal pressure and valve incompetence (Sec. XI)."},
      {q:"Which are the risk factors for varicose veins?", lvl:1, opts:["Tobacco use in a male patient under thirty five years of age", "Obesity, pregnancy and family history", "Previous radiation therapy with secondary lymphatic obstruction", "Immunosuppression following solid organ transplantation"], a:1, r:"Risk increased by obesity, pregnancy and family history (Sec. XI)."},
      {q:"Esophageal varices are usually secondary to what?", lvl:1, opts:["Superior vena caval compression by a lung cancer or a lymphoma", "Portal hypertension", "Deep vein thrombosis of the pelvic and prostatic venous plexus", "Congenital agenesis of the lymphatic channels of the mediastinum"], a:1, r:"Usually secondary to portal hypertension due to an increase in pressure inside the hepatic vessel because of cirrhosis (Sec. XI)."},
      {q:"Which chain of events leads from alcoholism to esophageal varices?", lvl:4, opts:["Endothelial injury, then smooth muscle recruitment, then intimal thickening", "Cirrhosis, then scarring, then disturbed flow and raised portal pressure", "Immune complex deposition, then complement activation, then neutrophil injury", "Lymphatic obstruction, then raised hydrostatic pressure, then chylous effusion"], a:1, r:"Portal hypertension follows cirrhosis, caused by alcoholism or hepatitis, leading to scarring and eventually a disturbance in blood flow (Sec. XI)."},
      {q:"Which complications are listed for hemorrhoids?", lvl:1, opts:["Rupture with fatal hemorrhage as happens with esophageal varices", "Peau d orange skin change with progressive subcutaneous fibrosis", "Bleeding, thrombosis and ulceration", "Mycotic aneurysm formation with downstream tissue infarction"], a:2, r:"**Hemorrhoids: bleeding, thrombosis, ulceration** (Sec. XI)."},
      {q:"How are the terms thrombophlebitis and phlebothrombosis used in this module?", lvl:1, opts:["Thrombophlebitis is arterial and phlebothrombosis is venous in location", "They are interchangeable", "Thrombophlebitis is superficial and phlebothrombosis is always lymphatic", "Thrombophlebitis is infectious while phlebothrombosis is always sterile"], a:1, r:"**Thrombophlebitis and phlebothrombosis are interchangeable terms** (Sec. XI)."},
      {q:"What proportion of deep vein thrombosis occurs in the deep leg veins?", lvl:1, opts:["About one third, with the remainder in the pelvic and portal systems", "Around half, the remainder arising in the dural venous sinuses", "Only 10 to 30 percent, most arising in the prostatic venous plexus", "Over 90 percent"], a:3, r:"Over 90% in deep leg veins; also pelvic, prostatic, dural, portal (Sec. XI)."},
      {q:"Cancer as a cause of deep vein thrombosis is known by which eponym?", lvl:1, opts:["Trousseau syndrome", "Milroy disease, which is instead a congenital primary lymphedema", "Osler-Weber-Rendu disease, an autosomal dominant telangiectasia", "Sturge-Weber syndrome, which follows a GNAQ gain-of-function mutation"], a:0, r:"**Cancer, as Trousseau syndrome** (Sec. XI)."},
      {q:"Immobilization as a cause of deep vein thrombosis is managed how?", lvl:1, opts:["Immediate placement of an inferior vena caval filtering device", "Long term corticosteroid therapy with anti-TNF agents added", "Leg exercises", "Complete and permanent cessation of all tobacco product use"], a:2, r:"**Causes: immobilization, treated with leg exercises** (Sec. XI)."},
      {q:"Which sign is named in deep vein thrombosis?", lvl:1, opts:["A pulsatile central arteriole that blanches under firm pressure", "A positive Homan sign", "Peau d orange dimpling of the overlying subcutaneous tissue", "Weakening of the pulses palpated in both upper extremities"], a:1, r:"May show pain, swelling, and a positive Homan sign (Sec. XI)."},
      {q:"What is the feared complication of deep vein thrombosis?", lvl:1, opts:["Coronary artery aneurysm with myocardial infarction and sudden death", "Rupture of an esophageal varix with fatal upper gastrointestinal bleeding", "Pulmonary embolism", "Progression to a cutaneous angiosarcoma at the site of chronic swelling"], a:2, r:"Complication: pulmonary embolism, giving sudden death or pulmonary hypertension (Sec. XI)."},
      {q:"Superior vena cava syndrome is usually caused by what?", lvl:1, opts:["Tumor invasion by a renal cell or a hepatocellular carcinoma", "Congenital agenesis of the thoracic lymphatic channels", "Valve incompetence with raised intraluminal venous pressure", "Compression by lung cancer or lymphoma"], a:3, r:"SVC syndrome: compression by lung cancer or lymphoma (Sec. XI)."},
      {q:"Which features belong to superior vena cava syndrome?", lvl:1, opts:["Venous dilation of head, neck and arms with cyanosis and distress", "Leg edema with collateral vein dilation and significant proteinuria", "Red painful streaks along the limb with tender regional lymph nodes", "Dilated tortuous superficial leg veins with stasis dermatitis and ulcers"], a:0, r:"Venous dilation of head, neck and arms; cyanosis; respiratory distress (Sec. XI)."},
      {q:"Which tumors are named as causes of inferior vena cava syndrome?", lvl:1, opts:["Renal cell and hepatocellular carcinoma", "Lung cancer and lymphoma compressing the vessel from outside", "Kaposi sarcoma and epithelioid hemangioendothelioma", "Angiosarcoma of the breast arising after radiation therapy"], a:0, r:"IVC syndrome: tumors such as renal cell or hepatocellular carcinoma, or thrombosis (Sec. XI)."},
      {q:"Which features belong to inferior vena cava syndrome?", lvl:1, opts:["Cyanosis with respiratory distress and dilation of the neck veins", "Leg edema, collateral vein dilation and proteinuria", "Jaw claudication with diplopia progressing toward permanent blindness", "Oral and genital ulceration accompanied by a recurrent anterior uveitis"], a:1, r:"**Leg edema, collateral vein dilation, proteinuria** (Sec. XI)."},
      {q:"Lymphangitis is usually caused by which organism?", lvl:1, opts:["Bartonella henselae, which instead causes bacillary angiomatosis", "Human herpesvirus 8, which instead drives Kaposi sarcoma", "Group A streptococcus", "Pseudomonas species, which cause an invasive infectious vasculitis"], a:2, r:"**Acute inflammation, usually Group A strep** (Sec. XII)."},
      {q:"What fills the affected lymphatics in lymphangitis?", lvl:1, opts:["A transudate of protein-poor interstitial fluid under raised pressure", "Proliferating spindle cells forming slit-like vascular spaces", "An exudate of neutrophils and monocytes", "Smudgy eosinophilic fibrin material replacing the channel wall"], a:2, r:"Affected lymphatics are dilated and filled with an exudate of neutrophils and monocytes {OT} (Sec. XII)."},
      {q:"Which clinical signs belong to lymphangitis?", lvl:1, opts:["Dimpled peau d orange skin with chronic non-pitting limb swelling", "A flat light pink to deep purple lesion over the head or the neck", "Colour change of the fingers from red through white to blue", "Red painful streaks with tender lymph nodes"], a:3, r:"Red, painful streaks, tender lymph nodes; can progress to bacteremia and sepsis (Sec. XII)."},
      {q:"Lymphangitis may progress to which complications?", lvl:1, opts:["Chylous effusions of the abdomen, the thorax and the pericardium", "Cellulitis, abscess or sepsis", "Coronary aneurysm with myocardial infarction and sudden death", "Mycotic aneurysm formation with thrombosis and tissue infarction"], a:1, r:"It may progress to cellulitis, abscess or sepsis {OT} (Sec. XII)."},
      {q:"What is lymphedema?", lvl:1, opts:["Acute inflammation of the lymphatics with a neutrophil rich exudate", "Interstitial fluid accumulation from impaired lymphatic drainage", "Dilated tortuous veins resulting from incompetent venous valves", "A benign tumor of lymphatic endothelium forming cavernous spaces"], a:1, r:"Interstitial fluid accumulation due to impaired lymphatic drainage, giving chronic swelling and fibrosis {OT} (Sec. XII)."},
      {q:"How does lymphatic obstruction cause edema?", lvl:3, opts:["It lowers plasma oncotic pressure by consuming circulating albumin", "It activates complement and recruits neutrophils into the interstitium", "It raises hydrostatic pressure in the lymphatics distal to the obstruction", "It stimulates vascular endothelial growth factor and new channel growth"], a:2, r:"It increases the hydrostatic pressure in the lymphatics distal to the obstruction and causes edema {OT} (Sec. XII)."},
      {q:"Which disease is the named example of primary congenital lymphedema?", lvl:1, opts:["Trousseau syndrome, the migratory thrombophlebitis of occult cancer", "Milroy disease", "Osler-Weber-Rendu disease, an autosomal dominant telangiectasia", "Sturge-Weber syndrome, associated with a persistent port wine stain"], a:1, r:"**Primary: congenital, as Milroy disease** (Sec. XII)."},
      {q:"What is the structural defect in primary lymphedema?", lvl:1, opts:["Valve incompetence within the superficial venous system of the leg", "Loss of the internal elastic lamina with intimal thickening", "Endothelial proliferation under the influence of herpesvirus 8", "Lymphatic hypoplasia or agenesis of the channels"], a:3, r:"From lymphatic hypoplasia or agenesis of the lymphatic channels (Sec. XII)."},
      {q:"Which are listed as causes of secondary lymphedema?", lvl:1, opts:["Tumors, surgery, radiation, filariasis and scarring", "Obesity, pregnancy and a positive family history of the condition", "Cold exposure, emotional stress and smooth muscle hyperreactivity", "Arsenic, thorotrast and polyvinyl chloride exposure over many years"], a:0, r:"Secondary: tumors, surgery such as mastectomy, radiation, filariasis, scarring {OT} (Sec. XII)."},
      {q:"Which skin change follows chronic lymphedema?", lvl:1, opts:["A central arteriole with radiating vessels that blanches with pressure", "Coalescent dark violaceous patches progressing to raised plaques", "Peau d orange", "Red papules and nodules that resolve completely with antibiotics"], a:2, r:"Chronic edema leads to fibrosis, then peau d'orange skin, ulceration (Sec. XII)."},
      {q:"Why does chronic lymphedema produce the peau d orange appearance?", lvl:4, opts:["Skin stays tethered at hair follicles while tissue between them swells", "Lymph pigments stain the dermis unevenly, giving an orange mottling", "Dermal capillaries proliferate in clusters and raise the surface in nodules", "Fibrin is deposited in the dermal papillae, pitting the skin surface"], a:0, r:"Chronic lymphedema fixes the skin where hair follicles tether it, while the tissue between those points swells (Sec. XII)."},
      {q:"Chylous effusions in lymphedema occur in which spaces?", lvl:1, opts:["The subarachnoid space, the joint cavities and the renal pelvis", "The anterior chamber of the eye and the paranasal sinus cavities", "The portal venous system and the superficial veins of the leg", "The abdomen, thorax and pericardium"], a:3, r:"Chylous effusions in ascites, thorax and pericardium if rupture occurs (Sec. XII)."},
      {q:"Which is the most common vascular ectasia?", lvl:1, opts:["Nevus flammeus", "Spider telangiectasia, seen on the face, neck and chest in pregnancy", "Hereditary hemorrhagic telangiectasia of the Osler-Weber-Rendu type", "Capillary hemangioma of the skin, mucosa and the liver"], a:0, r:"**Nevus flammeus**, the birthmark, is the most common vascular ectasia (Sec. XIII)."},
      {q:"How does nevus flammeus appear?", lvl:1, opts:["A raised strawberry coloured nodule that regresses by seven years", "A light pink to deep purple flat lesion on the head or neck", "A rapidly growing lesion that bleeds easily from the gum margin", "A large cystic swelling located in the neck or in the axilla"], a:1, r:"Light pink to deep purple flat lesion on the head or neck (Sec. XIII)."},
      {q:"A persistent port wine stain raises the possibility of which syndrome?", lvl:1, opts:["Von Hippel-Lindau disease, linked instead to cavernous hemangioma", "Turner syndrome, linked instead to cavernous lymphangioma", "Osler-Weber-Rendu disease, an autosomal dominant telangiectasia", "Sturge-Weber syndrome"], a:3, r:"**Persists over time**, with **possible Sturge-Weber syndrome** (Sec. XIII)."},
      {q:"Which mutation underlies Sturge-Weber syndrome?", lvl:1, opts:["A loss-of-function mutation in one of the TGF-beta pathway genes", "Biallelic inactivation of the von Hippel-Lindau tumor suppressor", "A translocation producing an ETV6 to NTRK3 fusion transcript", "A gain-of-function mutation in GNAQ"], a:3, r:"From a **mutation in GNAQ that is gain-of-function** {OT} (Sec. XIII)."},
      {q:"Spider telangiectasia is associated with which hormonal state?", lvl:1, opts:["Thyrotoxicosis with increased sensitivity to circulating catecholamines", "Hyperestrogenism", "Excess catecholamine secretion from an adrenal pheochromocytoma", "Growth hormone excess from a pituitary somatotroph adenoma"], a:1, r:"**Spider telangiectasias: hyperestrogenism** (Sec. XIII)."},
      {q:"What is the structural centre of a spider telangiectasia?", lvl:1, opts:["A cluster of dilated cavernous spaces separated by fibrous septa", "A spindle cell proliferation forming slit-like vascular channels", "A central arteriole with radiating small vessels", "A glomus body containing modified smooth muscle cells"], a:2, r:"Central arteriole with radiating small vessels, often pulsatile (Sec. XIII)."},
      {q:"Which bedside feature distinguishes spider telangiectasia from a petechia?", lvl:3, opts:["It is painful when pressed with the tip of an examining finger", "It blanches with pressure", "It appears only on the lower extremities below the level of the knee", "It is always accompanied by tender enlargement of regional lymph nodes"], a:1, r:"**Blanches with pressure**, because it is fed by a **central arteriole** (Sec. XIII)."},
      {q:"Hereditary hemorrhagic telangiectasia follows mutations in which pathway?", lvl:1, opts:["The GNAQ G protein signalling pathway of Sturge-Weber syndrome", "The von Hippel-Lindau hypoxia inducible factor degradation pathway", "The TGF-beta pathway", "The vascular endothelial growth factor receptor 3 lymphatic pathway"], a:2, r:"**Mutations in TGF-beta pathway genes** {OT} (Sec. XIII)."},
      {q:"What is the inheritance pattern of Osler-Weber-Rendu disease?", lvl:1, opts:["Autosomal recessive with a carrier frequency that varies by population", "X linked recessive, so that affected patients are almost always male", "Sporadic, from a post-zygotic somatic gain-of-function mutation", "Autosomal dominant"], a:3, r:"**Autosomal dominant, causes bleeding** (Sec. XIII)."},
      {q:"Which is the most common type of hemangioma?", lvl:1, opts:["Cavernous, which is deeper and does not regress with time", "Juvenile or strawberry, which regresses by about seven years of age", "Pyogenic granuloma, which grows rapidly and bleeds from the gum", "Capillary"], a:3, r:"**Capillary: skin, mucosa, liver. Most common type** (Sec. XIII)."},
      {q:"Juvenile or strawberry hemangioma behaves how?", lvl:1, opts:["It persists for life and is associated with von Hippel-Lindau disease", "It grows rapidly, bleeds easily and may first appear during pregnancy", "It regresses by age 7", "It progresses from patch through plaque to a nodular stage"], a:2, r:"**Juvenile, strawberry: common, regresses by age 7** (Sec. XIII)."},
      {q:"Cavernous hemangioma is associated with which syndrome?", lvl:1, opts:["Turner syndrome, which is linked instead to cavernous lymphangioma", "Von Hippel-Lindau", "Sturge-Weber syndrome, which is linked instead to a port wine stain", "Osler-Weber-Rendu disease, an autosomal dominant telangiectasia"], a:1, r:"**Cavernous: deeper, non-regressing, associated with von Hippel-Lindau** (Sec. XIII)."},
      {q:"Which vascular tumor presents with bloody gums?", lvl:1, opts:["Glomus tumor, which is painful and sits beneath the fingernail", "Cystic hygroma, a large cavernous lymphangioma of the neck", "Bacillary angiomatosis, which clears completely with antibiotics", "Pyogenic granuloma"], a:3, r:"Pyogenic granuloma: rapid-growing, bleeds, may occur in pregnancy, presenting with **bloody gums** (Sec. XIII)."},
      {q:"Where is simple or capillary lymphangioma commonly seen?", lvl:1, opts:["Beneath the fingernails, where it is characteristically painful", "On the head and neck", "In the neck or axilla as a large cystic swelling of childhood", "On the face, neck and chest as a pulsatile radiating lesion"], a:1, r:"Slightly elevated, sometimes pedunculated and commonly seen on the head and neck (Sec. XIII)."},
      {q:"Which markers are positive in the endothelium of a lymphangioma?", lvl:1, opts:["VEGFR-3 and LYVE-1", "CD31 and von Willebrand factor, the markers used for angiosarcoma", "Proteinase 3 and myeloperoxidase, the two ANCA target antigens", "GNAQ and the TGF-beta receptor proteins of telangiectasia"], a:0, r:"Networks of endothelial-lined spaces that are VEGFR-3 positive and LYVE-1 positive {OT} (Sec. XIII)."},
      {q:"Why are red blood cells absent from the spaces of a lymphangioma?", lvl:3, opts:["The tumor cells phagocytose any red cells that enter the channel", "The channels are occluded by thrombus that excludes the red cells", "The spaces are lymphatic and carry lymph, not blood", "The endothelium actively pumps red cells back into the circulation"], a:2, r:"The spaces are lymphatic, so **RBCs are absent** and the markers VEGFR-3 and LYVE-1 prove they are lymphatic (Sec. XIII)."},
      {q:"Cavernous lymphangioma is also called what, and sits where?", lvl:1, opts:["Pyogenic granuloma, on the gum margin of a pregnant patient", "Glomangioma, beneath the nail bed of a finger or a toe", "Nevus flammeus, as a flat lesion over the head and the neck", "Cystic hygroma, in the neck or axilla"], a:3, r:"Cavernous lymphangioma, cystic hygroma: large, in the neck or axilla (Sec. XIII)."},
      {q:"Cystic hygroma is associated with which syndrome?", lvl:1, opts:["Turner syndrome", "Von Hippel-Lindau disease, linked instead to cavernous hemangioma", "Sturge-Weber syndrome, linked instead to a persistent port wine stain", "Beckwith-Wiedemann syndrome, linked instead to organ overgrowth"], a:0, r:"Associated with Turner syndrome, which forms these lesions called cystic hygromas {OT} (Sec. XIII)."},
      {q:"Where does a glomus tumor characteristically arise, and how does it present?", lvl:1, opts:["On the gums, and it bleeds readily on the slightest contact", "In the neck or axilla, and it forms a large cystic swelling", "On the head and neck, and it is flat and pink to purple", "Under the fingernails, and it is painful"], a:3, r:"Painful tumors under fingernails, benign, from smooth muscle cells (Sec. XIII)."},
      {q:"From which cells does a glomus tumor arise?", lvl:3, opts:["Lymphatic endothelial cells positive for VEGFR-3 and for LYVE-1", "Vascular endothelial cells positive for CD31 and von Willebrand factor", "Spindle cells transformed by infection with human herpesvirus 8", "Smooth muscle cells of glomus bodies"], a:3, r:"It arises from smooth muscle cells of glomus bodies, which are supporting structures {OT} (Sec. XIII)."},
      {q:"Which organisms cause bacillary angiomatosis?", lvl:1, opts:["Group A streptococcus, the usual organism of acute lymphangitis", "Bartonella henselae or quintana", "Pseudomonas, Aspergillus and Mucor, the infectious vasculitis group", "Human herpesvirus 8, the agent of Kaposi sarcoma in AIDS patients"], a:1, r:"**Caused by Bartonella henselae or quintana** (Sec. XIII)."},
      {q:"In which patients does bacillary angiomatosis occur?", lvl:1, opts:["In young male smokers under thirty five years of age", "In AIDS and the immunocompromised", "In children under five years with fever and cervical adenopathy", "In elderly men of Mediterranean or Eastern European origin"], a:1, r:"**In AIDS and the immunocompromised** (Sec. XIII)."},
      {q:"Why is it important to distinguish bacillary angiomatosis from Kaposi sarcoma?", lvl:4, opts:["Bacillary angiomatosis clears with antibiotics", "Kaposi sarcoma clears with antibiotics while the other does not", "Bacillary angiomatosis is malignant and requires urgent excision", "Only Kaposi sarcoma occurs in immunocompromised patient groups"], a:0, r:"It is a bacterial infection that mimics a vascular tumor and is **cleared by antibiotics** (Sec. XIII)."},
      {q:"Which virus causes Kaposi sarcoma?", lvl:1, opts:["Hepatitis B virus, through surface antigen and antibody complexes", "Hepatitis C virus, through cryoglobulinemic vasculitis of small vessels", "HHV-8", "Human immunodeficiency virus acting directly on the endothelial cell"], a:2, r:"Kaposi sarcoma is caused by HHV-8, human herpesvirus 8 (Sec. XIV)."},
      {q:"Classic Kaposi sarcoma occurs in which patients?", lvl:1, opts:["Elderly men of Mediterranean or Eastern European origin", "Young African children, in whom it is aggressive and nodal", "Transplant recipients receiving long term immunosuppression", "Patients with advanced human immunodeficiency virus infection"], a:0, r:"Classic: elderly men of Mediterranean or Eastern European origin, giving a **localized lesion** (Sec. XIV)."},
      {q:"Endemic African Kaposi sarcoma is described how?", lvl:1, opts:["Localized and indolent in elderly men of Mediterranean descent", "Widespread and visceral only after solid organ transplantation", "Aggressive in young children, commonly in the lymph nodes", "Confined to the skin of the lower leg throughout its whole course"], a:2, r:"**Endemic African: young children, aggressive**, and commonly seen in the lymph nodes (Sec. XIV)."},
      {q:"Transplant associated Kaposi sarcoma behaves how?", lvl:1, opts:["Indolently, remaining a localized cutaneous patch for many years", "Aggressively and viscerally", "Identically to the classic form in elderly Mediterranean men", "It regresses spontaneously once the patch stage is complete"], a:1, r:"Transplant associated: aggressive, visceral (Sec. XIV)."},
      {q:"What is the pathogenesis of Kaposi sarcoma?", lvl:3, opts:["Immune complex deposition with complement activation and neutrophil injury", "HHV-8 plus altered immunity, with increased VEGF and endothelial proliferation", "A T cell mediated reaction to an antigen within the vessel wall", "Bacterial invasion of the dermis with reactive vascular proliferation"], a:1, r:"Pathogenesis: HHV-8 plus altered immunity, giving increased VEGF and endothelial cell proliferation (Sec. XIV)."},
      {q:"What is the sequence of Kaposi sarcoma lesions?", lvl:1, opts:["Patch, then plaque, then nodule", "Papule, then vesicle, then crusted ulcer with central healing", "Red, then white, then blue as the vasospasm resolves", "Granuloma, then necrotizing vasculitis, then glomerulonephritis"], a:0, r:"Lesions: patch, then plaque, then nodular, which is progressive (Sec. XIV)."},
      {q:"What mortality is quoted for the epithelioid variant of hemangioendothelioma?", lvl:1, opts:["80 percent within one year if left untreated by immunosuppression", "10 to 30 percent five year survival, as quoted for angiosarcoma", "25 percent", "Over 90 percent patency at ten years, as quoted for arterial grafts"], a:2, r:"**Epithelioid variant has 25% mortality** (Sec. XIV)."},
      {q:"Angiosarcoma is a malignant neoplasm of which cell?", lvl:1, opts:["The endothelial cell", "The smooth muscle cell of the glomus body supporting structure", "The lymphatic endothelial cell expressing VEGFR-3 and LYVE-1", "The spindle cell transformed by human herpesvirus 8 infection"], a:0, r:"**Malignant endothelial neoplasms** (Sec. XV)."},
      {q:"What is the described histologic range of angiosarcoma?", lvl:3, opts:["From highly differentiated tumors resembling hemangiomas to anaplastic lesions", "From a patch stage through a plaque stage to a nodular stage", "From granulomatous inflammation to frank fibrinoid necrosis", "From simple capillary channels to large cavernous spaces with septa"], a:0, r:"Ranges from highly differentiated tumors, resembling hemangiomas, to profoundly anaplastic lesions (Sec. XV)."},
      {q:"Angiosarcoma arising in a lymphedematous limb is given which name?", lvl:1, opts:["Cystic hygroma, the cavernous lymphangioma of the neck and axilla", "Epithelioid hemangioendothelioma of intermediate malignant grade", "Lymphangiosarcoma", "Bacillary angiomatosis, the reactive vascular proliferation of AIDS"], a:2, r:"Can arise after lymphedema, for instance post-mastectomy or after radiation, and is then called lymphangiosarcoma (Sec. XV)."},
      {q:"Which sites are named for angiosarcoma?", lvl:1, opts:["The temporal and ophthalmic arteries of patients over fifty years", "The capillaries, arterioles and venules of the kidney and the lung", "The superficial leg veins and the esophageal and anal venous plexus", "Skin, soft tissue, breast and liver"], a:3, r:"**Skin, soft tissue, breast, liver** (Sec. XV)."},
      {q:"What five year survival is quoted for angiosarcoma overall?", lvl:1, opts:["Twenty five percent, which is quoted for epithelioid hemangioendothelioma", "Eighty percent at five years following immunosuppressive therapy", "10 to 30 percent", "Over ninety percent, which is quoted for internal mammary graft patency"], a:2, r:"Aggressive, poor prognosis, with 5-year survival of 10 to 30% (Sec. XV)."},
      {q:"Which three agents are linked to hepatic angiosarcoma?", lvl:1, opts:["Penicillin, streptokinase and the other hypersensitivity drug triggers", "Cocaine, phenylephrine and epinephrine as vasoactive mediators", "Arsenic, thorotrast and polyvinyl chloride", "Cyclophosphamide, corticosteroids and anti-B cell therapies"], a:2, r:"Linked to carcinogens like arsenic, a pesticide; thorotrast, a contrast medium in X-ray; and polyvinyl chloride (Sec. XV)."},
      {q:"What was thorotrast used for?", lvl:1, opts:["As a contrast medium in X-ray", "As a pesticide applied to agricultural crops and stored grain", "As a plasticizer in the manufacture of flexible polymer tubing", "As an antiseptic applied to the skin before vascular puncture"], a:0, r:"**Thorotrast, a contrast medium in X-ray** (Sec. XV)."},
      {q:"Which feature is characteristic of the exposure history in hepatic angiosarcoma?", lvl:3, opts:["An immediate hypersensitivity reaction within minutes of exposure", "A dose that must exceed a sharply defined threshold to cause disease", "A long latency between exposure and tumor development", "A requirement for concurrent infection with human herpesvirus 8"], a:2, r:"**Long latency between exposure and tumor development** (Sec. XV)."},
      {q:"What five year survival is quoted for hepatic angiosarcoma?", lvl:1, opts:["About 30 percent", "About 80 percent following combined surgery and chemotherapy", "About 95 percent, matching the PR3-ANCA positivity figure in GPA", "About 50 percent, matching the saphenous vein graft patency figure"], a:0, r:"Locally invasive, metastasize easily, approximately 30% 5-year survival (Sec. XV)."},
      {q:"How does cutaneous angiosarcoma begin?", lvl:1, opts:["As a flat light pink to deep purple patch over the head and neck", "As dilated tortuous superficial veins with overlying stasis dermatitis", "As small red papules or nodules", "As a painful subungual swelling that is tender to the slightest touch"], a:2, r:"**Small, red papules or nodules** (Sec. XV)."},
      {q:"How is advanced cutaneous angiosarcoma described?", lvl:1, opts:["A pedunculated polyp that bleeds freely from the gum margin", "Large fleshy masses with blurred margins", "A dimpled orange peel skin surface over a swollen limb", "A pulsatile central arteriole with small radiating vessels"], a:1, r:"**Advanced: large, fleshy masses with blurred margins** (Sec. XV)."},
      {q:"Which two findings are described as common in cutaneous angiosarcoma?", lvl:1, opts:["Granuloma formation with multinucleated giant cells in the wall", "Dilated lymphatic channels filled with neutrophils and monocytes", "Necrosis and hemorrhage", "Fragmentation of the internal elastic lamina with intimal thickening"], a:2, r:"**Common: necrosis and hemorrhage** (Sec. XV)."},
      {q:"Which two immunohistochemical markers identify angiosarcoma?", lvl:1, opts:["VEGFR-3 and LYVE-1, which are instead the lymphatic endothelial markers", "Proteinase 3 and myeloperoxidase, which are the two ANCA antigens", "CD31 and von Willebrand factor", "GNAQ and the TGF-beta receptors of the vascular ectasia syndromes"], a:2, r:"**Identified by immunohistochemistry: CD31, von Willebrand factor** (Sec. XV)."},
      {q:"Why do CD31 and von Willebrand factor establish the diagnosis in an anaplastic tumor?", lvl:4, opts:["Both are only expressed once a tumor has metastasized widely", "Both are released by neutrophils activated by autoantibody binding", "Both appear in lymphatic rather than vascular endothelial cells", "Both are made by endothelial cells and almost nothing else"], a:3, r:"Both are made by endothelial cells and by almost nothing else, so positivity proves the cells are endothelial in origin (Sec. XV)."},
      {q:"Which function of von Willebrand factor involves platelet GPIb receptors?", lvl:3, opts:["Binding exposed subendothelial collagen to the platelet", "Stabilizing coagulation factor VIII within the circulating plasma", "Activating complement on the surface of the injured endothelium", "Recruiting smooth muscle cells from the media into the intima"], a:0, r:"vWF binds exposed subendothelial collagen to platelet GPIb receptors, helping platelets adhere to damaged blood vessels (Sec. XV)."},
      {q:"Which coagulation factor does von Willebrand factor stabilize?", lvl:1, opts:["Factor X, at the convergence of the two coagulation pathways", "Fibrinogen, which is cleaved to form the fibrin mesh of a clot", "Factor VIII", "Protein C, the vitamin K dependent natural anticoagulant"], a:2, r:"vWF binds and stabilizes coagulation factor VIII in circulation, protecting it from degradation (Sec. XV)."},
      {q:"What is the key mechanism in the pathology of vascular intervention?", lvl:1, opts:["Immune complex deposition with activation of the complement cascade", "Direct bacterial invasion of the vessel wall at the puncture site", "Endothelial injury", "Valve incompetence with a rise in intraluminal venous pressure"], a:2, r:"**Key mechanism: endothelial injury** {OT} (Sec. XVI)."},
      {q:"What is the correct order of events after a stent injures the endothelium?", lvl:3, opts:["Matrix deposition, intimal thickening, then smooth muscle recruitment", "Complement activation, neutrophil influx, then fibrinoid necrosis", "Smooth muscle recruitment, matrix deposition, then intimal thickening", "Patch formation, plaque formation, then nodular transformation"], a:2, r:"Injury leads to recruitment of smooth muscle cells from the media to the intima, then **extracellular matrix deposition**, then **intimal thickening** (Sec. XVI)."},
      {q:"What does adding a stent to angioplasty prevent?", lvl:1, opts:["Dissection and spasm", "Thrombosis in the immediate post-procedure period after insertion", "Restenosis at six to twelve months without any further medication", "The need for any form of anticoagulation after the procedure"], a:0, r:"**Angioplasty plus stent prevents dissection and spasm** (Sec. XVI)."},
      {q:"At what interval does stent restenosis appear?", lvl:1, opts:["6 to 12 months", "Within the first twenty four hours, as an immediate complication", "At ten years, the interval at which graft patency is measured", "At twenty to thirty minutes, as in a prolonged cardiac vasospasm"], a:0, r:"Complications: thrombosis, which is immediate, and restenosis at 6 to 12 months (Sec. XVI)."},
      {q:"What is the trade-off of a drug-eluting stent?", lvl:3, opts:["More restenosis but faster healing, so anticoagulation can be stopped", "Less restenosis but delayed healing, needing prolonged anticoagulation", "Less restenosis but a higher rate of dissection and arterial spasm", "Less thrombosis but a greater need for repeat angioplasty at one year"], a:1, r:"Drug-eluting stents decrease restenosis, but give delayed healing, so prolonged anticoagulation is needed (Sec. XVI)."},
      {q:"Synthetic vascular grafts fail in vessels of what size?", lvl:1, opts:["Over 8 millimetres, where native arterial flow is highest", "Only in vessels of the pulmonary circulation, whatever their size", "Under 8 millimetres", "In every vessel, so that synthetic grafts are no longer used at all"], a:2, r:"Synthetic grafts work for large arteries, fail in small vessels under 8 mm (Sec. XVI)."},
      {q:"What is the ten year patency of an autologous saphenous vein graft?", lvl:1, opts:["Over 90 percent, which is the figure for the internal mammary artery", "50 percent", "10 to 30 percent, which is the five year survival for angiosarcoma", "Twenty percent, the coronary disease rate in untreated Kawasaki disease"], a:1, r:"Autologous saphenous vein: 50% patent at 10 years (Sec. XVI)."},
      {q:"Which conduit is preferred for its ten year patency?", lvl:1, opts:["The autologous saphenous vein taken from the lower extremity", "The internal mammary artery", "A synthetic graft of less than eight millimetres internal diameter", "A drug-eluting stent placed in the native coronary artery"], a:1, r:"Internal mammary artery: over 90% patent at 10 years, and preferred (Sec. XVI)."},
      {q:"Why does a saphenous vein graft fare worse than an arterial graft?", lvl:4, opts:["It carries a higher burden of human herpesvirus 8 infected cells", "It lacks endothelium entirely and so cannot resist thrombosis", "It is a thin-walled capacitance vessel put into arterial pressure", "It is harvested from a site with a poorer blood supply to the wall"], a:2, r:"The vein is a thin-walled capacitance vessel, so in the arterial circulation it undergoes the injury and repair cycle and is **prone to thrombosis and atherosclerosis** (Sec. XVI)."}
    ]},
    {key:"exam2", label:"Application and Analysis", items:[
      {q:"Which vasculitis spares the lungs while attacking renal and visceral vessels?", lvl:3, opts:["Granulomatosis with polyangiitis, which attacks the respiratory tract", "Polyarteritis nodosa", "Microscopic polyangiitis, which gives pulmonary capillaritis and hemoptysis", "Eosinophilic granulomatosis with polyangiitis, which begins with asthma"], a:1, r:"PAN affects renal and visceral vessels except the LUNGS {MK} (Sec. V)."},
      {q:"Which vasculitis shows granulomatous inflammation but is NOT ANCA associated?", lvl:3, opts:["Granulomatosis with polyangiitis, which is PR3-ANCA positive in 95 percent", "Microscopic polyangiitis, which is MPO-ANCA positive and has no granulomas", "Giant cell temporal arteritis", "Eosinophilic granulomatosis with polyangiitis, MPO-ANCA positive in 40 to 60 percent"], a:2, r:"Giant cell arteritis is **T cell mediated** with **granulomatous** morphology; ANCA belongs to the small vessel group (Sec. III, VII)."},
      {q:"A 62 year old has new headache, jaw pain on chewing and transient diplopia. Which is the single most pathognomonic histologic finding?", lvl:3, opts:["Multinucleated giant cells", "Fibrinoid necrosis of one segment with the adjacent segment preserved", "Leukocytoclastic debris within capillaries, arterioles and small venules", "Spindle cells forming slit-like vascular spaces filled with red cells"], a:0, r:"Giant cells in `75%` of cases are the **pathognomonic sign** of giant cell arteritis (Sec. III)."},
      {q:"Which two diseases share granulomatous inflammation of large arteries and are told apart by age?", lvl:3, opts:["Polyarteritis nodosa and Kawasaki disease of the medium vessel group", "Giant cell arteritis and Takayasu arteritis", "Microscopic polyangiitis and granulomatosis with polyangiitis", "Buerger disease and primary Raynaud phenomenon of the small vessels"], a:1, r:"Both show **granulomatous** inflammation; the dividing line is age under 50 for Takayasu (Sec. IV)."},
      {q:"Which vasculitis has lesions of DIFFERENT ages within the same patient?", lvl:3, opts:["Kawasaki disease, where every lesion sits at the same stage of development", "Microscopic polyangiitis, where lesions are described as all the same age", "Takayasu arteritis, where the aortic branches are uniformly involved", "Polyarteritis nodosa"], a:3, r:"PAN shows **lesions of different ages**, unlike Kawasaki and MPA (Sec. V, VI, VIII)."},
      {q:"Which two diseases are both described as having lesions all at the same stage?", lvl:3, opts:["Polyarteritis nodosa and granulomatosis with polyangiitis", "Giant cell arteritis and eosinophilic granulomatosis with polyangiitis", "Kawasaki disease and microscopic polyangiitis", "Behcet syndrome and hereditary hemorrhagic telangiectasia"], a:2, r:"Both **Kawasaki** {MK} and **MPA** {OT} are described with lesions all of the same age (Sec. VI, VIII)."},
      {q:"A child under 5 has fever, conjunctivitis, oral erythema, rash and neck node swelling. What is the dangerous complication to watch for?", lvl:3, opts:["Rupture of an esophageal varix with fatal upper gastrointestinal bleeding", "Crescentic glomerulonephritis progressing to end stage renal failure", "Coronary artery aneurysm", "Pulmonary embolism arising from a thrombus in the deep leg veins"], a:2, r:"Coronary artery involvement gives aneurysm, myocardial infarction, sudden death in Kawasaki disease (Sec. VI)."},
      {q:"Which vasculitis group is immunofluorescence-negative in the vessel wall?", lvl:4, opts:["The immune complex group, where deposits define the whole mechanism", "The ANCA-associated group", "The infectious group caused by Pseudomonas, Aspergillus and Mucor", "The large vessel group comprising Takayasu and giant cell arteritis"], a:1, r:"ANCA vasculitis is **pauci-immune**, with no demonstrable antibody and complement in the lesion (Sec. VII)."},
      {q:"Which antibody and disease pairing is CORRECT?", lvl:3, opts:["PR3-ANCA with granulomatosis with polyangiitis", "MPO-ANCA with granulomatosis with polyangiitis in ninety five percent", "PR3-ANCA with microscopic polyangiitis and no granuloma formation", "PR3-ANCA with eosinophilic granulomatosis and peripheral eosinophilia"], a:0, r:"**PR3-ANCA, c-ANCA** goes with GPA; MPO-ANCA with MPA and EGPA (Sec. VII)."},
      {q:"Which ANCA-associated vasculitis has NO granulomas?", lvl:3, opts:["Microscopic polyangiitis", "Granulomatosis with polyangiitis of the upper and lower respiratory tract", "Eosinophilic granulomatosis with polyangiitis in an asthmatic patient", "Both of the granulomatous forms show them only after treatment begins"], a:0, r:"MPA shows **no granulomas**, unlike GPA and EGPA (Sec. VII)."},
      {q:"An asthmatic with allergic rhinitis and 25 percent eosinophils develops heart failure. Which diagnosis fits?", lvl:4, opts:["Granulomatosis with polyangiitis with crescentic glomerulonephritis", "Microscopic polyangiitis with pulmonary capillaritis and hemoptysis", "Eosinophilic granulomatosis with polyangiitis", "Kawasaki disease with coronary aneurysm and myocardial infarction"], a:2, r:"EGPA shows **asthma, allergic rhinitis, eosinophilia**, with **cardiomyopathy** as the major cause of death (Sec. VIII)."},
      {q:"Which disease combines nasal ulcers, cavitating lung nodules and renal failure?", lvl:3, opts:["Polyarteritis nodosa, which characteristically spares the lungs entirely", "Granulomatosis with polyangiitis", "Behcet syndrome, with oral and genital ulceration plus uveitis", "Thromboangiitis obliterans in a young man who smokes heavily"], a:1, r:"GPA gives sinus and nasal ulcers, lung nodules, renal disease (Sec. VII)."},
      {q:"In Figure No. 9, what does the right hand panel show?", lvl:3, opts:["A small artery surrounded by granulomatous inflammation with giant cells", "Lung with large nodular cavitating lesions", "A heart whose ventricular wall is infiltrated by a hemorrhagic mass", "A hand whose distal fingers are sharply blanched during an attack"], a:1, r:"Right picture is the lung with granuloma, the whitish part (Sec. VIII)."},
      {q:"Which vasculitis is described as transient and self-healing in each of its components?", lvl:3, opts:["Granulomatosis with polyangiitis, fatal within a year in most untreated cases", "Kawasaki disease, in which one fifth progress to coronary artery disease", "Behcet syndrome", "Polyarteritis nodosa, in which lesions of several ages coexist"], a:2, r:"The Behcet triad components are transient and self-healing (Sec. IX)."},
      {q:"Which immune cell drives Behcet syndrome?", lvl:1, opts:["The neutrophil activated by antineutrophil cytoplasmic antibodies", "The eosinophil infiltrating the myocardium and causing failure", "The Th17 cell", "The macrophage aggregating into a granuloma with giant cells"], a:2, r:"Abnormal Th17 cell response in the genetically predisposed (Sec. IX)."},
      {q:"Which Raynaud presentation should prompt a search for underlying disease?", lvl:4, opts:["Asymmetric and progressive involvement", "Symmetric involvement of all the fingers of both hands at once", "A benign non-progressive course over several winters in a young woman", "Colour change from red through white to blue during a cold exposure"], a:0, r:"Secondary Raynaud is **asymmetric, progressive** and follows an underlying arterial disease (Sec. X)."},
      {q:"Which disease appears both as a cause of secondary Raynaud and as a vasculitis in its own right?", lvl:3, opts:["Kawasaki disease, the mucocutaneous lymph node syndrome of children", "Buerger disease", "Granulomatosis with polyangiitis, formerly called Wegener granulomatosis", "Behcet syndrome, with its triad of ulcers and recurrent uveitis"], a:1, r:"Buerger disease is a medium vessel vasculitis and is listed among the causes of **secondary Raynaud** (Sec. V, X)."},
      {q:"Which condition is both a vasospastic disorder and a mimic of myocardial infarction?", lvl:3, opts:["Angiosarcoma of the ventricular wall with hemorrhagic infiltration", "Myocardial vessel vasospasm", "Eosinophilic granulomatosis with polyangiitis with cardiomyopathy", "Kawasaki disease with aneurysm of the coronary arterial tree"], a:1, r:"Myocardial vessel vasospasm **can be mistaken as myocardial infarction** (Sec. X)."},
      {q:"A pheochromocytoma causes vasospasm through which mediator?", lvl:3, opts:["Thyroid hormone acting on vascular smooth muscle sensitivity", "Catecholamines", "Autoantibodies of the kind seen in scleroderma patients", "Vascular endothelial growth factor released by tumor cells"], a:1, r:"**Endogenous: catecholamines, as in pheochromocytoma** {OT} (Sec. X)."},
      {q:"Which venous lesion is the direct consequence of hepatic cirrhosis?", lvl:3, opts:["Hemorrhoids, which bleed, thrombose and ulcerate at the anal margin", "Deep vein thrombosis of the calf with a positive Homan sign", "Esophageal varices", "Superior vena cava syndrome with cyanosis and respiratory distress"], a:2, r:"Esophageal varices are **usually secondary to portal hypertension** from cirrhosis (Sec. XI)."},
      {q:"Which two varicosities share the mechanism of raised intraluminal pressure but differ in site?", lvl:3, opts:["Superior and inferior vena caval syndromes of compression and thrombosis", "Primary and secondary lymphedema of congenital and acquired origin", "Simple and cavernous lymphangioma of the head and the axilla", "Esophageal varices and hemorrhoids"], a:3, r:"The table gives **esophageal varices** and **hemorrhoids** as complications of varicosity by site (Sec. XI)."},
      {q:"A postoperative patient has calf pain and swelling with a positive Homan sign. What must be excluded?", lvl:3, opts:["Coronary aneurysm with myocardial infarction and sudden cardiac death", "Crescentic glomerulonephritis from a pauci-immune small vessel vasculitis", "Pulmonary embolism", "Rupture of an esophageal varix with fatal haematemesis and shock"], a:2, r:"The complication of deep vein thrombosis is pulmonary embolism (Sec. XI)."},
      {q:"A woman has chronic non-pitting arm swelling and dimpled skin years after mastectomy. What is this?", lvl:3, opts:["Secondary lymphedema", "Primary lymphedema from agenesis of the lymphatic channels", "Acute lymphangitis caused by Group A streptococcal infection", "Varicose change from valve incompetence in the superficial veins"], a:0, r:"Secondary: tumors, surgery such as mastectomy, radiation, filariasis, scarring {OT}, with **peau d'orange** (Sec. XII)."},
      {q:"Which malignancy may arise in a chronically lymphedematous limb?", lvl:4, opts:["Kaposi sarcoma driven by human herpesvirus 8 infection", "Epithelioid hemangioendothelioma of intermediate malignancy", "Lymphangiosarcoma", "Glomus tumor arising from the smooth muscle of glomus bodies"], a:2, r:"Angiosarcoma **can arise after lymphedema**, and is then called **lymphangiosarcoma** (Sec. XV)."},
      {q:"Which pair of markers separates a lymphangioma from a hemangioma?", lvl:3, opts:["CD31 and von Willebrand factor, which mark the vascular endothelium", "Proteinase 3 and myeloperoxidase, the two target antigens of ANCA", "GNAQ and the TGF-beta pathway proteins of the ectasia syndromes", "VEGFR-3 and LYVE-1"], a:3, r:"Lymphangioma spaces are **VEGFR-3 positive and LYVE-1 positive** with no red cells {OT} (Sec. XIII)."},
      {q:"Which three syndromes are each tied to a specific vascular lesion?", lvl:4, opts:["Sturge-Weber to cystic hygroma, Turner to port wine stain, von Hippel-Lindau to glomus tumor", "Von Hippel-Lindau to port wine stain, Turner to capillary hemangioma, Sturge-Weber to pyogenic granuloma", "Sturge-Weber to port wine stain, von Hippel-Lindau to cavernous hemangioma, Turner to cystic hygroma", "Turner to spider telangiectasia, Sturge-Weber to hereditary hemorrhagic telangiectasia, von Hippel-Lindau to Kaposi sarcoma"], a:2, r:"Port wine stain and Sturge-Weber, cavernous hemangioma and von Hippel-Lindau, cystic hygroma and Turner (Sec. XIII)."},
      {q:"Which lesion would NOT be expected to regress spontaneously?", lvl:3, opts:["Juvenile or strawberry hemangioma in a child approaching seven years", "An oral ulcer of Behcet syndrome, which heals on its own in weeks", "A genital ulcer of Behcet syndrome, which is transient and self-healing", "Cavernous hemangioma"], a:3, r:"**Cavernous: deeper, non-regressing** (Sec. XIII)."},
      {q:"An AIDS patient has violaceous skin nodules. Which diagnosis is curable with antibiotics?", lvl:4, opts:["AIDS-associated Kaposi sarcoma, which is widespread in this group", "Bacillary angiomatosis", "Cutaneous angiosarcoma arising in irradiated and scarred skin", "Epithelioid hemangioendothelioma with twenty five percent mortality"], a:1, r:"Bacillary angiomatosis is **cleared by antibiotics**, which is why it must be told from Kaposi sarcoma (Sec. XIII)."},
      {q:"Which form of Kaposi sarcoma is seen in the lymph nodes of young children?", lvl:3, opts:["Endemic African", "Classic, in elderly men of Mediterranean or Eastern European origin", "Transplant associated, following long term immunosuppressive therapy", "AIDS-associated, the common malignancy of advanced HIV disease"], a:0, r:"**Endemic African: young children, aggressive**, and commonly seen in the lymph nodes (Sec. XIV)."},
      {q:"Which growth factor is increased in the pathogenesis of Kaposi sarcoma?", lvl:1, opts:["TGF-beta, whose pathway genes are mutated in Osler-Weber-Rendu", "Insulin-like growth factor 2, imprinted on the short arm of chromosome 11", "VEGF", "Platelet derived growth factor released by degranulating platelets"], a:2, r:"HHV-8 plus altered immunity, giving increased VEGF and endothelial cell proliferation (Sec. XIV)."},
      {q:"In the histology of Kaposi sarcoma, which pattern is described?", lvl:3, opts:["Large cavernous spaces separated by thin fibrous connective septa", "Spindle cells with slit-like vascular spaces containing red cells", "Dilated channels lined by endothelium that contain no red blood cells", "Granulomas composed of macrophages, eosinophils and giant cells"], a:1, r:"Figure No. 14 shows a proliferation of spindle cells with slit-like vascular spaces containing red blood cells (Sec. XIV)."},
      {q:"Which tumor is described as borderline in malignant potential?", lvl:1, opts:["Angiosarcoma, with a five year survival of only 10 to 30 percent", "Hemangioendothelioma", "Capillary hemangioma, the most common benign vascular tumor", "Glomangioma, a painful benign tumor beneath the fingernail"], a:1, r:"**Hemangioendothelioma: borderline, intermediate malignancy** (Sec. XIV)."},
      {q:"A liver tumor develops decades after occupational polyvinyl chloride exposure. What is it?", lvl:4, opts:["Cavernous hemangioma of the liver associated with von Hippel-Lindau", "Kaposi sarcoma of the visceral type in an immunosuppressed patient", "Epithelioid hemangioendothelioma, with a twenty five percent mortality", "Hepatic angiosarcoma"], a:3, r:"Hepatic angiosarcoma is linked to arsenic, thorotrast and polyvinyl chloride, with a **long latency** (Sec. XV)."},
      {q:"Which single mechanism links atherosclerosis, stent restenosis and saphenous vein graft failure?", lvl:4, opts:["Endothelial injury", "Immune complex deposition followed by activation of the complement system", "Infection with an opportunistic organism of the Mucor or Aspergillus group", "Autoantibody activation of neutrophils with release of proteolytic enzymes"], a:0, r:"**Key mechanism: endothelial injury** {OT}, and atherosclerosis is itself endothelial injury (Sec. XVI)."},
      {q:"Which complication of stenting is immediate rather than delayed?", lvl:3, opts:["Restenosis, which the trans places at six to twelve months after placement", "Intimal thickening from extracellular matrix laid down by smooth muscle", "Thrombosis", "Delayed healing, which is specific to the drug-eluting stent design"], a:2, r:"Complications: thrombosis, which is immediate, and restenosis at 6 to 12 months (Sec. XVI)."},
      {q:"Which figure in this trans is printed WITHOUT a figure number?", lvl:3, opts:["The vascular graft figure, captioned only as Figure No. (A) and (B)", "Figure No. 8, which shows fibrinoid necrosis of a medium artery", "Figure No. 14, which shows the spindle cells of Kaposi sarcoma", "Figure No. 16, which shows angiosarcoma of the skin in two panels"], a:0, r:"The graft figure is printed without a figure number, captioned only as **Figure No. (A)** and **(B)** (Sec. XVI, Source note)."},
      {q:"Which edition of Robbins and Cotran does this module cite?", lvl:1, opts:["The 11th edition, 2025, which Module 11.1 of the same block cites", "The 9th edition, which predates both of this block's two modules", "The 10th edition, 2020", "Both editions equally, with each fact attributed to one or the other"], a:2, r:"The book reference is Kumar, Abbas and Aster, Robbins and Cotran, 10th edition, 2020, while M11.1 cites the 11th (Sec. I, XVII)."},
      {q:"Which previous batch's trans is carried into this module?", lvl:1, opts:["Batch 2026, the batch that sat the examination two years earlier", "Batch 2030, whose trans had not yet been written at this point", "No previous batch trans was used anywhere in this module", "Batch 2028"], a:3, r:"References are Dr. Eclarin's discussion together with the Batch 2028 trans (Sec. I)."},
      {q:"Which structure gives the glomus tumor its name and its cell of origin?", lvl:3, opts:["The glomerulus of the kidney, whose basement membrane is attacked", "The glomus cell of the carotid body, which senses arterial oxygen", "The glomerular capillary tuft, from which the tumor arises directly", "The glomus body, a supporting structure with smooth muscle cells"], a:3, r:"It arises from smooth muscle cells of glomus bodies, which are supporting structures {OT} (Sec. XIII)."},
      {q:"Which vascular ectasia is fed by an arteriole and therefore pulsates?", lvl:3, opts:["Nevus flammeus, the flat birthmark of the head and the neck", "Hereditary hemorrhagic telangiectasia of the autosomal dominant type", "Port wine stain, which persists and suggests Sturge-Weber syndrome", "Spider telangiectasia"], a:3, r:"Central arteriole with radiating small vessels, often pulsatile, which **blanches with pressure** (Sec. XIII)."},
      {q:"Which combination correctly pairs a graft with its ten year patency?", lvl:3, opts:["Internal mammary artery over 90 percent, saphenous vein 50 percent", "Saphenous vein over 90 percent, internal mammary artery 50 percent", "Synthetic graft over 90 percent in vessels below eight millimetres", "Both arterial and venous conduits at about 50 percent at ten years"], a:0, r:"Saphenous vein 50% at 10 years; internal mammary artery over 90% and preferred (Sec. XVI)."},
      {q:"Which disease is treated with corticosteroids and anti-TNF therapy?", lvl:1, opts:["Kawasaki disease, treated with immunoglobulin together with aspirin", "Microscopic polyangiitis, treated with immunosuppression alone", "Primary Raynaud phenomenon, treated first by stopping smoking", "Giant cell arteritis"], a:3, r:"Treatment of giant cell arteritis is corticosteroids and anti-TNF therapy (Sec. III)."},
      {q:"Which vasculitis mechanism begins with complement activation after deposition?", lvl:3, opts:["ANCA-associated vasculitis, which is pauci-immune in the vessel wall", "Giant cell arteritis, a T cell mediated response to a wall antigen", "Infectious vasculitis caused by direct invasion of the vessel wall", "Immune complex vasculitis"], a:3, r:"Immune complex deposition, then complement activation, then neutrophil damage {OT} (Sec. VII)."},
      {q:"Which two conditions both show fibrinoid necrosis?", lvl:3, opts:["Giant cell arteritis and Takayasu arteritis of the large vessel group", "Capillary hemangioma and cavernous hemangioma of the skin and liver", "Primary and secondary Raynaud phenomenon of the digital arterioles", "Polyarteritis nodosa and microscopic polyangiitis"], a:3, r:"PAN shows **fibrinoid necrosis** and MPA shows **fibrinoid necrosis, leukocytoclastic vasculitis** (Sec. V, VIII)."}
    ]},
    {key:"cases", label:"Clinical Integration", items:[
      {q:"A 68 year old woman reports two months of right sided headache and scalp tenderness, with pain in the jaw when chewing. Her sedimentation rate is markedly raised. A 0.5 cm temporal artery biopsy is reported as normal. What is the correct interpretation?", lvl:4, opts:["The biopsy does not exclude giant cell arteritis", "Giant cell arteritis is excluded and no treatment is needed now", "The diagnosis is Takayasu arteritis, given her age and the findings", "A positive PR3-ANCA titer is now required to confirm the diagnosis"], a:0, r:"Biopsy should be 2 to 3 centimeters, and a negative biopsy does not exclude the disease because the lesions are patchy (Sec. III)."},
      {q:"A 34 year old woman has dizziness, visual blurring and absent radial pulses on both sides. Angiography shows narrowing of the aortic arch branches. What is the diagnosis?", lvl:3, opts:["Giant cell arteritis, which affects patients of fifty years and above", "Polyarteritis nodosa, which affects small and medium sized arteries", "Thromboangiitis obliterans of the tibial and radial vessels and nerves", "Takayasu arteritis"], a:3, r:"Granulomatous vasculitis of the aorta and its major branches under `50 years`, called **pulseless disease** (Sec. IV)."},
      {q:"A 28 year old man who smokes a pack a day has rest pain in both feet, migratory phlebitis and an ulcer on one toe. What is the underlying mechanism?", lvl:4, opts:["Tobacco hypersensitivity with an immune response", "Immune complex deposition of hepatitis B surface antigen and antibody", "A T cell mediated granulomatous reaction to an elastic lamina antigen", "Autoantibody activation of neutrophils in a pauci-immune pattern"], a:0, r:"Buerger disease: pathogenesis is tobacco hypersensitivity, immune response (Sec. V)."},
      {q:"A 40 year old with chronic hepatitis B develops hypertension, abdominal pain, bloody stools and a painful foot drop. Chest imaging is normal. What is the diagnosis?", lvl:4, opts:["Granulomatosis with polyangiitis, which involves the respiratory tract", "Microscopic polyangiitis, which gives hemoptysis and pulmonary capillaritis", "Polyarteritis nodosa", "Eosinophilic granulomatosis with polyangiitis in an asthmatic patient"], a:2, r:"PAN is one third linked to hepatitis B, **spares the lungs**, and gives hypertension, abdominal pain, bloody stools, neuritis (Sec. V)."},
      {q:"A biopsy from the patient above shows one segment of a muscular artery replaced by smudgy pink material while the next segment is intact. What does this demonstrate?", lvl:4, opts:["A granuloma containing macrophages, eosinophils and giant cells", "Leukocytoclastic debris from neutrophils that have broken up", "Intimal thickening from matrix laid down by smooth muscle cells", "Segmental fibrinoid necrosis"], a:3, r:"PAN is **segmental**, which is why one part can be necrotic while the next looks normal, with **fibrinoid necrosis** (Sec. V)."},
      {q:"A 3 year old has 6 days of fever, red cracked lips, bilateral conjunctival injection, a trunk rash and one enlarged cervical node. What treatment prevents the main complication?", lvl:4, opts:["Intravenous immunoglobulin plus aspirin", "Corticosteroids combined with anti-tumor necrosis factor therapy", "Cyclophosphamide with steroids and prolonged anti-B cell therapy", "Prompt placement of a drug-eluting coronary stent in both vessels"], a:0, r:"Kawasaki disease is treated with **IV immunoglobulin plus aspirin**, preventing the `20%` progression to coronary disease (Sec. VI)."},
      {q:"A 55 year old has nasal crusting with septal ulceration, two cavitating lung nodules and red cell casts in the urine. Which antibody is expected?", lvl:4, opts:["MPO-ANCA, which goes instead with microscopic polyangiitis", "Anti-glomerular basement membrane antibody of Goodpasture disease", "PR3-ANCA", "Antibody to hepatitis B surface antigen in an immune complex"], a:2, r:"GPA is **PR3-ANCA positive in 95%**, with the triad of respiratory granulomas, necrotizing vasculitis and glomerulonephritis (Sec. VII, VIII)."},
      {q:"If the patient above is left untreated, what outcome does the trans predict?", lvl:3, opts:["Spontaneous remission in the majority over several months", "A five year survival of 10 to 30 percent after widespread spread", "Death within 1 year in 80 percent of patients", "Progression to coronary aneurysm in about one fifth of patients"], a:2, r:"**Untreated: fatal in 1 year in 80%** (Sec. VIII)."},
      {q:"A 48 year old has hemoptysis and hematuria with palpable purpura. Biopsy shows necrotizing small vessel vasculitis with nuclear dust and no granulomas, and all lesions look the same age. What is the diagnosis?", lvl:4, opts:["Granulomatosis with polyangiitis with respiratory tract granulomas", "Microscopic polyangiitis", "Polyarteritis nodosa, where lesions of different ages coexist", "Eosinophilic granulomatosis with polyangiitis with asthma and eosinophilia"], a:1, r:"MPA: necrotizing small vessel vasculitis, no granulomas, lesions all the same age, with **leukocytoclastic** change {OT} (Sec. VII, VIII)."},
      {q:"A 30 year old Turkish man has recurrent painful mouth ulcers, scrotal ulcers and two episodes of red painful eye, each resolving by itself. What is the diagnosis?", lvl:3, opts:["Granulomatosis with polyangiitis with sinus and nasal ulceration", "Kawasaki disease with oral erythema and conjunctival injection", "Behcet syndrome", "Thromboangiitis obliterans with claudication and skin ulceration"], a:2, r:"The Behcet triad is oral ulcers, genital ulcers, uveitis, transient and self-healing, and it is common in Turkish people {OT} (Sec. IX)."},
      {q:"A 22 year old woman notes that all her fingers turn white then blue then red in cold weather, symmetrically, over three winters, with no other symptoms. What is the likely diagnosis and cause?", lvl:4, opts:["Primary Raynaud phenomenon from smooth muscle hyperreactivity", "Secondary Raynaud phenomenon from underlying systemic sclerosis", "Thromboangiitis obliterans with early digital ischemic change", "Myocardial vessel vasospasm presenting in a peripheral distribution"], a:0, r:"Primary Raynaud is **symmetric, benign, non-progressive**, idiopathic, due to smooth muscle cell hyperreactivity {OT} (Sec. X)."},
      {q:"A 45 year old man with known scleroderma has asymmetric, worsening digital colour change with an ulcerating fingertip. How should this be classified?", lvl:3, opts:["Primary Raynaud phenomenon of the symmetric non-progressive type", "Secondary Raynaud phenomenon", "Cardiac Raynaud, the prolonged vasospasm of twenty to thirty minutes", "Buerger disease, since the lesion has gone on to ulcerate"], a:1, r:"Secondary Raynaud is **asymmetric, progressive**, and follows underlying arterial disease like SLE, scleroderma, Buerger, atherosclerosis (Sec. X)."},
      {q:"A 50 year old cocaine user has crushing chest pain with ST elevation that resolves within 20 minutes, and his coronary arteries are angiographically normal. What happened?", lvl:4, opts:["Kawasaki disease with a coronary aneurysm that has since thrombosed", "Eosinophilic granulomatosis with polyangiitis affecting the myocardium", "Angiosarcoma of the ventricular wall presenting with ischemic pain", "Myocardial vessel vasospasm, the cardiac Raynaud pattern"], a:3, r:"Cardiac Raynaud: prolonged, 20 to 30 minutes, with **cocaine** as an **exogenous** trigger {OT} (Sec. X)."},
      {q:"A patient with alcoholic cirrhosis vomits a large volume of fresh blood. Trace the chain of events that produced the bleeding.", lvl:4, opts:["Valve incompetence, raised venous pressure, stasis, then ulceration", "Lymphatic obstruction, raised hydrostatic pressure, then chylous rupture", "Cirrhosis, scarring, disturbed flow, portal hypertension, then varix rupture", "Endothelial injury, smooth muscle recruitment, then intimal thickening"], a:2, r:"Portal hypertension due to an increase in pressure inside the hepatic vessel because of cirrhosis… leading to scarring and eventually a disturbance in blood flow (Sec. XI)."},
      {q:"A patient immobilized after hip surgery develops sudden breathlessness and collapses. What is the most likely sequence?", lvl:4, opts:["Esophageal varix rupture, then hypovolaemic shock and collapse", "Coronary vasospasm, then infarction of the anterior ventricular wall", "Deep vein thrombosis of the leg, then pulmonary embolism", "Superior vena caval obstruction, then cyanosis and respiratory distress"], a:2, r:"Immobilization causes DVT, over `90%` in the deep leg veins, whose complication is pulmonary embolism, giving sudden death (Sec. XI)."},
      {q:"A patient with lung cancer develops facial swelling, neck vein distension and cyanosis. What is the mechanism?", lvl:3, opts:["Compression of the superior vena cava by the tumor", "Invasion of the inferior vena cava by the tumor, giving leg edema", "Lymphatic obstruction with raised hydrostatic pressure and fibrosis", "Thrombosis of the dural venous sinuses from hypercoagulability"], a:0, r:"SVC syndrome: compression by lung cancer or lymphoma, with venous dilation of head, neck and arms; cyanosis; respiratory distress (Sec. XI)."},
      {q:"A child has a soft fluctuant swelling in the left posterior triangle of the neck, present since birth. Which syndrome should be considered?", lvl:3, opts:["Sturge-Weber syndrome from a GNAQ gain-of-function mutation", "Von Hippel-Lindau disease with its cavernous vascular lesions", "Turner syndrome", "Osler-Weber-Rendu disease with autosomal dominant telangiectasia"], a:2, r:"Cavernous lymphangioma, cystic hygroma… associated with Turner syndrome, usually found in the neck or axilla of children {OT} (Sec. XIII)."},
      {q:"A pregnant woman develops a rapidly growing red lesion on the gum that bleeds whenever she brushes. What is the diagnosis?", lvl:3, opts:["Glomus tumor, which is painful and lies beneath the nail bed", "Pyogenic granuloma", "Capillary hemangioma, the most common hemangioma of mucosa", "Kaposi sarcoma in its earliest patch stage of development"], a:1, r:"Pyogenic granuloma: rapid-growing, bleeds, may occur in pregnancy, presenting with **bloody gums** (Sec. XIII)."},
      {q:"A child has a flat purple lesion over one side of the face that has not faded by school age, with seizures. What is the probable diagnosis and genetic basis?", lvl:4, opts:["Osler-Weber-Rendu disease from a TGF-beta pathway gene mutation", "Von Hippel-Lindau disease from loss of a tumor suppressor gene", "Turner syndrome from loss of one of the two X chromosomes", "Sturge-Weber syndrome from a GNAQ gain-of-function mutation"], a:3, r:"A port wine stain persists over time, with **possible Sturge-Weber syndrome**, from a GNAQ gain-of-function mutation {OT} (Sec. XIII)."},
      {q:"A man with recurrent epistaxis and gastrointestinal bleeding has small red lesions on the lips and tongue, and his father and sister are similarly affected. What is the diagnosis?", lvl:3, opts:["Spider telangiectasia from hyperestrogenism in liver disease", "Hereditary hemorrhagic telangiectasia", "Nevus flammeus, the most common vascular ectasia of the head", "Bacillary angiomatosis caused by Bartonella in an immunosuppressed host"], a:1, r:"Hereditary hemorrhagic telangiectasia, Osler-Weber-Rendu: autosomal dominant, causes bleeding, with TGF-beta pathway gene mutations {OT} (Sec. XIII)."},
      {q:"A renal transplant recipient on tacrolimus develops violaceous plaques on the legs and a gastric lesion at endoscopy. Which agent is responsible?", lvl:3, opts:["Bartonella henselae, which would respond rapidly to antibiotics", "HHV-8", "Hepatitis B virus through surface antigen and antibody complexes", "Polyvinyl chloride through many years of occupational exposure"], a:1, r:"Transplant associated Kaposi sarcoma: aggressive, visceral, caused by **HHV-8** (Sec. XIV)."},
      {q:"A woman treated with radiation for breast cancer develops an expanding bruise-like plaque on the irradiated skin, which biopsy shows to be CD31 positive. What is the diagnosis?", lvl:4, opts:["Cutaneous angiosarcoma", "Kaposi sarcoma in the plaque stage of its progression", "Bacillary angiomatosis, which clears completely with antibiotics", "Cavernous hemangioma, which does not regress with time"], a:0, r:"Angiosarcoma is induced by radiation, identified by **CD31** and **von Willebrand factor** (Sec. XV)."},
      {q:"A patient has a coronary stent placed and stops dual therapy early. Nine months later angiography shows the stented segment narrowed by pale tissue. What is the process?", lvl:4, opts:["Immediate stent thrombosis occurring in the first hours after placement", "Fibrinoid necrosis of the stented segment from immune complex deposition", "Granulomatous inflammation with giant cells around the stent struts", "Intimal thickening after endothelial injury and smooth muscle recruitment"], a:3, r:"Stent injury recruits smooth muscle to the intima, with **matrix deposition** and **intimal thickening**, giving **restenosis at 6 to 12 months** (Sec. XVI)."},
      {q:"A surgeon planning a coronary bypass must choose between a saphenous vein and the internal mammary artery. Which should be chosen and why?", lvl:4, opts:["The saphenous vein, because it is longer and easier to harvest", "Either conduit, because their ten year patency rates are equal", "A synthetic graft, because it avoids any native tissue injury", "The mammary artery, because it is built for arterial pressure"], a:3, r:"Internal mammary artery: over 90% patent at 10 years, and preferred, while the vein is a thin-walled capacitance vessel at `50%` (Sec. XVI)."},
      {q:"A patient with AIDS has red papular skin lesions. A silver stain of the biopsy shows clusters of small bacilli among proliferating capillaries. What should be done?", lvl:4, opts:["Give antibiotics, since this is bacillary angiomatosis", "Begin chemotherapy for AIDS-associated Kaposi sarcoma", "Excise widely, since this is an early cutaneous angiosarcoma", "Start corticosteroids and anti-TNF therapy for a vasculitis"], a:0, r:"Figure No. 13 shows **bacillary angiomatosis**, caused by **Bartonella**, with lesions **cleared by antibiotics** (Sec. XIII)."}
    ]}
  ],
  match: [
      {key:"m1", label:"Match the vasculitis to its patient", pairs:[
        ["Patients 50 years and older, temporal and ophthalmic arteries","Giant cell temporal arteritis"],
        ["Patients under 50 years, aorta and its major branches","Takayasu arteritis"],
        ["Young male smokers under 35 years","Thromboangiitis obliterans"],
        ["Children under 5 years with fever and rash","Kawasaki disease"],
        ["Young adults with hepatitis B and spared lungs","Polyarteritis nodosa"]
      ]},
      {key:"m2", label:"Match the antibody to its disease", pairs:[
        ["PR3-ANCA, cytoplasmic, positive in 95 percent","Granulomatosis with polyangiitis"],
        ["MPO-ANCA, perinuclear, with no granulomas","Microscopic polyangiitis"],
        ["MPO-ANCA, perinuclear, in 40 to 60 percent with asthma","Eosinophilic granulomatosis with polyangiitis"],
        ["Antibody to glomerular basement membrane with lung disease","Goodpasture"],
        ["IgA deposition giving purpura","Henoch-Schonlein"]
      ]},
      {key:"m3", label:"Match the syndrome to its vascular lesion", pairs:[
        ["Gain-of-function GNAQ mutation with a persistent port wine stain","Sturge-Weber syndrome"],
        ["Deeper non-regressing hemangioma","Von Hippel-Lindau"],
        ["Cystic hygroma of the neck or axilla","Turner syndrome"],
        ["Autosomal dominant bleeding with TGF-beta pathway mutations","Osler-Weber-Rendu"],
        ["Congenital lymphatic hypoplasia or agenesis","Milroy disease"]
      ]},
      {key:"m4", label:"Match the tumor to its defining feature", pairs:[
        ["Painful tumor under the fingernail from glomus body smooth muscle","Glomus tumor"],
        ["Bartonella infection in AIDS that clears with antibiotics","Bacillary angiomatosis"],
        ["HHV-8 driven, progressing from patch to plaque to nodule","Kaposi sarcoma"],
        ["Malignant endothelial tumor marked by CD31 and von Willebrand factor","Angiosarcoma"],
        ["Rapid-growing lesion that bleeds from the gums in pregnancy","Pyogenic granuloma"]
      ]},
      {key:"m5", label:"Match the vascular intervention fact to its number", pairs:[
        ["Patency of an autologous saphenous vein graft at 10 years","50 percent"],
        ["Patency of an internal mammary artery graft at 10 years","Over 90 percent"],
        ["Diameter below which synthetic grafts fail","8 millimetres"],
        ["Interval at which stent restenosis appears","6 to 12 months"],
        ["Five year survival in angiosarcoma","10 to 30 percent"]
      ]}
  ],
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m11.2", value:{title:"M11.2 Summary Tables", tables:[
  {title:"Vasculitis at a glance", caption:"Extent, mechanism and classification.", head:["Question","Answer"], rows:[
    ["What is vasculitis","Inflammation of the vascular wall"],
    ["How much of the wall","Transmural, through the thickness of the vessel, or confined to the inner portion of the mucosa"],
    ["How much of the body","Systemic, or limited to a single organ"],
    ["Systemic features","Fever, myalgias, arthralgias, malaise"],
    ["Two mechanisms","Direct invasion by infectious pathogens, and immune-mediated injury that activates complement"],
    ["Infectious organisms","Pseudomonas, Aspergillus, Mucor"],
    ["Infectious complications","Mycotic aneurysms, thrombosis, infarction"],
    ["Basis of classification for noninfectious disease","Vessel size"],
    ["Immune mechanisms","Immune complexes, ANCAs, anti-endothelial cell antibodies, autoreactive T cells"]
  ]},
  {title:"The 2012 Revised Chapel Hill nomenclature", caption:"Every category with the diseases placed in it.", head:["Category","Diseases"], rows:[
    ["Large vessel","Takayasu arteritis, giant cell or temporal arteritis"],
    ["Medium vessel","Polyarteritis nodosa, Kawasaki disease"],
    ["Small vessel, ANCA-associated","Microscopic polyangiitis, granulomatosis with polyangiitis, eosinophilic granulomatosis with polyangiitis"],
    ["Small vessel, immune complex","Anti-GBM disease, cryoglobulinemic vasculitis, IgA vasculitis of Henoch-Schonlein, hypocomplementemic urticarial vasculitis"],
    ["Variable vessel","Behcet syndrome, Cogan syndrome"],
    ["Single organ","Cutaneous leukocytoclastic angiitis, cutaneous arteritis, primary CNS vasculitis, isolated aortitis"],
    ["With systemic disease","Lupus vasculitis, rheumatoid vasculitis, sarcoid vasculitis"],
    ["Probable etiology","Hepatitis C associated cryoglobulinemic vasculitis, hepatitis B associated vasculitis, syphilis associated aortitis, drug associated vasculitis"]
  ]},
  {title:"ANCA types", caption:"Antigen, pattern and disease.", head:["Antibody","Pattern","Disease"], rows:[
    ["PR3-ANCA","Cytoplasmic, c-ANCA","Granulomatosis with polyangiitis, positive in 95 percent"],
    ["MPO-ANCA","Perinuclear, p-ANCA","Microscopic polyangiitis, and eosinophilic granulomatosis with polyangiitis in 40 to 60 percent"]
  ]},
  {title:"Giant cell against Takayasu arteritis", caption:"The two large vessel vasculitides.", head:["Feature","Giant cell temporal arteritis","Takayasu arteritis"], rows:[
    ["Age","50 years and older","Under 50 years"],
    ["Vessels","Temporal and ophthalmic arteries","Aorta and its major branches"],
    ["Inflammation","Granulomatous, with giant cells in 75 percent","Granulomatous"],
    ["Classic sign","Headache, facial pain, jaw claudication, diplopia progressing to blindness","Weak upper extremity pulses, hence pulseless disease"],
    ["Other features","Pathognomonic giant cells, intimal thickening, fragmentation of the internal elastic lamina","Ocular disturbances, neurologic deficits"],
    ["Diagnosis","Biopsy of 2 to 3 centimeters, with a negative result not excluding the disease because lesions are patchy","Angiography of the aortic branches"],
    ["Treatment","Corticosteroids, anti-TNF","Not specified in the trans"]
  ]},
  {title:"The three medium vessel vasculitides", caption:"Patient, mechanism and morphology.", head:["Disease","Patient","Mechanism","Key morphology and clinical"], rows:[
    ["Thromboangiitis obliterans, Buerger","Young male smokers under 35","Tobacco hypersensitivity with an immune response","Inflammation, thrombosis, microabscesses and fibrosis of vessels, veins and nerves. Raynaud, claudication, phlebitis, severe pain, ulcers to gangrene"],
    ["Polyarteritis nodosa","Young adults","Immune complex, one third linked to hepatitis B surface antigen and antibody","Segmental necrotizing inflammation, aneurysms, thrombosis, fibrinoid necrosis. Spares the lungs. Lesions of different ages. Hypertension, abdominal pain, bloody stools, myalgias, neuritis"],
    ["Kawasaki disease","Children under 5","Viral infection with an immune response","Resembles PAN with less necrosis, possible aneurysms. Lesions all the same stage. Conjunctivitis, oral erythema, rash, lymphadenopathy. Coronary aneurysm in 20 percent untreated. IV immunoglobulin plus aspirin"]
  ]},
  {title:"Immune complex against ANCA-associated small vessel vasculitis", caption:"The two small vessel groups.", head:["Feature","Immune complex","ANCA-associated"], rows:[
    ["Mechanism","Complex deposition, complement activation, then neutrophil damage","Autoantibodies activate neutrophils, which then damage the vessel"],
    ["Deposits in the lesion","Present, and they are the whole mechanism","Absent, which is what pauci-immune means"],
    ["Immunofluorescence","Positive","Negative"],
    ["Examples","Drug hypersensitivity to penicillin or streptokinase, hepatitis B in PAN, lupus, rheumatoid arthritis, IgA vasculitis, cryoglobulinemia, anti-GBM disease","Granulomatosis with polyangiitis, microscopic polyangiitis, eosinophilic granulomatosis with polyangiitis"],
    ["Monitoring","Not specified in the trans","ANCA titers track disease activity and are used to monitor treatment"]
  ]},
  {title:"Table No. 2 reproduced: the three ANCA vasculitides", caption:"Antibody, granulomas and the defining clinical picture.", head:["Disease","Antibody","Granulomas","Clinical"], rows:[
    ["Granulomatosis with polyangiitis, formerly Wegener","PR3-ANCA, cytoplasmic, in 95 percent","Necrotizing granulomas of upper and lower respiratory tract","Triad of respiratory granulomas, necrotizing vasculitis and glomerulonephritis. Sinus and nasal ulcers, lung nodules, renal disease, pneumonitis, rash, fever. Untreated, fatal in 1 year in 80 percent. Steroids, cyclophosphamide, anti-TNF, anti-B cell therapy"],
    ["Microscopic polyangiitis","MPO-ANCA, perinuclear","None","Necrotizing vasculitis of capillaries, arterioles and venules with glomerulonephritis and pulmonary capillaritis. Fibrinoid necrosis, leukocytoclastic change, lesions all the same age. Hemoptysis, hematuria, bowel pain, muscle weakness, purpura. Immunosuppression"],
    ["Eosinophilic granulomatosis with polyangiitis, Churg-Strauss","MPO-ANCA, perinuclear, in 40 to 60 percent","Granulomas with eosinophils","Asthma, allergic rhinitis, eosinophilia. Purpura, GI bleeding, renal disease. Cardiomyopathy from eosinophil infiltration of cardiac muscle is the major cause of death"]
  ]},
  {title:"Behcet syndrome", caption:"The variable vessel vasculitis.", head:["Feature","Detail"], rows:[
    ["Vessels","Veins and arteries, hence variable vessel"],
    ["Triad","Oral ulcers, genital ulcers, uveitis, all transient and self-healing"],
    ["Other involvement","Skin lesions, arthritis, CNS, GI and cardiovascular, with aneurysm and thrombosis"],
    ["Population","European countries, Turkish people. Not common in the Philippines"],
    ["Cause","Abnormal Th17 cell response in the genetically predisposed"],
    ["Onset and severity","Around 30 years, more severe in males"],
    ["Pitfall","Can be mistaken for a sexually transmitted disease"]
  ]},
  {title:"Primary against secondary Raynaud phenomenon", caption:"Same colour change, different meaning.", head:["Feature","Primary","Secondary"], rows:[
    ["Frequency","3 to 5 percent of the population, young females","Follows an underlying disease, with 10 percent having one"],
    ["Pattern","Symmetric, benign, non-progressive","Asymmetric, progressive"],
    ["Cause","Idiopathic, smooth muscle cell hyperreactivity","Underlying arterial disease such as lupus, scleroderma, Buerger, atherosclerosis"],
    ["Consequence","Skin or muscle atrophy, rarely ulcers or gangrene","May precede immune-mediated vasculitis"],
    ["Common feature","Colour change red to white to blue, in fingers, toes, nose, earlobes and lips, triggered by cold or emotion. Treatment starts with stopping smoking","Same"]
  ]},
  {title:"Myocardial vessel vasospasm", caption:"Triggers and consequences.", head:["Item","Detail"], rows:[
    ["Pitfall","Can be mistaken for myocardial infarction"],
    ["Consequence of excessive constriction","Ischemia, infarction, sudden death. Usually only temporary"],
    ["Cardiac Raynaud","Prolonged vasospasm of 20 to 30 minutes, giving myocardial infarction or sudden death"],
    ["Endogenous trigger","Catecholamines, as in pheochromocytoma, and emotional stress"],
    ["Exogenous trigger","Cocaine, phenylephrine, epinephrine"],
    ["Endocrine trigger","Thyrotoxicosis, through increased catecholamine sensitivity"],
    ["Autoimmune trigger","Autoantibodies in scleroderma"]
  ]},
  {title:"Venous disorders", caption:"Varicosity, thrombosis and caval obstruction.", head:["Disorder","Cause","Consequence"], rows:[
    ["Varicose veins","Increased intraluminal pressure with valve incompetence, in superficial leg veins. Risk from obesity, pregnancy, family history","Stasis, congestion, edema, pain, thrombosis, then dermatitis, ulceration, poor healing, infection"],
    ["Esophageal varices","Portal hypertension from cirrhosis caused by alcoholism or hepatitis, with scarring that disturbs blood flow","Rupture with fatal hemorrhage"],
    ["Hemorrhoids","Varicosity of the anal venous plexus","Bleeding, thrombosis, ulceration"],
    ["Deep vein thrombosis","Immobilization, surgery, congestive heart failure, pregnancy, oral contraceptives, obesity, cancer as Trousseau syndrome, hypercoagulability","Over 90 percent in deep leg veins. Often silent, or pain, swelling, positive Homan sign. Pulmonary embolism with sudden death or pulmonary hypertension"],
    ["Superior vena cava syndrome","Compression by lung cancer or lymphoma","Venous dilation of head, neck and arms, cyanosis, respiratory distress"],
    ["Inferior vena cava syndrome","Renal cell or hepatocellular carcinoma, or thrombosis","Leg edema, collateral vein dilation, proteinuria"]
  ]},
  {title:"Lymphatic disorders", caption:"Lymphangitis and lymphedema.", head:["Feature","Lymphangitis","Lymphedema"], rows:[
    ["Nature","Acute inflammation, usually Group A streptococcus","Interstitial fluid accumulation from impaired drainage"],
    ["Pathology","Dilated lymphatics filled with an exudate of neutrophils and monocytes","Raised hydrostatic pressure in the lymphatics distal to the obstruction, then chronic swelling and fibrosis"],
    ["Causes","Streptococcal infection with decreased circulation in the affected area","Primary congenital Milroy disease from lymphatic hypoplasia or agenesis. Secondary from tumors, surgery such as mastectomy, radiation, filariasis, scarring"],
    ["Clinical","Red painful streaks, tender lymph nodes","Peau d orange skin, ulceration, chylous effusions in abdomen, thorax and pericardium"],
    ["Progression","Cellulitis, abscess, bacteremia, sepsis","Fibrosis, and in the long term angiosarcoma as lymphangiosarcoma"]
  ]},
  {title:"Table No. 3 reproduced: classification of vascular tumors", caption:"Benign, intermediate and malignant.", head:["Grade","Entities"], rows:[
    ["Benign neoplasms, developmental and acquired conditions","Hemangioma in capillary, cavernous and pyogenic granuloma forms. Lymphangioma in simple or capillary and cavernous or cystic hygroma forms. Glomus tumor. Vascular ectasias as nevus flammeus, spider telangiectasia or arterial spider, and hereditary hemorrhagic telangiectasia of Rendu-Osler-Weber disease. Reactive vascular proliferations as bacillary angiomatosis"],
    ["Intermediate-grade neoplasms","Kaposi sarcoma, hemangioendothelioma"],
    ["Malignant neoplasms","Angiosarcoma"]
  ]},
  {title:"The vascular ectasias", caption:"Four lesions, four defining features.", head:["Lesion","Feature"], rows:[
    ["Nevus flammeus, the birthmark","Most common vascular ectasia. Light pink to deep purple flat lesion on the head or neck"],
    ["Port wine stain","Persists over time, with possible Sturge-Weber syndrome from a gain-of-function GNAQ mutation"],
    ["Spider telangiectasia, arterial spider","Hyperestrogenism. Central arteriole with radiating small vessels, often pulsatile, on face, neck and chest. Blanches with pressure"],
    ["Hereditary hemorrhagic telangiectasia, Osler-Weber-Rendu","Autosomal dominant, causes bleeding, from mutations in TGF-beta pathway genes"]
  ]},
  {title:"Hemangiomas and lymphangiomas", caption:"Type, site and association.", head:["Tumor","Site and behaviour","Association"], rows:[
    ["Capillary hemangioma","Skin, mucosa, liver. Most common type","None given"],
    ["Juvenile or strawberry hemangioma","Common, regresses by age 7","None given"],
    ["Cavernous hemangioma","Deeper, non-regressing","Von Hippel-Lindau"],
    ["Pyogenic granuloma","Rapid-growing, bleeds, bloody gums, may occur in pregnancy","None given"],
    ["Simple or capillary lymphangioma","Slightly elevated, sometimes pedunculated, head and neck. VEGFR-3 and LYVE-1 positive with no red cells","None given"],
    ["Cavernous lymphangioma, cystic hygroma","Large, in the neck or axilla of children","Turner syndrome"],
    ["Glomus tumor, glomangioma","Painful tumor under the fingernails, from smooth muscle cells of glomus bodies","None given"],
    ["Bacillary angiomatosis","Red papules or nodules with vascular proliferation, cleared by antibiotics","Bartonella henselae or quintana in AIDS and the immunocompromised"]
  ]},
  {title:"The four clinical forms of Kaposi sarcoma", caption:"One virus, four patient groups.", head:["Form","Patients","Behaviour"], rows:[
    ["Classic","Elderly men of Mediterranean or Eastern European origin","Localized lesion"],
    ["Endemic African","Young children","Aggressive, commonly in the lymph nodes"],
    ["Transplant associated","Patients under immunosuppression","Aggressive, visceral"],
    ["AIDS-associated","Patients with HIV","Common HIV malignancy, widespread"]
  ]},
  {title:"Angiosarcoma", caption:"Sites, risks and outcome.", head:["Item","Detail"], rows:[
    ["Nature","Malignant endothelial neoplasm, from highly differentiated tumors resembling hemangiomas to profoundly anaplastic lesions"],
    ["Patients and sites","Older adults. Skin, soft tissue, breast, liver"],
    ["Risks","Lymphedema including post-mastectomy, when it is called lymphangiosarcoma. Radiation. Rarely foreign materials such as prosthetic devices. Toxins such as arsenic and polyvinyl chloride"],
    ["Hepatic form","Arsenic as a pesticide, thorotrast as an X-ray contrast medium, polyvinyl chloride. Long latency. Locally invasive, metastasizes easily, about 30 percent five year survival"],
    ["Cutaneous form","Small red papules or nodules, advancing to large fleshy masses with blurred margins. Necrosis and hemorrhage are common"],
    ["Microscopy","Plump atypical endothelial cells through to undifferentiated tumors, with proliferation of spindle-like cells forming vascular channels"],
    ["Markers","CD31 and von Willebrand factor"],
    ["Prognosis","Aggressive, poor, with 10 to 30 percent five year survival"]
  ]},
  {title:"Von Willebrand factor", caption:"Two functions, one marker.", head:["Function","Mechanism"], rows:[
    ["Platelet adhesion","Binds exposed subendothelial collagen to platelet GPIb receptors, helping platelets adhere to damaged blood vessels"],
    ["Factor VIII stabilization","Binds and stabilizes coagulation factor VIII in circulation, protecting it from degradation"],
    ["Diagnostic use","An endothelial product, so with CD31 it proves the endothelial origin of an angiosarcoma"]
  ]},
  {title:"Pathology of vascular intervention", caption:"Stents and grafts.", head:["Item","Detail"], rows:[
    ["Key mechanism","Endothelial injury, the same mechanism as atherosclerosis"],
    ["Sequence after stenting","Endothelial injury, recruitment of smooth muscle cells from the media to the intima, extracellular matrix deposition, then intimal thickening with narrowing"],
    ["Benefit of a stent with angioplasty","Prevents dissection and spasm"],
    ["Complications","Thrombosis, which is immediate, and restenosis at 6 to 12 months"],
    ["Drug-eluting stents","Decrease restenosis but delay healing, so prolonged anticoagulation is needed"],
    ["Synthetic grafts","Work for large arteries, fail in small vessels under 8 millimetres"],
    ["Autologous saphenous vein","50 percent patent at 10 years, prone to thrombosis and atherosclerosis"],
    ["Internal mammary artery","Over 90 percent patent at 10 years, and preferred"]
  ]},
  {title:"Numbers to remember", caption:"Every figure quoted in this module.", head:["Number","What it refers to"], rows:[
    ["50 years and older","Age in giant cell temporal arteritis"],
    ["Under 50 years","Age in Takayasu arteritis, the distinguishing feature"],
    ["75 percent","Giant cells present in giant cell arteritis, the pathognomonic sign"],
    ["2 to 3 centimeters","Length of temporal artery biopsy"],
    ["Under 35 years","Age in thromboangiitis obliterans"],
    ["One third","Polyarteritis nodosa cases linked to chronic hepatitis B"],
    ["Under 5 years","Age in Kawasaki disease"],
    ["20 percent","Untreated Kawasaki disease progressing to coronary disease"],
    ["95 percent","PR3-ANCA positivity in granulomatosis with polyangiitis"],
    ["40 to 60 percent","MPO-ANCA positivity in eosinophilic granulomatosis with polyangiitis"],
    ["80 percent","Death within 1 year in untreated granulomatosis with polyangiitis, and also the 5 year survival once treated"],
    ["Around 30 years","Onset of Behcet syndrome"],
    ["3 to 5 percent","Population frequency of primary Raynaud phenomenon"],
    ["10 percent","Secondary Raynaud patients with an underlying disease"],
    ["20 to 30 minutes","Duration of the prolonged vasospasm of cardiac Raynaud"],
    ["Over 90 percent","Deep vein thrombosis occurring in the deep leg veins, and also internal mammary graft patency at 10 years"],
    ["Age 7","Age by which juvenile strawberry hemangioma regresses"],
    ["25 percent","Mortality of the epithelioid variant of hemangioendothelioma"],
    ["10 to 30 percent","Five year survival in angiosarcoma overall"],
    ["About 30 percent","Five year survival in hepatic angiosarcoma"],
    ["6 to 12 months","Interval to stent restenosis"],
    ["8 millimetres","Diameter below which synthetic grafts fail"],
    ["50 percent","Saphenous vein graft patency at 10 years"]
  ]},
  {title:"Commonly confused", caption:"Pairs that are easy to swap.", head:["Pair","How to tell them apart"], rows:[
    ["Giant cell against Takayasu arteritis","Both granulomatous large vessel disease. Giant cell is 50 and over in the temporal and ophthalmic arteries. Takayasu is under 50 in the aorta and its branches"],
    ["Polyarteritis nodosa against Kawasaki disease","Both medium vessel. PAN is in young adults with lesions of different ages and spares the lungs. Kawasaki is in children under 5 with lesions all of the same stage and coronary aneurysms"],
    ["PR3-ANCA against MPO-ANCA","PR3 is cytoplasmic, c-ANCA, with granulomatosis with polyangiitis. MPO is perinuclear, p-ANCA, with microscopic polyangiitis and Churg-Strauss"],
    ["Granulomatosis with polyangiitis against microscopic polyangiitis","Both small vessel and pauci-immune. GPA has necrotizing respiratory granulomas. MPA has none"],
    ["Immune complex against ANCA-associated vasculitis","Immune complex lesions contain deposits and complement. ANCA lesions are pauci-immune, with no demonstrable deposits"],
    ["Primary against secondary Raynaud","Primary is symmetric, benign and idiopathic. Secondary is asymmetric, progressive and follows arterial disease"],
    ["Thrombophlebitis against phlebothrombosis","They are interchangeable terms for the same thing"],
    ["Lymphangitis against lymphedema","Lymphangitis is acute inflammation with red streaks. Lymphedema is chronic fluid accumulation with peau d orange skin"],
    ["Capillary against cavernous hemangioma","Capillary is the most common and superficial. Cavernous is deeper, does not regress and goes with von Hippel-Lindau"],
    ["Hemangioma against lymphangioma","Hemangioma channels contain red cells. Lymphangioma channels do not, and are VEGFR-3 and LYVE-1 positive"],
    ["Cystic hygroma against port wine stain","Cystic hygroma is a cavernous lymphangioma of the neck in Turner syndrome. Port wine stain is a flat ectasia in Sturge-Weber syndrome"],
    ["Bacillary angiomatosis against Kaposi sarcoma","Both give red to violaceous lesions in AIDS. Bacillary angiomatosis is a Bartonella infection cleared by antibiotics. Kaposi sarcoma is an HHV-8 driven tumor"],
    ["CD31 and von Willebrand factor against VEGFR-3 and LYVE-1","The first pair marks vascular endothelium in angiosarcoma. The second marks lymphatic endothelium in lymphangioma"],
    ["Saphenous vein against internal mammary artery graft","The vein is 50 percent patent at 10 years. The artery is over 90 percent and is preferred"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
