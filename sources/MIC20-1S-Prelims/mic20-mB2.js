// MIC20 1st Sem MB2 Staphylococci
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB2", short: "B2 · Staphylococci",
  meta: "Module B2 · Dr. Kimmy R. Valentin · July 17, 2026",
  look: "vivid",
  sections: [
  { id:"mB2-s1", title:"I. The Genus Staphylococcus", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B2 of the trans, based on the discussion of Dr. Valentin (July 17, 2026). Figure No. 8 has four pictures, shown here in the Picture Review. The two printed summary tables were merged into the sections."},
    {t:"prose", text:"**Staphylococcus** comes from the Greek ***staphyle***, bunch of grapes, and ***kokkos***, berry. **Sir Alexander Ogston** first described it in 1880 from the pus of a surgical abscess."},
    {t:"entity", kind:"Agent", name:"Staphylococcus", subtitle:"Gram-positive cocci in clusters", rows:[["Gram stain", "**Gram-positive cocci in grape-like clusters**"], ["Structure", "**Nonmotile, non-spore-forming**"], ["Oxygen", "**Facultative anaerobe**"], ["Key enzyme", "**Catalase positive**"], ["Colonies", "Round, convex, white to **golden-yellow**. Golden suggests ***S. aureus***"], ["Role", "**Normal flora** and **opportunistic** pathogen"]]},
    {t:"prose", text:"They grow well on nutrient agar, blood agar and **mannitol salt agar**."},
    {t:"table", title:"Medically important species", head:["Species", "Point"], rows:[["***S. aureus***", "The **most important** pathogen"], ["***S. epidermidis***", "**Nosocomial** infection, **biofilm**"], ["***S. saprophyticus***", "**Urinary tract infection** in young women"], ["***S. lugdunensis, S. haemolyticus***", "Less common"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"case", label:"Question", prompt:"Gram-positive cocci in clusters bubble in hydrogen peroxide. Which genus?", answer:"Staphylococcus", rationale:"Streptococci are catalase negative."},
    {t:"case", label:"Why?", prompt:"1. Why do staphylococci form clusters? 2. Why can normal flora cause disease?", answer:"1. They divide in several planes, and the daughter cells stay together. 2. A break in the skin or a device takes it to a sterile site."}
  ]},
  { id:"mB2-s2", title:"II. Catalase Test and Culture Media", blocks:[
    {t:"prose", text:"**Catalase** breaks **hydrogen peroxide** into **water and oxygen**. Bubbles mean positive. It protects the bacterium from the killing effect of peroxide."},
    {t:"figrow", figs:[{slot:"mB2-f1", label:"Figure No. 1", caption:"Catalase test, slide method", describes:"Top: bubbles, positive. Bottom: none, negative."}, {slot:"mB2-f2", label:"Figure No. 2", caption:"Catalase test, tube method", describes:"Bubbles in the left tube only."}]},
    {t:"table", title:"General media", head:["Medium", "Content", "Use"], rows:[["**Nutrient agar**", "Peptone, beef extract, agar", "**Non-fastidious** organisms"], ["**Blood agar**", "Tryptic soy or Columbia base with **5% sheep blood**", "**Enriched**. Fastidious organisms. Shows **hemolysis**"]], noFolders:true, widths:[24, 40, 36], pad:"snug"},
    {t:"prose", text:"A **fastidious** organism needs extra nutrients to grow."},
    {t:"figrow", figs:[{slot:"mB2-f3", label:"Figure No. 3", caption:"Nutrient agar", describes:"Cream colonies on a clear medium."}, {slot:"mB2-f4", label:"Figure No. 4", caption:"Blood agar", describes:"Pale colonies on red medium."}]},
    {t:"table", title:"Hemolysis on blood agar", head:["Type", "What happens", "Look"], rows:[["**Beta**", "**Complete, true lysis** of red cells", "**Clear** zone"], ["**Alpha**", "Hemoglobin is **reduced to methemoglobin**", "**Green or brown** zone"], ["**Gamma**", "**No hemolysis**", "No change"]], noFolders:true, widths:[18, 50, 32], pad:"snug"},
    {t:"figure", slot:"mB2-f5", label:"Figure No. 5", caption:"Types of hemolysis", describes:"A is beta, B is alpha, C is gamma."},
    {t:"case", label:"Question", prompt:"A colony has a clear, colorless ring on blood agar. Which hemolysis is this?", answer:"Beta hemolysis", rationale:"The red cells are fully destroyed."},
    {t:"case", label:"Why?", prompt:"1. Why does the catalase test separate staphylococci from streptococci? 2. Why must a wire loop with blood be avoided in the catalase test?", answer:"1. Both are Gram-positive cocci, but only staphylococci make catalase. 2. Red cells have catalase, so a trace of blood gives false bubbles."}
  ]},
  { id:"mB2-s3", title:"III. Mannitol Salt Agar", blocks:[
    {t:"table", title:"Selective vs differential parts of mannitol salt agar", head:["Feature", "Selective", "Differential"], rows:[["Agent (key)", "**7.5% sodium chloride**", "**Mannitol** with **phenol red**"], ["What it does", "Lets only **salt-tolerant** bacteria grow", "Shows who **ferments** mannitol"], ["Result", "Isolates ***Staphylococcus***. Inhibits most others", "Acid makes the medium **yellow** below pH 6.9"]], of:"Test"},
    {t:"table", title:"Reading the plate", head:["Organism", "Mannitol", "Color"], rows:[["***S. aureus***", "Ferments", "**Yellow**"], ["***S. epidermidis***", "Does not ferment", "**Pink**, unchanged"], ["***S. saprophyticus***", "**Variable**, usually ferments", "Yellow or pink"]], noFolders:true, widths:[40, 32, 28], pad:"snug"},
    {t:"figure", slot:"mB2-f6", label:"Figure No. 6", caption:"Mannitol salt agar with three sectors", describes:"Top: uninoculated. Left: S. epidermidis, pink. Right: S. aureus, yellow."},
    {t:"case", label:"Question", prompt:"A nasal swab on mannitol salt agar turns the medium yellow. Can you report S. aureus?", answer:"Not yet", rationale:"S. saprophyticus can also ferment mannitol. Do a coagulase test."},
    {t:"case", label:"Why?", prompt:"1. Why does fermentation change the color? 2. Why does salt stop other bacteria?", answer:"1. Acid is produced, and phenol red turns yellow in acid. 2. High salt pulls water out of them. Staphylococci are adapted to salty skin."}
  ]},
  { id:"mB2-s4", title:"IV. S. aureus: Identity and Transmission", blocks:[
    {t:"entity", kind:"Agent", name:"Staphylococcus aureus", subtitle:"Golden, coagulase-positive", rows:[["Name", "**Aureus means golden**"], ["Coagulase", "**Positive**. This separates it from other staphylococci"], ["Size", "0.5–1.5 µm"], ["Mannitol", "**Ferments**, yellow"], ["Blood agar", "**Beta-hemolytic**, golden-yellow"], ["Carriage", "30–50% are **nasal carriers**"]]},
    {t:"checks", label:"Diagram 1", title:"Transmission", items:[{t:"**Hands and sneezing**"}, {t:"**Fomites**"}, {t:"**Surgical wounds**"}, {t:"Lungs of patients with **cystic fibrosis**"}, {t:"**Food**", sub:"Ham, canned meat, custard pastry, potato salad"}]},
    {t:"checks", label:"Diagram 1", title:"Risk factors", items:[{t:"**Surgery**"}, {t:"**Diabetes**"}, {t:"**Hemodialysis**"}, {t:"**Intravenous drug use**"}, {t:"**ICU admission**"}]},
    {t:"case", label:"Question", prompt:"Three patients of one surgeon get the same S. aureus wound infection. What should be checked?", answer:"The surgeon's nose and hands", rationale:"Healthy staff can be carriers."},
    {t:"case", label:"Why?", prompt:"1. Why is the nose the main reservoir? 2. Why are custard and ham typical foods?", answer:"1. The bacterium sticks to nasal epithelium, and fingers carry it to the skin. 2. They are handled, rich in nutrients and often left warm, so toxin builds up."}
  ]},
  { id:"mB2-s5", title:"V. S. aureus: Surface Structures", blocks:[
    {t:"figure", slot:"mB2-f7", label:"Figure No. 7", caption:"Cell wall of S. aureus", describes:"Capsule, peptidoglycan, teichoic acid, protein A, cytoplasmic membrane and clumping factor."},
    {t:"table", title:"Surface factors", head:["Factor", "Action", "Result"], rows:[["**Capsule**", "Physical barrier", "**Blocks phagocytosis**. Persistent infection"], ["**Protein A** {MK}", "Binds the **Fc portion of IgG**", "**Immune evasion**. Antibody cannot help phagocytes"], ["**Clumping factor**", "Binds **fibrinogen**", "Clumping and adherence"], ["**Adhesins**", "Bind **fibronectin, fibrinogen, collagen**", "Colonize cells, matrix proteins and **implants**"]], noFolders:true, widths:[24, 36, 40], pad:"snug"},
    {t:"case", label:"Question", prompt:"Which factor makes IgG bind the wrong way round?", answer:"Protein A", rationale:"The Fc end is held, so phagocytes cannot use it."},
    {t:"case", label:"Why?", prompt:"1. Why does holding the Fc portion help the bacterium? 2. Why do implants become infected easily?", answer:"1. Phagocytes have Fc receptors. If the Fc end is hidden, opsonization fails. 2. They are soon coated with fibronectin and fibrinogen, which are targets for adhesins."}
  ]},
  { id:"mB2-s6", title:"VI. S. aureus: Enzymes", blocks:[
    {t:"table", title:"Enzymes", head:["Enzyme", "Action", "Linked with"], rows:[["**Coagulase**", "**Fibrinogen to fibrin**. A clot forms around the bacteria", "**Abscess**"], ["**Hyaluronidase**", "Breaks **hyaluronic acid** of connective tissue", "**Spread**, cellulitis"], ["**Staphylokinase**", "**Dissolves fibrin**", "Spread"], ["**Lipase**", "Breaks **skin lipids** and uses them as food", "Colonizes areas rich in sebum. **Furuncles**"], ["**DNase**", "Breaks DNA and **neutrophil extracellular traps**", "Persistent infection"], ["**Penicillinase**, a beta-lactamase", "Breaks penicillin", "**Penicillin resistance**"]], noFolders:true, widths:[25, 43, 32], pad:"snug"},
    {t:"prose", text:"**Neutrophil extracellular traps (NETs)** are webs of DNA that neutrophils release to trap and kill bacteria."},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that DNase disrupts biofilms and makes them more resistant. Breaking the DNA of a biofilm loosens it and helps bacteria spread. The trans table also links lipase with skin discoloration. Its main role is to use skin lipids."},
    {t:"case", label:"Question", prompt:"Coagulase builds a clot and staphylokinase dissolves it. How can both help?", answer:"First hide, then spread", rationale:"The clot blocks phagocytes. Later the bacteria escape."},
    {t:"case", label:"Why?", prompt:"1. Why is pus typical of S. aureus? 2. Why does penicillin alone often fail?", answer:"1. Many neutrophils come and are killed. A fibrin wall keeps the material in place. 2. Most strains make penicillinase, which opens the beta-lactam ring."}
  ]},
  { id:"mB2-s7", title:"VII. S. aureus: Toxins", blocks:[
    {t:"table", title:"Toxins", head:["Toxin", "Action", "Disease"], rows:[["**Alpha-hemolysin**", "Lyses red and white cells", "**Tissue necrosis**"], ["**Beta, gamma, delta toxins**", "Damage membranes", "Cell death"], ["**Panton-Valentine leukocidin (PVL)**", "**Kills leukocytes**", "**Severe skin infection, necrotizing pneumonia**"], ["**Exfoliative toxins A and B**", "Cleave **desmoglein-1**", "**Scalded skin syndrome**"], ["**Enterotoxins** A–E, G–I", "**Heat-stable**, resist gastric enzymes", "**Food poisoning**"], ["**TSST-1**", "**Superantigen**", "**Toxic shock syndrome**"]], noFolders:true, widths:[34, 34, 32], pad:"snug"},
    {t:"flow", label:"Diagram 1", title:"How TSST-1 causes shock", nodes:[{t:"TSST-1 binds MHC class II and the T-cell receptor"}, {t:"Many T cells are activated at once"}, {t:"Cytokine storm"}, {t:"Fever, rash, low blood pressure"}, {t:"Several organs fail"}]},
    {t:"prose", text:"A **cytokine storm** is a massive release of inflammatory cytokines that causes wide tissue damage. **Desmoglein-1** holds the cells of the **epidermis** together."},
    {t:"case", label:"Question", prompt:"Which toxin will still make people sick after the ham is reheated?", answer:"Enterotoxin", rationale:"It is heat-stable."},
    {t:"case", label:"Why?", prompt:"1. Why does a superantigen activate so many T cells? 2. Why does scalded skin syndrome spare the mucosa?", answer:"1. It joins MHC and the receptor from outside the groove, so antigen match is not needed. 2. Mucosa also has desmoglein-3, which keeps the cells together."}
  ]},
  { id:"mB2-s8", title:"VIII. S. aureus: Clinical Disease", blocks:[
    {t:"flow", label:"Diagram 1", title:"Pathogenesis", nodes:[{t:"Colonizes nose, skin, perineum"}, {t:"Enters by skin break, mucosa or device"}, {t:"Adheres and invades"}, {t:"Evades immunity and makes toxin"}, {t:"Pus or toxin-mediated disease"}]},
    {t:"prose", text:"The **main host defense** is the **neutrophil**. People at risk have neutropenia, weak immunity, burns, surgery or **devices**."},
    {t:"table", title:"Groups of disease", head:["Group", "Examples"], rows:[["**Suppurative**, localized", "**Folliculitis, furuncle, carbuncle, impetigo**, wound infection, organ abscess"], ["**Systemic**", "Bacteremia, **endocarditis** (IV drug users), **osteomyelitis** (children), pneumonia, septic arthritis"], ["**Toxin-mediated**", "Food poisoning, scalded skin syndrome, toxic shock syndrome"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"folders", label:"Diagram 1", title:"Toxin-mediated diseases", tabs:[{t:"Food poisoning", rows:[["Onset", "**2–6 hours**"], ["Main sign", "**Vomiting more than diarrhea**"], ["Course", "Self-limited in **24 hours**"], ["Toxin", "Enterotoxin"]]}, {t:"Scalded skin", rows:[["Who", "**Infants and children**"], ["Main sign", "**Generalized desquamation**, peeling"], ["Toxin", "Exfoliative toxin on desmoglein-1"]]}, {t:"Toxic shock", rows:[["Main signs", "**Fever, rash, hypotension, multi-organ failure**"], ["Toxin", "TSST-1, a superantigen"]]}]},
    {t:"case", label:"Question", prompt:"Four guests vomit 3 hours after a party with potato salad. Do they need antibiotics?", answer:"No", rationale:"The toxin was already in the food. The illness ends in about a day."},
    {t:"case", label:"Why?", prompt:"1. Why is the onset so fast? 2. Why does IV drug use lead to right-sided endocarditis?", answer:"1. The toxin is preformed, so no bacterial growth is needed in the gut. 2. Skin bacteria enter a vein and meet the tricuspid valve first."}
  ]},
  { id:"mB2-s9", title:"IX. Picture Review: S. aureus", blocks:[
    {t:"case", label:"Picture Diagnostics", prompt:"Small pustules sit at the base of hairs. What is this lesion?", answer:"Folliculitis", rationale:"It is infection of the hair follicle opening.", fig:"mB2-f8a", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"A deep, tender nodule surrounds one follicle and has a central point. What is it?", answer:"Furuncle", rationale:"A boil is a deeper infection than folliculitis.", fig:"mB2-f8b", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"A large, red, swollen mass is on the limb. What is it?", answer:"Carbuncle", rationale:"It is formed by several joined furuncles.", fig:"mB2-f8c", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"Honey-colored crusts lie around the mouth of a child. What is it?", answer:"Impetigo", rationale:"It is a superficial infection that spreads easily.", fig:"mB2-f8d", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"A newborn has red, peeling skin all over the body. Which toxin is responsible?", answer:"Exfoliative toxin", rationale:"This is staphylococcal scalded skin syndrome.", fig:"mB2-f9", figAt:"q"},
    {t:"table", title:"Skin lesions from shallow to deep", head:["Lesion", "Depth"], rows:[["**Impetigo**", "Surface of the epidermis"], ["**Folliculitis**", "Hair follicle"], ["**Furuncle**", "Deep, one follicle"], ["**Carbuncle**", "Deep, several joined follicles"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"case", label:"Why?", prompt:"1. Why does a carbuncle cause fever more often than folliculitis? 2. Why do furuncles favor the neck, axilla and buttocks?", answer:"1. It is deeper and larger, so more bacteria and cytokines reach the blood. 2. These areas have hair, sweat, sebum and friction."}
  ]},
  { id:"mB2-s10", title:"X. S. aureus: Diagnosis and Treatment", blocks:[
    {t:"prose", text:"**Specimens**: pus, blood, sputum, urine, cerebrospinal fluid (CSF)."},
    {t:"figure", slot:"mB2-f10", label:"Figure No. 10", caption:"Microscopy and culture of S. aureus", describes:"A: Gram-positive cocci in clusters. B: blood agar. C: mannitol salt agar turned yellow."},
    {t:"checks", label:"Diagram 1", title:"Biochemical profile", items:[{t:"**Catalase** positive"}, {t:"**Coagulase** positive, by tube or slide"}, {t:"**DNase** positive"}, {t:"**Antibiotic susceptibility** to find methicillin resistance"}]},
    {t:"prose", text:"The **coagulase test** shows that plasma **clots** when fibrinogen turns into fibrin. It is the test that **identifies *S. aureus***."},
    {t:"figure", slot:"mB2-f11", label:"Figure No. 11", caption:"Coagulase test", describes:"Left: slide test with clumps when positive. Right: tube test with a clot when positive."},
    {t:"table", title:"Treatment by susceptibility", head:["Type", "Drug"], rows:[["**MSSA**, methicillin-susceptible", "**Oxacillin, nafcillin**, or a first-generation cephalosporin such as **cefazolin**"], ["**MRSA**, methicillin-resistant", "**Vancomycin**, drug of choice. Alternatives: linezolid, daptomycin, tigecycline"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"case", label:"Question", prompt:"Blood culture shows MSSA in a patient on vancomycin. What is the best change?", answer:"Oxacillin, nafcillin or cefazolin", rationale:"A beta-lactam kills susceptible strains faster."},
    {t:"case", label:"Why?", prompt:"1. Why is an abscess drained and not only treated with drugs? 2. Why is oxacillin active when penicillin is not?", answer:"1. Drugs reach the center poorly, and the pus slows killing. 2. Its side chain protects the beta-lactam ring from penicillinase."}
  ]},
  { id:"mB2-s11", title:"XI. MRSA", blocks:[
    {t:"flow", label:"Diagram 1", title:"How methicillin resistance works", nodes:[{t:"mecA gene"}, {t:"Penicillin-binding protein 2a is made", sub:"PBP2a"}, {t:"Low affinity for beta-lactams"}, {t:"Cell wall is still built"}, {t:"Resistance to most penicillins and cephalosporins"}]},
    {t:"prose", text:"MRSA resists **methicillin, oxacillin, nafcillin**, most penicillins and most cephalosporins."},
    {t:"table", title:"Hospital-acquired vs community-acquired MRSA", head:["Feature", "Hospital-acquired", "Community-acquired"], rows:[["Who (key)", "ICU, postoperative, dialysis, **long stay, devices**", "**Healthy** people"], ["Disease", "**Bacteremia, pneumonia**, surgical wound, catheter infection, sepsis", "**Skin**: abscess, furuncle, cellulitis"], ["Marker", "Usually **multidrug resistant**", "Usually has **PVL**, which kills leukocytes"]], of:"Condition"},
    {t:"checks", label:"Diagram 1", title:"Tests for MRSA", items:[{t:"**Cefoxitin** disk diffusion"}, {t:"**Oxacillin MIC**", sub:"Minimum inhibitory concentration"}, {t:"**Latex agglutination** for **PBP2a**"}, {t:"**PCR** for ***mecA***"}]},
    {t:"table", title:"Treatment of MRSA", head:["Setting", "Drugs"], rows:[["**Serious infection**", "**Vancomycin** first. Then linezolid, daptomycin, **ceftaroline**, tigecycline"], ["**Simple skin infection** from the community", "**TMP-SMX** (trimethoprim-sulfamethoxazole), **doxycycline, clindamycin**"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Hospital infection control", items:[{t:"**Hand hygiene**, strict"}, {t:"**Contact isolation**"}, {t:"**Screening** of high-risk patients"}, {t:"Environmental **disinfection**"}, {t:"**Decolonization**"}, {t:"**Antimicrobial stewardship**"}]},
    {t:"note", label:"AI explains", text:"Daptomycin should not be used for pneumonia because lung surfactant inactivates it. Ceftaroline is the cephalosporin that can bind PBP2a, which is why the lecture says most and not all cephalosporins."},
    {t:"case", label:"Question", prompt:"A healthy basketball player has recurrent boils. Culture shows MRSA. Which toxin is likely?", answer:"Panton-Valentine leukocidin", rationale:"It is typical of community MRSA."},
    {t:"case", label:"Why?", prompt:"1. Why does a beta-lactamase inhibitor not help against MRSA? 2. Why is cefoxitin used in the disk test?", answer:"1. The problem is the target, PBP2a, not enzyme breakdown of the drug. 2. It is a strong inducer of mecA, so it shows resistance more clearly."}
  ]},
  { id:"mB2-s12", title:"XII. Staphylococcus epidermidis", blocks:[
    {t:"entity", kind:"Agent", name:"Staphylococcus epidermidis", subtitle:"Coagulase-negative, device infection", rows:[["Coagulase", "**Negative**. Catalase positive"], ["Colonies", "Small, **white**, **nonhemolytic**"], ["Mannitol", "**Not fermented**, medium stays pink"], ["Novobiocin", "**Sensitive**"], ["Habitat", "**Skin**, anterior nares, conjunctiva, upper airway"], ["Setting", "**Hospital-acquired**. Immunocompromised, premature newborn, ICU, **devices**"]]},
    {t:"prose", text:"It belongs to the **coagulase-negative staphylococci (CoNS)**. It was once considered harmless and is now a major cause of **nosocomial infection**."},
    {t:"flow", label:"Diagram 1", title:"Biofilm, the most important virulence factor", nodes:[{t:"Skin bacteria reach a device"}, {t:"Polysaccharide intercellular adhesin, PIA", sub:"Cells stick to plastic and to each other"}, {t:"Biofilm forms"}, {t:"Antibiotics, phagocytes and antibody are kept out"}, {t:"Chronic infection"}]},
    {t:"table", title:"Other virulence factors", head:["Factor", "Role"], rows:[["**Adhesins**", "Bind **fibronectin, collagen, fibrinogen** on catheters, valves and joints"], ["**Lipase**", "Survival on skin"], ["**Protease**", "Tissue colonization"], ["**Resistance genes**", "Many strains are **MRSE**, methicillin-resistant ***S. epidermidis***"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Diseases", items:[{t:"**Prosthetic valve endocarditis**"}, {t:"**Catheter-associated bloodstream infection**, intravascular line sepsis"}, {t:"**CSF shunt infection**"}, {t:"**Prosthetic joint infection**"}, {t:"Opportunistic **bacteremia, neonatal sepsis**"}]},
    {t:"figrow", figs:[{slot:"mB2-f12", label:"Figure No. 12", caption:"S. epidermidis on blood agar", describes:"No hemolysis. A clear zone surrounds the novobiocin disk, so it is sensitive."}, {slot:"mB2-f13", label:"Figure No. 13", caption:"S. epidermidis on mannitol salt agar", describes:"Top half pink: S. epidermidis. Bottom half yellow: S. aureus."}]},
    {t:"prose", text:"**Specimens**: blood, catheter tip, pus, CSF, device samples. **PCR** can find ***mecA*** and the biofilm genes ***icaA*** and ***icaD***."},
    {t:"prose", text:"**Treatment**: **vancomycin** is the drug of choice. Alternatives are linezolid, daptomycin and tigecycline. **Remove the infected device** when possible."},
    {t:"case", label:"Question", prompt:"One of two blood culture bottles grows S. epidermidis in a well patient. What is the likely meaning?", answer:"Skin contamination", rationale:"Repeat cultures. The same strain in several bottles is significant."},
    {t:"case", label:"Why?", prompt:"1. Why do antibiotics often fail while the catheter stays? 2. Why does infection of a new valve start with a skin organism?", answer:"1. The biofilm blocks entry, and the bacteria inside grow slowly. 2. The bacteria enter during surgery and stick to the foreign surface."}
  ]},
  { id:"mB2-s13", title:"XIII. Staphylococcus saprophyticus", blocks:[
    {t:"entity", kind:"Agent", name:"Staphylococcus saprophyticus", subtitle:"Coagulase-negative, urinary infection", rows:[["Coagulase", "**Negative**. Catalase positive"], ["Novobiocin", "**Resistant**. No zone of inhibition"], ["Urease", "**Strongly positive**"], ["Colonies", "White or cream, **nonhemolytic**"], ["Habitat", "**Genitourinary tract, gut, perineum**"], ["Setting", "**Community-acquired**"]]},
    {t:"prose", text:"It is the **second most common** cause of community-acquired urinary tract infection in **young sexually active women**, after ***Escherichia coli***. The term **honeymoon cystitis** describes infection triggered by sexual intercourse."},
    {t:"table", title:"Virulence factors", head:["Factor", "Role"], rows:[["**Urease**", "Urea to **ammonia**. Urine pH rises. Ammonia is toxic to the lining. Promotes survival and **stones**"], ["**Adhesins**", "Stick to **uroepithelial cells**"], ["**Hemagglutinins**", "Bind **fibronectin**"], ["**Biofilm**", "Persists on urinary catheters"]], noFolders:true, widths:[26, 74], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Disease", items:[{t:"**Cystitis**, the most common", sub:"Dysuria, frequency, suprapubic pain"}, {t:"**Pyelonephritis**, less common"}, {t:"**Prostatitis**, in men"}, {t:"Rare: bacteremia, endocarditis"}]},
    {t:"prose", text:"**Specimens**: **midstream urine**, blood. The bacteria **ascend** from the perineum."},
    {t:"figrow", figs:[{slot:"mB2-f14", label:"Figure No. 14", caption:"S. saprophyticus and novobiocin", describes:"Growth reaches the disk, so it is resistant."}, {slot:"mB2-f15", label:"Figure No. 15", caption:"Urease test", describes:"Pink is positive. Yellow-orange is negative."}, {slot:"mB2-f16", label:"Figure No. 16", caption:"S. saprophyticus on mannitol salt agar", describes:"This strain ferments mannitol. The result depends on the strain."}]},
    {t:"prose", text:"The **urease test** has urea and phenol red. Ammonia makes the medium alkaline and **pink**."},
    {t:"prose", text:"**Treatment of simple infection**: **TMP-SMX** or **nitrofurantoin**. Alternatives are fluoroquinolones and amoxicillin-clavulanate. Complicated or systemic infection may need broader coverage."},
    {t:"checks", label:"Diagram 1", title:"Prevention", items:[{t:"**Hand hygiene**, the most essential"}, {t:"Contact precautions"}, {t:"**Sterile insertion** of devices"}, {t:"**Early removal** of catheters that are not needed"}, {t:"Wound care"}, {t:"Antibiotic stewardship"}]},
    {t:"case", label:"Question", prompt:"A 22-year-old woman has dysuria. Urine grows Gram-positive cocci that are coagulase negative. Which disk separates the two likely species?", answer:"Novobiocin", rationale:"S. saprophyticus is resistant."},
    {t:"case", label:"Why?", prompt:"1. Why do Gram-positive cocci in urine matter here? 2. Why does urease lead to stones?", answer:"1. E. coli is a Gram-negative rod. Cocci in clusters point to S. saprophyticus in a young woman. 2. Alkaline urine lets struvite crystals form."}
  ]},
  { id:"mB2-s14", title:"XIV. Three Species Side by Side", blocks:[
    {t:"table", title:"Laboratory comparison", head:["Test", "S. aureus", "S. epidermidis", "S. saprophyticus"], rows:[["Catalase", "+", "+", "+"], ["**Coagulase**", "**+**", "–", "–"], ["**Mannitol**", "**+**", "–", "Usually +"], ["**Hemolysis**", "**Beta**", "None", "None"], ["**Novobiocin**", "Sensitive", "**Sensitive**", "**Resistant**"], ["**Urease**", "Variable", "+", "**Strongly +**"], ["**Biofilm**", "Moderate", "**Excellent**", "Moderate"]], noFolders:true, widths:[24, 24, 26, 26], pad:"snug", align:["left", "center", "center", "center"], minW:520, caption:"Coagulase first, then novobiocin."},
    {t:"case", label:"Question", prompt:"Catalase positive, coagulase negative, novobiocin sensitive. Which species?", answer:"S. epidermidis", rationale:"Resistance would point to S. saprophyticus."},
    {t:"case", label:"Why?", prompt:"1. Why is coagulase done before novobiocin? 2. Why is mannitol not enough to name S. aureus?", answer:"1. It separates S. aureus, the most dangerous species, at once. 2. S. saprophyticus often ferments mannitol too."}
  ]},
  { id:"mB2-s15", title:"XV. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**Catalase** separates staphylococci from streptococci. **Coagulase** separates ***S. aureus*** from the rest.", "**Protein A** binds the Fc portion of IgG.", "**Enterotoxin**: 2–6 hours, vomiting. **Exfoliative toxin**: desmoglein-1. **TSST-1**: superantigen. **PVL**: kills leukocytes.", "**mecA** makes **PBP2a**. Treat with **vancomycin**.", "***S. epidermidis***: biofilm, devices, novobiocin **sensitive**.", "***S. saprophyticus***: young women, urease, novobiocin **resistant**."]}
  ]}
  ],
  summary: [
    "## I. The Genus Staphylococcus",
    "Gram-positive cocci in clusters, catalase positive",
    "Nonmotile, no spores, facultative anaerobe",
    "## II. Catalase Test and Culture Media",
    "Bubbles: positive catalase",
    "Beta: clear. Alpha: green. Gamma: none",
    "## III. Mannitol Salt Agar",
    "7.5% salt selects staphylococci",
    "Yellow: mannitol fermented",
    "## IV. S. aureus: Identity and Transmission",
    "Golden, coagulase positive, beta-hemolytic",
    "30–50% are nasal carriers",
    "## V. S. aureus: Surface Structures",
    "Protein A binds the Fc portion of IgG",
    "Capsule blocks phagocytosis",
    "## VI. S. aureus: Enzymes",
    "Coagulase: fibrinogen to fibrin",
    "Hyaluronidase and staphylokinase: spread",
    "## VII. S. aureus: Toxins",
    "PVL kills leukocytes",
    "Exfoliative toxin cleaves desmoglein-1",
    "TSST-1 is a superantigen",
    "## VIII. S. aureus: Clinical Disease",
    "Food poisoning: 2–6 hours, vomiting",
    "Neutrophils are the main defense",
    "## IX. Picture Review: S. aureus",
    "Folliculitis, furuncle, carbuncle: deeper each time",
    "Impetigo: honey-colored crusts",
    "## X. S. aureus: Diagnosis and Treatment",
    "MSSA: oxacillin, nafcillin, cefazolin",
    "MRSA: vancomycin",
    "## XI. MRSA",
    "mecA makes PBP2a with low affinity for beta-lactams",
    "Hospital type: multidrug resistant",
    "Community type: skin, PVL",
    "## XII. Staphylococcus epidermidis",
    "Biofilm on devices, PIA",
    "Novobiocin sensitive",
    "Vancomycin, remove the device",
    "## XIII. Staphylococcus saprophyticus",
    "Second cause of urinary infection in young women",
    "Urease strongly positive, novobiocin resistant",
    "## XIV. Three Species Side by Side",
    "Coagulase first, then novobiocin"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What does staphyle mean?", lvl:1, opts:["Golden color", "Berry", "String of beads", "Bunch of grapes"], a:3, r:"It describes the clusters. (Sec. I)", w:["This is aureus", "This is kokkos", "This suggests chains", ""]},
    {q:"Which trait is shared by all staphylococci?", lvl:1, opts:["Coagulase positive", "Urease strongly positive", "Catalase positive", "Beta-hemolytic on blood"], a:2, r:"Streptococci lack this enzyme. (Sec. I)", w:["Only S. aureus here", "This is S. saprophyticus", "", "This is S. aureus"]},
    {q:"What do bubbles in hydrogen peroxide show?", lvl:1, opts:["Catalase", "Coagulase", "Urease", "DNase"], a:0, r:"Oxygen gas is released. (Sec. II)", w:["", "This gives a clot", "This gives a pink color", "This clears DNA agar"]},
    {q:"What change causes alpha hemolysis?", lvl:2, opts:["Complete lysis of the red blood cells", "Hemoglobin to methemoglobin", "No reaction in the surrounding medium", "Fermentation of the sugar mannitol"], a:1, r:"It gives a green zone. (Sec. II)", w:["This is beta", "", "This is gamma", "This is another medium"]},
    {q:"What percent of sheep blood is in blood agar?", lvl:1, opts:["5%", "7.5%", "15%", "50%"], a:0, r:"It is an enriched medium. (Sec. II)", w:["", "This is the salt in mannitol salt agar", "This is too much", "This is too much"]},
    {q:"What makes mannitol salt agar selective?", lvl:1, opts:["Phenol red", "Mannitol", "Sheep blood in the base", "7.5% sodium chloride"], a:3, r:"Most other bacteria cannot tolerate the salt. (Sec. III)", w:["This is the indicator", "This is the differential part", "It has none", ""]},
    {q:"What color does S. epidermidis give on mannitol salt agar?", lvl:2, opts:["Yellow", "Pink", "Black", "Green"], a:1, r:"It does not ferment mannitol. (Sec. III)", w:["This is fermentation", "", "This is tellurite", "This is alpha hemolysis"]},
    {q:"What fraction of people carry S. aureus in the nose?", lvl:1, opts:["1–2%", "5–10%", "30–50%", "90–100%"], a:2, r:"Carriers can infect others. (Sec. IV)", w:["This is too low", "This is too low", "", "This is too high"]},
    {q:"What does protein A bind?", lvl:1, opts:["Fab portion of IgM", "Fibrinogen in plasma", "Fc portion of IgG", "Desmoglein-1"], a:2, r:"This blocks opsonization. (Sec. V)", w:["It binds the other end of IgG", "This is clumping factor", "", "This is exfoliative toxin"]},
    {q:"Which factor binds fibrinogen and causes clumping?", lvl:1, opts:["Clumping factor", "Protein A", "Lipase", "Teichoic acid alone"], a:0, r:"It helps adherence. (Sec. V)", w:["", "It binds IgG", "It breaks lipids", "It is a wall component"]},
    {q:"What does coagulase do?", lvl:1, opts:["Dissolves the fibrin clot", "Breaks hyaluronic acid", "Splits hydrogen peroxide", "Turns fibrinogen to fibrin"], a:3, r:"A clot hides the bacteria. (Sec. VI)", w:["This is staphylokinase", "This is hyaluronidase", "This is catalase", ""]},
    {q:"Which enzyme helps escape neutrophil traps?", lvl:2, opts:["Lipase", "DNase", "Coagulase", "Penicillinase"], a:1, r:"The traps are made of DNA. (Sec. VI)", w:["It breaks lipids", "", "It forms a clot", "It breaks penicillin"]},
    {q:"Which enzyme helps spread in connective tissue?", lvl:1, opts:["Catalase", "Coagulase", "Penicillinase", "Hyaluronidase"], a:3, r:"It breaks down hyaluronic acid. (Sec. VI)", w:["It splits peroxide", "It walls off", "It breaks a drug", ""]},
    {q:"What does exfoliative toxin cleave?", lvl:1, opts:["Desmoglein-1", "Hyaluronic acid", "Elongation factor 2", "Fibrinogen"], a:0, r:"The epidermis then separates. (Sec. VII)", w:["", "This is hyaluronidase", "This is diphtheria toxin", "This is coagulase"]},
    {q:"Which toxin is a superantigen?", lvl:1, opts:["Alpha-hemolysin", "Exfoliative toxin A", "TSST-1", "Leukocidin"], a:2, r:"It activates many T cells. (Sec. VII)", w:["It lyses cells", "It cleaves desmoglein", "", "It kills leukocytes"]},
    {q:"Which toxin is linked with necrotizing pneumonia?", lvl:2, opts:["TSST-1", "PVL", "Enterotoxin A", "Exfoliative toxin B"], a:1, r:"It destroys leukocytes. (Sec. VII)", w:["It gives shock", "", "It gives food poisoning", "It gives skin peeling"]},
    {q:"What is the onset of staphylococcal food poisoning?", lvl:1, opts:["2–6 days", "2–6 hours", "1–2 weeks", "24–48 hours"], a:1, r:"The toxin is preformed. (Sec. VIII)", w:["This is diphtheria", "", "This is too long", "This is too long"]},
    {q:"Which cell is the main defense against S. aureus?", lvl:2, opts:["Eosinophil", "Cytotoxic T cell", "Neutrophil", "Mast cell"], a:2, r:"Neutropenia raises the risk. (Sec. VIII)", w:["It fights helminths", "It kills infected cells", "", "It acts in allergy"]},
    {q:"Which test identifies S. aureus?", lvl:1, opts:["Coagulase", "Catalase", "Gram stain", "Novobiocin"], a:0, r:"Plasma clots. (Sec. X)", w:["", "All staphylococci are positive", "All species look the same", "It separates the other two"]},
    {q:"Which drug fits MSSA bacteremia?", lvl:2, opts:["Penicillin G", "Vancomycin for all", "Nitrofurantoin", "Oxacillin"], a:3, r:"Cefazolin is another choice. (Sec. X)", w:["Penicillinase is common", "It is weaker for MSSA", "It works only in urine", ""]},
    {q:"Which gene gives methicillin resistance?", lvl:1, opts:["mecA", "icaA", "tox", "icaD"], a:0, r:"It encodes PBP2a. (Sec. XI)", w:["", "It is a biofilm gene", "It is the diphtheria toxin gene", "It is a biofilm gene"]},
    {q:"Why does MRSA resist most beta-lactams?", lvl:2, opts:["The cell has no wall", "The drug is pumped out", "The drug is changed by urease", "PBP2a has low affinity"], a:3, r:"The wall is still built. (Sec. XI)", w:["It has a wall", "This is not the lecture mechanism", "Urease splits urea", ""]},
    {q:"Which drug suits a simple community MRSA skin infection?", lvl:2, opts:["Oxacillin", "Cefazolin", "TMP-SMX", "Amoxicillin"], a:2, r:"Doxycycline and clindamycin are others. (Sec. XI)", w:["MRSA resists it", "MRSA resists it", "", "MRSA resists it"]},
    {q:"What is the most important virulence factor of S. epidermidis?", lvl:1, opts:["Protein A", "Biofilm", "Enterotoxin", "Urease alone"], a:1, r:"PIA holds the cells together. (Sec. XII)", w:["This is S. aureus", "", "This is S. aureus", "This is typical of S. saprophyticus"]},
    {q:"Which gene pair is linked to biofilm?", lvl:2, opts:["mecA and PBP2a", "icaA and icaD", "ETA and ETB", "TSST-1 and PVL"], a:1, r:"PCR can detect them. (Sec. XII)", w:["This is resistance", "", "These are exfoliative toxins", "These are toxins"]},
    {q:"What is the novobiocin result of S. saprophyticus?", lvl:1, opts:["Resistant", "Sensitive", "Variable by strain", "Not testable"], a:0, r:"There is no zone of inhibition. (Sec. XIII)", w:["", "This is S. epidermidis", "This is mannitol", "It is the key test"]},
    {q:"What color is a positive urease test?", lvl:1, opts:["Yellow", "Black", "Clear", "Pink"], a:3, r:"Ammonia makes the medium alkaline. (Sec. XIII)", w:["This is negative", "This is not a urease result", "This is not a urease result", ""]},
    {q:"Which species is typically beta-hemolytic?", lvl:2, opts:["S. epidermidis", "S. saprophyticus", "S. aureus", "All three species"], a:2, r:"Its hemolysins lyse red cells. (Sec. XIV)", w:["It is nonhemolytic", "It is nonhemolytic", "", "Only one is"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"Six people vomit 4 hours after eating reheated ham. All are well by the next day. Why did reheating not help?", lvl:3, opts:["Spores survived", "The ham was not salted", "The toxin is heat-stable", "A virus was present"], a:2, r:"The toxin was already formed. (Sec. VIII)", w:["Staphylococcus has none", "Salt does not destroy toxin", "", "The onset is too short"]},
    {q:"A 3-week-old has fever and skin that peels in sheets. The mucosa is normal. What is the target of the toxin?", lvl:3, opts:["T-cell receptor", "Desmoglein-1", "Leukocyte membrane", "Elongation factor 2"], a:1, r:"This is scalded skin syndrome. (Sec. VII)", w:["This is TSST-1", "", "This is PVL", "This is diphtheria toxin"]},
    {q:"A woman has high fever, a sunburn-like rash, and blood pressure of 70/40 mmHg. Blood culture is negative. What explains the shock?", lvl:4, opts:["Massive bacteremia", "Endotoxin from the wall", "Loss of adrenal hormone", "T-cell superantigen"], a:3, r:"A local source makes TSST-1. (Sec. VII)", w:["Cultures are negative", "It is a Gram-positive organism", "This is not described", ""]},
    {q:"An ICU patient with a central line has fever. Cocci in clusters are coagulase positive and resistant to cefoxitin. What is the first-line drug?", lvl:4, opts:["Vancomycin", "Nafcillin", "Cefazolin", "TMP-SMX by mouth"], a:0, r:"Cefoxitin resistance means MRSA. (Sec. XI)", w:["", "PBP2a does not bind it well", "PBP2a does not bind it well", "It is for simple skin infection"]},
    {q:"A man with a new heart valve has fever for 3 weeks. Three blood cultures grow white, coagulase-negative cocci sensitive to novobiocin. Which organism?", lvl:3, opts:["S. saprophyticus", "S. aureus", "S. epidermidis", "Streptococcus viridans"], a:2, r:"The device carries a biofilm. (Sec. XII)", w:["It is novobiocin resistant", "It is coagulase positive", "", "It is catalase negative"]},
    {q:"His infection returns each time antibiotics stop. What must be done?", lvl:4, opts:["Remove the infected device", "Give a higher oral dose", "Change to penicillin G", "Wait for immunity to clear it"], a:0, r:"Antibiotics alone rarely clear a biofilm. (Sec. XII)", w:["", "The biofilm stays", "Resistance is common", "Biofilm evades immunity"]},
    {q:"A 21-year-old has dysuria after her honeymoon. Urine grows urease-positive cocci. Which organism?", lvl:3, opts:["Escherichia coli", "Proteus mirabilis", "S. aureus", "S. saprophyticus"], a:3, r:"It is second to Escherichia coli. (Sec. XIII)", w:["It is a Gram-negative rod", "It is a Gram-negative rod", "It is not a usual cause here", ""]},
    {q:"A cook with a boil on the finger makes custard. The custard stays at room temperature. What will cause illness?", lvl:3, opts:["Bacteria that invade the gut wall", "Preformed enterotoxin", "Spores in the custard", "A capsule in the food"], a:1, r:"Growth in the food makes toxin. (Sec. IV)", w:["This is not the mechanism", "", "There are none", "It is not a toxin"]},
    {q:"A swab from a wound turns mannitol salt agar yellow, but the coagulase test is negative. Which species fits?", lvl:3, opts:["S. aureus", "S. saprophyticus", "S. epidermidis", "Streptococcus pyogenes"], a:1, r:"Mannitol result is variable in this species. (Sec. III)", w:["It is coagulase positive", "", "It stays pink", "It does not grow in high salt"]},
    {q:"A healthy wrestler has a large abscess with MRSA. What is the most useful first step?", lvl:4, opts:["Drain the abscess", "Give oxacillin", "Give three intravenous drugs", "Isolate him in the ICU"], a:0, r:"Then add an oral drug if needed. (Sec. XI)", w:["", "MRSA resists it", "This is not needed", "This is not needed"]},
    {q:"A nurse draws one blood culture. It grows S. epidermidis. The patient has no device or fever. What is most likely?", lvl:3, opts:["Endocarditis", "Toxic shock", "Line sepsis", "Skin contaminant"], a:3, r:"Repeat the culture. (Sec. XII)", w:["There is no fever or device", "He is well", "He has no line", ""]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why does protein A weaken antibody?", lvl:2, opts:["It cuts IgG in half", "It blocks antibody production", "It hides the Fc end", "It dissolves complement"], a:2, r:"Pattern: why item. Phagocytes need the Fc end. (Sec. V)", w:["This is a protease", "B cells still work", "", "This is not its action"]},
    {q:"Why does food poisoning end within a day?", lvl:2, opts:["No infection takes place", "The bacteria are killed by bile", "Antibody forms in hours", "The gut wall is destroyed"], a:0, r:"Pattern: why item. Only toxin was swallowed. (Sec. VIII)", w:["", "They need not be alive", "It takes days", "It is not"]},
    {q:"Why does clavulanate not restore penicillin against MRSA?", lvl:2, opts:["Clavulanate is unstable in blood", "MRSA has no wall", "Clavulanate feeds the bacteria", "The target is changed"], a:3, r:"Pattern: why item. The problem is PBP2a. (Sec. XI)", w:["This is not the reason", "It has one", "It does not", ""]},
    {q:"All are true of S. epidermidis except", lvl:3, opts:["Catalase positive", "Coagulase positive", "Novobiocin sensitive", "Pink on mannitol salt agar"], a:1, r:"Pattern: negative stem. It is coagulase negative. (Sec. XIV)", w:["True", "", "True", "True"]},
    {q:"Which pair is mismatched?", lvl:3, opts:["PVL, leukocytes", "Enterotoxin, vomiting", "TSST-1, scalded skin", "Exfoliative toxin, desmoglein"], a:2, r:"Pattern: negative stem. TSST-1 gives toxic shock. (Sec. VII)", w:["Correct pair", "Correct pair", "", "Correct pair"]},
    {q:"Which finding points to hospital-acquired MRSA?", lvl:3, opts:["Healthy young athlete", "PVL in a skin abscess", "Boil in a schoolchild", "Long-term dialysis"], a:3, r:"Pattern: setting. Devices and long stay are the clues. (Sec. XI)", w:["This is community type", "This is community type", "This is community type", ""]},
    {q:"Which hemolysis is correctly described?", lvl:3, opts:["Alpha, clear zone", "Gamma, no change", "Beta, green zone", "Gamma, green zone"], a:1, r:"Pattern: series. Learn all three as one row. (Sec. II)", w:["Alpha is green", "", "Beta is clear", "Gamma has no change"]},
    {q:"Why is S. epidermidis hard to kill on a catheter?", lvl:2, opts:["Biofilm keeps drugs out", "It forms spores", "It hides inside red cells", "It has no cell wall"], a:0, r:"Pattern: why item. Cells inside also grow slowly. (Sec. XII)", w:["", "It has none", "It does not", "It has one"]},
    {q:"Why does urease help S. saprophyticus?", lvl:2, opts:["It makes the urine acidic", "It clots plasma in urine", "It raises urine pH", "It dissolves kidney stones"], a:2, r:"Pattern: why item. Ammonia also harms the lining. (Sec. XIII)", w:["Ammonia is alkaline", "This is coagulase", "", "It promotes them"]},
    {q:"Which test does NOT detect methicillin resistance?", lvl:3, opts:["PCR for mecA", "Cefoxitin disk", "Coagulase test", "Latex test for PBP2a"], a:2, r:"Pattern: negative stem. Coagulase names the species. (Sec. X)", w:["It detects resistance", "It detects resistance", "", "It detects resistance"]},
    {q:"Which single test separates S. epidermidis from S. saprophyticus?", lvl:3, opts:["Catalase", "Coagulase", "Gram stain", "Novobiocin disk"], a:3, r:"Pattern: one discriminator. Growth up to the disk means resistant. (Sec. XIV)", w:["Both are positive", "Both are negative", "Both look the same", ""]}
  ]}
  ],
  match: [
    {id:"mB2-mt1", title:"Virulence factor to action", left:"Factor", right:"Action", pairs:[["Protein A", "Binds Fc of IgG", "Immune evasion"], ["Coagulase", "Fibrinogen to fibrin", "Abscess"], ["Staphylokinase", "Dissolves fibrin", "Spread"], ["PVL", "Kills leukocytes", "Pneumonia, skin"], ["TSST-1", "Activates many T cells", "Shock"], ["Exfoliative toxin", "Cleaves desmoglein-1", "Peeling skin"]]},
    {id:"mB2-mt2", title:"Species to clue", left:"Species", right:"Clue", pairs:[["S. aureus", "Coagulase positive", "Golden colonies"], ["S. epidermidis", "Biofilm on devices", "Novobiocin sensitive"], ["S. saprophyticus", "Urinary infection in young women", "Novobiocin resistant"]], extra:["Black colonies on tellurite"]},
    {id:"mB2-mt3", title:"Infection to drug", left:"Infection", right:"Drug", pairs:[["MSSA", "Oxacillin or cefazolin", "Beta-lactam"], ["Serious MRSA", "Vancomycin", "First-line"], ["Simple S. saprophyticus cystitis", "TMP-SMX or nitrofurantoin", "Oral"]], extra:["Metronidazole"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB2", value:{title:"B2 · Staphylococci", tables:[
  {title:"Species at a glance", head:["Test", "S. aureus", "S. epidermidis", "S. saprophyticus"], rows:[["**Coagulase**", "+", "–", "–"], ["**Mannitol**", "+", "–", "Usually +"], ["**Novobiocin**", "Sensitive", "Sensitive", "Resistant"], ["**Hemolysis**", "Beta", "None", "None"]]},
  {title:"Toxin to disease", head:["Toxin", "Disease"], rows:[["**Enterotoxin**", "Food poisoning"], ["**Exfoliative**", "Scalded skin syndrome"], ["**TSST-1**", "Toxic shock syndrome"], ["**PVL**", "Necrotizing pneumonia, skin infection"]]},
  {title:"MRSA types", head:["Feature", "Hospital", "Community"], rows:[["**Host**", "Device, long stay", "Healthy"], ["**Disease**", "Blood, lung", "Skin"], ["**Marker**", "Multidrug resistant", "PVL"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
