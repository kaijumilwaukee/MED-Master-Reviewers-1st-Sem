/* PATHO20 1st Sem Finals · M8.2 Bacterial and Fungal Infections
   Source: our batch's trans (Dr. Terence Manuel, September 21, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m8.2",
  short: "M8.2 · Bacterial and Fungal Infections",
  meta: "Module 8.2 · Dr. Terence Manuel · September 21, 2026",
  look: "vivid",
  sections: [
    {
      id: "m8.2-s1",
      title: "I. Bacterial Infections: How This Module Is Organised",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from the Module 8.2 Bacterial and Fungal Infections trans of Dr. Terence Manuel, September 21, 2026. Its references are the notes from the discussion by Dr. Manuel and Kumar, V., Abbas, A. K., and Aster, J. C. (2021), Robbins and Cotran Pathologic Basis of Disease, 10th edition, Elsevier Health Science. The trans legend is mapped to pills throughout: the brain icon becomes {MK}, the notepad icon becomes {OT}, the book icon becomes {BK} and the star becomes {HL}."},
        {t:"prose", text:"Bacteria are sorted here first by **Gram stain** and shape, then by where they live and what they do to tissue. The **Gram stain** is a stain that divides bacteria by cell wall structure: **gram positive** organisms hold crystal violet in their thick peptidoglycan layer and appear purple, while **gram negative** organisms have a thin peptidoglycan layer under an outer membrane, lose the crystal violet and take the red counterstain. Everything that follows hangs on that first split."},
        {t:"key", label:"The spine of the bacterial half", items:[
          "**Gram positive cocci**: Staphylococcus, Streptococcus and Enterococcus species, which between them cause most ordinary pus-forming infections",
          "**Gram positive rods**: diphtheria, listeriosis, anthrax and nocardiosis, which are less common but important infections",
          "**Gram negative organisms**: the two Neisseria species, pertussis, Pseudomonas, plague, chancroid and granuloma inguinale",
          "**Mycobacteria**: tuberculosis and leprosy, set apart by a waxy acid-fast wall",
          "**Spirochetes**: syphilis and Lyme disease, too slender to see on Gram stain",
          "**Anaerobes**: the clostridia, which need dead tissue to grow",
          "**Obligate intracellular bacteria**: the chlamydiae, which cannot make their own energy"
        ]},
        {t:"figure", slot:"m8.2-f1", label:"Figure No. 1", caption:"Bacterial pathogens and the diseases they are associated with, grouped by organ system. {HL}", describes:"A reference chart listing, for each organ system, the bacterial species that infect it and the disease each one produces."},
        {t:"prose", text:"Read Figure No. 1 as a lookup table rather than a list to memorise. Its value is that it links an **organ system** to the organisms that typically attack it, so that when a case names a site you already have a short list of candidates before any laboratory result arrives."},
        {t:"key", label:"Gram positive organisms covered in this module", items:[
          "**Cocci**, meaning round bacteria: **Staphylococcus species**, **Streptococcus species** and **Enterococcus species**",
          "**Rods**, meaning elongated bacteria: **diphtheria**, **listeriosis**, **anthrax** and **nocardiosis**"
        ]}
      ]
    },
    {
      id: "m8.2-s2",
      title: "II. Staphylococcal Infections",
      blocks: [
        {t:"prose", text:"**Staphylococcus aureus** is a **pyogenic gram positive coccus** that grows in **grape-like clusters**. **Pyogenic** means pus-forming, which tells you in advance that the lesions will be full of neutrophils. The clustering pattern comes from the organism dividing in several planes without separating, and it is the first clue on a Gram stain of pus."},
        {t:"table", title:"Table No. 1 · The three Staphylococcus species to know", head:["Species","What it is and what it does"], rows:[
          ["**Staphylococcus aureus**","**Pyogenic gram positive cocci** in **grape-like clusters**. About 20% of people are persistent nasal carriers, which is why this organism is always nearby. The **coagulase test** separates it from the other staphylococci. Its common infections are **skin infections and abscesses**, **sepsis**, **pneumonia and osteomyelitis**, **endocarditis**, and **food poisoning and toxic shock syndrome**"],
          ["**Staphylococcus epidermidis**","**Catheter and prosthetic device infections**. It is a skin commensal that becomes a pathogen only once plastic or metal is implanted"],
          ["**Staphylococcus saprophyticus**","**Urinary tract infection in young females**"]
        ]},
        {t:"note", label:"Terms defined", text:"Coagulase is a staphylococcal enzyme that converts fibrinogen to fibrin and so clots plasma in a test tube. The coagulase test is therefore the bench test that differentiates S. aureus, which is coagulase positive, from the other staphylococcal species, which are coagulase negative. A commensal is an organism that normally lives on or in the body without causing disease. Osteomyelitis is infection of bone. Endocarditis is infection of the endocardial surface, usually a heart valve."},
        {t:"figure", slot:"m8.2-f2", label:"Figure No. 2", caption:"The many consequences of staphylococcal infection, from food poisoning and toxic shock syndrome to respiratory infection, endocarditis, osteomyelitis and skin infection.", describes:"A body diagram with arrows from a central cluster of staphylococci out to food poisoning, toxic shock syndrome, respiratory infection, endocarditis, osteomyelitis and skin infections including abscess, furuncle, carbuncle, impetigo and wound infection."},
        {t:"prose", text:"Figure No. 2 is worth reading as the answer to one question: why does a single skin commensal appear in so many different clinical pictures? Because S. aureus has both an invasive route and a toxin route. The invasive route gives abscesses, pneumonia, osteomyelitis and endocarditis wherever the organism lands. The toxin route gives **food poisoning**, **toxic shock syndrome** and **scalded skin syndrome**, where the damage is done at a distance by a secreted protein rather than by the bacterium itself."},
        {t:"head", text:"Staphylococci: pathogenesis"},
        {t:"table", title:"Table No. 2 · Virulence factors of Staphylococcus aureus {HL}", head:["Virulence factor","What it does"], rows:[
          ["**Adhesins**","**Bind fibrinogen, fibronectin and vitronectin**, the matrix proteins that coat damaged tissue and implanted devices, which is how the organism first sticks"],
          ["**Capsule and biofilm**","**Prosthetic device adherence** and **inhibition of phagocytosis**"],
          ["**Protein A**","**Binds the Fc portion of immunoglobulin**, which turns the antibody the wrong way round so phagocytes cannot grip it. This is **immune evasion**"],
          ["**Exfoliative toxins A and B**","**Cleave desmoglein 1**, producing **bullous impetigo** and **scalded skin syndrome** by disrupting cell to cell adhesions of keratinocytes"],
          ["**Superantigens**","**Food poisoning and toxic shock syndrome**, classically associated with hyperabsorbent tampons in the 1970s"]
        ]},
        {t:"note", label:"Terms defined", text:"An adhesin is a surface molecule that lets a bacterium attach to host tissue. A biofilm is a community of bacteria embedded in a self-made matrix on a surface, which protects them from antibiotics and phagocytes. Desmoglein 1 is a protein of the desmosome, the junction that glues keratinocytes together in the superficial epidermis, so cleaving it splits the skin and raises a blister. A superantigen is a toxin that binds the T cell receptor and MHC class II directly, outside the normal antigen groove, so that a very large fraction of T cells is activated at once and floods the body with cytokines."},
        {t:"ai", title:"See AI explanation: why Protein A works", items:[
          {t:"p", text:"The trans states that Protein A binds the Fc of immunoglobulin and that this is immune evasion. The step by step reasoning below is added here."},
          {t:"h", text:"The normal arrangement"},
          {t:"p", text:"An antibody has two ends. The Fab ends grip the microbe, and the Fc tail sticks outwards where a phagocyte's Fc receptor can grab it. That is opsonization: the antibody acts as a handle."},
          {t:"h", text:"What Protein A changes"},
          {t:"p", text:"Protein A sits on the staphylococcal surface and binds the Fc tail. The antibody therefore lands on the bacterium tail first, with its gripping ends pointing outwards into nothing. The handle is now on the wrong side."},
          {t:"h", text:"The consequence"},
          {t:"p", text:"A neutrophil arriving at the organism finds no free Fc tail to grip, so phagocytosis is much less efficient even though the patient has made perfectly good antibody. This is why antibody alone does not clear S. aureus well."}
        ]},
        {t:"head", text:"Antibiotic resistance"},
        {t:"key", label:"MRSA", items:[
          "**MRSA is a major therapeutic problem**",
          "The **mecA gene** {HL} is the **gene encoding resistance**, through an altered penicillin binding protein",
          "The organism is resistant to all penicillins and nearly all cephalosporins",
          "MRSA accounts for 25% to 50% of hospital staphylococcal infections",
          "It is **associated with higher mortality**"
        ]},
        {t:"note", label:"Terms defined", text:"MRSA stands for methicillin resistant Staphylococcus aureus. A penicillin binding protein is the bacterial enzyme that cross-links peptidoglycan and is the target of penicillins; the mecA gene encodes an alternative version of that enzyme which the drug cannot bind, so wall synthesis continues in the presence of the antibiotic."}
      ]
    },
    {
      id: "m8.2-s3",
      title: "III. Staphylococci: Morphology",
      blocks: [
        {t:"prose", text:"Staphylococci cause pyogenic or suppurative inflammation with local tissue destruction. **Suppurative** means pus-forming, and the destruction is what separates staphylococcal lesions from streptococcal ones, which spread widely but destroy little. **Staphylococcal skin infections originate from hair follicles**, which is why they are focal and why they favour hairy, moist areas."},
        {t:"table", title:"Table No. 3 · Staphylococcal morphology, lesion by lesion", head:["Lesion","Features"], rows:[
          ["**Furuncle**, also called a **boil**","A **focal skin or subcutaneous abscess**. It **may be solitary or multiple**, and occurs most frequently in moist, hairy areas: the face, axillae, groin, legs and submammary folds"],
          ["**Carbuncle**","A **deeper infection with multiple draining sinuses**. It spreads laterally beneath the deep subcutaneous fascia and typically appears beneath the skin of the upper back and posterior neck"],
          ["**Hidradenitis**","**Chronic suppurative infection of apocrine glands**, for example in the axilla. Two related lesions are **paronychia**, an **infection of the nail bed**, and a **felon**, an infection of the palmar side of the fingertips"],
          ["**Lung infection**","Prominent neutrophilic infiltrates with tissue destruction. It arises from a hematogenous source such as an **infected thrombus**, or from a **predisposing condition like influenza**"],
          ["**Staphylococcal scalded skin syndrome**, also called **Ritter disease**","**Usually affects children**. There is diffuse erythema progressing to fragile bullae and desquamation, with **cleavage at the stratum granulosum**"]
        ]},
        {t:"note", label:"Terms defined", text:"An abscess is a localised collection of pus walled off by inflamed tissue. A sinus here means an abnormal channel draining pus to the surface. Apocrine glands are the scent sweat glands of the axilla, groin and areola. Hematogenous means carried in the blood. A bulla is a blister larger than 5 mm. Desquamation is shedding of the surface skin. The stratum granulosum is the granular layer of the epidermis, which lies above the basal layers and below the dead horny layer."},
        {t:"key", label:"Scalded skin syndrome against toxic epidermal necrolysis", items:[
          "The defining distinction from toxic epidermal necrolysis, also called **Lyell disease**, is **where the skin splits**",
          "In **staphylococcal scalded skin syndrome** the split is at the **stratum granulosum**, high in the epidermis, so healing is quick and scarring is not expected",
          "In **toxic epidermal necrolysis** the desquamation occurs at the epidermal and dermal junction, which is far deeper and far more dangerous"
        ]},
        {t:"figure", slot:"m8.2-f3", label:"Figure No. 3", caption:"Staphylococcal abscess of the lung with extensive neutrophilic infiltrates (arrow) and destruction of the alveoli. The inset shows the same area on Gram stain, highlighting clusters of bacteria.", describes:"A low power pink histologic field in which a dense blue-purple neutrophil mass replaces alveolar architecture, with an arrow marking the destroyed zone, and a small inset Gram stain panel showing dark clusters of cocci."},
        {t:"prose", text:"Figure No. 3 shows the two staphylococcal signatures together. The **neutrophil infiltrate** tells you the organism is pyogenic, and the **destruction of the alveoli** tells you it is tissue destructive. The **Gram stain inset** supplies the third clue, the **clusters of cocci**."}
      ]
    },
    {
      id: "m8.2-s4",
      title: "IV. Streptococcal Infections",
      blocks: [
        {t:"prose", text:"Streptococci are gram positive cocci growing in pairs or chains, not clusters. They cause suppurative infections of the skin, oropharynx, lungs and heart valves. What makes them different from the staphylococci is that they **may also cause postinfectious syndromes**: **rheumatic fever** and **poststreptococcal glomerulonephritis**, in which the damage comes weeks later from the immune response rather than from the organism."},
        {t:"table", title:"Table No. 4 · Streptococcal species and their diseases {MK}", head:["Organism","Diseases"], rows:[
          ["**Streptococcus pyogenes**, **group A**","**Pharyngitis**, scarlet fever, **erysipelas**, **impetigo**, rheumatic fever, toxic shock syndrome and **glomerulonephritis**"],
          ["**Streptococcus agalactiae**, **group B**","**Colonises the female genital tract**. It **causes chorioamnionitis** and is a leading cause of neonatal sepsis and meningitis"],
          ["**Streptococcus pneumoniae**","An **alpha hemolytic streptococcus**. It is a common cause of community acquired pneumonia and meningitis, and classically gives **lobar pneumonia**"],
          ["**Viridans streptococci**","**Normal oral microbiota** and a **common cause of endocarditis**"],
          ["**Streptococcus mutans**","**Major cause of dental caries**"]
        ]},
        {t:"note", label:"Terms defined", text:"Lancefield groups A and B are serologic groups based on a carbohydrate antigen in the cell wall. Alpha hemolysis is partial, greenish hemolysis on a blood agar plate; beta hemolysis is complete clearing. Chorioamnionitis is infection of the fetal membranes. Community acquired pneumonia is pneumonia arising outside hospital. Lobar pneumonia is consolidation filling a whole anatomic lobe. Dental caries is tooth decay."},
        {t:"head", text:"Streptococci: pathogenesis"},
        {t:"prose", text:"Streptococcus pyogenes, Streptococcus agalactiae and Streptococcus pneumoniae have antiphagocytic capsules. The capsule is therefore the shared theme: each of the three major pathogens first has to avoid being eaten, and each has its own additional tools on top."},
        {t:"table", title:"Table No. 5 · Streptococcal virulence factors {MK}", head:["Organism","Virulence factors"], rows:[
          ["**Streptococcus pyogenes**","**M protein**, which **prevents phagocytosis**; **C5a peptidase**; **pyrogenic toxin**, which causes the fever and rash of scarlet fever; and in **virulent strains**, the capacity to cause rapidly progressive necrotizing fasciitis"],
          ["**Streptococcus pneumoniae**","The **capsule**, which is the **most important virulence factor**, and **pneumolysin**, which lyses host cells and increases tissue damage"]
        ]},
        {t:"note", label:"Terms defined", text:"M protein is a surface fibril of S. pyogenes that blocks complement deposition and so prevents phagocytosis. C5a is a complement fragment that attracts neutrophils, so a C5a peptidase destroys the chemical signal that would call neutrophils to the site. Pyrogenic means fever-producing. Necrotizing fasciitis is rapidly spreading infection and necrosis along the fascial planes. Pneumolysin is a pore-forming toxin."}
      ]
    },
    {
      id: "m8.2-s5",
      title: "V. Streptococci: Morphology",
      blocks: [
        {t:"prose", text:"Streptococcal lesions are characterized by diffuse interstitial neutrophilic infiltrates with minimal host tissue destruction. Set that beside the staphylococcal pattern and the contrast is the single most useful morphologic fact in this section: **staphylococci destroy locally, streptococci spread widely**."},
        {t:"table", title:"Table No. 6 · Streptococcal morphologic features", head:["Infection","Features"], rows:[
          ["**Erysipelas**, caused by **Streptococcus pyogenes**","A rapidly spreading erythematous cutaneous swelling with a **sharp, well demarcated, serpiginous border**. It may form a butterfly distribution on the face {HL}. Histology shows **diffuse edema and neutrophilic inflammation**, with **tissue necrosis usually minor**"],
          ["**Streptococcal pharyngitis**","**Edema**, **epiglottic swelling** and punctate abscesses of the tonsillar crypts. It is the **major antecedent of poststreptococcal glomerulonephritis**"]
        ]},
        {t:"note", label:"Terms defined", text:"Erythematous means reddened. Serpiginous means having a wavy, snake-like margin. A punctate abscess is a pinpoint collection of pus. An antecedent is the preceding event, so calling pharyngitis the major antecedent of poststreptococcal glomerulonephritis means the kidney disease follows the sore throat."},
        {t:"figure", slot:"m8.2-f3b", label:"Figure from Table No. 6", caption:"Streptococcal erysipelas of the face, showing the sharply demarcated erythematous swelling that may take a butterfly distribution.", describes:"A clinical photograph of a face with intense, sharply bordered red swelling across both cheeks and the bridge of the nose, with the eyes masked."},
        {t:"prose", text:"The **sharp border** in this photograph is the diagnostic point. Erysipelas involves the **upper dermis and superficial lymphatics**, so the inflamed skin is raised and its edge is palpable, unlike the vague fading margin of deeper cellulitis."}
      ]
    },
    {
      id: "m8.2-s6",
      title: "VI. Enterococcal Infections",
      blocks: [
        {t:"prose", text:"**Enterococci are commensal gut bacteria**. They **grow in pairs and chains**, which makes them **difficult to distinguish morphologically from streptococci**: the appearance on Gram stain is the same, so the distinction is made by culture and biochemical testing rather than by eye."},
        {t:"key", label:"Enterococci in brief", items:[
          "**Most common species**: **Enterococcus faecalis** and **Enterococcus faecium**",
          "They are the most common cause of nosocomial urinary tract infections",
          "They **may also cause meningitis**, **intraabdominal infections** and **wound infections**"
        ]},
        {t:"note", label:"Terms defined", text:"Nosocomial means hospital acquired. Intraabdominal infection covers peritonitis and abscesses within the abdominal cavity, which in the case of enterococci usually follow spillage of gut contents."}
      ]
    },
    {
      id: "m8.2-s7",
      title: "VII. Gram-Positive Rods: Diphtheria",
      blocks: [
        {t:"prose", text:"**Corynebacterium diphtheriae** is a **slender gram positive rod with clubbed ends**. It is spread person to person by respiratory droplets or skin exudate. Its whole clinical story turns on one molecule: it produces a phage encoded A-B toxin that blocks host cell protein synthesis."},
        {t:"note", label:"Terms defined", text:"Phage encoded means the gene for the toxin is carried by a bacteriophage, a virus that infects bacteria, so only lysogenised strains are toxigenic. An A-B toxin is a two-part toxin in which the B component binds the host cell and delivers the A component, which carries the enzymatic activity, into the cytoplasm. A toxoid is a chemically inactivated toxin that is still antigenic, so immunisation with diphtheria toxoid induces toxin-neutralising antibodies without causing disease."},
        {t:"flow", title:"From bacterium to systemic disease", nodes:[
          {t:"Local colonisation", sub:"The organism proliferates on the mucosa of the nasopharynx, oropharynx, larynx or trachea"},
          {t:"Exotoxin release", sub:"The A-B toxin is secreted and blocks host protein synthesis"},
          {t:"Epithelial necrosis", sub:"Dead epithelium plus fibrinosuppurative exudate forms the pseudomembrane"},
          {t:"Systemic spread of toxin", sub:"The bacteria stay local, but the toxin reaches heart and nerves"}
        ]},
        {t:"table", title:"Table No. 7 · Types of diphtheria", head:["Type","Features"], rows:[
          ["**Respiratory diphtheria**","**Pharyngeal, nasal or laryngeal infection**. It may cause damage to the heart, nerves and other organs, because the toxin travels even though the organism does not"],
          ["**Cutaneous diphtheria**","**Chronic ulcers with a dirty gray membrane**, and **no systemic damage**"]
        ]},
        {t:"head", text:"Diphtheria: morphology"},
        {t:"key", label:"What the lesion looks like", items:[
          "Corynebacterium diphtheriae proliferates on the mucosa of the **nasopharynx, oropharynx, larynx or trachea**",
          "The **exotoxin causes epithelial necrosis** with a **fibrinosuppurative exudate**",
          "Together these form the **dirty gray to black pseudomembrane** {HL}",
          "**Bacteria remain localized**, but the systemic toxin causes myocardial necrosis and polyneuritis"
        ]},
        {t:"note", label:"Terms defined", text:"A pseudomembrane is not a true membrane but a sheet of dead epithelium, fibrin, neutrophils and bacteria sitting on an ulcerated surface; peeling it off leaves a bleeding base. Fibrinosuppurative means containing both fibrin and pus. Polyneuritis is inflammation of many peripheral nerves at once."},
        {t:"figure", slot:"m8.2-f4", label:"Figure No. 4", caption:"Pseudomembrane of diphtheria (arrow), a dirty gray sheet adherent to the airway mucosa.", describes:"A gross specimen of an opened airway with a pale gray-tan adherent membrane lining the mucosa, indicated by a black arrow, against surrounding red tissue."},
        {t:"prose", text:"The danger in Figure No. 4 is mechanical as well as toxic. A membrane of this size sitting in the **larynx or trachea** can obstruct the airway, and because it is adherent rather than loose, pulling at it tears the underlying mucosa and bleeds."}
      ]
    },
    {
      id: "m8.2-s8",
      title: "VIII. Listeriosis",
      blocks: [
        {t:"prose", text:"**Listeria monocytogenes** is a **facultative intracellular pathogen** causing a **food borne infection**, classically from **contaminated dairy products**. **Facultative intracellular** means the organism can live inside host cells but does not have to, which is a middle position between an ordinary extracellular bacterium and an obligate intracellular one."},
        {t:"key", label:"Who is at risk, and what happens", items:[
          "**High risk groups**: pregnant women, neonates, older adults and the immunosuppressed",
          "**In pregnancy**: amnionitis leading to abortion, stillbirth or neonatal sepsis",
          "In neonates and the immunosuppressed: disseminated disease and exudative meningitis, the picture called **granulomatosis infantiseptica of the newborn**"
        ]},
        {t:"head", text:"Intracellular survival and spread"},
        {t:"key", label:"Two proteins do the work", items:[
          "**Listeriolysin O** allows **escape from the phagolysosome** into the cytoplasm, before the cell can digest the organism",
          "**ActA** drives **actin polymerization**, which propels the bacterium into the neighbouring cell and gives **cell to cell spread** {HL}"
        ]},
        {t:"note", label:"Terms defined", text:"A phagolysosome is the vesicle formed when a phagosome, the bag containing the ingested microbe, fuses with a lysosome full of digestive enzymes. Listeriolysin O punches holes in that vesicle so the bacterium reaches the cytoplasm. Actin polymerization is the assembly of actin monomers into filaments; ActA hijacks the host's own actin machinery to build a comet tail behind the bacterium, pushing it through the cell membrane into the next cell without ever entering the extracellular space, which is how the organism avoids antibody."},
        {t:"head", text:"Listeriosis: morphology"},
        {t:"key", label:"What the pathologist sees", items:[
          "An **exudative pattern of inflammation with numerous neutrophils**",
          "Finding gram positive bacilli in the cerebrospinal fluid is virtually diagnostic",
          "Focal abscesses alternating with grayish or yellowish nodules of **necrotic amorphous tissue debris**",
          "In **infants with sepsis**: a papular red rash over the extremities, and meconium will show gram positive bacilli"
        ]},
        {t:"note", label:"Terms defined", text:"Exudative inflammation means inflammation producing a protein-rich fluid with cells. Amorphous means without recognisable structure. Meconium is the first stool of the newborn, formed in utero, so bacilli in it prove infection began before birth."}
      ]
    },
    {
      id: "m8.2-s9",
      title: "IX. Anthrax",
      blocks: [
        {t:"prose", text:"**Bacillus anthracis** is a **large, spore forming** gram positive rod that **causes necrotizing inflammatory lesions**. It is acquired from infected animals or animal products, or from contaminated meat. A **spore** is a dormant, highly resistant form that survives in soil for years, which is why anthrax persists in an area long after the affected animals are gone."},
        {t:"table", title:"Table No. 8 · Types of anthrax", head:["Type","Features"], rows:[
          ["**Cutaneous anthrax**, about **95% of cases**","A **painless, pruritic papule** becomes a **vesicle within 2 days** and then the **characteristic black eschar**. There is marked surrounding edema with regional lymphadenopathy"],
          ["**Inhalation anthrax**","**Spores are inhaled** and carried **to lymph nodes**, where **germination and toxin release** occur. It **causes hemorrhagic mediastinitis** {MK} and may progress rapidly to bacteremia, meningitis, shock and death"],
          ["**Gastrointestinal anthrax**","Follows **ingestion of contaminated undercooked meat**. There are abdominal symptoms with severe bloody diarrhea, with or without **bacteremia**, and **40% mortality**"]
        ]},
        {t:"note", label:"Terms defined", text:"Pruritic means itchy. A papule is a small solid skin elevation; a vesicle is a small blister. An eschar is a dark, adherent slough of dead tissue. Lymphadenopathy is enlargement of lymph nodes. The mediastinum is the central compartment of the chest between the lungs, so hemorrhagic mediastinitis is bloody inflammation there. Bacteremia is bacteria in the blood."},
        {t:"head", text:"Anthrax: pathogenesis"},
        {t:"figure", slot:"m8.2-f5", label:"Figure No. 5", caption:"Mechanism of action of anthrax toxin: protective antigen binds the receptor and delivers edema factor and lethal factor into the cell, producing edema and cell death respectively.", describes:"A schematic of a host cell membrane with protective antigen bound to a receptor, forming a pore through which edema factor and lethal factor pass into an endosome and then the cytoplasm; edema factor with calcium and calmodulin converts ATP to cyclic AMP leading to edema, while lethal factor blocks MAPKK and PI3K leading to cell death."},
        {t:"key", label:"The toxin, read off the figure", items:[
          "The organism has an **antiphagocytic polyglutamyl capsule** and **produces potent toxins**",
          "Anthrax toxin consists of 2 A subunits and 1 B subunit",
          "The B subunit binds the host cell and the **A subunits do the damage** once inside"
        ]},
        {t:"table", title:"Table No. 9 · Anthrax toxin subunits", head:["Subunit","Identity and action"], rows:[
          ["**A subunits**","**Edema factor**, an **adenylate cyclase** that increases cyclic AMP, and **lethal factor**, a **protease** that cleaves MAPKKs and disrupts cell signaling"],
          ["**B subunit**","**Protective antigen**, which **binds host cells** and delivers edema factor and lethal factor into the cytoplasm"]
        ]},
        {t:"note", label:"Terms defined", text:"Adenylate cyclase is the enzyme that makes cyclic AMP from ATP; a runaway rise in cyclic AMP disturbs ion and water movement and produces the striking edema of anthrax. A protease is an enzyme that cuts proteins. MAPKK stands for mitogen activated protein kinase kinase, a relay in the signalling chain that keeps a cell alive and responsive, so cleaving it kills the cell. Protective antigen is so named because antibody against it protects, which is why it is the vaccine target."},
        {t:"head", text:"Anthrax: morphology"},
        {t:"key", label:"What the pathologist sees", items:[
          "Necrosis with exudative inflammation rich in neutrophils and macrophages",
          "Large, boxcar shaped gram positive extracellular bacilli in chains, shown **using the Brown and Brenn stain** or **grown in culture**",
          "In **inhalational anthrax**: **hemorrhagic mediastinitis**; hemorrhagic lymphadenitis of hilar and peribronchial nodes; perihilar interstitial pneumonia with vasculitis; and mediastinal nodes expanded by edema and by **macrophages containing phagocytosed apoptotic lymphocytes**"
        ]},
        {t:"note", label:"Terms defined", text:"Boxcar shaped describes rectangular bacilli with squared-off ends lying end to end like railway wagons. The Brown and Brenn stain is a tissue Gram stain used on histologic sections. Hilar refers to the hilum, where vessels and bronchi enter the lung. Vasculitis is inflammation of blood vessel walls. Apoptosis is programmed cell death, so phagocytosed apoptotic lymphocytes are dead lymphocytes taken up by macrophages."},
        {t:"figure", slot:"m8.2-f6", label:"Figure No. 6", caption:"Bacillus anthracis in the subcapsular sinus of a hilar lymph node.", describes:"A histologic field stained golden-brown in which numerous dark red-brown rod-shaped bacilli lie scattered within a lymph node sinus."},
        {t:"prose", text:"Figure No. 6 shows where the inhaled organism actually ends up. The spores are carried from the alveoli to the hilar lymph nodes before they germinate, so the node, not the lung parenchyma, is the site of the heaviest bacterial load and of the hemorrhagic lymphadenitis described above."}
      ]
    },
    {
      id: "m8.2-s10",
      title: "X. Nocardial Infections",
      blocks: [
        {t:"prose", text:"**Nocardia species** are **aerobic gram positive bacteria found in soil** that **grow in branched chains**. They form aerial filaments resembling fungal hyphae, but are bacteria. This resemblance is the single most important fact about them, because it is the trap: the organism looks fungal, is treated as a bacterium, and on a chest film can look like something else entirely."},
        {t:"key", label:"Clinical behaviour", items:[
          "It is an **opportunistic infection**, meaning it takes hold when host defences are weakened",
          "**Pulmonary infection** gives indolent fever, weight loss and cough, and may mimic tuberculosis or malignancy",
          "It may disseminate from the lungs to the central nervous system"
        ]},
        {t:"head", text:"Nocardia: morphology"},
        {t:"key", label:"How it is recognised", items:[
          "Slender gram positive branching filaments with a beaded appearance",
          "Modified acid fast positive on the **Fite Faraco stain**, which distinguishes it from Actinomyces",
          "It **causes suppurative inflammation** with **central liquefaction** and surrounding granulation tissue and fibrosis"
        ]},
        {t:"note", label:"Terms defined", text:"Indolent means slow and causing little pain. Acid fast describes an organism that keeps its stain despite washing with acid alcohol, because of lipids in its wall; modified acid fast uses a weaker decolouriser, which Nocardia resists but Actinomyces does not. Liquefaction is the softening of necrotic tissue to a fluid. Granulation tissue is the new capillaries and fibroblasts of healing. Actinomyces is another branching, filamentous bacterium, which is anaerobic and not acid fast."},
        {t:"figure", slot:"m8.2-f7", label:"Figure No. 7", caption:"Nocardia asteroides in a Gram-stained sputum sample, showing slender branching filaments.", describes:"A pink-purple smear field crossed by thin, irregularly stained branching filaments with a beaded, interrupted appearance."},
        {t:"prose", text:"The **beading** visible in Figure No. 7 is produced by uneven staining along the filament, and together with the **branching** it is what tells you this is Nocardia rather than a true fungus, whose hyphae are wider and stain evenly."}
      ]
    },
    {
      id: "m8.2-s11",
      title: "XI. Gram-Negative Infections: Neisseria meningitidis",
      blocks: [
        {t:"key", label:"The gram negative organisms in this module", items:[
          "**Neisseria meningitidis** and **Neisseria gonorrhoeae**",
          "**Bordetella pertussis**",
          "**Pseudomonas aeruginosa**",
          "**Yersinia species**",
          "**Haemophilus ducreyi**",
          "**Klebsiella granulomatis**"
        ]},
        {t:"prose", text:"Neisseria species are gram negative diplococci, flattened on adjoining sides, which gives the **coffee bean appearance** on a smear. They are **aerobic** and grow best on enriched media such as chocolate agar. The **two clinically important species** are **Neisseria meningitidis** and **Neisseria gonorrhoeae**."},
        {t:"note", label:"Terms defined", text:"A diplococcus is a coccus that stays paired after division. Chocolate agar is blood agar heated until the red cells lyse and turn brown, which releases nutrients that Neisseria needs and that intact blood agar does not supply."},
        {t:"key", label:"Neisseria meningitidis in brief", items:[
          "An **important cause of bacterial meningitis**",
          "It **commonly colonises the oropharynx** and is spread by the respiratory route",
          "Invasive disease is more likely after exposure to a new strain without **preexisting immunity**",
          "Risk is increased in crowded settings such as **military barracks and college dormitories**"
        ]},
        {t:"head", text:"Neisseria meningitidis: pathogenesis"},
        {t:"flow", title:"The route to meningitis", nodes:[
          {t:"Respiratory epithelium", sub:"The organism invades the lining of the nasopharynx"},
          {t:"Bloodstream", sub:"It enters the circulation, where the capsule keeps it alive"},
          {t:"Meninges", sub:"It crosses into the subarachnoid space and causes meningitis"}
        ]},
        {t:"key", label:"Why complement matters so much here {HL}", items:[
          "The **capsule inhibits opsonization and complement mediated killing** {HL}",
          "**Complement is a major host defense** against Neisseria",
          "Deficiencies of C5 to C9 give a 1000 to 2000 fold increased risk of serious infection",
          "**These proteins form the membrane attack complex**",
          "If host defenses fail, severe invasive disease follows"
        ]},
        {t:"note", label:"Terms defined", text:"Complement is a cascade of plasma proteins that coats and kills microbes. The membrane attack complex is the final assembly of C5b through C9, which drills a pore in the microbial membrane. Neisseria is unusual in that this pore, rather than phagocytosis, is the main way the body kills it, which is why losing any one of C5 to C9 is so catastrophic for this organism and for few others."},
        {t:"key", label:"Vaccines", items:[
          "**Conjugate vaccines** cover **serogroups A, C, W and Y**",
          "A **recombinant protein vaccine** covers **serogroup B**"
        ]},
        {t:"table", title:"Table No. 10 · Virulence factors of Neisseria species", head:["Factor","What it does"], rows:[
          ["**Long pili**","**Adherence to epithelial cells**, by **binding CD46**, which is expressed on all nucleated cells"],
          ["**OPA proteins**, in **Neisseria gonorrhoeae**","Increase binding to epithelial cells and promote entry, and **make colonies opaque**"],
          ["**Capsule**, in **Neisseria meningitidis**","**Inhibits opsonization and complement mediated killing**"],
          ["**Antigenic variation** {MK}","Escape from the immune response, by **recombination of pili proteins** and expression of different OPA proteins"]
        ]},
        {t:"note", label:"Terms defined", text:"Pili are hair-like surface appendages used for attachment. CD46 is a membrane protein that normally regulates complement. Opa stands for opacity-associated, since colonies expressing these proteins look opaque on agar. Antigenic variation means switching the surface proteins the immune system has learned to recognise, so antibody made last month no longer fits this month's organism; this is also why durable immunity to gonorrhoea does not develop."}
      ]
    },
    {
      id: "m8.2-s12",
      title: "XII. Neisseria gonorrhoeae",
      blocks: [
        {t:"prose", text:"**Neisseria gonorrhoeae** is an **important cause of sexually transmitted infection**. The clinical picture is asymmetric between the sexes, and that asymmetry explains the complications: **men typically have urethritis**, which is noticed and treated, while **women are often asymptomatic**, so the infection is left to ascend."},
        {t:"key", label:"Clinical features", items:[
          "**In men**: **urethritis**",
          "**In women**: **often asymptomatic**; untreated infection may cause pelvic inflammatory disease, leading to infertility or ectopic pregnancy",
          "It is usually localized to genital or cervical mucosa, pharynx or anorectum",
          "**Disseminated infection** gives septic arthritis with hemorrhagic papules and pustules, and risk is increased with membrane attack complex deficiency",
          "**Neonatal infection** gives **conjunctivitis** with **possible blindness**, and is preventable by instillation of silver nitrate or antibiotics such as erythromycin {BK}"
        ]},
        {t:"key", label:"Diagnosis", items:[
          "**Nucleic acid amplification tests**, abbreviated **NAAT**",
          "**Culture**, which remains the **gold standard**"
        ]},
        {t:"note", label:"Terms defined", text:"Urethritis is inflammation of the urethra, felt as burning on urination with discharge. Pelvic inflammatory disease is ascending infection of the uterus, tubes and ovaries; scarring of the tubes is what causes infertility and ectopic pregnancy, which is implantation outside the uterine cavity. Anorectum means the anus and rectum together. A pustule is a pus-filled skin elevation. Nucleic acid amplification tests detect bacterial DNA or RNA by copying it many times, so they are far more sensitive than culture even though culture remains the reference standard."}
      ]
    },
    {
      id: "m8.2-s13",
      title: "XIII. Pertussis: Bordetella pertussis",
      blocks: [
        {t:"prose", text:"**Bordetella pertussis** is a **gram negative coccobacillus transmitted by aerosolized droplets**. It **causes whooping cough**, defined in the trans as bouts or paroxysms of excessive cough that end in an inspiratory whoop. The whoop is the sound of air being dragged back in through a narrowed glottis after a long run of coughs has emptied the chest."},
        {t:"key", label:"Clinical points", items:[
          "Infants under 1 year have the highest risk of death",
          "Cough may persist for up to 10 weeks",
          "**Diagnosis**: PCR is more sensitive than culture, although culture is the gold standard",
          "Acellular vaccines protect against disease, but immunity wanes over time, which is why the vaccine is given serially with scheduled booster doses",
          "**Macrolides** such as **azithromycin, clarithromycin and erythromycin** are the **primary treatment**, and increasing resistance is a concern"
        ]},
        {t:"note", label:"Terms defined", text:"A coccobacillus is a short rod, intermediate in shape between a coccus and a bacillus. A paroxysm is a sudden violent attack. PCR, the polymerase chain reaction, copies a target DNA sequence repeatedly so that even a few organisms become detectable. An acellular vaccine contains purified bacterial components rather than whole killed cells, which makes it less reactogenic but gives shorter-lived immunity."},
        {t:"head", text:"Pertussis: pathogenesis"},
        {t:"prose", text:"The organism colonizes the brush border of bronchial epithelium and invades macrophages. The **brush border** is the fringe of cilia and microvilli on the airway lining, so colonising it means settling precisely on the structure that is supposed to sweep invaders out."},
        {t:"table", title:"Table · Pertussis virulence factors {HL}", head:["Factor","Action"], rows:[
          ["**Fimbriae and filamentous hemagglutinin**","Attachment to respiratory epithelial cells, by **binding carbohydrates on their surface** and CR3 or Mac-1 integrins on macrophages {BK}. These **attack the respiratory epithelia**"],
          ["**Pertussis toxin**, an **A-B toxin of 5 subunits** {HL}","The **A component is 1 subunit, S1**, which **ADP-ribosylates and inactivates G proteins**, so **cell signaling is disrupted**. The B component is 4 subunits, S2 to S5, which handle host cell binding and entry of the A component. The **overall effect** is impaired neutrophil and macrophage recruitment and activation, plus **ciliary paralysis**"],
          ["**Adenylate cyclase toxin** {BK}","**Enters the host cell** and converts ATP to supraphysiologic levels of cyclic AMP, which inhibits phagocytosis, the oxidative burst and nitric oxide mediated killing"],
          ["**Dermonecrotic toxin** {BK}","Another listed virulence factor of the organism"],
          ["**Tracheal toxin** {BK}","Another listed virulence factor of the organism"]
        ]},
        {t:"note", label:"Terms defined", text:"ADP-ribosylation is the enzymatic attachment of an ADP-ribose group to a protein, which here locks a G protein in the wrong state. G proteins are molecular switches that relay signals from surface receptors into the cell. An integrin is an adhesion receptor; CR3, also called Mac-1, is the complement receptor 3 on phagocytes. Supraphysiologic means far above the normal range. The oxidative burst is the sudden production of reactive oxygen species by a phagocyte to kill what it has eaten."},
        {t:"ai", title:"See AI explanation: why the cough lasts for weeks", items:[
          {t:"p", text:"The trans states that pertussis toxin paralyses cilia and that the cough may persist for up to 10 weeks. The reasoning connecting the two is added here."},
          {t:"h", text:"The escalator stops"},
          {t:"p", text:"Normal airways clear mucus by a continuous upward beat of cilia. Pertussis toxin and tracheal toxin stop that beat and damage the ciliated cells themselves."},
          {t:"h", text:"Coughing becomes the only route out"},
          {t:"p", text:"With the escalator off, the only remaining way to move thick secretions is an explosive cough, and it has to be repeated in long runs because each cough shifts very little. That is the paroxysm."},
          {t:"h", text:"Why antibiotics do not shorten it"},
          {t:"p", text:"Killing the organism does not restore the ciliated epithelium, which has to regenerate. Treatment given late therefore reduces transmission without much changing the cough, which continues until the lining has regrown."}
        ]},
        {t:"head", text:"Pertussis: morphology"},
        {t:"key", label:"What is seen", items:[
          "It **causes laryngotracheobronchitis** {HL}",
          "**Severe disease** gives **bronchial mucosal erosion, hyperemia and mucopurulent exudate**",
          "Bacilli are seen entangled with the cilia of respiratory epithelium",
          "There is a **characteristic marked peripheral lymphocytosis, up to 90%**"
        ]},
        {t:"note", label:"Terms defined", text:"Laryngotracheobronchitis is inflammation of larynx, trachea and bronchi together. Hyperemia is excess blood in the vessels of a tissue, seen as redness. Mucopurulent means containing both mucus and pus. Peripheral lymphocytosis is a raised lymphocyte count in the blood; in pertussis it is striking because the toxin prevents lymphocytes from leaving the circulation to enter lymph nodes."},
        {t:"figure", slot:"m8.2-f8", label:"Figure No. 8", caption:"Whooping cough showing a haze of bacilli (arrows) entangled with the cilia of the bronchial epithelium.", describes:"A high power view of columnar respiratory epithelium with a purple fuzzy layer of bacilli sitting on the ciliated surface, marked by two arrows, with an inset panel showing the same layer in a lighter stain."},
        {t:"prose", text:"Figure No. 8 is the morphologic proof of the pathogenesis above: the organism is **not invading deeply**, it is sitting in the cilia. The disease is therefore a surface disease with systemic effects produced by toxin."}
      ]
    },
    {
      id: "m8.2-s14",
      title: "XIV. Pseudomonas aeruginosa",
      blocks: [
        {t:"prose", text:"**Pseudomonas aeruginosa** is an **opportunistic aerobic gram negative bacillus** that is **often antibiotic resistant**. Its clinical importance is defined almost entirely by who gets it: it rarely troubles an intact host, and it is lethal in a few specific groups."},
        {t:"key", label:"Major risk groups", items:[
          "**Cystic fibrosis**, where the risk is **respiratory disease such as pneumonia**",
          "**Severe burns**, where skin infection can progress to sepsis if left untreated",
          "**Neutropenia**"
        ]},
        {t:"key", label:"Other settings", items:[
          "It is an important hospital acquired pathogen, particularly with **intubation** and **urinary catheters**",
          "**Contact lenses** predispose to **corneal keratitis**",
          "**External otitis**, known as **swimmer's ear**",
          "**Endocarditis and osteomyelitis in intravenous drug abusers** {BK}"
        ]},
        {t:"note", label:"Terms defined", text:"Opportunistic means causing disease only when host defences are impaired. Cystic fibrosis is an inherited disease in which thick airway secretions cannot be cleared, giving Pseudomonas a permanent foothold. Neutropenia is a low neutrophil count. Intubation is placement of a breathing tube, which bypasses the upper airway defences. Keratitis is inflammation of the cornea. External otitis is infection of the outer ear canal."},
        {t:"head", text:"Pseudomonas: morphology"},
        {t:"key", label:"The two features to know", items:[
          "**Necrotizing pneumonia with hemorrhagic peripheral areas** {HL}",
          "**Characteristic gram negative bacterial vasculitis**, giving **coagulative necrosis, thrombosis and hemorrhage**"
        ]},
        {t:"figure", slot:"m8.2-f9", label:"Figure No. 9", caption:"Pseudomonas vasculitis: the dark purple area surrounding the blood vessels is masses of Pseudomonas concentrated in the vessel walls. {BK}", describes:"A histologic field showing a blood vessel whose wall is replaced by a dense dark purple band of bacteria, with pale necrotic lung tissue around it."},
        {t:"key", label:"Reading Figure No. 9", items:[
          "The dark purple area surrounding the blood vessels is **masses of Pseudomonas**, which are concentrated in the walls of blood vessels {BK}",
          "**In skin burns**, the equivalent lesion is **ecthyma gangrenosum** {BK}, which is a set of well demarcated necrotic and hemorrhagic oval skin lesions"
        ]},
        {t:"note", label:"Terms defined", text:"Vasculitis here is bacterial invasion of the vessel wall rather than an immune vasculitis. Coagulative necrosis is cell death in which the tissue outline is preserved. Thrombosis is clot formation inside a vessel; once the vessel is blocked, the tissue it supplied infarcts, which is why Pseudomonas lesions have black necrotic centres."}
      ]
    },
    {
      id: "m8.2-s15",
      title: "XV. Plague: Yersinia pestis",
      blocks: [
        {t:"prose", text:"**Yersinia pestis** is a **gram negative, facultative intracellular bacterium**. It is a zoonotic infection, classically transmitted by flea bites from infected rodents, which are the **reservoir** {MK}. A **reservoir** is the species in which the organism is maintained between human outbreaks."},
        {t:"key", label:"Transmission and relatives", items:[
          "**Other routes**: **infected animals or tissues**, and human to human aerosol transmission may occur",
          "It is **invasive and frequently fatal if untreated**",
          "Related species: Yersinia enterocolitica and **Yersinia pseudotuberculosis**, which are **fecal-oral infections** causing **ileitis** and **mesenteric lymphadenitis** respectively"
        ]},
        {t:"table", title:"Table No. 11 · The three forms of plague", head:["Form","Features"], rows:[
          ["**Bubonic plague**, the **classic plague**","**Comes after flea bites**. The **organism enters the bloodstream** and reaches **lymph nodes**, so draining lymph nodes enlarge dramatically into buboes {HL}. Nodes become soft, pulpy and plum colored because they are **becoming necrotic**, and **may infarct or rupture**. The disease is **generally localized**"],
          ["**Pneumonic plague**","Follows **inhalation of aerosols**. It gives severe hemorrhagic, necrotizing bronchopneumonia and may have fibrinous pleuritis"],
          ["**Septicemic plague**","A more severe continuation of bubonic and pneumonic plague. This is the **Black Death** {MK}. There are **widespread foci of tissue necrosis** and **fulminant bacteremia** leading to disseminated intravascular coagulation with widespread hemorrhage and thrombosis"]
        ]},
        {t:"note", label:"Terms defined", text:"A bubo is a sudden, painful enlargement of a lymph node. Infarct means to undergo necrosis from loss of blood supply. Fibrinous pleuritis is inflammation of the pleura with a fibrin exudate on its surface. Fulminant means sudden and severe. Disseminated intravascular coagulation is the simultaneous activation of clotting throughout the circulation, which consumes platelets and clotting factors and so causes both thrombosis and bleeding at once."}
      ]
    },
    {
      id: "m8.2-s16",
      title: "XVI. Chancroid and Granuloma Inguinale",
      blocks: [
        {t:"head", text:"Chancroid: Haemophilus ducreyi"},
        {t:"prose", text:"**Chancroid** is an acute ulcerative sexually transmitted infection caused by Haemophilus ducreyi. The examinable point is the contrast with the syphilitic chancre, and the two lesions differ in both pain and shape."},
        {t:"key", label:"Course and appearance", items:[
          "4 to 7 days after infection a **tender erythematous genital papule** appears and becomes an **irregular, painful ulcer** {MK}",
          "In contrast, the syphilitic chancre is painless and has regular borders {MK}",
          "The ulcer base is covered by shaggy yellow-gray exudate",
          "**50% develop tender regional lymphadenopathy**, the **buboes**, which may rupture and form draining ulcers",
          "**Buboes** are, in general, **sudden enlargement of lymph nodes**",
          "**Histology**: **neutrophilic debris and fibrin**, with underlying granulation tissue, necrosis and thrombosed vessels",
          "**Morphologically it resembles a school of fish** {MK}"
        ]},
        {t:"head", text:"Granuloma inguinale, also called donovanosis"},
        {t:"prose", text:"**Granuloma inguinale** is a chronic inflammatory sexually transmitted infection caused by Klebsiella granulomatis. Where chancroid is acute and painful, this one is chronic and painless, and its damage comes from scarring rather than from the ulcer itself."},
        {t:"key", label:"Clinical course", items:[
          "It begins as a raised genital papule that **ulcerates with abundant granulation tissue**",
          "There is a characteristic soft, painless mass or ulcer, whose **borders become raised and indurated**",
          "**Regional lymph nodes are typically spared**",
          "**Untreated**, it causes extensive scarring, strictures and lymphatic obstruction, producing **genital elephantiasis**",
          "Disfiguring scars are sometimes associated with anal strictures"
        ]},
        {t:"head", text:"Donovanosis: morphology and diagnosis"},
        {t:"key", label:"Histology", items:[
          "Pseudoepitheliomatous hyperplasia at the ulcer borders {HL}, which is **often mistaken for squamous cell carcinoma**",
          "**Mixed neutrophilic and mononuclear inflammation**",
          "The diagnostic hallmark is Donovan bodies: **minute, encapsulated coccobacilli within macrophages**, demonstrated in exudate with Giemsa stain",
          "**Silver stain**, specifically **Warthin-Starry**, **may also demonstrate the organism**"
        ]},
        {t:"note", label:"Terms defined", text:"Indurated means abnormally hard on palpation. A stricture is a narrowing of a tube or passage from scarring. Elephantiasis is gross swelling of a part caused by blocked lymphatic drainage. Pseudoepitheliomatous hyperplasia is exuberant, irregular downgrowth of the surface epithelium at a chronic ulcer edge; it mimics invasive squamous cell carcinoma under the microscope, which is why it is a classic diagnostic trap. Giemsa and Warthin-Starry are special stains used to show organisms that are hard to see on routine sections."},
        {t:"table", title:"Table · Chancroid against granuloma inguinale against the syphilitic chancre", head:["Feature","Chancroid","Granuloma inguinale","Primary syphilis"], rows:[
          ["**Organism**","**Haemophilus ducreyi**","**Klebsiella granulomatis**","**Treponema pallidum**"],
          ["**Pain**","**Painful**","**Painless**","**Painless**"],
          ["**Ulcer border**","**Irregular**","**Raised and indurated**","**Regular and firm**"],
          ["**Regional nodes**","**Tender buboes in 50%**","**Typically spared**","Dissemination occurs from the lesion"],
          ["**Hallmark**","**School of fish appearance**","**Donovan bodies on Giemsa**","**Spirochetes on silver stain**"]
        ]}
      ]
    },
    {
      id: "m8.2-s17",
      title: "XVII. Mycobacteria and Tuberculosis: Pathogenesis",
      blocks: [
        {t:"prose", text:"Mycobacterium species are slender, aerobic rods growing in straight or branching chains. They have a unique waxy cell wall rich in lipids, including mycolic acid. That wall has two consequences that run through everything below: the organism is **acid fast**, meaning it **retains stain despite treatment with acid alcohol**, and it is only **weakly gram positive**, so the Gram stain is not the way to find it."},
        {t:"key", label:"Tuberculosis in one line", items:[
          "Tuberculosis is a chronic pulmonary and systemic disease, usually caused by Mycobacterium tuberculosis",
          "Transmission is airborne, from persons with active pulmonary tuberculosis"
        ]},
        {t:"note", label:"Terms defined", text:"Mycolic acids are very long chain fatty acids that make the mycobacterial wall waxy and impermeable. Acid fastness is demonstrated with the Ziehl-Neelsen stain, where carbol fuchsin is driven into the wall and then resists decolourisation by acid alcohol, leaving the organism red against a blue background."},
        {t:"figure", slot:"m8.2-f10", label:"Figure No. 10", caption:"Sequence of events in primary tuberculosis: infection before activation of cell mediated immunity, and then the events and consequences of cell mediated immunity.", describes:"A two panel schematic. The upper panel shows M. tuberculosis entering an alveolar macrophage, manipulating the phagosome, blocking acidification and inhibiting phagolysosome formation, with unrestricted bacillary proliferation and seeding of multiple sites. The lower panel shows antigen presentation to a T cell, interleukin 12 driving a Th1 response, interferon gamma activating the macrophage, and the resulting epithelioid cells, granuloma formation, caseous necrosis and mycobacterial killing."},
        {t:"head", text:"The six steps"},
        {t:"flow", title:"From inhaled bacillus to granuloma", nodes:[
          {t:"1 · Entry into macrophages", sub:"M. tuberculosis enters alveolar macrophages by phagocytosis"},
          {t:"2 · Replication in macrophages", sub:"It inhibits phagosome maturation and phagolysosome formation, and survives inside"},
          {t:"3 · Innate immunity", sub:"Mycobacterial ligands are recognised by toll-like receptors"},
          {t:"4 · Th1 response at 3 weeks", sub:"Dendritic cells present antigen and interleukin 12 drives Th1 differentiation"},
          {t:"5 · Th1 mediated macrophage activation", sub:"Interferon gamma from Th1 cells switches the macrophage on"},
          {t:"6 · Granuloma and tissue damage", sub:"Epithelioid histiocytes and giant cells form granulomas, with caseous necrosis"}
        ]},
        {t:"table", title:"Table · The six steps in detail", head:["Step","What happens"], rows:[
          ["**1. Entry into macrophages**","**Mycobacterium tuberculosis enters alveolar macrophages by phagocytosis**"],
          ["**2. Replication in macrophages**","It inhibits phagosome maturation and phagolysosome formation, by recruiting the host protein coronin to the phagosome membrane {BK}, which **activates the phosphatase calcineurin** and so **inhibits phagosome and lysosome fusion**. The result is **intracellular survival and replication**"],
          ["**3. Innate immunity**","**Mycobacterial lipoarabinomannan binds TLR2**, and **unmethylated CpG nucleotides bind TLR9**"],
          ["**4. Th1 response at 3 weeks**","Dendritic cells present mycobacterial antigens to T cells and **release interleukin 12 and interleukin 18**, which drive **Th1 differentiation**. **Interleukin 12 is produced by dendritic cells**, which are stimulated when TLR2 on them binds mycobacterial ligands"],
          ["**5. Th1 mediated macrophage activation** {HL}","Th1 cells in lymph nodes and lungs produce interferon gamma, which **activates macrophages**. This increases reactive oxygen species and nitric oxide, **antimicrobial peptides** and **autophagy**, giving **bacterial killing**, which is **not very efficient**"],
          ["**6. Granulomatous inflammation and tissue damage** {HL}","Interferon gamma activated macrophages become epithelioid histiocytes with or without giant cells, forming **granulomas**. The Th1 response also causes caseous necrosis and tissue damage. **Macrophages produce tumour necrosis factor and chemokines**, which **recruit more monocytes**, giving **more response and more granulomatous inflammation**. This is an attempt of the body to wall off the bacteria, which **cannot totally eradicate** it and **destroys surrounding tissues in the process**"]
        ]},
        {t:"note", label:"Terms defined", text:"A toll-like receptor, abbreviated TLR, is a pattern recognition receptor of innate immunity that detects conserved microbial molecules. Lipoarabinomannan is a mycobacterial cell wall glycolipid. Unmethylated CpG dinucleotides are a bacterial DNA signature absent from most human DNA. A Th1 cell is a helper T cell subset whose signature cytokine is interferon gamma and whose job is to activate macrophages. An epithelioid histiocyte is an activated macrophage that has become large and pale, resembling an epithelial cell. A granuloma is a compact aggregate of such cells. Caseous necrosis is necrosis in which the dead tissue looks like soft white cheese."},
        {t:"ai", title:"See AI explanation: why the body cannot win outright", items:[
          {t:"p", text:"The trans states that killing is not very efficient, that the granuloma is an attempt to wall off the bacteria, that it cannot totally eradicate them, and that it destroys surrounding tissues. The reasoning below is added here."},
          {t:"h", text:"The organism is designed to survive the first line"},
          {t:"p", text:"Macrophage killing depends on fusing the phagosome with a lysosome. M. tuberculosis blocks exactly that step, so the cell that ate it becomes its home rather than its grave."},
          {t:"h", text:"The second line is a compromise"},
          {t:"p", text:"Interferon gamma from Th1 cells turns the macrophage into a much better killer, but the waxy wall still resists, so the outcome is containment rather than sterilisation. The bacilli persist in small numbers inside the granuloma."},
          {t:"h", text:"Containment has a price"},
          {t:"p", text:"The same Th1 response that builds the wall also produces caseous necrosis. The tissue destruction of tuberculosis is therefore largely immune-mediated, which is why cavitation appears in people with intact immunity and why disease can flare when immunity is restored."},
          {t:"h", text:"What follows clinically"},
          {t:"p", text:"Because bacilli survive within the granuloma, infection becomes latent rather than cured. Any later fall in cell mediated immunity lets them multiply again, which is the basis of secondary tuberculosis."}
        ]}
      ]
    },
    {
      id: "m8.2-s18",
      title: "XVIII. Tuberculosis: Clinical Features",
      blocks: [
        {t:"head", text:"Primary tuberculosis"},
        {t:"key", label:"Who gets it and what happens", items:[
          "It develops in a previously unexposed and unsensitized person {HL}",
          "**Most primary infections are contained**, while **some become progressive**, which depends on the immune status of the individual",
          "Progressive primary tuberculosis may resemble acute bacterial pneumonia, with **lobar consolidation**, **hilar lymphadenopathy** and **pleural effusion**"
        ]},
        {t:"head", text:"Secondary, or post-primary, tuberculosis"},
        {t:"key", label:"Who gets it and what happens", items:[
          "It **arises in a previously sensitized host** {HL}, in whom mycobacteria are already inside the body but well contained",
          "It is usually from reactivation of latent infection or exogenous reinfection",
          "It classically involves the apex of the upper lobes of the lung",
          "**Cavitation occurs readily if untreated**, and erosion into an airway facilitates spread",
          "**Onset is insidious**: malaise, anorexia, weight loss, low grade fever, night sweats and **sputum with or without hemoptysis**"
        ]},
        {t:"note", label:"Terms defined", text:"Sensitized means the immune system has already met the antigen and has memory T cells against it. Latent infection is live organism present without disease. Exogenous reinfection is a fresh infection from outside, as against reactivation of the old one. Cavitation is the formation of a hole where necrotic lung has been coughed out. Insidious means gradual and easy to miss. Hemoptysis is coughing up blood."},
        {t:"figure", slot:"m8.2-f11", label:"Figure No. 11", caption:"The natural history and spectrum of tuberculosis over time after infection, from primary complex through latency to secondary and disseminated disease.", describes:"A timeline diagram running from primary infection through weeks to years, branching from the primary complex into healed lesions, latent disease, progressive primary tuberculosis, and secondary tuberculosis with cavitation, miliary disease and extrapulmonary organ involvement."},
        {t:"prose", text:"Figure No. 11 is best read left to right as a set of forks. The first fork is whether the **primary complex heals or progresses**. If it heals, the organism goes **latent**, and the second fork, years later, is whether it **reactivates**. Each fork is decided by the **immune status of the host**, which is the single variable that governs this disease."},
        {t:"head", text:"Progressive and disseminated tuberculosis"},
        {t:"key", label:"How it spreads", items:[
          "Spread may occur through airways, lymphatics or blood",
          "The **apical lesion expands into adjacent lung** {BK}, **evacuating the caseous center** and creating a ragged, irregular wall poorly walled off by fibrous tissue",
          "**Miliary pulmonary tuberculosis** gives **numerous 2 mm yellow-white millet seed lesions** {HL}, and occurs when organisms draining through lymphatics enter the venous blood and circulate back to the lungs",
          "**Systemic miliary tuberculosis** is **hematogenous dissemination to multiple organs**, most prominently the liver, bone marrow, spleen, adrenals, meninges, kidneys, fallopian tubes and **epididymis**"
        ]},
        {t:"key", label:"Important extrapulmonary forms", items:[
          "**Tuberculous meningitis**",
          "**Vertebral tuberculosis**, called **Pott disease** {MK}",
          "**Cervical lymphadenitis**, called **scrofula**",
          "Lymphadenitis is the most frequent presentation of extrapulmonary tuberculosis",
          "**Intestinal tuberculosis** follows **drinking contaminated milk**, and the common site is the cecum {HL}"
        ]},
        {t:"note", label:"Terms defined", text:"Miliary means resembling millet seeds, which are small pale grains, so miliary tuberculosis is studded with innumerable tiny lesions of uniform size. Hematogenous dissemination is spread by the bloodstream. The epididymis is the coiled tube behind the testis. Pott disease is tuberculous destruction of vertebral bodies, which can collapse and give a sharp spinal angulation. Scrofula is tuberculous enlargement of cervical lymph nodes. The cecum is the first part of the large bowel."}
      ]
    },
    {
      id: "m8.2-s19",
      title: "XIX. Tuberculosis: Morphology",
      blocks: [
        {t:"head", text:"Primary tuberculosis"},
        {t:"key", label:"The Ghon focus and the Ghon complex", items:[
          "The primary lesion usually develops close to the pleura",
          "The **Ghon focus** is a 1 to 1.5 cm gray-white area of consolidation, **usually with central caseous necrosis**",
          "Bacilli drain to regional lymph nodes, and **those nodes may also caseate**",
          "The **Ghon complex** is the parenchymal Ghon focus plus the involved regional lymph nodes",
          "**Histology** shows caseating or noncaseating granulomas with multinucleated giant cells",
          "Whether they caseate depends on the immune status of the patient {HL}: **immunocompetent gives caseating**, **immunocompromised gives non caseating**"
        ]},
        {t:"figure", slot:"m8.2-f12", label:"Figure No. 12", caption:"Primary pulmonary tuberculosis. The red arrow marks the gray-white parenchymal focus under the pleura in the lower part of the upper lobe; the blue arrow marks hilar lymph nodes with caseation on the left.", describes:"A gross photograph of a cut lung with a small pale subpleural nodule marked by a red arrow and enlarged pale caseous hilar lymph nodes marked by a blue arrow."},
        {t:"key", label:"Reading Figure No. 12", items:[
          "The **red arrow** shows the gray-white parenchymal focus under the pleura, in the **lower part of the upper lobe**",
          "The **blue arrow** shows hilar lymph nodes with caseation on the left",
          "Together these two are the **Ghon complex**"
        ]},
        {t:"head", text:"Secondary tuberculosis"},
        {t:"key", label:"What changes", items:[
          "Secondary tuberculosis classically begins near the apical pleura {HL}",
          "The lesion is a sharply circumscribed consolidation with central caseation and peripheral fibrosis, which is **firm and gray-white to yellow in color**",
          "**Histology** shows **coalescent tubercles with central caseation**",
          "It **may heal to a fibrocalcific scar**",
          "**Progressive disease** means the **caseous lesion erodes into bronchi**, giving **cavitation**",
          "**Vessel erosion gives hemoptysis**",
          "Acid fast bacilli are more readily found in early exudative and caseous lesions than in late fibrocalcific lesions"
        ]},
        {t:"figure", slot:"m8.2-f13", label:"Figure No. 13", caption:"Secondary pulmonary tuberculosis. The upper parts of both lungs are riddled with gray-white areas of caseation and multiple areas of softening and cavitation.", describes:"A gross photograph of both lungs opened from the front, with the upper zones replaced by irregular pale caseous areas and several ragged cavities, while the lower zones are comparatively spared."},
        {t:"prose", text:"Compare Figures No. 12 and No. 13 side by side. Primary disease is a single small subpleural focus with big nodes. Secondary disease is extensive apical destruction with cavities and comparatively quiet nodes. That difference, not the organism, is what sensitisation does."},
        {t:"figure", slot:"m8.2-f14", label:"Figure No. 14", caption:"Morphologic spectrum of tuberculosis: a characteristic tubercle at low magnification (A) and at high magnification (B), showing central granular caseation surrounded by epithelioid and multinucleate giant cells.", describes:"Two paired histologic panels. The left panel at low power shows a rounded pale granuloma within pink lung tissue; the right panel at high power shows granular pink caseous material in the centre, ringed by pale epithelioid cells and several large multinucleated giant cells."},
        {t:"key", label:"Reading Figure No. 14", items:[
          "Panel **A** is the **characteristic tubercle at low magnification**",
          "Panel **B** is the same at **high magnification**, showing central granular caseation surrounded by epithelioid and multinucleate giant cells",
          "This is the microscopic unit that every gross lesion above is built from"
        ]},
        {t:"note", label:"Terms defined", text:"A tubercle is the individual granuloma of tuberculosis. Coalescent means that neighbouring lesions have run together. Fibrocalcific means scarred and calcified. A multinucleate giant cell is formed by fusion of macrophages; in tuberculosis the Langhans type has its nuclei arranged around the periphery in a horseshoe."}
      ]
    },
    {
      id: "m8.2-s20",
      title: "XX. Leprosy (Hansen Disease)",
      blocks: [
        {t:"prose", text:"**Leprosy** is a slowly progressive infection caused mainly by Mycobacterium leprae that **primarily affects skin and peripheral nerves**. Transmission is believed to occur through human respiratory secretions. The organism is an **obligate intracellular pathogen**, **taken up by dermal macrophages** and then **disseminating in the blood**."},
        {t:"key", label:"Why the lesions sit where they do", items:[
          "It replicates preferentially in the cool tissues of skin and extremities {HL}",
          "Optimal growth is at 32 to 34 degrees Celsius {HL}, which is **below core body temperature**",
          "It **cannot be cultured in vitro**; in vivo it can be grown in the footpads of armadillos",
          "BCG provides some protection against Mycobacterium leprae infection"
        ]},
        {t:"note", label:"Terms defined", text:"An obligate intracellular pathogen can only replicate inside a host cell. In vitro means in artificial culture; in vivo means in a living animal. BCG stands for bacille Calmette-Guerin, the live attenuated mycobacterial vaccine used against tuberculosis, which gives partial cross-protection here because the two mycobacteria share antigens. The preference for 32 to 34 degrees explains the distribution of lesions: the nose, ears, hands, feet and superficial nerves are the coolest parts of the body."},
        {t:"head", text:"Clinical features: the two poles"},
        {t:"prose", text:"Leprosy is the clearest example in pathology of one organism giving two opposite diseases according to the host response. The determinant is the **strength of the Th1 response**, and everything else follows from it."},
        {t:"table", title:"Table No. 12 · Tuberculoid against lepromatous leprosy: clinical features {MK}", head:["Feature","Tuberculoid leprosy","Lepromatous leprosy"], rows:[
          ["**Severity**","**Milder form**","**Severe form**"],
          ["**Immune response**","Th1 response with interleukin 2 and interferon gamma, giving an **effective macrophage response**","**Weak Th1 response**, giving **weak cell mediated immunity**"],
          ["**Control of the organism**","**Strong cell mediated immunity** with **low microbial burden**","**Inability to control bacteria**, with **high microbial burden**"],
          ["**Distribution**","**Asymmetric involvement of large peripheral nerves**","**Symmetric skin thickening and nodules**"],
          ["**Skin**","Dry, scaly skin lesions with loss of sensation","Covered in the morphology table below"]
        ]},
        {t:"table", title:"Table No. 13 · Tuberculoid against lepromatous leprosy: morphology {MK}", head:["Feature","Tuberculoid leprosy","Lepromatous leprosy"], rows:[
          ["**Sites involved**","Skin and large peripheral nerves","Skin, peripheral nerves, anterior eye chamber, upper airways, testes, hands and feet"],
          ["**Skin lesions**","Lesions with elevated margins and pale depressed centers","**Macular, papular or nodular lesions**, progressing to **leonine facies**"],
          ["**Nerves**","**Enclosed and destroyed by granulomatous inflammation**, giving **anesthesia**","Involved as part of the widespread infiltration"],
          ["**Histology**","**Tuberculosis-like granulomas**","**Lipid laden macrophages**, called **lepra cells**, containing masses of acid fast bacilli called **globi**"],
          ["**Bacterial load**","**Bacilli almost never found**, so this is **paucibacillary leprosy**","**Abundant organisms**, so this is **multibacillary leprosy**"]
        ]},
        {t:"note", label:"Terms defined", text:"A macule is a flat coloured skin lesion; a papule is raised and solid; a nodule is larger and deeper. Leonine facies means a lion-like face, produced by diffuse thickening of the facial skin with loss of eyebrows. Anesthesia here means loss of sensation in the skin supplied by a destroyed nerve, which is why painless burns and ulcers are the common complication. Paucibacillary means few bacilli; multibacillary means many. Globi are the clumps of bacilli packed inside a lepra cell."},
        {t:"figure", slot:"m8.2-f15", label:"Figure No. 15", caption:"Leprosy: two types of inflammatory infiltrate. Panel A shows dense dermal macrophage infiltration around adnexa, vessels and nerves, producing subcutaneous nodules; panel B shows dense chronic lymphocytic and macrophage infiltration into large nerve bundles, producing mononeuropathy.", describes:"Two paired histologic panels of pink dermis. In the left panel a dense blue cellular infiltrate surrounds skin appendages and small vessels; in the right panel a similar infiltrate fills and expands a large nerve bundle."},
        {t:"key", label:"Reading Figure No. 15", items:[
          "**Panel A**: dense dermal macrophage infiltration surrounding adnexa, vessels and nerves, resulting in **subcutaneous nodules**",
          "**Panel B**: dense chronic lymphocytic and macrophage infiltration into large nerve bundles, resulting in **mononeuropathy**"
        ]},
        {t:"figure", slot:"m8.2-f16", label:"Figure No. 16", caption:"Lepromatous leprosy. Acid-fast bacilli, the red snappers, within macrophages.", describes:"A pale histologic field with blue-stained macrophage nuclei and dense clusters of short bright red rod-shaped bacilli packed in the cytoplasm of the macrophages."},
        {t:"prose", text:"The **red snappers** of Figure No. 16 are the acid fast bacilli stained red inside the **lepra cells**. Finding them in quantity is what makes a case **multibacillary** and therefore **lepromatous**, and their absence is what makes the tuberculoid pole **paucibacillary**."}
      ]
    },
    {
      id: "m8.2-s21",
      title: "XXI. Syphilis: Treponema pallidum",
      blocks: [
        {t:"prose", text:"**Syphilis** is a chronic sexually transmitted infection with varied clinical and pathologic manifestations, **caused by Treponema pallidum, a spirochete**. A **spirochete** is a long, thin, helically coiled bacterium. The organism is too slender to be seen on Gram stain and is instead **visualized by silver stains or immunofluorescence**."},
        {t:"key", label:"Two practical facts", items:[
          "Treponema pallidum cannot be easily grown in culture, which is why diagnosis is serologic",
          "**Transplacental transmission occurs readily**, although **appropriate penicillin treatment markedly reduces transmission**"
        ]},
        {t:"figure", slot:"m8.2-f17", label:"Figure No. 17", caption:"Stages of syphilis and their pathology, from the primary chancre through secondary and latent disease to tertiary neurosyphilis, aortitis and gummas, with the congenital forms set out alongside.", describes:"A flow diagram with stage boxes down the left, primary, secondary, latent, tertiary and congenital, each linked to its pathologic manifestations on the right, including chancre, palmar rash, lymphadenopathy, condyloma latum, neurosyphilis subtypes, aortitis, gummas, and the infantile and childhood congenital features."},
        {t:"table", title:"Table No. 14 · The stages of syphilis", head:["Stage","Features"], rows:[
          ["**Primary syphilis**","Occurs 2 to 6 weeks after infection. A **chancre** forms at the site of treponemal invasion: a single, firm, nontender, raised red lesion {MK}. The **chancre heals with or without therapy**. It **contains numerous spirochetes**, giving **hematogenous and lymphatic dissemination**"],
          ["**Secondary syphilis**","Occurs 2 to 10 weeks after the primary chancre, in about **75% of untreated patients**. There are painless superficial silvery-gray lesions of skin and mucosa, and the skin lesions often involve palms and soles. **Condylomata lata** are **broad based elevated plaques in moist areas**. There may be **lymphadenopathy, mild fever, malaise and weight loss**. It is **followed by a latent stage**"],
          ["**Tertiary syphilis**","Affects **one third of untreated patients**, at **2 to 50 years**. There are **three major manifestations**. **Cardiovascular syphilis** takes the form of **syphilitic aortitis** {HL}, giving dilatation of the aortic root and arch, then aortic valve insufficiency and aneurysms of the proximal aorta. **Neurosyphilis** is **symptomatic or asymptomatic**, and the cerebrospinal fluid shows pleocytosis, raised protein and low glucose {MK}. **Benign tertiary syphilis** gives **gummas in bone, skin and mucous membranes**, where gummas are nodular lesions probably related to delayed hypersensitivity"],
          ["**Congenital syphilis**","Occurs most frequently with maternal primary or secondary syphilis. **Untreated**, there is **25% intrauterine death** and **25% perinatal death**. **Infantile syphilis** {HL} shows manifestations within the first 2 years: **snuffles**, which is **nasal discharge and congestion**, a **desquamating or bullous rash**, **hepatomegaly** and **skeletal abnormalities**. **Tardive syphilis** {HL} shows manifestations occurring after 2 years"]
        ]},
        {t:"note", label:"Terms defined", text:"A chancre is the painless ulcer of primary syphilis. Condylomata lata are the flat warty plaques of secondary syphilis, not to be confused with condylomata acuminata, which are viral genital warts. Latent means the organism is present with no clinical signs. Aortitis is inflammation of the aortic wall; destroying its elastic tissue lets the root dilate, which stretches the valve ring and causes regurgitation. An aneurysm is a localised dilatation of a vessel. Pleocytosis is an increased cell count in the cerebrospinal fluid. A gumma is a rubbery granulomatous mass. Delayed hypersensitivity is a T cell mediated reaction appearing over days. Tardive means late."},
        {t:"figure", slot:"m8.2-f18", label:"Figure No. 18", caption:"Syphilitic chancre on the scrotum in primary syphilis.", describes:"A clinical photograph of the scrotum with a single well defined round red ulcer with a raised firm border."},
        {t:"prose", text:"Note in Figure No. 18 the single lesion with a regular, firm, raised border. Set against the **irregular, painful** ulcer of chancroid described earlier, this is the comparison most often asked."},
        {t:"figure", slot:"m8.2-f19", label:"Figure No. 19", caption:"Syphilis in the liver, or hepar lobatum, with gummas stained blue; seen in tertiary syphilis.", describes:"A histologic field of liver in which irregular blue-staining fibrous scars with central pale necrotic material divide the pink hepatic parenchyma into lobulated masses."},
        {t:"prose", text:"**Hepar lobatum** means a lobulated liver. The **gummas** scar and contract, and the pull of those scars carves the liver surface into coarse lobules, which is the gross counterpart of the blue fibrous bands in this section."},
        {t:"figure", slot:"m8.2-f20", label:"Figure No. 20", caption:"Placental syphilis: Treponema pallidum spirochetes shown by Steiner silver stain in histologic sections.", describes:"A golden brown histologic field in which numerous slender black corkscrew-shaped organisms are scattered through the tissue."},
        {t:"prose", text:"Figure No. 20 shows why **congenital syphilis** is so damaging. The organisms are present **in the placenta in large numbers**, so the fetus is exposed continuously rather than at one moment, and the **silver stain** is what makes the otherwise invisible spirochetes visible."},
        {t:"head", text:"Serologic diagnosis"},
        {t:"table", title:"Table · The two classes of syphilis serology", head:["Class","Tests","What they detect and how they are used"], rows:[
          ["**Nontreponemal tests**","**RPR** and **VDRL**","They detect antibodies to a cardiolipin, cholesterol and lecithin antigen, so they are **nonspecific**. A positive nontreponemal test must be confirmed with a treponemal test"],
          ["**Treponemal tests**","**FTA-ABS** or **Treponema pallidum enzyme immunoassay**","They detect antibody against the organism itself and serve as the confirmatory test"]
        ]},
        {t:"table", title:"Table · Sensitivity of serology by stage", head:["Stage","Sensitivity"], rows:[
          ["**Primary**","Both tests are only 70% to 85% sensitive"],
          ["**Secondary**","**Both are more than 95% sensitive**"],
          ["**Tertiary and latent**","**Treponemal tests are very sensitive**"]
        ]},
        {t:"note", label:"Terms defined", text:"RPR stands for rapid plasma reagin and VDRL for Venereal Disease Research Laboratory; both measure antibody against lipid released from damaged cells, which is why other conditions can give false positives. FTA-ABS stands for fluorescent treponemal antibody absorption. The practical consequence of the sensitivity table is that a negative serology early in primary syphilis does not exclude the disease."}
      ]
    },
    {
      id: "m8.2-s22",
      title: "XXII. Lyme Disease: Borrelia burgdorferi",
      blocks: [
        {t:"prose", text:"**Lyme disease** is **transmitted by Ixodes deer ticks** {BK}. The species named in the trans are **Borrelia burgdorferi**, carried by **rodents**, and **Borrelia garinii**, carried **from birds**. Like syphilis it is a spirochetal disease that unfolds in **stages**, each with its own organ targets."},
        {t:"table", title:"Table No. 15 · The three stages of Lyme disease", head:["Stage","Features"], rows:[
          ["**Early localized**","**Erythema migrans**, an expanding erythematous lesion, often with a pale center. There is **often fever and lymphadenopathy**. It is **present in 80% of patients** and spontaneously disappears in 4 to 12 weeks"],
          ["**Early disseminated**","**Hematogenous spread**, with **secondary skin lesions** and migratory joint and muscle pain. **Borrelia afzelii** gives a blue to red swelling of the earlobe or nipple"],
          ["**Late disseminated**","**Chronic arthritis**, which may severely damage large joints, and less often polyneuropathy and encephalitis"]
        ]},
        {t:"figure", slot:"m8.2-f21", label:"Figure No. 21", caption:"Stages of Lyme disease, showing the immune response and the clinical features of early localized, early disseminated and late disseminated disease against time after infection.", describes:"A combined timeline and graph. The upper band labels the three stages and their clinical features, while curves below plot the innate, T cell and antibody responses against weeks to months after infection."},
        {t:"prose", text:"The graph in Figure No. 21 makes one point worth holding on to: the **antibody response rises late**, after the erythema migrans has already appeared and often resolved. That is why **early localized disease is a clinical diagnosis** and why **serology taken too early can be negative**."},
        {t:"key", label:"Diagnosis", items:[
          "**Diagnosis is mainly by serology**",
          "**PCR may be performed on infected tissue**"
        ]},
        {t:"note", label:"Terms defined", text:"Erythema migrans means migrating redness; the lesion expands outwards from the bite while clearing centrally, which gives the target or bull's eye appearance. Migratory pain moves from joint to joint. Polyneuropathy is damage to many peripheral nerves. Encephalitis is inflammation of the brain."}
      ]
    },
    {
      id: "m8.2-s23",
      title: "XXIII. Anaerobic Infections: The Clostridia",
      blocks: [
        {t:"prose", text:"Clostridium species are gram positive, anaerobic, spore forming bacilli, whose **spores are present in soil**. **Anaerobic** means they grow only where there is little or no oxygen, which is why dead and devitalised tissue is their habitat and why these are wound and food diseases rather than airborne ones."},
        {t:"table", title:"Table · The four clostridial diseases", head:["Organism","Disease"], rows:[
          ["**Clostridium perfringens** and **Clostridium septicum**","They cause cellulitis and myonecrosis of traumatic and surgical wounds, giving **gas gangrene**. They may also cause uterine myonecrosis in illegal abortions {MK} and **intestinal infection with severe sepsis**"],
          ["**Clostridium tetani** {MK}","**Tetanus**. It proliferates in puncture wounds or the neonatal umbilical stump. Its **neurotoxin increases muscle tone** and causes **generalized skeletal muscle spasms**, with **classic lockjaw**. Prevention is with tetanus toxoid, which is **formalin-fixed tetanus toxin**"],
          ["**Clostridium botulinum** {MK}","**Botulism**. It grows in inadequately cooked foods. Its **neurotoxin blocks synaptic acetylcholine release**, giving flaccid paralysis of respiratory and skeletal muscles"],
          ["**Clostridioides difficile**","It proliferates with intestinal dysbiosis, most often after antibiotic treatment. Its **toxin causes pseudomembranous colitis** {MK}"]
        ]},
        {t:"note", label:"Terms defined", text:"Cellulitis is spreading infection of the soft tissue. Myonecrosis is death of muscle. Gas gangrene is myonecrosis with gas bubbles in the tissue. Lockjaw, or trismus, is the inability to open the mouth because the masseters are in spasm. Dysbiosis is a disturbance of the normal gut flora, which antibiotics cause by killing the competing organisms. Pseudomembranous colitis is colitis with adherent yellow plaques of fibrin, mucus and neutrophils on the mucosa."},
        {t:"head", text:"Clostridia: pathogenesis"},
        {t:"table", title:"Table No. 16 · Pathogenesis of the clostridia {HL}", head:["Organism","Mechanism"], rows:[
          ["**Clostridium perfringens**","It requires tissue death or an anaerobic environment for growth. **Collagenase and hyaluronidase degrade extracellular matrix**, permitting **tissue invasion**. The **major virulence factor is alpha toxin**, a **phospholipase that destroys cell membranes** by attacking **lecithin**, causing **myonecrosis**, and having **sphingomyelinase activity** that gives **nerve sheath damage**. Its enterotoxin forms pores in intestinal epithelial cells, giving cell lysis and disruption of tight junctions and therefore **diarrhea**"],
          ["**Clostridium botulinum**","Botulinum toxin blocks acetylcholine release at the neuromuscular junction. It **binds gangliosides on motor neurons**, and its **A fragment cleaves synaptobrevin**, which **prevents vesicle fusion**. The result is flaccid paralysis with or without respiratory failure"],
          ["**Clostridium tetani**","Tetanus toxin blocks release of the inhibitory neurotransmitter GABA, giving **spastic paralysis**"]
        ]},
        {t:"note", label:"Terms defined", text:"Collagenase and hyaluronidase digest collagen and hyaluronic acid, the scaffolding of connective tissue, so the infection spreads along planes. A phospholipase cuts membrane phospholipids; lecithin and sphingomyelin are two of them. Tight junctions seal neighbouring epithelial cells, so breaking them lets fluid leak into the gut lumen. Gangliosides are glycolipids on the nerve terminal surface. Synaptobrevin is one of the proteins that lets a neurotransmitter vesicle fuse with the terminal membrane. GABA is gamma aminobutyric acid, the main inhibitory neurotransmitter."},
        {t:"ai", title:"See AI explanation: two neurotoxins, opposite paralyses", items:[
          {t:"p", text:"The trans gives botulinum toxin as flaccid paralysis and tetanus toxin as spastic paralysis. The reason both are true is set out here."},
          {t:"h", text:"They cut the same kind of machinery"},
          {t:"p", text:"Both toxins are proteases that cleave the fusion proteins a nerve terminal needs to release its vesicles. Mechanically they do the same job."},
          {t:"h", text:"They act on opposite neurons"},
          {t:"p", text:"Botulinum toxin stays at the neuromuscular junction and silences the motor neuron, so acetylcholine is never released and the muscle cannot contract. That is flaccid paralysis."},
          {t:"p", text:"Tetanus toxin travels up the motor axon into the spinal cord and silences the inhibitory interneuron instead, so GABA is never released. With inhibition removed, the motor neuron fires without restraint and the muscle contracts continuously. That is spastic paralysis and lockjaw."},
          {t:"h", text:"The rule to carry"},
          {t:"p", text:"Block the excitatory signal and the muscle goes limp; block the brake on the excitatory signal and the muscle goes rigid."}
        ]},
        {t:"head", text:"Clostridia: morphology"},
        {t:"figure", slot:"m8.2-f22", label:"Figure No. 22", caption:"Clostridium perfringens, showing the characteristic boxcar shaped bacilli.", describes:"A pale smear field crossed by numerous short, thick, rectangular purple rods with blunt squared ends, scattered singly and in pairs."},
        {t:"key", label:"What is seen", items:[
          "**Boxcar shaped bacilli**",
          "The most significant lesions are caused by Clostridium perfringens",
          "**Clostridial cellulitis**: foul odor with thin, discolored exudate, **rapid, widespread tissue necrosis**, and necrosis disproportionate to the neutrophilic inflammation",
          "**Gas gangrene**: **marked edema with enzymatic myonecrosis**, **gas bubbles from bacterial fermentation**, muscle becoming soft, blue-black and friable, and histology showing severe myonecrosis, hemolysis and vascular thrombosis"
        ]},
        {t:"note", label:"Terms defined", text:"Friable means crumbling easily when handled. Hemolysis is destruction of red cells, here caused by the same phospholipase that destroys muscle membranes. Necrosis disproportionate to the neutrophilic inflammation is a useful diagnostic phrase: the toxin kills tissue faster than the body can send neutrophils, so a very dead lesion contains surprisingly few inflammatory cells."}
      ]
    },
    {
      id: "m8.2-s24",
      title: "XXIV. Obligate Intracellular Bacteria: Chlamydial Infections",
      blocks: [
        {t:"prose", text:"**Chlamydia** is a **small gram negative, obligate intracellular bacterium**. It cannot generate its own energy, so it must live inside a host cell, and that requirement shapes both its life cycle and the way it is diagnosed."},
        {t:"table", title:"Table · The two forms of the chlamydial life cycle", head:["Form","Properties"], rows:[
          ["**Elementary body**","The **infectious, metabolically inactive form**, which is what passes between cells and between people"],
          ["**Reticulate body**","The **metabolically active, replicative form**, which exists only inside the host cell"]
        ]},
        {t:"key", label:"How it survives inside the cell", items:[
          "It **replicates within a membrane bound inclusion**",
          "That inclusion **prevents phagolysosome formation** and **protects against autophagy**"
        ]},
        {t:"table", title:"Table · Disease by serotype", head:["Serotype","Disease"], rows:[
          ["**D to K**","**Urogenital infection and inclusion conjunctivitis**"],
          ["**L1 to L3**","**Lymphogranuloma venereum**"],
          ["**A to C**","**Trachoma**"]
        ]},
        {t:"note", label:"Terms defined", text:"A serotype is a subgroup of a species distinguished by its surface antigens. An inclusion is the membrane-bound vacuole in which chlamydiae multiply, visible as a body within the host cell cytoplasm. Autophagy is the cell's own self-digestion pathway. Trachoma is chronic conjunctival infection that scars the eyelid and is a leading infectious cause of blindness worldwide."},
        {t:"head", text:"Genital Chlamydia trachomatis"},
        {t:"key", label:"Clinical features", items:[
          "It is the most common bacterial sexually transmitted infection worldwide, although **in our country it is Neisseria gonorrhoeae**",
          "**Clinical features resemble Neisseria gonorrhoeae**: **urethritis, epididymitis and pelvic inflammatory disease**",
          "It is **frequently asymptomatic, especially in females**",
          "**Diagnosis** is by nucleic acid amplification testing on a genital swab or urine, because **Chlamydia trachomatis cannot be cultured**"
        ]},
        {t:"head", text:"Lymphogranuloma venereum, serotypes L1 to L3"},
        {t:"key", label:"Clinical course", items:[
          "It is a **chronic, ulcerative disease**",
          "A **small genital papule** is followed by **tender regional lymphadenopathy**",
          "Lymph nodes show granulomatous inflammation with stellate abscesses, which are **irregularly shaped foci of necrosis containing neutrophils**",
          "**Chronic disease** leads to **fibrosis**, then **lymphedema and anogenital strictures**"
        ]},
        {t:"note", label:"Terms defined", text:"Epididymitis is inflammation of the epididymis. A stellate abscess is star-shaped rather than round, and is characteristic of lymphogranuloma venereum and of cat scratch disease. Lymphedema is swelling caused by obstructed lymphatic drainage."}
      ]
    },
    {
      id: "m8.2-s25",
      title: "XXV. Fungal Infections: The Three Structural Groups",
      blocks: [
        {t:"prose", text:"**Fungi are eukaryotic organisms with cell walls**. **Eukaryotic** means their DNA sits in a true nucleus, which is what separates them from all the bacteria above and why antibacterial drugs do not touch them. For the purposes of this module they come in **three structural groups**, and almost every diagnostic clue in the fungal half follows from which group an organism belongs to."},
        {t:"table", title:"Table · Yeasts, molds and dimorphic fungi", head:["Group","Structure","Members in this module"], rows:[
          ["**Yeasts**","Round to oval, unicellular, **reproducing mainly by budding**. **Pseudohyphae** are elongated buds that fail to detach, forming chains","**Candida species**, **Cryptococcus neoformans**, **Pneumocystis jirovecii**"],
          ["**Molds**","Composed of **threadlike hyphae**, also called **true hyphae**, which grow and divide at their tips. They **may produce conidia**, which **easily become airborne**","**Aspergillus species**, especially **Aspergillus fumigatus**, and the **Mucormycotina**"],
          ["**Dimorphic fungi**","**Yeast form at body temperature**, **mold form at room temperature**","**Histoplasma capsulatum**, **Blastomyces dermatitidis**, **Coccidioides immitis** or **Coccidioides posadasii**"]
        ]},
        {t:"note", label:"Terms defined", text:"Budding is reproduction by growing a daughter cell out of the parent and pinching it off. A hypha is a filament of fungal cells; true hyphae are continuous tubes, while pseudohyphae are chains of budding yeasts constricted at each junction, which is how the two are told apart. Conidia are asexual spores, and because they are light and dry they are inhaled, which is why mold diseases start in the lung. Dimorphic means having two forms; the temperature switch means the same organism looks like a mold in the environment and a yeast in tissue."},
        {t:"checks", label:"Mnemonic", title:"Which group is it?", tone:"accent", style:"letters", items:[
          {t:"Y · Yeast", sub:"Round, budding, unicellular; pseudohyphae if buds do not detach"},
          {t:"M · Mold", sub:"Threadlike hyphae growing at the tips, with airborne conidia"},
          {t:"D · Dimorphic", sub:"Yeast at body temperature, mold at room temperature"}
        ]}
      ]
    },
    {
      id: "m8.2-s26",
      title: "XXVI. Candidiasis",
      blocks: [
        {t:"prose", text:"Candida albicans is the most prevalent fungal pathogen of humans, and **most fungal infections are opportunistic**. It is a normal commensal of skin, mouth, gastrointestinal tract and vagina, so disease occurs when normal barriers or host defenses are impaired rather than when the organism arrives."},
        {t:"table", title:"Table · Who gets candidiasis, and how badly", head:["Setting","Features"], rows:[
          ["**Superficial infection in otherwise healthy people**","**Vaginitis and diaper rash**. **Risk is increased in diabetes and burns**"],
          ["**Invasive or disseminated candidiasis**","**Intravenous lines and catheters** give **bloodstream infection**. Neutropenia is the major risk for severe disseminated disease, because neutrophils are the one that has the major response in fungal infection"]
        ]},
        {t:"table", title:"Table · Candida virulence mechanisms and host defense", head:["Side","Mechanisms"], rows:[
          ["**Three important virulence mechanisms**","**Adhesion**, by adhesins that bind host cells; **tissue invasion**, by **secreted aspartyl proteinases**, of which there are **at least 9**, that **degrade extracellular matrix**; and **biofilm formation**, especially on implanted medical devices. **Catalase** also lets the organism **resist oxidative killing**"],
          ["**Major host defense**","**Neutrophils and macrophages** carry out **phagocytosis and killing**, and Th17 cells recruit neutrophils and monocytes"]
        ]},
        {t:"key", label:"The immunologic consequence", items:[
          "Defective T cell or Th17 immunity gives recurrent mucocutaneous candidiasis",
          "**Defective neutrophils give invasive, disseminated candidiasis**",
          "The level of the defect therefore predicts the level of the disease"
        ]},
        {t:"note", label:"Terms defined", text:"An aspartyl proteinase is a protein-cutting enzyme that uses an aspartate residue in its active site. Catalase breaks down hydrogen peroxide, which is one of the weapons a phagocyte uses, so a catalase-positive organism survives the oxidative burst better. Th17 cells are a helper T cell subset whose cytokines recruit neutrophils to epithelial surfaces, which is why losing them specifically produces chronic surface candidiasis rather than bloodstream disease."},
        {t:"head", text:"Candida: morphology"},
        {t:"figure", slot:"m8.2-f23", label:"Figure No. 23", caption:"Pseudohyphae and budding yeast of Candida species.", describes:"A dark stained field showing long chains of elongated fungal cells constricted at their junctions, with rounded budding yeast forms attached along their length."},
        {t:"key", label:"What Candida looks like in tissue", items:[
          "**Budding yeast**",
          "**Pseudohyphae**, which are an **important diagnostic clue**: a chain of budding yeast cells joined end to end at constrictions",
          "**Less commonly, true septate hyphae**",
          "Organisms are visible on hematoxylin and eosin, but are **better demonstrated with GMS** and **PAS**"
        ]},
        {t:"note", label:"Terms defined", text:"Septate means divided by cross walls. GMS stands for Gomori methenamine silver, which stains fungal walls black. PAS stands for periodic acid-Schiff, which stains them magenta. Both are used because fungi can be hard to see against pink tissue on a routine stain. Candida is unusual in showing yeasts, pseudohyphae and true hyphae together, and that mixture is itself a diagnostic clue."},
        {t:"head", text:"Mucocutaneous candidiasis"},
        {t:"table", title:"Table · The three mucocutaneous forms", head:["Form","Features"], rows:[
          ["**Oral thrush**","**Gray-white, dirty-looking pseudomembranes** composed of **organisms plus inflammatory debris**. It is associated with newborns, broad spectrum antibiotics, steroids and HIV"],
          ["**Esophagitis**","Common in AIDS and hematologic malignancies. It presents with **dysphagia and retrosternal pain**, and shows **white plaques or pseudomembranes**"],
          ["**Vaginitis**","**Intense itching** with **thick, curd-like discharge**. It is common with diabetes, pregnancy and oral contraceptives"]
        ]},
        {t:"note", label:"Terms defined", text:"Dysphagia is difficulty swallowing; retrosternal means behind the breastbone. The common thread in all three settings is a change in local conditions, whether loss of competing bacteria after antibiotics, a sugar-rich environment in diabetes, or suppressed T cell immunity, rather than exposure to a new organism."},
        {t:"head", text:"Invasive candidiasis"},
        {t:"key", label:"Patterns and risk", items:[
          "It **results from blood borne dissemination** {BK}",
          "**Common patterns**: **renal abscesses**, myocardial abscesses and endocarditis, brain microabscesses and meningitis, **endophthalmitis** and **hepatic abscesses**",
          "It may produce suppurative inflammation, granulomas, or little inflammation, **depending on immune status**",
          "The **major risk is profound neutropenia after chemotherapy**, and it is associated with prosthetic valves or intravenous drug use"
        ]},
        {t:"note", label:"Terms defined", text:"Endophthalmitis is infection inside the eyeball. A microabscess is an abscess visible only under the microscope. The observation that the inflammatory response varies with immune status is worth holding on to: in a severely neutropenic patient, tissue packed with organisms may show almost no inflammation at all, so absence of pus does not exclude infection."}
      ]
    },
    {
      id: "m8.2-s27",
      title: "XXVII. Cryptococcosis",
      blocks: [
        {t:"prose", text:"**Cryptococcosis** is **caused by Cryptococcus neoformans and Cryptococcus gattii**, which are **both encapsulated yeasts**, and is **acquired by inhalation from environmental sources**. The capsule is the whole story of this organism: it is the virulence factor, the morphologic hallmark and the diagnostic target all at once."},
        {t:"table", title:"Table · The two species", head:["Species","Features"], rows:[
          ["**Cryptococcus neoformans**","Found in soil, especially with pigeon guano or **droppings** {HL}. It is **mainly opportunistic**, **especially in AIDS and immunosuppression**, but **may cause meningoencephalitis in otherwise healthy individuals** {BK}. High dose corticosteroids are a major risk factor"],
          ["**Cryptococcus gattii**","It **can infect immunocompetent hosts** and may produce large mass-like lesions mimicking neoplasms"]
        ]},
        {t:"head", text:"Cryptococcosis: pathogenesis"},
        {t:"table", title:"Table · Virulence factors", head:["Factor","Actions"], rows:[
          ["**Polysaccharide capsule**, the **major virulence factor**, made of **glucuronoxylomannan** {HL}","It inhibits phagocytosis by alveolar macrophages, reduces leukocyte migration and inflammatory cell recruitment, and **reduces antibody mediated phagocytosis**"],
          ["**Melanin production** {HL}","It has an **antioxidant effect**, helps resist antifungal agents, **binds iron** and provides cell wall integrity"],
          ["**Phospholipases**","They **facilitate tissue invasion**"],
          ["**Urease**","It helps the organism resist the environment within phagocytic cells"]
        ]},
        {t:"note", label:"Terms defined", text:"Guano is accumulated bird droppings. Meningoencephalitis is inflammation of both the meninges and the brain. Glucuronoxylomannan is the main polysaccharide of the cryptococcal capsule. Melanin is a dark pigment that mops up reactive oxygen species, which is why it is described as an antioxidant here. Urease splits urea into ammonia and carbon dioxide, which raises the local pH inside a phagosome and makes it less hostile."},
        {t:"head", text:"Cryptococcosis: morphology"},
        {t:"key", label:"What is seen and how it is found", items:[
          "In humans there are yeast forms only, with **no pseudohyphae or hyphae**",
          "There is a **characteristic thick gelatinous polysaccharide capsule**",
          "The capsule stains intense red with PAS and mucicarmine",
          "Cryptococcal antigen may be detected in blood or cerebrospinal fluid by immunoassay",
          "Cryptococcus gattii can form a solitary pulmonary granuloma resembling the **circumscribed coin lesion caused by Histoplasma species**"
        ]},
        {t:"figure", slot:"m8.2-f24", label:"Figure No. 24", caption:"Mucicarmine stain of cryptococci in the Virchow-Robin perivascular space of the brain: the soap-bubble lesion.", describes:"A yellow stained brain section in which a perivascular space is distended and filled with round organisms whose thick capsules stain bright red, giving a cluster of bubble-like clear haloes."},
        {t:"prose", text:"The **soap bubble lesion** of Figure No. 24 is produced by capsules rather than by cells. The yeasts accumulate in the **Virchow-Robin perivascular spaces**, the sleeves of space around small vessels entering the brain, and because the gelatinous capsule evokes **little inflammation**, what is left is a cluster of clear rounded spaces."},
        {t:"note", label:"Terms defined", text:"Mucicarmine is a stain for mucin that also stains the cryptococcal capsule deep red, which is how this organism is distinguished from other small yeasts. The Virchow-Robin space is the fluid-filled gap between a small vessel and the brain tissue around it."}
      ]
    },
    {
      id: "m8.2-s28",
      title: "XXVIII. Pneumocystis jirovecii",
      blocks: [
        {t:"prose", text:"**Pneumocystis jirovecii** is a **yeast-like fungus** and an important opportunistic infection in immunocompromised patients. It **primarily causes lung infection**, giving a **rapidly progressive bilateral pneumonia**, and it was historically prominent in patients with AIDS."},
        {t:"key", label:"Transmission and forms", items:[
          "**Transmission is believed to be airborne**",
          "There are **3 forms**: **trophozoites**, **sporocytes** and **cysts**",
          "The **cysts** have a **characteristic cup-shaped appearance**, or are oval with a central dot"
        ]},
        {t:"figure", slot:"m8.2-f25", label:"Figure No. 25", caption:"Pneumocystis jirovecii cysts. The left panel shows the foamy intraalveolar exudate on routine stain, and the right panel shows the cysts themselves on silver stain.", describes:"Two paired panels. The left is a pink histologic field with alveoli filled by a pale frothy exudate; the right is a pale green field in which dark grey-black rounded cysts, some cup-shaped and some with a central dot, lie in clusters."},
        {t:"key", label:"Reading Figure No. 25", items:[
          "The **routine stain** shows the **foamy alveolar exudate**, which is the clue that something is filling the alveoli",
          "The **silver stain** shows the **organisms**, which are not visible on the routine stain",
          "This is why a **silver stain is requested** whenever this diagnosis is considered"
        ]},
        {t:"note", label:"Terms defined", text:"A trophozoite is the feeding, growing form; a cyst is the walled, resistant form. Bilateral means affecting both lungs. The organism does not grow in culture, so diagnosis rests on seeing the cysts in induced sputum or lavage fluid, which is why the stain matters so much here."}
      ]
    },
    {
      id: "m8.2-s29",
      title: "XXIX. The Molds: Aspergillosis and Mucormycosis",
      blocks: [
        {t:"head", text:"Aspergillosis: Aspergillus species"},
        {t:"prose", text:"**Aspergillus** is a **ubiquitous mold**, and Aspergillus fumigatus is the most common pathogenic species. It is **acquired by inhalation of airborne conidia**, so the lung is the major portal of entry."},
        {t:"key", label:"Risk and disease patterns", items:[
          "**Major predisposing factors** {HL}: **neutropenia** and **corticosteroid use**",
          "Major disease patterns {HL}: **allergic bronchopulmonary aspergillosis**, which is often in asthmatic patients, and **invasive aspergillosis**, in **immunocompromised patients**",
          "**Aflatoxin** causes **hepatotoxicity and increased risk of liver cancer**, and the organisms producing it grow on the surface of corn and peanuts"
        ]},
        {t:"note", label:"Terms defined", text:"Ubiquitous means present everywhere, so exposure is universal and it is the host, not the exposure, that decides whether disease occurs. Allergic bronchopulmonary aspergillosis is a hypersensitivity reaction to the fungus colonising the airways, not an invasive infection. Aflatoxin is a fungal toxin that causes a characteristic mutation in the TP53 tumour suppressor gene, which is the link to hepatocellular carcinoma."},
        {t:"head", text:"Aspergillus: morphology"},
        {t:"table", title:"Table · The two morphologic pictures", head:["Pattern","Features"], rows:[
          ["**Aspergilloma**, also called **colonizing aspergillosis**","A brownish fungus ball within a preexisting lung cavity, made of a mass of hyphae plus proteinaceous debris. The **common presentation is recurrent hemoptysis**"],
          ["**Invasive aspergillosis**","It **occurs in immunosuppressed hosts** and shows **characteristic vascular invasion**. In the **lung** there is necrotizing pneumonia with hemorrhagic target lesions. There may be involvement of heart valves and brain, and it **may undergo hematogenous dissemination**"]
        ]},
        {t:"key", label:"What the organism looks like", items:[
          "**Aspergillus forms fruiting bodies**, seen **in lung cavities**",
          "It has septate filaments that are thick and branching at acute angles, about **40 degrees** {HL}"
        ]},
        {t:"figure", slot:"m8.2-f26", label:"Figure No. 26", caption:"Aspergillus infection. The left panel shows the gross fungus ball within a lung cavity, and the right panel shows the septate hyphae branching at acute angles on silver stain.", describes:"Two paired panels. The left is a gross cut surface of lung with a rounded brown mass sitting inside a cavity; the right is a green-stained field crossed by dark, evenly thick, cross-walled filaments branching repeatedly at narrow angles."},
        {t:"head", text:"Mucormycosis, also called zygomycosis"},
        {t:"prose", text:"**Mucormycosis** is an opportunistic infection caused by environmental Mucormycotina. The **important genera** are **Mucor, Rhizopus, Rhizomucor and Cunninghamella**. These organisms are **harmless to most immunocompetent individuals**, and it is usually acquired by inhalation of airborne spores."},
        {t:"key", label:"Major predisposing factors", items:[
          "**Neutropenia and corticosteroid use**",
          "**Diabetes mellitus**",
          "**Iron overload**",
          "**Skin barrier breakdown**, from **burns, surgery or trauma**"
        ]},
        {t:"key", label:"Morphology and clinical pattern", items:[
          "**Broad, nonseptate hyphae with frequent right-angle branching** {HL}",
          "**Major sites**: **nasal sinuses, lungs and gastrointestinal tract**",
          "**Rhinocerebral mucormycosis** is **classically associated with diabetic ketoacidosis**",
          "There is **marked angioinvasion**, giving **thrombosis, tissue necrosis and infarction**"
        ]},
        {t:"figure", slot:"m8.2-f27", label:"Figure No. 27", caption:"Meningeal blood vessels with angioinvasive Mucor species.", describes:"A purple histologic field in which a blood vessel wall is penetrated by broad, ribbon-like, pale fungal hyphae surrounded by dense inflammatory cells."},
        {t:"table", title:"Table · Aspergillus against Mucormycotina, the comparison most often asked", head:["Feature","Aspergillus species","Mucormycotina"], rows:[
          ["**Septation**","**Septate hyphae**","**Nonseptate hyphae**"],
          ["**Hyphal width**","**Thick** but regular","**Broad** and ribbon-like"],
          ["**Branching angle**","**Acute angles, about 40 degrees**","**Right angles**"],
          ["**Classic setting**","**Neutropenia** and **asthma** for the allergic form","**Diabetic ketoacidosis** for the rhinocerebral form"],
          ["**Vascular behaviour**","**Vascular invasion** with **hemorrhagic target lesions**","**Marked angioinvasion** with **thrombosis and infarction**"]
        ]},
        {t:"note", label:"Terms defined", text:"Angioinvasion is growth of the organism through the wall of a blood vessel, which both blocks the vessel and seeds the bloodstream. Diabetic ketoacidosis is a metabolic emergency of uncontrolled diabetes with acidosis and ketone production; the acidosis frees iron from its carrier proteins, and the available iron is what these fungi exploit, which ties this setting to the iron overload risk factor above. Rhinocerebral means involving the nose, sinuses and brain."}
      ]
    },
    {
      id: "m8.2-s30",
      title: "XXX. The Dimorphic Fungi",
      blocks: [
        {t:"head", text:"Histoplasmosis"},
        {t:"prose", text:"**Histoplasma capsulatum** is an **intracellular pathogen found mainly in phagocytes**, acquired by inhalation of microconidia from soil contaminated with bird or bat droppings. The single sentence to carry is that **the disease resembles tuberculosis** {HL}, and the resemblance runs through clinical course, pathogenesis and morphology alike."},
        {t:"table", title:"Table · The forms of histoplasmosis", head:["Form","Features"], rows:[
          ["**Primary pulmonary disease**","**Usually self-limited or latent**"],
          ["**Chronic apical lung disease**","A chronic upper zone infection, parallel to secondary tuberculosis"],
          ["**Disseminated disease**","**Especially in the immunocompromised**"]
        ]},
        {t:"prose", text:"It is **more severe with impaired cell mediated immunity**, which is the same dependency seen in tuberculosis and for the same reason: the organism lives inside macrophages, and only an activated macrophage can kill it."},
        {t:"head", text:"Histoplasmosis: pathogenesis"},
        {t:"flow", title:"From inhaled conidium to granuloma", nodes:[
          {t:"Lung is the portal of entry", sub:"Microconidia are inhaled from contaminated soil"},
          {t:"Survival in macrophages", sub:"The organism survives and multiplies within macrophages"},
          {t:"Th1 response", sub:"Th1 cells produce interferon gamma, which activates the macrophage"},
          {t:"Killing and amplification", sub:"Activated macrophages kill intracellular yeasts, while tumour necrosis factor recruits and stimulates more macrophages"}
        ]},
        {t:"prose", text:"**Diagnosis** is by antigen or antibody tests, culture, or tissue biopsy."},
        {t:"head", text:"Histoplasmosis: morphology"},
        {t:"key", label:"What is seen", items:[
          "Lung infection gives necrotizing granulomas that may coalesce",
          "**Healing gives fibrosis with concentric calcification**, the **tree-bark appearance** {HL}",
          "The organism is a 3 to 5 micrometre, thin-walled, pear-shaped yeast"
        ]},
        {t:"figure", slot:"m8.2-f28", label:"Figure No. 28", caption:"Histoplasmosis. The left panel shows the gross granulomatous lung lesion, and the right panel shows the small intracellular yeasts on special stain.", describes:"Two paired panels. The left is a gross brown lung with a pale rounded calcified granuloma; the right is a pale blue field containing a macrophage packed with small dark oval yeasts."},
        {t:"head", text:"Blastomycosis"},
        {t:"prose", text:"**Blastomyces dermatitidis** is a **soil-inhabiting dimorphic fungus**. There are **three clinical forms**: **pulmonary blastomycosis**, **disseminated blastomycosis**, and rare primary cutaneous blastomycosis, which follows direct inoculation into skin. Pulmonary infection usually resolves spontaneously."},
        {t:"key", label:"Blastomycosis: morphology", items:[
          "**Lung lesions are suppurative granulomas**",
          "The tissue form is a round, 5 to 15 micrometre yeast",
          "There is **characteristic broad-based budding**",
          "The **cell wall is thick and double-contoured** {HL}"
        ]},
        {t:"figure", slot:"m8.2-f29", label:"Figure No. 29", caption:"Blastomycosis, showing the round thick-walled yeast with broad-based budding (arrow).", describes:"A pink and purple histologic field dense with inflammatory cells, containing a large round yeast with a thick refractile double-contoured wall and a daughter cell attached by a wide neck, marked by an arrow."},
        {t:"prose", text:"**Broad-based budding** is the point of Figure No. 29. The daughter cell is attached by a **wide neck** rather than a narrow one, and that single feature separates Blastomyces from Cryptococcus, whose buds are narrow-based."},
        {t:"head", text:"Coccidioidomycosis"},
        {t:"prose", text:"**Coccidioidomycosis** is caused by **Coccidioides immitis or Coccidioides posadasii**, and **infection is acquired by inhalation of spores**. **Most infected individuals are asymptomatic**. Its survival trick is familiar: arthroconidia resist intracellular killing by blocking phagosome and lysosome fusion, which is the same manoeuvre used by Mycobacterium tuberculosis."},
        {t:"key", label:"Clinical behaviour", items:[
          "**About 10% develop pulmonary lesions**, and less than 1% develop disseminated disease",
          "**Dissemination commonly involves skin and meninges**",
          "Risk increases with pregnancy and suppressed T cell immunity"
        ]},
        {t:"key", label:"Coccidioidomycosis: morphology", items:[
          "Thick-walled, nonbudding spherules of 20 to 60 micrometres {HL}",
          "**Spherules contain numerous small endospores**",
          "**Rupture releases the endospores**, giving a **pyogenic reaction**",
          "Tissue response may be granulomatous, pyogenic or mixed",
          "**Progressive disease may involve multiple organs**"
        ]},
        {t:"figure", slot:"m8.2-f30", label:"Figure No. 30", caption:"Coccidioidomycosis, showing an intact spherule filled with endospores and a ruptured spherule releasing them.", describes:"Two stacked histologic panels. The upper shows a large round thick-walled spherule packed with small round endospores, labelled as intact; the lower shows a collapsed spherule with endospores spilling into the surrounding inflamed tissue, labelled as ruptured."},
        {t:"prose", text:"Figure No. 30 explains the mixed tissue reaction described above. While the **spherule is intact** the response is **granulomatous**, because there is a large walled object to surround. When it **ruptures**, the sudden release of endospores draws neutrophils, so the same lesion becomes **pyogenic**."},
        {t:"note", label:"Terms defined", text:"An arthroconidium is a spore formed by fragmentation of a hypha. A spherule is the large round tissue form unique to Coccidioides; because it does not bud, finding a nonbudding thick-walled sphere full of endospores is effectively diagnostic. Endospores here are the daughter cells inside the spherule, not the resistant bacterial spores of Clostridium and Bacillus."},
        {t:"table", title:"Table No. 17 · Summary of fungal morphology {HL}", head:["Group","Organism","Morphology"], rows:[
          ["**Yeast**","**Candida species**","**Budding yeast and pseudohyphae**"],
          ["**Yeast**","**Cryptococcus neoformans**","**Thick gelatinous polysaccharide capsule**"],
          ["**Yeast**","**Pneumocystis jirovecii**","**Cup-shaped cysts**, or **oval with central dots**"],
          ["**Mold**","**Aspergillus species**","In the **lung**, necrotizing pneumonia with hemorrhagic target lesions. **Fruiting bodies** in **lung cavities**, and **septate filaments** that are thick and branching at acute angles"],
          ["**Mold**","**Mucormycotina**","**Broad, nonseptate hyphae with frequent right-angle branching**"],
          ["**Dimorphic**","**Histoplasma capsulatum**","**Necrotizing granuloma**; pear-shaped, thin-walled, budding yeasts; healing gives a tree bark appearance"],
          ["**Dimorphic**","**Blastomyces dermatitidis**","**Thick, double contoured cell wall**"],
          ["**Dimorphic**","**Coccidioides immitis** or **Coccidioides posadasii**","**Thick, nonbudding spherules containing endospores**"]
        ]}
      ]
    },
    {
      id: "m8.2-s31",
      title: "XXXI. Final Review",
      blocks: [
        {t:"prose", text:"This section pulls together the comparisons the module keeps returning to. Nothing new is introduced here; everything below has appeared in its own section above."},
        {t:"table", title:"Table No. 18 · Summary of intracellular organisms", head:["Obligate intracellular","Facultative intracellular"], rows:[
          ["**Chlamydia species**","**Mycobacterium tuberculosis**"],
          ["**Rickettsia species**","**Mycobacterium avium complex**"],
          ["**Mycobacterium leprae**","**Listeria monocytogenes**"],
          ["","**Yersinia pestis**"],
          ["","**Histoplasma species**"],
          ["","**Cryptococcus neoformans**"]
        ]},
        {t:"note", label:"Terms defined", text:"An obligate intracellular organism cannot replicate outside a host cell at all, which is why none of the three in the left column can be grown on ordinary culture media. A facultative intracellular organism can survive inside cells but can also live outside them, which is why the organisms in the right column can be cultured."},
        {t:"table", title:"Grid 1 · The gram positive organisms at a glance", head:["Organism","Shape and stain","Signature"], rows:[
          ["**Staphylococcus aureus**","**Gram positive cocci in grape-like clusters**","**Coagulase positive**; **pyogenic with local tissue destruction**"],
          ["**Streptococcus pyogenes**","**Gram positive cocci in chains**","**M protein**; **diffuse spread with minimal destruction**; **postinfectious syndromes**"],
          ["**Enterococcus species**","**Gram positive cocci in pairs and chains**","Most common cause of nosocomial urinary tract infection"],
          ["**Corynebacterium diphtheriae**","**Gram positive rod with clubbed ends**","**Pseudomembrane**; **toxin damages heart and nerves**"],
          ["**Listeria monocytogenes**","**Gram positive rod**","**Listeriolysin O and ActA**; **gram positive bacilli in cerebrospinal fluid**"],
          ["**Bacillus anthracis**","**Large boxcar shaped spore forming rod**","**Black eschar**; **hemorrhagic mediastinitis**"],
          ["**Nocardia species**","**Branching filaments, modified acid fast**","**Beaded filaments**; **mimics tuberculosis**"]
        ]},
        {t:"table", title:"Grid 2 · The gram negative organisms at a glance", head:["Organism","Signature"], rows:[
          ["**Neisseria meningitidis**","**Capsule**; C5 to C9 deficiency raises risk 1000 to 2000 fold"],
          ["**Neisseria gonorrhoeae**","**Antigenic variation**; **asymptomatic in women**; **pelvic inflammatory disease**"],
          ["**Bordetella pertussis**","**Pertussis toxin**; **ciliary paralysis**; **marked lymphocytosis**"],
          ["**Pseudomonas aeruginosa**","**Bacterial vasculitis**; **ecthyma gangrenosum**; **cystic fibrosis and burns**"],
          ["**Yersinia pestis**","**Buboes**; **flea bite from rodents**; **Black Death**"],
          ["**Haemophilus ducreyi**","**Painful irregular ulcer**; **school of fish**"],
          ["**Klebsiella granulomatis**","**Painless ulcer**; **Donovan bodies**; **pseudoepitheliomatous hyperplasia**"]
        ]},
        {t:"table", title:"Grid 3 · Pain, borders and nodes in genital ulcer disease", head:["Disease","Pain","Border","Nodes"], rows:[
          ["**Primary syphilis**","**Painless**","**Regular, firm, raised**","Dissemination from the lesion"],
          ["**Chancroid**","**Painful**","**Irregular**","**Tender buboes in 50%**"],
          ["**Granuloma inguinale**","**Painless**","**Raised and indurated**","**Typically spared**"],
          ["**Lymphogranuloma venereum**","Papule then nodes","Small genital papule","**Tender nodes with stellate abscesses**"]
        ]},
        {t:"table", title:"Grid 4 · The fungal clues in one line each", head:["Clue seen","Organism"], rows:[
          ["**Pseudohyphae with budding yeast**","**Candida species**"],
          ["**Thick capsule, soap bubble lesion, mucicarmine red**","**Cryptococcus neoformans**"],
          ["**Cup-shaped cysts on silver stain**","**Pneumocystis jirovecii**"],
          ["**Septate hyphae branching at acute angles**","**Aspergillus species**"],
          ["**Broad nonseptate hyphae branching at right angles**","**Mucormycotina**"],
          ["**Small pear-shaped yeasts inside macrophages**","**Histoplasma capsulatum**"],
          ["**Broad-based budding, double contoured wall**","**Blastomyces dermatitidis**"],
          ["**Nonbudding spherule full of endospores**","**Coccidioides immitis**"]
        ]},
        {t:"checks", label:"Mnemonic", title:"The four acid fast or partially acid fast organisms", tone:"accent", style:"letters", items:[
          {t:"T · Tuberculosis", sub:"Mycobacterium tuberculosis, fully acid fast"},
          {t:"L · Leprosy", sub:"Mycobacterium leprae, fully acid fast"},
          {t:"N · Nocardia", sub:"Modified acid fast on the Fite Faraco stain"},
          {t:"M · MAC", sub:"Mycobacterium avium complex, a facultative intracellular mycobacterium"}
        ]}
      ]
    }
  ],
  summary: [
    "Gram positive organisms hold crystal violet in a thick peptidoglycan layer and appear purple, while gram negative organisms have a thin layer under an outer membrane and take the red counterstain.",
    "Staphylococcus aureus is a pyogenic gram positive coccus in grape-like clusters, and about 20% of people are persistent nasal carriers.",
    "The coagulase test differentiates S. aureus from the other staphylococcal species.",
    "S. aureus causes skin infections and abscesses, sepsis, pneumonia, osteomyelitis, endocarditis, food poisoning and toxic shock syndrome.",
    "Staphylococcus epidermidis causes catheter and prosthetic device infections, and Staphylococcus saprophyticus causes urinary tract infection in young females.",
    "Staphylococcal adhesins bind fibrinogen, fibronectin and vitronectin.",
    "The staphylococcal capsule and biofilm give prosthetic device adherence and inhibit phagocytosis.",
    "Protein A binds the Fc of immunoglobulin, which is immune evasion.",
    "Exfoliative toxins A and B cleave desmoglein 1, producing bullous impetigo and scalded skin syndrome by disrupting keratinocyte cell to cell adhesions.",
    "Staphylococcal superantigens cause food poisoning and toxic shock syndrome, classically with hyperabsorbent tampons in the 1970s.",
    "MRSA resistance is due to the mecA gene, which encodes an altered penicillin binding protein.",
    "MRSA is resistant to all penicillins and nearly all cephalosporins, accounts for 25% to 50% of hospital staphylococcal infections, and carries higher mortality.",
    "Staphylococci cause pyogenic inflammation with local tissue destruction, and skin infections originate from hair follicles.",
    "A furuncle is a focal skin or subcutaneous abscess, most frequent in moist hairy areas such as face, axillae, groin, legs and submammary folds.",
    "A carbuncle is a deeper infection with multiple draining sinuses, spreading beneath the deep subcutaneous fascia under the upper back and posterior neck.",
    "Hidradenitis is chronic suppurative infection of apocrine glands.",
    "Paronychia is infection of the nail bed and a felon is infection of the palmar side of the fingertips.",
    "Staphylococcal lung infection shows prominent neutrophilic infiltrates with tissue destruction and arises from a hematogenous source or after influenza.",
    "Staphylococcal scalded skin syndrome, or Ritter disease, usually affects children and causes diffuse erythema, fragile bullae and desquamation.",
    "Cleavage in scalded skin syndrome is at the stratum granulosum, whereas in toxic epidermal necrolysis, or Lyell disease, it is at the epidermal and dermal junction.",
    "Streptococci are gram positive cocci in pairs or chains and may cause the postinfectious syndromes rheumatic fever and poststreptococcal glomerulonephritis.",
    "Streptococcus pyogenes, group A, causes pharyngitis, scarlet fever, erysipelas, impetigo, rheumatic fever, toxic shock syndrome and glomerulonephritis.",
    "Streptococcus agalactiae, group B, colonises the female genital tract and causes chorioamnionitis, neonatal sepsis and meningitis.",
    "Streptococcus pneumoniae is alpha hemolytic and causes community acquired pneumonia, meningitis and lobar pneumonia.",
    "Viridans streptococci are normal oral microbiota and a common cause of endocarditis.",
    "Streptococcus mutans is the major cause of dental caries.",
    "S. pyogenes, S. agalactiae and S. pneumoniae all have antiphagocytic capsules.",
    "S. pyogenes virulence factors are M protein, which prevents phagocytosis, C5a peptidase, and pyrogenic toxin, which causes the fever and rash of scarlet fever.",
    "Virulent strains of S. pyogenes may cause rapidly progressive necrotizing fasciitis.",
    "The pneumococcal capsule is the most important virulence factor, and pneumolysin lyses host cells and increases tissue damage.",
    "Streptococcal lesions show diffuse interstitial neutrophilic infiltrates with minimal host tissue destruction, in contrast to the destructive staphylococcal lesion.",
    "Erysipelas is a rapidly spreading erythematous cutaneous swelling with a sharp, well demarcated, serpiginous border, which may form a butterfly distribution on the face.",
    "Streptococcal pharyngitis shows edema, epiglottic swelling and punctate abscesses of the tonsillar crypts, and is the major antecedent of poststreptococcal glomerulonephritis.",
    "Enterococci are commensal gut bacteria growing in pairs and chains, hard to distinguish morphologically from streptococci.",
    "Enterococcus faecalis and Enterococcus faecium are the most common cause of nosocomial urinary tract infection, and also cause meningitis, intraabdominal and wound infections.",
    "Corynebacterium diphtheriae is a slender gram positive rod with clubbed ends, spread by respiratory droplets or skin exudate.",
    "Diphtheria toxin is a phage encoded A-B toxin that blocks host cell protein synthesis, and diphtheria toxoid immunisation induces toxin-neutralizing antibodies.",
    "Respiratory diphtheria is pharyngeal, nasal or laryngeal and may damage the heart, nerves and other organs.",
    "Cutaneous diphtheria gives chronic ulcers with a dirty gray membrane and no systemic damage.",
    "Diphtheria exotoxin causes epithelial necrosis and a fibrinosuppurative exudate, forming the dirty gray to black pseudomembrane.",
    "In diphtheria the bacteria remain localized but the systemic toxin causes myocardial necrosis and polyneuritis.",
    "Listeria monocytogenes is a facultative intracellular food-borne pathogen from contaminated dairy products.",
    "Listeria risk groups are pregnant women, neonates, older adults and the immunosuppressed.",
    "Listeria in pregnancy causes amnionitis leading to abortion, stillbirth or neonatal sepsis.",
    "In neonates and the immunosuppressed Listeria gives granulomatosis infantiseptica of the newborn.",
    "Listeriolysin O lets Listeria escape the phagolysosome, and ActA drives actin polymerization for cell to cell spread.",
    "Listeriosis shows exudative inflammation with numerous neutrophils, and gram positive bacilli in cerebrospinal fluid are virtually diagnostic.",
    "Listeriosis gives focal abscesses alternating with grayish or yellowish nodules of necrotic amorphous debris, and infants show a papular red rash with gram positive bacilli in meconium.",
    "Bacillus anthracis is a large spore forming rod causing necrotizing inflammatory lesions, acquired from infected animals, animal products or contaminated meat.",
    "Cutaneous anthrax is 95% of cases: a painless pruritic papule becomes a vesicle within 2 days and then a black eschar, with marked edema and regional lymphadenopathy.",
    "Inhalation anthrax follows spore inhalation to lymph nodes with germination and toxin release, causes hemorrhagic mediastinitis, and may progress to bacteremia, meningitis, shock and death.",
    "Gastrointestinal anthrax follows ingestion of contaminated undercooked meat, gives severe bloody diarrhea, and carries 40% mortality.",
    "Bacillus anthracis has an antiphagocytic polyglutamyl capsule, and anthrax toxin has 2 A subunits and 1 B subunit.",
    "Edema factor is an adenylate cyclase that increases cyclic AMP.",
    "Lethal factor is a protease that cleaves MAPKKs and disrupts cell signaling.",
    "Protective antigen is the B subunit, which binds host cells and delivers edema factor and lethal factor into the cytoplasm.",
    "Anthrax morphology is necrosis with exudative inflammation rich in neutrophils and macrophages, and large boxcar shaped gram positive extracellular bacilli in chains on Brown and Brenn stain.",
    "Inhalational anthrax shows hemorrhagic mediastinitis, hemorrhagic lymphadenitis of hilar and peribronchial nodes, and perihilar interstitial pneumonia with vasculitis.",
    "Mediastinal nodes in anthrax are expanded by edema and by macrophages containing phagocytosed apoptotic lymphocytes.",
    "Nocardia species are aerobic gram positive soil bacteria growing in branched chains, forming aerial filaments resembling fungal hyphae but are bacteria.",
    "Nocardia is opportunistic, and pulmonary infection gives indolent fever, weight loss and cough that may mimic tuberculosis or malignancy.",
    "Nocardia may disseminate from the lungs to the central nervous system.",
    "Nocardia shows slender gram positive branching filaments with a beaded appearance and is modified acid fast on Fite Faraco, which distinguishes it from Actinomyces.",
    "Nocardia causes suppurative inflammation with central liquefaction and surrounding granulation tissue and fibrosis.",
    "Neisseria species are gram negative diplococci flattened on adjoining sides, giving a coffee bean appearance, and grow best on chocolate agar.",
    "Neisseria meningitidis colonises the oropharynx, spreads by the respiratory route, and causes invasive disease more readily after exposure to a new strain.",
    "Risk of meningococcal disease is increased in crowded settings such as military barracks and college dormitories.",
    "The meningococcal capsule inhibits opsonization and complement mediated killing, and complement is the major host defense.",
    "Deficiencies of C5 to C9, which form the membrane attack complex, give a 1000 to 2000 fold increased risk of serious neisserial infection.",
    "Conjugate vaccines cover meningococcal serogroups A, C, W and Y, and a recombinant protein vaccine covers serogroup B.",
    "Neisserial long pili give adherence to epithelial cells by binding CD46, which is expressed on all nucleated cells.",
    "OPA proteins of N. gonorrhoeae increase binding to epithelial cells, promote entry, and make colonies opaque.",
    "Neisserial antigenic variation escapes the immune response by recombination of pili proteins and expression of different OPA proteins.",
    "Gonorrhoea gives urethritis in men and is often asymptomatic in women, where untreated infection causes pelvic inflammatory disease, infertility or ectopic pregnancy.",
    "Disseminated gonococcal infection gives septic arthritis with hemorrhagic papules and pustules, and risk rises with membrane attack complex deficiency.",
    "Neonatal gonococcal conjunctivitis may cause blindness and is preventable by instillation of silver nitrate or erythromycin.",
    "Gonorrhoea is diagnosed by nucleic acid amplification tests or by culture, which remains the gold standard.",
    "Bordetella pertussis is a gram negative coccobacillus transmitted by aerosolized droplets, causing paroxysms of cough ending in an inspiratory whoop.",
    "Infants under 1 year have the highest risk of death from pertussis, and the cough may persist up to 10 weeks.",
    "Pertussis is diagnosed by PCR, which is more sensitive than culture, although culture is the gold standard.",
    "Acellular pertussis vaccines protect against disease but immunity wanes, so booster doses are scheduled.",
    "Macrolides are the primary treatment for pertussis and increasing resistance is a concern.",
    "Bordetella pertussis colonises the brush border of bronchial epithelium and invades macrophages.",
    "Pertussis fimbriae and filamentous hemagglutinin attach to carbohydrates on respiratory epithelial cells and to CR3 or Mac-1 integrins on macrophages.",
    "Pertussis toxin is an A-B toxin of 5 subunits: S1 ADP-ribosylates and inactivates G proteins, and S2 to S5 handle host cell binding and entry.",
    "Pertussis toxin impairs neutrophil and macrophage recruitment and activation and causes ciliary paralysis.",
    "Adenylate cyclase toxin converts ATP to supraphysiologic cyclic AMP, inhibiting phagocytosis, the oxidative burst and nitric oxide mediated killing.",
    "Other pertussis virulence factors are dermonecrotic toxin and tracheal toxin.",
    "Pertussis causes laryngotracheobronchitis, with bronchial mucosal erosion, hyperemia and mucopurulent exudate in severe disease.",
    "In pertussis bacilli are seen entangled with the cilia of respiratory epithelium, and there is marked peripheral lymphocytosis up to 90%.",
    "Pseudomonas aeruginosa is an opportunistic aerobic gram negative bacillus that is often antibiotic resistant.",
    "Major Pseudomonas risk groups are cystic fibrosis, severe burns and neutropenia, and it is an important hospital acquired pathogen with intubation and urinary catheters.",
    "Pseudomonas also causes corneal keratitis with contact lenses, external otitis or swimmer's ear, and endocarditis and osteomyelitis in intravenous drug abusers.",
    "Pseudomonas gives necrotizing pneumonia with hemorrhagic peripheral areas and a characteristic gram negative bacterial vasculitis with coagulative necrosis, thrombosis and hemorrhage.",
    "Masses of Pseudomonas concentrate in the walls of blood vessels, and in skin burns the lesion is ecthyma gangrenosum.",
    "Yersinia pestis is a gram negative facultative intracellular bacterium, a zoonosis classically transmitted by flea bites from infected rodents.",
    "Yersinia enterocolitica and Yersinia pseudotuberculosis are fecal-oral infections causing ileitis and mesenteric lymphadenitis respectively.",
    "Bubonic plague follows flea bites, and draining lymph nodes enlarge dramatically into buboes that become soft, pulpy and plum colored and may infarct or rupture.",
    "Pneumonic plague follows inhalation of aerosols and gives severe hemorrhagic necrotizing bronchopneumonia with possible fibrinous pleuritis.",
    "Septicemic plague is the Black Death, with widespread foci of tissue necrosis and fulminant bacteremia leading to disseminated intravascular coagulation.",
    "Chancroid is caused by Haemophilus ducreyi and gives a tender erythematous genital papule 4 to 7 days after infection, becoming an irregular painful ulcer.",
    "In contrast with chancroid, the syphilitic chancre is painless and has regular borders.",
    "The chancroid ulcer base is covered by shaggy yellow-gray exudate, 50% develop tender buboes that may rupture, and it morphologically resembles a school of fish.",
    "Chancroid histology shows neutrophilic debris and fibrin with underlying granulation tissue, necrosis and thrombosed vessels.",
    "Granuloma inguinale, or donovanosis, is caused by Klebsiella granulomatis and gives a soft painless mass or ulcer with raised indurated borders, sparing regional nodes.",
    "Untreated granuloma inguinale causes extensive scarring, strictures and lymphatic obstruction leading to genital elephantiasis and sometimes anal strictures.",
    "Donovanosis shows pseudoepitheliomatous hyperplasia at ulcer borders, often mistaken for squamous cell carcinoma, with mixed neutrophilic and mononuclear inflammation.",
    "The diagnostic hallmark of donovanosis is Donovan bodies, minute encapsulated coccobacilli within macrophages shown on Giemsa stain, and Warthin-Starry silver stain may also show the organism.",
    "Mycobacteria are slender aerobic rods with a waxy cell wall rich in mycolic acid, making them acid fast and only weakly gram positive.",
    "Tuberculosis is a chronic pulmonary and systemic disease usually caused by Mycobacterium tuberculosis, transmitted airborne from persons with active pulmonary disease.",
    "Step 1 of tuberculosis pathogenesis is entry into alveolar macrophages by phagocytosis.",
    "Step 2 is replication in macrophages, by inhibiting phagosome maturation and phagolysosome formation through recruiting coronin, which activates calcineurin.",
    "Step 3 is innate immunity, with mycobacterial lipoarabinomannan binding TLR2 and unmethylated CpG nucleotides binding TLR9.",
    "Step 4 at 3 weeks is the Th1 response, with dendritic cells presenting antigen and releasing interleukin 12 and interleukin 18.",
    "Step 5 is Th1 mediated macrophage activation, in which interferon gamma raises reactive oxygen species, nitric oxide, antimicrobial peptides and autophagy, giving killing that is not very efficient.",
    "Step 6 is granulomatous inflammation with epithelioid histiocytes and giant cells, caseous necrosis, and tumour necrosis factor recruiting more monocytes.",
    "The granuloma is an attempt to wall off the bacteria that cannot totally eradicate them and destroys surrounding tissue in the process.",
    "Primary tuberculosis develops in a previously unexposed and unsensitized person, and most primary infections are contained.",
    "Progressive primary tuberculosis may resemble acute bacterial pneumonia, with lobar consolidation, hilar lymphadenopathy and pleural effusion.",
    "Secondary tuberculosis arises in a previously sensitized host, usually by reactivation of latent infection or exogenous reinfection.",
    "Secondary tuberculosis classically involves the apex of the upper lobes, cavitates readily if untreated, and presents insidiously with malaise, anorexia, weight loss, low grade fever, night sweats and hemoptysis.",
    "The Ghon focus is a 1 to 1.5 cm gray-white area of consolidation with central caseous necrosis, usually close to the pleura.",
    "The Ghon complex is the parenchymal Ghon focus plus the involved regional lymph nodes.",
    "Tuberculous granulomas are caseating in the immunocompetent and non caseating in the immunocompromised.",
    "Secondary tuberculosis begins near the apical pleura as sharply circumscribed consolidation with central caseation and peripheral fibrosis, firm and gray-white to yellow.",
    "Progressive secondary disease erodes into bronchi giving cavitation, and vessel erosion gives hemoptysis.",
    "Acid fast bacilli are more readily found in early exudative and caseous lesions than in late fibrocalcific lesions.",
    "Miliary pulmonary tuberculosis gives numerous 2 mm yellow-white millet seed lesions when organisms drain through lymphatics into venous blood and return to the lungs.",
    "Systemic miliary tuberculosis is most prominent in liver, bone marrow, spleen, adrenals, meninges, kidneys, fallopian tubes and epididymis.",
    "Extrapulmonary tuberculosis includes tuberculous meningitis, Pott disease of the spine, and scrofula of cervical nodes, and lymphadenitis is the most frequent presentation.",
    "Intestinal tuberculosis follows drinking contaminated milk, and the common site is the cecum.",
    "Leprosy is caused mainly by Mycobacterium leprae, affects skin and peripheral nerves, and is believed to spread by human respiratory secretions.",
    "Mycobacterium leprae is an obligate intracellular pathogen taken up by dermal macrophages, replicating preferentially in cool tissues of skin and extremities with optimal growth at 32 to 34 degrees Celsius.",
    "Mycobacterium leprae cannot be cultured in vitro but grows in the footpads of armadillos, and BCG provides some protection.",
    "Tuberculoid leprosy is the milder form, with a Th1 response producing interleukin 2 and interferon gamma, strong cell mediated immunity and low microbial burden.",
    "Tuberculoid leprosy gives asymmetric involvement of large peripheral nerves and dry scaly skin lesions with loss of sensation.",
    "Lepromatous leprosy is the severe form, with a weak Th1 response, weak cell mediated immunity, inability to control bacteria and high microbial burden.",
    "Lepromatous leprosy gives symmetric skin thickening and nodules and involves skin, peripheral nerves, anterior eye chamber, upper airways, testes, hands and feet.",
    "Tuberculoid skin lesions have elevated margins with pale depressed centers, nerves are enclosed and destroyed by granulomatous inflammation giving anesthesia, and histology shows tuberculosis-like granulomas.",
    "Lepromatous leprosy shows lipid laden macrophages called lepra cells containing masses of acid fast bacilli called globi, with macular, papular or nodular lesions progressing to leonine facies.",
    "Tuberculoid leprosy is paucibacillary because bacilli are almost never found, and lepromatous leprosy is multibacillary because organisms are abundant.",
    "Syphilis is a chronic sexually transmitted infection caused by Treponema pallidum, a spirochete too slender for Gram stain, visualized by silver stains or immunofluorescence.",
    "Treponema pallidum cannot be easily grown in culture, and transplacental transmission occurs readily but is markedly reduced by appropriate penicillin treatment.",
    "Primary syphilis occurs 2 to 6 weeks after infection as a single, firm, nontender, raised red chancre containing numerous spirochetes, which heals with or without therapy.",
    "Secondary syphilis occurs 2 to 10 weeks after the chancre in about 75% of untreated patients, with painless silvery-gray lesions of skin and mucosa often involving palms and soles.",
    "Condylomata lata are broad based elevated plaques in moist areas, and secondary syphilis may show lymphadenopathy, mild fever, malaise and weight loss before the latent stage.",
    "Tertiary syphilis affects one third of untreated patients at 2 to 50 years and has three major manifestations.",
    "Cardiovascular syphilis is syphilitic aortitis, with dilatation of the aortic root and arch leading to aortic valve insufficiency and aneurysms of the proximal aorta.",
    "Neurosyphilis may be symptomatic or asymptomatic, and the cerebrospinal fluid shows pleocytosis, raised protein and low glucose.",
    "Benign tertiary syphilis gives gummas in bone, skin and mucous membranes, which are nodular lesions probably related to delayed hypersensitivity.",
    "Congenital syphilis occurs most frequently with maternal primary or secondary syphilis, and untreated gives 25% intrauterine death and 25% perinatal death.",
    "Infantile syphilis appears within the first 2 years with snuffles, a desquamating or bullous rash, hepatomegaly and skeletal abnormalities.",
    "Tardive syphilis refers to manifestations appearing after 2 years.",
    "Nontreponemal tests RPR and VDRL detect antibodies to a cardiolipin, cholesterol and lecithin antigen and are nonspecific, so a positive result must be confirmed with a treponemal test.",
    "Treponemal tests are FTA-ABS or Treponema pallidum enzyme immunoassay.",
    "In primary syphilis both tests are only 70% to 85% sensitive, in secondary syphilis both are over 95% sensitive, and in tertiary and latent disease treponemal tests are very sensitive.",
    "Lyme disease is transmitted by Ixodes deer ticks, with Borrelia burgdorferi from rodents and Borrelia garinii from birds.",
    "Early localized Lyme disease gives erythema migrans, an expanding erythematous lesion often with a pale center, present in 80% of patients and disappearing in 4 to 12 weeks.",
    "Early disseminated Lyme disease gives hematogenous spread with secondary skin lesions and migratory joint and muscle pain, and Borrelia afzelii gives blue to red swelling of the earlobe or nipple.",
    "Late disseminated Lyme disease gives chronic arthritis that may severely damage large joints, and less often polyneuropathy and encephalitis.",
    "Lyme disease is diagnosed mainly by serology, and PCR may be performed on infected tissue.",
    "Clostridium species are gram positive anaerobic spore forming bacilli whose spores are present in soil.",
    "Clostridium perfringens and Clostridium septicum cause cellulitis and myonecrosis of traumatic and surgical wounds, giving gas gangrene, and uterine myonecrosis in illegal abortions.",
    "Clostridium tetani proliferates in puncture wounds or the neonatal umbilical stump.",
    "The tetanus neurotoxin increases muscle tone and causes generalized skeletal muscle spasms with classic lockjaw.",
    "Tetanus is prevented with tetanus toxoid, which is formalin-fixed tetanus toxin.",
    "Clostridium botulinum grows in inadequately cooked foods, and its neurotoxin blocks synaptic acetylcholine release giving flaccid paralysis of respiratory and skeletal muscles.",
    "Clostridioides difficile proliferates with intestinal dysbiosis, most often after antibiotics, and its toxin causes pseudomembranous colitis.",
    "Clostridium perfringens requires tissue death or an anaerobic environment, and its collagenase and hyaluronidase degrade extracellular matrix for tissue invasion.",
    "The major virulence factor of C. perfringens is alpha toxin, a phospholipase that destroys cell membranes by attacking lecithin, causing myonecrosis, with sphingomyelinase activity damaging nerve sheaths.",
    "The C. perfringens enterotoxin forms pores in intestinal epithelial cells, causing cell lysis and disruption of tight junctions, and therefore diarrhea.",
    "Botulinum toxin binds gangliosides on motor neurons and its A fragment cleaves synaptobrevin, preventing vesicle fusion and giving flaccid paralysis.",
    "Tetanus toxin blocks release of the inhibitory neurotransmitter GABA, giving spastic paralysis.",
    "Clostridium perfringens appears as boxcar shaped bacilli and causes the most significant clostridial lesions.",
    "Clostridial cellulitis gives a foul odor with thin discolored exudate and rapid widespread necrosis that is disproportionate to the neutrophilic inflammation.",
    "Gas gangrene gives marked edema with enzymatic myonecrosis, gas bubbles from bacterial fermentation, and soft blue-black friable muscle, with severe myonecrosis, hemolysis and vascular thrombosis.",
    "Chlamydia is a small gram negative obligate intracellular bacterium with two forms: the infectious metabolically inactive elementary body and the metabolically active replicative reticulate body.",
    "Chlamydia replicates within a membrane bound inclusion that prevents phagolysosome formation and protects against autophagy.",
    "Chlamydial serotypes D to K cause urogenital infection and inclusion conjunctivitis, L1 to L3 cause lymphogranuloma venereum, and A to C cause trachoma.",
    "Genital Chlamydia trachomatis is the most common bacterial sexually transmitted infection worldwide, although in our country it is Neisseria gonorrhoeae.",
    "Genital chlamydia resembles gonorrhoea with urethritis, epididymitis and pelvic inflammatory disease, is frequently asymptomatic especially in females, and is diagnosed by NAAT because it cannot be cultured.",
    "Lymphogranuloma venereum is a chronic ulcerative disease beginning as a small genital papule followed by tender regional lymphadenopathy.",
    "Lymph nodes in lymphogranuloma venereum show granulomatous inflammation with stellate abscesses, irregularly shaped foci of necrosis containing neutrophils.",
    "Chronic lymphogranuloma venereum causes fibrosis leading to lymphedema and anogenital strictures.",
    "Fungi are eukaryotic organisms with cell walls, and come as yeasts, molds and dimorphic fungi.",
    "Yeasts are round to oval unicellular organisms reproducing mainly by budding, and pseudohyphae are elongated buds that fail to detach, forming chains.",
    "Molds are composed of threadlike true hyphae that grow and divide at their tips and may produce conidia, which easily become airborne.",
    "Dimorphic fungi take the yeast form at body temperature and the mold form at room temperature.",
    "Candida albicans is the most prevalent fungal pathogen of humans, and most fungal infections are opportunistic.",
    "Candida is a normal commensal of skin, mouth, gastrointestinal tract and vagina, and disease occurs when normal barriers or host defenses are impaired.",
    "Superficial candidiasis in healthy people gives vaginitis and diaper rash, with increased risk in diabetes and burns.",
    "Invasive candidiasis arises from intravenous lines and catheters, and neutropenia is the major risk for severe disseminated disease because neutrophils give the major response in fungal infection.",
    "The three Candida virulence mechanisms are adhesion by adhesins, tissue invasion by at least 9 secreted aspartyl proteinases, and biofilm formation on implanted devices, with catalase resisting oxidative killing.",
    "Major host defense against Candida is phagocytosis and killing by neutrophils and macrophages, with Th17 cells recruiting neutrophils and monocytes.",
    "Defective T cell or Th17 immunity gives recurrent mucocutaneous candidiasis.",
    "In tissue Candida albicans appears as budding yeast, pseudohyphae which are an important diagnostic clue, and less commonly true septate hyphae.",
    "Candida is visible on hematoxylin and eosin but better demonstrated with GMS and PAS.",
    "Oral thrush gives gray-white dirty-looking pseudomembranes of organisms and inflammatory debris, associated with newborns, broad spectrum antibiotics, steroids and HIV.",
    "Candida esophagitis is common in AIDS and hematologic malignancies, presenting with dysphagia and retrosternal pain and white plaques or pseudomembranes.",
    "Candida vaginitis gives intense itching with thick curd-like discharge and is common with diabetes, pregnancy and oral contraceptives.",
    "Invasive candidiasis results from blood borne dissemination with renal abscesses, myocardial abscesses and endocarditis, brain microabscesses and meningitis, endophthalmitis and hepatic abscesses.",
    "Invasive candidiasis may produce suppurative inflammation, granulomas or little inflammation depending on immune status, and the major risk is profound neutropenia after chemotherapy.",
    "Cryptococcosis is caused by Cryptococcus neoformans and Cryptococcus gattii, both encapsulated yeasts acquired by inhalation from environmental sources.",
    "Cryptococcus neoformans is found in soil especially with pigeon guano, is mainly opportunistic in AIDS and immunosuppression, and high-dose corticosteroids are a major risk factor.",
    "Cryptococcus neoformans may cause meningoencephalitis in otherwise healthy individuals, and Cryptococcus gattii can infect immunocompetent hosts and produce mass-like lesions mimicking neoplasms.",
    "The major cryptococcal virulence factor is the polysaccharide capsule of glucuronoxylomannan, which inhibits phagocytosis by alveolar macrophages and reduces leukocyte migration and antibody mediated phagocytosis.",
    "Cryptococcal melanin has an antioxidant effect, reduces antibody mediated phagocytosis, helps resist antifungal agents, binds iron and provides cell wall integrity.",
    "Cryptococcal phospholipases facilitate tissue invasion, and urease helps the organism resist the environment within phagocytic cells.",
    "In humans Cryptococcus shows yeast forms only with no pseudohyphae or hyphae, and a characteristic thick gelatinous polysaccharide capsule.",
    "The cryptococcal capsule stains intense red with PAS and mucicarmine, and cryptococcal antigen may be detected in blood or cerebrospinal fluid by immunoassay.",
    "Cryptococcus gattii can form a solitary pulmonary granuloma similar to the circumscribed coin lesion caused by Histoplasma species.",
    "Pneumocystis jirovecii is a yeast-like fungus and an important opportunistic infection causing rapidly progressive bilateral pneumonia, historically prominent in AIDS.",
    "Pneumocystis transmission is believed to be airborne, and it has three forms: trophozoites, sporocytes and cysts.",
    "Pneumocystis cysts have a characteristic cup-shaped appearance or are oval with a central dot.",
    "Aspergillus is a ubiquitous mold, Aspergillus fumigatus is the most common pathogenic species, and it is acquired by inhalation of airborne conidia with the lung as major portal of entry.",
    "Major predisposing factors for aspergillosis are neutropenia and corticosteroid use.",
    "The major aspergillosis disease patterns are allergic bronchopulmonary aspergillosis, often in asthmatic patients, and invasive aspergillosis in immunocompromised patients.",
    "Aflatoxin causes hepatotoxicity and increased risk of liver cancer, and the organisms grow on the surface of corn and peanuts.",
    "An aspergilloma is a brownish fungus ball within a preexisting lung cavity, a mass of hyphae and proteinaceous debris, commonly presenting with recurrent hemoptysis.",
    "Invasive aspergillosis occurs in immunosuppressed hosts with characteristic vascular invasion, necrotizing pneumonia with hemorrhagic target lesions, involvement of heart valves and brain, and hematogenous dissemination.",
    "Aspergillus forms fruiting bodies in lung cavities and septate filaments that are thick and branching at acute angles of about 40 degrees.",
    "Mucormycosis is caused by environmental Mucormycotina, with important genera Mucor, Rhizopus, Rhizomucor and Cunninghamella, harmless to most immunocompetent individuals.",
    "Major predisposing factors for mucormycosis are neutropenia and corticosteroid use, diabetes mellitus, iron overload, and skin barrier breakdown from burns, surgery or trauma.",
    "Mucormycotina show broad nonseptate hyphae with frequent right-angle branching, with major sites the nasal sinuses, lungs and gastrointestinal tract.",
    "Rhinocerebral mucormycosis is classically associated with diabetic ketoacidosis, and marked angioinvasion gives thrombosis, tissue necrosis and infarction.",
    "Histoplasma capsulatum is an intracellular pathogen found mainly in phagocytes, acquired by inhalation of microconidia from soil contaminated with bird or bat droppings, and the disease resembles tuberculosis.",
    "Primary pulmonary histoplasmosis is usually self-limited or latent, with chronic apical lung disease and disseminated disease especially in the immunocompromised.",
    "In histoplasmosis the lung is the portal of entry, the organism survives and multiplies within macrophages, and Th1 interferon gamma activates macrophages to kill intracellular yeasts while tumour necrosis factor recruits more macrophages.",
    "Histoplasmosis is diagnosed by antigen or antibody tests, culture or tissue biopsy.",
    "Histoplasmosis gives necrotizing granulomas that may coalesce, healing with fibrosis and concentric calcification in a tree-bark appearance.",
    "The Histoplasma organism is a 3 to 5 micrometre thin-walled pear-shaped yeast.",
    "Blastomyces dermatitidis is a soil-inhabiting dimorphic fungus with pulmonary, disseminated and rare primary cutaneous forms, and pulmonary infection usually resolves spontaneously.",
    "Blastomycosis lung lesions are suppurative granulomas, and the tissue form is a round 5 to 15 micrometre yeast with characteristic broad-based budding and a thick double-contoured cell wall.",
    "Coccidioidomycosis is caused by Coccidioides immitis or Coccidioides posadasii, acquired by inhalation of spores, and most infected individuals are asymptomatic.",
    "Coccidioides arthroconidia resist intracellular killing by blocking phagosome and lysosome fusion.",
    "About 10% of Coccidioides infections develop pulmonary lesions and less than 1% disseminate, commonly to skin and meninges, with risk rising in pregnancy and suppressed T cell immunity.",
    "Coccidioides forms thick-walled nonbudding spherules of 20 to 60 micrometres containing numerous small endospores, whose rupture gives a pyogenic reaction.",
    "The tissue response to Coccidioides may be granulomatous, pyogenic or mixed, and progressive disease may involve multiple organs.",
    "Obligate intracellular organisms are Chlamydia species, Rickettsia species and Mycobacterium leprae.",
    "Facultative intracellular organisms are Mycobacterium tuberculosis, Mycobacterium avium complex, Listeria monocytogenes, Yersinia pestis, Histoplasma species and Cryptococcus neoformans."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Gram positive organisms appear purple because they:", lvl:1, opts:["Hold crystal violet in a thick peptidoglycan layer", "Have a thin peptidoglycan layer beneath an outer membrane", "Contain mycolic acid in a waxy, lipid-rich outer cell wall", "Are too slender to be resolved by ordinary light microscopy"], a:0, r:"Gram positive organisms hold crystal violet in their thick peptidoglycan layer. (Sec. I)"},
      {q:"Staphylococcus aureus grows in which arrangement?", lvl:1, opts:["Grape-like clusters", "Long chains of paired cocci end to end", "Flattened pairs with a coffee bean appearance", "Straight or branching chains of slender rods"], a:0, r:"S. aureus is a pyogenic gram positive coccus in grape-like clusters. (Sec. II)"},
      {q:"What proportion of people are persistent nasal carriers of S. aureus?", lvl:1, opts:["About 75%, which is why infection is almost universal", "About 2%, which makes carriage a rare finding indeed", "About 50%, equal to the proportion of hospital isolates", "About 20%"], a:3, r:"20% are persistent nasal carriers. (Sec. II)"},
      {q:"Which test differentiates S. aureus from the other staphylococci?", lvl:1, opts:["Catalase, which separates staphylococci from streptococci", "The oxidase test used for the Neisseria species", "Modified acid fast staining with the Fite Faraco method", "Coagulase"], a:3, r:"The coagulase test differentiates S. aureus from other staphylococcal species. (Sec. II)"},
      {q:"Catheter and prosthetic device infections are characteristic of:", lvl:1, opts:["Staphylococcus aureus, which prefers skin and soft tissue", "Staphylococcus saprophyticus, a urinary tract organism", "Staphylococcus epidermidis", "Streptococcus pyogenes, which spreads through the dermis"], a:2, r:"S. epidermidis causes catheter and prosthetic device infections. (Sec. II)"},
      {q:"Urinary tract infection in young females is characteristic of:", lvl:1, opts:["Staphylococcus epidermidis on an indwelling urinary catheter", "Staphylococcus saprophyticus", "Enterococcus faecium in the hospitalised elderly patient", "Staphylococcus aureus seeding the kidney from the blood"], a:1, r:"S. saprophyticus causes urinary tract infection in young females. (Sec. II)"},
      {q:"Staphylococcal adhesins bind which host proteins?", lvl:1, opts:["Desmoglein 1 within the superficial epidermal layers", "The Fc portion of circulating immunoglobulin molecules", "Fibrinogen, fibronectin and vitronectin", "Carbohydrates on the surface of respiratory epithelium"], a:2, r:"**Adhesins bind fibrinogen, fibronectin and vitronectin.** (Sec. II)"},
      {q:"Protein A promotes immune evasion by binding:", lvl:1, opts:["The complement component C5a before it reaches tissue", "Desmoglein 1 at the keratinocyte cell to cell junction", "The Fc of immunoglobulin", "CD46 on the surface of all nucleated host cells"], a:2, r:"Protein A binds Fc of Ig, giving immune evasion. (Sec. II)"},
      {q:"Exfoliative toxins A and B cleave:", lvl:1, opts:["Synaptobrevin on the neurotransmitter vesicle membrane", "MAPKKs within the host cell signalling cascade", "Desmoglein 1", "Collagen and hyaluronic acid of the extracellular matrix"], a:2, r:"Exfoliative toxins A and B cleave desmoglein 1, giving bullous impetigo and scalded skin syndrome. (Sec. II)"},
      {q:"Staphylococcal superantigens cause:", lvl:1, opts:["Bullous impetigo and staphylococcal scalded skin syndrome", "Food poisoning and toxic shock syndrome", "Osteomyelitis seeded from an infected venous thrombus", "Endocarditis in patients with prosthetic cardiac valves"], a:1, r:"Superantigens cause food poisoning and toxic shock syndrome. (Sec. II)"},
      {q:"Toxic shock syndrome was classically associated with:", lvl:1, opts:["Contaminated dairy products consumed during pregnancy", "Intravenous catheters placed in neutropenic patients", "Puncture wounds contaminated with soil-borne spores", "Hyperabsorbent tampons in the 1970s"], a:3, r:"Superantigens caused the syndrome associated with use of hyperabsorbent tampons in the 1970s. (Sec. II)"},
      {q:"MRSA resistance is encoded by:", lvl:1, opts:["A phage-encoded gene carried into the bacterium by a virus", "A plasmid encoding an extended spectrum beta lactamase", "The mecA gene", "A chromosomal mutation in the ribosomal binding site"], a:2, r:"The **mecA gene** encodes resistance due to an altered penicillin-binding protein. (Sec. II)"},
      {q:"MRSA accounts for what share of hospital staphylococcal infections?", lvl:1, opts:["Less than 5%, which makes it an uncommon hospital problem", "25% to 50%", "Over 90%, so nearly all hospital isolates are resistant", "About 10%, the same as in community acquired infection"], a:1, r:"MRSA accounts for 25% to 50% of hospital staphylococcal infections. (Sec. II)"},
      {q:"Staphylococcal skin infections originate from:", lvl:1, opts:["Apocrine sweat glands of the axilla and the groin", "Hair follicles", "The superficial lymphatics of the upper dermis", "Breaks in the stratum granulosum caused by toxin"], a:1, r:"**Skin infections originate from hair follicles.** (Sec. III)"},
      {q:"A focal skin or subcutaneous abscess in a moist hairy area is a:", lvl:1, opts:["Furuncle", "Carbuncle, which drains through multiple sinus tracts", "Felon, which involves the palmar side of the fingertip", "Paronychia, which is an infection of the nail bed"], a:0, r:"A furuncle, or boil, is a focal skin or subcutaneous abscess in **moist, hairy areas**. (Sec. III)"},
      {q:"A deeper staphylococcal infection with multiple draining sinuses beneath the upper back is a:", lvl:1, opts:["Carbuncle", "Furuncle, which is a solitary or multiple focal abscess", "Hidradenitis of the apocrine glands of the axillary skin", "Erysipelas with a sharply demarcated serpiginous border"], a:0, r:"A **carbuncle** is a deeper infection with multiple draining sinuses beneath the **upper back and posterior neck**. (Sec. III)"},
      {q:"Chronic suppurative infection of apocrine glands is called:", lvl:1, opts:["Paronychia, which is an infection of the nail bed itself", "Hidradenitis", "A felon, an infection of the palmar side of the fingertip", "A carbuncle spreading beneath the subcutaneous fascia"], a:1, r:"Hidradenitis is chronic suppurative infection of apocrine glands. (Sec. III)"},
      {q:"Infection of the palmar side of the fingertips is called a:", lvl:1, opts:["Paronychia, which involves the nail bed of the same digit", "Furuncle, which arises from a single infected hair follicle", "Carbuncle, which drains through multiple sinus tracts", "Felon"], a:3, r:"Felons are infections of the palmar side of the fingertips. (Sec. III)"},
      {q:"Staphylococcal lung infection most often arises from:", lvl:1, opts:["Direct inhalation of airborne conidia into the alveoli", "Ascending spread along the bronchial tree from the throat", "A hematogenous source", "Contiguous spread from an infected pleural collection"], a:2, r:"It arises from a hematogenous source, for example an **infected thrombus**, or after **influenza**. (Sec. III)"},
      {q:"In staphylococcal scalded skin syndrome the skin splits at the:", lvl:2, opts:["Stratum granulosum", "Epidermal and dermal junction, as in Lyell disease", "Basement membrane beneath the basal keratinocytes", "Superficial dermis containing the lymphatic channels"], a:0, r:"Desquamation and epidermal cleavage occur at the stratum granulosum. (Sec. III)"},
      {q:"In toxic epidermal necrolysis, or Lyell disease, the skin splits at the:", lvl:2, opts:["Stratum granulosum, high within the epidermal layers", "Stratum corneum, which is the dead surface layer", "Epidermal and dermal junction", "Mid dermis, below the superficial vascular plexus"], a:2, r:"The defining characteristic from toxic epidermal necrolysis is that desquamation occurs at the level of the epidermal-dermal junction. (Sec. III)"},
      {q:"Streptococci grow in which arrangement?", lvl:1, opts:["Irregular grape-like clusters of round purple cocci", "Flattened pairs resembling a coffee bean in outline", "Branching filaments with a beaded staining pattern", "Pairs or chains"], a:3, r:"Streptococci are gram positive cocci growing in pairs or chains. (Sec. IV)"},
      {q:"Which two postinfectious syndromes follow streptococcal infection?", lvl:1, opts:["Toxic shock syndrome and staphylococcal scalded skin disease", "Erythema migrans and chronic large joint arthritis", "Reactive arthritis and inflammatory bowel disease", "Rheumatic fever and poststreptococcal glomerulonephritis"], a:3, r:"They may cause **rheumatic fever** and **poststreptococcal glomerulonephritis**. (Sec. IV)"},
      {q:"Scarlet fever, erysipelas and necrotizing fasciitis are caused by:", lvl:1, opts:["Streptococcus agalactiae, which colonises the genital tract", "Streptococcus pneumoniae, an alpha hemolytic organism", "Streptococcus pyogenes", "Viridans streptococci from the normal oral microbiota"], a:2, r:"**S. pyogenes, group A** causes pharyngitis, scarlet fever, erysipelas, impetigo, rheumatic fever, toxic shock syndrome and glomerulonephritis. (Sec. IV)"},
      {q:"A leading cause of neonatal sepsis and meningitis is:", lvl:1, opts:["Streptococcus pyogenes acquired from a maternal sore throat", "Streptococcus agalactiae", "Streptococcus pneumoniae colonising the infant nasopharynx", "Streptococcus mutans introduced during the first feeding"], a:1, r:"S. agalactiae, group B colonises the female genital tract and is a **leading cause of neonatal sepsis and meningitis**. (Sec. IV)"},
      {q:"Which organism is alpha hemolytic and causes lobar pneumonia?", lvl:1, opts:["Streptococcus pneumoniae", "Streptococcus pyogenes, which is a group A organism", "Staphylococcus aureus, which gives patchy abscesses", "Enterococcus faecalis, a commensal gut organism"], a:0, r:"S. pneumoniae is an alpha hemolytic streptococcus causing community acquired pneumonia, meningitis and lobar pneumonia. (Sec. IV)"},
      {q:"Normal oral microbiota that commonly cause endocarditis are the:", lvl:1, opts:["Group A streptococci shed from an infected pharynx", "Viridans streptococci", "Enterococci translocated from the large bowel lumen", "Coagulase negative staphylococci from the skin surface"], a:1, r:"Viridans streptococci are normal oral microbiota and a common cause of endocarditis. (Sec. IV)"},
      {q:"The major cause of dental caries is:", lvl:1, opts:["Viridans streptococci, which instead cause endocarditis", "Streptococcus pyogenes, the group A beta hemolytic species", "Enterococcus faecalis, which is a commensal of the gut", "Streptococcus mutans"], a:3, r:"S. mutans is the major cause of dental caries. (Sec. IV)"},
      {q:"Which streptococcal factor prevents phagocytosis?", lvl:1, opts:["Pneumolysin, which lyses host cells and damages tissue", "C5a peptidase, which destroys a chemotactic signal", "Pyrogenic toxin, which gives the rash of scarlet fever", "M protein"], a:3, r:"M protein prevents phagocytosis. (Sec. IV)"},
      {q:"The fever and rash of scarlet fever are caused by:", lvl:1, opts:["Pyrogenic toxin", "M protein displayed on the streptococcal cell surface", "Pneumolysin released by Streptococcus pneumoniae", "Superantigen released by Staphylococcus aureus"], a:0, r:"Pyrogenic toxin causes the fever and rash of scarlet fever. (Sec. IV)"},
      {q:"The most important virulence factor of Streptococcus pneumoniae is the:", lvl:1, opts:["Pneumolysin, which lyses host cells and damages tissue", "Capsule", "M protein, which is displayed on the organism surface", "C5a peptidase, which blocks neutrophil recruitment"], a:1, r:"The capsule is the most important virulence factor of S. pneumoniae. (Sec. IV)"},
      {q:"Pneumolysin acts by:", lvl:1, opts:["Preventing opsonization by complement components", "Lysing host cells and increasing tissue damage", "Binding the Fc portion of immunoglobulin molecules", "Cleaving desmoglein 1 between the keratinocytes"], a:1, r:"Pneumolysin lyses host cells and increases tissue damage. (Sec. IV)"},
      {q:"Streptococcal lesions characteristically show:", lvl:2, opts:["Focal abscesses with marked local tissue destruction", "Caseating granulomas with multinucleated giant cells", "Necrosis disproportionate to the inflammatory response", "Diffuse infiltrates with minimal tissue destruction"], a:3, r:"They show diffuse interstitial neutrophilic infiltrates with minimal host tissue destruction. (Sec. V)"},
      {q:"A rapidly spreading erythematous swelling with a sharp serpiginous border is:", lvl:1, opts:["A carbuncle draining through multiple sinus tracts", "Ecthyma gangrenosum occurring in a burn wound", "Erysipelas", "Cutaneous anthrax with its characteristic black eschar"], a:2, r:"**Erysipelas** gives a rapidly spreading erythematous cutaneous swelling with a **sharp, well demarcated, serpiginous border**. (Sec. V)"},
      {q:"Erysipelas on the face may form which distribution?", lvl:1, opts:["A dermatomal band following a single sensory nerve", "A target or bull's eye pattern with central clearing", "Butterfly", "Symmetric nodular thickening with loss of eyebrows"], a:2, r:"It may form a butterfly distribution on the face. (Sec. V)"},
      {q:"Punctate abscesses of the tonsillar crypts are seen in:", lvl:1, opts:["Respiratory diphtheria with its adherent pseudomembrane", "Oral thrush caused by Candida albicans overgrowth", "Secondary syphilis involving the oral mucosal surfaces", "Streptococcal pharyngitis"], a:3, r:"**Streptococcal pharyngitis** shows edema, epiglottic swelling and punctate abscesses of tonsillar crypts. (Sec. V)"},
      {q:"Streptococcal pharyngitis is the major antecedent of:", lvl:2, opts:["Pseudomembranous colitis following antibiotic treatment", "Chronic arthritis of the large joints seen in Lyme disease", "Poststreptococcal glomerulonephritis", "Aortic valve insufficiency from syphilitic aortitis"], a:2, r:"It is the **major antecedent of poststreptococcal glomerulonephritis**. (Sec. V)"},
      {q:"The most common cause of nosocomial urinary tract infection is:", lvl:1, opts:["Staphylococcus saprophyticus in young female patients", "Pseudomonas aeruginosa in the intubated patient", "Neisseria gonorrhoeae ascending the urethral lumen", "Enterococci"], a:3, r:"Enterococci are the most common cause of nosocomial urinary tract infections. (Sec. VI)"},
      {q:"The two most common Enterococcus species are:", lvl:1, opts:["E. faecalis and E. faecium", "E. faecalis and Streptococcus agalactiae of group B", "E. faecium and Streptococcus pyogenes of group A", "E. faecalis and Staphylococcus epidermidis"], a:0, r:"The most common species are Enterococcus faecalis and Enterococcus faecium. (Sec. VI)"},
      {q:"Corynebacterium diphtheriae is described morphologically as a:", lvl:1, opts:["Slender gram positive rod with clubbed ends", "Large boxcar shaped spore forming gram positive rod", "Gram negative coccobacillus transmitted by droplets", "Branching filamentous rod with a beaded appearance"], a:0, r:"It is a slender gram positive rod with clubbed ends. (Sec. VII)"},
      {q:"Diphtheria toxin acts by:", lvl:1, opts:["Increasing cyclic AMP through adenylate cyclase activity", "Blocking host cell protein synthesis", "Cleaving synaptobrevin and preventing vesicle fusion", "Forming pores in the intestinal epithelial cell membrane"], a:1, r:"It produces a phage encoded A-B toxin that blocks host cell protein synthesis. (Sec. VII)"},
      {q:"Diphtheria toxoid immunization works by:", lvl:2, opts:["Preventing colonisation of the pharyngeal mucosal surface", "Producing cell mediated immunity against the organism", "Inducing toxin-neutralizing antibodies", "Blocking the phage that carries the toxin gene itself"], a:2, r:"**Diphtheria toxoid immunization induces toxin-neutralizing antibodies.** (Sec. VII)"},
      {q:"Cutaneous diphtheria is distinguished from the respiratory form by:", lvl:2, opts:["Absence of systemic damage", "Formation of a dirty gray adherent pseudomembrane", "Involvement of the heart and the peripheral nerves", "Spread of the organism through the bloodstream"], a:0, r:"Cutaneous diphtheria gives chronic ulcers with a dirty gray membrane and no systemic damage. (Sec. VII)"},
      {q:"The diphtheritic pseudomembrane is composed of:", lvl:2, opts:["Fungal hyphae together with proteinaceous debris", "Necrotic epithelium and fibrinosuppurative exudate", "Caseous necrotic material surrounded by epithelioid cells", "Lipid laden macrophages packed with acid fast bacilli"], a:1, r:"The exotoxin causes epithelial necrosis and a fibrinosuppurative exudate, forming the **pseudomembrane**. (Sec. VII)"},
      {q:"In diphtheria the systemic toxin causes:", lvl:1, opts:["Hemorrhagic mediastinitis with lymph node involvement", "Flaccid paralysis of the respiratory and skeletal muscles", "Myocardial necrosis and polyneuritis", "Caseous necrosis within the apices of the upper lobes"], a:2, r:"Bacteria remain localized, but systemic toxin causes myocardial necrosis and polyneuritis. (Sec. VII)"},
      {q:"Listeria monocytogenes is classically acquired from:", lvl:1, opts:["Puncture wounds contaminated with soil-borne spores", "Inhalation of spores released from infected animal hides", "Contaminated dairy products", "Flea bites acquired from a rodent reservoir species"], a:2, r:"It is a food-borne infection from contaminated dairy products. (Sec. VIII)"},
      {q:"Listeriosis in the newborn is called:", lvl:1, opts:["Infantile syphilis, which appears within the first 2 years", "Staphylococcal scalded skin syndrome of the newborn", "Granulomatosis infantiseptica", "Ophthalmia neonatorum caused by gonococcal infection"], a:2, r:"Neonates and the immunosuppressed get disseminated disease and exudative meningitis, called **granulomatosis infantiseptica of the newborn**. (Sec. VIII)"},
      {q:"Which Listeria protein allows escape from the phagolysosome?", lvl:1, opts:["ActA, which drives polymerization of host cell actin", "Protective antigen, which delivers the toxin subunits", "Listeriolysin O", "Alpha toxin, which is a membrane-destroying phospholipase"], a:2, r:"**Listeriolysin O allows escape from the phagolysosome.** (Sec. VIII)"},
      {q:"Which Listeria protein drives actin polymerization for cell to cell spread?", lvl:1, opts:["Listeriolysin O, which punctures the phagolysosomal membrane", "Internalin, which mediates entry into the epithelial cell", "ActA", "Pertussis toxin, which inactivates host G proteins"], a:2, r:"ActA drives actin polymerization, giving cell to cell spread. (Sec. VIII)"},
      {q:"Finding gram positive bacilli in the cerebrospinal fluid is virtually diagnostic of:", lvl:2, opts:["Listeriosis", "Meningococcal meningitis caused by Neisseria meningitidis", "Pneumococcal meningitis in an elderly immunocompromised host", "Cryptococcal meningoencephalitis in a patient with AIDS"], a:0, r:"Finding gram positive bacilli in the CSF is virtually diagnostic of listeriosis. (Sec. VIII)"},
      {q:"Bacillus anthracis is acquired from:", lvl:1, opts:["Infected animals, animal products or contaminated meat", "Human to human spread by aerosolized respiratory droplets", "Flea bites taken from an infected rodent reservoir", "Sexual contact with an infected partner's mucosal surface"], a:0, r:"It is acquired from infected animals or animal products, or contaminated meat. (Sec. IX)"},
      {q:"Cutaneous anthrax accounts for what proportion of cases?", lvl:1, opts:["40%, which is also the mortality of the intestinal form", "About 10%, with inhalation accounting for the remainder", "95%", "About 50%, equal to the gastrointestinal presentation"], a:2, r:"Cutaneous anthrax accounts for 95% of cases. (Sec. IX)"},
      {q:"The cutaneous anthrax lesion evolves into a:", lvl:1, opts:["Dirty gray adherent pseudomembrane on the mucosa", "Black eschar", "Painful ulcer with irregular undermined ulcer borders", "Soft painless mass with raised and indurated borders"], a:1, r:"A painless, pruritic papule becomes a vesicle within 2 days and then the **characteristic black eschar**. (Sec. IX)"},
      {q:"Inhalation anthrax characteristically causes:", lvl:1, opts:["Hemorrhagic mediastinitis", "Necrotizing pneumonia with hemorrhagic target lesions", "Severe hemorrhagic necrotizing bronchopneumonia", "Laryngotracheobronchitis with mucopurulent exudate"], a:0, r:"Inhalation anthrax **causes hemorrhagic mediastinitis** {MK}. (Sec. IX)"},
      {q:"The mortality of gastrointestinal anthrax is about:", lvl:1, opts:["5%, making it the mildest of the three anthrax forms", "40%", "95%, which is the same as the proportion of cutaneous cases", "25%, matching the intrauterine death rate in syphilis"], a:1, r:"Gastrointestinal anthrax carries **40% mortality**. (Sec. IX)"},
      {q:"The anthrax toxin consists of:", lvl:1, opts:["2 A subunits and 1 B subunit", "1 A subunit and 4 B subunits, as in the pertussis toxin", "A single polypeptide with both binding and enzymatic ends", "Two identical catalytic subunits with no binding component"], a:0, r:"Anthrax toxin equals 2 A subunits plus 1 B subunit. (Sec. IX)"},
      {q:"Edema factor is an:", lvl:1, opts:["Adenylate cyclase that increases cyclic AMP", "Protease that cleaves MAPKKs and disrupts signalling", "Phospholipase that destroys host cell membranes", "Enzyme that cross-links the bacterial peptidoglycan"], a:0, r:"Edema factor is an adenylate cyclase that increases cyclic AMP. (Sec. IX)"},
      {q:"Lethal factor is a protease that cleaves:", lvl:1, opts:["MAPKKs", "Synaptobrevin on the neurotransmitter vesicle membrane", "Desmoglein 1 at the keratinocyte adhesion junction", "Collagen and hyaluronic acid in the extracellular matrix"], a:0, r:"Lethal factor is a protease that cleaves MAPKKs and disrupts cell signaling. (Sec. IX)"},
      {q:"Protective antigen is the subunit that:", lvl:2, opts:["Binds host cells and delivers the other two subunits", "Raises cyclic AMP and produces the striking tissue edema", "Cuts the signalling kinases and so kills the host cell", "Resists phagocytosis by forming a polyglutamyl capsule"], a:0, r:"Protective antigen binds host cells and delivers edema factor and lethal factor into the cytoplasm. (Sec. IX)"},
      {q:"Anthrax bacilli are described morphologically as:", lvl:1, opts:["Large boxcar shaped bacilli in chains", "Slender gram positive rods with characteristic clubbed ends", "Flattened gram negative diplococci with a coffee bean look", "Branching filaments showing an irregular beaded pattern"], a:0, r:"There are large, boxcar shaped gram positive extracellular bacilli in chains. (Sec. IX)"},
      {q:"Which stain demonstrates Bacillus anthracis in tissue sections?", lvl:1, opts:["Brown and Brenn", "Mucicarmine, which stains the capsule a deep red colour", "Fite Faraco, which is a modified acid fast method", "Warthin-Starry, which is a silver impregnation stain"], a:0, r:"The organisms are shown using the Brown and Brenn stain or **grown in culture**. (Sec. IX)"},
      {q:"Nocardia species are best described as:", lvl:2, opts:["True fungi with septate hyphae branching at acute angles", "Obligate intracellular bacteria with two life cycle forms", "Bacteria forming filaments that resemble fungal hyphae", "Anaerobic spore forming rods found in soil and in dust"], a:2, r:"They form aerial filaments resembling fungal hyphae, but are bacteria. (Sec. X)"},
      {q:"Pulmonary nocardiosis may be mistaken for:", lvl:2, opts:["Tuberculosis or malignancy", "Acute bacterial pneumonia caused by the pneumococcus", "Allergic bronchopulmonary aspergillosis in an asthmatic", "Pneumocystis pneumonia in a patient with advanced AIDS"], a:0, r:"Pulmonary infection may mimic tuberculosis or malignancy. (Sec. X)"},
      {q:"Which stain distinguishes Nocardia from Actinomyces?", lvl:1, opts:["Mucicarmine, which stains the polysaccharide capsule", "Fite Faraco modified acid fast", "Gomori methenamine silver, which blackens fungal walls", "Giemsa, which demonstrates organisms inside macrophages"], a:1, r:"Nocardia is modified acid fast positive on the Fite Faraco stain, which distinguishes it from Actinomyces. (Sec. X)"},
      {q:"Nocardia may disseminate from the lungs to the:", lvl:1, opts:["Heart valves, where it causes an acute endocarditis", "Bone marrow, spleen, adrenals and fallopian tubes", "Central nervous system", "Skin and meninges, as Coccidioides characteristically does"], a:2, r:"It may disseminate from lungs to the central nervous system. (Sec. X)"},
      {q:"Neisseria species appear on smear as:", lvl:1, opts:["Gram positive cocci arranged in irregular grape-like clusters", "Gram negative coccobacilli entangled among airway cilia", "Slender spirochetes visible only on silver impregnation", "Gram negative diplococci with a coffee bean appearance"], a:3, r:"They are gram negative diplococci, flattened on adjoining sides, giving a **coffee bean appearance**. (Sec. XI)"},
      {q:"Neisseria grows best on which medium?", lvl:1, opts:["Ordinary blood agar incubated under anaerobic conditions", "Sabouraud dextrose agar at room temperature", "Lowenstein-Jensen medium used for the mycobacteria", "Chocolate agar"], a:3, r:"They are aerobic and grow best on enriched media such as chocolate agar. (Sec. XI)"},
      {q:"Meningococcal disease risk is particularly increased in:", lvl:1, opts:["Crowded settings such as barracks and dormitories", "Patients receiving high dose corticosteroid therapy", "Neutropenic patients following cancer chemotherapy", "Diabetic patients during an episode of ketoacidosis"], a:0, r:"Risk is increased in crowded settings such as military barracks and college dormitories. (Sec. XI)"},
      {q:"Deficiency of which complement components raises neisserial risk most?", lvl:2, opts:["C1 through C4 of the classical activation pathway", "C5 to C9", "Factor B and factor D of the alternative pathway", "Mannose binding lectin of the lectin activation pathway"], a:1, r:"C5 to C9 deficiencies give a 1000 to 2000 fold increased risk of serious infection, as these **form the membrane attack complex**. (Sec. XI)"},
      {q:"Meningococcal conjugate vaccines cover which serogroups?", lvl:1, opts:["B alone, which needs a recombinant protein vaccine", "All serogroups including B in a single formulation", "A, C, W and Y", "D through K, which are the urogenital serotypes"], a:2, r:"Conjugate vaccines cover serogroups A, C, W and Y, and a **recombinant protein vaccine covers serogroup B**. (Sec. XI)"},
      {q:"Neisserial long pili mediate adherence by binding:", lvl:1, opts:["CD46", "Fibrinogen, fibronectin and vitronectin in damaged tissue", "Gangliosides on the surface of the motor neuron terminal", "The Fc portion of immunoglobulin on the cell surface"], a:0, r:"Long pili give adherence to epithelial cells by binding CD46, which is **expressed on all nucleated cells**. (Sec. XI)"},
      {q:"OPA proteins of Neisseria gonorrhoeae:", lvl:2, opts:["Inhibit opsonization and complement mediated killing", "Cleave the C5a fragment that attracts neutrophils", "Resist decolourisation with acid alcohol in staining", "Increase epithelial binding and make colonies opaque"], a:3, r:"OPA proteins increase binding to epithelial cells, promote entry and make colonies opaque. (Sec. XI)"},
      {q:"Neisserial antigenic variation is achieved by:", lvl:2, opts:["Switching between an elementary and a reticulate body", "Reassortment of whole gene segments between strains", "Acquiring the mecA gene from a related organism", "Recombination of pili and varied OPA expression"], a:3, r:"It works by recombination of pili proteins and expression of different OPA proteins. (Sec. XI)"},
      {q:"Gonococcal infection in women is characteristically:", lvl:1, opts:["Always symptomatic with a purulent urethral discharge", "Limited to the pharynx and the anorectal mucosa", "Associated with a painless genital ulcer at the site", "Often asymptomatic"], a:3, r:"Women are often asymptomatic, so untreated infection may cause **pelvic inflammatory disease**. (Sec. XII)"},
      {q:"Untreated gonococcal pelvic inflammatory disease leads to:", lvl:2, opts:["Genital elephantiasis from lymphatic obstruction", "Infertility or ectopic pregnancy", "Anogenital strictures caused by chronic fibrosis", "Aortic valve insufficiency from an inflamed aortic root"], a:1, r:"Untreated infection may cause pelvic inflammatory disease, leading to infertility or ectopic pregnancy. (Sec. XII)"},
      {q:"Disseminated gonococcal infection presents with:", lvl:1, opts:["Chronic arthritis severely damaging the large joints", "Erythema migrans with a characteristic pale centre", "Septic arthritis with hemorrhagic papules and pustules", "Tender buboes that may rupture and drain to the surface"], a:2, r:"Disseminated infection gives septic arthritis with hemorrhagic papules and pustules. (Sec. XII)"},
      {q:"Neonatal gonococcal conjunctivitis is prevented by:", lvl:1, opts:["Silver nitrate or erythromycin instillation", "Maternal immunisation during the third trimester", "Caesarean delivery in every colonised mother", "Systemic penicillin given to the infant after birth"], a:0, r:"It is preventable by instillation of silver nitrate or antibiotics such as erythromycin. (Sec. XII)"},
      {q:"The gold standard for diagnosing gonorrhoea is:", lvl:1, opts:["Nucleic acid amplification testing on a urine sample", "Serology for antibody against the gonococcal pili", "Gram stain of urethral discharge from a male patient", "Culture"], a:3, r:"Diagnosis is by NAAT or culture, which is the gold standard. (Sec. XII)"},
      {q:"Bordetella pertussis is morphologically a:", lvl:1, opts:["Gram positive rod with characteristic clubbed ends", "Gram negative diplococcus with a coffee bean shape", "Spore forming anaerobic gram positive bacillus", "Gram negative coccobacillus"], a:3, r:"It is a gram negative coccobacillus transmitted by aerosolized droplets. (Sec. XIII)"},
      {q:"The highest risk of death from pertussis is in:", lvl:1, opts:["Elderly patients over the age of sixty five years", "Infants under 1 year", "Pregnant women in the third trimester of pregnancy", "Neutropenic patients following cancer chemotherapy"], a:1, r:"Infants under 1 year have the highest risk of death. (Sec. XIII)"},
      {q:"The pertussis cough may persist for up to:", lvl:1, opts:["4 to 12 weeks, as erythema migrans does in Lyme disease", "2 years, as the manifestations of infantile syphilis do", "6 months, which is the interval for repeated ivermectin", "10 weeks"], a:3, r:"Cough may persist for up to 10 weeks. (Sec. XIII)"},
      {q:"Which test is more sensitive than culture for pertussis?", lvl:1, opts:["Serology for antipertussis toxin immunoglobulin G", "PCR", "Direct fluorescent antibody staining of a nasal swab", "Gram stain of mucopurulent respiratory secretions"], a:1, r:"PCR is more sensitive than culture, although **culture is the gold standard**. (Sec. XIII)"},
      {q:"Booster doses of pertussis vaccine are needed because:", lvl:2, opts:["The organism changes its surface antigens continuously", "The acellular vaccine does not induce any antibody", "Immunity wanes over time", "Maternal antibody blocks the primary immunisation"], a:2, r:"Acellular vaccines protect against disease, but immunity wanes over time, so the vaccine is given serially with scheduled booster doses. (Sec. XIII)"},
      {q:"The primary treatment for pertussis is:", lvl:1, opts:["Penicillin given in high dose by the intravenous route", "Metronidazole for its activity against anaerobic organisms", "Macrolides", "Amphotericin B, which is reserved for fungal infection"], a:2, r:"Macrolides are the primary treatment, and **increasing resistance is a concern**. (Sec. XIII)"},
      {q:"Bordetella pertussis colonises the:", lvl:1, opts:["Brush border of bronchial epithelium", "Subcapsular sinus of the regional hilar lymph nodes", "Alveolar macrophages within the distal lung parenchyma", "Mucosa of the nasopharynx, larynx and upper trachea"], a:0, r:"It colonizes the brush border of bronchial epithelium and invades macrophages. (Sec. XIII)"},
      {q:"Pertussis fimbriae and filamentous hemagglutinin bind macrophages through:", lvl:2, opts:["CR3 or Mac-1 integrins", "CD46 expressed on all nucleated host cells", "The Fc receptor for immunoglobulin G molecules", "Gangliosides on the motor neuron terminal membrane"], a:0, r:"They bind carbohydrates on respiratory epithelial cells and CR3 or Mac-1 integrins on macrophages. (Sec. XIII)"},
      {q:"Pertussis toxin is an A-B toxin with how many subunits?", lvl:1, opts:["3, consisting of two A subunits and one B subunit", "5", "2, a single binding and a single catalytic component", "7, one for binding and six carrying enzymatic activity"], a:1, r:"Pertussis toxin is an A-B toxin of 5 subunits, with S1 as A and S2 to S5 as B. (Sec. XIII)"},
      {q:"The S1 subunit of pertussis toxin acts by:", lvl:2, opts:["Blocking acetylcholine release at the motor end plate", "Converting ATP to supraphysiologic cyclic AMP levels", "Forming pores in the intestinal epithelial cell membrane", "ADP-ribosylating and inactivating G proteins"], a:3, r:"S1 ADP-ribosylates and inactivates G proteins, disrupting cell signaling. (Sec. XIII)"},
      {q:"The overall effect of pertussis toxin is:", lvl:2, opts:["Flaccid paralysis of respiratory and skeletal muscle", "Spastic paralysis with generalised skeletal muscle spasm", "Necrosis of the myocardium and a peripheral polyneuritis", "Impaired phagocyte recruitment and ciliary paralysis"], a:3, r:"The overall effect is impaired neutrophil and macrophage recruitment and activation plus ciliary paralysis. (Sec. XIII)"},
      {q:"Adenylate cyclase toxin of Bordetella pertussis:", lvl:2, opts:["Converts ATP to supraphysiologic cyclic AMP", "Inactivates G proteins by adding an ADP-ribose group", "Cleaves synaptobrevin, preventing vesicle fusion", "Degrades the extracellular matrix to permit invasion"], a:0, r:"It converts ATP to supraphysiologic levels of cyclic AMP, inhibiting phagocytosis, the oxidative burst and nitric oxide mediated killing. (Sec. XIII)"},
      {q:"Pertussis causes which pattern of airway inflammation?", lvl:1, opts:["Necrotizing pneumonia with hemorrhagic peripheral areas", "Lobar consolidation with hilar lymphadenopathy", "Diffuse alveolar damage with a foamy intraalveolar exudate", "Laryngotracheobronchitis"], a:3, r:"It **causes laryngotracheobronchitis**. (Sec. XIII)"},
      {q:"The characteristic blood finding in pertussis is:", lvl:1, opts:["Profound neutropenia following marrow suppression", "Eosinophilia with raised immunoglobulin E levels", "Marked peripheral lymphocytosis up to 90%", "Thrombocytopenia with prolonged clotting times"], a:2, r:"There is **characteristic marked peripheral lymphocytosis, up to 90%**. (Sec. XIII)"},
      {q:"Which patients are at major risk from Pseudomonas aeruginosa?", lvl:1, opts:["Pregnant women, neonates and older adults", "Patients with complement C5 to C9 deficiency", "Asthmatic patients with airway colonisation", "Cystic fibrosis, severe burns and neutropenia"], a:3, r:"Major risk groups are cystic fibrosis, severe burns and neutropenia. (Sec. XIV)"},
      {q:"External otitis caused by Pseudomonas is known as:", lvl:1, opts:["Scrofula, which is cervical tuberculous lymphadenitis", "Snuffles, the nasal discharge of infantile syphilis", "Trachoma, which is a chronic conjunctival infection", "Swimmer's ear"], a:3, r:"External otitis is swimmer's ear. (Sec. XIV)"},
      {q:"Contact lens wear predisposes to Pseudomonas:", lvl:1, opts:["Endophthalmitis seeded from the bloodstream", "Inclusion conjunctivitis with chlamydial serotypes", "Corneal keratitis", "Conjunctivitis acquired during passage through the birth canal"], a:2, r:"**Contact lenses predispose to corneal keratitis.** (Sec. XIV)"},
      {q:"The characteristic Pseudomonas vascular lesion is:", lvl:2, opts:["Gram negative bacterial vasculitis", "Granulomatous inflammation with caseous necrosis", "Angioinvasion by broad nonseptate fungal hyphae", "Immune complex deposition within the vessel wall"], a:0, r:"There is characteristic gram negative bacterial vasculitis, giving coagulative necrosis, thrombosis and hemorrhage. (Sec. XIV)"},
      {q:"The Pseudomonas skin lesion seen in burns is called:", lvl:1, opts:["Ecthyma gangrenosum", "Erythema migrans with an expanding pale centre", "Condylomata lata in the moist intertriginous areas", "Erysipelas with a sharp and serpiginous border"], a:0, r:"In skin burns the lesion is ecthyma gangrenosum, which gives well demarcated necrotic and hemorrhagic oval skin lesions. (Sec. XIV)"},
      {q:"Yersinia pestis is classically transmitted by:", lvl:1, opts:["Ixodes deer ticks feeding on an infected host", "Ingestion of contaminated undercooked animal meat", "Flea bites from infected rodents", "Direct sexual contact with an infected individual"], a:2, r:"It is classically transmitted by flea bites from infected rodents, which are the reservoir. (Sec. XV)"},
      {q:"Yersinia enterocolitica and Yersinia pseudotuberculosis cause:", lvl:2, opts:["Bubonic and pneumonic plague respectively", "Ileitis and mesenteric lymphadenitis", "Pseudomembranous colitis after antibiotic therapy", "Severe bloody diarrhea with a 40% mortality"], a:1, r:"They are fecal-oral infections causing ileitis and mesenteric lymphadenitis respectively. (Sec. XV)"},
      {q:"Buboes in bubonic plague become:", lvl:1, opts:["Firm, rubbery and matted together in a chain", "Soft, pulpy and plum colored", "Calcified with a concentric tree bark appearance", "Filled with caseous material resembling soft cheese"], a:1, r:"Nodes become soft, pulpy, plum colored because they are **becoming necrotic**, and **may infarct or rupture**. (Sec. XV)"},
      {q:"Pneumonic plague follows:", lvl:1, opts:["A flea bite on an exposed area of the skin", "Ingestion of undercooked contaminated animal meat", "Hematogenous seeding from a ruptured bubo", "Inhalation of aerosols"], a:3, r:"Pneumonic plague follows inhalation of aerosols, giving **severe hemorrhagic, necrotizing bronchopneumonia**. (Sec. XV)"},
      {q:"The Black Death corresponds to which form of plague?", lvl:1, opts:["Bubonic, which remains a generally localized disease", "Septicemic", "Pneumonic, which follows inhalation of infected aerosols", "Cutaneous, which produces a characteristic black eschar"], a:1, r:"Septicemic plague is the Black Death, a more severe continuation of the bubonic and pneumonic forms. (Sec. XV)"},
      {q:"Septicemic plague causes which coagulation disturbance?", lvl:2, opts:["Disseminated intravascular coagulation", "Isolated thrombocytopenia without any clotting change", "Haemophilia-like prolongation of the clotting time", "Vascular thrombosis confined to the pulmonary arteries"], a:0, r:"Fulminant bacteremia gives disseminated intravascular coagulation with widespread hemorrhage and thrombosis. (Sec. XV)"},
      {q:"The chancroid ulcer is characteristically:", lvl:1, opts:["Painful with irregular borders", "Painless with regular and firm raised borders", "Soft, painless, with raised and indurated borders", "Covered by a dirty gray adherent pseudomembrane"], a:0, r:"The lesion becomes an **irregular, painful ulcer**, in contrast with the painless chancre with regular borders. (Sec. XVI)"},
      {q:"Chancroid appears how long after infection?", lvl:1, opts:["2 to 6 weeks, as the syphilitic chancre does", "4 to 7 days", "2 to 10 weeks after the appearance of a primary lesion", "3 weeks, which is when the Th1 response develops"], a:1, r:"4 to 7 days after infection a **tender erythematous genital papule** appears. (Sec. XVI)"},
      {q:"Haemophilus ducreyi is said to resemble which pattern?", lvl:1, opts:["Maltese cross tetrads within the red blood cells", "School of fish", "A soap bubble lesion in the perivascular brain spaces", "Boxcar shaped rods lying end to end within the tissue"], a:1, r:"**Morphologically it resembles a school of fish.** (Sec. XVI)"},
      {q:"Granuloma inguinale is caused by:", lvl:1, opts:["Haemophilus ducreyi, which causes a painful genital ulcer", "Chlamydia trachomatis serotypes L1 through L3", "Treponema pallidum, the spirochete causing syphilis", "Klebsiella granulomatis"], a:3, r:"Granuloma inguinale is caused by Klebsiella granulomatis. (Sec. XVI)"},
      {q:"In granuloma inguinale the regional lymph nodes are:", lvl:2, opts:["Enlarged into tender buboes in half of all patients", "Replaced by granulomas containing stellate abscesses", "Soft, pulpy and plum coloured from necrotic change", "Typically spared"], a:3, r:"**Regional lymph nodes are typically spared** in granuloma inguinale. (Sec. XVI)"},
      {q:"Untreated granuloma inguinale leads to:", lvl:2, opts:["Infertility caused by scarring of the fallopian tubes", "Aortic aneurysm from destruction of the aortic media", "Genital elephantiasis", "Blindness from scarring of the conjunctival surface"], a:2, r:"Untreated, it causes extensive scarring, strictures and lymphatic obstruction, producing genital elephantiasis. (Sec. XVI)"},
      {q:"The histologic finding at donovanosis ulcer borders that mimics cancer is:", lvl:2, opts:["Granulomatous inflammation with stellate abscesses", "Caseating granulomas with multinucleate giant cells", "Pseudoepitheliomatous hyperplasia", "Lipid laden macrophages containing acid fast bacilli"], a:2, r:"Pseudoepitheliomatous hyperplasia at ulcer borders is often mistaken for squamous cell carcinoma. (Sec. XVI)"},
      {q:"Donovan bodies are:", lvl:1, opts:["Clumps of acid fast bacilli within a lepra cell", "Endospores contained inside a thick walled spherule", "Inclusions containing replicating reticulate bodies", "Encapsulated coccobacilli within macrophages"], a:3, r:"Donovan bodies are minute, encapsulated coccobacilli within macrophages, shown on **Giemsa stain**. (Sec. XVI)"},
      {q:"Which stain demonstrates Donovan bodies?", lvl:1, opts:["Giemsa", "Mucicarmine, which stains a polysaccharide capsule red", "Brown and Brenn, which is a tissue Gram stain", "Gomori methenamine silver, which blackens fungal walls"], a:0, r:"They are **demonstrated in exudate with Giemsa stain**, and Warthin-Starry silver stain may also show the organism. (Sec. XVI)"}
    ]},
    {key:"exam2", label:"Mycobacteria, Spirochetes and Fungi", items:[
      {q:"The mycobacterial cell wall is rich in:", lvl:1, opts:["Glucuronoxylomannan forming a gelatinous capsule", "Peptidoglycan arranged in a single thick outer layer", "Mycolic acid", "Lipoteichoic acid anchored in the plasma membrane"], a:2, r:"Mycobacteria have a unique waxy cell wall rich in lipids, including mycolic acid. (Sec. XVII)"},
      {q:"Acid fastness means the organism:", lvl:1, opts:["Produces acid when fermenting carbohydrate substrates", "Retains stain despite acid alcohol treatment", "Grows best in an acidic environment within the phagosome", "Resists killing by the acid contents of the stomach"], a:1, r:"Acid fast means it retains stain despite treatment with acid-alcohol. (Sec. XVII)"},
      {q:"On Gram stain, mycobacteria are:", lvl:1, opts:["Strongly gram negative with a pink counterstain", "Completely invisible because they are too slender", "Weakly gram positive", "Seen as flattened diplococci in a coffee bean shape"], a:2, r:"Mycobacteria are **weakly gram positive**. (Sec. XVII)"},
      {q:"Step 2 of tuberculosis pathogenesis depends on inhibiting:", lvl:2, opts:["Phagosome maturation and phagolysosome formation", "Complement mediated killing by the membrane attack complex", "Neutrophil recruitment through destruction of C5a", "Antibody binding by presenting Protein A on the surface"], a:0, r:"The organism inhibits phagosome maturation and phagolysosome formation, giving **intracellular survival and replication**. (Sec. XVII)"},
      {q:"Which host protein does M. tuberculosis recruit to block phagosome fusion?", lvl:2, opts:["Calmodulin bound to calcium within the cytoplasm", "Synaptobrevin on the surface of transport vesicles", "Actin, which it polymerises into a propulsive tail", "Coronin"], a:3, r:"It recruits coronin to the phagosome membrane, which activates calcineurin and **inhibits phagosome and lysosome fusion**. (Sec. XVII)"},
      {q:"Mycobacterial lipoarabinomannan binds which receptor?", lvl:1, opts:["TLR2", "TLR9, which instead binds unmethylated CpG nucleotides", "CD46, which is expressed on all nucleated host cells", "CR3 or Mac-1 integrin on the macrophage surface"], a:0, r:"**Mycobacterial lipoarabinomannan binds TLR2**, and unmethylated CpG nucleotides bind TLR9. (Sec. XVII)"},
      {q:"The Th1 response in tuberculosis develops at about:", lvl:1, opts:["2 days, which is when the vesicle of anthrax appears", "2 to 6 weeks, the interval before the syphilitic chancre", "3 weeks", "10 weeks, which is how long the pertussis cough lasts"], a:2, r:"The Th1 response occurs at 3 weeks. (Sec. XVII)"},
      {q:"Which cytokines from dendritic cells drive Th1 differentiation in tuberculosis?", lvl:2, opts:["Interleukin 2 and interferon gamma from the Th1 cell", "Tumour necrosis factor and the monocyte chemokines", "Interleukin 12 and interleukin 18", "Interleukin 17 secreted by the Th17 cell population"], a:2, r:"There is release of interleukin 12 and interleukin 18, driving Th1 differentiation. (Sec. XVII)"},
      {q:"Interferon gamma activated macrophages kill mycobacteria by raising:", lvl:2, opts:["Cyclic AMP through the action of adenylate cyclase", "Intracellular calcium through calcineurin activation", "Complement deposition on the organism surface", "Reactive oxygen species, nitric oxide and autophagy"], a:3, r:"Activation increases reactive oxygen species and nitric oxide, antimicrobial peptides and autophagy, giving **bacterial killing**. (Sec. XVII)"},
      {q:"Mycobacterial killing by activated macrophages is described as:", lvl:2, opts:["Not very efficient", "Complete, so that latent infection never develops", "Independent of the cell mediated immune response", "Mediated chiefly by antibody and by complement"], a:0, r:"Killing is **not very efficient**, which is why infection becomes latent rather than cured. (Sec. XVII)"},
      {q:"Caseous necrosis in tuberculosis is caused by:", lvl:2, opts:["A toxin secreted directly by the mycobacterium", "The Th1 response itself", "Vascular invasion by the organism causing infarction", "Antibody and complement deposited in the lesion"], a:1, r:"The Th1 response also causes caseous necrosis and tissue damage. (Sec. XVII)"},
      {q:"Which cytokine from macrophages recruits more monocytes to the granuloma?", lvl:1, opts:["Interleukin 12 released by the dendritic cell", "Interleukin 2 secreted by the activated Th1 cell", "Tumour necrosis factor", "Interferon gamma produced by the Th1 lymphocyte"], a:2, r:"Macrophages produce tumour necrosis factor and chemokines, recruiting more monocytes. (Sec. XVII)"},
      {q:"Primary tuberculosis develops in a person who is:", lvl:1, opts:["Previously sensitized by an earlier contained infection", "Reinfected from an exogenous environmental source", "Immunosuppressed by high dose corticosteroid therapy", "Previously unexposed and unsensitized"], a:3, r:"It develops in a previously unexposed and unsensitized person. (Sec. XVIII)"},
      {q:"Progressive primary tuberculosis may resemble:", lvl:2, opts:["Allergic bronchopulmonary aspergillosis in an asthmatic", "Pneumocystis pneumonia with a foamy alveolar exudate", "Acute bacterial pneumonia", "Necrotizing pneumonia with hemorrhagic target lesions"], a:2, r:"It **may resemble acute bacterial pneumonia**, with lobar consolidation, hilar lymphadenopathy and pleural effusion. (Sec. XVIII)"},
      {q:"Secondary tuberculosis classically involves the:", lvl:1, opts:["Lower lobes close to the costal pleural surface", "Hilar and peribronchial lymph node groups alone", "Apex of the upper lobes", "Subpleural region of the lower part of the upper lobe"], a:2, r:"It classically involves the apex of the upper lobes of the lung. (Sec. XVIII)"},
      {q:"The systemic symptoms of secondary tuberculosis are:", lvl:1, opts:["Sudden rigors with high fever and a productive cough", "Headache, neck stiffness and photophobia at onset", "Malaise, anorexia, weight loss, fever and night sweats", "Paroxysms of cough ending in an inspiratory whoop"], a:2, r:"Onset is insidious with malaise, anorexia, weight loss, low grade fever, night sweats and sputum with or without hemoptysis. (Sec. XVIII)"},
      {q:"The Ghon focus measures approximately:", lvl:1, opts:["2 mm, which is the size of a miliary tuberculous lesion", "5 to 15 micrometres, the size of a Blastomyces yeast", "20 to 60 micrometres, the size of a Coccidioides spherule", "1 to 1.5 cm"], a:3, r:"The Ghon focus is a 1 to 1.5 cm gray-white area of consolidation with **central caseous necrosis**. (Sec. XIX)"},
      {q:"The Ghon complex consists of:", lvl:1, opts:["Two parenchymal foci lying in the same pulmonary lobe", "A cavity within the apex together with pleural thickening", "Miliary lesions scattered throughout both lung fields", "The parenchymal focus plus regional lymph nodes"], a:3, r:"The Ghon complex is the parenchymal Ghon focus plus the involved regional lymph nodes. (Sec. XIX)"},
      {q:"Tuberculous granulomas are non caseating when the patient is:", lvl:2, opts:["Immunocompetent with an intact Th1 cell response", "Previously sensitized by a contained primary infection", "Infected with a drug resistant mycobacterial strain", "Immunocompromised"], a:3, r:"Immunocompetent gives caseating and immunocompromised gives non caseating granulomas. (Sec. XIX)"},
      {q:"Acid fast bacilli are most readily found in which tuberculous lesions?", lvl:2, opts:["Early exudative and caseous lesions", "Late fibrocalcific lesions with concentric calcification", "Healed scars within the apex of the upper lobe", "Hilar lymph nodes long after the primary infection"], a:0, r:"They are more readily found in early exudative and caseous lesions than in late fibrocalcific lesions. (Sec. XIX)"},
      {q:"Miliary pulmonary tuberculous lesions measure about:", lvl:1, opts:["2 mm", "1 to 1.5 cm, which is the size of the Ghon focus", "5 cm, forming a circumscribed coin lesion on the film", "20 to 60 micrometres, visible only on microscopy"], a:0, r:"Miliary pulmonary tuberculosis gives numerous 2 mm yellow-white millet seed lesions. (Sec. XVIII)"},
      {q:"Miliary pulmonary tuberculosis arises when organisms:", lvl:2, opts:["Are inhaled in large numbers from an infected contact", "Erode directly into a bronchus and spread by airway", "Travel along peripheral nerves to reach the lung apex", "Drain through lymphatics into venous blood and return"], a:3, r:"It occurs when organisms draining through lymphatics enter the venous blood and circulate back to the lungs. (Sec. XVIII)"},
      {q:"Vertebral tuberculosis is known as:", lvl:1, opts:["Scrofula, which involves the cervical lymph node groups", "Ritter disease, which affects the skin of young children", "Lyell disease, which splits the epidermal dermal junction", "Pott disease"], a:3, r:"Vertebral tuberculosis is Pott disease {MK}. (Sec. XVIII)"},
      {q:"Tuberculous cervical lymphadenitis is known as:", lvl:1, opts:["Pott disease, which involves the vertebral bodies", "A bubo, which is a sudden enlargement of lymph nodes", "Scrofula", "Hepar lobatum, which involves the liver in late syphilis"], a:2, r:"Cervical lymphadenitis is scrofula. (Sec. XVIII)"},
      {q:"The most frequent presentation of extrapulmonary tuberculosis is:", lvl:2, opts:["Tuberculous meningitis in an immunocompromised host", "Vertebral disease causing collapse of a vertebral body", "Lymphadenitis", "Intestinal disease involving the cecum after milk ingestion"], a:2, r:"Lymphadenitis is the most frequent presentation of extrapulmonary tuberculosis. (Sec. XVIII)"},
      {q:"The common site of intestinal tuberculosis is the:", lvl:1, opts:["Terminal ileum, as in Yersinia enterocolitica infection", "Sigmoid colon, which is the site of most diverticula", "Duodenum, the first part of the small intestine", "Cecum"], a:3, r:"Intestinal tuberculosis follows drinking contaminated milk, and the common site is the cecum. (Sec. XVIII)"},
      {q:"Mycobacterium leprae grows optimally at:", lvl:1, opts:["37 degrees Celsius, the normal core body temperature", "Room temperature, as the mold phase of a dimorphic fungus", "42 degrees Celsius, above normal core temperature", "32 to 34 degrees Celsius"], a:3, r:"Optimal growth is at 32 to 34 degrees Celsius, which is why it favours **cool tissues of skin and extremities**. (Sec. XX)"},
      {q:"Mycobacterium leprae can be grown in vivo in the:", lvl:1, opts:["Yolk sac of an embryonated hen's egg culture", "Footpads of armadillos", "Brush border of cultured bronchial epithelial cells", "Chocolate agar used for the Neisseria species"], a:1, r:"It **cannot be cultured in vitro**, but in vivo it grows in the footpads of armadillos. (Sec. XX)"},
      {q:"Which vaccine gives some protection against leprosy?", lvl:1, opts:["The acellular pertussis vaccine with booster doses", "BCG", "The meningococcal conjugate vaccine covering A, C, W and Y", "Diphtheria toxoid, which neutralises the bacterial toxin"], a:1, r:"BCG provides some protection against Mycobacterium leprae infection. (Sec. XX)"},
      {q:"Tuberculoid leprosy is characterised immunologically by:", lvl:2, opts:["A strong Th1 response with low microbial burden", "A weak Th1 response with a very high bacterial load", "Absent antibody production with intact T cell function", "Loss of Th17 cells and therefore surface candidiasis"], a:0, r:"Tuberculoid leprosy has a Th1 response with interleukin 2 and interferon gamma, strong cell mediated immunity and low microbial burden. (Sec. XX)"},
      {q:"Nerve involvement in tuberculoid leprosy is:", lvl:1, opts:["Symmetric with skin thickening and nodule formation", "Asymmetric and involves large peripheral nerves", "Confined to the anterior chamber of the affected eye", "Absent, since only the skin is involved in this form"], a:1, r:"Tuberculoid leprosy gives **asymmetric involvement of large peripheral nerves**. (Sec. XX)"},
      {q:"Lipid laden macrophages in lepromatous leprosy are called:", lvl:1, opts:["Epithelioid histiocytes within a tuberculous granuloma", "Lepra cells", "Langhans giant cells with peripherally arranged nuclei", "Foam cells laden with oxidised lipoprotein particles"], a:1, r:"There are lipid laden macrophages, called lepra cells, containing masses of acid fast bacilli called globi. (Sec. XX)"},
      {q:"Masses of acid fast bacilli inside lepra cells are called:", lvl:1, opts:["Donovan bodies seen within tissue macrophages", "Endospores contained within a thick walled spherule", "Elementary bodies within a membrane bound inclusion", "Globi"], a:3, r:"The masses of acid fast bacilli within lepra cells are globi. (Sec. XX)"},
      {q:"Progression of lepromatous leprosy gives which facial change?", lvl:1, opts:["A butterfly distribution of erythematous swelling", "Snuffles with nasal discharge and nasal congestion", "Leonine facies", "Loss of sensation with dry scaly depigmented patches"], a:2, r:"Macular, papular or nodular lesions progress to leonine facies. (Sec. XX)"},
      {q:"Tuberculoid leprosy is described as:", lvl:1, opts:["Paucibacillary", "Multibacillary, because organisms are abundant", "Anergic, with no cell mediated immune response", "Symmetric, with diffuse thickening of the skin"], a:0, r:"Bacilli are almost never found, so this is paucibacillary leprosy. (Sec. XX)"},
      {q:"Treponema pallidum is visualised by:", lvl:1, opts:["Silver stains or immunofluorescence", "Gram stain, on which it is strongly gram negative", "Modified acid fast staining with the Fite Faraco method", "Mucicarmine, which stains its capsule a deep red"], a:0, r:"It is too slender to be seen on Gram stain and is **visualized by silver stains or immunofluorescence**. (Sec. XXI)"},
      {q:"The primary syphilitic chancre appears how long after infection?", lvl:1, opts:["2 to 6 weeks", "4 to 7 days, as the chancroid ulcer does", "2 to 10 weeks, which is the secondary stage interval", "2 to 50 years, which is the tertiary stage interval"], a:0, r:"Primary syphilis occurs 2 to 6 weeks after infection. (Sec. XXI)"},
      {q:"The syphilitic chancre is described as:", lvl:1, opts:["Single, firm, nontender and raised", "Multiple, soft, tender with an undermined border", "Covered by a shaggy yellow-gray adherent exudate", "Surrounded by marked edema with a black central eschar"], a:0, r:"The chancre is a single, firm, nontender, raised red lesion {MK}. (Sec. XXI)"},
      {q:"Secondary syphilis occurs in what proportion of untreated patients?", lvl:1, opts:["About 25%, which is the rate of intrauterine death", "About 75%", "One third, which is the proportion reaching tertiary disease", "About 10%, matching pulmonary coccidioidomycosis"], a:1, r:"It occurs 2 to 10 weeks after the primary chancre in about 75% of untreated patients. (Sec. XXI)"},
      {q:"The skin lesions of secondary syphilis characteristically involve the:", lvl:1, opts:["Palms and soles", "Cool extremities such as the ear lobes and the nose", "Moist hairy areas including the axillae and the groin", "Face in a butterfly distribution across both cheeks"], a:0, r:"**Skin lesions often involve palms and soles.** (Sec. XXI)"},
      {q:"Broad based elevated plaques in moist areas in secondary syphilis are:", lvl:1, opts:["Condylomata lata", "Condylomata acuminata caused by human papillomavirus", "Gummas related to a delayed hypersensitivity reaction", "Erythema migrans lesions with central clearing"], a:0, r:"Condylomata lata are broad based elevated plaques in moist areas. (Sec. XXI)"},
      {q:"Tertiary syphilis affects what proportion of untreated patients?", lvl:1, opts:["Three quarters, as the secondary stage does", "One quarter, matching the perinatal death rate", "All untreated patients, given sufficient time", "One third"], a:3, r:"Tertiary syphilis affects one third of untreated patients at 2 to 50 years. (Sec. XXI)"},
      {q:"Cardiovascular syphilis takes the form of:", lvl:1, opts:["Endocarditis affecting the mitral and the aortic valves", "Myocardial necrosis caused by a circulating exotoxin", "Pericarditis with a fibrinous exudate on the surface", "Syphilitic aortitis"], a:3, r:"Cardiovascular syphilis takes the form of syphilitic aortitis {HL}. (Sec. XXI)"},
      {q:"Syphilitic aortitis leads to:", lvl:2, opts:["Aortic valve insufficiency and proximal aortic aneurysm", "Aortic stenosis from calcification of the valve cusps", "Coarctation with narrowing just beyond the left subclavian", "Dissection confined entirely to the descending aorta"], a:0, r:"It gives **dilatation of the aortic root and arch**, then aortic valve insufficiency and aneurysms of the proximal aorta. (Sec. XXI)"},
      {q:"The cerebrospinal fluid in neurosyphilis shows:", lvl:2, opts:["Normal cell count with a markedly raised glucose level", "Pleocytosis, raised protein and low glucose", "Gram positive bacilli, which are virtually diagnostic", "Cryptococcal antigen detectable by immunoassay"], a:1, r:"The CSF shows pleocytosis, raised protein and low glucose {MK}. (Sec. XXI)"},
      {q:"Gummas are thought to be related to:", lvl:2, opts:["Direct cytotoxic injury by a treponemal exotoxin", "Immune complex deposition within small blood vessels", "Delayed hypersensitivity", "Vascular invasion by the organism causing infarction"], a:2, r:"Gummas are nodular lesions probably related to delayed hypersensitivity. (Sec. XXI)"},
      {q:"Untreated congenital syphilis causes intrauterine death in about:", lvl:1, opts:["75%, which is the rate of progression to secondary disease", "One third, which is the proportion reaching tertiary disease", "40%, which is the mortality of gastrointestinal anthrax", "25%"], a:3, r:"Untreated congenital syphilis gives 25% intrauterine death and 25% perinatal death. (Sec. XXI)"},
      {q:"Nasal discharge and congestion in infantile syphilis is called:", lvl:1, opts:["Snuffles", "Scrofula, which is cervical tuberculous lymphadenitis", "Trachoma, a chronic chlamydial conjunctival infection", "Thrush, which is oropharyngeal candidal infection"], a:0, r:"Snuffles is the nasal discharge and congestion of infantile syphilis. (Sec. XXI)"},
      {q:"Tardive syphilis refers to manifestations occurring:", lvl:1, opts:["Within the first 2 years of the infant's life", "After 2 years", "Between 2 and 50 years after the primary infection", "Within 2 to 10 weeks of the primary chancre"], a:1, r:"Tardive syphilis shows manifestations occurring after 2 years {HL}. (Sec. XXI)"},
      {q:"RPR and VDRL are examples of which class of test?", lvl:1, opts:["Treponemal confirmatory tests of high specificity", "Nucleic acid amplification tests on a genital swab", "Antigen detection assays on blood or spinal fluid", "Nontreponemal"], a:3, r:"Nontreponemal tests are RPR and VDRL. (Sec. XXI)"},
      {q:"Nontreponemal tests detect antibodies against:", lvl:2, opts:["A cardiolipin, cholesterol and lecithin antigen", "Surface proteins of the Treponema pallidum organism", "The polysaccharide capsule of the infecting organism", "The pili and OPA proteins of the neisserial surface"], a:0, r:"They detect antibodies to a cardiolipin, cholesterol and lecithin antigen, so they are **nonspecific**. (Sec. XXI)"},
      {q:"In primary syphilis the sensitivity of both test classes is about:", lvl:2, opts:["More than 95%, as it is in the secondary stage", "70% to 85%", "Below 50%, so serology is of no value at this stage", "100%, so a negative test excludes the diagnosis"], a:1, r:"In primary syphilis both tests are only 70% to 85% sensitive. (Sec. XXI)"},
      {q:"Lyme disease is transmitted by:", lvl:1, opts:["Fleas taken from an infected rodent reservoir", "Ixodes deer ticks", "Aerosolized droplets from an infected human contact", "Sexual contact with an infected partner's mucosa"], a:1, r:"It is **transmitted by Ixodes deer ticks** {BK}. (Sec. XXII)"},
      {q:"Erythema migrans is present in what proportion of Lyme patients?", lvl:1, opts:["80%", "25%, matching the intrauterine death rate of syphilis", "One third, as tertiary syphilis affects untreated patients", "10%, which is the rate of pulmonary coccidioidomycosis"], a:0, r:"Erythema migrans is **present in 80% of patients** and spontaneously disappears in 4 to 12 weeks. (Sec. XXII)"},
      {q:"Borrelia afzelii characteristically causes:", lvl:1, opts:["Chronic arthritis severely damaging the large joints", "An expanding erythematous lesion with a pale centre", "Blue to red swelling of the earlobe or nipple", "Polyneuropathy together with an encephalitic illness"], a:2, r:"Borrelia afzelii gives a blue to red swelling of the earlobe or nipple in early disseminated disease. (Sec. XXII)"},
      {q:"Late disseminated Lyme disease is characterised by:", lvl:1, opts:["Erythema migrans with fever and lymphadenopathy", "Migratory joint and muscle pain with skin lesions", "Chronic arthritis damaging large joints", "Aortitis with dilatation of the aortic root and arch"], a:2, r:"Late disseminated disease gives chronic arthritis, which may severely damage large joints, and **less often polyneuropathy and encephalitis**. (Sec. XXII)"},
      {q:"Clostridium species are described as:", lvl:1, opts:["Gram positive anaerobic spore forming bacilli", "Gram negative aerobic rods that are often drug resistant", "Facultative intracellular gram negative bacteria", "Obligate intracellular bacteria with two life cycle forms"], a:0, r:"They are gram positive, anaerobic, spore forming bacilli whose spores are present in soil. (Sec. XXIII)"},
      {q:"Uterine myonecrosis from clostridia classically follows:", lvl:2, opts:["Prolonged labour with a retained placental fragment", "Insertion of an intrauterine contraceptive device", "Chorioamnionitis caused by group B streptococcus", "Illegal abortions"], a:3, r:"They may also cause uterine myonecrosis in illegal abortions {MK}. (Sec. XXIII)"},
      {q:"Clostridium tetani proliferates in:", lvl:1, opts:["Inadequately cooked and improperly preserved foods", "Puncture wounds or the neonatal umbilical stump", "The large bowel after broad spectrum antibiotic use", "Burns and extensive surgical wounds of the abdomen"], a:1, r:"It proliferates in puncture wounds or the neonatal umbilical stump. (Sec. XXIII)"},
      {q:"Tetanus toxoid is prepared as:", lvl:1, opts:["Formalin-fixed tetanus toxin", "A purified polysaccharide conjugated to a protein", "A live attenuated strain of the tetanus organism", "A recombinant fragment of the toxin binding subunit"], a:0, r:"Prevention is with tetanus toxoid, which is formalin-fixed tetanus toxin. (Sec. XXIII)"},
      {q:"Botulinum toxin produces:", lvl:1, opts:["Flaccid paralysis", "Spastic paralysis with generalised muscle spasms", "Lockjaw caused by spasm of the masseter muscles", "Peripheral polyneuritis with myocardial necrosis"], a:0, r:"Its neurotoxin blocks synaptic acetylcholine release, giving flaccid paralysis of respiratory and skeletal muscles. (Sec. XXIII)"},
      {q:"Clostridioides difficile proliferates most often after:", lvl:1, opts:["Abdominal surgery with spillage of bowel contents", "Chemotherapy causing profound neutropenia", "Corticosteroid therapy given in high doses", "Antibiotic treatment"], a:3, r:"It proliferates with intestinal dysbiosis, most often after antibiotic treatment. (Sec. XXIII)"},
      {q:"The toxin of Clostridioides difficile causes:", lvl:1, opts:["Gas gangrene with enzymatic muscle necrosis", "Severe bloody diarrhea with a 40% mortality", "Ileitis with a mesenteric lymphadenitis", "Pseudomembranous colitis"], a:3, r:"**Its toxin causes pseudomembranous colitis** {MK}. (Sec. XXIII)"},
      {q:"The major virulence factor of Clostridium perfringens is:", lvl:1, opts:["Collagenase, which degrades the extracellular matrix", "Enterotoxin, which forms pores in intestinal epithelium", "Protective antigen, which delivers the other subunits", "Alpha toxin"], a:3, r:"The major virulence factor is alpha toxin, a **phospholipase that destroys cell membranes**. (Sec. XXIII)"},
      {q:"Alpha toxin of Clostridium perfringens destroys membranes by attacking:", lvl:2, opts:["Peptidoglycan cross links within the bacterial wall", "Lecithin", "Desmoglein 1 between adjacent keratinocyte cells", "Hyaluronic acid within the extracellular matrix"], a:1, r:"It is a phospholipase that destroys cell membranes by attacking lecithin, with sphingomyelinase activity damaging nerve sheaths. (Sec. XXIII)"},
      {q:"The enterotoxin of Clostridium perfringens causes diarrhea by:", lvl:2, opts:["Blocking protein synthesis in the enterocyte", "Raising cyclic AMP through adenylate cyclase action", "Invading the enterocyte and spreading cell to cell", "Forming pores and disrupting tight junctions"], a:3, r:"The enterotoxin forms pores in intestinal epithelial cells, giving cell lysis and disruption of tight junctions. (Sec. XXIII)"},
      {q:"Botulinum toxin cleaves which protein?", lvl:2, opts:["MAPKKs within the host cell signalling cascade", "Desmoglein 1 at the keratinocyte adhesion junction", "Coronin recruited to the phagosomal membrane", "Synaptobrevin"], a:3, r:"Its A fragment cleaves synaptobrevin, preventing vesicle fusion. (Sec. XXIII)"},
      {q:"Tetanus toxin blocks the release of:", lvl:1, opts:["Acetylcholine at the neuromuscular junction", "GABA", "Noradrenaline from the sympathetic nerve terminal", "Glutamate from the excitatory cortical neurons"], a:1, r:"Tetanus toxin blocks release of the inhibitory neurotransmitter GABA, giving spastic paralysis. (Sec. XXIII)"},
      {q:"Clostridium perfringens appears morphologically as:", lvl:1, opts:["Slender branching filaments with a beaded appearance", "Boxcar shaped bacilli", "Flattened diplococci with a coffee bean appearance", "Grape-like clusters of gram positive round cocci"], a:1, r:"They are **boxcar shaped bacilli**. (Sec. XXIII)"},
      {q:"In clostridial cellulitis the necrosis is:", lvl:2, opts:["Accompanied by dense neutrophilic infiltration", "Disproportionate to the neutrophilic inflammation", "Minimal despite widespread diffuse tissue edema", "Confined to the superficial epidermal layers"], a:1, r:"There is **necrosis disproportionate to the neutrophilic inflammation**. (Sec. XXIII)"},
      {q:"Gas bubbles in gas gangrene are produced by:", lvl:2, opts:["Rupture of alveoli into the surrounding soft tissue", "Air introduced through the original traumatic wound", "Decomposition of haemoglobin released by hemolysis", "Bacterial fermentation"], a:3, r:"There are **gas bubbles from bacterial fermentation**. (Sec. XXIII)"},
      {q:"The infectious, metabolically inactive chlamydial form is the:", lvl:1, opts:["Elementary body", "Reticulate body, which replicates inside the host cell", "Inclusion, which is bounded by a host cell membrane", "Arthroconidium, which resists intracellular killing"], a:0, r:"The elementary body is the infectious, metabolically inactive form. (Sec. XXIV)"},
      {q:"The chlamydial inclusion protects the organism by:", lvl:2, opts:["Inhibiting complement mediated killing by the MAC", "Neutralising reactive oxygen species with melanin", "Preventing phagolysosome formation and autophagy", "Varying surface antigens to escape antibody binding"], a:2, r:"The inclusion **prevents phagolysosome formation and protects against autophagy**. (Sec. XXIV)"},
      {q:"Chlamydial serotypes A to C cause:", lvl:1, opts:["Trachoma", "Lymphogranuloma venereum with tender nodes", "Urogenital infection and inclusion conjunctivitis", "Neonatal conjunctivitis acquired during delivery"], a:0, r:"Serotypes A to C cause trachoma. (Sec. XXIV)"},
      {q:"Chlamydial serotypes L1 to L3 cause:", lvl:1, opts:["Trachoma, a chronic conjunctival scarring infection", "Lymphogranuloma venereum", "Urogenital infection and inclusion conjunctivitis", "Chancroid with a painful irregular genital ulcer"], a:1, r:"Serotypes L1 to L3 cause lymphogranuloma venereum. (Sec. XXIV)"},
      {q:"In our country the most common bacterial sexually transmitted infection is:", lvl:2, opts:["Chlamydia trachomatis, as it is worldwide", "Treponema pallidum, the cause of syphilis", "Haemophilus ducreyi, the cause of chancroid", "Neisseria gonorrhoeae"], a:3, r:"Chlamydia is most common worldwide, although in our country it is Neisseria gonorrhoeae. (Sec. XXIV)"},
      {q:"Lymph nodes in lymphogranuloma venereum show:", lvl:2, opts:["Caseating granulomas with multinucleate giant cells", "Granulomatous inflammation with stellate abscesses", "Soft pulpy plum coloured necrosis that may rupture", "Lipid laden macrophages packed with acid fast bacilli"], a:1, r:"They show **granulomatous inflammation with stellate abscesses**, which are irregularly shaped foci of necrosis containing neutrophils. (Sec. XXIV)"},
      {q:"Pseudohyphae are:", lvl:1, opts:["Elongated buds that fail to detach", "True hyphae divided by regular cross walls", "Broad nonseptate filaments branching at right angles", "Threadlike filaments that grow and divide at their tips"], a:0, r:"Pseudohyphae are elongated buds that fail to detach, forming chains. (Sec. XXV)"},
      {q:"Dimorphic fungi take the yeast form at:", lvl:1, opts:["Room temperature, as the environmental form does", "Body temperature", "Temperatures between 32 and 34 degrees Celsius", "Any temperature, since the form never changes"], a:1, r:"Dimorphic fungi show the yeast form at body temperature and the mold form at room temperature. (Sec. XXV)"},
      {q:"Which fungal structures easily become airborne?", lvl:1, opts:["Pseudohyphae formed by chains of budding yeasts", "Conidia", "Spherules containing numerous small endospores", "Gelatinous polysaccharide capsules of yeast forms"], a:1, r:"Molds **may produce conidia, which easily become airborne**. (Sec. XXV)"},
      {q:"The most prevalent fungal pathogen of humans is:", lvl:1, opts:["Candida albicans", "Aspergillus fumigatus, the commonest pathogenic mold", "Cryptococcus neoformans, an encapsulated yeast", "Histoplasma capsulatum, a dimorphic intracellular fungus"], a:0, r:"Candida albicans is the most prevalent fungal pathogen of humans. (Sec. XXVI)"},
      {q:"The major risk factor for severe disseminated candidiasis is:", lvl:1, opts:["Neutropenia", "Diabetes mellitus with recurrent vaginal infection", "Defective Th17 cell immunity at mucosal surfaces", "Prolonged high dose corticosteroid therapy"], a:0, r:"Neutropenia is the major risk for severe disseminated disease, since neutrophils give the major response in fungal infection. (Sec. XXVI)"},
      {q:"Candida invades tissue using:", lvl:1, opts:["Collagenase and hyaluronidase enzymes", "Secreted aspartyl proteinases", "Phospholipase that attacks membrane lecithin", "Listeriolysin O to escape the phagolysosome"], a:1, r:"Tissue invasion is by secreted aspartyl proteinases, of which there are at least 9, degrading extracellular matrix. (Sec. XXVI)"},
      {q:"Which Candida enzyme resists oxidative killing?", lvl:1, opts:["Urease, which raises pH inside the phagocytic cell", "Catalase", "Coagulase, which clots plasma around the organism", "Hyaluronidase, which degrades extracellular matrix"], a:1, r:"Catalase lets the organism resist oxidative killing. (Sec. XXVI)"},
      {q:"Which T cell subset recruits neutrophils against Candida?", lvl:2, opts:["Th1 cells acting through interferon gamma", "Th17", "Regulatory T cells suppressing the response", "Cytotoxic T cells killing the infected epithelium"], a:1, r:"**Th17 cells recruit neutrophils and monocytes.** (Sec. XXVI)"},
      {q:"Defective T cell or Th17 immunity gives:", lvl:2, opts:["Invasive disseminated candidiasis with abscesses", "Cryptococcal meningoencephalitis with soap bubbles", "Recurrent mucocutaneous candidiasis", "Rhinocerebral mucormycosis with marked angioinvasion"], a:2, r:"Defective T cell or Th17 immunity gives recurrent mucocutaneous candidiasis. (Sec. XXVI)"},
      {q:"The important diagnostic clue for Candida in tissue is:", lvl:1, opts:["A thick gelatinous polysaccharide capsule", "Broad nonseptate hyphae branching at right angles", "Nonbudding spherules filled with small endospores", "Pseudohyphae"], a:3, r:"Pseudohyphae are an important diagnostic clue: a chain of budding yeast cells joined end to end at constrictions. (Sec. XXVI)"},
      {q:"Candida is best demonstrated with which stains?", lvl:1, opts:["Mucicarmine and the Warthin-Starry silver method", "Ziehl-Neelsen and the modified Fite Faraco stain", "GMS and PAS", "Giemsa and the Brown and Brenn tissue Gram stain"], a:2, r:"Organisms are visible on hematoxylin and eosin, but better demonstrated with GMS and PAS. (Sec. XXVI)"},
      {q:"Gray-white dirty-looking oral pseudomembranes indicate:", lvl:1, opts:["Respiratory diphtheria involving the oropharynx", "Oral thrush", "Secondary syphilis with silvery-gray mucosal lesions", "Pseudomembranous colitis extending to the mouth"], a:1, r:"Oral thrush gives gray-white, dirty-looking pseudomembranes of **organisms plus inflammatory debris**. (Sec. XXVI)"},
      {q:"Candida esophagitis presents with:", lvl:1, opts:["Intense itching with a thick curd-like discharge", "Paroxysmal cough ending in an inspiratory whoop", "Dysphagia and retrosternal pain", "Abdominal pain with severe bloody diarrhea"], a:2, r:"It presents with dysphagia and retrosternal pain, with **white plaques or pseudomembranes**. (Sec. XXVI)"},
      {q:"Candida vaginitis characteristically produces:", lvl:1, opts:["A painless ulcer with regular and indurated borders", "A shaggy yellow-gray exudate covering an ulcer base", "Broad based elevated plaques in the moist areas", "Thick, curd-like discharge with intense itching"], a:3, r:"Vaginitis gives intense itching with thick, curd-like discharge. (Sec. XXVI)"},
      {q:"Cryptococcus neoformans is found in soil especially with:", lvl:1, opts:["Bat droppings within caves and old buildings", "Pigeon guano", "Decaying vegetation in warm moist environments", "Corn and peanuts stored in humid conditions"], a:1, r:"It is found in soil, especially with pigeon guano or droppings {HL}. (Sec. XXVII)"},
      {q:"The major virulence factor of Cryptococcus is the:", lvl:1, opts:["Polysaccharide capsule", "Melanin pigment produced within the cell wall", "Urease enzyme splitting urea into ammonia", "Phospholipase facilitating invasion of tissue"], a:0, r:"The major virulence factor is the polysaccharide capsule, made of glucuronoxylomannan {HL}. (Sec. XXVII)"},
      {q:"Cryptococcal melanin contributes to virulence by:", lvl:2, opts:["Inhibiting phagocytosis by alveolar macrophages", "Splitting urea and raising the local pH level", "Acting as an antioxidant and binding iron", "Forming pores in the host cell plasma membrane"], a:2, r:"Melanin has an antioxidant effect, resists antifungal agents, binds iron and provides cell wall integrity. (Sec. XXVII)"},
      {q:"Which species of Cryptococcus infects immunocompetent hosts?", lvl:1, opts:["Cryptococcus neoformans, which is mainly opportunistic", "Cryptococcus gattii", "Both species only in the presence of advanced AIDS", "Neither, since both require corticosteroid exposure"], a:1, r:"Cryptococcus gattii can infect immunocompetent hosts and may produce mass-like lesions mimicking neoplasms. (Sec. XXVII)"},
      {q:"In human tissue Cryptococcus shows:", lvl:1, opts:["Yeasts together with abundant pseudohyphae", "Broad nonseptate hyphae with right angle branching", "Thick walled nonbudding spherules with endospores", "Yeast forms only"], a:3, r:"In humans there are yeast forms only, with no pseudohyphae or hyphae. (Sec. XXVII)"},
      {q:"The cryptococcal capsule stains intensely with:", lvl:1, opts:["Ziehl-Neelsen and the Fite Faraco modification", "PAS and mucicarmine", "Giemsa and the Warthin-Starry silver method", "Brown and Brenn, which is a tissue Gram stain"], a:1, r:"The capsule stains intense red with PAS and mucicarmine. (Sec. XXVII)"},
      {q:"The soap-bubble lesion of cryptococcosis is found in the:", lvl:2, opts:["Subcapsular sinus of a hilar lymph node", "Alveolar spaces filled with foamy exudate", "Subarachnoid space over the cerebral convexities", "Virchow-Robin perivascular space"], a:3, r:"It is seen in the Virchow-Robin perivascular space of the brain. (Sec. XXVII)"},
      {q:"Pneumocystis jirovecii is classified as a:", lvl:1, opts:["Yeast-like fungus", "Mold producing septate branching hyphae", "Dimorphic fungus with a mold form at room temperature", "Protozoan parasite of the alveolar lining cells"], a:0, r:"Pneumocystis jirovecii is a yeast-like fungus and an important opportunistic infection. (Sec. XXVIII)"},
      {q:"Pneumocystis cysts are characteristically:", lvl:1, opts:["Cup-shaped or oval with a central dot", "Thick walled and filled with numerous endospores", "Surrounded by a thick gelatinous polysaccharide capsule", "Pear-shaped and lying within the macrophage cytoplasm"], a:0, r:"Cysts have a characteristic cup-shaped appearance, or are oval with a central dot. (Sec. XXVIII)"},
      {q:"The three forms of Pneumocystis are:", lvl:1, opts:["Elementary bodies, reticulate bodies and inclusions", "Trophozoites, sporocytes and cysts", "Spherules, endospores and arthroconidia", "Yeasts, pseudohyphae and true septate hyphae"], a:1, r:"There are **3 forms: trophozoites, sporocytes and cysts**. (Sec. XXVIII)"},
      {q:"The most common pathogenic Aspergillus species is:", lvl:1, opts:["Aspergillus niger, which is found in the ear canal", "Rhizopus, which belongs to the Mucormycotina", "Aspergillus fumigatus", "Cunninghamella, another environmental mold genus"], a:2, r:"Aspergillus fumigatus is the most common pathogenic species. (Sec. XXIX)"},
      {q:"Allergic bronchopulmonary aspergillosis occurs often in:", lvl:1, opts:["Patients with profound chemotherapy induced neutropenia", "Asthmatic patients", "Diabetic patients during an episode of ketoacidosis", "Patients with advanced acquired immunodeficiency"], a:1, r:"Allergic bronchopulmonary aspergillosis is often in asthmatic patients. (Sec. XXIX)"},
      {q:"Aflatoxin is associated with:", lvl:1, opts:["Hepatotoxicity and liver cancer", "Nephrotoxicity with renal abscess formation", "Myocardial necrosis and peripheral polyneuritis", "Pulmonary fibrosis with concentric calcification"], a:0, r:"Aflatoxin causes hepatotoxicity and increased risk of liver cancer, and grows on **corn and peanuts**. (Sec. XXIX)"},
      {q:"An aspergilloma is a:", lvl:1, opts:["Granuloma with central caseation and peripheral fibrosis", "Fungus ball in a preexisting lung cavity", "Necrotizing pneumonia with hemorrhagic target lesions", "Mass-like lesion mimicking a pulmonary neoplasm"], a:1, r:"An aspergilloma is a brownish fungus ball within a preexisting lung cavity, presenting with **recurrent hemoptysis**. (Sec. XXIX)"},
      {q:"Invasive aspergillosis in the lung produces:", lvl:2, opts:["Lobar consolidation with hilar lymphadenopathy", "Caseating granulomas within the apical segments", "A foamy intraalveolar exudate on routine staining", "Necrotizing pneumonia with hemorrhagic target lesions"], a:3, r:"In the lung there is necrotizing pneumonia with hemorrhagic target lesions. (Sec. XXIX)"},
      {q:"Aspergillus hyphae branch at angles of about:", lvl:1, opts:["90 degrees, which is a right angle branch", "15 degrees, which is a very narrow acute angle", "40 degrees", "180 degrees, so that branches run in opposite directions"], a:2, r:"It has septate filaments that are thick and branching at acute angles, about 40 degrees {HL}. (Sec. XXIX)"},
      {q:"Mucormycotina hyphae are characteristically:", lvl:1, opts:["Broad and nonseptate with right-angle branching", "Thin and septate branching at acute angles", "Chains of budding cells constricted at junctions", "Thick walled spheres containing many endospores"], a:0, r:"There are broad, nonseptate hyphae with frequent right-angle branching {HL}. (Sec. XXIX)"},
      {q:"Rhinocerebral mucormycosis is classically associated with:", lvl:1, opts:["Profound neutropenia after cancer chemotherapy", "Diabetic ketoacidosis", "Advanced acquired immunodeficiency syndrome", "Long term indwelling intravenous catheter use"], a:1, r:"Rhinocerebral mucormycosis is classically associated with diabetic ketoacidosis. (Sec. XXIX)"},
      {q:"Which predisposing factor is specific to mucormycosis among the molds?", lvl:2, opts:["Iron overload", "Neutropenia following cytotoxic chemotherapy", "Corticosteroid use in high and prolonged doses", "Inhalation of airborne spores from the environment"], a:0, r:"Major predisposing factors include neutropenia and corticosteroid use, diabetes mellitus, iron overload and skin barrier breakdown. (Sec. XXIX)"},
      {q:"Histoplasma capsulatum is acquired by inhalation of microconidia from:", lvl:1, opts:["Soil contaminated with bird or bat droppings", "Corn and peanuts stored under humid conditions", "Decaying wood in temperate forested regions", "Dust raised in arid regions during dry seasons"], a:0, r:"It is acquired by inhalation of microconidia from soil contaminated with bird or bat droppings. (Sec. XXX)"},
      {q:"Histoplasmosis most closely resembles which other disease?", lvl:2, opts:["Pneumocystis pneumonia in an AIDS patient", "Tuberculosis", "Invasive aspergillosis with vascular invasion", "Bacterial lobar pneumonia with consolidation"], a:1, r:"**The disease resembles tuberculosis** {HL}. (Sec. XXX)"},
      {q:"Healing histoplasmosis gives which characteristic appearance?", lvl:1, opts:["Soap bubble lesions in perivascular spaces", "Tree-bark appearance", "A ragged irregular cavity with a poorly formed wall", "Concentric lamellated bodies within the macrophages"], a:1, r:"Healing gives fibrosis with concentric calcification, the tree-bark appearance {HL}. (Sec. XXX)"},
      {q:"The Histoplasma yeast is described as:", lvl:1, opts:["5 to 15 micrometres with broad-based budding", "20 to 60 micrometres and nonbudding", "Encapsulated with a thick gelatinous coat", "3 to 5 micrometres, thin-walled and pear-shaped"], a:3, r:"The organism is a 3 to 5 micrometre, thin-walled, pear-shaped yeast. (Sec. XXX)"},
      {q:"Blastomyces dermatitidis shows which type of budding?", lvl:1, opts:["Narrow-based with a thin connecting neck", "Multiple simultaneous buds forming a rosette", "Broad-based", "No budding at all, since it forms spherules"], a:2, r:"There is **characteristic broad-based budding**. (Sec. XXX)"},
      {q:"The Blastomyces cell wall is described as:", lvl:1, opts:["Thin walled with a pear-shaped outline", "Surrounded by a gelatinous polysaccharide capsule", "Thick and double-contoured", "Nonseptate and ribbon-like in appearance"], a:2, r:"The **cell wall is thick and double-contoured** {HL}. (Sec. XXX)"},
      {q:"Lung lesions in blastomycosis are:", lvl:1, opts:["Necrotizing granulomas that coalesce and calcify", "Necrotizing pneumonia with hemorrhagic target lesions", "Cavities containing a brownish fungus ball", "Suppurative granulomas"], a:3, r:"Blastomycosis lung lesions are suppurative granulomas. (Sec. XXX)"},
      {q:"Coccidioides arthroconidia resist killing by:", lvl:2, opts:["Blocking phagosome and lysosome fusion", "Inhibiting opsonization by complement components", "Producing melanin that scavenges oxygen radicals", "Varying their surface antigens to evade antibody"], a:0, r:"Arthroconidia resist intracellular killing by blocking phagosome and lysosome fusion. (Sec. XXX)"},
      {q:"What proportion of Coccidioides infections develop pulmonary lesions?", lvl:1, opts:["About 80%, as erythema migrans occurs in Lyme disease", "About 10%", "About 95%, matching the cutaneous share of anthrax", "About 50%, matching chancroid patients with buboes"], a:1, r:"About 10% develop pulmonary lesions and less than 1% develop disseminated disease. (Sec. XXX)"},
      {q:"Coccidioides dissemination commonly involves the:", lvl:1, opts:["Skin and meninges", "Liver, spleen, bone marrow and the adrenal glands", "Heart valves together with the cerebral hemispheres", "Kidneys, fallopian tubes and the epididymis"], a:0, r:"**Dissemination commonly involves skin and meninges.** (Sec. XXX)"},
      {q:"Coccidioides spherules measure:", lvl:1, opts:["20 to 60 micrometres", "3 to 5 micrometres, like the Histoplasma yeast", "5 to 15 micrometres, like the Blastomyces yeast", "1 to 1.5 centimetres, like the Ghon focus"], a:0, r:"There are thick-walled, nonbudding spherules of 20 to 60 micrometres {HL}. (Sec. XXX)"},
      {q:"Rupture of a Coccidioides spherule produces which reaction?", lvl:2, opts:["Granulomatous with epithelioid histiocytes", "Caseating with multinucleate giant cells", "Minimal, because the endospores are inert", "Pyogenic"], a:3, r:"Rupture releases the endospores, giving a pyogenic reaction. (Sec. XXX)"},
      {q:"Which organisms are obligate intracellular?", lvl:2, opts:["Mycobacterium tuberculosis, MAC and Listeria", "Chlamydia, Rickettsia and Mycobacterium leprae", "Yersinia pestis, Histoplasma and Cryptococcus", "Candida albicans, Aspergillus and Mucormycotina"], a:1, r:"Obligate intracellular organisms are Chlamydia species, Rickettsia species and Mycobacterium leprae. (Sec. XXXI)"},
      {q:"Which of these is a facultative intracellular organism?", lvl:2, opts:["Yersinia pestis", "Chlamydia trachomatis, an obligate intracellular organism", "Rickettsia species, which cannot be grown on agar", "Mycobacterium leprae, which cannot be cultured in vitro"], a:0, r:"Facultative intracellular organisms include Yersinia pestis, M. tuberculosis, MAC, Listeria, Histoplasma and Cryptococcus. (Sec. XXXI)"}
    ]},
    {key:"cases", label:"Clinical Application", items:[
      {q:"A child has diffuse erythema with fragile bullae that peel off. Biopsy shows cleavage at the stratum granulosum. The diagnosis is:", lvl:3, opts:["Toxic epidermal necrolysis, or Lyell disease", "Staphylococcal scalded skin syndrome", "Streptococcal erysipelas of the face and trunk", "Bullous pemphigoid with subepidermal blisters"], a:1, r:"Desquamation and epidermal cleavage at the stratum granulosum defines **staphylococcal scalded skin syndrome**, as against the epidermal-dermal junction in Lyell disease. (Sec. III)"},
      {q:"A man has a swollen red face with a sharply demarcated serpiginous border. The organism is:", lvl:3, opts:["Streptococcus pyogenes", "Staphylococcus aureus arising from a hair follicle", "Bacillus anthracis acquired from infected animal hides", "Pseudomonas aeruginosa complicating a burn wound"], a:0, r:"Erysipelas is caused by Streptococcus pyogenes and gives a **sharp, well demarcated, serpiginous border** with a possible **butterfly distribution**. (Sec. V)"},
      {q:"A hospitalised patient with a urinary catheter grows gram positive cocci in pairs and chains that are not streptococci. The organism is:", lvl:3, opts:["Streptococcus agalactiae from the genital tract", "Enterococcus", "Staphylococcus saprophyticus from the perineum", "Listeria monocytogenes from contaminated dairy"], a:1, r:"Enterococci grow in pairs and chains and are the most common cause of nosocomial urinary tract infection. (Sec. VI)"},
      {q:"An unvaccinated child has a dirty gray adherent membrane in the throat and later develops heart failure. The mechanism of the cardiac injury is:", lvl:3, opts:["Bacteraemia seeding the endocardial valve surface", "Toxin reaching the heart while bacteria stay local", "Immune complex deposition in the myocardium", "Direct invasion of myocytes by the organism"], a:1, r:"Bacteria remain localized, but systemic toxin causes myocardial necrosis and polyneuritis. (Sec. VII)"},
      {q:"A pregnant woman eats soft cheese and develops amnionitis. The organism spreads cell to cell using:", lvl:3, opts:["Listeriolysin O, which only breaks the phagolysosome", "ActA driven actin polymerization", "Pertussis toxin, which inactivates host G proteins", "Coronin recruitment to the phagosomal membrane"], a:1, r:"ActA drives actin polymerization, giving cell to cell spread, while **listeriolysin O allows escape from the phagolysosome**. (Sec. VIII)"},
      {q:"A tannery worker has a painless itchy papule that becomes a vesicle and then a black eschar with marked edema. The edema is caused by:", lvl:3, opts:["Lethal factor cleaving the signalling kinases", "Edema factor raising cyclic AMP", "Protective antigen binding the host cell receptor", "The antiphagocytic polyglutamyl capsule"], a:1, r:"Edema factor is an adenylate cyclase that increases cyclic AMP, which produces the striking edema. (Sec. IX)"},
      {q:"A patient inhales anthrax spores. The spores germinate principally in the:", lvl:3, opts:["Lymph nodes", "Alveolar spaces of the lower lung zones", "Bronchial mucosa of the proximal airways", "Bloodstream after crossing the alveolar wall"], a:0, r:"Spores are inhaled and carried to lymph nodes, where germination and toxin release occur. (Sec. IX)"},
      {q:"A transplant patient has indolent fever, weight loss and cough, with a chest film suggesting tuberculosis. Sputum shows beaded branching filaments that are modified acid fast. The organism is:", lvl:3, opts:["Actinomyces, which is not modified acid fast", "Nocardia", "Mycobacterium tuberculosis, which is fully acid fast", "Aspergillus fumigatus, which forms septate hyphae"], a:1, r:"Nocardia shows slender branching filaments with a beaded appearance and is modified acid fast on Fite Faraco, which distinguishes it from Actinomyces. (Sec. X)"},
      {q:"A college student in a dormitory develops meningococcal sepsis. Investigation shows recurrent neisserial infection. The likely deficiency is:", lvl:3, opts:["C1 esterase inhibitor in the classical pathway", "C5 to C9", "Immunoglobulin A at the mucosal surfaces", "Neutrophil oxidative burst activity"], a:1, r:"C5 to C9 deficiencies give a 1000 to 2000 fold increased risk, since these **form the membrane attack complex**. (Sec. XI)"},
      {q:"A woman with no symptoms is found to have tubal scarring and infertility. The likely untreated infection was:", lvl:3, opts:["Lymphogranuloma venereum with anogenital strictures", "Granuloma inguinale with lymphatic obstruction", "Gonococcal pelvic inflammatory disease", "Primary syphilis with a healed genital chancre"], a:2, r:"**Women are often asymptomatic**, and untreated infection may cause pelvic inflammatory disease leading to infertility or ectopic pregnancy. (Sec. XII)"},
      {q:"An infant has paroxysmal cough ending in a whoop, and the blood count shows 85% lymphocytes. This blood picture is explained by:", lvl:4, opts:["Pertussis toxin preventing lymphocyte exit from blood", "Marrow release of lymphocytes in response to infection", "Neutrophil destruction by the adenylate cyclase toxin", "A reactive lymphocytosis from secondary viral infection"], a:0, r:"Pertussis gives characteristic marked peripheral lymphocytosis up to 90%, and the toxin impairs leukocyte recruitment and activation. (Sec. XIII)"},
      {q:"A patient with cystic fibrosis develops necrotizing pneumonia, and sections show vessel walls replaced by dark masses of bacteria. The organism is:", lvl:3, opts:["Staphylococcus aureus seeded from an infected thrombus", "Mucormycotina invading the pulmonary vasculature", "Pseudomonas aeruginosa", "Klebsiella granulomatis causing granulation tissue"], a:2, r:"Pseudomonas gives **characteristic gram negative bacterial vasculitis**, with masses of Pseudomonas concentrated in the walls of blood vessels. (Sec. XIV)"},
      {q:"A burn patient develops well demarcated necrotic and hemorrhagic oval skin lesions. These are called:", lvl:3, opts:["Erythema migrans with an expanding pale centre", "Condylomata lata in the moist intertriginous areas", "Ecthyma gangrenosum", "Cutaneous anthrax lesions with a central eschar"], a:2, r:"In skin burns the lesion is ecthyma gangrenosum, giving well demarcated necrotic and hemorrhagic oval skin lesions. (Sec. XIV)"},
      {q:"A traveller develops fever and a dramatically enlarged, soft, plum-coloured inguinal lymph node after a flea bite. The diagnosis is:", lvl:3, opts:["Chancroid with tender suppurative inguinal buboes", "Lymphogranuloma venereum with stellate abscesses", "Tuberculous lymphadenitis presenting as scrofula", "Bubonic plague"], a:3, r:"In bubonic plague draining lymph nodes enlarge dramatically into buboes that become **soft, pulpy and plum colored**. (Sec. XV)"},
      {q:"A man has a painful genital ulcer with ragged borders and a shaggy yellow-gray base, appearing five days after exposure. The organism is:", lvl:3, opts:["Treponema pallidum, which gives a painless chancre", "Klebsiella granulomatis, which gives a painless mass", "Chlamydia trachomatis of serotypes L1 through L3", "Haemophilus ducreyi"], a:3, r:"**Chancroid** appears 4 to 7 days after infection as an **irregular, painful ulcer** with a **shaggy yellow-gray exudate**. (Sec. XVI)"},
      {q:"A biopsy of a chronic genital ulcer is reported as possible squamous cell carcinoma, but Giemsa shows encapsulated coccobacilli in macrophages. The correct diagnosis is:", lvl:4, opts:["Well differentiated squamous cell carcinoma", "Chancroid with reactive epithelial changes", "Lymphogranuloma venereum of the genital skin", "Granuloma inguinale"], a:3, r:"Pseudoepitheliomatous hyperplasia is often mistaken for squamous cell carcinoma, and Donovan bodies on Giemsa are the diagnostic hallmark. (Sec. XVI)"},
      {q:"A patient with advanced HIV develops tuberculosis, and the granulomas are non caseating. The explanation is:", lvl:4, opts:["An unusually virulent mycobacterial strain", "A very early stage of granuloma formation", "Concurrent antituberculous drug treatment", "Impaired cell mediated immunity"], a:3, r:"Caseating or non caseating depends on the immune status: **immunocompetent gives caseating, immunocompromised gives non caseating**. (Sec. XIX)"},
      {q:"A lung shows a small subpleural pale focus with enlarged caseous hilar nodes. This combination is called the:", lvl:3, opts:["Ghon complex", "Ghon focus, which is the parenchymal lesion alone", "Miliary pattern with 2 mm millet seed lesions", "Apical secondary lesion with surrounding fibrosis"], a:0, r:"The Ghon complex is the parenchymal Ghon focus plus the involved regional lymph nodes. (Sec. XIX)"},
      {q:"A patient treated for tuberculosis years ago now has apical cavities. This represents:", lvl:3, opts:["Primary tuberculosis in an unsensitized person", "Miliary disease from hematogenous dissemination", "Secondary tuberculosis in a sensitized host", "Progressive primary disease resembling pneumonia"], a:2, r:"Secondary tuberculosis arises in a previously sensitized host, classically at the apex, where **cavitation occurs readily if untreated**. (Sec. XVIII)"},
      {q:"A child develops back pain and vertebral collapse after tuberculous infection. This is called:", lvl:3, opts:["Scrofula of the cervical lymph node chain", "Miliary tuberculosis involving the bone marrow", "Pott disease", "A Ghon complex involving the vertebral column"], a:2, r:"Vertebral tuberculosis is Pott disease {MK}. (Sec. XVIII)"},
      {q:"A patient has symmetric skin thickening, nodules and loss of the eyebrows, with abundant bacilli in macrophages. The form of leprosy is:", lvl:3, opts:["Tuberculoid, which is paucibacillary and asymmetric", "Lepromatous", "Borderline, with features intermediate between poles", "Indeterminate, with no definite immune polarisation"], a:1, r:"Lepromatous leprosy gives symmetric skin thickening and nodules with abundant organisms, so multibacillary, progressing to **leonine facies**. (Sec. XX)"},
      {q:"Leprosy lesions concentrate in the nose, ears, hands and feet because the organism:", lvl:4, opts:["Is carried there by specific dermal macrophages", "Enters the skin directly at these exposed sites", "Is destroyed at lower temperatures elsewhere", "Grows best at 32 to 34 degrees Celsius"], a:3, r:"It replicates preferentially in cool tissues of skin and extremities, with optimal growth at 32 to 34 degrees Celsius {HL}. (Sec. XX)"},
      {q:"A man has a single firm painless genital ulcer that heals without treatment. Six weeks later he has a rash on his palms and soles. The stage now is:", lvl:3, opts:["Primary syphilis, since the chancre has only just healed", "Tertiary syphilis with gummas of skin and mucosa", "Latent syphilis, which has no clinical manifestations", "Secondary syphilis"], a:3, r:"Secondary syphilis occurs 2 to 10 weeks after the chancre, with skin lesions often involving palms and soles. (Sec. XXI)"},
      {q:"An elderly man has aortic regurgitation and a dilated aortic root. Serology confirms past syphilis. The lesion is:", lvl:3, opts:["Rheumatic valvular disease following pharyngitis", "Infective endocarditis of the viridans streptococci", "Syphilitic aortitis", "A gumma occupying the aortic valve leaflets"], a:2, r:"Cardiovascular syphilis is syphilitic aortitis, with dilatation of the aortic root and arch leading to **aortic valve insufficiency and aneurysms**. (Sec. XXI)"},
      {q:"A patient's RPR is positive. The correct next step is:", lvl:3, opts:["Confirm with a treponemal test", "Begin treatment without any further testing at all", "Repeat the same nontreponemal test in four weeks", "Send a nucleic acid amplification test on a swab"], a:0, r:"Nontreponemal tests are **nonspecific**, so a positive nontreponemal test must be confirmed with a treponemal test. (Sec. XXI)"},
      {q:"A patient has an expanding red rash with a pale centre after a hike, but serology is negative. The best explanation is:", lvl:4, opts:["The rash is not caused by an infectious organism", "Antibody has not yet risen this early in infection", "The serologic test used was the wrong one entirely", "The organism does not provoke any antibody at all"], a:1, r:"Erythema migrans is early localized disease, and the antibody response rises later, so **diagnosis is mainly by serology** but a very early test can be negative. (Sec. XXII)"},
      {q:"A farmer has a deep puncture wound and develops lockjaw. The mechanism is:", lvl:3, opts:["Blocked acetylcholine release giving flaccid paralysis", "Direct invasion of the motor neurons by bacteria", "Blocked GABA release causing spastic paralysis", "Phospholipase damage to the peripheral nerve sheath"], a:2, r:"Tetanus toxin blocks release of the inhibitory neurotransmitter GABA, giving spastic paralysis. (Sec. XXIII)"},
      {q:"A family develops flaccid paralysis after eating home-preserved food. The toxin acts by:", lvl:3, opts:["Blocking GABA release from inhibitory interneurons", "Cleaving synaptobrevin and blocking vesicle fusion", "Forming pores in the intestinal epithelial membrane", "Raising cyclic AMP within the motor nerve terminal"], a:1, r:"Botulinum toxin binds gangliosides on motor neurons and its A fragment cleaves synaptobrevin, preventing vesicle fusion, giving **flaccid paralysis**. (Sec. XXIII)"},
      {q:"A crush injury becomes swollen with crepitus, and the muscle is soft and blue-black. The lesion is:", lvl:3, opts:["Gas gangrene", "Necrotizing fasciitis caused by Streptococcus pyogenes", "Clostridial cellulitis without muscle involvement", "Ecthyma gangrenosum arising within a burn wound"], a:0, r:"**Gas gangrene** gives marked edema with enzymatic myonecrosis, gas bubbles from bacterial fermentation and soft, blue-black, friable muscle. (Sec. XXIII)"},
      {q:"A patient on broad spectrum antibiotics develops diarrhea with yellow plaques on the colonic mucosa. The organism is:", lvl:3, opts:["Clostridioides difficile", "Clostridium perfringens producing its enterotoxin", "Yersinia enterocolitica causing an ileitis", "Corynebacterium diphtheriae forming a membrane"], a:0, r:"It proliferates with intestinal dysbiosis, most often after antibiotic treatment, and its **toxin causes pseudomembranous colitis**. (Sec. XXIII)"},
      {q:"A man has a small genital papule followed by tender nodes showing stellate abscesses. The organism is:", lvl:3, opts:["Haemophilus ducreyi, which gives a painful ulcer", "Klebsiella granulomatis, which spares the lymph nodes", "Chlamydia trachomatis serotypes L1 to L3", "Treponema pallidum, which gives a painless chancre"], a:2, r:"**Lymphogranuloma venereum** gives a small genital papule then tender regional lymphadenopathy, with granulomatous inflammation and stellate abscesses. (Sec. XXIV)"},
      {q:"A neutropenic patient after chemotherapy develops renal and hepatic abscesses with budding yeasts and pseudohyphae. The organism is:", lvl:3, opts:["Cryptococcus neoformans, which shows yeasts only", "Histoplasma capsulatum within tissue macrophages", "Candida albicans", "Pneumocystis jirovecii with cup-shaped cysts"], a:2, r:"**Invasive candidiasis** follows **blood borne dissemination** with renal and hepatic abscesses, and pseudohyphae are the important diagnostic clue. (Sec. XXVI)"},
      {q:"A patient has recurrent oral and skin candidiasis but never bloodstream infection. The defect lies in:", lvl:4, opts:["Neutrophil number and function", "Complement components C5 to C9", "T cell or Th17 immunity", "Antibody production by B lymphocytes"], a:2, r:"Defective T cell or Th17 immunity gives recurrent mucocutaneous candidiasis, while neutropenia gives invasive disease. (Sec. XXVI)"},
      {q:"A pigeon keeper with AIDS develops headache, and brain sections show clustered organisms with capsules staining red on mucicarmine. The organism is:", lvl:3, opts:["Cryptococcus neoformans", "Candida albicans forming pseudohyphal chains", "Histoplasma capsulatum inside the macrophages", "Coccidioides immitis forming thick walled spherules"], a:0, r:"Cryptococcus is **found in soil especially with pigeon guano**, and its capsule stains intense red with PAS and mucicarmine, giving the **soap-bubble lesion**. (Sec. XXVII)"},
      {q:"A patient with AIDS has bilateral pneumonia, and a routine stain shows a foamy alveolar exudate with no visible organism. The next step is:", lvl:4, opts:["Repeat the routine stain on a deeper tissue level", "Send blood cultures for an ordinary bacterial pathogen", "Request a silver stain", "Treat for bacterial pneumonia without further testing"], a:2, r:"The cysts of Pneumocystis are seen on silver stain rather than the routine stain, and they are cup-shaped or oval with a central dot. (Sec. XXVIII)"},
      {q:"A neutropenic patient develops lung lesions, and sections show septate hyphae branching at acute angles invading vessels. The organism is:", lvl:3, opts:["Aspergillus", "Mucor, which has broad nonseptate hyphae", "Candida, which forms pseudohyphal chains", "Cryptococcus, which shows only yeast forms"], a:0, r:"Aspergillus has septate filaments that are thick and branching at acute angles, about 40 degrees, with **characteristic vascular invasion**. (Sec. XXIX)"},
      {q:"A diabetic in ketoacidosis develops black necrotic nasal tissue, and sections show broad nonseptate hyphae at right angles. The organism is:", lvl:3, opts:["Aspergillus fumigatus with septate acute angled hyphae", "Mucormycotina", "Candida albicans with budding yeasts and pseudohyphae", "Blastomyces dermatitidis with broad based budding"], a:1, r:"Rhinocerebral mucormycosis is classically associated with diabetic ketoacidosis, with broad, nonseptate hyphae and right-angle branching. (Sec. XXIX)"},
      {q:"A patient from a cave-exploring trip has a calcified lung nodule, and macrophages contain small pear-shaped yeasts. The organism is:", lvl:3, opts:["Cryptococcus neoformans with a thick capsule", "Blastomyces dermatitidis with broad based budding", "Histoplasma capsulatum", "Coccidioides immitis forming large spherules"], a:2, r:"Histoplasma is acquired by inhalation from soil with bird or bat droppings, is an intracellular pathogen in phagocytes, and is a 3 to 5 micrometre pear-shaped yeast. (Sec. XXX)"},
      {q:"A lung biopsy shows a round yeast of about 10 micrometres with a thick double-contoured wall and a daughter cell on a wide neck. The organism is:", lvl:3, opts:["Blastomyces dermatitidis", "Cryptococcus neoformans, whose buds are narrow based", "Candida albicans, which forms chains of budding cells", "Histoplasma capsulatum, a much smaller intracellular yeast"], a:0, r:"Blastomyces is a round 5 to 15 micrometre yeast with **broad-based budding** and a thick, double-contoured cell wall. (Sec. XXX)"},
      {q:"A tissue section shows a 40 micrometre thick walled sphere packed with small round bodies, and nearby a ruptured one surrounded by neutrophils. The organism is:", lvl:3, opts:["Blastomyces dermatitidis with broad based budding", "Cryptococcus gattii forming a mass-like lesion", "Histoplasma capsulatum within a necrotizing granuloma", "Coccidioides immitis"], a:3, r:"Coccidioides forms thick-walled, nonbudding spherules of 20 to 60 micrometres containing endospores, whose rupture gives a pyogenic reaction. (Sec. XXX)"},
      {q:"Two organisms both avoid killing by blocking phagosome and lysosome fusion. They are:", lvl:4, opts:["Listeria monocytogenes and Candida albicans", "Cryptococcus neoformans and Yersinia pestis", "Chlamydia trachomatis and Bordetella pertussis", "M. tuberculosis and Coccidioides arthroconidia"], a:3, r:"M. tuberculosis **inhibits phagosome maturation and phagolysosome formation**, and Coccidioides arthroconidia resist intracellular killing by blocking phagosome and lysosome fusion. (Secs. XVII, XXX)"},
      {q:"A patient has a painless, soft genital mass with indurated borders, and the inguinal nodes are normal. The diagnosis is:", lvl:4, opts:["Granuloma inguinale", "Chancroid, which gives tender buboes in half of cases", "Lymphogranuloma venereum with tender node involvement", "Primary syphilis with hematogenous dissemination"], a:0, r:"Granuloma inguinale gives a soft, painless mass or ulcer with raised and indurated borders, and **regional lymph nodes are typically spared**. (Sec. XVI)"}
    ]}
  ],
  match: [
    {key:"m1", label:"Gram positive virulence factors", pairs:[
      ["Binds Fc of immunoglobulin","Protein A"],
      ["Cleaves desmoglein 1","Exfoliative toxins A and B"],
      ["Prevents phagocytosis in Streptococcus pyogenes","M protein"],
      ["Lyses host cells and increases tissue damage","Pneumolysin"],
      ["Blocks host cell protein synthesis","Diphtheria toxin"],
      ["Escape from the phagolysosome","Listeriolysin O"],
      ["Actin polymerization for cell to cell spread","ActA"]
    ]},
    {key:"m2", label:"Anthrax and pertussis toxin components", pairs:[
      ["Adenylate cyclase raising cyclic AMP","Edema factor"],
      ["Protease cleaving MAPKKs","Lethal factor"],
      ["Binds host cells and delivers the A subunits","Protective antigen"],
      ["ADP-ribosylates and inactivates G proteins","Pertussis toxin S1"],
      ["Host cell binding and entry of the A component","Pertussis toxin S2 to S5"],
      ["Converts ATP to supraphysiologic cyclic AMP","Adenylate cyclase toxin"]
    ]},
    {key:"m3", label:"Gram negative organisms and their diseases", pairs:[
      ["Meningitis in crowded barracks and dormitories","Neisseria meningitidis"],
      ["Urethritis in men, often asymptomatic in women","Neisseria gonorrhoeae"],
      ["Whooping cough with marked lymphocytosis","Bordetella pertussis"],
      ["Bacterial vasculitis in burns and cystic fibrosis","Pseudomonas aeruginosa"],
      ["Buboes after flea bites from rodents","Yersinia pestis"],
      ["Painful irregular genital ulcer","Haemophilus ducreyi"],
      ["Donovan bodies in macrophages","Klebsiella granulomatis"]
    ]},
    {key:"m4", label:"Tuberculosis pathogenesis steps", pairs:[
      ["Entry into alveolar macrophages by phagocytosis","Step 1"],
      ["Inhibition of phagolysosome formation via coronin","Step 2"],
      ["Lipoarabinomannan binding TLR2","Step 3"],
      ["Interleukin 12 and interleukin 18 driving Th1 cells","Step 4"],
      ["Interferon gamma activating the macrophage","Step 5"],
      ["Epithelioid histiocytes forming granulomas","Step 6"]
    ]},
    {key:"m5", label:"Named lesions and eponyms", pairs:[
      ["Parenchymal focus plus regional lymph nodes","Ghon complex"],
      ["Vertebral tuberculosis","Pott disease"],
      ["Cervical tuberculous lymphadenitis","Scrofula"],
      ["Staphylococcal scalded skin syndrome","Ritter disease"],
      ["Toxic epidermal necrolysis","Lyell disease"],
      ["Lobulated liver from tertiary syphilitic gummas","Hepar lobatum"],
      ["Septicemic plague","Black Death"]
    ]},
    {key:"m6", label:"Stains and the organisms they show", pairs:[
      ["Tissue Gram stain for Bacillus anthracis","Brown and Brenn"],
      ["Modified acid fast for Nocardia","Fite Faraco"],
      ["Donovan bodies in exudate","Giemsa"],
      ["Silver stain for Klebsiella granulomatis","Warthin-Starry"],
      ["Cryptococcal capsule stained deep red","Mucicarmine"],
      ["Fungal walls blackened for Candida and Pneumocystis","GMS"],
      ["Spirochetes in placental syphilis","Steiner silver stain"]
    ]},
    {key:"m7", label:"Fungal morphology at a glance", pairs:[
      ["Budding yeast with pseudohyphae","Candida species"],
      ["Thick gelatinous polysaccharide capsule","Cryptococcus neoformans"],
      ["Cup-shaped cysts or oval with a central dot","Pneumocystis jirovecii"],
      ["Septate filaments branching at acute angles","Aspergillus species"],
      ["Broad nonseptate hyphae at right angles","Mucormycotina"],
      ["Pear-shaped thin-walled yeasts in macrophages","Histoplasma capsulatum"],
      ["Thick double-contoured wall with broad-based budding","Blastomyces dermatitidis"],
      ["Thick nonbudding spherules containing endospores","Coccidioides immitis"]
    ]},
    {key:"m8", label:"Intracellular organisms", pairs:[
      ["Obligate intracellular, cannot be cultured","Mycobacterium leprae"],
      ["Obligate intracellular with elementary and reticulate bodies","Chlamydia species"],
      ["Obligate intracellular, listed with Chlamydia","Rickettsia species"],
      ["Facultative intracellular acid fast rod","Mycobacterium tuberculosis"],
      ["Facultative intracellular food-borne gram positive rod","Listeria monocytogenes"],
      ["Facultative intracellular cause of plague","Yersinia pestis"],
      ["Facultative intracellular dimorphic fungus","Histoplasma species"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m8.2", value:{title:"M8.2 Summary Tables", tables:[
    {title: "Staphylococcus species", head: ["Species", "What it causes"], rows: [
      ["Staphylococcus aureus", "Skin infections and abscesses, sepsis, pneumonia, osteomyelitis, endocarditis, food poisoning, toxic shock; coagulase positive; 20% are nasal carriers"],
      ["Staphylococcus epidermidis", "Catheter and prosthetic device infections"],
      ["Staphylococcus saprophyticus", "Urinary tract infection in young females"]
    ]},
    {title: "Staphylococcus aureus virulence factors", head: ["Factor", "Action"], rows: [
      ["Adhesins", "Bind fibrinogen, fibronectin and vitronectin"],
      ["Capsule and biofilm", "Prosthetic device adherence; inhibits phagocytosis"],
      ["Protein A", "Binds Fc of immunoglobulin, giving immune evasion"],
      ["Exfoliative toxins A and B", "Cleave desmoglein 1; bullous impetigo and scalded skin syndrome"],
      ["Superantigens", "Food poisoning and toxic shock syndrome"],
      ["mecA gene", "Altered penicillin binding protein; MRSA; 25% to 50% of hospital isolates"]
    ]},
    {title: "Staphylococcal skin and soft tissue lesions", head: ["Lesion", "Features"], rows: [
      ["Furuncle", "Focal abscess in moist hairy areas: face, axillae, groin, legs, submammary folds"],
      ["Carbuncle", "Deeper, multiple draining sinuses, beneath upper back and posterior neck"],
      ["Hidradenitis", "Chronic suppurative infection of apocrine glands"],
      ["Paronychia", "Infection of the nail bed"],
      ["Felon", "Infection of the palmar side of the fingertips"],
      ["Scalded skin syndrome", "Cleavage at the stratum granulosum, against the epidermal dermal junction in Lyell disease"]
    ]},
    {title: "Streptococcal species and virulence", head: ["Organism", "Diseases and factors"], rows: [
      ["Streptococcus pyogenes, group A", "Pharyngitis, scarlet fever, erysipelas, impetigo, rheumatic fever, toxic shock, glomerulonephritis; M protein, C5a peptidase, pyrogenic toxin, necrotizing fasciitis"],
      ["Streptococcus agalactiae, group B", "Chorioamnionitis, neonatal sepsis and meningitis"],
      ["Streptococcus pneumoniae", "Alpha hemolytic; community acquired pneumonia, meningitis, lobar pneumonia; capsule and pneumolysin"],
      ["Viridans streptococci", "Oral microbiota; endocarditis"],
      ["Streptococcus mutans", "Dental caries"],
      ["Enterococcus faecalis and faecium", "Nosocomial urinary tract infection, meningitis, intraabdominal and wound infections"]
    ]},
    {title: "Gram positive rods", head: ["Organism", "Key facts"], rows: [
      ["Corynebacterium diphtheriae", "Clubbed ends; phage encoded A-B toxin blocking protein synthesis; pseudomembrane; myocardial necrosis and polyneuritis"],
      ["Listeria monocytogenes", "Facultative intracellular; dairy; listeriolysin O and ActA; granulomatosis infantiseptica; gram positive bacilli in CSF"],
      ["Bacillus anthracis", "Spore forming; cutaneous 95% with black eschar; inhalation gives hemorrhagic mediastinitis; GI 40% mortality"],
      ["Anthrax toxin", "2 A subunits plus 1 B subunit: edema factor, lethal factor, protective antigen"],
      ["Nocardia species", "Branching beaded filaments; modified acid fast on Fite Faraco; mimics tuberculosis; spreads to central nervous system"]
    ]},
    {title: "Gram negative organisms", head: ["Organism", "Key facts"], rows: [
      ["Neisseria meningitidis", "Capsule; C5 to C9 deficiency raises risk 1000 to 2000 fold; vaccines A, C, W, Y and B"],
      ["Neisseria gonorrhoeae", "OPA proteins; antigenic variation; asymptomatic in women; pelvic inflammatory disease; culture is gold standard"],
      ["Bordetella pertussis", "Pertussis toxin with 5 subunits; ciliary paralysis; lymphocytosis up to 90%; macrolides"],
      ["Pseudomonas aeruginosa", "Cystic fibrosis, burns, neutropenia; bacterial vasculitis; ecthyma gangrenosum; swimmer's ear"],
      ["Yersinia pestis", "Flea bites from rodents; buboes; pneumonic; septicemic is the Black Death with DIC"],
      ["Haemophilus ducreyi", "Chancroid at 4 to 7 days; painful irregular ulcer; school of fish; buboes in 50%"],
      ["Klebsiella granulomatis", "Donovanosis; painless mass; nodes spared; Donovan bodies on Giemsa; genital elephantiasis"]
    ]},
    {title: "Tuberculosis pathogenesis, six steps", head: ["Step", "Event"], rows: [
      ["1", "Entry into alveolar macrophages by phagocytosis"],
      ["2", "Replication after inhibiting phagolysosome formation via coronin and calcineurin"],
      ["3", "Innate immunity: lipoarabinomannan binds TLR2, CpG binds TLR9"],
      ["4", "Th1 response at 3 weeks driven by interleukin 12 and interleukin 18"],
      ["5", "Interferon gamma activates macrophages, raising reactive oxygen species, nitric oxide and autophagy"],
      ["6", "Granulomas with epithelioid histiocytes and giant cells, caseous necrosis, tumour necrosis factor recruiting monocytes"]
    ]},
    {title: "Primary against secondary tuberculosis", head: ["Feature", "Primary", "Secondary"], rows: [
      ["Host", "Previously unexposed and unsensitized", "Previously sensitized"],
      ["Origin", "New infection", "Reactivation of latent infection or exogenous reinfection"],
      ["Site", "Subpleural focus, often lower part of upper lobe", "Apex of the upper lobes"],
      ["Lesion", "Ghon focus 1 to 1.5 cm plus nodes equals Ghon complex", "Sharply circumscribed consolidation with central caseation and peripheral fibrosis"],
      ["Course", "Mostly contained; progressive primary resembles bacterial pneumonia", "Cavitation, hemoptysis, insidious constitutional symptoms"]
    ]},
    {title: "Tuberculoid against lepromatous leprosy", head: ["Feature", "Tuberculoid", "Lepromatous"], rows: [
      ["Severity", "Milder", "Severe"],
      ["Immunity", "Th1 with interleukin 2 and interferon gamma; strong cell mediated immunity", "Weak Th1; weak cell mediated immunity"],
      ["Burden", "Low; paucibacillary", "High; multibacillary with globi in lepra cells"],
      ["Nerves and skin", "Asymmetric large nerve involvement; dry scaly lesions with loss of sensation", "Symmetric skin thickening and nodules; leonine facies"],
      ["Histology", "Tuberculosis-like granulomas", "Lipid laden macrophages containing acid fast bacilli"]
    ]},
    {title: "Stages of syphilis", head: ["Stage", "Timing", "Features"], rows: [
      ["Primary", "2 to 6 weeks", "Single firm nontender raised red chancre, heals with or without therapy"],
      ["Secondary", "2 to 10 weeks after chancre, 75% of untreated", "Silvery-gray lesions of skin and mucosa, palms and soles, condylomata lata"],
      ["Tertiary", "2 to 50 years, one third of untreated", "Syphilitic aortitis, neurosyphilis with CSF pleocytosis and low glucose, gummas"],
      ["Congenital", "Maternal primary or secondary", "25% intrauterine and 25% perinatal death; infantile within 2 years with snuffles; tardive after 2 years"]
    ]},
    {title: "Syphilis serology", head: ["Class", "Tests", "Notes"], rows: [
      ["Nontreponemal", "RPR and VDRL", "Detect antibody to cardiolipin, cholesterol and lecithin; nonspecific; confirm if positive"],
      ["Treponemal", "FTA-ABS and T. pallidum enzyme immunoassay", "Confirmatory; very sensitive in tertiary and latent disease"],
      ["Sensitivity by stage", "Primary 70% to 85%; secondary over 95%", "A negative test early in primary syphilis does not exclude disease"]
    ]},
    {title: "Lyme disease stages", head: ["Stage", "Features"], rows: [
      ["Early localized", "Erythema migrans with pale center, in 80%, resolving in 4 to 12 weeks, with fever and lymphadenopathy"],
      ["Early disseminated", "Hematogenous spread, secondary skin lesions, migratory joint and muscle pain; B. afzelii gives earlobe or nipple swelling"],
      ["Late disseminated", "Chronic arthritis damaging large joints; less often polyneuropathy and encephalitis"]
    ]},
    {title: "Clostridial toxins", head: ["Organism", "Toxin and effect"], rows: [
      ["Clostridium perfringens", "Alpha toxin phospholipase attacks lecithin causing myonecrosis; sphingomyelinase damages nerve sheaths; enterotoxin forms pores and disrupts tight junctions"],
      ["Clostridium botulinum", "Binds gangliosides, A fragment cleaves synaptobrevin, blocks acetylcholine release; flaccid paralysis"],
      ["Clostridium tetani", "Blocks GABA release; spastic paralysis and lockjaw"],
      ["Clostridioides difficile", "Toxin causes pseudomembranous colitis after antibiotic dysbiosis"]
    ]},
    {title: "Chlamydial serotypes", head: ["Serotype", "Disease"], rows: [
      ["A to C", "Trachoma"],
      ["D to K", "Urogenital infection and inclusion conjunctivitis"],
      ["L1 to L3", "Lymphogranuloma venereum with stellate abscesses and anogenital strictures"]
    ]},
    {title: "Fungal morphology summary", head: ["Group", "Organism", "Morphology"], rows: [
      ["Yeast", "Candida species", "Budding yeast and pseudohyphae"],
      ["Yeast", "Cryptococcus neoformans", "Thick gelatinous polysaccharide capsule"],
      ["Yeast", "Pneumocystis jirovecii", "Cup-shaped cysts or oval with central dots"],
      ["Mold", "Aspergillus species", "Fruiting bodies in cavities; thick septate filaments branching at acute angles"],
      ["Mold", "Mucormycotina", "Broad nonseptate hyphae with right-angle branching"],
      ["Dimorphic", "Histoplasma capsulatum", "Necrotizing granuloma; pear-shaped thin-walled yeasts; tree bark healing"],
      ["Dimorphic", "Blastomyces dermatitidis", "Thick double contoured wall with broad-based budding"],
      ["Dimorphic", "Coccidioides immitis or posadasii", "Thick nonbudding spherules containing endospores"]
    ]},
    {title: "Fungal risk factors and settings", head: ["Organism", "Classic setting"], rows: [
      ["Candida albicans", "Neutropenia for invasive disease; defective Th17 for mucocutaneous; diabetes, pregnancy, antibiotics, steroids"],
      ["Cryptococcus neoformans", "AIDS, immunosuppression, high dose corticosteroids; pigeon guano"],
      ["Cryptococcus gattii", "Immunocompetent hosts; mass-like lesions mimicking neoplasms"],
      ["Pneumocystis jirovecii", "Immunocompromised; historically AIDS"],
      ["Aspergillus species", "Neutropenia and corticosteroids; asthma for the allergic form"],
      ["Mucormycotina", "Diabetic ketoacidosis, iron overload, neutropenia, corticosteroids, burns"],
      ["Histoplasma capsulatum", "Bird and bat droppings; impaired cell mediated immunity"],
      ["Coccidioides immitis", "Pregnancy and suppressed T cell immunity"]
    ]},
    {title: "Intracellular organisms", head: ["Obligate", "Facultative"], rows: [
      ["Chlamydia species", "Mycobacterium tuberculosis"],
      ["Rickettsia species", "Mycobacterium avium complex"],
      ["Mycobacterium leprae", "Listeria monocytogenes, Yersinia pestis, Histoplasma species, Cryptococcus neoformans"]
    ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
