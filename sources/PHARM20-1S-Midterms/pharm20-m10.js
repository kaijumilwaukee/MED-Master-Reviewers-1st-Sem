// PHARM20 Midterms M10 Clinical Use of Antimicrobials
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m10", short: "M10 · Clinical Use of Antimicrobials",
  meta: "Module 10 · Dr. Aileen Talavera-Icban · August 11, 2026",
  look: "vivid",
  sections: [
  { id:"m10-s1", n:"I", title:"Is Antimicrobial Therapy Warranted?", blocks:[
    {t:"note", label:"Source note", text:"This module is built from the notes of the discussion by Dr. Aileen Icban. The trans uses four legend icons, carried here as pills: brain for Must Know, notepad for Old Transes, book for Book, and a star for Highlighted. Two slips in the source are kept as written and flagged where they appear: every page footer reads Module 1 although the title page and the outline say Module 10, and the number Table No. 1 is used twice, once for the antibiotic classification table and once for the bactericidal and bacteriostatic list."},
    {t:"prose", text:"Before a single drug is chosen, the first decision is whether an antimicrobial belongs in this patient at all. Dr. Icban frames the whole module around that question, because the commonest prescribing error is giving an antibiotic to someone who does not need one."},
    {t:"key", label:"The questions to ask first {MK}", items:[
      "Is an antimicrobial agent indicated based on the clinical findings? Should treatment be started immediately, or is it appropriate to wait until the clinical findings become more apparent?",
      "**Have appropriate clinical specimens been obtained?** Obtain the specimens when they are needed to establish a **microbiologic diagnosis**, and obtain them before the first dose wherever possible.",
      "**What is the likely etiologic agent?** Determine the organism most likely responsible for this patient's illness. The suspected pathogen decides both whether antimicrobial therapy is appropriate at all and which drug is selected.",
      "What measures should be taken to prevent transmission? Protect the individuals exposed to the index case, prevent secondary cases, and put measures in place to prevent further exposure.",
      "Is there clinical evidence that antimicrobial therapy will benefit the patient?"
    ]},
    {t:"key", label:"Where the evidence comes from", items:[
      "**Clinical trials.**",
      "**Established treatment guidelines.**",
      "**Clinical experience and clinical evidence.**"
    ]},
    {t:"case", label:"Doc's example", prompt:"A 23 year old woman has vesicular rashes that started on the trunk and spread to the extremities, with fever. What should she be given?", findings:[
      ["Rash","Vesicular, trunk first, then the extremities"],
      ["Systemic sign","Fever"]
    ], answer:"Varicella. Give an antiviral, not an antibiotic.", rationale:"Viral infections should not be given antimicrobial intervention. Reaching for an antibacterial here is one of the misuses of antibiotics listed at the end of the module."}
  ]},
  { id:"m10-s2", n:"II", title:"Classification of Antibiotics: the Three Axes", blocks:[
    {t:"prose", text:"Antibiotics are classified along **three separate axes**, and the trans lists them in one table. The same drug therefore carries three different labels at once: one for how wide its coverage is, one for the biochemical process it interferes with, and one for its chemical family."},
    {t:"table", title:"The three classifications {MK}", caption:"Table No. 1 of the trans, which numbers two different tables as Table No. 1.", head:["Axis","What it describes","Examples"], rows:[
      ["**Spectrum**","How wide the antimicrobial coverage is","**Narrow**, **broad**"],
      ["**Biochemical process it interferes with**","The step in the microbe's metabolism that is blocked","Cell wall synthesis, **protein synthesis**, **viral proteases**, viral fusion protein, **folate synthesis**, parasitic detoxification process"],
      ["**Chemical structure**","The chemical family the molecule belongs to","**Beta lactam**, **aminoglycoside**, **tetracycline**, **polypeptide**, **macrolide**, **lincomycin**, and others"]
    ]},
    {t:"key", label:"Worked examples of the second axis", items:[
      "**Cell wall synthesis**: penicillin.",
      "**Protein synthesis**: amikacin.",
      "**Viral proteases** and **viral fusion protein**: the antiviral agents.",
      "**Folate synthesis**: the sulfonamides and trimethoprim.",
      "**Parasitic detoxification process**: the antiparasitic agents."
    ]},
    {t:"case", label:"Question", prompt:"Which has narrow coverage and which has broad coverage, amoxicillin or cefixime?", answer:"Amoxicillin is narrow spectrum.", rationale:"**Penicillin covers Gram-positive organisms**, so the penicillin family sits at the narrow end. Cefixime is a third generation cephalosporin and reaches further across the Gram-negative side."}
  ]},
  { id:"m10-s3", n:"III", title:"Broad Spectrum Agents", blocks:[
    {t:"prose", text:"A **broad spectrum** agent covers both the Gram-positive and the Gram-negative side, and often the atypicals as well. The trans gives the list by chemical family with the named members under each."},
    {t:"table", title:"Broad spectrum agents by family", caption:"Learn the family first, then the members under it.", head:["Family","Members"], rows:[
      ["**Broad-spectrum penicillins**, the aminopenicillins","**Ampicillin**, **amoxicillin**"],
      ["**Antipseudomonal penicillins**","**Piperacillin-tazobactam**, **ticarcillin**"],
      ["**Cephalosporins**, third and fourth generation","**Ceftriaxone**, **cefotaxime**, **ceftazidime**, **cefepime**"],
      ["**Cephalosporins**, fifth generation","**Ceftaroline**"],
      ["**Carbapenems**","**Imipenem**, **meropenem**, **doripenem**, **ertapenem**"],
      ["**Fluoroquinolones**, second, third and fourth generation","**Ciprofloxacin**, **levofloxacin**, **moxifloxacin**"],
      ["**Tetracyclines and glycylcyclines**","**Doxycycline**, **tetracycline**, **tigecycline**"],
      ["**Tetracycline derivative**","**Tigecycline**"],
      ["**Phenicols**","**Chloramphenicol**"],
      ["**Macrolides**, extended","**Azithromycin**, **clarithromycin**"]
    ]}
  ]},
  { id:"m10-s4", n:"IV", title:"Narrow Spectrum Agents: Restricted by Organism Group", blocks:[
    {t:"prose", text:"A **narrow spectrum** agent has **limited antimicrobial coverage**. The trans groups the narrow agents by which organisms they are restricted to, and gives the structural reason for each restriction. Those reasons are the part worth memorizing, because they explain the restriction rather than just stating it."},
    {t:"table", title:"The three restricted groups {MK}", caption:"Group, drugs and the reason for the restriction.", head:["Restricted to","Drugs","Why"], rows:[
      ["**Gram-positive**","**Glycopeptides**, that is vancomycin, and **lipopeptides**, that is daptomycin","Exclusively active against Gram-positive bacteria including **MRSA** and **Enterococcus** species. They **cannot penetrate the lipopolysaccharide outer membrane** of Gram-negative bacteria"],
      ["**Gram-positive**","**Oxazolidinones**, that is linezolid","Targeted against **resistant Gram-positive pathogens**, that is MRSA and **VRE**"],
      ["**Gram-negative**","**Monobactams**, that is aztreonam","Exclusively targets **aerobic Gram-negative bacilli** including P. aeruginosa. It has **no activity** against Gram-positive organisms or obligate anaerobes"],
      ["**Gram-negative**","**Aminoglycosides**, that is gentamicin and amikacin","Active against Gram-negative bacilli. **Inactive against obligate anaerobes**, because cellular uptake requires an **oxygen-dependent transport mechanism**"],
      ["**Anaerobes**","**Nitroimidazoles**, that is metronidazole","Active exclusively against **obligate anaerobes** such as Bacteroides and Clostridium, and certain protozoa, because the drug requires **reductive activation in a low-redox environment**"]
    ]},
    {t:"key", label:"Why the aminoglycoside restriction matters {MK}", items:[
      "Aminoglycoside entry into the bacterium is an **oxygen-dependent transport mechanism**.",
      "An **obligate anaerobe has no oxygen** to drive that transport, so the drug never reaches its ribosomal target.",
      "The restriction is therefore a **transport problem, not a target problem**: the ribosome would bind the drug perfectly well if the drug could get in."
    ]}
  ]},
  { id:"m10-s5", n:"V", title:"Emergence of Resistant Strains and the ESKAPE Pathogens", blocks:[
    {t:"case", label:"Doc's question", prompt:"Recently there are new drugs that were developed. Why?", answer:"Because of the increase in resistant strains.", rationale:"Each new agent is a response to organisms that the existing agents no longer kill."},
    {t:"key", label:"Why resistance rises", items:[
      "**Mutation** in the organism.",
      "**Misuse** of the available agents.",
      "**Antibiotic therapy is not finished** by the patient.",
      "**Irrational antimicrobial use**, which in practice means **self-medication**.",
      "When you prescribe, tell the patient how long, how it is taken and the indication."
    ]},
    {t:"key", label:"The ESKAPE pathogens {MK}", items:[
      "The **ESKAPE** pathogens have been identified as specific **MDR**, that is multi-drug resistant, pathogens by the **US CDC** and the **WHO**.",
      "**E**: **Enterococcus faecium**.",
      "**S**: **Staphylococcus aureus**.",
      "**K**: **Klebsiella pneumoniae**.",
      "**A**: **Acinetobacter baumannii**.",
      "**P**: **Pseudomonas aeruginosa**.",
      "**E**: **Enterobacter** species."
    ]},
    {t:"figure", slot:"m10-t2", caption:"Table No. 2 Novel antibacterials and spectrum of activity, listing the newer agents against Enterobacteriaceae carrying ESBL, KPC, NDM and OXA-48 enzymes, against Pseudomonas aeruginosa and against Acinetobacter baumannii."}
  ]},
  { id:"m10-s6", n:"VI", title:"Selection of Antimicrobials: the Five Categories of Therapy", blocks:[
    {t:"prose", text:"In managing a patient with infection, antimicrobial therapy will vary according to the condition of the patient. The trans arranges the five categories along the natural history of a disease, from before there is any infection to after the disease has resolved. Where the patient sits on that line decides the name of the therapy."},
    {t:"figure", slot:"m10-f1", caption:"Figure No. 1 Selection of Antimicrobials, the timeline of the categories of antimicrobial therapy set against the stages of disease progression."},
    {t:"figure", slot:"m10-f2", caption:"Figure No. 2 Categories of Antimicrobial Therapy, mapping primary prophylaxis, pre-emptive, empiric, definitive and suppressive or secondary prophylaxis onto no infection, infection, symptoms, pathogen isolation and resolution."},
    {t:"table", title:"The five categories at a glance {MK}", caption:"Where the patient is, and what the therapy is called.", head:["Category","State of the patient","Purpose"], rows:[
      ["**Prophylaxis**","**No infection**","**Prevent the occurrence of infection**"],
      ["**Preemptive**","**Infection present, no symptoms**","**Prevent disease progression**"],
      ["**Empiric**","**Infection present and symptomatic**, organism not yet identified","Treat presumptively, because early intervention improves the outcome"],
      ["**Definitive**","Organism **isolated and identified**","Treat the known organism with the narrowest effective agent"],
      ["**Suppressive**","Disease **resolved** but the patient remains at risk","Secondary prophylaxis, stopped if the immune system improves"]
    ]},
    {t:"key", label:"The one-line distinction {MK}", items:[
      "**Prophylaxis prevents the disease.**",
      "**Preemptive prevents disease progression.**"
    ]},
    {t:"note", label:"Source note on the figures", text:"Figures No. 1, No. 2 and No. 4 in the trans are three views of the same categories timeline, captioned Selection of Antimicrobials, Categories of Antimicrobial Therapy and Antimicrobial Therapy and Disease Progression. All three are kept here with the trans's own captions."}
  ]},
  { id:"m10-s7", n:"VII", title:"Surgical Prophylaxis", blocks:[
    {t:"prose", text:"**Prophylaxis** is the condition in which there is no infection but you want to provide protection. Its purpose is to prevent the occurrence of infection, and it divides into **surgical** and **non-surgical** prophylaxis."},
    {t:"figure", slot:"m10-f3", caption:"Figure No. 3 Prophylaxis Categories, branching prophylaxis into surgical and non-surgical, and non-surgical further into post-exposure, pre-exposure and infective endocarditis."},
    {t:"key", label:"The appendicitis series {MK}", items:[
      "**Appendicitis**: give an antimicrobial **to prevent infection, not to prevent rupture**.",
      "**Ruptured appendix**: the microbes differ, because **anaerobes are now present**. The drug of choice is **cefoxitin**.",
      "**Congestive appendix**: the drug of choice is **cefazolin**.",
      "**Not all surgery requires prophylaxis.**"
    ]},
    {t:"key", label:"The SENIC risk factors for postoperative wound infection {MK}", items:[
      "The study of the efficacy of **Nosocomial Infection Control**, abbreviated **SENIC**, identified four independent risk factors.",
      "**Operations on the abdomen.**",
      "**Operations lasting more than two hours.**",
      "**Contaminated or dirty wound classification.**",
      "**At least three medical diagnoses.**",
      "Patients with **at least two SENIC risk factors** who undergo **clean** surgical procedures have an increased risk of developing surgical wound infections and **should receive antimicrobial prophylaxis**."
    ]},
    {t:"table", title:"Common pathogens at the incision site", caption:"What the prophylactic agent has to cover.", head:["Type of surgery","Common pathogens"], rows:[
      ["**Clean surgery**","**Staphylococci**, **S. aureus**, **coagulase negative Staph**, that is coagulase negative staphylococci"],
      ["**Clean contaminated surgery**","**Staphylococci**, **Enterococcus** species, **Gram-negative rods**"]
    ]},
    {t:"prose", text:"Doc's rule of thumb, in her own words: as a general rule, **if hindi alam sagot, cefazolin lang yan**. If you do not know the answer, it is cefazolin."},
    {t:"key", label:"Cefazolin is the prophylactic agent of choice for {MK}", items:[
      "**Head and neck** procedures.",
      "**Gastroduodenal** procedures.",
      "**Biliary tract** procedures.",
      "**Gynecologic** procedures.",
      "**Clean procedures** in general."
    ]},
    {t:"case", label:"Question", prompt:"A patient with appendicitis is seen at 3:15 PM and the procedure is at 4 PM. When will you give the cefazolin?", answer:"Thirty to sixty minutes before the incision.", rationale:"The agent has to be **fully infused before the skin is cut**, so that the serum and tissue concentration is at its peak at the moment of incision."},
    {t:"key", label:"The four rules of surgical prophylaxis dosing {MK}", items:[
      "**Choose the agent** based on the organisms likely to be responsible for inoculation of the surgical site.",
      "**Give it at an optimal time** before starting the operation, to achieve appropriate serum and tissue exposure at the time of incision: `30 to 60 minutes` for **cefazolin**, `120 minutes` for **vancomycin** and **ciprofloxacin**. If vancomycin is given abruptly it would cause Red Man Syndrome, which is why its infusion is slower and starts earlier.",
      "**Provide additional doses during the procedure** at times based on the standard dosing guideline for that agent. If surgery is less than two hours, there is no need to repeat the dose.",
      "Stop the agents at the end of the procedure, or for no longer than `24 hours` after the end of the procedure.",
      "The optimal duration of prophylaxis after delayed sternal or abdominal closure is not well defined in adults or children."
    ]},
    {t:"figure", slot:"m10-t3", caption:"Table No. 3 Surgical prophylaxis: recommendations for surgical antimicrobial prophylaxis by type of operation, with the common pathogens and the drug of choice for cardiac, thoracic, vascular, neurosurgical, orthopedic, head and neck, oesophageal and gastroduodenal, biliary, colorectal, appendectomy and caesarean procedures."}
  ]},
  { id:"m10-s8", n:"VIII", title:"Non-surgical Prophylaxis", blocks:[
    {t:"prose", text:"In **non-surgical prophylaxis** the patient **will not undergo surgery**, but prophylaxis is needed either because of an **exposure** whose subsequent infection should be prevented, which is **post-exposure** prophylaxis, or because there is a **high risk of developing a disease**, which is **pre-exposure** prophylaxis."},
    {t:"key", label:"Worked examples", items:[
      "**Leptospirosis**: give **doxycycline**.",
      "**Patients at high risk of infective endocarditis**: the drug of choice is a **single dose of oral amoxicillin**, `30 minutes to 1 hour` before the procedure, or `2 hours` after the procedure.",
      "Alternatives for endocarditis prophylaxis: **intravenous ampicillin** or **ceftriaxone**, or a **macrolide** or **clindamycin**."
    ]},
    {t:"figure", slot:"m10-t4", caption:"Table No. 4 Non-surgical prophylaxis, part one: recommendations for non-surgical antimicrobial prophylaxis by infection to be prevented, with the indication, the drug of choice and the efficacy, covering pertussis, plague, pneumococcosis, Haemophilus influenzae type b, pneumocystis, diphtheria, endocarditis, genital herpes, herpes simplex, group B streptococcal disease and more."},
    {t:"figure", slot:"m10-t4b", caption:"Table No. 4 Non-surgical prophylaxis, continued: the remaining rows covering pertussis, plague, pneumococcosis, pneumocystis, rheumatic fever, toxoplasmosis, tuberculosis and urinary tract infections."}
  ]},
  { id:"m10-s9", n:"IX", title:"Preemptive Therapy", blocks:[
    {t:"prose", text:"**Preemptive therapy** is given when the patient has an infection but there are no symptoms. It is used as a **substitute for universal prophylaxis** and as **early targeted therapy in high-risk patients** who already have a laboratory or other test indicating that an **asymptomatic patient is infected**."},
    {t:"key", label:"The governing principle {MK}", items:[
      "Delivery of therapy prior to the development of symptoms aborts impending disease.",
      "The therapy is for a **short and defined duration**."
    ]},
    {t:"case", label:"Worked example", prompt:"A patient has a positive exposure to tuberculosis and a positive PPD tuberculin skin test, but is asymptomatic. What is this and what is given?", findings:[
      ["Exposure","Positive"],
      ["PPD tuberculin skin test","Positive"],
      ["Symptoms","None"]
    ], answer:"Latent tuberculosis infection, treated preemptively.", rationale:"Give **rifampin for 4 months** or **isoniazid for 9 months**. The infection is present but silent, so the aim is to stop it before it becomes disease."},
    {t:"figure", slot:"m10-t5", caption:"Table No. 5 Prophylaxis of symptomatic disease in children who have asymptomatic infection or latent infection, giving the prophylaxis category, the therapy with its evidence grade and the comments, for herpes simplex virus and for latent tuberculosis with its rifampin and isoniazid regimens by weight."}
  ]},
  { id:"m10-s10", n:"X", title:"Empiric Therapy", blocks:[
    {t:"key", label:"What defines empiric therapy {MK}", items:[
      "The patient has a **positive infection and is symptomatic**.",
      "The treatment is **presumptive**: the organism has not yet been identified.",
      "The justification is that **early intervention will improve the outcome**."
    ]},
    {t:"case", label:"Worked example", prompt:"A 1 year old patient has had exposure to clinically diagnosed tuberculosis, a positive PPD tuberculin skin test and a positive chest radiograph. The history gives recurrent cough and colds, cervical lymphadenopathy and poor weight gain. What is the diagnosis and the intervention?", findings:[
      ["Exposure","Clinically diagnosed tuberculosis"],
      ["PPD tuberculin skin test","Positive"],
      ["Chest radiograph","Positive"],
      ["Symptoms","Recurrent cough and colds, cervical lymphadenopathy, poor weight gain"]
    ], answer:"Tuberculosis disease, treated with the RIPE drugs.", rationale:"**RIPE** is **rifampin, isoniazid, pyrazinamide and ethambutol**. The difference from the preemptive case is that this child is **symptomatic**, so the infection has become disease."},
    {t:"key", label:"Approach to empiric therapy {MK}", items:[
      "**Formulate a clinical diagnosis** of microbial infection.",
      "**Obtain specimens for laboratory examination**, for example urine culture, complete blood count, urinalysis, urine nitrite, urine leukocyte, and blood culture when sepsis is suspected. **Urine culture is the gold standard** for identifying the infective agent in a urinary tract infection.",
      "**Formulate a microbiologic diagnosis**: be familiar with the common etiologic agent for the specific diagnosis.",
      "**Determine the necessity for empiric therapy**: decide if an antimicrobial is really indicated. Viral infections should not be given antimicrobial intervention. It is indicated when there is **significant risk of severe morbidity**, and **for public health reasons**.",
      "**Institute treatment**, based on the microbiological and clinical diagnosis."
    ]},
    {t:"case", label:"Clinical scenario", prompt:"A 20 month old female presents with vomiting, high-grade fever, loss of appetite and irritability. White cells 15,000 with segmenters 80 and lymphocytes 20, platelets 350, hemoglobin 140, hematocrit 41. Urinalysis is yellow and cloudy, specific gravity 1.030, pH 6, albumin positive, glucose negative, pus cells 50 to 60, red cells 5 to 10, nitrite positive, leukocyte esterase positive. Urine culture grows 100,000 colonies of Escherichia coli.", findings:[
      ["Clinical","Vomiting, high-grade fever, loss of appetite, irritability"],
      ["Blood","White cells 15,000 with 80 segmenters, a neutrophilic picture"],
      ["Urinalysis","Cloudy, pus cells 50 to 60, nitrite positive, leukocyte esterase positive"],
      ["Culture","Escherichia coli at 100,000 colonies"]
    ], answer:"Urinary tract infection. Antimicrobial therapy is necessary, and the stage is empiric therapy.", rationale:"Therapy is started on the **sensitivity to ceftriaxone or cefixime** before the full susceptibility result returns, which is what makes it **empiric**."},
    {t:"figure", slot:"m10-t6", caption:"Table No. 6 Antibiotics for Gram-negative bacteria: the common bacterial pathogens and the usual pattern of susceptibility to the commonly used antibiotics in adults, laid out by organism against ampicillin or amoxicillin, amoxicillin-clavulanate, the cephalosporins, cefoxitin and aztreonam."}
  ]},
  { id:"m10-s11", n:"XI", title:"Definitive Therapy, De-escalation and Suppressive Therapy", blocks:[
    {t:"key", label:"Definitive therapy {MK}", items:[
      "The organism has been **isolated and identified**.",
      "**Monotherapy is preferred**, to decrease the risk of toxicity.",
      "When the initial empiric regimen is **broader in spectrum than the definitive regimen**, narrowing it is known as **streamlining** or **de-escalation**."
    ]},
    {t:"key", label:"Posttreatment suppressive therapy {MK}", items:[
      "The goal is more as **secondary prophylaxis**, and it is eventually discontinued if the patient's immune system improves.",
      "Most common in **patients with AIDS** and **patients post-transplant**."
    ]},
    {t:"figure", slot:"m10-f4", caption:"Figure No. 4 Antimicrobial Therapy and Disease Progression, the same categories timeline again, from primary prophylaxis through pre-emptive, empiric and definitive therapy to suppression or secondary prophylaxis."},
    {t:"table", title:"Empiric against definitive {MK}", caption:"The two are separated by one fact: whether the organism is known.", head:["Feature","Empiric","Definitive"], rows:[
      ["Organism","**Not yet identified**","**Identified** by culture"],
      ["Spectrum","**Broad spectrum**","**Narrow spectrum**"],
      ["Number of drugs","Often a combination","**Monotherapy preferred**"],
      ["Timing","Started at presentation","Started when the culture returns"],
      ["The move between them","","**De-escalation** or **streamlining**"]
    ]}
  ]},
  { id:"m10-s12", n:"XII", title:"Case Bank: Naming the Category of Therapy", blocks:[
    {t:"prose", text:"Five of the trans's clinical scenarios all ask the same question in different clothes: **which category of therapy is this?** The keyword in each stem is what decides the answer, so each case below names that keyword."},
    {t:"case", label:"Clinical scenario", prompt:"A 68 year old male is admitted with a high fever, tachypnea and a productive cough. A chest radiograph reveals right lower lobe consolidation. Sputum and blood cultures are collected, and the patient is immediately started on intravenous ceftriaxone and oral azithromycin. How is this initial stage of therapy classified?", findings:[
      ["Options","A. Empiric therapy. B. Suppressive therapy. C. Prophylactic therapy. D. Definitive therapy"]
    ], answer:"A. Empiric therapy.", rationale:"The **infectious organism is not yet identified**: the cultures have only just been collected. Treatment is presumptive."},
    {t:"case", label:"Clinical scenario", prompt:"A 24 year old female is hospitalized for pyelonephritis and initially treated with intravenous imipenem. After 48 hours, urine culture identifies Escherichia coli sensitive only to ampicillin and trimethoprim-sulfamethoxazole. The physician switches her medication to intravenous ampicillin. This clinical decision represents what strategy?", findings:[
      ["Options","A. Suppressive therapy. B. Empiric therapy. C. Prophylactic therapy. D. Definitive therapy"]
    ], answer:"D. Definitive therapy.", rationale:"The **organism was identified**, hence definitive. The narrowing from a carbapenem to ampicillin alone is an example of **de-escalation or streamlining**."},
    {t:"case", label:"Clinical scenario", prompt:"A 55 year old patient is scheduled for an elective total hip arthroplasty. Thirty minutes prior to the first surgical incision, the anesthesiologist administers a single dose of cefazolin. What is the primary intent of this antimicrobial administration?", findings:[
      ["Options","A. Definitive therapy. B. Suppressive therapy. C. Prophylactic therapy. D. Empiric therapy"]
    ], answer:"C. Prophylactic therapy.", rationale:"The drug was administered in preparation to prevent infection, not during the presence of infection."},
    {t:"case", label:"Clinical scenario", prompt:"A 75 year old male with a prosthetic heart valve develops persistent Staphylococcus epidermidis bacteremia. Because he is not a candidate for further surgery, he is placed on a long-term, low-dose regimen of oral antibiotics to prevent the infection from causing symptomatic endocarditis again. How is this categorized?", findings:[
      ["Options","A. Prophylactic therapy. B. Definitive therapy. C. Suppressive therapy. D. Empiric therapy"]
    ], answer:"C. Suppressive therapy.", rationale:"The keyword is **persistent bacteremia**. This is **not prevention of a first infection**: the organism is already there and cannot be eradicated, so the aim is to **suppress** it."},
    {t:"case", label:"Clinical scenario", prompt:"A college student is diagnosed with meningococcal meningitis. The local health department identifies her roommates and provides them with a two-day course of rifampin. Which classification best describes the roommates' treatment?", findings:[
      ["Options","A. Empiric therapy. B. Prophylactic therapy. C. Suppressive therapy. D. Definitive therapy"]
    ], answer:"B. Prophylactic therapy.", rationale:"**Post-exposure prophylaxis**, since the roommates were exposed to an infected individual but have no infection of their own."}
  ]},
  { id:"m10-s13", n:"XIII", title:"Antimicrobial Drug Combinations: When Two Drugs Are Used", blocks:[
    {t:"prose", text:"Monotherapy is the default in definitive therapy, so a second drug needs a reason. The trans gives **three situations** in which a combination is used, each with a worked example."},
    {t:"table", title:"The three situations for a combination {MK}", caption:"Situation, reason and example.", head:["Situation","Reason","Example"], rows:[
      ["**Emergency situations**","In severe infections such as **sepsis** and **meningitis**, combinations are used empirically to suppress all of the most likely pathogens","**Neonatal meningitis**: ampicillin plus cefotaxime, or **high dose ceftriaxone**, to cover both Gram-positive and Gram-negative organisms"],
      ["**Delaying resistance**","The combined use of drugs is valid when the rapid emergence of resistance impairs the chances for cure. This is why combined therapy is especially important in the treatment of **tuberculosis**","**Tuberculosis** patients receiving **quadruple therapy** will delay resistance"],
      ["**Mixed infections**","Multiple organisms may be involved. **Peritoneal infections** may be caused by several pathogens such as anaerobes and coliforms, and **skin infections** are often due to mixed bacterial, fungal or viral pathogens","A patient admitted for **appendectomy** started on cefazolin is found at operation to have **pus from a ruptured appendicitis**. Cefazolin has no coverage for anaerobic bacteria, so **adding metronidazole** covers the gap"]
    ]},
    {t:"key", label:"Rationale for combination antimicrobial therapy {MK}", items:[
      "To provide **broad-spectrum empiric therapy** in seriously ill patients.",
      "To treat **polymicrobial infections**.",
      "To **decrease the emergence of resistant strains**.",
      "To **decrease dose-related toxicity** by using reduced doses of one or more components of the regimen.",
      "To **obtain enhanced inhibition or killing**."
    ]},
    {t:"key", label:"Indications of antimicrobial combinations in clinical situations {MK}", items:[
      "**Antiretroviral therapy for AIDS.**",
      "**Antiviral treatment for hepatitis B and C.**",
      "**Tuberculosis treatment**, and treatment of **M. avium-intracellulare** and **leprosy**.",
      "**Antimalarial drugs in fixed combination**: **atovaquone-proguanil** and **artemether-lumefantrine**.",
      "**Treatment of Cryptococcus neoformans**: **flucytosine and amphotericin B**.",
      "**Empirical treatment for patients with febrile neutropenia**: a **fluoroquinolone plus amoxicillin-clavulanate**."
    ]}
  ]},
  { id:"m10-s14", n:"XIV", title:"Synergism and Its Three Mechanisms", blocks:[
    {t:"key", label:"What synergism means {MK}", items:[
      "**Synergism** is when the inhibitory or killing effects of two or more antimicrobials used together are significantly greater than expected from their effects when used individually.",
      "It is marked by a fourfold or greater reduction in the MIC or MBC of each drug when used in combination against when used alone.",
      "In other words, the drugs have their own effects, but combining them enhances their antimicrobial efficacy."
    ]},
    {t:"table", title:"The three mechanisms of synergism {MK}", caption:"Mechanism, drugs and how it works.", head:["Mechanism","Example","How it works"], rows:[
      ["**Sequential blockade**","**Trimethoprim and sulfamethoxazole**, abbreviated TMP-SMZ","The combined use of drugs causes inhibition of two or more steps in a metabolic pathway. They block different steps in the formation of **tetrahydrofolic acid**: **trimethoprim blocks dihydropteroate reductase** and **sulfonamides block dihydropteroate synthase**. Both enzymes are required in folate synthesis, so blocking both inhibits folic acid synthesis"],
      ["**Blockade of drug-inactivating enzymes**","**Clavulanic acid**, **sulbactam** and **tazobactam**","They **inhibit penicillinases** and are often used with penicillinase-sensitive beta-lactam drugs. Amoxicillin and the beta-lactams are degraded by beta-lactamases, so a **beta-lactamase inhibitor** prevents that degradation"],
      ["**Enhanced drug uptake**","**Ampicillin with gentamicin**","**Increased permeability to aminoglycosides** after exposure of certain bacteria to **cell wall-inhibiting antimicrobials** such as the beta-lactams. Ampicillin is a **cell wall inhibitor** while gentamicin is a **protein synthesis inhibitor**, and the first increases the uptake of the second"]
    ]},
    {t:"figure", slot:"m10-f5", caption:"Figure No. 5 Antimicrobial Drug Combinations, the folate pathway from pteridine precursor and para-aminobenzoic acid through dihydrofolic acid to tetrahydrofolic acid, with sulfamethoxazole blocking dihydropteroate synthetase and trimethoprim blocking dihydrofolate reductase, and the products amino acid, purine and thymidine synthesis."},
    {t:"figure", slot:"m10-f6", caption:"Figure No. 6 Beta Lactamase Inhibitors, contrasting the bacterium without an inhibitor, where beta-lactamase disables the beta-lactam antibiotic and the cell wall stays stable, with the bacterium given an inhibitor, where the beta-lactam reaches the penicillin-binding protein, the cell wall becomes unstable and the bacterium is killed."},
    {t:"note", label:"Reading the two enzyme names", text:"The trans writes that trimethoprim blocks dihydropteroate reductase. In the standard texts the trimethoprim target is dihydrofolate reductase, which is also what Figure No. 5 shows. The sulfonamide target, dihydropteroate synthase, is the same in both. Keep the trans's wording in mind for the exam and the figure's wording for the mechanism."}
  ]},
  { id:"m10-s15", n:"XV", title:"Antagonism and Its Two Mechanisms", blocks:[
    {t:"prose", text:"**Antagonism** occurs when the combined inhibitory or killing effects of two or more antimicrobial drugs are significantly less than expected when the drugs are used individually. In one line: **efficacy is reduced**."},
    {t:"table", title:"The two mechanisms of antagonistic action {MK}", caption:"Mechanism and the reasoning behind it.", head:["Mechanism","Explanation"], rows:[
      ["**Inhibition of cidal activity by static agents**","**Bacteriostatic agents** such as the **tetracyclines** and **chloramphenicol** can antagonize the action of **bactericidal cell wall-active agents**, because cell wall-active agents require that the bacteria be **actively growing and dividing**. A cidal drug has its effect on an actively growing or dividing cell, so when a static agent stops that growth the cidal efficacy is diminished"],
      ["**Induction of enzymatic inactivation**","Some Gram-negative bacilli, including **Enterobacter** species, **P. aeruginosa**, **Serratia marcescens** and **Citrobacter freundii**, possess **inducible beta-lactamases**. Beta-lactam antibiotics such as **imipenem**, **cefoxitin** and **ampicillin** are **potent inducers of beta-lactamase production**. If an inducing agent is combined with an intrinsically active but hydrolyzable beta-lactam such as **piperacillin**, antagonism may result"]
    ]}
  ]},
  { id:"m10-s16", n:"XVI", title:"Choice of Antimicrobial Agent: Host Factors", blocks:[
    {t:"prose", text:"Having decided that an antimicrobial is warranted and which category of therapy applies, the agent itself is chosen on **three groups of factors**: host, pharmacologic and pharmacodynamic."},
    {t:"table", title:"The six host factors {MK}", caption:"Each factor with what it changes in the prescription.", head:["Host factor","What to look for"], rows:[
      ["**Concomitant disease states**","Look for disease states and comorbidities"],
      ["**Prior adverse effects**","Histories of **immediate hypersensitivity reactions**"],
      ["**Impaired elimination or detoxification of the drug**","**Renal and liver impairments** alter the elimination and metabolism of drugs"],
      ["**Age of the patient**","The choice is based on the patient's age. In a **neonate**, choose a drug that would **not cause a high risk for kernicterus**"],
      ["**Pregnancy status**","Some drugs such as **doxycycline** are **teratogens** and may cause congenital abnormalities, so they should not be given"],
      ["**Epidemiologic exposure**","What the patient has been exposed to, and where"]
    ]}
  ]},
  { id:"m10-s17", n:"XVII", title:"Pharmacologic and Pharmacodynamic Factors", blocks:[
    {t:"key", label:"Pharmacologic factors {MK}", items:[
      "Kinetics of absorption, distribution and elimination: **physical barriers**, the chemical properties of the drug, and the **presence of multidrug transporters**.",
      "The ability of the drug to be delivered to the site of infection. At the **blood brain barrier**, antimicrobial agents that are **polar at physiological pH generally penetrate poorly**.",
      "**Potential toxicity of an agent.**",
      "**Pharmacokinetic or pharmacodynamic interactions with other drugs.**"
    ]},
    {t:"case", label:"Question", prompt:"A 1 year old has meningitis. Ampicillin or ceftriaxone would be given. Can you give cefuroxime instead?", answer:"No.", rationale:"**Cefuroxime cannot cross the blood brain barrier** well enough to reach the infected compartment. In short: **define your diagnosis and know your etiologic agent**, then ask whether the drug can physically get to the site."},
    {t:"key", label:"Pharmacodynamic factors {MK}", items:[
      "**Pathogen susceptibility testing**: will this kill the bacteria, or only inhibit it?",
      "**Drug bactericidal against bacteriostatic activity.**",
      "**Drug synergism, antagonism and postantibiotic effects.**"
    ]}
  ]},
  { id:"m10-s18", n:"XVIII", title:"Review of Definitions: MIC, AUC and Cmax", blocks:[
    {t:"table", title:"The three parameters {MK}", caption:"Each one defined as the trans defines it.", head:["Parameter","Definition"], rows:[
      ["**Minimum inhibitory concentration**, abbreviated **MIC**","The **primary measure of antibiotic activity**. The lowest concentration of antibiotic that completely inhibits the growth of a microorganism in vitro"],
      ["**Area under the curve**, abbreviated **AUC**","A pharmacokinetic parameter which is a measure of both the extent of the drug absorbed and its persistence in the body. It is the overall amount of drug in the bloodstream after a dose, and the most reliable reflection of the extent of absorption"],
      ["**Cmax**, the maximum concentration","The highest concentration of drug in the blood that is measured after a dose. It usually occurs **within a few hours** after a dose is administered, and **almost immediately after an intravenous dose** is given"]
    ]},
    {t:"figure", slot:"m10-fpk", caption:"The pharmacokinetic index graph. Panel A shows one dose with Cmax marked at the peak, the AUC over 24 hours as the area under the concentration-time curve, the microbe's MIC as a horizontal line and T above MIC as the stretch of time the curve stays above it. Panel B shows the same drug given every 8 hours, with AUC measured in successive 8 hour blocks and the curve crossing the MIC repeatedly."}
  ]},
  { id:"m10-s19", n:"XIX", title:"Bactericidal Against Bacteriostatic Agents", blocks:[
    {t:"table", title:"Bactericidal and bacteriostatic agents {MK}", caption:"Table No. 1 of the trans, the second table to carry that number.", head:["Bactericidal agents","Bacteriostatic agents"], rows:[
      ["**Aminoglycosides**","**Chloramphenicol**"],
      ["**Bacitracin**","**Clindamycin**"],
      ["**Beta-lactam antibiotics**","**Ethambutol**"],
      ["**Daptomycin**","**Macrolides**"],
      ["**Isoniazid**","**Nitrofurantoin**"],
      ["**Ketolides**","**Novobiocin**"],
      ["**Metronidazole**","**Oxazolidinones**"],
      ["**Polymyxins**","**Sulfonamides**"],
      ["**Pyrazinamide**","**Tetracyclines**"],
      ["**Quinolones**","**Tigecycline**"],
      ["**Rifampin**","**Trimethoprim**"],
      ["**Vancomycin**",""]
    ]},
    {t:"key", label:"How to hold the list {MK}", items:[
      "**This classification is not absolute**, because in some drugs they are classified as bactericidal but, depending on the organism, they may become bacteriostatic.",
      "As a general rule, cell wall inhibitors are considered bactericidal. Doc's mnemonic is **CC, cidal and cell wall**.",
      "Static are the protein synthesis inhibitors, as well as the quinolones."
    ]},
    {t:"note", label:"Where the rule and the table disagree", text:"The quinolones appear in the bactericidal column of the table and in the static half of the rule of thumb. Both are in the trans. Use the table for a straight recall question and the rule for a reasoning question, and remember the trans's own warning that the classification is not absolute."},
    {t:"key", label:"Bactericidal agents split again by killing pattern {MK}", items:[
      "**Concentration-dependent killing**: **aminoglycosides**, **quinolones**.",
      "**Time-dependent killing**: **beta lactams**, **vancomycin**."
    ]}
  ]},
  { id:"m10-s20", n:"XX", title:"Concentration-Dependent Antibiotics", blocks:[
    {t:"key", label:"Defining features {MK}", items:[
      "When the concentration is increased, the rate and extent of killing of bacteria are also increased.",
      "As you increase the concentration of the drug, it increases the inhibitory killing of that drug.",
      "They are **dependent on the DOSE, not the frequency**.",
      "The indices used to predict or describe this group are the **Cmax over MIC ratio** and the **AUC over MIC ratio**.",
      "They **exhibit a prolonged postantibiotic effect**: when you remove the antibiotic it still has an inhibitory killing effect that may last `2 to 6 hours`.",
      "Because of that, they **may be given once daily**, for example the aminoglycosides.",
      "They have been seen in agents which inhibit protein synthesis or nucleic acid synthesis."
    ]},
    {t:"case", label:"Question from the graph", prompt:"Comparing once daily dosing with every 8 hours, which of the two will have the highest Cmax over MIC?", findings:[
      ["Setup","The same total daily dose of an aminoglycoside, given either as one large dose or split into three"],
      ["What is measured","The peak concentration divided by the MIC"]
    ], answer:"Once daily dosing.", rationale:"Giving the whole daily amount at once produces a **much higher peak**, and for a concentration-dependent drug the peak is what does the killing. That is why an aminoglycoside can be given once daily."},
    {t:"figure", slot:"m10-fagly", caption:"Serum concentration of an aminoglycoside comparing the conventional dosing regimen of 2 mg per kg every 8 hours with the extended-interval dosing regimen of 7 mg per kg every 24 hours, plotted against time in hours with the MIC marked as a horizontal line."},
    {t:"note", label:"Reading the trans here", text:"The paragraph beside this graph works through the arithmetic of 24 hours divided by 3 equals 8 and first says the answer is every 8 hours, then corrects itself to once daily dosing. The corrected answer, once daily, is the one that matches the graph and the concentration-dependent principle."}
  ]},
  { id:"m10-s21", n:"XXI", title:"Time-Dependent Antibiotics and Ways to Increase T Above MIC", blocks:[
    {t:"key", label:"Defining features {MK}", items:[
      "They kill bacteria at the same rate and to the same extent after reaching a threshold concentration.",
      "The inhibitory effect depends on the time during which they are above the MIC.",
      "These drugs kill bacteria only when the concentration at the site is higher than the MIC, but once the concentration at the bacterial site is more than four times the MIC, the additional killing is only modest.",
      "The extent of bacterial killing is dependent on **time of exposure**, because these agents have **very short or no postantibiotic effect**, especially for Gram-negative organisms.",
      "If you give once daily the drug may be above the MIC for only about 4 hours, but giving it frequently buys more hours above the MIC."
    ]},
    {t:"key", label:"Ways to increase T above MIC {MK}", items:[
      "Remember first that these drugs **do not exhibit a postantibiotic effect**, which is why the time has to be bought directly.",
      "**Increasing the dose.**",
      "**Increasing the dosing frequency.**",
      "**Improving the pharmacokinetic profile**, for example an **extended-release formulation**.",
      "**Increasing the duration of infusion**, or giving parenteral drugs by **continuous infusion**. **Vancomycin** can be infused over 2 hours and **ampicillin** over 30 minutes.",
      "Use another drug such as probenecid that interferes with elimination."
    ]},
    {t:"case", label:"Question from the graph", prompt:"Which regimen would be better, a 30 minute infusion or a 3 hour infusion of meropenem?", answer:"The 3 hour infusion.", rationale:"**The time above the MIC is longer.** Meropenem is a beta-lactam and therefore time-dependent, so stretching the infusion buys exactly the variable that drives its killing."},
    {t:"figure", slot:"m10-fmero", caption:"A schematic plot demonstrating the effects of prolonged and continuous beta-lactam infusion dosing regimens on the concentration-time curve, compared with a traditional intermittent infusion, with the MIC marked as a horizontal line."},
    {t:"case", label:"Question", prompt:"Which among the following parameters is used to predict the efficacy of time-dependent antibiotics? A. Peak over MIC, that is Cmax over MIC. B. AUC over MIC ratio. C. Time above the MIC. D. All choices are correct.", answer:"C. Time above the MIC.", rationale:"The peak and the AUC ratios belong to the **concentration-dependent** group. **Time above the MIC** is the index for the **time-dependent** group."}
  ]},
  { id:"m10-s22", n:"XXII", title:"Pharmacologic Indices in Antibiotic Therapy", blocks:[
    {t:"table", title:"The three indices {MK}", caption:"Definition and which group each one predicts.", head:["Index","Definition","Predicts the efficacy of"], rows:[
      ["**Peak over MIC**, that is **Cmax over MIC**","The **peak level divided by the MIC**","**Concentration-dependent** antibiotics"],
      ["**AUC over MIC ratio**","The area under the curve over 24 hours divided by the MIC","**Concentration-dependent** antibiotics"],
      ["**Time above the MIC**, written **T above MIC**","The cumulative percentage of time over a 24 hour period that the drug concentration exceeds the MIC","**Time-dependent** antibiotics"]
    ]},
    {t:"table", title:"Concentration-dependent against time-dependent {MK}", caption:"The contrast the module keeps returning to.", head:["Feature","Concentration-dependent","Time-dependent"], rows:[
      ["What drives killing","The **dose**, that is the peak reached","The **time** spent above the MIC"],
      ["Indices","**Cmax over MIC**, **AUC over MIC**","**T above MIC**"],
      ["Postantibiotic effect","**Prolonged**, `2 to 6 hours`","**Very short or none**, especially against Gram-negatives"],
      ["Dosing","Can be given **once daily**","Must be given **more frequently**, or by prolonged or continuous infusion"],
      ["Drugs","**Aminoglycosides**, **quinolones**","**Beta lactams**, **vancomycin**"],
      ["Ceiling","Higher peaks keep helping","Above four times the MIC the additional killing is only modest"]
    ]}
  ]},
  { id:"m10-s23", n:"XXIII", title:"The Postantibiotic Effect", blocks:[
    {t:"key", label:"What it is {MK}", items:[
      "Persistent suppression of bacterial growth after limited exposure to an antimicrobial agent.",
      "It reflects the time required for bacteria to return to logarithmic growth.",
      "**Concentration-dependent agents have a postantibiotic effect**, which is why they can be given once daily.",
      "Time-dependent agents do not have a postantibiotic effect, which is why they have to be given more frequently."
    ]},
    {t:"key", label:"The three reasons for the postantibiotic effect {MK}", items:[
      "Slow recovery after reversible non-lethal damage to cell structures.",
      "Persistence of the drug at a binding site or within the periplasmic space.",
      "Need to synthesize new enzymes before growth can resume.",
      "Antimicrobials with significant postantibiotic effects against susceptible Gram-negative bacilli are limited to the carbapenems and agents that inhibit protein or DNA synthesis."
    ]},
    {t:"case", label:"Doc's two paired examples", prompt:"A patient has pneumonia caused by chlamydia and you prescribe azithromycin. A second patient has streptococcal pneumonia and you prescribe co-amoxiclav. How often is each given, and why?", findings:[
      ["Azithromycin","A macrolide, with a postantibiotic effect"],
      ["Co-amoxiclav","A beta-lactam with a beta-lactamase inhibitor"]
    ], answer:"Azithromycin once daily. Co-amoxiclav every 8 hours or twice daily.", rationale:"Azithromycin is given once daily because it has a postantibiotic effect. Co-amoxiclav is a beta-lactam, so it is **time-dependent** with no postantibiotic effect and the dosing has to be frequent."},
    {t:"table", title:"Antibacterial agents with in vitro postantibiotic effects", caption:"Table No. 7 of the trans, where the effect is at least 1.5 hours.", head:["Against Gram-positive cocci","Against Gram-negative bacilli"], rows:[
      ["**Aminoglycosides**","**Aminoglycosides**"],
      ["**Carbapenems**","**Carbapenems**"],
      ["**Cephalosporins**","**Chloramphenicol**"],
      ["**Chloramphenicol**","**Quinolones**"],
      ["**Clindamycin**","**Rifampin**"],
      ["**Daptomycin**","**Tetracyclines**"],
      ["**Ketolides**","**Tigecycline**"],
      ["**Macrolides**",""],
      ["**Oxazolidinones**",""],
      ["**Penicillin**",""],
      ["**Quinolones**",""],
      ["**Rifampin**",""],
      ["**Sulfonamides**",""],
      ["**Tetracyclines**",""],
      ["**Tigecycline**",""],
      ["**Trimethoprim**",""],
      ["**Vancomycin**",""]
    ]},
    {t:"note", label:"Reading Table No. 7", text:"The trans spells clindamycin as Cindemycin and tigecycline as Tigecycine in this table. Both are typographical slips in the source and are corrected here."}
  ]},
  { id:"m10-s24", n:"XXIV", title:"Pharmacokinetics: Route and Bioavailability", blocks:[
    {t:"key", label:"When the intravenous route is preferred {MK}", items:[
      "For **critically ill patients**.",
      "For patients with **bacterial meningitis or endocarditis**.",
      "For patients with nausea, vomiting, gastrectomy, ileus or diseases that may impair oral absorption.",
      "When giving antimicrobials that are **poorly absorbed following oral administration**."
    ]},
    {t:"prose", text:"When you choose a drug you determine whether this antimicrobial will be given **per orem or parenteral**, and that turns on **bioavailability**. Some drugs have the same bioavailability given per orem and parenteral. Those named in the trans are **tetracycline**, **trimethoprim**, **sulfamethoxazole**, **metronidazole**, the **quinolones** and **rifampicin**. If the bioavailability is the same, choose per orem instead of intravenous, since there is less pain for the same efficacy."},
    {t:"table", title:"Drug elimination mechanism", caption:"Table No. 8 of the trans, by mode of elimination.", head:["Mode of elimination","Drugs"], rows:[
      ["**Renal**","Acyclovir, aminoglycosides, amphotericin B, most cephalosporins, fluconazole, **fluoroquinolones**, **penicillin**, **sulfonamides**, **tetracycline** except doxycycline, **TMP-SMZ**, which the trans writes TMZ-SMZ, **vancomycin**"],
      ["**Hepatic**","Amphotericin B, ampicillin, cefoperazone, chloramphenicol, **clindamycin**, **erythromycin**, **isoniazid**, most **azoles** except fluconazole, **nafcillin**, **rifampin**"],
      ["**Hemodialysis**","**Acyclovir** and most antivirals, **aminoglycosides**, **cephalosporins** but not cefonicid, cefoperazone or ceftriaxone, **penicillin** but not nafcillin, **sulfonamide**"]
    ]},
    {t:"key", label:"The cephalosporin rule {MK}", items:[
      "All cephalosporins require renal dose adjustments except ceftriaxone.",
      "Ceftriaxone is the exception because it has a substantial **biliary** route out of the body."
    ]},
    {t:"figure", slot:"m10-t9", caption:"Table No. 9 Antimicrobial agents that require dosage adjustment or are contraindicated in patients with renal or hepatic impairment, in three columns: dosage adjustment needed in renal impairment, contraindicated in renal impairment, and dosage adjustment needed in hepatic impairment."}
  ]},
  { id:"m10-s25", n:"XXV", title:"Pregnancy and the Neonate", blocks:[
    {t:"table", title:"The drugs to avoid and why {MK}", caption:"Each entry is a mechanism, not just a prohibition.", head:["Drug","Harm","Mechanism"], rows:[
      ["**Tetracycline**","**Tooth enamel dysplasia** and **inhibition of bone growth**","The drug chelates calcium and is laid down in growing teeth and bone"],
      ["**Sulfonamides**","**Kernicterus in neonates**","They **displace bilirubin from albumin**, and free bilirubin crosses the immature blood brain barrier"],
      ["**Chloramphenicol**","**Gray baby syndrome**","Its metabolism is through **glucuronidation**, which is **not yet developed in neonates**, so the drug accumulates"],
      ["**Fluoroquinolones**","**Not recommended in pregnancy or small children**","They **affect the growth of cartilage**"],
      ["**Antivirals and antifungals**","**Caution during pregnancy**",""]
    ]},
    {t:"case", label:"Clinical scenario", prompt:"Which antibacterial agent appears to be the safest to use in the pregnant patient? A. Amikacin. B. Azithromycin. C. Ciprofloxacin. D. Erythromycin. E. Tetracycline.", answer:"B. Azithromycin.", rationale:"Amikacin is an aminoglycoside and appears on the contraindicated list, ciprofloxacin is a fluoroquinolone that affects cartilage growth, and tetracycline causes tooth enamel dysplasia and inhibits bone growth. **Erythromycin** appears on the contraindicated figure as well, which leaves the macrolide **azithromycin** as the safest of the five."},
    {t:"figure", slot:"m10-f7", caption:"Figure No. 7 Antimicrobials contraindicated in pregnancy, with the mnemonic SAFE Moms Take Really Good Care for sulfonamides, aminoglycosides, fluoroquinolones, erythromycin, metronidazole, tetracyclines, ribavirin, griseofulvin and chloramphenicol, and a footnote that recent studies find metronidazole effective and without teratogenic risk in bacterial vaginosis and trichomoniasis."}
  ]},
  { id:"m10-s26", n:"XXVI", title:"Drug Concentration in Body Fluids", blocks:[
    {t:"key", label:"The barrier that matters {MK}", items:[
      "Most of the antimicrobials have difficulty penetrating the blood-brain barrier.",
      "In **meningitis**, give a **high dose** to ensure the required level of antimicrobial at the site."
    ]},
    {t:"figure", slot:"m10-t10", caption:"Table No. 10 Drug concentration in body fluids: cerebrospinal fluid penetration of selected antimicrobials, giving for each agent the CSF concentration as a percentage of serum concentration in uninflamed meninges and in inflamed meninges, from ampicillin and aztreonam through the cephalosporins, ciprofloxacin, imipenem, meropenem, nafcillin, penicillin G, sulfamethoxazole and trimethoprim to vancomycin."},
    {t:"key", label:"What the CSF table is telling you {MK}", items:[
      "For almost every agent the **inflamed** column is **far higher** than the uninflamed column: **meningeal inflammation itself opens the barrier**.",
      "**Vancomycin** enters an uninflamed meninges essentially not at all, yet reaches a usable fraction once the meninges are inflamed.",
      "This is why the dose for meningitis is high **and** why the first doses matter most, before the inflammation settles."
    ]},
    {t:"note", label:"Source note on the table numbering", text:"The crops of Table No. 9 and Table No. 10 both carry the printed book label TABLE 51-6, although they are two different tables. The trans's own numbering, 9 and 10, is used here."}
  ]},
  { id:"m10-s27", n:"XXVII", title:"Drug Interactions", blocks:[
    {t:"key", label:"The three named interactions {MK}", items:[
      "Enhanced nephrotoxicity and ototoxicity: an **aminoglycoside** combined with a **loop diuretic**, **vancomycin** or **cisplatin**.",
      "Erythromycin inhibits the hepatic metabolism of a number of drugs: **clozapine**, **lidocaine**, **loratadine**, **phenytoin**, **quinidine**, **sildenafil**, **theophylline** and **warfarin**.",
      "Ketoconazole inhibits the metabolism of **caffeine**, **carbamazepine**, **cyclosporine**, HMG-CoA reductase inhibitors, **methadone**, oral contraceptive pills, **phenytoin**, **sildenafil**, **verapamil** and **zidovudine**."
    ]},
    {t:"case", label:"Question", prompt:"Which drug increases the hepatic metabolism of other drugs? A. Clarithromycin. B. Erythromycin. C. Ketoconazole. D. Rifampin.", answer:"D. Rifampin.", rationale:"An inducer increases metabolism, which decreases drug levels in the body, and rifampin is the classic inducer. An inhibitor decreases metabolism, which increases drug levels, and ketoconazole and the macrolides are the inhibitors. The other three choices are all inhibitors."},
    {t:"table", title:"Drug interactions of the macrolides", caption:"Table No. 11 of the trans.", head:["Drug family","Proposed mechanism of interaction","Clinically significant consequences"], rows:[
      ["**Macrolides**","The macrolides **erythromycin** and **clarithromycin** inhibit **CYP3A4** metabolism of various drugs. Azithromycin does not appear to inhibit hepatic drug metabolism. Some macrolides inhibit **P-glycoprotein**","**Benzodiazepines**: decreased metabolism of midazolam and triazolam. **Ergot alkaloids**: decreased metabolism, which may cause severe ischemic reactions. **Phosphodiesterase inhibitors**: decreased metabolism of sildenafil, tadalafil and vardenafil. **Statins**: increased blood levels with a risk of rhabdomyolysis. **Tacrolimus**: increased levels with a risk of toxicity"]
    ]},
    {t:"key", label:"The one line to carry {MK}", items:[
      "**Inducer, more metabolism, lower drug levels**, for example **rifampin**.",
      "Inhibitor, less metabolism, higher drug levels, for example **ketoconazole** and the **macrolides**.",
      "Azithromycin is the macrolide that does not inhibit, which is part of why it is the safer macrolide in a polypharmacy patient."
    ]}
  ]},
  { id:"m10-s28", n:"XXVIII", title:"Monitoring Therapeutic Response and Serum Concentrations", blocks:[
    {t:"key", label:"Duration of therapy {MK}", items:[
      "The duration depends on the pathogen, the site of infection and host factors.",
      "Rule of thumb: continue therapy for `7 to 10 days` after the patient has become afebrile. {OT}",
      "It varies depending on the clinical condition. If you are treating **meningitis** the therapy is **prolonged**. {OT}",
      "For example **21 days for tuberculosis** and longer regimens beyond that. {OT}",
      "Watch for **clinical failure of antimicrobial therapy**."
    ]},
    {t:"key", label:"When serum concentrations should be monitored {MK}", items:[
      "That a direct relationship exists between drug concentrations and efficacy or toxicity.",
      "That **substantial interpatient variability exists** in serum concentrations on standard doses.",
      "That a small difference exists between therapeutic and toxic serum concentrations, that is a narrow therapeutic window.",
      "That the clinical efficacy or toxicity of the drug is delayed or difficult to measure.",
      "That an **accurate assay is available**."
    ]},
    {t:"key", label:"Management of antimicrobial drug toxicity {MK}", items:[
      "It is important to obtain a **clear history of drug allergy** and other adverse drug reactions.",
      "Adverse reactions to antimicrobials occur with increased frequency in several groups: **neonates**, **geriatric patients**, **renal failure patients** and **AIDS patients**."
    ]},
    {t:"case", label:"Clinical scenario", prompt:"A 30 year old male is being treated for endocarditis. Initial empiric therapy included vancomycin and gentamicin. The lab reports the growth of Enterococcus faecalis, which is sensitive to ampicillin. What is the best next step? A. Continue vancomycin to maintain MRSA coverage. B. Switch to ampicillin plus low dose gentamicin for a synergistic bactericidal effect. C. Switch to amoxicillin monotherapy to simplify the regimen. D. Discontinue all antibiotics since the patient is now afebrile.", findings:[
      ["Starting regimen","Vancomycin and gentamicin, given empirically"],
      ["Culture","Enterococcus faecalis, sensitive to ampicillin"]
    ], answer:"B. Switch to ampicillin plus low dose gentamicin.", rationale:"**The synergy rule.** Combining **ampicillin**, which disrupts the cell wall, with **low-dose gentamicin**, which then enters the cell more easily to stop protein synthesis, creates a **bactericidal** effect, and that absolute killing power is mandatory to cure endocarditis. **De-escalation** applies at the same time: since the organism is sensitive to ampicillin, **drop the vancomycin** to reduce the risk of kidney toxicity. Empiric is broad spectrum, definitive is narrow spectrum. {OT}"},
    {t:"case", label:"Clinical scenario", prompt:"A 45 year old woman is scheduled for an elective laparoscopic cholecystectomy. She has no known drug allergies. What is the optimal prophylactic protocol? A. Start ciprofloxacin 24 hours before surgery and continue for 3 days after. B. Administer a single dose of cefazolin intravenously within 60 minutes before the first incision. C. Administer vancomycin intravenously immediately after the surgery is completed. D. No antibiotics are needed for an elective clean-contaminated laparoscopic procedure.", answer:"B. A single dose of cefazolin within 60 minutes before the incision.", rationale:"For abdominal surgery prophylaxis the drug of choice is cefazolin. {OT} An elective cholecystectomy is classified as a **clean-contaminated** procedure, and the ASHP Surgical Prophylaxis Guidelines name **cefazolin**, a first-generation cephalosporin, because it covers the skin flora and the common Gram-negative enteric pathogens likely to cause a surgical site infection. Antibiotics must be completely infused within 60 minutes before the incision, so that the tissue concentration is maximal at the moment the skin is cut."}
  ]},
  { id:"m10-s29", n:"XXIX", title:"Factors Determining Susceptibility and Resistance", blocks:[
    {t:"key", label:"What decides whether the organism is killed {MK}", items:[
      "**Concentration at the site of infection.**",
      "**Local factors**: **low pH**, **high protein concentrations**, **anaerobic conditions**.",
      "**Antibiotic resistance** itself."
    ]},
    {t:"prose", text:"Each local factor works against the drug in a different way: a **low pH** changes the ionization of the molecule so less of it crosses membranes, **high protein concentrations** bind the drug and leave less free to act, and **anaerobic conditions** shut down the oxygen-dependent uptake that the aminoglycosides depend on."}
  ]},
  { id:"m10-s30", n:"XXX", title:"Mechanisms of Bacterial Resistance", blocks:[
    {t:"prose", text:"The trans gives **four mechanisms** of bacterial resistance. Each one is a different way of keeping the drug and its target apart, except the last, which changes the target itself."},
    {t:"key", label:"1. Reduced entry of antibiotic into the pathogen {MK}", items:[
      "The cell wall of Gram-positive and Gram-negative bacteria differs. {OT}",
      "The cell wall of Gram-negative bacteria is covered by a membrane, and most drugs enter through **porin channels**. {OT}",
      "Absence or mutation of the porin channels can **slow the rate of drug entry** into the cell or **prevent entry altogether**, reducing the drug concentration at the target site. {OT}"
    ]},
    {t:"key", label:"2. Enhanced export of antibiotic by efflux pumps {MK}", items:[
      "Efflux pumps are a mechanism by which the bacterium expels the antibiotic.",
      "**Multidrug and toxin extruder.**",
      "**Major facilitator superfamily transporters.**",
      "**Small multidrug resistance system.**",
      "**Resistance nodulation division exporters.**",
      "**ABC transporters.**"
    ]},
    {t:"key", label:"3. Release of microbial enzymes that alter and destroy the antibiotics {MK}", items:[
      "**Beta-lactamases.**",
      "**Aminoglycoside-modifying enzymes.**"
    ]},
    {t:"key", label:"4. Alteration of target proteins {MK}", items:[
      "A change in the amino acid composition and conformation of the antimicrobial's target protein, leading to reduced affinity of the drug for its target."
    ]},
    {t:"figure", slot:"m10-f8", caption:"Figure No. 8 Antibiotic resistance, with a Gram-negative bacterium on the left and a Gram-positive one on the right, showing the antibiotic, the efflux pump, the porin, the degraded antibiotic, the modified antibiotic, the modified porin, the antibiotic degrading enzyme, the antibiotic modifying enzyme and the modified target."},
    {t:"prose", text:"How resistance comes about is a separate question from how it works. The mechanisms by which resistance develops include the acquisition of genetic elements that code for a resistance mechanism, **mutations that develop under antibiotic pressure**, and **constitutive induction**. In short, there is mutation in the drug target protein as well as genetic elements leading to resistance. {OT}"}
  ]},
  { id:"m10-s31", n:"XXXI", title:"Development of Resistance via Mutation Selection, and the Misuses of Antibiotics", blocks:[
    {t:"key", label:"What a resistance mutation can hit {MK}", items:[
      "**The target protein**, altering its structure so that it no longer binds the drug.",
      "**A protein involved in drug transport.**",
      "A protein important for drug activation or inactivation.",
      "**A regulatory gene or promoter** affecting expression of the target, a transport protein, or an inactivating enzyme."
    ]},
    {t:"key", label:"Misuses of antibiotics {MK}", items:[
      "**Treatment of nonresponsive infections.**",
      "**Therapy of fever of unknown origin.**",
      "**Improper dosage.**",
      "**Inappropriate reliance on chemotherapy alone.**",
      "**Lack of adequate bacteriologic information.**"
    ]},
    {t:"case", label:"Question", prompt:"A hospitalized AIDS patient is receiving antiretroviral drugs but no antimicrobial prophylaxis. He develops sepsis with fever, suspected to be caused by a Gram-negative bacillus. Antimicrobial treatment of this severely immune-depressed patient should not be initiated before: A. antipyretic drugs have been given to reduce body temperature. B. the infecting organisms have been identified by the microbiology laboratory. C. results of antibacterial susceptibility tests are available. D. specimens have been taken for laboratory tests and examination.", answer:"D. Specimens have been taken for laboratory tests and examination.", rationale:"The blood sample will help isolate the organism, which then becomes the guide for definitive treatment. Waiting for the identification itself, as in B and C, would delay treatment in a septic immunocompromised patient. Working the case through the module's own framework: the **host factor** is that he is immunocompromised, the **pharmacologic factor** is that a Gram-negative organism is suspected so the agent must cover Gram-negatives, and the **phase of therapy** is **empiric**."},
    {t:"case", label:"Question", prompt:"If amikacin is used in the treatment of this patient, monitoring of serum drug level may be advised because the drug: A. does not penetrate into CSF. B. has a narrow therapeutic window. C. is antagonized by beta-lactam antibiotics. D. is rapidly metabolized by the liver.", answer:"B. Has a narrow therapeutic window.", rationale:"**Amikacin is an aminoglycoside**, and this class has a very tight margin between a dose that kills bacteria and a dose that causes severe damage to the patient, namely **ototoxicity and nephrotoxicity**. Aminoglycosides also work through **concentration-dependent killing**, so to kill bacteria effectively the peak blood level needs to be quite high, which pushes the dose toward the toxic end and makes monitoring necessary."}
  ]},
  { id:"m10-s32", n:"XXXII", title:"Final Review", blocks:[
    {t:"checks", title:"Before you close this module", items:[
      "Can you give the five questions to ask before prescribing any antimicrobial?",
      "Can you name the three axes of antibiotic classification and give an example drug for each biochemical process?",
      "Can you list the three restricted narrow-spectrum groups with the structural reason for each restriction?",
      "Can you expand ESKAPE in order?",
      "Can you place prophylaxis, preemptive, empiric, definitive and suppressive therapy on the disease timeline, and name the keyword that identifies each in a question stem?",
      "Can you give the four SENIC risk factors and the two-factor rule that follows from them?",
      "Can you give the timing of cefazolin, vancomycin and ciprofloxacin before incision, and the rule about repeating the dose?",
      "Can you name the three mechanisms of synergism and the two of antagonism?",
      "Can you define MIC, AUC and Cmax, and say which index predicts which group of antibiotics?",
      "Can you explain why an aminoglycoside is given once daily and a beta-lactam is not?",
      "Can you list the five ways to increase T above MIC?",
      "Can you give the three reasons for the postantibiotic effect?",
      "Can you name the four pregnancy and neonate drugs with the mechanism of harm for each?",
      "Can you state the cephalosporin renal adjustment rule and its one exception?",
      "Can you give the four mechanisms of bacterial resistance and an example of each?"
    ]},
    {t:"key", label:"Source notes for this module", items:[
      "Every **page footer reads Module 1** although the title page and the outline say **Module 10**.",
      "**Table No. 1 is used twice**: once for the antibiotic classification table and once for the bactericidal and bacteriostatic list.",
      "Figures No. 1, No. 2 and No. 4 are three views of the same categories timeline under three different captions.",
      "The crops of **Table No. 9 and Table No. 10** both carry the printed book label TABLE 51-6.",
      "The trans names the trimethoprim target **dihydropteroate reductase** in the text while **Figure No. 5 shows dihydrofolate reductase**.",
      "The trans spells **clindamycin as Cindemycin** and **tigecycline as Tigecycine** in Table No. 7.",
      "The aminoglycoside dosing paragraph first answers **every 8 hours** and then corrects itself to **once daily**, which is the answer that matches the graph.",
      "Table No. 2 is misread as novel antibacterials against ESKAPE in the outline; the crop is the book's table of novel agents and their spectrum of activity."
    ]}
  ]}
  ],
  summary: [
    "Ischemia of the prescription pad: the first question is never which drug, it is whether an antimicrobial is indicated at all.",
    "Obtain the specimens before the first dose, because once the antibiotic is in, the culture may never name the organism.",
    "The suspected pathogen decides both whether to treat and what to treat with.",
    "Viral infections should not be given antimicrobial intervention. Vesicular rash from trunk to extremities with fever is varicella, so give an antiviral.",
    "Antibiotics are classified three ways at once: by spectrum, by the biochemical process they interfere with, and by chemical structure.",
    "Biochemical processes blocked: cell wall synthesis by penicillin, protein synthesis by amikacin, viral proteases, viral fusion protein, folate synthesis, parasitic detoxification.",
    "Chemical families: beta lactam, aminoglycoside, tetracycline, polypeptide, macrolide, lincomycin and others.",
    "Amoxicillin is narrow spectrum. Cefixime, a third generation cephalosporin, is broad.",
    "Broad spectrum: aminopenicillins, antipseudomonal penicillins, third to fifth generation cephalosporins, carbapenems, second to fourth generation fluoroquinolones, tetracyclines and glycylcyclines, phenicols, extended macrolides.",
    "Vancomycin and daptomycin are Gram-positive only because they cannot cross the lipopolysaccharide outer membrane of Gram-negatives.",
    "Linezolid is aimed at resistant Gram-positives, that is MRSA and VRE.",
    "Aztreonam hits aerobic Gram-negative bacilli only, with no Gram-positive and no anaerobic activity.",
    "Aminoglycosides are inactive against obligate anaerobes because their uptake needs an oxygen-dependent transport mechanism.",
    "Metronidazole works only where there is a low-redox environment to activate it, so obligate anaerobes and certain protozoa.",
    "Resistance rises from mutation, misuse, unfinished courses and irrational use, which in practice means self-medication.",
    "ESKAPE: Enterococcus faecium, Staphylococcus aureus, Klebsiella pneumoniae, Acinetobacter baumannii, Pseudomonas aeruginosa, Enterobacter species.",
    "Prophylaxis prevents the disease. Preemptive prevents disease progression.",
    "Prophylaxis means no infection. Preemptive means infection without symptoms. Empiric means symptoms without an organism. Definitive means the organism is named. Suppressive means the disease has resolved but the patient stays at risk.",
    "Appendicitis gets an antimicrobial to prevent infection, not to prevent rupture.",
    "Congestive appendix, cefazolin. Ruptured appendix, cefoxitin, because anaerobes are now in the field.",
    "SENIC named four risk factors for wound infection: abdominal operations, operations over two hours, contaminated or dirty wounds, at least three medical diagnoses.",
    "Two SENIC factors plus a clean procedure is an indication for prophylaxis.",
    "Cefazolin is the prophylactic agent of choice for head and neck, gastroduodenal, biliary tract, gynecologic and clean procedures.",
    "If you do not know the prophylactic answer, it is cefazolin.",
    "Cefazolin goes in 30 to 60 minutes before incision. Vancomycin and ciprofloxacin go in 120 minutes before.",
    "Vancomycin given abruptly causes Red Man Syndrome, which is why its infusion starts earlier and runs slower.",
    "If surgery is under two hours there is no need to repeat the prophylactic dose.",
    "Stop prophylaxis at the end of the procedure, and never beyond 24 hours after it.",
    "Leptospirosis prophylaxis is doxycycline.",
    "Endocarditis prophylaxis is a single oral dose of amoxicillin, 30 minutes to 1 hour before the procedure or 2 hours after.",
    "Latent tuberculosis is treated preemptively: rifampin for 4 months or isoniazid for 9 months.",
    "Preemptive therapy aborts impending disease and runs for a short and defined duration.",
    "Empiric therapy exists because early intervention improves the outcome.",
    "Urine culture is the gold standard for identifying the infective agent in a urinary tract infection.",
    "In definitive therapy monotherapy is preferred, to decrease the risk of toxicity.",
    "Narrowing a broad empiric regimen once the organism is named is called streamlining or de-escalation.",
    "Suppressive therapy is secondary prophylaxis, commonest in AIDS and post-transplant patients, and it stops if immunity improves.",
    "Combinations are justified in emergencies, to delay resistance and in mixed infections.",
    "Neonatal meningitis is covered by ampicillin plus cefotaxime, or by high dose ceftriaxone.",
    "Tuberculosis gets quadruple therapy precisely to delay resistance.",
    "Cefazolin has no anaerobic coverage, so a ruptured appendix needs metronidazole added.",
    "Combination rationale: broad empiric cover, polymicrobial infection, less resistance, less dose-related toxicity, enhanced killing.",
    "Cryptococcus neoformans is treated with flucytosine and amphotericin B.",
    "Febrile neutropenia is covered empirically with a fluoroquinolone plus amoxicillin-clavulanate.",
    "Synergism is a fourfold or greater reduction in the MIC or MBC of each drug when combined.",
    "Sequential blockade: sulfonamides block dihydropteroate synthase and trimethoprim blocks the next enzyme, so folate synthesis stops twice over.",
    "Blockade of drug-inactivating enzymes: clavulanic acid, sulbactam and tazobactam inhibit the penicillinases.",
    "Enhanced drug uptake: a cell wall inhibitor such as ampicillin lets more gentamicin into the bacterium.",
    "Antagonism means the combined effect is less than expected, so efficacy is reduced.",
    "Static agents antagonize cidal cell wall agents, because cell wall agents need the bacterium to be actively growing and dividing.",
    "Imipenem, cefoxitin and ampicillin are potent inducers of beta-lactamase, so pairing them with piperacillin can produce antagonism.",
    "Host factors: comorbidities, prior adverse effects, impaired elimination, age, pregnancy, epidemiologic exposure.",
    "In a neonate choose a drug that carries no high risk of kernicterus.",
    "Agents that are polar at physiological pH penetrate the blood brain barrier poorly.",
    "Cefuroxime cannot be used for meningitis because it does not cross the blood brain barrier.",
    "MIC is the lowest concentration that completely inhibits growth in vitro, and it is the primary measure of antibiotic activity.",
    "AUC measures both the extent of absorption and the persistence of the drug in the body.",
    "Cmax is the highest blood concentration after a dose, reached almost immediately after an intravenous dose.",
    "Cidal and cell wall go together. Static covers the protein synthesis inhibitors and the quinolones.",
    "The cidal against static classification is not absolute, because the same drug can switch depending on the organism.",
    "Concentration-dependent killing: aminoglycosides and quinolones. Time-dependent killing: beta lactams and vancomycin.",
    "Concentration-dependent agents depend on the dose, not the frequency.",
    "Their indices are Cmax over MIC and AUC over MIC.",
    "They carry a prolonged postantibiotic effect of 2 to 6 hours, which is what allows once daily dosing.",
    "Once daily dosing gives the higher peak, so an aminoglycoside given once daily has the higher Cmax over MIC.",
    "Time-dependent agents kill only while the concentration is above the MIC.",
    "Above four times the MIC the additional killing by a time-dependent agent is only modest.",
    "Time-dependent agents have very short or no postantibiotic effect, especially against Gram-negatives.",
    "Ways to increase T above MIC: raise the dose, raise the frequency, use an extended-release form, lengthen or continue the infusion, or add probenecid to slow elimination.",
    "Vancomycin can be infused over 2 hours and ampicillin over 30 minutes.",
    "A 3 hour meropenem infusion beats a 30 minute one because the time above the MIC is longer.",
    "T above MIC is the cumulative percentage of a 24 hour period during which the drug exceeds the MIC.",
    "The postantibiotic effect is persistent suppression of growth after limited exposure, and it reflects the time bacteria need to return to logarithmic growth.",
    "Three reasons for it: slow recovery after reversible non-lethal damage, persistence of drug at a binding site or in the periplasmic space, and the need to synthesize new enzymes before growth resumes.",
    "Against Gram-negative bacilli, significant postantibiotic effects are limited to carbapenems and agents that inhibit protein or DNA synthesis.",
    "Azithromycin is given once daily because it has a postantibiotic effect. Co-amoxiclav is given every 8 hours or twice daily because it does not.",
    "Intravenous is preferred for the critically ill, for meningitis and endocarditis, for impaired oral absorption, and for drugs that are poorly absorbed orally.",
    "Tetracycline, trimethoprim, sulfamethoxazole, metronidazole, the quinolones and rifampicin have the same bioavailability by mouth as by vein.",
    "If bioavailability is equal, choose the oral route: less pain, same efficacy.",
    "All cephalosporins need renal dose adjustment except ceftriaxone.",
    "Tetracycline causes tooth enamel dysplasia and inhibits bone growth.",
    "Sulfonamides displace bilirubin from albumin and cause kernicterus in neonates.",
    "Chloramphenicol causes gray baby syndrome, because neonatal glucuronidation is not yet developed.",
    "Fluoroquinolones are avoided in pregnancy and small children because they affect cartilage growth.",
    "Azithromycin is the safest of the common antibacterials in pregnancy.",
    "Most antimicrobials penetrate the blood-brain barrier poorly, so meningitis needs high doses.",
    "Inflamed meninges let far more drug through than uninflamed ones, which is why the first doses matter most.",
    "An aminoglycoside plus a loop diuretic, vancomycin or cisplatin enhances nephrotoxicity and ototoxicity.",
    "Erythromycin inhibits hepatic metabolism of clozapine, lidocaine, loratadine, phenytoin, quinidine, sildenafil, theophylline and warfarin.",
    "Ketoconazole inhibits metabolism of caffeine, carbamazepine, cyclosporine, statins, methadone, oral contraceptives, phenytoin, sildenafil, verapamil and zidovudine.",
    "Rifampin is the inducer: more metabolism, lower drug levels. Ketoconazole and the macrolides are inhibitors: less metabolism, higher drug levels.",
    "Erythromycin and clarithromycin inhibit CYP3A4. Azithromycin does not appear to inhibit hepatic drug metabolism.",
    "Macrolide interactions to know: midazolam and triazolam, ergot alkaloids with ischemic reactions, sildenafil and its relatives, statins with rhabdomyolysis, and tacrolimus toxicity.",
    "Rule of thumb for duration: continue therapy for 7 to 10 days after the patient becomes afebrile, longer for meningitis and for tuberculosis.",
    "Monitor serum levels when the drug has a narrow therapeutic window, variable kinetics, a direct concentration-effect relationship, delayed or hard-to-measure toxicity, and an accurate assay.",
    "Amikacin needs level monitoring because aminoglycosides have a narrow therapeutic window with ototoxicity and nephrotoxicity.",
    "Adverse reactions cluster in neonates, the elderly, renal failure patients and AIDS patients.",
    "Ampicillin plus low dose gentamicin is the synergistic bactericidal pair for enterococcal endocarditis.",
    "Susceptibility also depends on concentration at the site, low pH, high protein concentration and anaerobic conditions.",
    "Four resistance mechanisms: reduced entry, enhanced efflux, destroying enzymes, altered target protein.",
    "Gram-negative drugs enter through porin channels, so absent or mutated porins slow or block entry.",
    "Efflux systems: multidrug and toxin extruder, major facilitator superfamily, small multidrug resistance, resistance nodulation division exporters, ABC transporters.",
    "The destroying enzymes are the beta-lactamases and the aminoglycoside-modifying enzymes.",
    "Target alteration changes the amino acid composition and conformation so the drug binds less well.",
    "Resistance develops by acquiring genetic elements, by mutation under antibiotic pressure, or by constitutive induction.",
    "A resistance mutation can hit the target protein, a transport protein, an activating or inactivating protein, or a regulatory gene or promoter.",
    "Misuses of antibiotics: treating nonresponsive infections, treating fever of unknown origin, improper dosage, relying on chemotherapy alone, and prescribing without adequate bacteriologic information.",
    "In a septic immunocompromised patient, do not withhold treatment for the identification, but do not start before specimens have been taken."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"What is the first question to ask before prescribing an antimicrobial?", lvl:1, opts:["Which of the available broad spectrum agents happens to have the widest coverage", "Whether the patient has ever taken an antibiotic before this illness", "Whether an antimicrobial agent is indicated based on the clinical findings", "How long the hospital pharmacy will take to release the first dose"], a:2, r:"Is an antimicrobial agent indicated based on the clinical findings? (Sec. I)"},
      {q:"Why should clinical specimens be obtained early?", lvl:1, opts:["To satisfy the hospital's own internal documentation requirements", "To establish a microbiologic diagnosis before treatment obscures it", "To allow the laboratory to bill the admission appropriately", "To decide which intravenous access device should be inserted"], a:1, r:"Obtain appropriate specimens when necessary to **establish a microbiologic diagnosis**. (Sec. I)"},
      {q:"What does the suspected pathogen determine?", lvl:1, opts:["Whether antimicrobial therapy is appropriate and which drug is selected", "Only the route by which the chosen drug should be given", "Only the total duration for which the chosen drug should be continued", "Nothing, since empiric regimens are identical in every patient"], a:0, r:"The suspected pathogen determines whether therapy is appropriate and which drug is selected. (Sec. I)"},
      {q:"Which source of evidence is named in the trans?", lvl:1, opts:["The personal preference of the admitting consultant on that particular day", "The formulary position of the drug within the hospital's contract", "The patient's own prior experience with over-the-counter remedies", "Clinical trials, alongside established guidelines and clinical experience"], a:3, r:"Clinical trials, established treatment guidelines, clinical experience and evidence. (Sec. I)"},
      {q:"A patient has vesicular rashes spreading from trunk to extremities with fever. What should be given?", lvl:1, opts:["A broad spectrum antibacterial to cover secondary infection", "A systemic antifungal agent in addition to topical therapy", "No treatment at all, since the rash will resolve by itself", "An antiviral agent, since the diagnosis is varicella"], a:3, r:"The diagnosis is **varicella**: give an antiviral, not an antibiotic. (Sec. I)"},
      {q:"How many axes of antibiotic classification does the trans give?", lvl:1, opts:["Two, namely the spectrum of coverage and the route of administration", "Four, adding the manufacturer's own proprietary grouping", "One, which is simply whether the agent is broad or narrow", "Three, namely spectrum, biochemical process and chemical structure"], a:3, r:"Spectrum, the biochemical process interfered with, and chemical structure. (Sec. II)"},
      {q:"Which drug is given as the example of a cell wall synthesis inhibitor?", lvl:1, opts:["Amikacin, which belongs to the aminoglycoside family", "Metronidazole, which needs a low-redox environment", "Penicillin", "Azithromycin, which is an extended macrolide agent"], a:2, r:"**Cell wall synthesis: penicillin.** (Sec. II)"},
      {q:"Which drug is given as the example of a protein synthesis inhibitor?", lvl:1, opts:["Penicillin, which blocks cell wall cross-linking", "Amikacin", "Ceftriaxone, a third generation cephalosporin agent", "Clavulanic acid, a beta-lactamase inhibitor compound"], a:1, r:"**Protein synthesis: amikacin.** (Sec. II)"},
      {q:"Which biochemical process is named alongside viral proteases?", lvl:1, opts:["Bacterial ribosomal subunit assembly in Gram-negatives", "Peptidoglycan cross-linking within the Gram-positive wall", "Mitochondrial oxidative phosphorylation in the host cell", "Viral fusion protein"], a:3, r:"The list is cell wall synthesis, protein synthesis, **viral proteases**, **viral fusion protein**, folate synthesis, parasitic detoxification. (Sec. II)"},
      {q:"Between amoxicillin and cefixime, which is narrow spectrum?", lvl:1, opts:["Cefixime, because cephalosporins are all narrow agents", "Amoxicillin", "Both of them have an identically narrow coverage", "Neither of them, since both are broad spectrum agents"], a:1, r:"**Amoxicillin is narrow spectrum.** Penicillin covers Gram-positive organisms. (Sec. II)"},
      {q:"Which agents are the broad-spectrum penicillins?", lvl:1, opts:["Ampicillin and amoxicillin, the aminopenicillins", "Piperacillin-tazobactam and ticarcillin, the antipseudomonals", "Imipenem and meropenem, which belong to the carbapenems", "Ceftriaxone and cefotaxime, third generation cephalosporins"], a:0, r:"**Broad-spectrum penicillins, the aminopenicillins: ampicillin and amoxicillin.** (Sec. III)"},
      {q:"Which agents are named as antipseudomonal penicillins?", lvl:1, opts:["Piperacillin-tazobactam and ticarcillin", "Ampicillin and amoxicillin, the aminopenicillin group", "Doripenem and ertapenem, from the carbapenem family", "Azithromycin and clarithromycin, extended macrolides"], a:0, r:"**Antipseudomonal penicillins: piperacillin-tazobactam and ticarcillin.** (Sec. III)"},
      {q:"Which cephalosporin is the fifth generation example?", lvl:1, opts:["Cefepime, which belongs to the fourth generation", "Ceftaroline", "Ceftazidime, which belongs to the third generation", "Cefazolin, which belongs to the first generation"], a:1, r:"**Fifth generation: ceftaroline.** (Sec. III)"},
      {q:"Which agents are listed as carbapenems?", lvl:1, opts:["Imipenem, meropenem, doripenem and ertapenem", "Ciprofloxacin, levofloxacin and moxifloxacin together", "Doxycycline, tetracycline and tigecycline together", "Ceftriaxone, cefotaxime, ceftazidime and cefepime"], a:0, r:"**Imipenem, meropenem, doripenem, ertapenem.** (Sec. III)"},
      {q:"Which fluoroquinolone generations are listed as broad spectrum?", lvl:1, opts:["First generation alone, as the original agents", "Second, third and fourth generation", "Third generation alone, since the others are narrow", "All generations without any distinction between them"], a:1, r:"Fluoroquinolones of the 2nd, 3rd and 4th generation: ciprofloxacin, levofloxacin, moxifloxacin. (Sec. III)"},
      {q:"Which agent is listed under phenicols?", lvl:1, opts:["Tigecycline, listed as a tetracycline derivative", "Clarithromycin, listed under extended macrolides", "Chloramphenicol", "Doripenem, which belongs with the carbapenems"], a:2, r:"**Phenicols: chloramphenicol.** (Sec. III)"},
      {q:"Which agent is listed as the tetracycline derivative?", lvl:1, opts:["Doxycycline, which is a tetracycline in its own right", "Chloramphenicol, which belongs with the phenicols", "Linezolid, which belongs with the oxazolidinones", "Tigecycline"], a:3, r:"**Tetracycline derivative: tigecycline.** (Sec. III)"},
      {q:"Why are vancomycin and daptomycin restricted to Gram-positive organisms?", lvl:1, opts:["Gram-negative ribosomes differ too greatly to bind either drug", "They cannot penetrate the lipopolysaccharide outer membrane of Gram-negatives", "Gram-negative organisms destroy both drugs with beta-lactamase", "They are inactivated by the low pH that is found inside Gram-negative cells"], a:1, r:"They cannot penetrate the lipopolysaccharide outer membrane of Gram-negative bacteria. {MK} (Sec. IV)"},
      {q:"Which organisms is linezolid targeted against?", lvl:1, opts:["Aerobic Gram-negative bacilli including Pseudomonas species", "Obligate anaerobes such as Bacteroides and Clostridium", "Resistant Gram-positive pathogens, that is MRSA and VRE", "Intracellular atypical organisms such as the chlamydiae"], a:2, r:"Oxazolidinones target resistant Gram-positive pathogens: MRSA and VRE. (Sec. IV)"},
      {q:"What does aztreonam cover?", lvl:1, opts:["Gram-positive cocci only, including methicillin-resistant strains", "Obligate anaerobes only, including the Bacteroides species", "Both Gram-positive and Gram-negative organisms equally well", "Aerobic Gram-negative bacilli only, including P. aeruginosa"], a:3, r:"Monobactams exclusively target **aerobic Gram-negative bacilli** and have no Gram-positive or anaerobic activity. (Sec. IV)"},
      {q:"Why are aminoglycosides inactive against obligate anaerobes?", lvl:1, opts:["Anaerobic ribosomes lack the binding site these drugs require", "Anaerobes secrete an enzyme that destroys the aminoglycoside", "Anaerobes maintain a pH too high for the drug to stay active", "Cellular uptake requires an oxygen-dependent transport mechanism"], a:3, r:"Uptake requires an **oxygen-dependent transport mechanism**, which an anaerobe cannot provide. {MK} (Sec. IV)"},
      {q:"Why is metronidazole restricted to obligate anaerobes and certain protozoa?", lvl:1, opts:["It cannot cross the outer membrane of any aerobic organism", "It binds only to a ribosomal subunit unique to anaerobes", "It requires reductive activation in a low-redox environment", "It is destroyed by the oxygen present in aerobic tissues"], a:2, r:"It requires **reductive activation in a low-redox environment**. (Sec. IV)"},
      {q:"Which cause of rising resistance does the trans name?", lvl:1, opts:["Improved laboratory detection of organisms already present", "A steady reduction in the number of new agents reaching the market", "Increased vaccination coverage in the general population", "Mutation, alongside misuse, unfinished courses and irrational use"], a:3, r:"Mutation, misuse, unfinished antibiotic therapy and irrational use, that is self-medication. (Sec. V)"},
      {q:"What should you tell a patient when you prescribe?", lvl:1, opts:["How long, how it is taken, and the indication", "Only the number of tablets in the dispensed container", "Only the brand name, so the pharmacy stocks the right one", "Nothing beyond the dose, since more information confuses"], a:0, r:"When you prescribe, tell them how long, how it is taken and the indication. (Sec. V)"},
      {q:"Who identified the ESKAPE pathogens?", lvl:1, opts:["The US CDC and the WHO", "The hospital's own infection control committee", "The manufacturers of the newer antibacterial agents", "The Philippine Department of Health alone"], a:0, r:"Identified as specific MDR pathogens by the US CDC and WHO. (Sec. V)"},
      {q:"Which organism is the K of ESKAPE?", lvl:1, opts:["Klebsiella pneumoniae", "Enterococcus faecium, which is the first E of the list", "Acinetobacter baumannii, which is the A of the list", "Pseudomonas aeruginosa, which is the P of the list"], a:0, r:"K is Klebsiella pneumoniae. {MK} (Sec. V)"},
      {q:"Which organism is the A of ESKAPE?", lvl:1, opts:["Staphylococcus aureus, which is the S of the list", "Enterobacter species, which is the last E of the list", "Acinetobacter baumannii", "Klebsiella pneumoniae, which is the K of the list"], a:2, r:"A is Acinetobacter baumannii. {MK} (Sec. V)"},
      {q:"What does MDR stand for in this context?", lvl:1, opts:["Multi-drug resistant", "Minimum drug requirement for a given organism", "Maximum daily regimen of a parenteral antibiotic", "Mandatory drug review before a prescription is filled"], a:0, r:"MDR means multi-drug resistant. (Sec. V)"},
      {q:"What state is the patient in during prophylaxis?", lvl:1, opts:["Infection present but without any symptoms yet", "No infection at all, with protection being provided", "Infection present and symptomatic but unidentified", "Disease resolved but at continuing risk of relapse"], a:1, r:"Prophylaxis is **no infection**, and the purpose is to **prevent the occurrence of infection**. {MK} (Sec. VI)"},
      {q:"What state is the patient in during preemptive therapy?", lvl:1, opts:["No infection at all, with protection being provided", "Infection present with symptoms and no organism named", "Disease resolved but at continuing risk of relapse", "Infection present but there are no symptoms"], a:3, r:"Preemptive: the patient has an infection but there are no symptoms. {MK} (Sec. VI, IX)"},
      {q:"What is the one-line distinction between prophylaxis and preemptive therapy?", lvl:1, opts:["Prophylaxis prevents the disease, preemptive prevents its progression", "Prophylaxis is given orally while preemptive therapy is always parenteral", "Prophylaxis uses one drug while preemptive always uses two", "Prophylaxis is for surgery while preemptive is for medicine"], a:0, r:"Prophylaxis prevents the disease. Preemptive prevents disease progression. {MK} (Sec. VI)"},
      {q:"What defines empiric therapy?", lvl:1, opts:["Infection present and symptomatic, with the organism not yet identified", "Infection present without symptoms, detected only by a laboratory test", "No infection present at all, with the aim of preventing one", "The organism isolated and identified by the microbiology laboratory"], a:0, r:"Empiric is positive infection and symptomatic, treated **presumptively**. {MK} (Sec. X)"},
      {q:"What justifies empiric therapy?", lvl:1, opts:["The culture result is unlikely ever to become available", "Broad spectrum agents are cheaper than narrow ones", "Guidelines forbid waiting for any laboratory result", "Early intervention will improve the outcome"], a:3, r:"**Early intervention will improve the outcome.** (Sec. X)"},
      {q:"What defines definitive therapy?", lvl:1, opts:["The patient has become afebrile for at least 48 hours", "The organism has been isolated and identified", "The broadest available agent has been started intravenously", "Prophylaxis has failed and infection has now developed"], a:1, r:"Definitive therapy follows isolation and identification of the organism. (Sec. XI)"},
      {q:"Why is monotherapy preferred in definitive therapy?", lvl:1, opts:["To decrease the risk of toxicity", "To reduce the cost of the hospital admission", "Because two agents are always mutually antagonistic", "Because the laboratory cannot test more than one drug"], a:0, r:"Monotherapy is preferred to decrease the risk of toxicity. (Sec. XI)"},
      {q:"What is the name for narrowing a broad empiric regimen?", lvl:1, opts:["Synergism, also called potentiation of killing", "Suppression, also called secondary prophylaxis", "Streamlining, also called de-escalation", "Induction, also called constitutive expression"], a:2, r:"**Streamlining or de-escalation.** {MK} (Sec. XI)"},
      {q:"In which patients is suppressive therapy most common?", lvl:1, opts:["Healthy adults recovering from a community pneumonia", "Children receiving routine childhood immunizations", "Patients with AIDS and patients post-transplant", "Surgical patients during the first 24 postoperative hours"], a:2, r:"Most common in patients with AIDS and post-transplant patients. (Sec. XI)"},
      {q:"When is suppressive therapy discontinued?", lvl:1, opts:["If the patient's immune system improves", "At exactly 24 hours after the last fever spike", "Once the first negative blood culture is reported", "It is never discontinued under any circumstances"], a:0, r:"It is eventually discontinued if the patient's immune system improves. (Sec. XI)"},
      {q:"In appendicitis, what is the antimicrobial given to prevent?", lvl:1, opts:["Rupture of the appendix, and not infection", "Both rupture and the subsequent peritoneal soiling", "Neither, since prophylaxis has no role in appendicitis", "Infection, and not rupture of the appendix"], a:3, r:"Give an antimicrobial to prevent infection, not to prevent rupture. {MK} (Sec. VII)"},
      {q:"What is the drug of choice for a ruptured appendix?", lvl:1, opts:["Cefazolin, which is the first generation standard", "Vancomycin, because of the risk of resistant cocci", "Cefoxitin, because anaerobes are now present", "Ciprofloxacin, given 120 minutes before incision"], a:2, r:"Ruptured appendix: cefoxitin, because the microbes differ once anaerobes are present. {MK} (Sec. VII)"},
      {q:"What is the drug of choice for a congestive appendix?", lvl:1, opts:["Cefoxitin, which is reserved for the ruptured appendix", "Metronidazole given alone without any other agent", "Vancomycin infused slowly over at least two hours", "Cefazolin"], a:3, r:"Congestive appendix: cefazolin. (Sec. VII)"},
      {q:"What does SENIC stand for?", lvl:1, opts:["The surgical evaluation of new infection control measures", "The standard examination of nosocomial infective carriage", "The study of the efficacy of Nosocomial Infection Control", "The systematic enquiry into nosocomial infection costs"], a:2, r:"SENIC is the study of the efficacy of Nosocomial Infection Control. (Sec. VII)"},
      {q:"Which is a SENIC risk factor for postoperative wound infection?", lvl:1, opts:["Operations performed under regional rather than general anesthesia", "Operations performed during the evening or night shift", "Operations performed on a patient over the age of sixty-five", "Operations lasting more than two hours"], a:3, r:"The four are abdominal operations, operations over 2 hours, contaminated or dirty wounds, and at least three medical diagnoses. {MK} (Sec. VII)"},
      {q:"Which SENIC factor concerns the patient rather than the operation?", lvl:1, opts:["At least three medical diagnoses", "Operations on the abdomen rather than elsewhere", "Contaminated or dirty wound classification at surgery", "Operations lasting longer than two hours in total"], a:0, r:"**At least three medical diagnoses.** (Sec. VII)"},
      {q:"How many SENIC risk factors indicate prophylaxis in a clean procedure?", lvl:1, opts:["At least two of the four factors", "All four of the factors without exception", "Only one factor is enough to indicate prophylaxis", "Three factors, with the fourth being optional"], a:0, r:"Patients with **at least two SENIC risk factors** undergoing clean procedures should receive prophylaxis. (Sec. VII)"},
      {q:"Which pathogens are common at the incision site of clean surgery?", lvl:1, opts:["Enterococcus species together with the Gram-negative rods", "Bacteroides and Clostridium species from the colonic flora", "Pseudomonas aeruginosa and Acinetobacter baumannii", "Staphylococci, S. aureus and coagulase negative staphylococci"], a:3, r:"Clean surgery: staphylococci, S. aureus, coagulase negative staph. (Sec. VII)"},
      {q:"Which pathogens are common in clean contaminated surgery?", lvl:1, opts:["Staphylococci, Enterococcus species and Gram-negative rods", "Coagulase negative staphylococci and S. aureus only", "Obligate anaerobes exclusively, chiefly Bacteroides species", "Atypical organisms such as Mycoplasma and Chlamydia"], a:0, r:"**Clean contaminated: staphylococci, Enterococcus spp., Gram-negative rods.** (Sec. VII)"},
      {q:"For which procedures is cefazolin the prophylactic agent of choice?", lvl:1, opts:["Head and neck, gastroduodenal, biliary, gynecologic and clean procedures", "Colorectal procedures where anaerobic coverage is essential", "Procedures in patients who are already colonized with resistant organisms", "Procedures expected to last considerably longer than four hours"], a:0, r:"Head and neck, gastroduodenal, biliary tract, gynecologic and clean procedures. {MK} (Sec. VII)"},
      {q:"When should cefazolin be given before an operation?", lvl:1, opts:["One hundred and twenty minutes before the incision", "Immediately after the skin incision has been made", "Thirty to sixty minutes before the incision", "At the moment the surgical procedure is completed"], a:2, r:"`30 to 60 minutes` before starting the operation. {MK} (Sec. VII)"},
      {q:"When should vancomycin be given before an operation?", lvl:1, opts:["Thirty to sixty minutes before the incision is made", "One hundred and twenty minutes before the incision", "At the same moment the incision is being made", "Immediately after the operation has been completed"], a:1, r:"`120 minutes` for **vancomycin and ciprofloxacin**. (Sec. VII)"},
      {q:"What happens if vancomycin is given abruptly?", lvl:1, opts:["Gray baby syndrome from impaired glucuronidation", "Kernicterus from displacement of bilirubin", "Red Man Syndrome", "Tooth enamel dysplasia in a growing patient"], a:2, r:"If vancomycin is given abruptly it would cause Red Man Syndrome. {MK} (Sec. VII)"},
      {q:"When is a repeat intraoperative prophylactic dose unnecessary?", lvl:1, opts:["If the surgery is less than two hours long", "If the patient has received any dose preoperatively", "If the wound is classified as clean contaminated", "If the agent chosen was a cephalosporin"], a:0, r:"If surgery is less than 2 hours, no need to repeat the dose. (Sec. VII)"},
      {q:"How long may prophylactic agents be continued after a procedure?", lvl:1, opts:["No longer than seventy-two hours after the end of the procedure", "Until the surgical drains have all been removed from the wound", "Until the patient has been afebrile for seven to ten days", "No longer than twenty-four hours after the end of the procedure"], a:3, r:"Stop at the end of the procedure, or **no longer than `24 hours` after**. (Sec. VII)"},
      {q:"What is said about prophylaxis after delayed sternal or abdominal closure?", lvl:1, opts:["It should always be continued for exactly seven full days", "It should be stopped immediately once the chest is closed", "It is contraindicated because of the resistance it generates", "The optimal duration is not well defined in adults or children"], a:3, r:"The optimal duration is not well defined in adults or children. (Sec. VII)"},
      {q:"What is given for leptospirosis prophylaxis?", lvl:1, opts:["Doxycycline", "Amoxicillin as a single oral dose before exposure", "Cefazolin given within sixty minutes of exposure", "Rifampin for four months after the exposure"], a:0, r:"**Leptospirosis: give doxycycline.** (Sec. VIII)"},
      {q:"What is the drug of choice for infective endocarditis prophylaxis?", lvl:1, opts:["Intravenous vancomycin infused over two hours", "Oral doxycycline continued for a full seven days", "Intramuscular benzathine penicillin given monthly", "A single dose of oral amoxicillin"], a:3, r:"**Single dose of oral amoxicillin**, `30 minutes to 1 hour` before or `2 hours` after the procedure. {MK} (Sec. VIII)"},
      {q:"Which is an alternative for endocarditis prophylaxis?", lvl:1, opts:["Intravenous vancomycin combined with low dose gentamicin", "Oral metronidazole given for the five days after the procedure", "Oral trimethoprim-sulfamethoxazole given twice daily for a whole week", "Intravenous ampicillin or ceftriaxone, or a macrolide or clindamycin"], a:3, r:"Alternatives are IV ampicillin or ceftriaxone, or a macrolide or clindamycin. (Sec. VIII)"},
      {q:"What distinguishes post-exposure from pre-exposure prophylaxis?", lvl:1, opts:["Post-exposure uses oral agents and pre-exposure uses parenteral ones", "Post-exposure applies only to surgery and pre-exposure only to medicine", "There is no difference, since the two terms mean the same thing", "Post-exposure follows an exposure, pre-exposure precedes a high risk"], a:3, r:"Post-exposure prevents the infection after an **exposure**, pre-exposure covers a **high risk of developing a disease**. (Sec. VIII)"},
      {q:"What is preemptive therapy a substitute for?", lvl:1, opts:["Universal prophylaxis, serving as early targeted therapy", "Definitive therapy once the organism has been identified", "Suppressive therapy in the post-transplant population", "Surgical prophylaxis in a contaminated abdominal case"], a:0, r:"It is a **substitute for universal prophylaxis** and early targeted therapy in high-risk patients. (Sec. IX)"},
      {q:"What is the regimen for latent tuberculosis infection?", lvl:1, opts:["Rifampin for four months or isoniazid for nine months", "Rifampin, isoniazid, pyrazinamide and ethambutol together", "A single dose of oral amoxicillin before any procedure", "Doxycycline continued for the duration of the exposure"], a:0, r:"Rifampin 4 months or isoniazid 9 months. {MK} (Sec. IX)"},
      {q:"What is the principle behind preemptive therapy?", lvl:1, opts:["Therapy after symptoms shortens the total duration of illness", "Therapy before symptoms aborts impending disease, for a defined duration", "Therapy given indefinitely will prevent any relapse from ever occurring", "Therapy should always wait until the culture has been reported"], a:1, r:"Delivery of therapy prior to development of symptoms aborts impending disease, for a **short and defined duration**. (Sec. IX)"},
      {q:"What do the RIPE drugs stand for?", lvl:1, opts:["Rifampin, imipenem, penicillin and erythromycin", "Rifampin, isoniazid, pyrazinamide and ethambutol", "Rifabutin, isoniazid, piperacillin and ethionamide", "Rifampin, isoniazid, prednisone and ethambutol"], a:1, r:"RIPE: rifampin, isoniazid, pyrazinamide, ethambutol. {MK} (Sec. X)"},
      {q:"Which test is the gold standard for identifying the infective agent in a urinary tract infection?", lvl:1, opts:["Urine nitrite measured on the dipstick", "Urine leukocyte esterase on the dipstick", "Urine culture", "Complete blood count with a differential"], a:2, r:"**Urine culture is the gold standard** for identifying the infective agent in UTI. {MK} (Sec. X)"},
      {q:"When is empiric therapy indicated despite the absence of an organism?", lvl:1, opts:["Whenever the patient asks for an antibiotic at the consultation", "Whenever the total white cell count rises above the upper limit of the normal range", "When there is significant risk of severe morbidity, and for public health reasons", "Only when the culture has already been reported as negative"], a:2, r:"Indicated when there is significant risk of severe morbidity and **for public health reasons**. (Sec. X)"},
      {q:"Which step comes first in the approach to empiric therapy?", lvl:1, opts:["Formulate a clinical diagnosis of microbial infection", "Institute treatment based on the available information", "Obtain specimens for laboratory examination promptly", "Formulate the microbiologic diagnosis from the clinical picture"], a:0, r:"The order is clinical diagnosis, specimens, microbiologic diagnosis, necessity, treatment. (Sec. X)"},
      {q:"In which three situations is a drug combination used?", lvl:1, opts:["Renal impairment, hepatic impairment and the presence of pregnancy", "Emergency situations, delaying resistance and mixed infections", "Outpatient care, inpatient care and intensive care", "Pediatric, adult and geriatric patient groups"], a:1, r:"Emergency situations, delaying resistance, mixed infections. {MK} (Sec. XIII)"},
      {q:"What combination is given for neonatal meningitis?", lvl:1, opts:["Vancomycin plus low dose gentamicin for synergy", "Cefazolin plus metronidazole for anaerobic coverage", "Flucytosine plus amphotericin B for fungal coverage", "Ampicillin plus cefotaxime, or high dose ceftriaxone"], a:3, r:"**Ampicillin plus cefotaxime, or high dose ceftriaxone**, to cover both Gram-positive and Gram-negative organisms. (Sec. XIII)"},
      {q:"Why is combined therapy especially important in tuberculosis?", lvl:1, opts:["Single agents cannot reach the tuberculous cavity at all", "The organism requires two separate activating enzymes", "Rapid emergence of resistance impairs the chances for cure", "Monotherapy is forbidden by the national formulary"], a:2, r:"Combined therapy is valid when rapid emergence of resistance impairs the chances for cure. (Sec. XIII)"},
      {q:"Why must metronidazole be added to cefazolin in a ruptured appendicitis?", lvl:1, opts:["Cefazolin is inactivated by the pus in the abdomen", "Metronidazole increases the uptake of the cephalosporin", "Metronidazole prevents the Red Man Syndrome reaction", "Cefazolin has no coverage for anaerobic bacteria"], a:3, r:"**Cefazolin has no coverage for anaerobic bacteria**, and a ruptured appendix brings anaerobes. {MK} (Sec. XIII)"},
      {q:"Which is a stated rationale for combination antimicrobial therapy?", lvl:1, opts:["To decrease dose-related toxicity by using reduced doses of components", "To allow the hospital pharmacy to dispense from a single blister pack", "To shorten the length of the patient's hospital admission", "To avoid the need for any microbiological specimen at all"], a:0, r:"The five are broad empiric cover, polymicrobial infection, less resistance, less dose-related toxicity, enhanced killing. (Sec. XIII)"},
      {q:"Which combination is used for Cryptococcus neoformans?", lvl:1, opts:["Atovaquone-proguanil in fixed combination", "A fluoroquinolone plus amoxicillin-clavulanate", "Flucytosine and amphotericin B", "Ampicillin plus low dose gentamicin for synergy"], a:2, r:"**Flucytosine and amphotericin B.** (Sec. XIII)"},
      {q:"Which combination is used empirically for febrile neutropenia?", lvl:1, opts:["Flucytosine together with amphotericin B", "A fluoroquinolone plus amoxicillin-clavulanate", "Artemether-lumefantrine in fixed combination", "Rifampin, isoniazid, pyrazinamide and ethambutol"], a:1, r:"**Fluoroquinolone plus amoxicillin-clavulanate.** (Sec. XIII)"},
      {q:"Which antimalarial fixed combinations are named?", lvl:1, opts:["Flucytosine-amphotericin and piperacillin-tazobactam", "Trimethoprim-sulfamethoxazole and amoxicillin-clavulanate", "Atovaquone-proguanil and artemether-lumefantrine", "Ampicillin-cefotaxime and vancomycin-gentamicin"], a:2, r:"**Atovaquone-proguanil and artemether-lumefantrine.** (Sec. XIII)"},
      {q:"How is synergism quantified?", lvl:1, opts:["A fourfold or greater reduction in the MIC or MBC of each drug", "A doubling of the peak serum concentration of either of the drugs", "A halving of the time each drug remains above the MIC", "A tenfold rise in the area under the concentration curve"], a:0, r:"Marked by a fourfold or greater reduction in the MIC or MBC of each drug in combination. {MK} (Sec. XIV)"},
      {q:"Which pathway does sequential blockade interrupt?", lvl:1, opts:["The cross-linking of peptidoglycan in the cell wall", "The assembly of the bacterial ribosomal subunits", "The formation of tetrahydrofolic acid", "The supercoiling of bacterial DNA by the gyrase"], a:2, r:"TMP-SMZ blocks different steps in the formation of **tetrahydrofolic acid**. {MK} (Sec. XIV)"},
      {q:"Which enzyme do the sulfonamides block?", lvl:1, opts:["Dihydrofolate reductase, the next enzyme in the pathway", "Dihydropteroate synthase", "Transpeptidase within the bacterial cell wall", "DNA gyrase within the bacterial chromosome"], a:1, r:"**Sulfonamides block dihydropteroate synthase.** {MK} (Sec. XIV)"},
      {q:"Which agents inhibit the penicillinases?", lvl:1, opts:["Probenecid, allopurinol and cimetidine together", "Gentamicin, amikacin and tobramycin together", "Imipenem, cefoxitin and ampicillin together", "Clavulanic acid, sulbactam and tazobactam"], a:3, r:"**Clavulanic acid, sulbactam and tazobactam inhibit penicillinases.** {MK} (Sec. XIV)"},
      {q:"How does ampicillin increase gentamicin's effect?", lvl:1, opts:["By inhibiting the cell wall it increases permeability to the aminoglycoside", "By inhibiting the same ribosomal subunit from the opposite side", "By blocking the enzyme that would otherwise destroy gentamicin", "By slowing renal elimination so that the gentamicin level remains higher"], a:0, r:"**Enhanced drug uptake**: cell wall-inhibiting agents increase permeability to aminoglycosides. {MK} (Sec. XIV)"},
      {q:"What does antagonism mean?", lvl:1, opts:["The combined effect is significantly greater than would be expected from each", "The two drugs have no interaction of any kind with each other", "The combined effect is significantly less than expected, so efficacy falls", "One drug raises the serum concentration of the other substantially"], a:2, r:"Antagonism: combined effects significantly less than expected. Efficacy is reduced. (Sec. XV)"},
      {q:"Why do bacteriostatic agents antagonize cell wall-active agents?", lvl:1, opts:["Cell wall-active agents require bacteria to be actively growing and dividing", "Bacteriostatic agents destroy the cell wall agent enzymatically", "Bacteriostatic agents prevent the cell wall agent from being properly absorbed", "Bacteriostatic agents raise the pH at the site of the infection"], a:0, r:"Cidal cell wall agents require actively growing and dividing bacteria, which a static agent prevents. {MK} (Sec. XV)"},
      {q:"Which organisms possess inducible beta-lactamases?", lvl:1, opts:["Staphylococcus aureus together with the coagulase negative staphylococci", "Enterobacter, P. aeruginosa, Serratia marcescens and Citrobacter freundii", "Bacteroides fragilis and the clostridial anaerobic species", "Streptococcus pneumoniae and the viridans streptococci"], a:1, r:"Enterobacter species, P. aeruginosa, Serratia marcescens, Citrobacter freundii. (Sec. XV)"},
      {q:"Which agents are potent inducers of beta-lactamase production?", lvl:1, opts:["Clavulanic acid, sulbactam and tazobactam", "Imipenem, cefoxitin and ampicillin", "Gentamicin, amikacin and tobramycin", "Vancomycin, daptomycin and linezolid"], a:1, r:"**Imipenem, cefoxitin and ampicillin are potent inducers.** (Sec. XV)"},
      {q:"Which beta-lactam is named as the hydrolyzable partner in that antagonism?", lvl:1, opts:["Piperacillin", "Cefazolin given as surgical prophylaxis", "Ceftriaxone given in a high meningitic dose", "Aztreonam given for a Gram-negative bacillus"], a:0, r:"Combining an inducer with an intrinsically active but hydrolyzable beta-lactam such as piperacillin may produce antagonism. (Sec. XV)"},
      {q:"Which is a host factor in the choice of agent?", lvl:1, opts:["Impaired elimination or detoxification of the drug", "The ability of the drug to reach the site of infection", "Pathogen susceptibility testing in the laboratory", "Drug synergism, antagonism and postantibiotic effects"], a:0, r:"Host factors: comorbidities, prior adverse effects, **impaired elimination**, age, pregnancy, exposure. (Sec. XVI)"},
      {q:"What must be avoided when choosing a drug for a neonate?", lvl:1, opts:["A drug that is eliminated by the renal route", "A drug given by the intravenous rather than oral route", "A drug with a prolonged postantibiotic effect", "A drug that carries a high risk for kernicterus"], a:3, r:"In a neonate, choose a drug that would **not cause a high risk for kernicterus**. (Sec. XVI)"},
      {q:"Which drug is named as a teratogen in the host factors list?", lvl:1, opts:["Azithromycin, which is the safest in pregnancy", "Cefazolin, the standard prophylactic cephalosporin", "Doxycycline", "Amoxicillin, used for endocarditis prophylaxis"], a:2, r:"Doxycycline is a teratogen and may cause congenital abnormalities. (Sec. XVI)"},
      {q:"Which agents penetrate the blood brain barrier poorly?", lvl:1, opts:["Agents that are lipid soluble at physiological pH", "Agents that are polar at physiological pH", "Agents that are eliminated chiefly by the liver", "Agents that are given by continuous infusion"], a:1, r:"Agents that are polar at physiological pH generally penetrate poorly. (Sec. XVII)"},
      {q:"Why can cefuroxime not be used for meningitis?", lvl:1, opts:["It cannot cross the blood brain barrier adequately", "It is inactivated by the cerebrospinal fluid itself", "It has no activity against any meningeal pathogen", "It is contraindicated in patients under five years old"], a:0, r:"It cannot cross the blood brain barrier. (Sec. XVII)"},
      {q:"Which is a pharmacodynamic factor?", lvl:1, opts:["Kinetics of absorption and distribution", "Presence of multidrug transporters", "The age of the patient being treated", "Pathogen susceptibility testing"], a:3, r:"Pharmacodynamic factors: **susceptibility testing**, cidal against static activity, synergism and antagonism and postantibiotic effects. (Sec. XVII)"},
      {q:"What is the MIC?", lvl:1, opts:["The highest concentration of drug measured in the blood after a dose", "The area under the concentration-time curve over a 24 hour period", "The percentage of the day that the drug stays above a threshold", "The lowest concentration that completely inhibits growth in vitro"], a:3, r:"MIC is the **primary measure of antibiotic activity**, the lowest concentration that completely inhibits growth in vitro. {MK} (Sec. XVIII)"},
      {q:"What does the AUC measure?", lvl:1, opts:["Only the highest concentration that is reached after a single dose", "Only the time the drug concentration stays above the MIC", "Both the extent of drug absorbed and its persistence in the body", "Only the fraction of drug eliminated by the renal route"], a:2, r:"AUC measures both the extent of the drug absorbed and its persistence, and is the most reliable reflection of the extent of absorption. (Sec. XVIII)"},
      {q:"When does Cmax usually occur?", lvl:1, opts:["Exactly twenty-four hours after the very first dose is administered", "Only after the drug has reached steady state over several days", "Within a few hours of a dose, and almost immediately after an IV dose", "At the same moment the concentration falls below the MIC"], a:2, r:"**Within a few hours** after a dose, and almost immediately after an IV dose. (Sec. XVIII)"},
      {q:"Which agent appears in the bactericidal column?", lvl:1, opts:["Vancomycin", "Chloramphenicol, which is in the bacteriostatic column", "Clindamycin, which is in the bacteriostatic column", "Tigecycline, which is in the bacteriostatic column"], a:0, r:"Vancomycin is bactericidal. (Sec. XIX)"},
      {q:"Which agent appears in the bacteriostatic column?", lvl:1, opts:["Nitrofurantoin", "Daptomycin, which is in the bactericidal column", "Pyrazinamide, which is in the bactericidal column", "Metronidazole, which is in the bactericidal column"], a:0, r:"Nitrofurantoin is bacteriostatic. (Sec. XIX)"},
      {q:"What is Doc's mnemonic for the cell wall inhibitors?", lvl:1, opts:["MM, membrane and metabolic", "SS, static and synthesis", "CC, cidal and cell wall", "PP, protein and peptide"], a:2, r:"**CC, cidal and cell wall.** (Sec. XIX)"},
      {q:"Which classes are given as static in the rule of thumb?", lvl:1, opts:["The cell wall inhibitors together with the polypeptides", "The carbapenems and the aminoglycosides", "The nitroimidazoles and the glycopeptides", "The protein synthesis inhibitors and the quinolones"], a:3, r:"Static are the protein synthesis inhibitors as well as the quinolones. (Sec. XIX)"},
      {q:"Why is the cidal and static classification described as not absolute?", lvl:1, opts:["Depending on the organism, a cidal drug may become bacteriostatic", "Because laboratories use different media for the two measurements", "Because the classification was abandoned by the WHO years ago", "Because every drug behaves identically against every organism"], a:0, r:"In some drugs classified as bactericidal, depending on the organism they may become bacteriostatic. (Sec. XIX)"},
      {q:"Which agents kill in a concentration-dependent way?", lvl:1, opts:["Beta lactams and vancomycin together", "Aminoglycosides and quinolones", "Macrolides and the oxazolidinone linezolid", "Sulfonamides and trimethoprim together"], a:1, r:"**Concentration-dependent killing: aminoglycosides, quinolones.** {MK} (Sec. XIX)"},
      {q:"Which agents kill in a time-dependent way?", lvl:1, opts:["Beta lactams and vancomycin", "Aminoglycosides and the quinolones", "Rifampin and isoniazid together", "Metronidazole and tinidazole together"], a:0, r:"**Time-dependent killing: beta lactams, vancomycin.** {MK} (Sec. XIX)"},
      {q:"What are concentration-dependent antibiotics dependent on?", lvl:1, opts:["The frequency of administration, and not the dose", "Neither the dose nor the frequency, only the duration", "The route of administration chosen for that patient", "The dose, and not the frequency of administration"], a:3, r:"**Dependent on the DOSE, not the frequency.** {MK} (Sec. XX)"},
      {q:"How long does the postantibiotic effect of a concentration-dependent agent last?", lvl:1, opts:["Twenty-four to forty-eight hours after removal", "Ten to fifteen minutes after removal of the drug", "Seven to ten days after the course has finished", "Two to six hours after the antibiotic is removed"], a:3, r:"The inhibitory killing effect may last `2 to 6 hours`. (Sec. XX)"},
      {q:"In which agents has concentration-dependent killing been seen?", lvl:1, opts:["Agents which inhibit cell wall synthesis exclusively", "Agents which disrupt the cytoplasmic membrane directly", "Agents which block folate synthesis at two sequential steps of it", "Agents which inhibit protein synthesis or nucleic acid synthesis"], a:3, r:"Seen in agents which inhibit protein synthesis or nucleic acid synthesis. (Sec. XX)"},
      {q:"Comparing once daily with every 8 hours, which gives the higher Cmax over MIC?", lvl:1, opts:["Every eight hours, since there are three peaks", "Once daily dosing", "Both regimens give an identical peak over MIC", "Neither, since the peak does not depend on dosing"], a:1, r:"**Once daily dosing**, which is why an aminoglycoside can be given once daily. {MK} (Sec. XX)"},
      {q:"How do time-dependent agents kill?", lvl:1, opts:["Only while the concentration at the site is higher than the MIC", "Only when the peak concentration exceeds ten times the MIC", "Only after the postantibiotic effect has worn off completely", "Only when combined with a concentration-dependent agent"], a:0, r:"They kill only when the concentration at the site is higher than the MIC. {MK} (Sec. XXI)"},
      {q:"Above what multiple of the MIC is the additional killing only modest?", lvl:1, opts:["Four times the MIC", "Ten times the MIC at the bacterial site", "Twice the MIC at the bacterial site", "Twenty times the MIC at the bacterial site"], a:0, r:"Once the concentration is more than 4 times the MIC, the additional killing is only modest. {MK} (Sec. XXI)"},
      {q:"Why must time-dependent agents be given frequently?", lvl:1, opts:["They are eliminated only by hepatic metabolism", "They are absorbed poorly when given by mouth", "They induce beta-lactamase at low concentrations", "They have very short or no postantibiotic effect"], a:3, r:"They have **very short or no postantibiotic effect**, especially for Gram-negative organisms. (Sec. XXI)"},
      {q:"Which is a way to increase T above MIC?", lvl:1, opts:["Increasing the interval between each of the individual doses given", "Switching from the intravenous to the intramuscular route", "Combining the drug with a bacteriostatic second agent", "Increasing the duration of infusion or giving a continuous infusion"], a:3, r:"Raise the dose, raise the frequency, improve the pharmacokinetic profile, lengthen or continue the infusion, or use probenecid. {MK} (Sec. XXI)"},
      {q:"Which drug interferes with elimination to increase T above MIC?", lvl:1, opts:["Clavulanic acid combined with amoxicillin", "Tazobactam combined with piperacillin", "Probenecid", "Cisplatin given with an aminoglycoside"], a:2, r:"Use another drug, probenecid, that interferes with elimination. (Sec. XXI)"},
      {q:"Over how long can vancomycin be infused?", lvl:1, opts:["Thirty minutes, as for ampicillin", "Two hours", "Ten minutes as a rapid intravenous push", "Twenty-four hours as a continuous infusion"], a:1, r:"Vancomycin can be infused for 2 hours, ampicillin for 30 minutes. (Sec. XXI)"},
      {q:"Which parameter predicts the efficacy of time-dependent antibiotics?", lvl:1, opts:["Peak over MIC, that is Cmax over MIC", "AUC over MIC ratio over twenty-four hours", "All three parameters apply equally well", "Time above the MIC"], a:3, r:"**T above MIC** predicts the efficacy of time-dependent antibiotics. {MK} (Sec. XXI, XXII)"},
      {q:"How is T above MIC defined?", lvl:1, opts:["The cumulative percentage of a 24 hour period above the MIC", "The peak concentration divided by the MIC of the organism", "The area under the curve over 24 hours divided by the MIC", "The interval between successive doses of the antibiotic"], a:0, r:"The cumulative percentage of time over a 24 hour period that the drug concentration exceeds the MIC. (Sec. XXII)"},
      {q:"What is the postantibiotic effect?", lvl:1, opts:["Persistent suppression of the host immune response after therapy", "Persistent suppression of bacterial growth after limited exposure", "The delay before an oral antibiotic reaches its peak level", "The time taken for the drug to be fully eliminated renally"], a:1, r:"Persistent suppression of bacterial growth after limited exposure to an antimicrobial agent. {MK} (Sec. XXIII)"},
      {q:"What does the postantibiotic effect reflect?", lvl:1, opts:["The time required for the drug to be cleared from the serum", "The time required for the host to mount an antibody response", "The time required for resistance mutations to be selected", "The time required for bacteria to return to logarithmic growth"], a:3, r:"It reflects the time required for bacteria to return to logarithmic growth. (Sec. XXIII)"},
      {q:"Which is a reason for the postantibiotic effect?", lvl:1, opts:["Permanent destruction of the bacterial chromosome by the drug", "Persistence of the drug at a binding site or in the periplasmic space", "Complete elimination of the organism from the infected tissue", "Induction of a host antibody that continues to kill off the bacteria"], a:1, r:"The three are slow recovery after reversible non-lethal damage, persistence of the drug at a binding site or within the periplasmic space, and the need to synthesize new enzymes. (Sec. XXIII)"},
      {q:"Against Gram-negative bacilli, which agents have significant postantibiotic effects?", lvl:1, opts:["Cephalosporins together with the other cell wall active agents", "Sulfonamides and trimethoprim used in combination", "Vancomycin and the other glycopeptide agents", "Carbapenems and agents that inhibit protein or DNA synthesis"], a:3, r:"Limited to carbapenems and agents that inhibit protein or DNA synthesis. (Sec. XXIII)"},
      {q:"Why is azithromycin given once daily?", lvl:1, opts:["It is eliminated entirely by the renal route", "It is a time-dependent agent with a long half-life", "It has a postantibiotic effect", "It cannot be absorbed if given more than once a day"], a:2, r:"Azithromycin is given once daily because it has a postantibiotic effect. (Sec. XXIII)"},
      {q:"How frequently is co-amoxiclav given, and why?", lvl:1, opts:["Once daily, because it has a prolonged postantibiotic effect", "Once weekly, because its tissue persistence is very long", "Every eight hours or twice daily, because it is time-dependent", "Only as a single dose, because it is used in prophylaxis"], a:2, r:"Q8 or bid, because it is time-dependent. (Sec. XXIII)"},
      {q:"Which agent appears in the Gram-negative column of the postantibiotic effect table?", lvl:1, opts:["Daptomycin, which is in the Gram-positive column", "Oxazolidinones, which are in the Gram-positive column", "Rifampin", "Penicillin, which is in the Gram-positive column"], a:2, r:"The Gram-negative column holds aminoglycosides, carbapenems, chloramphenicol, quinolones, rifampin, tetracyclines, tigecycline. (Sec. XXIII)"},
      {q:"When is the intravenous route preferred?", lvl:1, opts:["For every patient who has been admitted to hospital", "For any patient who would prefer not to swallow tablets or capsules", "For drugs that are completely absorbed when given by mouth", "For critically ill patients and those with meningitis or endocarditis"], a:3, r:"For the **critically ill**, for meningitis or endocarditis, for impaired oral absorption, and for drugs poorly absorbed orally. (Sec. XXIV)"},
      {q:"Which drug has the same bioavailability orally and parenterally?", lvl:1, opts:["Vancomycin, which must always be given intravenously", "Cefazolin, which is used only by the parenteral route", "Metronidazole, alongside tetracycline and the quinolones", "Amphotericin B, which is given only by slow infusion"], a:2, r:"**Tetracycline, trimethoprim, sulfamethoxazole, metronidazole, quinolone, rifampicin.** (Sec. XXIV)"},
      {q:"If bioavailability is equal, which route should be chosen?", lvl:1, opts:["Intravenous, since the onset of action is always faster", "Per orem, since there is less pain for the same efficacy", "Intramuscular, since absorption is more predictable there", "Either one, since the choice makes no difference at all"], a:1, r:"If the same bioavailability, choose per orem: less pain with the same efficacy. (Sec. XXIV)"},
      {q:"Which agent is eliminated by the hepatic route?", lvl:1, opts:["Vancomycin, which is eliminated by the kidney", "Rifampin, alongside isoniazid and erythromycin", "Fluconazole, which is eliminated by the kidney", "Aminoglycosides, which are eliminated renally"], a:1, r:"Hepatic: amphotericin B, ampicillin, cefoperazone, chloramphenicol, clindamycin, erythromycin, isoniazid, most azoles except fluconazole, nafcillin, **rifampin**. (Sec. XXIV)"},
      {q:"Which tetracycline is the exception to renal elimination?", lvl:1, opts:["Tigecycline, which is a glycylcycline derivative", "Minocycline, which is given only by mouth", "Doxycycline", "Tetracycline itself, which is hepatically cleared"], a:2, r:"Renal elimination includes **tetracycline except doxycycline**. (Sec. XXIV)"},
      {q:"Which cephalosporin does not require renal dose adjustment?", lvl:1, opts:["Ceftazidime, used against Pseudomonas species", "Cefepime, a fourth generation cephalosporin", "Ceftriaxone", "Cefazolin, used for surgical prophylaxis"], a:2, r:"All cephalosporins require renal dose adjustments except ceftriaxone. {MK} (Sec. XXIV)"},
      {q:"What harm does tetracycline cause in pregnancy?", lvl:1, opts:["Kernicterus by displacing the bilirubin from albumin", "Gray baby syndrome from impaired glucuronidation", "Cartilage damage in the growing long bones only", "Tooth enamel dysplasia and inhibition of bone growth"], a:3, r:"Tetracycline: tooth enamel dysplasia and inhibition of bone growth. {MK} (Sec. XXV)"},
      {q:"How do sulfonamides cause kernicterus?", lvl:1, opts:["They inhibit the glucuronidation of bilirubin", "They increase the production of bilirubin from heme", "They prevent the excretion of bilirubin into the bile", "They displace bilirubin from albumin"], a:3, r:"Sulfonamides displace bilirubin from albumin, leading to kernicterus in neonates. {MK} (Sec. XXV)"},
      {q:"Why does chloramphenicol cause gray baby syndrome?", lvl:1, opts:["Its metabolism is by glucuronidation, not yet developed in neonates", "It displaces bilirubin from its binding sites on albumin", "It is eliminated renally and the neonatal kidneys are still immature", "It chelates calcium in the growing bones and teeth"], a:0, r:"Its metabolism is through glucuronidation, which is not yet developed for neonates. {MK} (Sec. XXV)"},
      {q:"Why are fluoroquinolones avoided in pregnancy and small children?", lvl:1, opts:["They displace bilirubin and cause kernicterus", "They affect the growth of cartilage", "They are metabolized by immature glucuronidation", "They chelate calcium in the developing tooth enamel"], a:1, r:"Fluoroquinolones are not recommended in pregnancy or small children, affecting growth of cartilage. {MK} (Sec. XXV)"},
      {q:"Which antibacterial is safest in the pregnant patient?", lvl:1, opts:["Ciprofloxacin, a fluoroquinolone agent", "Tetracycline, which is widely available", "Amikacin, an aminoglycoside antibiotic", "Azithromycin"], a:3, r:"**Azithromycin.** The others appear on the contraindicated list. {MK} (Sec. XXV)"},
      {q:"What should be done for meningitis given the blood-brain barrier?", lvl:1, opts:["Give a high dose to ensure the required level of antimicrobial", "Give the smallest possible dose that is tolerated by the patient", "Give the drug only by the intramuscular route", "Avoid systemic therapy and use intrathecal drugs only"], a:0, r:"Meningitis: high dose to ensure the required level of antimicrobials. (Sec. XXVI)"},
      {q:"Which combination enhances nephrotoxicity and ototoxicity?", lvl:1, opts:["A macrolide with a benzodiazepine such as midazolam", "A sulfonamide given with trimethoprim in a fixed dose combination", "A cephalosporin with a beta-lactamase inhibitor", "An aminoglycoside with a loop diuretic, vancomycin or cisplatin"], a:3, r:"Aminoglycoside plus loop diuretic, vancomycin or cisplatin. {MK} (Sec. XXVII)"},
      {q:"Which drug does erythromycin interact with by inhibiting hepatic metabolism?", lvl:1, opts:["Rifampin, which is itself a powerful inducer of hepatic metabolism", "Probenecid, which interferes with renal elimination", "Cefazolin, which is not hepatically metabolized", "Warfarin, alongside phenytoin, theophylline and quinidine"], a:3, r:"Erythromycin inhibits hepatic metabolism of clozapine, lidocaine, loratadine, phenytoin, quinidine, sildenafil, theophylline and **warfarin**. (Sec. XXVII)"},
      {q:"Which drug increases the hepatic metabolism of other drugs?", lvl:1, opts:["Ketoconazole, which is an inhibitor of metabolism", "Erythromycin, which is an inhibitor of metabolism", "Rifampin", "Clarithromycin, which is an inhibitor of metabolism"], a:2, r:"Rifampin is the inducer: more metabolism, lower drug levels. {MK} (Sec. XXVII)"},
      {q:"Which macrolide does not appear to inhibit hepatic drug metabolism?", lvl:1, opts:["Erythromycin, which inhibits CYP3A4 strongly", "Clarithromycin, which inhibits CYP3A4 strongly", "All macrolides inhibit hepatic drug metabolism", "Azithromycin"], a:3, r:"Azithromycin does not appear to inhibit hepatic drug metabolism. (Sec. XXVII)"},
      {q:"Which enzyme do erythromycin and clarithromycin inhibit?", lvl:1, opts:["CYP2D6 within the hepatic microsomal system", "Dihydropteroate synthase in the folate pathway", "CYP3A4", "Dihydrofolate reductase in the folate pathway"], a:2, r:"They **inhibit CYP3A4 metabolism** of various drugs, and some macrolides inhibit P-glycoprotein. (Sec. XXVII)"},
      {q:"Which statin consequence follows a macrolide interaction?", lvl:1, opts:["Decreased blood levels with loss of lipid control", "Increased blood levels with a risk of rhabdomyolysis", "No change in blood levels but a higher risk of myalgia", "Complete inactivation of the statin in the circulation"], a:1, r:"Statins: increased blood levels, risk of rhabdomyolysis. (Sec. XXVII)"},
      {q:"What is the rule of thumb for duration of therapy?", lvl:1, opts:["Continue for 7 to 10 days after the patient has become afebrile", "Continue for exactly 14 days in every infection treated", "Stop as soon as the patient has been afebrile for a single day", "Continue until the next outpatient follow-up appointment"], a:0, r:"Continue therapy for `7 to 10 days` after the patient has become afebrile. {OT} (Sec. XXVIII)"},
      {q:"Which is a criterion for monitoring serum concentrations?", lvl:1, opts:["A small difference exists between therapeutic and toxic concentrations", "The drug happens to be available only in a parenteral formulation here", "The drug has an exceptionally wide therapeutic window", "The patient has already become afebrile on treatment"], a:0, r:"The five criteria include a small difference between therapeutic and toxic serum concentrations. (Sec. XXVIII)"},
      {q:"In which groups do adverse reactions occur with increased frequency?", lvl:1, opts:["Adolescents, pregnant women and patients with asthma", "Neonates, geriatric patients, renal failure patients and AIDS patients", "Patients on a single agent rather than a combination", "Patients who are being treated as outpatients rather than as inpatients"], a:1, r:"Neonates, geriatric patients, renal failure patients and AIDS patients. (Sec. XXVIII)"},
      {q:"Which local factor reduces antimicrobial susceptibility?", lvl:1, opts:["High pH, alongside low protein concentrations and aerobic conditions", "A normal body temperature maintained throughout the illness", "Low pH, alongside high protein concentrations and anaerobic conditions", "The presence of an indwelling intravenous catheter line"], a:2, r:"Local factors: **low pH, high protein concentrations, anaerobic conditions**. (Sec. XXIX)"},
      {q:"Through what do most drugs enter a Gram-negative bacterium?", lvl:1, opts:["Efflux pumps working in the reverse direction", "Porin channels within the outer membrane", "The peptidoglycan layer by simple diffusion", "Specific receptor-mediated endocytosis vesicles"], a:1, r:"Most drugs enter through **porin channels**. {OT} (Sec. XXX)"},
      {q:"What is the consequence of absent or mutated porin channels?", lvl:1, opts:["The rate of drug entry slows, or entry is prevented altogether", "The drug is destroyed by a bacterial enzyme before it can act", "The drug binds its target with increased affinity", "The bacterium becomes more sensitive to the drug"], a:0, r:"It can slow the rate of drug entry or prevent entry altogether, reducing drug concentration at the target site. {OT} (Sec. XXX)"},
      {q:"Which efflux system is named in the trans?", lvl:1, opts:["Sodium-potassium exchange pumps in the membrane", "Voltage-gated calcium channels of the cell wall", "Glucose transporter proteins of the periplasm", "Major facilitator superfamily transporters"], a:3, r:"The five are multidrug and toxin extruder, **major facilitator superfamily transporters**, small multidrug resistance system, resistance nodulation division exporters and ABC transporters. (Sec. XXX)"},
      {q:"Which enzymes destroy or alter antibiotics?", lvl:1, opts:["Dihydropteroate synthase and dihydrofolate reductase", "DNA gyrase and topoisomerase IV of the bacterium", "Beta-lactamases and aminoglycoside-modifying enzymes", "Transpeptidase and the penicillin-binding proteins"], a:2, r:"Beta-lactamases and aminoglycoside-modifying enzymes. {MK} (Sec. XXX)"},
      {q:"What does alteration of target proteins produce?", lvl:1, opts:["Increased affinity of the drug for its target", "Reduced affinity of the drug for its target", "Complete destruction of the drug molecule itself", "Active export of the drug out of the bacterium"], a:1, r:"A change in amino acid composition and conformation, leading to **reduced affinity**. (Sec. XXX)"},
      {q:"By which mechanisms does resistance develop?", lvl:1, opts:["Acquiring genetic elements, mutation under pressure, or constitutive induction", "Only by spontaneous mutation of the chromosomal DNA", "Only by acquiring plasmids from neighbouring organisms", "Only by constitutive induction after exposure to a beta-lactam agent in vivo"], a:0, r:"Acquisition of genetic elements, mutation under antibiotic pressure, or constitutive induction. (Sec. XXX)"},
      {q:"Which protein can a resistance mutation affect?", lvl:1, opts:["Only the target protein and nothing else besides", "Only a transport protein within the outer membrane", "A protein important for drug activation or inactivation", "Only an enzyme of the host rather than of the organism"], a:2, r:"The target protein, **a transport protein**, a protein for drug activation or inactivation, or a regulatory gene or promoter. (Sec. XXXI)"},
      {q:"Which is listed as a misuse of antibiotics?", lvl:1, opts:["Treating a culture-proven bacterial pneumonia", "Giving surgical prophylaxis before an abdominal operation", "Treating latent tuberculosis with isoniazid for nine months", "Therapy of fever of unknown origin"], a:3, r:"The five misuses are nonresponsive infections, **fever of unknown origin**, improper dosage, reliance on chemotherapy alone, and lack of adequate bacteriologic information. {MK} (Sec. XXXI)"},
      {q:"Which misuse concerns the information behind the prescription?", lvl:1, opts:["Improper dosage of an otherwise correct agent", "Inappropriate reliance on chemotherapy alone", "Lack of adequate bacteriologic information", "Treatment of a genuinely nonresponsive infection"], a:2, r:"**Lack of adequate bacteriologic information.** (Sec. XXXI)"},
      {q:"Why does amikacin need serum level monitoring?", lvl:1, opts:["It does not penetrate the cerebrospinal fluid at any dose", "It is antagonized by every beta-lactam given alongside it", "It has a narrow therapeutic window with ototoxicity and nephrotoxicity", "It is rapidly metabolized by the liver into an entirely inactive form"], a:2, r:"Aminoglycosides have a **very tight margin** between the killing dose and the dose causing **ototoxicity and nephrotoxicity**. {MK} (Sec. XXXI)"},
      {q:"What must be done before starting antimicrobials in a septic immunocompromised patient?", lvl:1, opts:["Specimens must have been taken for laboratory tests and examination", "The organism must first be fully identified by the laboratory", "The antibacterial susceptibility results must already be available", "Antipyretics must first be given to reduce the body temperature"], a:0, r:"Do not start before **specimens have been taken**, but do not wait for the identification itself. (Sec. XXXI)"},
      {q:"Which pair is the synergistic bactericidal combination for enterococcal endocarditis?", lvl:1, opts:["Vancomycin plus high dose ceftriaxone", "Cefazolin plus metronidazole for anaerobes", "Ampicillin plus low dose gentamicin", "Flucytosine plus amphotericin B together"], a:2, r:"**Ampicillin plus low dose gentamicin** creates the bactericidal effect mandatory to cure endocarditis. {MK} (Sec. XXVIII)"},
      {q:"How is an elective laparoscopic cholecystectomy classified?", lvl:1, opts:["Clean, with no entry into a hollow viscus", "Contaminated, because of biliary spillage", "Dirty, because of the presence of infection", "Clean contaminated"], a:3, r:"An elective cholecystectomy is **clean-contaminated**, and the drug of choice is cefazolin. {OT} (Sec. XXVIII)"},
      {q:"Within what time must prophylactic antibiotics be completely infused?", lvl:1, opts:["Twenty-four hours before the incision", "Sixty minutes before the incision", "Immediately after the skin has been closed", "At any point during the surgical procedure"], a:1, r:"Completely infused within `60 minutes` before the incision, for maximum tissue concentration when the skin is cut. (Sec. XXVIII)"}
    ]},
    {key:"exam2", label:"Application and Analysis", items:[
      {q:"A patient with a febrile illness has no localizing signs and the clinician wants to start an antibiotic to be safe. Which misuse is this?", lvl:3, opts:["Improper dosage of an otherwise appropriate antibacterial agent", "Therapy of fever of unknown origin, one of the five named misuses", "Inappropriate reliance on chemotherapy alone without surgery", "Treatment of a genuinely nonresponsive established infection"], a:1, r:"**Therapy of fever of unknown origin** is listed among the misuses of antibiotics. (Sec. XXXI)"},
      {q:"An obligate anaerobe is isolated from an abscess and gentamicin is proposed. What is the problem?", lvl:3, opts:["The anaerobe produces an aminoglycoside-modifying enzyme in almost every case", "Gentamicin cannot cross the lipopolysaccharide outer membrane at all", "Aminoglycoside uptake needs oxygen-dependent transport, absent in anaerobes", "Gentamicin is a bacteriostatic agent and abscesses need a cidal one"], a:2, r:"Aminoglycosides are inactive against obligate anaerobes because cellular uptake requires an oxygen-dependent transport mechanism. (Sec. IV)"},
      {q:"A patient on metronidazole for a Bacteroides infection does not improve, and the culture grows an aerobe. Why would metronidazole fail?", lvl:3, opts:["It is destroyed by the beta-lactamase that aerobes typically produce", "It cannot be absorbed when given by the oral rather than the intravenous route", "It requires reductive activation in a low-redox environment to work at all", "It is a bacteriostatic agent and so cannot clear an aerobic organism"], a:2, r:"Metronidazole is active exclusively against obligate anaerobes and certain protozoa due to its requirement for reductive activation in a low-redox environment. (Sec. IV)"},
      {q:"An isolate of MRSA is reported. Which of the restricted narrow-spectrum groups covers it?", lvl:3, opts:["The monobactams, which target aerobic Gram-negative bacilli", "The aminoglycosides, which are restricted to Gram-negatives", "The glycopeptides and lipopeptides, and the oxazolidinones", "The nitroimidazoles, which are restricted to obligate anaerobes"], a:2, r:"Vancomycin and daptomycin are exclusively Gram-positive and cover MRSA, and **linezolid** targets MRSA and VRE. (Sec. IV)"},
      {q:"A surgeon asks for cover against Pseudomonas aeruginosa in a patient with a severe penicillin allergy. Which narrow agent is designed for that organism?", lvl:3, opts:["Vancomycin, a glycopeptide restricted to Gram-positive organisms", "Linezolid, an oxazolidinone aimed at resistant Gram-positives", "Metronidazole, a nitroimidazole active only against anaerobes", "Aztreonam, a monobactam that targets aerobic Gram-negative bacilli"], a:3, r:"Monobactams exclusively target aerobic Gram-negative bacilli including P. aeruginosa. (Sec. IV)"},
      {q:"A patient's chart shows an asymptomatic positive laboratory test for an infection and treatment is started. Which category is this?", lvl:3, opts:["Prophylaxis, since the patient has no symptoms whatsoever", "Empiric therapy, since the organism has not yet been identified", "Preemptive therapy, since infection is present without symptoms", "Suppressive therapy, since the aim is secondary prophylaxis"], a:2, r:"Preemptive therapy is used in high-risk patients who already have a laboratory test indicating that an asymptomatic patient is infected. (Sec. IX)"},
      {q:"A patient with positive exposure and a positive PPD but no symptoms is given isoniazid for 9 months. A second patient with the same exposure plus cough, lymphadenopathy and a positive radiograph gets RIPE. What distinguishes them?", lvl:3, opts:["The age of the two patients at the time they were first exposed", "Symptoms: the first is preemptive for latent infection, the second empiric for disease", "The route of the drugs, since one is oral and the other parenteral", "Nothing at all, since both of these patients receive identical categories of therapy"], a:1, r:"Latent infection is **asymptomatic**, so therapy is **preemptive**. Once symptoms appear it is **disease**, treated with the RIPE drugs. (Sec. IX, X)"},
      {q:"A patient is started on imipenem for pyelonephritis and switched to ampicillin when the culture returns. What has happened?", lvl:3, opts:["Escalation from definitive back to empiric therapy because of a failure", "A switch from prophylaxis to suppression after the acute illness", "De-escalation from empiric to definitive therapy on the culture result", "An antagonistic combination has been deliberately broken apart"], a:2, r:"Narrowing a broad empiric regimen once the organism is known is **streamlining or de-escalation**. (Sec. XI)"},
      {q:"A patient has had two SENIC risk factors and is booked for a clean procedure. What follows?", lvl:3, opts:["Antimicrobial prophylaxis is indicated despite the clean classification", "Prophylaxis is unnecessary because the procedure is clean", "Therapeutic antibiotics must be started before the operation", "The operation should be deferred until all of the risk factors resolve"], a:0, r:"Patients with at least two SENIC risk factors undergoing clean surgical procedures should receive antimicrobial prophylaxis. (Sec. VII)"},
      {q:"An operation is booked for 4 PM and the anesthetist asks when to give vancomycin rather than cefazolin. What changes?", lvl:3, opts:["Vancomycin is given 120 minutes before, not 30 to 60 minutes", "Vancomycin is given at the moment of incision rather than before", "Vancomycin is given only after the procedure has been completed", "Nothing changes, since both agents use the same timing window"], a:0, r:"`30 to 60 minutes` for cefazolin and `120 minutes` for **vancomycin and ciprofloxacin**, partly because rapid vancomycin causes **Red Man Syndrome**. (Sec. VII)"},
      {q:"An abdominal operation runs for three hours on a single preoperative dose of cefazolin. What should have been done?", lvl:3, opts:["Nothing at all, since one preoperative dose always suffices for any length", "The agent should have been switched to vancomycin intraoperatively", "An additional intraoperative dose, since the operation exceeded two hours", "The prophylaxis should have been continued for a full week after"], a:2, r:"Additional doses are given during the procedure by the standard dosing guideline. If surgery is less than 2 hours, no need to repeat, so beyond that a repeat is needed. (Sec. VII)"},
      {q:"A team continues surgical prophylaxis for five postoperative days. What rule has been broken?", lvl:3, opts:["Stop only once the surgical drains have all been removed", "Continue for 7 to 10 days after the patient becomes afebrile", "Stop at the end of the procedure, or no longer than 24 hours after", "Switch to an oral agent and continue until the follow-up visit"], a:2, r:"Stop the agents at the end of the procedure or for no longer than `24 hours` after. (Sec. VII)"},
      {q:"A roommate of a meningococcal meningitis case receives rifampin for two days. Which category and subcategory?", lvl:3, opts:["Non-surgical prophylaxis of the pre-exposure kind", "Non-surgical prophylaxis of the post-exposure kind", "Preemptive therapy for an asymptomatic infection", "Empiric therapy for a presumed early infection"], a:1, r:"**Post-exposure prophylaxis**, since the roommates were exposed to an infected individual. (Sec. VIII, XII)"},
      {q:"A patient with a prosthetic valve is given long-term low-dose oral antibiotics for persistent S. epidermidis bacteremia. What category is this?", lvl:3, opts:["Prophylactic therapy, because the aim is to prevent an infection", "Definitive therapy, because the organism has been identified", "Empiric therapy, because the regimen is chosen presumptively", "Suppressive therapy, because the organism cannot be eradicated"], a:3, r:"The keyword is **persistent** bacteremia: it is not prevention, so the aim is to **suppress**. (Sec. XI, XII)"},
      {q:"A patient receives TMP-SMZ and the MIC of each component falls more than fourfold. What is this?", lvl:3, opts:["Antagonism by inhibition of cidal activity by a static agent", "Synergism by sequential blockade of the folate pathway", "Synergism by blockade of a drug-inactivating enzyme", "Synergism by enhanced uptake of one drug by the other"], a:1, r:"Synergism is a fourfold or greater reduction in the MIC or MBC, and TMP-SMZ works by **sequential blockade** of tetrahydrofolic acid formation. (Sec. XIV)"},
      {q:"Amoxicillin fails against an organism until clavulanic acid is added. Which mechanism applies?", lvl:3, opts:["Sequential blockade of two steps in a single metabolic pathway", "Blockade of a drug-inactivating enzyme, that is the penicillinase", "Enhanced uptake of the amoxicillin into the bacterial cell", "Induction of a beta-lactamase that activates the amoxicillin"], a:1, r:"Clavulanic acid, sulbactam and tazobactam inhibit penicillinases and are used with penicillinase-sensitive beta-lactams. (Sec. XIV)"},
      {q:"Gentamicin alone fails against an enterococcus, but with ampicillin it becomes bactericidal. Which mechanism?", lvl:3, opts:["Enhanced drug uptake, since the cell wall inhibitor lets more drug in", "Sequential blockade of two enzymes in the folate pathway", "Blockade of the aminoglycoside-modifying enzyme by the ampicillin", "Induction of the enterococcal beta-lactamase by gentamicin"], a:0, r:"Increased permeability to aminoglycosides after exposure to cell wall-inhibiting antimicrobials. (Sec. XIV, XXVIII)"},
      {q:"A patient on a beta-lactam for a severe infection is also given tetracycline. Why might the outcome worsen?", lvl:3, opts:["Static agents antagonize cidal cell wall agents, which need growing bacteria", "The tetracycline induces a beta-lactamase that then destroys the beta-lactam", "The tetracycline accelerates renal elimination of the beta-lactam", "The two drugs compete for the same bacterial ribosomal binding site"], a:0, r:"Bacteriostatic agents such as the tetracyclines antagonize bactericidal cell wall-active agents, because those agents need bacteria to be actively growing and dividing. (Sec. XV)"},
      {q:"Imipenem is combined with piperacillin against an Enterobacter. What is the risk?", lvl:3, opts:["Imipenem induces beta-lactamase that hydrolyzes the piperacillin", "The two agents compete for the same penicillin-binding protein", "The combination exceeds the safe total beta-lactam daily dose", "The piperacillin prevents the imipenem from entering the porin"], a:0, r:"Imipenem, cefoxitin and ampicillin are potent inducers of beta-lactamase, and pairing an inducer with a hydrolyzable beta-lactam such as piperacillin may give antagonism. (Sec. XV)"},
      {q:"A patient with liver cirrhosis needs an antimicrobial. Which host factor is in play, and which elimination column matters?", lvl:3, opts:["Age of the patient, so the pediatric dosing column matters", "Impaired elimination or detoxification, so the hepatic column matters", "Epidemiologic exposure, so the local resistance pattern matters most", "Prior adverse effects, so the allergy history matters most"], a:1, r:"Renal and liver impairments alter elimination and metabolism, so check the **hepatic** elimination list, which includes rifampin, isoniazid, clindamycin and most azoles. (Sec. XVI, XXIV)"},
      {q:"A patient in renal failure is to receive a cephalosporin. Which agent needs no dose adjustment?", lvl:3, opts:["Cefepime, a fourth generation agent with wide coverage", "Ceftriaxone, the one exception among the cephalosporins", "Ceftazidime, used specifically against Pseudomonas", "Cefazolin, the first generation prophylactic agent"], a:1, r:"All cephalosporins would require renal dose adjustments except ceftriaxone. (Sec. XXIV)"},
      {q:"A drug is highly polar at physiological pH and the infection is meningitis. What follows?", lvl:3, opts:["It will penetrate the blood brain barrier poorly and may be unsuitable", "It will cross the blood brain barrier readily because it is water soluble", "Polarity has no bearing on central nervous system penetration", "It will accumulate in the cerebrospinal fluid to toxic levels"], a:0, r:"Antimicrobial agents that are polar at physiological pH generally penetrate poorly. (Sec. XVII)"},
      {q:"Vancomycin is being used for meningitis and the clinician asks why the early doses matter most. What is the answer?", lvl:3, opts:["Vancomycin begins to lose potency after the first 48 hours of therapy", "The organism becomes resistant to vancomycin within two days", "Vancomycin is eliminated faster once the fever has resolved", "Inflamed meninges let far more drug across than uninflamed meninges"], a:3, r:"The CSF table shows almost every agent reaching far higher percentages in **inflamed** than uninflamed meninges, and vancomycin is the starkest example. (Sec. XXVI)"},
      {q:"An aminoglycoside is prescribed every 8 hours. Why might once daily be better?", lvl:3, opts:["Time-dependent killing depends on the interval, which once daily shortens", "Once daily dosing reduces the postantibiotic effect to a safer level", "Once daily dosing avoids the need to monitor serum drug levels", "Concentration-dependent killing depends on the peak, which once daily raises"], a:3, r:"Aminoglycosides are **concentration-dependent**, so the **peak over MIC** is what matters, and once daily gives the higher peak. (Sec. XX)"},
      {q:"A beta-lactam is prescribed once daily for a Gram-negative infection. What is wrong?", lvl:3, opts:["It is in fact a concentration-dependent agent, so the dose given is far too small", "It is time-dependent with no postantibiotic effect, so the interval is too long", "It should be given weekly because its tissue persistence is long", "Nothing is wrong, since beta-lactams behave like aminoglycosides"], a:1, r:"Time-dependent agents have very short or no postantibiotic effect, especially for Gram-negative organisms, so frequent dosing is required. (Sec. XXI)"},
      {q:"A pharmacist proposes giving meropenem over 3 hours instead of 30 minutes. What does this achieve?", lvl:3, opts:["A longer time above the MIC, which is what drives beta-lactam killing", "A higher peak concentration, which is what drives beta-lactam killing", "A longer postantibiotic effect after the infusion has finished", "A lower total daily dose for the same bacterial killing effect"], a:0, r:"The 3 hour infusion wins because the time is longer above the MIC. (Sec. XXI)"},
      {q:"A clinician wants to raise T above MIC but cannot increase the frequency of dosing. Which other options exist?", lvl:3, opts:["Raise the dose, use extended release, lengthen the infusion, or add probenecid", "Switch to a concentration-dependent agent of a different class", "Reduce the dose so the drug is eliminated more slowly overall", "Add a bacteriostatic second agent to prolong the suppression of bacterial growth"], a:0, r:"The ways are increasing the dose, increasing the frequency, **improving the pharmacokinetic profile**, lengthening or continuing the infusion, and **probenecid**. (Sec. XXI)"},
      {q:"A drug reaches eight times the MIC at the site and the team proposes doubling the dose again. What is the flaw?", lvl:3, opts:["For a concentration-dependent drug, the peak would have no effect on killing", "For a time-dependent drug, killing above four times the MIC is only modest", "Doubling the dose would halve the time the drug stays above the MIC", "The MIC itself would double in response to the increased exposure"], a:1, r:"Once the concentration is more than 4 times the MIC, the additional killing is only modest for a time-dependent agent. (Sec. XXI)"},
      {q:"Why can azithromycin be given once daily while co-amoxiclav cannot?", lvl:3, opts:["Azithromycin is time-dependent while co-amoxiclav is concentration-dependent", "Azithromycin is eliminated renally while co-amoxiclav is hepatic", "Azithromycin has a much narrower therapeutic window than co-amoxiclav", "Azithromycin has a postantibiotic effect and co-amoxiclav does not"], a:3, r:"Concentration-dependent agents have a postantibiotic effect, which is why they can be given once daily, unlike time-dependent agents. (Sec. XXIII)"},
      {q:"A neonate is given chloramphenicol and becomes gray and hypotensive. What is the mechanism?", lvl:3, opts:["Bilirubin is displaced from albumin and crosses into the brain", "Glucuronidation is undeveloped, so the drug accumulates to toxic levels", "Calcium is chelated within the growing bones and teeth of the infant", "Cartilage growth is inhibited in the developing long bones"], a:1, r:"Chloramphenicol causes gray baby syndrome because its metabolism is through glucuronidation, which is not yet developed in neonates. (Sec. XXV)"},
      {q:"A jaundiced neonate is given a sulfonamide. What is the specific danger?", lvl:3, opts:["Kernicterus, because bilirubin is displaced from albumin", "Gray baby syndrome, from undeveloped glucuronidation", "Tooth enamel dysplasia in the developing dentition", "Cartilage injury affecting the growing long bones"], a:0, r:"Sulfonamides displace bilirubin from albumin, leading to kernicterus in neonates. (Sec. XXV)"},
      {q:"A pregnant woman with a chest infection cannot take amikacin, ciprofloxacin or tetracycline. Which remains?", lvl:3, opts:["Erythromycin, which the figure itself lists as contraindicated", "Doxycycline, which belongs to the tetracycline family", "Griseofulvin, which the figure lists as contraindicated", "Azithromycin, which is the safest of the listed antibacterials"], a:3, r:"**Azithromycin** is the answer to the trans's own question on the safest agent in pregnancy. (Sec. XXV)"},
      {q:"A patient on warfarin develops bleeding after erythromycin is added. What happened?", lvl:3, opts:["Erythromycin induced hepatic metabolism, so warfarin levels rose", "Erythromycin inhibits hepatic metabolism, so warfarin levels rose", "Erythromycin displaced warfarin from its renal elimination pathway", "Erythromycin and warfarin compete for the same ribosomal target"], a:1, r:"Erythromycin inhibits hepatic metabolism of clozapine, lidocaine, loratadine, phenytoin, quinidine, sildenafil, theophylline and **warfarin**. (Sec. XXVII)"},
      {q:"A patient on an oral contraceptive is started on rifampin. What is the concern?", lvl:3, opts:["Rifampin inhibits metabolism, so the contraceptive level rises", "Rifampin blocks absorption of the contraceptive from the gut", "Rifampin and the contraceptive are chemically incompatible", "Rifampin induces metabolism, so the contraceptive level falls"], a:3, r:"**Inducer, more metabolism, lower drug levels**, and rifampin is the named inducer. (Sec. XXVII)"},
      {q:"A patient on a statin is given clarithromycin and develops muscle pain with a raised creatine kinase. Why?", lvl:3, opts:["CYP3A4 induction lowered the statin level, causing lipid rebound", "CYP3A4 inhibition raised the statin level, risking rhabdomyolysis", "The macrolide itself is directly toxic to skeletal muscle fibres", "The statin inhibited the metabolism of the clarithromycin"], a:1, r:"Erythromycin and clarithromycin **inhibit CYP3A4**, and statins show increased blood levels with a risk of rhabdomyolysis. (Sec. XXVII)"},
      {q:"A polypharmacy patient needs a macrolide. Which is least likely to interact?", lvl:3, opts:["Azithromycin, which does not appear to inhibit hepatic metabolism", "Erythromycin, which is the oldest and therefore best studied", "Clarithromycin, which has the broadest antibacterial coverage", "All macrolides interact identically, so the choice is irrelevant"], a:0, r:"Azithromycin does not appear to inhibit hepatic drug metabolism. (Sec. XXVII)"},
      {q:"A patient becomes afebrile on day 3 of therapy. When should treatment stop by the rule of thumb?", lvl:3, opts:["Immediately, since the fever has already fully resolved", "Exactly at 14 days from the first dose in every patient", "After a further 7 to 10 days from the point of becoming afebrile", "Only once the repeat culture has been reported back as negative"], a:2, r:"Continue therapy for `7 to 10 days` after the patient has become afebrile, with longer courses for meningitis and tuberculosis. {OT} (Sec. XXVIII)"},
      {q:"A drug has a wide therapeutic window, predictable kinetics and an easily measured effect. Should levels be monitored?", lvl:3, opts:["Yes, because every antimicrobial requires level monitoring", "Yes, but only in patients with normal renal function", "No, but only if the drug is given by the oral route", "No, because none of the five criteria for monitoring are met"], a:3, r:"Monitoring is for a narrow window, **interpatient variability**, a direct concentration-effect relationship, delayed or hard-to-measure toxicity, and an **accurate assay**. (Sec. XXVIII)"},
      {q:"An enterococcal endocarditis is sensitive to ampicillin while the patient is on vancomycin and gentamicin. What is the best move?", lvl:3, opts:["Continue vancomycin and gentamicin unchanged until the fever settles", "Switch to amoxicillin monotherapy to simplify the whole regimen", "Discontinue every antibiotic now that the patient is afebrile", "Switch to ampicillin plus low dose gentamicin and drop the vancomycin"], a:3, r:"De-escalate by dropping vancomycin to reduce kidney toxicity, and keep the synergistic bactericidal pair of ampicillin with low dose gentamicin, which endocarditis requires. (Sec. XXVIII)"},
      {q:"A culture grows an organism from a site where the pH is low and protein content high, and the drug fails. What explains this?", lvl:3, opts:["The organism must have acquired a resistance plasmid recently", "The drug must have been given by an inappropriate route", "Local factors reduce susceptibility independently of the organism", "The laboratory susceptibility result must have been incorrect"], a:2, r:"Local factors: low pH, high protein concentrations, anaerobic conditions. (Sec. XXIX)"},
      {q:"A Gram-negative isolate resists several unrelated antibiotic classes at once. Which mechanism best explains it?", lvl:3, opts:["Efflux pumps, which can expel drugs of several different classes", "A single beta-lactamase, which destroys only the beta-lactams", "An altered penicillin-binding protein with reduced drug affinity", "An aminoglycoside-modifying enzyme acting on one class alone"], a:0, r:"Efflux pumps expel the antibiotics, and the families listed include multidrug transporters, which is how one mechanism covers several classes. (Sec. XXX)"},
      {q:"An organism develops resistance by changing the amino acid sequence of the drug's binding site. Which mechanism is this?", lvl:3, opts:["Alteration of target proteins, giving reduced affinity for the drug", "Reduced entry through the loss or mutation of the porin channels", "Enhanced export of the antibiotic by an efflux pump system", "Release of microbial enzymes that destroy the antibiotic"], a:0, r:"Change in amino acid composition and conformation of the target protein, leading to reduced affinity. (Sec. XXX)"},
      {q:"A patient with sepsis has had no specimens taken and the team wants to wait for the culture before treating. What is wrong?", lvl:3, opts:["Take specimens now and start empiric therapy, do not wait for identification", "Wait for the full identification before any antibiotic is started", "Wait for the full susceptibility results before any antibiotic is started", "Give antipyretics first and reconsider antibiotics in the morning"], a:0, r:"Treatment should not be initiated before specimens have been taken, but waiting for identification or susceptibility would delay therapy in a septic immunocompromised patient. (Sec. XXXI)"},
      {q:"An agent is in the bactericidal column of the table but the rule of thumb calls its class static. Which class is this?", lvl:3, opts:["The beta-lactams, which are consistently cidal everywhere", "The macrolides, which are consistently static everywhere", "The glycopeptides, which are consistently cidal everywhere", "The quinolones, which appear in both places in the trans"], a:3, r:"The **quinolones** sit in the bactericidal column yet appear with the protein synthesis inhibitors in the static rule of thumb. The trans itself warns the classification is **not absolute**. (Sec. XIX)"},
      {q:"A drug kills at the same rate once a threshold concentration is passed. Which index should be used?", lvl:3, opts:["Time above the MIC, the index for time-dependent agents", "Cmax over MIC, the index for concentration-dependent agents", "AUC over MIC, the index for concentration-dependent agents", "The postantibiotic effect measured in hours after removal"], a:0, r:"Killing at the same rate and extent after reaching a threshold concentration defines a **time-dependent** agent, whose index is **T above MIC**. (Sec. XXI, XXII)"},
      {q:"Why is the AUC described as the most reliable reflection of absorption?", lvl:3, opts:["It captures both the extent absorbed and the persistence in the body", "It captures only the single highest concentration reached", "It captures only the fraction eliminated by the renal route", "It captures only the interval between each of the successive doses"], a:0, r:"AUC is a measure of both the extent of the drug absorbed and its persistence in the body. (Sec. XVIII)"},
      {q:"A clinician gives an oral quinolone instead of an intravenous one. What justifies it?", lvl:3, opts:["Oral quinolones are more potent than the intravenous formulation", "Intravenous quinolones are not manufactured in any country", "Oral administration raises the peak concentration achieved", "The quinolones have the same bioavailability orally as parenterally"], a:3, r:"Tetracycline, trimethoprim, sulfamethoxazole, metronidazole, the **quinolones** and rifampicin have the same bioavailability by either route, so **choose per orem**. (Sec. XXIV)"},
      {q:"A hospital reports a rise in Acinetobacter baumannii and Enterobacter infections. What is the collective name?", lvl:3, opts:["The HACEK organisms, associated with culture-negative endocarditis", "The atypical pathogens, which cause community-acquired pneumonia", "The obligate anaerobes, restricted to the nitroimidazole agents", "The ESKAPE pathogens, identified as MDR organisms by the CDC and WHO"], a:3, r:"ESKAPE: Enterococcus faecium, Staphylococcus aureus, Klebsiella pneumoniae, Acinetobacter baumannii, Pseudomonas aeruginosa, Enterobacter species. (Sec. V)"},
      {q:"A clinician treats every sore throat with an antibiotic. Which two problems does the trans name?", lvl:3, opts:["Excessive cost to the patient and inconvenience to the pharmacy", "Delayed diagnosis and an increased risk of hospital admission", "Irrational antimicrobial use driving resistance, and misuse of antibiotics", "Loss of the postantibiotic effect and a much shorter overall duration of cure"], a:2, r:"Resistance rises from **misuse** and **irrational antimicrobial use**, and the misuses list includes treating without adequate bacteriologic information. (Sec. V, XXXI)"},
      {q:"A team gives a single prophylactic dose at the moment of skin incision. What have they lost?", lvl:3, opts:["Nothing at all, since the timing window is very wide", "Peak tissue concentration at the moment the skin is cut", "The ability to repeat the dose later in the operation", "The chance to use a narrower spectrum prophylactic agent"], a:1, r:"The agent must be completely infused within `60 minutes` before the incision, to achieve appropriate serum and tissue exposure **at the time of incision**. (Sec. VII, XXVIII)"}
    ]},
    {key:"cases", label:"Clinical Integration", items:[
      {q:"A 20 month old girl has vomiting, high-grade fever, loss of appetite and irritability. White cells 15,000 with 80 segmenters. Urinalysis shows 50 to 60 pus cells, positive nitrite and positive leukocyte esterase. Urine culture grows 100,000 colonies of E. coli. Ceftriaxone is started before the susceptibility returns. What is the diagnosis and the category of therapy?", lvl:4, opts:["Urinary tract infection treated definitively", "Urinary tract infection treated empirically", "Asymptomatic bacteriuria treated preemptively", "Pyelonephritis treated with suppressive therapy"], a:1, r:"The child is **symptomatic** and therapy is started on presumed sensitivity before the full result, which makes it **empiric**. (Sec. X)"},
      {q:"The same child's susceptibility report arrives and the team narrows to the single agent the organism is sensitive to. What is this step called, and what category is she now in?", lvl:4, opts:["Escalation, moving her from definitive back into empiric therapy", "Suppression, since the aim is now secondary prophylaxis only", "Preemption, since the organism is present without new symptoms", "De-escalation or streamlining, moving her into definitive therapy"], a:3, r:"Narrowing from a broader empiric regimen to a narrower definitive one is **streamlining or de-escalation**, and monotherapy is preferred to decrease toxicity. (Sec. XI)"},
      {q:"A 68 year old man has fever, tachypnea, productive cough and right lower lobe consolidation. Sputum and blood cultures are drawn and intravenous ceftriaxone with oral azithromycin is started at once. Why is the macrolide dosed once daily while the cephalosporin is not?", lvl:4, opts:["Azithromycin is concentration-dependent only in Gram-positive infection", "Azithromycin has a postantibiotic effect, ceftriaxone is time-dependent", "Ceftriaxone has a longer postantibiotic effect than azithromycin does", "Both agents are given once daily for exactly the same reason"], a:1, r:"Azithromycin is given once daily because it has a postantibiotic effect. A beta-lactam is **time-dependent** with little or no postantibiotic effect, so its dosing is driven by **time above the MIC**. (Sec. XXI, XXIII)"},
      {q:"A patient with appendicitis is seen at 3:15 PM for a 4 PM operation. At operation the appendix is found ruptured with free pus. What should have been given before, and what must be added now?", lvl:4, opts:["Cefoxitin 120 minutes before, with vancomycin added for resistant cocci", "Vancomycin 30 minutes before, with gentamicin added for Gram-negatives", "Nothing before, with a full therapeutic course started after the operation", "Cefazolin 30 to 60 minutes before, with metronidazole added for anaerobes"], a:3, r:"Cefazolin `30 to 60 minutes` before incision. Once the appendix is ruptured, anaerobes are present and cefazolin has no anaerobic coverage, so metronidazole is added. Cefoxitin is the alternative single agent for a ruptured appendix. (Sec. VII, XIII)"},
      {q:"A 55 year old is given a single dose of cefazolin 30 minutes before an elective total hip arthroplasty. The operation lasts 90 minutes. What is the category, and does the dose need repeating?", lvl:4, opts:["Prophylactic therapy, and no repeat is needed under two hours", "Empiric therapy, and a repeat dose is needed at the one hour mark", "Prophylactic therapy, and a repeat is needed regardless of duration", "Definitive therapy, and the agent should be continued for a week"], a:0, r:"The drug was given **in preparation to prevent infection**, so it is **prophylaxis**, and if surgery is less than 2 hours there is no need to repeat the dose. (Sec. VII, XII)"},
      {q:"A 45 year old woman is booked for elective laparoscopic cholecystectomy with no drug allergies. What is the optimal protocol and why that agent?", lvl:4, opts:["A single cefazolin dose within 60 minutes of incision, for skin and enteric flora", "Ciprofloxacin 24 hours before and for 3 days afterwards, for Gram-negative cover", "Vancomycin immediately after the procedure, for resistant staphylococci", "No antibiotics at all, since laparoscopic procedures carry no risk"], a:0, r:"An elective cholecystectomy is **clean-contaminated**, and **cefazolin** covers the skin flora and common Gram-negative enteric pathogens. The dose must be completely infused within `60 minutes` before the incision. (Sec. XXVIII)"},
      {q:"A 30 year old with endocarditis is on vancomycin and gentamicin. Enterococcus faecalis sensitive to ampicillin is reported. What is the best next step, and what two principles does it combine?", lvl:4, opts:["Vancomycin continued alone: definitive therapy with a single agent", "Amoxicillin alone by mouth: simplification of a complicated regimen", "Ampicillin plus low dose gentamicin: de-escalation and synergistic killing", "Stop all antibiotics: the patient is afebrile so therapy has succeeded"], a:2, r:"**De-escalation** drops the vancomycin to reduce kidney toxicity, while the **synergy rule** keeps a bactericidal pair: ampicillin disrupts the cell wall so low-dose gentamicin enters more easily to stop protein synthesis. Endocarditis demands absolute killing power. (Sec. XIV, XXVIII)"},
      {q:"A hospitalized AIDS patient on antiretrovirals with no prophylaxis develops sepsis suspected to be from a Gram-negative bacillus. Work the case through the module's framework.", lvl:4, opts:["Host factor immunocompromised, pharmacologic factor Gram-negative cover, phase empiric", "Host factor age, pharmacologic factor oral bioavailability, phase definitive", "Host factor pregnancy, pharmacologic factor hepatic clearance, phase of therapy preemptive", "Host factor allergy, pharmacologic factor protein binding, phase prophylactic"], a:0, r:"The **host factor** is immunosuppression, the **pharmacologic factor** is that the agent must cover Gram-negatives, and the **phase of therapy** is **empiric**. Specimens must be taken before the first dose. (Sec. XVI, XVII, XXXI)"},
      {q:"Amikacin is chosen for that patient. Why must levels be monitored, and how should it be dosed?", lvl:4, opts:["Wide therapeutic window, and every 8 hours for time above the MIC", "Narrow therapeutic window, and every 8 hours for time above the MIC", "Narrow therapeutic window, and once daily for the highest peak over MIC", "Wide therapeutic window, and once daily for convenience of nursing"], a:2, r:"Aminoglycosides have a **very tight margin** between the killing dose and ototoxicity or nephrotoxicity, and they are **concentration-dependent**, so once daily dosing gives the highest Cmax over MIC. (Sec. XX, XXXI)"},
      {q:"A 1 year old with a positive PPD, a positive chest radiograph, recurrent cough, cervical lymphadenopathy and poor weight gain is seen. A sibling has a positive PPD alone with no symptoms. What does each receive?", lvl:4, opts:["RIPE for both children, since both have a positive tuberculin skin test", "Isoniazid alone for both of the children, since neither has had a positive culture", "RIPE for the index child, and rifampin 4 months or isoniazid 9 months for the sibling", "No treatment for either child until a sputum culture has been obtained"], a:2, r:"The index child has **disease** and is treated empirically with RIPE. The sibling has **latent infection** and is treated **preemptively** with rifampin for 4 months or isoniazid for 9 months. (Sec. IX, X)"},
      {q:"A neonate has meningitis and the team must cover both Gram-positive and Gram-negative organisms before the culture returns. What is the regimen and the justification for a combination?", lvl:4, opts:["Vancomycin plus gentamicin, as synergistic therapy for a known enterococcal strain", "Cefazolin plus metronidazole, as cover for a mixed anaerobic infection", "Ampicillin plus cefotaxime, or high dose ceftriaxone, as emergency empiric cover", "A fluoroquinolone plus amoxicillin-clavulanate, as cover for neutropenia"], a:2, r:"In **emergency situations** such as sepsis and meningitis, combinations are used empirically to suppress all of the most likely pathogens. (Sec. XIII)"},
      {q:"A neonate is jaundiced and needs an antibacterial. Three agents are proposed: a sulfonamide, chloramphenicol and a tetracycline. What harm does each carry?", lvl:4, opts:["Gray baby syndrome, kernicterus, and cartilage injury respectively", "Cartilage injury, kernicterus, and gray baby syndrome respectively", "Kernicterus, gray baby syndrome, and tooth and bone injury respectively", "Tooth and bone injury, cartilage injury, and kernicterus respectively"], a:2, r:"Sulfonamides displace bilirubin and cause kernicterus. Chloramphenicol causes gray baby syndrome through undeveloped glucuronidation. Tetracycline causes tooth enamel dysplasia and inhibits bone growth. (Sec. XXV)"},
      {q:"A patient with chronic kidney disease needs an antimicrobial, and four agents are shortlisted: ceftriaxone, vancomycin, an aminoglycoside and fluconazole. Which needs no renal adjustment?", lvl:4, opts:["Ceftriaxone, the single cephalosporin exception to the renal rule", "Vancomycin, which is cleared almost entirely by hepatic metabolism", "The aminoglycoside, which is cleared by biliary excretion", "Fluconazole, which is the azole cleared by the liver"], a:0, r:"All cephalosporins require renal dose adjustment except ceftriaxone. Vancomycin, the aminoglycosides and fluconazole are all in the **renal** elimination column. (Sec. XXIV)"},
      {q:"A patient on phenytoin, a statin and sildenafil needs a macrolide for atypical pneumonia. Which macrolide and why?", lvl:4, opts:["Erythromycin, since it is the best studied macrolide in interactions", "Clarithromycin, since it has the broadest antibacterial coverage", "Any macrolide, since the interaction risk is the same for all of them", "Azithromycin, since it does not appear to inhibit hepatic drug metabolism"], a:3, r:"Erythromycin and clarithromycin **inhibit CYP3A4**, raising statin levels with a risk of **rhabdomyolysis** and raising sildenafil levels. Azithromycin does not appear to inhibit hepatic drug metabolism. (Sec. XXVII)"},
      {q:"A patient on an aminoglycoside is also started on furosemide for pulmonary edema. What must be watched?", lvl:4, opts:["Hepatotoxicity, which loop diuretics potentiate in every patient", "Red Man Syndrome, which follows rapid aminoglycoside infusion", "Kernicterus, which follows displacement of bilirubin from albumin", "Nephrotoxicity and ototoxicity, which the combination enhances"], a:3, r:"Enhanced nephrotoxicity and ototoxicity: aminoglycoside plus loop diuretic, vancomycin or cisplatin. (Sec. XXVII)"},
      {q:"A surgical patient is given vancomycin by rapid intravenous push and develops flushing of the upper body. What happened, and how is it avoided?", lvl:4, opts:["An anaphylactic reaction, avoided by switching over to a cephalosporin instead", "Red Man Syndrome, avoided by giving vancomycin 120 minutes before over 2 hours", "Serum sickness, avoided by reducing the total daily dose by half", "A drug fever, avoided by giving an antipyretic with each dose"], a:1, r:"If vancomycin is given abruptly it would cause Red Man Syndrome. Prophylactic vancomycin is given `120 minutes` before incision, and it can be infused over 2 hours. (Sec. VII, XXI)"},
      {q:"An Enterobacter isolate is treated with imipenem, and piperacillin is added for extra cover. The patient deteriorates. What is the likely explanation?", lvl:4, opts:["The two beta-lactams competed for the same penicillin-binding protein", "Imipenem induced beta-lactamase which then hydrolyzed the piperacillin", "The piperacillin blocked the porin channels that imipenem needs", "The combination exceeded the maximum safe beta-lactam dose"], a:1, r:"Enterobacter possesses inducible beta-lactamases, imipenem is a potent inducer, and pairing an inducer with a **hydrolyzable beta-lactam such as piperacillin** may produce **antagonism**. (Sec. XV)"},
      {q:"A patient with a severe skin and soft tissue infection involving mixed bacterial and fungal pathogens is on a single agent. What principle applies?", lvl:4, opts:["Monotherapy is always preferred regardless of the organisms involved", "Combinations are reserved for tuberculosis and nothing else", "The infection should be treated surgically without any antimicrobials", "Mixed infections may require a combination to achieve full coverage"], a:3, r:"**Multiple organisms may be involved**, and skin infections are often due to **mixed bacterial, fungal or viral pathogens**, so a combination may be required to achieve coverage. (Sec. XIII)"},
      {q:"A tuberculosis patient is placed on quadruple therapy. Which of the three situations for combination does this illustrate, and what is the rationale?", lvl:4, opts:["Delaying resistance, since rapid resistance would impair the chance of cure", "Emergency situations, since tuberculosis is a medical emergency", "Mixed infections, since tuberculosis is always polymicrobial", "Reducing toxicity, since using four drugs allows smaller individual doses"], a:0, r:"The combined use of drugs is valid when the rapid emergence of resistance impairs the chances for cure, which is why combined therapy is especially important in tuberculosis. (Sec. XIII)"},
      {q:"A patient has a prosthetic valve and is due for a dental procedure. What is given, when, and what is the category?", lvl:4, opts:["A single oral amoxicillin dose 24 hours before, as preemptive therapy", "A single oral amoxicillin dose 30 to 60 minutes before, as non-surgical prophylaxis", "Intravenous vancomycin infused over 2 hours after the procedure, as suppression", "No antimicrobial at all, since dental work carries no endocarditis risk"], a:1, r:"Single dose of oral amoxicillin `30 minutes to 1 hour` before the procedure, or `2 hours` after, as **non-surgical prophylaxis** in a patient at high risk of infective endocarditis. (Sec. VIII)"},
      {q:"A clinician treating meningitis asks whether cefuroxime can replace ceftriaxone. What is the answer and the underlying pharmacologic factor?", lvl:4, opts:["No, because it does not cross the blood brain barrier adequately", "Yes, because both are cephalosporins with identical penetration", "No, because cefuroxime has no activity against meningeal pathogens", "Yes, provided the dose is doubled to compensate for the difference"], a:0, r:"**Cefuroxime cannot cross the blood brain barrier.** The pharmacologic factor is the ability of the drug to be delivered to the site of infection, and agents polar at physiological pH penetrate poorly. (Sec. XVII)"},
      {q:"A hospital pharmacist proposes extended infusions of all beta-lactams and once daily aminoglycosides. Is this rational?", lvl:4, opts:["No: beta-lactams are concentration-dependent and aminoglycosides time-dependent", "Yes, but only because it reduces the nursing workload on the ward", "Yes: beta-lactams are time-dependent and aminoglycosides concentration-dependent", "No, because the dosing interval has no bearing on bacterial killing"], a:2, r:"Extended infusion maximizes **T above MIC** for the **time-dependent** beta-lactams, and once daily maximizes **Cmax over MIC** for the **concentration-dependent** aminoglycosides. (Sec. XX, XXI, XXII)"},
      {q:"A patient's organism is reported sensitive but the infection sits in an abscess with low pH and high protein. Treatment fails. What are the two explanations the module offers?", lvl:4, opts:["Acquired resistance during therapy, and an incorrect laboratory report", "An antagonistic drug combination, and an inadequate total duration of therapy", "Poor adherence by the patient, and an error in the prescribed dose", "Inadequate concentration at the site, and local factors reducing susceptibility"], a:3, r:"Susceptibility depends on **concentration at the site of infection** and on local factors: low pH, high protein concentrations, anaerobic conditions. (Sec. XXIX)"},
      {q:"An isolate loses its porin channels by mutation. Which drugs are most affected and why?", lvl:4, opts:["Drugs acting on the Gram-positive cell wall, since porins are their target", "Drugs eliminated renally, since porins control their excretion", "Drugs with a postantibiotic effect, since porins sustain that effect", "Drugs entering Gram-negatives through porins, since entry slows or stops"], a:3, r:"The Gram-negative wall is covered by a membrane and most drugs enter via porin channels, so absence or mutation of the porins slows or prevents entry, reducing drug concentration at the target. {OT} (Sec. XXX)"},
      {q:"Two patients both receive TMP-SMZ. In one the MIC of each drug falls eightfold. What is demonstrated, and by which mechanism?", lvl:4, opts:["Antagonism by a static agent inhibiting a cidal cell wall agent", "Synergism by blockade of a drug-inactivating bacterial enzyme", "Synergism by sequential blockade of two enzymes in folate synthesis", "Synergism by enhanced uptake of one agent caused by the other"], a:2, r:"Synergism is a fourfold or greater reduction in the MIC or MBC, and TMP-SMZ achieves it by **sequential blockade**: both enzymes are required in folate synthesis. (Sec. XIV)"},
      {q:"A patient is treated for a clean procedure with no SENIC risk factors, and prophylaxis is given anyway for three days. Name both errors.", lvl:4, opts:["Prophylaxis was not indicated, and it was continued beyond 24 hours", "Prophylaxis was indicated, but the wrong agent was chosen for it", "Prophylaxis was indicated, but it was given too early before incision", "Prophylaxis was not indicated, but the duration chosen was correct"], a:0, r:"Prophylaxis is indicated in a clean procedure when the patient has **at least two SENIC risk factors**, and the agents are stopped at the end of the procedure or no longer than `24 hours` after. (Sec. VII)"},
      {q:"A clinician must decide between oral and intravenous metronidazole for an outpatient. What governs the choice?", lvl:4, opts:["Bioavailability is the same by either route, so choose oral for less pain", "Intravenous is always faster acting, so choose intravenous every time", "Oral metronidazole is not absorbed, so intravenous is mandatory", "The choice is dictated by the organism rather than by the route"], a:0, r:"**Metronidazole** is among the agents with the same bioavailability per orem and parenteral, and if bioavailability is the same, choose per orem: less pain, same efficacy. (Sec. XXIV)"},
      {q:"A patient with a cerebrospinal fluid infection is improving and the meninges are settling. What happens to drug penetration, and what does it imply?", lvl:4, opts:["Penetration rises as inflammation settles, so later doses can be reduced", "Penetration falls as inflammation settles, so early high dosing matters most", "Penetration is unchanged by inflammation, so the dose never changes", "Penetration becomes unpredictable, so levels must be checked daily"], a:1, r:"The CSF table gives far higher percentages in **inflamed** than **uninflamed** meninges, which is why meningitis is treated with a high dose and the earliest doses carry the most drug across. (Sec. XXVI)"},
      {q:"A team asks why linezolid rather than aztreonam for a VRE bacteremia. What is the reasoning?", lvl:4, opts:["Aztreonam targets resistant Gram-positives and linezolid only Gram-negatives", "Linezolid targets resistant Gram-positives, aztreonam covers only Gram-negatives", "Both cover VRE equally, so the choice is purely one of cost", "Neither covers VRE, so vancomycin must be used at a higher dose"], a:1, r:"Oxazolidinones target resistant Gram-positive pathogens, that is MRSA and VRE, while monobactams exclusively target aerobic Gram-negative bacilli with no Gram-positive activity. (Sec. IV)"},
      {q:"A patient's regimen is changed from a broad combination to one narrow agent after the culture, and a second patient's broad combination is kept because the culture grew two organisms. Which principles are at work?", lvl:4, opts:["Synergism in the first, and antagonism avoided in the second", "Suppressive therapy in the first case, and preemptive therapy in the second case", "Prophylaxis in the first, and empiric therapy in the second", "De-escalation in the first, and treatment of a polymicrobial infection in the second"], a:3, r:"**Streamlining or de-escalation** narrows a broad empiric regimen once the organism is named, while one of the rationales for a combination is **to treat polymicrobial infections**. (Sec. XI, XIII)"}
    ]}
  ],
  match: [
    {key:"m1", label:"Categories of therapy", pairs:[
      ["No infection, protection provided","Prophylaxis"],
      ["Infection present without symptoms","Preemptive"],
      ["Symptomatic, organism not yet identified","Empiric"],
      ["Organism isolated and identified","Definitive"],
      ["Disease resolved, patient still at risk","Suppressive"],
      ["Narrowing a broad regimen on the culture result","De-escalation"],
      ["Prevent the disease","Prophylaxis"],
      ["Prevent disease progression","Preemptive"]
    ]},
    {key:"m2", label:"Narrow spectrum restrictions", pairs:[
      ["Cannot cross the lipopolysaccharide outer membrane","Vancomycin and daptomycin"],
      ["Aimed at MRSA and VRE","Linezolid"],
      ["Aerobic Gram-negative bacilli only","Aztreonam"],
      ["Uptake needs oxygen-dependent transport","Aminoglycosides"],
      ["Needs reductive activation in low redox","Metronidazole"]
    ]},
    {key:"m3", label:"Prophylaxis timing and agents", pairs:[
      ["30 to 60 minutes before incision","Cefazolin"],
      ["120 minutes before incision","Vancomycin and ciprofloxacin"],
      ["Caused by giving vancomycin abruptly","Red Man Syndrome"],
      ["Congestive appendix","Cefazolin"],
      ["Ruptured appendix","Cefoxitin"],
      ["Leptospirosis","Doxycycline"],
      ["Infective endocarditis","Single oral amoxicillin dose"],
      ["Latent tuberculosis","Rifampin 4 months or isoniazid 9 months"]
    ]},
    {key:"m4", label:"Killing patterns and indices", pairs:[
      ["Aminoglycosides and quinolones","Concentration-dependent killing"],
      ["Beta lactams and vancomycin","Time-dependent killing"],
      ["Peak divided by the MIC","Cmax over MIC"],
      ["Area under the curve over 24 hours divided by MIC","AUC over MIC"],
      ["Cumulative percentage of a day above the MIC","T above MIC"],
      ["Prolonged, 2 to 6 hours","Postantibiotic effect of concentration-dependent agents"],
      ["Very short or none against Gram-negatives","Postantibiotic effect of time-dependent agents"]
    ]},
    {key:"m5", label:"Synergism and antagonism", pairs:[
      ["Trimethoprim and sulfamethoxazole","Sequential blockade"],
      ["Clavulanic acid, sulbactam, tazobactam","Blockade of drug-inactivating enzymes"],
      ["Ampicillin with gentamicin","Enhanced drug uptake"],
      ["Tetracycline with a cell wall agent","Inhibition of cidal activity by a static agent"],
      ["Imipenem with piperacillin in Enterobacter","Induction of enzymatic inactivation"],
      ["Fourfold or greater fall in MIC or MBC","Definition of synergism"]
    ]},
    {key:"m6", label:"Pregnancy, neonates and interactions", pairs:[
      ["Tooth enamel dysplasia and inhibited bone growth","Tetracycline"],
      ["Displaces bilirubin from albumin, kernicterus","Sulfonamides"],
      ["Gray baby syndrome from undeveloped glucuronidation","Chloramphenicol"],
      ["Affects growth of cartilage","Fluoroquinolones"],
      ["Safest antibacterial in pregnancy","Azithromycin"],
      ["Inducer: more metabolism, lower levels","Rifampin"],
      ["Inhibitor: less metabolism, higher levels","Ketoconazole"],
      ["The macrolide that does not inhibit","Azithromycin"]
    ]},
    {key:"m7", label:"Mechanisms of bacterial resistance", pairs:[
      ["Absent or mutated porin channels","Reduced entry of antibiotic"],
      ["Multidrug and toxin extruder, ABC transporters","Enhanced export by efflux pumps"],
      ["Beta-lactamases and aminoglycoside-modifying enzymes","Release of destroying enzymes"],
      ["Changed amino acid composition and conformation","Alteration of target proteins"]
    ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m10", value:{title:"M10 Summary Tables", tables:[
  {title:"The five questions before prescribing", caption:"The gate every prescription has to pass.", head:["Question","What it asks"], rows:[
    ["Is an antimicrobial indicated?","Based on the clinical findings, and should treatment start now or wait"],
    ["Have specimens been obtained?","Collect what is needed to establish a microbiologic diagnosis"],
    ["What is the likely etiologic agent?","The suspected pathogen decides whether to treat and with what"],
    ["What prevents transmission?","Protect those exposed, prevent secondary cases, prevent further exposure"],
    ["Is there evidence of benefit?","From clinical trials, treatment guidelines and clinical experience"]
  ]},
  {title:"The three classification axes", caption:"The same drug carries three labels at once.", head:["Axis","Categories"], rows:[
    ["Spectrum","Narrow, broad"],
    ["Biochemical process interfered with","Cell wall synthesis, protein synthesis, viral proteases, viral fusion protein, folate synthesis, parasitic detoxification"],
    ["Chemical structure","Beta lactam, aminoglycoside, tetracycline, polypeptide, macrolide, lincomycin, others"]
  ]},
  {title:"Broad spectrum agents", caption:"Family with the named members.", head:["Family","Members"], rows:[
    ["Aminopenicillins","Ampicillin, amoxicillin"],
    ["Antipseudomonal penicillins","Piperacillin-tazobactam, ticarcillin"],
    ["Cephalosporins, 3rd and 4th generation","Ceftriaxone, cefotaxime, ceftazidime, cefepime"],
    ["Cephalosporins, 5th generation","Ceftaroline"],
    ["Carbapenems","Imipenem, meropenem, doripenem, ertapenem"],
    ["Fluoroquinolones, 2nd to 4th generation","Ciprofloxacin, levofloxacin, moxifloxacin"],
    ["Tetracyclines and glycylcyclines","Doxycycline, tetracycline, tigecycline"],
    ["Phenicols","Chloramphenicol"],
    ["Macrolides, extended","Azithromycin, clarithromycin"]
  ]},
  {title:"Narrow spectrum restrictions", caption:"The reason matters more than the list.", head:["Restricted to","Drugs","Reason"], rows:[
    ["Gram-positive","Vancomycin, daptomycin","Cannot penetrate the lipopolysaccharide outer membrane of Gram-negatives"],
    ["Gram-positive, resistant","Linezolid","Targeted at MRSA and VRE"],
    ["Gram-negative","Aztreonam","Aerobic Gram-negative bacilli only, no Gram-positive or anaerobic activity"],
    ["Gram-negative","Gentamicin, amikacin","Uptake needs an oxygen-dependent transport mechanism, absent in anaerobes"],
    ["Anaerobes","Metronidazole","Needs reductive activation in a low-redox environment"]
  ]},
  {title:"ESKAPE", caption:"The multi-drug resistant pathogens named by the US CDC and the WHO.", head:["Letter","Organism"], rows:[
    ["E","Enterococcus faecium"],
    ["S","Staphylococcus aureus"],
    ["K","Klebsiella pneumoniae"],
    ["A","Acinetobacter baumannii"],
    ["P","Pseudomonas aeruginosa"],
    ["E","Enterobacter species"]
  ]},
  {title:"The five categories of therapy", caption:"Where the patient is on the disease timeline.", head:["Category","State of the patient","Purpose"], rows:[
    ["Prophylaxis","No infection","Prevent the occurrence of infection"],
    ["Preemptive","Infection without symptoms","Prevent disease progression"],
    ["Empiric","Symptomatic, organism unknown","Treat presumptively, because early intervention improves outcome"],
    ["Definitive","Organism identified","Treat with the narrowest effective agent, monotherapy preferred"],
    ["Suppressive","Disease resolved, risk continues","Secondary prophylaxis, stopped if immunity improves"]
  ]},
  {title:"Keywords that name the category", caption:"What to look for in an exam stem.", head:["Keyword in the stem","Category"], rows:[
    ["Cultures just collected, treatment started at once","Empiric"],
    ["Culture result reported, regimen narrowed","Definitive, by de-escalation"],
    ["Given before the first surgical incision","Prophylactic"],
    ["Persistent bacteremia, long-term low dose","Suppressive"],
    ["Contacts of an index case","Prophylactic, post-exposure"],
    ["Positive test, no symptoms","Preemptive"]
  ]},
  {title:"SENIC risk factors", caption:"The four independent risk factors for postoperative wound infection.", head:["Factor","Note"], rows:[
    ["Operations on the abdomen","Site of surgery"],
    ["Operations lasting more than 2 hours","Duration of surgery"],
    ["Contaminated or dirty wound classification","Wound class"],
    ["At least three medical diagnoses","The patient, not the operation"],
    ["The rule that follows","At least two factors plus a clean procedure means prophylaxis is indicated"]
  ]},
  {title:"Surgical prophylaxis rules", caption:"Agent, timing, repeat and stop.", head:["Rule","Detail"], rows:[
    ["Choose the agent","Based on the organisms likely to inoculate the surgical site"],
    ["Cefazolin timing","30 to 60 minutes before incision"],
    ["Vancomycin and ciprofloxacin timing","120 minutes before incision"],
    ["Why vancomycin is slower","Given abruptly it causes Red Man Syndrome"],
    ["Repeat doses","Needed during longer procedures, not if surgery is under 2 hours"],
    ["Stop","At the end of the procedure, never beyond 24 hours after"],
    ["Delayed sternal or abdominal closure","Optimal duration is not well defined in adults or children"],
    ["Cefazolin is the agent of choice for","Head and neck, gastroduodenal, biliary tract, gynecologic and clean procedures"]
  ]},
  {title:"The appendix series", caption:"Three states, three answers.", head:["State","Drug of choice","Why"], rows:[
    ["Appendicitis","An antimicrobial","To prevent infection, not to prevent rupture"],
    ["Congestive appendix","Cefazolin","Standard clean-contaminated cover"],
    ["Ruptured appendix","Cefoxitin","Anaerobes are now present and the microbes differ"],
    ["Rupture found at operation on cefazolin","Add metronidazole","Cefazolin has no anaerobic coverage"]
  ]},
  {title:"Non-surgical prophylaxis examples", caption:"Infection, agent and timing.", head:["Setting","Regimen"], rows:[
    ["Leptospirosis","Doxycycline"],
    ["High risk of infective endocarditis","Single dose of oral amoxicillin, 30 minutes to 1 hour before or 2 hours after"],
    ["Endocarditis alternatives","IV ampicillin or ceftriaxone, or a macrolide or clindamycin"],
    ["Meningococcal contacts","A short course of rifampin, post-exposure"],
    ["Latent tuberculosis","Rifampin 4 months or isoniazid 9 months, which is preemptive"]
  ]},
  {title:"Approach to empiric therapy", caption:"Five steps in order.", head:["Step","Content"], rows:[
    ["1. Clinical diagnosis","Formulate a clinical diagnosis of microbial infection"],
    ["2. Specimens","Urine culture, CBC, urinalysis, urine nitrite, urine leukocyte, blood culture if sepsis is suspected. Urine culture is the gold standard in UTI"],
    ["3. Microbiologic diagnosis","Know the common etiologic agent for the specific diagnosis"],
    ["4. Necessity","Viral infections should not be given antimicrobials. Treat when there is significant risk of severe morbidity, and for public health reasons"],
    ["5. Institute treatment","Based on the microbiological and clinical diagnosis"]
  ]},
  {title:"Empiric against definitive", caption:"Separated by one fact: is the organism known.", head:["Feature","Empiric","Definitive"], rows:[
    ["Organism","Not yet identified","Identified by culture"],
    ["Spectrum","Broad","Narrow"],
    ["Number of agents","Often a combination","Monotherapy preferred, to decrease toxicity"],
    ["The move between them","","De-escalation or streamlining"]
  ]},
  {title:"When a combination is used", caption:"Three situations with their examples.", head:["Situation","Example"], rows:[
    ["Emergency situations","Neonatal meningitis: ampicillin plus cefotaxime, or high dose ceftriaxone"],
    ["Delaying resistance","Tuberculosis on quadruple therapy"],
    ["Mixed infections","Ruptured appendicitis: add metronidazole to cefazolin"]
  ]},
  {title:"Rationale and indications for combinations", caption:"Why, and where.", head:["Rationale","Indication in practice"], rows:[
    ["Broad-spectrum empiric therapy in seriously ill patients","Antiretroviral therapy for AIDS"],
    ["Treat polymicrobial infections","Antiviral treatment for hepatitis B and C"],
    ["Decrease the emergence of resistant strains","Tuberculosis, M. avium-intracellulare and leprosy"],
    ["Decrease dose-related toxicity","Antimalarials: atovaquone-proguanil, artemether-lumefantrine"],
    ["Obtain enhanced inhibition or killing","Cryptococcus neoformans: flucytosine and amphotericin B. Febrile neutropenia: a fluoroquinolone plus amoxicillin-clavulanate"]
  ]},
  {title:"Synergism and antagonism", caption:"Three mechanisms against two.", head:["Direction","Mechanism","Example"], rows:[
    ["Synergism","Sequential blockade","Trimethoprim and sulfamethoxazole in the folate pathway"],
    ["Synergism","Blockade of drug-inactivating enzymes","Clavulanic acid, sulbactam and tazobactam against penicillinases"],
    ["Synergism","Enhanced drug uptake","Ampicillin increasing entry of gentamicin"],
    ["Antagonism","Inhibition of cidal activity by static agents","Tetracycline or chloramphenicol with a cell wall agent"],
    ["Antagonism","Induction of enzymatic inactivation","Imipenem, cefoxitin or ampicillin inducing beta-lactamase, with piperacillin"],
    ["Definition of synergism","","A fourfold or greater reduction in the MIC or MBC of each drug"]
  ]},
  {title:"Choosing the agent", caption:"The three groups of factors.", head:["Group","Factors"], rows:[
    ["Host","Concomitant disease states, prior adverse effects, impaired elimination or detoxification, age, pregnancy status, epidemiologic exposure"],
    ["Pharmacologic","Kinetics of absorption, distribution and elimination, delivery to the site of infection, potential toxicity, interactions with other drugs"],
    ["Pharmacodynamic","Pathogen susceptibility testing, cidal against static activity, synergism, antagonism and postantibiotic effects"]
  ]},
  {title:"MIC, AUC and Cmax", caption:"Three definitions that the indices are built from.", head:["Parameter","Definition"], rows:[
    ["MIC","The lowest concentration that completely inhibits growth in vitro, and the primary measure of antibiotic activity"],
    ["AUC","A measure of both the extent of drug absorbed and its persistence in the body, and the most reliable reflection of the extent of absorption"],
    ["Cmax","The highest blood concentration after a dose, within a few hours orally and almost immediately after an intravenous dose"]
  ]},
  {title:"Bactericidal and bacteriostatic agents", caption:"The trans's second Table No. 1.", head:["Bactericidal","Bacteriostatic"], rows:[
    ["Aminoglycosides, bacitracin, beta-lactams, daptomycin, isoniazid, ketolides","Chloramphenicol, clindamycin, ethambutol, macrolides"],
    ["Metronidazole, polymyxins, pyrazinamide","Nitrofurantoin, novobiocin, oxazolidinones"],
    ["Quinolones, rifampin, vancomycin","Sulfonamides, tetracyclines, tigecycline, trimethoprim"],
    ["Rule of thumb","Cidal and cell wall go together. Static covers the protein synthesis inhibitors and the quinolones"],
    ["Caveat","The classification is not absolute, since a cidal drug may become static depending on the organism"]
  ]},
  {title:"Concentration-dependent against time-dependent", caption:"The contrast the module keeps returning to.", head:["Feature","Concentration-dependent","Time-dependent"], rows:[
    ["Drugs","Aminoglycosides, quinolones","Beta lactams, vancomycin"],
    ["What drives killing","The dose, that is the peak reached","The time spent above the MIC"],
    ["Indices","Cmax over MIC, AUC over MIC","T above MIC"],
    ["Postantibiotic effect","Prolonged, 2 to 6 hours","Very short or none, especially against Gram-negatives"],
    ["Dosing","Can be given once daily","Frequent dosing, or prolonged or continuous infusion"],
    ["Ceiling","Higher peaks keep helping","Above four times the MIC the extra killing is only modest"]
  ]},
  {title:"Ways to increase T above MIC", caption:"Five levers, plus the reason they are needed.", head:["Lever","Note"], rows:[
    ["Why it is needed","These agents do not exhibit a postantibiotic effect"],
    ["Increase the dose",""],
    ["Increase the dosing frequency",""],
    ["Improve the pharmacokinetic profile","For example an extended-release formulation"],
    ["Increase the duration of infusion or infuse continuously","Vancomycin over 2 hours, ampicillin over 30 minutes, meropenem over 3 hours"],
    ["Interfere with elimination","Probenecid"]
  ]},
  {title:"The postantibiotic effect", caption:"Definition, reasons and consequences.", head:["Item","Detail"], rows:[
    ["Definition","Persistent suppression of bacterial growth after limited exposure to an antimicrobial agent"],
    ["What it reflects","The time required for bacteria to return to logarithmic growth"],
    ["Reason 1","Slow recovery after reversible non-lethal damage to cell structures"],
    ["Reason 2","Persistence of the drug at a binding site or within the periplasmic space"],
    ["Reason 3","Need to synthesize new enzymes before growth can resume"],
    ["Against Gram-negative bacilli","Significant effects are limited to carbapenems and agents inhibiting protein or DNA synthesis"],
    ["Consequence","Azithromycin once daily. Co-amoxiclav every 8 hours or twice daily"]
  ]},
  {title:"Route and bioavailability", caption:"When to go intravenous, and when oral will do.", head:["Item","Detail"], rows:[
    ["Intravenous preferred","Critically ill patients, bacterial meningitis or endocarditis, nausea, vomiting, gastrectomy, ileus or impaired oral absorption, and drugs poorly absorbed orally"],
    ["Same bioavailability either way","Tetracycline, trimethoprim, sulfamethoxazole, metronidazole, the quinolones, rifampicin"],
    ["The rule that follows","If bioavailability is the same, choose per orem: less pain, same efficacy"]
  ]},
  {title:"Drug elimination", caption:"Table No. 8 of the trans.", head:["Mode","Drugs"], rows:[
    ["Renal","Acyclovir, aminoglycosides, amphotericin B, most cephalosporins, fluconazole, fluoroquinolones, penicillin, sulfonamides, tetracycline except doxycycline, TMP-SMZ, vancomycin"],
    ["Hepatic","Amphotericin B, ampicillin, cefoperazone, chloramphenicol, clindamycin, erythromycin, isoniazid, most azoles except fluconazole, nafcillin, rifampin"],
    ["Hemodialysis","Acyclovir and most antivirals, aminoglycosides, cephalosporins but not cefonicid, cefoperazone or ceftriaxone, penicillin but not nafcillin, sulfonamide"],
    ["The cephalosporin rule","All cephalosporins require renal dose adjustment except ceftriaxone"]
  ]},
  {title:"Pregnancy and the neonate", caption:"Each prohibition with its mechanism.", head:["Drug","Harm","Mechanism"], rows:[
    ["Tetracycline","Tooth enamel dysplasia, inhibited bone growth","Chelates calcium in growing teeth and bone"],
    ["Sulfonamides","Kernicterus in neonates","Displaces bilirubin from albumin"],
    ["Chloramphenicol","Gray baby syndrome","Glucuronidation is undeveloped in neonates"],
    ["Fluoroquinolones","Not recommended in pregnancy or small children","Affects the growth of cartilage"],
    ["Antivirals and antifungals","Caution during pregnancy",""],
    ["Safest of the common antibacterials","Azithromycin",""]
  ]},
  {title:"Drug interactions", caption:"Inducers, inhibitors and toxic pairs.", head:["Item","Detail"], rows:[
    ["Enhanced nephrotoxicity and ototoxicity","An aminoglycoside with a loop diuretic, vancomycin or cisplatin"],
    ["Erythromycin inhibits metabolism of","Clozapine, lidocaine, loratadine, phenytoin, quinidine, sildenafil, theophylline, warfarin"],
    ["Ketoconazole inhibits metabolism of","Caffeine, carbamazepine, cyclosporine, statins, methadone, oral contraceptives, phenytoin, sildenafil, verapamil, zidovudine"],
    ["Inducer","More metabolism, lower drug levels. Rifampin"],
    ["Inhibitor","Less metabolism, higher drug levels. Ketoconazole and the macrolides"],
    ["Macrolides and CYP3A4","Erythromycin and clarithromycin inhibit it. Azithromycin does not appear to inhibit hepatic drug metabolism"],
    ["Macrolide consequences","Midazolam and triazolam, ergot alkaloids with ischemic reactions, sildenafil and relatives, statins with rhabdomyolysis, tacrolimus toxicity"]
  ]},
  {title:"Monitoring", caption:"Duration, serum levels and toxicity.", head:["Item","Detail"], rows:[
    ["Duration depends on","The pathogen, the site of infection and host factors"],
    ["Rule of thumb","Continue for 7 to 10 days after the patient becomes afebrile, longer for meningitis and tuberculosis"],
    ["Monitor levels when","A direct concentration-effect relationship exists, interpatient variability is substantial, the therapeutic window is narrow, toxicity is delayed or hard to measure, and an accurate assay exists"],
    ["Toxicity management","Obtain a clear history of drug allergy. Adverse reactions cluster in neonates, geriatric patients, renal failure patients and AIDS patients"]
  ]},
  {title:"Mechanisms of bacterial resistance", caption:"Four ways to keep the drug from its target.", head:["Mechanism","Detail"], rows:[
    ["Reduced entry","Gram-negative drugs enter through porin channels. Absent or mutated porins slow or prevent entry"],
    ["Enhanced export","Efflux pumps: multidrug and toxin extruder, major facilitator superfamily, small multidrug resistance, resistance nodulation division exporters, ABC transporters"],
    ["Destroying enzymes","Beta-lactamases and aminoglycoside-modifying enzymes"],
    ["Altered target","Changed amino acid composition and conformation, so the drug binds with reduced affinity"],
    ["How resistance arises","Acquired genetic elements, mutation under antibiotic pressure, or constitutive induction"],
    ["What a mutation can hit","The target protein, a transport protein, an activating or inactivating protein, or a regulatory gene or promoter"]
  ]},
  {title:"Susceptibility and misuse", caption:"What defeats a correct drug, and what makes a wrong one.", head:["Group","Content"], rows:[
    ["Factors determining susceptibility","Concentration at the site of infection, local factors of low pH, high protein concentrations and anaerobic conditions, and antibiotic resistance"],
    ["Misuses of antibiotics","Treatment of nonresponsive infections, therapy of fever of unknown origin, improper dosage, inappropriate reliance on chemotherapy alone, lack of adequate bacteriologic information"]
  ]},
  {title:"Source notes for this module", caption:"Slips in the trans, kept as written with the correction noted.", head:["In the trans","What is meant"], rows:[
    ["Every page footer reads Module 1","The module is Module 10, as the title page and outline say"],
    ["Table No. 1 is used twice","Once for the classification table and once for the bactericidal and bacteriostatic list"],
    ["Figures No. 1, No. 2 and No. 4","Three views of the same categories of therapy timeline"],
    ["Table No. 9 and Table No. 10 crops both read TABLE 51-6","Two different book tables printed with the same label"],
    ["Trimethoprim blocks dihydropteroate reductase","Figure No. 5 shows dihydrofolate reductase, which is the standard target"],
    ["Cindemycin and Tigecycine in Table No. 7","Clindamycin and tigecycline"],
    ["The aminoglycoside paragraph answers Q8 then OD","Once daily is the answer that matches the graph"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
