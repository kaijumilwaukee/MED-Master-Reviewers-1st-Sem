/* PHARM20 1st Sem Prelims · M3 Prescription Writing
   Source: our batch's trans (Dr. Aileen Talavera-Icban, July 7, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m1", module:
{
  id: "m3",
  short: "M3 · Prescription Writing",
  meta: "Module 3 · Dr. Aileen Talavera-Icban · July 7, 2026",
  look: "vivid",
  sections: [
    {
      id: "m3-s1",
      title: "I. Rational Prescribing",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Icban and a book whose title the trans does not give. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}. The outline lists dosage form definitions and storage requirements as subtopics; the trans body has no separate text for dosage form definitions, and storage appears only as one patient counseling item (Section V)."},
        {t:"prose", text:"**Rational prescribing** follows a fixed sequence of steps, from diagnosis to patient education. The trans works through each step with two pediatric examples: a **common cold** and **asthma**."},
        {t:"flow", label:"Diagram 1", title:"Steps of rational prescribing", nodes:[
          {t:"Make a specific diagnosis", sub:"Even a tentative one is needed to move on"},
          {t:"Consider the pathophysiologic implications", sub:"A well-understood disorder allows effective therapy"},
          {t:"Select a specific therapeutic objective", sub:"One for each pathophysiologic process"},
          {t:"Select a drug of choice", sub:"Based on the patient and clinical presentation"},
          {t:"Determine the appropriate dosing regimen", sub:"Set mainly by pharmacokinetics"},
          {t:"Devise a monitoring plan and endpoint", sub:"Effects to watch, duration of therapy"},
          {t:"Plan a program of patient education", sub:"Repeat and reinforce as often as needed"}
        ], caption:"Seven steps in order; each is expanded below with the trans's examples."},
        {t:"head", text:"1. Make a specific diagnosis"},
        {t:"prose", text:"Satisfy the patient's psychological needs. A **specific diagnosis**, ==even if it is tentative==, is required to move to the next step. {BK}"},
        {t:"case", label:"Example", kind:"study", prompt:"A 3 y/o patient with rhinorrhea, low grade fever and sore throat. What is the assessment, and is it suitable to prescribe an antimicrobial?", answer:"Common cold, caused by rhinovirus. No antimicrobial, because the disease is due to a virus.", rationale:"As a pediatrician, the causative agent would be viral; based on the history, the patient is suffering from a **common cold**, whose etiologic agent is **rhinovirus**. Depending on the diagnosis, the prescription would vary."},
        {t:"head", text:"2. Consider the pathophysiologic implications of the diagnosis"},
        {t:"prose", text:"If the disorder is well understood, the physician is in a much better position to offer effective therapy. {BK} The patient should be provided with the appropriate level and amount of information about the pathophysiology."},
        {t:"case", label:"Example", kind:"study", prompt:"A 4 y/o patient presents with cough, especially at night, no fever, with retraction. On auscultation there are wheezes on both lungs, and there is a family history of asthma. What is being considered, and what can be given?", answer:"Hyperactive airway disease (asthma); a bronchodilator such as salbutamol.", rationale:"Since the condition is recurrent, **hyperactive airway disease** is being considered. A bronchodilator (**salbutamol**) can be given; the basis is the pathophysiology of asthma (**bronchoconstriction**), so a bronchodilator drug is given."},
        {t:"head", text:"3. Select a specific therapeutic objective"},
        {t:"prose", text:"A therapeutic objective should be chosen for each of the pathophysiologic processes defined in the second step. {BK}"},
        {t:"head", text:"4. Select a drug of choice"},
        {t:"prose", text:"Selection of the **drug of choice** among drug groups follows from a consideration of the specific characteristics of the patient and the clinical presentation, emphasized as part of **precision medicine**. {BK} Patient characteristics (age, other diseases) should be considered to determine the most suitable drug for management of the present complaint. {BK}"},
        {t:"prose", text:"Asthma example: the pathophysiology is **bronchoconstriction**, the therapeutic objective is to relieve it with bronchodilators, so the drug of choice is the ==beta agonist **salbutamol**==."},
        {t:"head", text:"5. Determine the appropriate dosing regimen"},
        {t:"prose", text:"The dosing regimen is determined primarily by the **pharmacokinetics** of the drug in that patient. {BK} Since the patient is in acute exacerbation and salbutamol is available in different preparations, per orem or inhalation would be considered. ==Inhaled salbutamol has a faster onset of action than per orem==, so inhalation is more effective here."},
        {t:"head", text:"6. Devise a plan for monitoring the drug's action and determine an endpoint for therapy"},
        {t:"prose", text:"Describe to the patient the kind of drug effects that will be monitored and in what way. {BK} The duration of therapy (for some drugs) should be made clear, specifying the changes that the patient might experience. {BK} For the asthma example: until when and how frequently will you prescribe salbutamol?"},
        {t:"head", text:"7. Plan a program of patient education"},
        {t:"prose", text:"The physician and other health team members should be prepared to ==repeat, extend, and reinforce== the information transmitted to the patient as often as necessary. {BK}"},
        {t:"case", label:"Example", kind:"study", prompt:"Asthma example, continued: nebulize the patient once every 4 hours for 3 days. Common adverse effects would be palpitations and tremors. Why do these side effects happen?", answer:"Salbutamol is a beta agonist: palpitations from stimulation of cardiac muscle, and tremors from beta 2 receptor activation.", rationale:"Trans: since it is a beta agonist, cardiac muscles are overstimulated; and since it is a beta agonist, peripheral vasodilation may occur via **B2 receptor** activation, thus the occurrence of tremors."},
        {t:"note", label:"AI suggests", text:"The trans ties tremor to \"peripheral vasodilation\". Beta 2 activation does cause vasodilation, but the **tremor** of salbutamol comes from beta 2 stimulation of ==skeletal muscle==, not from vasodilation. The palpitations fit beta stimulation of the heart."},
        {t:"note", label:"Links to", text:"PHARM20 M8 Adrenergic Agents covers salbutamol and other beta 2 agonists; PED20 covers asthma and the common cold in children."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is an antibiotic not given for the 3-year-old's common cold? 2. Why is a bronchodilator chosen for asthma? 3. Why is inhaled salbutamol preferred in acute exacerbation?", answer:"1. The common cold is caused by rhinovirus, and antimicrobials do not treat viral disease. 2. The pathophysiology of asthma is bronchoconstriction, so the therapeutic objective is to reverse it with a bronchodilator. 3. Inhalation gives a faster onset of action than per orem."}
      ]
    },
    {
      id: "m3-s2",
      title: "II. Prescription Rules and Elements",
      blocks: [
        {t:"head", text:"Administrative Order No. 62 (Series of 1989)"},
        {t:"prose", text:"**Administrative Order No. 62 (Series of 1989)** is the set of rules and regulations to implement prescribing requirements under the **Generics Act (R.A. No. 6675)**. A.O. No. 62 was issued by the **Department of Health (DOH)**. {OT} It formally adopted the **Philippine National Drug Formulary (PNDF)** as the official list of medicines approved for procurement by government health facilities. {OT}"},
        {t:"note", label:"AI suggests", text:"The trans outline gives the series year as `1998`, while the body gives `1989`. The Generics Act is R.A. 6675 of 1988, and its implementing A.O. No. 62 is from `1989`, so the body's year is the likely one: A.O. No. 62 (Series of 1989)."},
        {t:"head", text:"R.A. 5921: Pharmacy Act"},
        {t:"prose", text:"In accordance with **R.A. 5921**, the Pharmacy Act as amended, all prescriptions should contain:"},
        {t:"list", items:["The patient's **name, age, sex**.","The prescriber's name, office address, professional registration number, and **professional tax receipt number**.","The **date** of prescription."]},
        {t:"head", text:"Prescription"},
        {t:"prose", text:"A **prescription** is a ==written order and instruction of a validly-registered physician, dentist or veterinarian== for the use of a specific medicine (or medical device) for a specific patient. It should be **complete and legible**. Local language may be used in the prescription, especially for the instructions, for better patient understanding. {OT} Check for compliance, particularly during follow-up. {OT}"},
        {t:"prose", text:"Factors that would affect treatment failure include an incorrect drug, incorrect dosage, poor patient education, wrong instruction, wrong diagnosis and **illegible writing**. {OT}"},
        {t:"checks", label:"Diagram 2", title:"Factors that would affect treatment failure", tone:"danger", items:[
          {t:"Incorrect drug", sub:"Not appropriate for the condition"},{t:"Incorrect dosage"},{t:"Patient was not educated well"},{t:"Wrong instruction"},{t:"Wrong diagnosis"},{t:"Illegible writing"}
        ]},
        {t:"head", text:"Elements of the prescription"},
        {t:"figtext", fig:{slot:"m3-f1", label:"Figure No. 1", caption:"Prescription: numbered elements on a blank form.", describes:"A blue prescription pad numbered by element: prescriber name, degree, clinic address and contact number at the top (John B. Doe MD, 234 South Northeast Dr West City, CA 99499, (234) 555-6799); then date, patient name and address; the Rx area with drug name and strength and quantity; the directions; refills and signature with state license number at the bottom."}, head:"Elements 1 to 7", paras:["Elements `1-4` are the **prescriber's** information: 1, name of the prescriber (John B. Doe); 2, license classification, the professional degree (MD); 3, address of the clinic (234 South Northeast Dr West City, CA 99499); 4, office contact number ((234) 555-6799).","Elements `5-7` are mostly **patient** information: 5, date issued; 6, complete name of patient; 7, address of the patient."]},
        {t:"table", title:"Parts of the prescription", head:["Part","What it holds","Trans notes"], rows:[
          ["**Superscription**","Name and age of the patient, date of prescription, and the Rx symbol","The ==date== is important because without it some patients would reuse the prescription. **Rx** means \"recipe\" or \"take thou\""],
          ["**Inscription**","Drug name and strength; quantity","Drug name: amoxicillin; strength: `250 mg` capsule"],
          ["**Signa**","Instructions to the patient","Ex: give `5 mL` 3x a day for 7 days for treatment of tonsilitis; `5 mL` 3x a day after meals, since some drugs' absorption may be altered by food intake"],
          ["**Subscription**","Instruction to the pharmacist","How many to dispense? Will there be refills?"],
          ["**Prescriber block**","Name with signature; license number",""]
        ]},
        {t:"head", text:"Computing the quantity", lvl:2},
        {t:"case", label:"Question", kind:"question", prompt:"Amoxicillin `250 mg` capsule will be taken 3x a day for 7 days. How many capsules will you dispense?", answer:"21 capsules.", rationale:"Computation: `3 x 7` = `21`."},
        {t:"case", label:"Question", kind:"question", prompt:"A patient takes amoxicillin `250mg/5ml`, `5 mL` 3x a day for 7 days, and the available preparation is `60 mL`. How many bottles will you dispense?", answer:"2 bottles of 60 mL.", rationale:"Computation: `5 mL` x 3x a day x 7 days = `105 mL`, so two `60 mL` bottles. Other available amoxicillin preparations: `30 mL`, `60 mL`, `105 mL`."},
        {t:"head", text:"Refills", lvl:2},
        {t:"prose", text:"**Refills** mean the prescription can be reused; state how many times (ex: refill twice). Example from the trans: one capsule 3x a day for 7 days, and you only dispensed `11`: this can be refilled once, but there would be an excess of one."},
        {t:"head", text:"Sample: lacidipine", lvl:2},
        {t:"figrow", figs:[
          {slot:"m3-f2", label:"Figure No. 2", caption:"Lacidipine (brand Lacipil), 6 mg tablet.", describes:"A blister box labelled Lacipil, lacidipine `6mg` tablet."},
          {slot:"m3-f3", label:"Figure No. 3", caption:"Sample prescription for lacidipine.", describes:"Handwritten: Lacidipine 6 mg tablet (Lacipil), dispense 28 tablets, signa: take one tablet by mouth once a day for the treatment of hypertension."}
        ]},
        {t:"list", items:["Generic name: **lacidipine**; brand name: **Lacipil**; strength: `6mg`.","For generalization, use `28` days ==instead of 1 month==; therefore dispense `28` tablets."]},
        {t:"key", label:"Additional information", items:["Not included in the photo, but important: the ==age and sex== of the patient.","Don't forget to write your **name and license number** (student number for exams).","Warning: watch out for hypersensitivity reactions; if there are signs of allergy, ==stop the medication==. {OT}"]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why must the date be on every prescription? 2. Why does the signa say \"after meals\" for some drugs? 3. Why use 28 days instead of 1 month?", answer:"1. Without a date some patients would reuse the prescription. 2. Some drugs' absorption may be altered by food intake. 3. It standardizes the count (28 tablets) instead of leaving a month's length open."}
      ]
    },
    {
      id: "m3-s3",
      title: "III. Preventing Critical Prescribing Errors",
      blocks: [
        {t:"prose", text:"When you prescribe, always **double check** your prescription as well as the medication chart (if the patient is admitted in a hospital)."},
        {t:"table", title:"Rules for writing numbers and instructions", head:["Rule","Why"], rows:[
          ["**Never use a trailing zero**: write `5mg`, never `5.0 mg`","It can be misread as `50 mg` if the decimal is faint"],
          ["**Always use a leading zero** for fractions: write `0.5 mL`, never `.5 mL`","It can be misread as `5 mL`"],
          ["Avoid \"**Take as directed**\"","A major risk: the patient may forget verbal instructions given in the clinic; the complete indication and explicit intervals must be permanently printed on the bottle's label"],
          ["Be specific about the indication","Instead of \"take Ibuprofen every 6 hours for pain\", write \"take **Ibuprofen** every 6 hours for ==SEVERE== pain\""],
          ["When using **as needed**, write what it is for","Ex: give `1 ml` **simethicone** as needed for bloating"],
          ["As much as possible, ==never use abbreviations==","Some abbreviations may be misunderstood"]
        ]},
        {t:"table", title:"Table No. 1 · Preventing critical prescribing errors", head:["Ambiguous Latin abbreviation","High-risk misinterpretation","Safe practice alternative"], rows:[
          ["**qd** (every day)","Misread as **qid** (four times daily)","Write \"once daily\""],
          ["**prn** (as needed)","Lacks threshold for patient direction","Write \"as needed for [symptom]\""],
          ["**u** or **IU** (units)","Misread as `0` or `4`","Write out the word \"units\""],
          ["**gtt** (drops)","Misread as grams or mg","Write out the word \"drops\""]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is \"5.0 mg\" dangerous? 2. Why is \"prn\" alone not enough?", answer:"1. If the decimal is faint it reads as 50 mg, a tenfold overdose. 2. It gives no threshold: the patient does not know for which symptom to take it, so write \"as needed for [symptom]\"."}
      ]
    },
    {
      id: "m3-s4",
      title: "IV. Section 3 of the Generics Act (Prescribing)",
      blocks: [
        {t:"prose", text:"==Generic names shall be used in all prescriptions.== For drugs with a **single active ingredient**, the generic name of that active ingredient is used. For drugs with **two or more active ingredients**, the generic name as determined by the **Philippine FDA** shall be used."},
        {t:"figrow", figs:[
          {slot:"m3-f4", label:"Figure No. 4", caption:"Sample drug with two active ingredients: Zykast.", describes:"A box of Zykast, levocetirizine dihydrochloride plus montelukast sodium tablets."},
          {slot:"m3-f5", label:"Figure No. 5", caption:"Sample prescription for the combination.", describes:"Handwritten: Levocetirizine 5 mg + Montelukast 10 mg tablet (Zykast), with quantity and signa."}
        ]},
        {t:"list", items:["Generic name: **levocetirizine** `5mg` and **montelukast** `10mg`.","No need to write the salt or sodium.","Per the Philippine FDA guidelines it is written as \"Levocetirizine 5mg + Montelukast 10mg\".","This combination has several formulations, hence the **strength** of the drug should be included."]},
        {t:"head", text:"The generic name must be written in full, but the salt or chemical form may be abbreviated"},
        {t:"list", items:[
          "The symbol **Rx** means prescription; it originated in medieval manuscripts as an abbreviation of the Latin verb **recipe**.",
          "Trans: the imperative form is \"recipere\", which means \"to take\" or \"take thus\".",
          "Example: **losartan potassium**: physicians can write Losartan K or Losartan alone.",
          "For **RiteMed** losartan, write Losartan (RiteMed), since RiteMed has a lot of products."
        ]},
        {t:"note", label:"AI suggests", text:"The trans reverses the Latin: **recipere** is the verb (\"to take\"), and ==**recipe** is its imperative== (\"take thou\"), which is what Rx abbreviates."},
        {t:"head", text:"The generic name must be clearly written immediately after the Rx symbol or on the order chart"},
        {t:"list", items:[
          "The **pharmaceutical form** (e.g., tablet, oral solution, eye ointment) should also be stated.",
          "The **strength** of the medicine should be stated in standard units using abbreviations consistent with the ==Systeme International (SI)==.",
          "Avoid decimals whenever possible; if unavoidable, a **zero** should be written before the decimal point."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why must the strength be written for the levocetirizine-montelukast combination? 2. Why write \"Losartan (RiteMed)\" instead of just RiteMed?", answer:"1. The combination has several formulations, so the strength tells the pharmacist which one. 2. RiteMed has a lot of products, so the brand alone does not identify the drug; the generic comes first."}
      ]
    },
    {
      id: "m3-s5",
      title: "V. Patient Counseling",
      blocks: [
        {t:"prose", text:"As a doctor, ==your job does not end in writing the prescription==. It is important to communicate the prescription to the patient and provide all the necessary information, such as the side effects, dosage and directions for use. Counseling covers:"},
        {t:"list", ord:true, items:[
          "The medication's name (generic), indication, and when appropriate to use.",
          "The medication's expected onset of action and what to do if the action does not occur.",
          "The medication's route, dosage form, dosage, and administration schedule (including duration of therapy).",
          "Directions for use, including education about drug devices.",
          "Proper **storage** requirements.",
          "Common or important drug-drug or drug-food interactions.",
          "Potential common and severe adverse effects and actions to prevent or minimize their occurrence.",
          "What the patient should do to monitor his or her therapeutic response or when side effects develop.",
          "What actions the patient should take if the intended therapeutic response is not obtained or if side effects develop.",
          "Proper **disposal** of contaminated, discontinued, or unused medications."
        ]},
        {t:"head", text:"State how the medication is taken"},
        {t:"prose", text:"Inform patients how they will take the medication and indicate it in the prescription (such as per orem or inhalation). Example: the probiotic **Bacillus clausii** is available in a **nebule**; tell the patient to take the nebule ==by mouth==, because they may mistake it for a nebulizer medicine and inhale it. For a **suppository**, instruct them how to use it (such as insert suppository ==per rectum==), because they might mistake it for a capsule."},
        {t:"case", label:"Why?", kind:"question", prompt:"Why must a Bacillus clausii prescription say \"by mouth\"?", answer:"It comes in a nebule, so the patient may mistake it for a nebulizer medicine and inhale it instead of drinking it."}
      ]
    },
    {
      id: "m3-s6",
      title: "VI. Incorrect Prescriptions",
      blocks: [
        {t:"prose", text:"Incorrect prescriptions fall into three types: **erroneous**, **violative** and **impossible**. What the pharmacist does depends on the type."},
        {t:"table", head:["Feature","Erroneous","Violative","Impossible"], rows:[
          ["Defined by","Brand name precedes the generic name; the generic name is the one in parenthesis; the brand name is not in parenthesis; more than one drug product on one form (amended in A.O. No. 90)","Generic name not written; generic name not legible while a legible brand name is written; brand name indicated with added instructions (such as \"no substitution\") that obstruct, hinder or prevent proper dispensing","Only the generic name is written but it is not legible; the generic name does not correspond to the brand name; both generic and brand names are not legible; the drug product is not registered with the BFAD"],
          ["Filled? (key)","==Shall be filled==","Shall **not** be filled","Shall **not** be filled"],
          ["Kept and reported","Kept and reported by the pharmacist to the nearest DOH Office","Kept and reported to the nearest DOH Office","Kept and reported to the nearest DOH Office"],
          ["Pharmacist also","","Advises the prescriber of the problem and/or instructs the customer to get the proper prescription","Advises the prescriber and instructs the customer to get the proper prescription; the local DOH Office gives written notice to the erring doctor and transmits the report to the **Professional Regulation Commission (PRC)** or the fiscal's office for appropriate action"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes \"Shall fe filled\" for erroneous prescriptions; the reading is **shall be filled**. It lists \"more than one drug product on one form\" with \"(Amended in AO No. 90)\": A.O. No. 90 amended this rule, which is why Figure No. 17 below, with two drugs on one form, is shown as a correct prescription. \"BFAD\" is the former name of the Philippine **FDA**."},
        {t:"head", text:"Examples discussed in the lecture"},
        {t:"figrow", figs:[
          {slot:"m3-f6", label:"Figure No. 6", caption:"Erroneous: the brand name is not in parenthesis.", describes:"Losartan 100 mg/tablet, then Lifezar on the next line without parentheses; dispense 28 tablets; signa: take one tablet by mouth once a day for one month; do not refill. The brand should be written in parenthesis form (Lifezar)."},
          {slot:"m3-f7", label:"Figure No. 7", caption:"Violative: no generic name.", describes:"Lifezar 100 mg/tablet only, dispense 28 tablets, signa once a day for one month for hypertension. No generic name is written."}
        ]},
        {t:"figrow", figs:[
          {slot:"m3-f8", label:"Figure No. 8", caption:"Violative: \"No substitution\" added.", describes:"Cefalexin 250mg/5 ml suspension (Cefalin), dispense 2 bottles 60 ml, signa 5 ml 3x a day for 7 days for skin infection, with \"No substitution\" written below."},
          {slot:"m3-f9", label:"Figure No. 9", caption:"Impossible: not legible.", describes:"A scrawled prescription on a Juan de la Cruz M.D. pad dated July 18, 2017; the drug name, strength and signa cannot be read."}
        ]},
        {t:"head", text:"Incorrect prescription exercise: identify the error", lvl:2},
        {t:"figrow", figs:[
          {slot:"m3-f10", label:"Figure No. 10", caption:"Erroneous: brand first, generic in parentheses.", describes:"Calcibloc 30 mg (Nifedipine), dispense 90 capsules, signa: take one capsule by mouth once a day for one month, do not refill."},
          {slot:"m3-f11", label:"Figure No. 11", caption:"Violative: \"No substitution\".", describes:"Amoxicillin 500mg/capsule (Amoxil), dispense 21 capsules, take 1 capsule 3x a day for 7 days for bacterial infection, no refill, no substitution."}
        ]},
        {t:"table", title:"Answers to the exercise", head:["Figure","Type","Error"], rows:[
          ["Figure No. 10","**Erroneous**","The one inside the parentheses should be the brand name, not the generic name; the generic name should precede the brand name"],
          ["Figure No. 11","**Violative**","\"NO SUBSTITUTION\""],
          ["Figure No. 12","**Erroneous**","The brand name is not in parentheses"],
          ["Figure No. 13","**Impossible**","The brand name does not correspond to the generic name"],
          ["Figure No. 14","**Erroneous**","The one inside the parentheses should be the brand name; the generic name should precede the brand name"],
          ["Figure No. 15","**Erroneous**","The generic name is the one in parenthesis"]
        ]},
        {t:"figrow", figs:[
          {slot:"m3-f12", label:"Figure No. 12", caption:"Erroneous: brand not in parentheses.", describes:"Amoxicillin 500mg/capsule, Amoxil on the next line without parentheses, dispense 21 capsules, 3x a day for 7 days for bacterial infection, no refill."},
          {slot:"m3-f13", label:"Figure No. 13", caption:"Impossible: brand does not correspond to the generic.", describes:"Paracetamol 100mg/ml (Disudrin), dispense one bottle, take 0.5 ml 2x a day for 3 days for nasal congestion; Disudrin is not a paracetamol brand."},
          {slot:"m3-f14", label:"Figure No. 14", caption:"Erroneous: brand outside, generic inside the parentheses.", describes:"Meptin 5mcg/ml syrup (Procaterol), dispense 1 bottle, take 5 ml 2x a day for 7 days for cough."}
        ]},
        {t:"figure", slot:"m3-f15", label:"Figure No. 15", caption:"Erroneous: the generic name is in parenthesis.", describes:"(Nifedipine) 5 mg written in parentheses above Calcibloc, dispense 90 capsules, take one capsule by mouth 3x a day for one month, do not refill."},
        {t:"head", text:"Correct prescription examples", lvl:2},
        {t:"figrow", figs:[
          {slot:"m3-f16", label:"Figure No. 16", caption:"Correct prescription: generic first, brand in parentheses.", describes:"Amoxicillin 500mg/capsule (Amoxil), dispense 21 capsules, take 1 capsule 3x a day for 7 days for bacterial infection, no refill."},
          {slot:"m3-f17", label:"Figure No. 17", caption:"Correct prescription with two drugs on one form.", describes:"Amoxicillin 500 mg/capsule (Amoxil), dispense 21 capsules, one capsule by mouth 3x a day for 7 days; Paracetamol 500 mg/tablet (Biogesic), dispense 20 tablets, one tablet every four hours for fever; signed with license and PTR numbers."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is an erroneous prescription filled while a violative one is not? 2. Why is \"no substitution\" violative?", answer:"1. An erroneous prescription still names the generic, only in the wrong format, so the drug can be dispensed; a violative one lacks or hides the generic or blocks dispensing. 2. It tends to obstruct, hinder or prevent proper dispensing of the generic."}
      ]
    },
    {
      id: "m3-s7",
      title: "VII. Prescription Writing Exercises",
      blocks: [
        {t:"head", text:"Case 1"},
        {t:"figtext", fig:{slot:"m3-f18", label:"Figure No. 18", caption:"Case 1 sample: Angel Sy, 25 yr old with a fever, Angeles City.", describes:"A blank Angeles University Foundation prescription form beside a box of Paracetamol (Biogesic) tablets."}, head:"Paracetamol for fever", paras:["Other information given: **paracetamol** `500 mg` tablet; frequency: every 4 hours **PRN for fever** `37.8°C` and above.","If you fail to write ==as needed for fever==, even if the patient has no fever, he can take it every 4 hours (round the clock)."]},
        {t:"head", text:"Case 2"},
        {t:"figure", slot:"m3-f19", label:"Figure No. 19", caption:"Case 2 sample: amoxicillin-clavulanic acid for a 12 kg child.", describes:"Angel Sy, 2-year-old female, Angeles City, weight 12 kg, exudative tonsillopharyngitis. Amoxicillin-clavulanic acid 400mg/57mg/5ml oral suspension 3ml 2x a day for 10 days. Working: 20-40 mg/kg/day; 12 x 40 mg/kg = 480 mg/day; preparations 400 mg + 57 mg/5ml (35 ml or 70 ml), 200 mg/28.5 mg/5ml, 250 mg/62 mg/5ml; 480 x 5/400 = 6 ml, divided by 2 = 3 ml 2x a day for 7 days = 42."},
        {t:"prose", text:"Some preparations contain **two components**, like **amoxicillin with clavulanic acid**; compute the dose of the ==amoxicillin== component, then **cross multiply** with the preparation (`400mg` in `5mL`). Although the preparation is `457mg` per `5mL`, the amoxicillin in it is only `400mg`."},
        {t:"flow", label:"Diagram 3", title:"Case 2 computation", nodes:[
          {t:"Choose the dose", sub:"Amoxicillin 20 - 40 mg/kg/day; use 40 mg"},
          {t:"Daily amount", sub:"12 kg x 40 mg = 480 mg/day"},
          {t:"Convert to volume", sub:"Cross multiply with 400 mg in 5 mL: 480 x 5 ÷ 400 = 6 mL/day"},
          {t:"Divide by frequency", sub:"Given twice: 6 mL ÷ 2 = 3 mL twice a day for 7 days"}
        ]},
        {t:"note", label:"Source note", text:"The trans text uses `20 - 40 mg` (per kg per day, as the figure shows) and ends at \"3 mL twice a day for 7 days\", while the figure's heading line reads \"for 10 days\" and its last line \"for 7 days = 42\". The text's 7 days is kept."},
        {t:"head", text:"Case 3"},
        {t:"list", items:["**Paracetamol** `10mg/kg/dose`; patient's weight: `10kg`.","Computation: `10kg x 10mg/kg/dose = 100mg` (the result is in mg since kg cancels).","You would not prescribe `100mg` every 4 hours to a pediatric patient: it should be in **mL volume**, and the preparation is available in `100mg/mL`.","How many mL? `100mg/100mg per mL` = `1mL`."]},
        {t:"head", text:"Case 4"},
        {t:"list", items:["**Amoxicillin** `250mg/5mL`; patient's weight: `15kg`.","Dose: `25-50mg/kg/day`, 3x a day; use `50mkd` (50 mg/kg/day)."]},
        {t:"note", label:"AI explains", text:"The trans stops at the dose. Following the same steps as Case 2: 15 kg x 50 mg/kg/day gives the daily amoxicillin amount; divide by 3 for each dose, then convert with 250 mg in 5 mL. Work it out yourself before checking with your lecturer's answer."},
        {t:"head", text:"Reference tables in the trans"},
        {t:"figure", slot:"m3-f20", label:"Figure No. 20", caption:"Symbols and abbreviations used in prescription, PNF.", describes:"A two-column list of Latin abbreviations and meanings, for example a (before), ac (before meals), bid (twice a day), gtt (drops), hs (at bedtime), od (right eye), os (left eye), ou (both eyes), pc (after meals), po (by mouth), prn (when needed), q (every), qd (do not use; write daily), qid (four times a day), stat (at once), tid (three times a day), u (do not use; write units). Several entries carry \"do not use\" warnings."},
        {t:"figure", slot:"m3-f21", label:"Figure No. 21", caption:"List of medical abbreviations.", describes:"Symbols and abbreviations from ACE (angiotensin-converting enzyme) to XDR-TB (extensively drug-resistant tuberculosis), including dosage form terms: cap (capsule), CR (controlled-release), EC (enteric-coated), ER (extended release), MR (modified release), SR (sustained release), DPI (dry powder inhaler), MDI (metered dose inhaler), nebul. (spray), supp. (suppository), susp. (suspension), syr. (syrup), tab. (tablet)."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why must a PRN order say what it is for? 2. Why is the amoxicillin-clavulanic acid dose computed from 400 mg and not 457 mg?", answer:"1. Without \"for fever\" the patient may take it every 4 hours round the clock even without fever. 2. The dose is set for amoxicillin; 457 mg includes the clavulanic acid, while the amoxicillin component is 400 mg per 5 mL."}
      ]
    },
    {
      id: "m3-s8",
      title: "VIII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Rational prescribing → diagnosis, pathophysiology, objective, drug of choice, regimen, monitoring, education.",
          "A.O. No. 62 (1989) → implements the Generics Act (R.A. 6675), adopted the PNDF.",
          "R.A. 5921 → patient name, age, sex; prescriber name, address, PRC and PTR numbers; date.",
          "Superscription (patient, date, Rx), inscription (drug, strength, quantity), signa (patient instructions), subscription (pharmacist instructions).",
          "No trailing zero (`5mg`), always a leading zero (`0.5 mL`).",
          "Erroneous → filled and reported; violative and impossible → not filled, reported to DOH.",
          "Two-component drugs → compute the dose from the main component (amoxicillin `400mg` per `5mL`).",
          "PRN orders must name the symptom (paracetamol for fever `37.8°C` and above)."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Rational Prescribing",
    "Specific diagnosis first, even if tentative",
    "Common cold → rhinovirus → no antimicrobial",
    "Asthma → bronchoconstriction → bronchodilator (salbutamol)",
    "Drug of choice → patient characteristics, precision medicine",
    "Dosing regimen → set mainly by pharmacokinetics",
    "- Inhaled salbutamol → faster onset than per orem",
    "Salbutamol → palpitations and tremors",
    "Patient education → repeat, extend, reinforce",
    "## II. Prescription Rules and Elements",
    "A.O. No. 62 (Series of 1989) → issued by DOH, implements R.A. 6675, adopted the PNDF",
    "R.A. 5921 Pharmacy Act → patient name, age, sex",
    "- Prescriber name, office address, registration number, PTR number, date",
    "Prescription → written order of a physician, dentist or veterinarian",
    "Elements 1-4 → prescriber, elements 5-7 → patient",
    "Superscription → patient, date, Rx (recipe, take thou)",
    "Inscription → drug name, strength, quantity",
    "- Amoxicillin `250 mg` 3x a day for 7 days → `21` capsules",
    "- `5 mL` 3x a day for 7 days → `105 mL` → 2 bottles of `60 mL`",
    "Signa → instructions to the patient",
    "Subscription → instructions to the pharmacist, refills",
    "Lacidipine (Lacipil) `6mg` → 28 days → `28` tablets",
    "## III. Preventing Errors",
    "`5mg` not `5.0 mg` → misread as `50 mg`",
    "`0.5 mL` not `.5 mL` → misread as `5 mL`",
    "qd → misread as qid → write once daily",
    "u or IU → misread as `0` or `4` → write units",
    "gtt → misread as grams or mg → write drops",
    "prn → write as needed for [symptom]",
    "## IV. Generics Act Section 3",
    "Generic names in all prescriptions",
    "Two or more active ingredients → Philippine FDA generic name",
    "- Levocetirizine `5mg` + Montelukast `10mg`, include strength",
    "Salt may be abbreviated → Losartan K or Losartan",
    "RiteMed → Losartan (RiteMed)",
    "State the pharmaceutical form and strength in SI units",
    "Avoid decimals, zero before the decimal point",
    "## V. Patient Counseling",
    "Name, indication, onset, route, dosage, schedule, storage, interactions, adverse effects, disposal",
    "Bacillus clausii nebule → by mouth, not inhaled",
    "Suppository → per rectum, not a capsule",
    "## VI. Incorrect Prescriptions",
    "Erroneous → brand first, generic in parenthesis, brand not in parenthesis",
    "- Shall be filled, kept and reported",
    "Violative → no generic, illegible generic, no substitution",
    "- Not filled, reported, pharmacist advises prescriber",
    "Impossible → illegible, generic and brand do not match, not registered with BFAD",
    "- Not filled, DOH notifies the doctor and reports to the PRC or fiscal",
    "## VII. Exercises",
    "Paracetamol `500 mg` every 4 hours PRN for fever `37.8°C` and above",
    "Amoxicillin-clavulanic acid → `12 kg` x `40 mg` = `480 mg/day` → `6 mL` → `3 mL` twice a day",
    "Paracetamol `10mg/kg/dose` x `10kg` = `100mg` → `1mL` of `100mg/mL`",
    "Amoxicillin `250mg/5mL`, `15kg`, `25-50mg/kg/day` 3x a day",
    "## Commonly confused",
    "Erroneous vs violative → filled vs not filled",
    "Violative vs impossible → generic missing or blocked vs illegible or mismatched",
    "Signa vs subscription → patient instructions vs pharmacist instructions",
    "qd vs qid → once daily vs four times daily",
    "Recipe vs recipere → imperative take thou vs the verb to take"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"What is the first step of rational prescribing?", lvl:1, opts:["Select a drug of choice", "Make a specific diagnosis", "Plan patient education", "Determine the dosing regimen"], a:1, r:"Rational prescribing starts with a **specific diagnosis**, even a tentative one. (Sec. I)"},
      {q:"Why is a specific diagnosis needed even if it is only tentative?", lvl:2, opts:["It is required to move to the next steps", "It replaces the need for monitoring the drug", "It decides the patient's insurance coverage", "It fixes the dose by itself"], a:0, r:"A specific diagnosis, even tentative, is required to move to the next step. (Sec. I)"},
      {q:"What causes the common cold in the trans's 3-year-old example?", lvl:1, opts:["Streptococcus", "Rhinovirus", "Adenovirus only", "Influenza B"], a:1, r:"The etiologic agent of the **common cold** is **rhinovirus**, so no antimicrobial is given. (Sec. I)"},
      {q:"How is a therapeutic objective chosen in rational prescribing?", lvl:2, opts:["One for the whole hospital stay", "Only from the patient's own wishes and preferences", "One for each pathophysiologic process", "Only after the drug has been chosen"], a:2, r:"A specific objective is chosen for each pathophysiologic process defined in the second step. (Sec. I)"},
      {q:"The dosing regimen is determined primarily by the drug's:", lvl:1, opts:["Brand name and its retail price", "Color and pharmaceutical form", "Date of approval by the FDA", "Pharmacokinetics in that patient"], a:3, r:"The regimen is set mainly by the **pharmacokinetics** of the drug in that patient. (Sec. I)"},
      {q:"Why is inhaled salbutamol chosen over oral in an acute asthma attack?", lvl:2, opts:["It has a longer shelf life", "It avoids the need for a diagnosis", "It has a faster onset of action", "It is the only legal form"], a:2, r:"Inhaled salbutamol has a faster onset of action compared to per orem. (Sec. I)"},
      {q:"Which adverse effects of salbutamol does the trans name?", lvl:1, opts:["Cough and constipation", "Rash and diarrhea after each dose", "Palpitations and tremors", "Sedation and miosis"], a:2, r:"Common adverse effects are **palpitations and tremors**, from beta stimulation. (Sec. I)"},
      {q:"What should the health team do with patient education?", lvl:1, opts:["Give it once and then stop", "Leave it entirely to the pharmacist on duty", "Write it only in Latin", "Repeat, extend and reinforce it"], a:3, r:"The team should be prepared to repeat, extend and reinforce information as often as necessary. (Sec. I)"},
      {q:"A.O. No. 62 implements prescribing requirements under which law?", lvl:1, opts:["Pharmacy Act (R.A. 5921)", "Comprehensive Dangerous Drugs Act", "Generics Act (R.A. No. 6675)", "Universal Health Care Act"], a:2, r:"A.O. No. 62 (Series of 1989) implements the **Generics Act (R.A. No. 6675)**. (Sec. II)"},
      {q:"Which list did A.O. No. 62 adopt for government procurement?", lvl:1, opts:["WHO list of essential vaccines", "FDA registry of herbal and traditional drugs", "Philippine National Drug Formulary", "PhilHealth case rates"], a:2, r:"It adopted the **PNDF** as the official list for government health facilities. (Sec. II)"},
      {q:"Under R.A. 5921, which prescriber detail must a prescription include?", lvl:1, opts:["Medical school the prescriber attended", "Year the prescriber passed the boards", "Hospital bed number of the patient", "Professional tax receipt number"], a:3, r:"Prescriber name, office address, professional registration number and **professional tax receipt number**. (Sec. II)"},
      {q:"Who may validly write a prescription according to the trans?", lvl:1, opts:["Any nurse on duty in the ward", "Any licensed pharmacist", "Physician, dentist or veterinarian", "Any barangay health worker"], a:2, r:"A prescription is a written order of a validly-registered **physician, dentist or veterinarian**. (Sec. II)"},
      {q:"Which part of the prescription holds the drug name, strength and quantity?", lvl:1, opts:["Superscription", "Signa", "Subscription", "Inscription"], a:3, r:"The **inscription** holds drug name, strength and quantity. (Sec. II)"},
      {q:"Which part holds the instructions to the pharmacist?", lvl:1, opts:["Subscription", "Signa", "Inscription", "Superscription"], a:0, r:"The **subscription** is the instruction to the pharmacist: how many to dispense and refills. (Sec. II)"},
      {q:"Which part holds the instructions for the patient?", lvl:1, opts:["Signa", "Subscription", "Inscription", "Superscription"], a:0, r:"The **signa** gives instructions, such as `5 mL` 3x a day after meals. (Sec. II)"},
      {q:"What does Rx mean according to the trans?", lvl:1, opts:["Return to clinic", "Record of the patient", "Refill as needed", "Recipe or take thou"], a:3, r:"Rx means \"recipe\" or \"take thou\". (Sec. II)"},
      {q:"Why must every prescription carry a date?", lvl:2, opts:["Without it some patients reuse it", "It sets the strength of the drug dispensed", "It tells the brand name", "It replaces the signature"], a:0, r:"Without the date, some patients would reuse the prescription. (Sec. II)"},
      {q:"Why does a signa sometimes specify \"after meals\"?", lvl:2, opts:["Food raises the price of the drug", "Meals replace part of the drug's dose", "Food changes the drug's generic name", "Food can alter some drugs' absorption"], a:3, r:"Some drugs' absorption may be altered by food intake. (Sec. II)"},
      {q:"For generalization, a one-month supply is written as how many days?", lvl:1, opts:["`28` days", "`30` days", "`31` days", "`25` days"], a:0, r:"Use `28` days instead of 1 month, so dispense `28` tablets of lacidipine. (Sec. II)"},
      {q:"Which is the brand name of lacidipine in the trans?", lvl:1, opts:["Lacipil", "Lifezar", "Calcibloc", "Zykast"], a:0, r:"**Lacidipine** `6mg`, brand **Lacipil**. (Sec. II)"},
      {q:"Which factor does the trans list as a cause of treatment failure?", lvl:1, opts:["Generic name used", "Illegible writing", "Date written", "Local language instructions"], a:1, r:"Incorrect drug, incorrect dosage, poor education, wrong instruction, wrong diagnosis and **illegible writing**. (Sec. II)"},
      {q:"Why should \"5.0 mg\" never be written?", lvl:2, opts:["A faint decimal reads as 50 mg", "It takes longer to write by hand", "It hides the brand name of the drug", "It is not a recognized SI unit"], a:0, r:"A trailing zero can be misread as `50 mg` if the decimal is faint. (Sec. III)"},
      {q:"How should half a milliliter be written?", lvl:1, opts:["`.5 mL`", "`0.50 mL`", "`0.5 mL`", "`1/2 mL`"], a:2, r:"Always use a leading zero: `0.5 mL`, never `.5 mL`, which can be read as `5 mL`. (Sec. III)"},
      {q:"\"qd\" is risky because it can be misread as:", lvl:1, opts:["once weekly, every seventh day", "every other day, alternate days", "at bedtime, before sleeping", "qid, four times daily"], a:3, r:"qd (every day) can be misread as qid; write \"once daily\". (Sec. III)"},
      {q:"What is the safe alternative to \"u\" or \"IU\"?", lvl:1, opts:["Write \"U\" in capitals", "Write out \"units\"", "Write \"iu\" in lowercase", "Write \"unt\""], a:1, r:"u or IU can be misread as `0` or `4`; write the word \"units\". (Sec. III)"},
      {q:"Why is \"take as directed\" a major risk?", lvl:2, opts:["It is too long to fit on the label", "It lists too many drugs at once", "It is written in Latin words", "Patients forget verbal instructions"], a:3, r:"The patient may forget verbal instructions given in the clinic, so explicit intervals must be printed on the label. (Sec. III)"},
      {q:"For a drug with two or more active ingredients, whose generic name is used?", lvl:1, opts:["The manufacturer's", "The pharmacist's", "The patient's", "Philippine FDA's"], a:3, r:"The generic name as determined by the **Philippine FDA** shall be used. (Sec. IV)"},
      {q:"Why must the strength be written for levocetirizine plus montelukast?", lvl:2, opts:["Its salt must be shown", "It has no generic name", "It is a single-ingredient drug", "It has several formulations"], a:3, r:"The combination has several formulations, so the strength must be included. (Sec. IV)"},
      {q:"How may losartan potassium be written in a prescription?", lvl:1, opts:["Only the brand name of the product", "Only \"potassium\"", "Losartan with no form", "Losartan K or Losartan"], a:3, r:"The generic name is written in full, but the salt may be abbreviated: Losartan K or Losartan. (Sec. IV)"},
      {q:"Strength should be stated in units consistent with:", lvl:1, opts:["Systeme International (SI)", "Old apothecary system", "Household spoon measures", "British imperial units"], a:0, r:"Strength uses abbreviations consistent with the **Systeme International (SI)**. (Sec. IV)"},
      {q:"If a decimal is unavoidable, what must be written?", lvl:1, opts:["A zero after the last number", "A zero before the decimal point", "The word \"decimal\" spelled out", "Two places after the decimal"], a:1, r:"A zero should be written before the decimal point. (Sec. IV)"},
      {q:"Which counseling item helps prevent harm from leftover drugs?", lvl:1, opts:["Brand comparison with generics", "Clinic hours of the prescriber", "Proper disposal of unused drugs", "The prescriber's degree and school"], a:2, r:"Counseling includes proper **disposal** of contaminated, discontinued or unused medications. (Sec. V)"},
      {q:"Why must a suppository prescription say \"per rectum\"?", lvl:2, opts:["It changes the strength of the drug", "It lowers the price of the drug", "It may be mistaken for a capsule", "It is required by the PNDF list"], a:2, r:"Patients might mistake a suppository for a capsule. (Sec. V)"},
      {q:"What happens to an erroneous prescription?", lvl:1, opts:["Not filled, and reported to DOH", "Returned unread to the patient", "Torn up by the pharmacist", "Filled, kept and reported"], a:3, r:"Erroneous prescriptions shall be filled, and kept and reported to the nearest DOH Office. (Sec. VI)"},
      {q:"Which is an example of a violative prescription?", lvl:1, opts:["Brand name not in parenthesis", "Generic name not written", "Generic name in parenthesis", "Brand name precedes generic"], a:1, r:"No generic name is violative; the other three are erroneous. (Sec. VI)"},
      {q:"Which is an example of an impossible prescription?", lvl:1, opts:["Generic does not match the brand", "Brand name is not in parenthesis on the form", "\"No substitution\" written", "Brand name precedes generic"], a:0, r:"A generic name that does not correspond to the brand is impossible. (Sec. VI)"},
      {q:"Why is writing \"no substitution\" classed as violative?", lvl:2, opts:["It obstructs proper dispensing", "It hides the date of the order", "It changes the dose of the drug", "It makes the generic illegible"], a:0, r:"Added instructions such as \"no substitution\" tend to obstruct, hinder or prevent proper dispensing. (Sec. VI)"},
      {q:"For an impossible prescription, who sends written notice to the erring doctor?", lvl:1, opts:["The pharmacist", "Local DOH Office", "The patient", "The hospital director"], a:1, r:"The local DOH Office gives written notice and reports to the PRC or fiscal's office. (Sec. VI)"},
      {q:"Why is Figure No. 15's (Nifedipine) Calcibloc prescription erroneous?", lvl:2, opts:["The generic name is missing", "It says \"no substitution\"", "It is illegible to the pharmacist", "The generic name is in parenthesis"], a:3, r:"The generic name is the one in parenthesis: erroneous. (Sec. VI)"},
      {q:"Why must a PRN fever order state \"for fever\"?", lvl:2, opts:["It sets the strength of the tablet", "Without it, intake may be round the clock", "It replaces the need for a dose", "It is needed before any refill"], a:1, r:"Without \"as needed for fever\" the patient may take it every 4 hours even without fever. (Sec. VII)"},
      {q:"In amoxicillin-clavulanic acid `457mg/5mL`, how much is amoxicillin?", lvl:1, opts:["`457mg`", "`57mg`", "`250mg`", "`400mg`"], a:3, r:"The amoxicillin component is only `400mg`; compute the dose from it. (Sec. VII)"},
      {q:"Why does understanding the pathophysiology help in prescribing?", lvl:2, opts:["It removes the need to make a diagnosis", "It sets the price of the chosen drug", "It replaces the need for patient education", "It lets the physician offer effective therapy"], a:3, r:"If the disorder is well understood, the physician is in a much better position to offer effective therapy. (Sec. I)"},
      {q:"Why is the drug of choice linked to precision medicine?", lvl:2, opts:["It always uses the newest brand available", "It ignores the patient's age and other diseases", "It rests on the specific patient's characteristics", "It depends only on the hospital formulary"], a:2, r:"Selection follows from the specific characteristics of the patient and clinical presentation, emphasized as part of precision medicine. (Sec. I)"},
      {q:"Why should the duration of therapy be made clear to the patient?", lvl:2, opts:["So the pharmacist can charge for refills", "So the drug's brand can be changed later", "So the patient knows the endpoint and changes", "So the prescription can be reused next year"], a:2, r:"The monitoring step makes the duration of therapy clear and specifies the changes the patient might experience. (Sec. I)"},
      {q:"Why may local language be used in a prescription?", lvl:2, opts:["It replaces the need for a generic name", "Patients understand the instructions better", "It is required for all drug names", "It shortens the pharmacist's work"], a:1, r:"Local language may be used, especially for the instructions, for better patient understanding. {OT} (Sec. II)"},
      {q:"How does the subscription differ from the signa?", lvl:2, opts:["It instructs the pharmacist, not the patient", "It instructs the patient, not the pharmacist", "It names the prescriber's clinic address", "It records the date of the prescription"], a:0, r:"The **subscription** is the instruction to the pharmacist (how many, refills); the signa instructs the patient. (Sec. II)"},
      {q:"Why must the brand name, when written, be inside parentheses?", lvl:2, opts:["So the brand name looks more important", "So the pharmacist can ignore the generic", "So the generic name clearly comes first", "So the dose can be left unwritten"], a:2, r:"The generic name must come first and the brand goes in parentheses; otherwise the prescription is erroneous. (Sec. VI)"},
      {q:"Why does a leading zero matter in `0.5 mL`?", lvl:2, opts:["Without it the dose can be read as 5 mL", "Without it the dose can be read as 50 mL", "It shows the drug is a liquid", "It replaces the unit of measure"], a:0, r:"`.5 mL` can be misread as `5 mL`, a tenfold overdose. (Sec. III)"},
      {q:"Why is an illegible generic name with a legible brand called violative and not impossible?", lvl:2, opts:["The generic is effectively missing", "Both names are readable", "The brand does not match the generic", "The drug is not registered with the FDA"], a:0, r:"Generic illegible plus a legible brand is violative; impossible covers both illegible, mismatch, or an unregistered drug. (Sec. VI)"},
      {q:"Why must the pharmacist keep and report even an erroneous prescription?", lvl:2, opts:["It allows the patient to reuse it later", "The DOH tracks errors in prescribing", "It lets the pharmacist change the dose", "It replaces the doctor's license number"], a:1, r:"Erroneous prescriptions are filled but kept and reported by the pharmacist to the nearest DOH Office. (Sec. VI)"},
      {q:"Why does the trans compute pediatric doses per kg?", lvl:2, opts:["The dose scales with the child's weight", "Children need the adult dose always", "Weight sets the drug's brand name", "Weight decides the refill count"], a:0, r:"Doses such as `10mg/kg/dose` are multiplied by weight, then converted to mL from the preparation. (Sec. VII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 3-year-old has rhinorrhea, low grade fever and sore throat. The mother asks for an antibiotic. What is the best response?", lvl:3, opts:["No antimicrobial; it is viral", "Give amoxicillin for 7 days", "Give a salbutamol inhaler", "Give a paracetamol suppository only"], a:0, r:"The **common cold** is caused by **rhinovirus**; antimicrobials are not suitable. (Sec. I)"},
      {q:"A 4-year-old has night cough, no fever, retractions, bilateral wheezes and a family history of asthma. Which drug fits the pathophysiology?", lvl:3, opts:["Amoxicillin", "Salbutamol", "Paracetamol", "Simethicone"], a:1, r:"Asthma is bronchoconstriction; the drug of choice is the beta agonist **salbutamol**. (Sec. I)"},
      {q:"A child on salbutamol nebulization every 4 hours develops a fast heartbeat and shaking hands. What is the explanation?", lvl:3, opts:["Allergy to the nebulizer mask and tubing", "Viral infection", "Wrong diagnosis of cold", "Expected beta agonist effects"], a:3, r:"Palpitations and tremors are common adverse effects of the beta agonist salbutamol. (Sec. I)"},
      {q:"A patient will take amoxicillin `250 mg` capsules 3x a day for 7 days. How many capsules?", lvl:3, opts:["`14`", "`28`", "`21`", "`7`"], a:2, r:"`3 x 7` = `21` capsules. (Sec. II)"},
      {q:"A child takes amoxicillin `250mg/5ml`, `5 mL` 3x a day for 7 days; the bottle is `60 mL`. How many bottles?", lvl:3, opts:["1 bottle", "3 bottles", "4 bottles of `30 mL`", "2 bottles"], a:3, r:"`5 x 3 x 7` = `105 mL`, so 2 bottles of `60 mL`. (Sec. II)"},
      {q:"A hypertensive patient needs lacidipine `6mg` once daily for a month. How many tablets?", lvl:3, opts:["`30`", "`31`", "`14`", "`28`"], a:3, r:"Use `28` days instead of 1 month, so `28` tablets. (Sec. II)"},
      {q:"A patient on a new antibiotic develops hives. The prescription warned about this. What should the patient do?", lvl:3, opts:["Stop the medication", "Double the next dose", "Take it with food", "Switch to the brand"], a:0, r:"Watch out for hypersensitivity; if there are signs of allergy, stop the medication. (Sec. II)"},
      {q:"An order reads \"Insulin 10 u\". The nurse gives 100 units. Which error caused this?", lvl:3, opts:["Trailing zero", "Missing date", "Brand not in parenthesis", "\"u\" misread as 0"], a:3, r:"u or IU can be misread as `0` or `4`; write \"units\". (Sec. III)"},
      {q:"An order reads \"warfarin 5.0 mg\". The pharmacist reads 50 mg. What rule was broken?", lvl:3, opts:["Always use a leading zero", "Never use brand names", "Never use a trailing zero", "Always write the date of issue"], a:2, r:"A trailing zero can be misread as `50 mg`. (Sec. III)"},
      {q:"An order reads \"Digoxin qd\". The patient took it four times a day. What is the safe alternative?", lvl:3, opts:["Write \"q.d.\" with dots", "Write \"once daily\"", "Write \"QD\" in capitals", "Write \"daily qd\""], a:1, r:"qd is misread as qid; write \"once daily\". (Sec. III)"},
      {q:"A doctor writes \"Ibuprofen every 6 hours for pain\". What improvement does the trans suggest?", lvl:3, opts:["Remove the interval", "Add the brand only", "Say \"for SEVERE pain\"", "Use \"take as directed\""], a:2, r:"Be specific: \"take Ibuprofen every 6 hours for SEVERE pain\". (Sec. III)"},
      {q:"A patient asks for RiteMed losartan. How is it written?", lvl:3, opts:["RiteMed only", "Losartan (RiteMed)", "RiteMed (Losartan)", "Losartan K RiteMed brand"], a:1, r:"Write Losartan (RiteMed), since RiteMed has a lot of products. (Sec. IV)"},
      {q:"A doctor prescribes Zykast. How should it be written per Philippine FDA guidelines?", lvl:3, opts:["Levocetirizine 5mg + Montelukast 10mg", "Zykast 1 tablet", "Montelukast sodium only", "Levocetirizine dihydrochloride and montelukast sodium"], a:0, r:"Two active ingredients: \"Levocetirizine 5mg + Montelukast 10mg\", no salt needed, strength included. (Sec. IV)"},
      {q:"A child is prescribed Bacillus clausii nebules. The mother plans to use the nebulizer. What should the prescription have said?", lvl:3, opts:["Take the nebule by mouth", "Inhale it twice daily", "Insert it per rectum", "Apply it to the skin daily"], a:0, r:"Bacillus clausii comes in a nebule but is taken by mouth. (Sec. V)"},
      {q:"A pharmacist receives \"Lifezar 100 mg/tablet, 28 tablets\" with no generic name. What should he do?", lvl:3, opts:["Fill it and report it", "Not fill it, report it to DOH", "Fill it without reporting it to the DOH", "Fill half the quantity"], a:1, r:"No generic name is **violative**: not filled, kept and reported, and the prescriber advised. (Sec. VI)"},
      {q:"A prescription reads \"Calcibloc 30 mg (Nifedipine)\". What type is it and is it filled?", lvl:3, opts:["Violative, not filled", "Impossible, not filled", "Correct, filled", "Erroneous, filled"], a:3, r:"Brand first with generic in parentheses is **erroneous**, which shall be filled and reported. (Sec. VI)"},
      {q:"A prescription reads \"Paracetamol 100mg/ml (Disudrin)\" for nasal congestion. What type is it?", lvl:3, opts:["Erroneous", "Impossible", "Violative", "Correct"], a:1, r:"The brand does not correspond to the generic name: **impossible**. (Sec. VI)"},
      {q:"A prescription reads \"Amoxicillin 500mg/capsule (Amoxil)... no substitution\". What type is it?", lvl:3, opts:["Violative", "Erroneous", "Impossible", "Correct"], a:0, r:"\"No substitution\" makes it **violative**. (Sec. VI)"},
      {q:"A drug on a prescription is not registered with the FDA (formerly BFAD). What happens?", lvl:3, opts:["Filled and reported", "Not filled, DOH reports to PRC", "Filled without any report", "Filled with a brand swap by the pharmacist"], a:1, r:"An unregistered drug makes it **impossible**: not filled, kept and reported, notice to the doctor. (Sec. VI)"},
      {q:"A 25-year-old with fever gets paracetamol `500 mg` every 4 hours, but the order lacks \"PRN for fever\". What risk results?", lvl:3, opts:["Underdosing at temperatures below 37.8°C", "Faster onset of the antipyretic effect", "Round-the-clock intake without fever", "Poor absorption of the tablet"], a:2, r:"Without \"as needed for fever\" he may take it every 4 hours round the clock. (Sec. VII)"},
      {q:"A 10 kg child needs paracetamol `10mg/kg/dose`; the drops are `100mg/mL`. How many mL per dose?", lvl:3, opts:["`10mL`", "`0.1mL`", "`5mL`", "`1mL`"], a:3, r:"`10kg x 10mg/kg` = `100mg`; `100mg ÷ 100mg/mL` = `1mL`. (Sec. VII)"},
      {q:"A 12 kg child needs amoxicillin `40 mg/kg/day` from amoxicillin-clavulanic acid `457mg/5mL`, twice daily. What dose per intake?", lvl:4, opts:["`6 mL` twice a day", "`2.6 mL` twice a day", "`5 mL` twice a day", "`3 mL` twice a day"], a:3, r:"`12 x 40` = `480 mg/day`; amoxicillin is `400mg` per `5mL`, so `480 x 5 ÷ 400` = `6 mL/day`, divided by 2 = `3 mL` twice a day. (Sec. VII)"},
      {q:"A doctor computes the same child's dose using `457mg` per `5mL`. What is the effect?", lvl:4, opts:["The child gets too much amoxicillin", "No change in the amoxicillin received", "The clavulanate dose doubles", "The child gets too little amoxicillin"], a:3, r:"Using `457mg` makes the volume smaller than needed, since only `400mg` of it is amoxicillin, so amoxicillin is underdosed. (Sec. VII)"},
      {q:"A patient on monthly maintenance asks why he was given 28 tablets, not 30, and why the date is on the paper. Which pair of reasons fits?", lvl:4, opts:["Pharmacy stock levels and refill limits on the drug", "Cost and brand rules", "28-day standard and preventing reuse", "Tablet size and insurance"], a:2, r:"Use `28` days instead of 1 month for generalization; the date prevents reuse of the prescription. (Sec. II)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A 3-year-old with rhinorrhea, low grade fever and sore throat, no exudates, no ear pain. Which is the most appropriate prescribing decision?", lvl:3, opts:["Amoxicillin for 7 days", "Amoxicillin-clavulanic acid twice daily", "No antimicrobial; viral cold", "Cefalexin suspension"], a:2, r:"Pattern: cause-directed drug. Rhinovirus causes the common cold; an antimicrobial is not suitable. (Sec. I)"},
      {q:"A 4-year-old with wheezing and retractions, no fever, recurrent episodes. Which therapeutic objective drives the drug choice?", lvl:3, opts:["Kill the rhinovirus causing it", "Lower the child's fever quickly", "Reduce gas and bloating", "Relieve the bronchoconstriction"], a:3, r:"Pattern: cause-directed drug. Asthma's pathophysiology is bronchoconstriction, so the objective is bronchodilation. (Sec. I)"},
      {q:"An asthmatic child in acute exacerbation; salbutamol syrup and nebule are both available. Which is best?", lvl:3, opts:["Salbutamol syrup", "Either, same onset", "Neither until diagnosis", "Nebulized salbutamol"], a:3, r:"Pattern: same class, one discriminator (route). Inhaled salbutamol has a faster onset. (Sec. I)"},
      {q:"A mother asks why her child shakes after salbutamol nebulization. What is the best counseling answer?", lvl:3, opts:["An allergy needing an antibiotic", "An expected beta agonist effect", "A sign of a new viral infection", "Proof that the dose was too low"], a:1, r:"Pattern: counseling question. Tremors (and palpitations) are common beta agonist effects. (Sec. I)"},
      {q:"A prescription lacks the date. The patient returns monthly with the same paper. Which problem does the date prevent?", lvl:3, opts:["Reuse of the prescription", "Wrong strength being dispensed", "Wrong generic being dispensed", "Wrong route being followed"], a:0, r:"Pattern: safety. Without the date some patients reuse prescriptions. (Sec. II)"},
      {q:"Under R.A. 5921, a prescription has the patient's name and date but no prescriber license or PTR number. What is missing?", lvl:3, opts:["The pharmacist's signature", "The patient's home address only", "The brand name of the drug", "Required prescriber identifiers"], a:3, r:"Pattern: not enough data. R.A. 5921 requires the prescriber's registration and professional tax receipt numbers. (Sec. II)"},
      {q:"A child needs amoxicillin `250mg/5ml`, `5 mL` TID for 7 days. Stock bottles: `30 mL`, `60 mL`, `105 mL`. Which dispensing fits exactly?", lvl:3, opts:["One `60 mL` bottle", "One `105 mL` bottle", "One `30 mL` bottle", "Two `30 mL` bottles"], a:1, r:"Pattern: safety and dose. `5 x 3 x 7` = `105 mL`; the trans lists `105 mL` as an available preparation (or 2 x `60 mL`). (Sec. II)"},
      {q:"A patient on amoxicillin TID for 7 days received only 11 capsules. What does the trans say about the refill?", lvl:3, opts:["No refill allowed at all", "Two refills are needed", "One refill, one extra capsule", "No refill is needed"], a:2, r:"Pattern: safety. Dispensing 11 then refilling once covers 21 but leaves an excess of one. (Sec. II)"},
      {q:"An order for heparin reads \"5000 IU\". The nurse reads 50004. Which practice prevents this?", lvl:3, opts:["Write \"IU\" larger", "Use a trailing zero", "Write out \"units\"", "Add the brand"], a:2, r:"Pattern: adverse effect to culprit. IU is misread as `0` or `4`; write \"units\". (Sec. III)"},
      {q:"An eye drop order reads \"2 gtt\". The patient takes 2 grams. Which correction applies?", lvl:3, opts:["Write \"gtts\" instead", "Write \"g\" for each drop", "Write \"ml\" for each drop", "Write the word \"drops\""], a:3, r:"Pattern: adverse effect to culprit. gtt can be misread as grams or mg; write \"drops\". (Sec. III)"},
      {q:"A patient takes simethicone even without bloating because the order only said \"prn\". What should the order say?", lvl:3, opts:["As needed for bloating", "Every 6 hours as scheduled", "Take as directed by doctor", "Once daily in the morning"], a:0, r:"Pattern: safety. Write what prn is for: \"give 1 ml simethicone as needed for bloating\". (Sec. III)"},
      {q:"A drug has two active ingredients. Which naming rule applies?", lvl:3, opts:["Brand name of the product only", "First listed ingredient only", "Manufacturer's product code", "Philippine FDA generic name"], a:3, r:"Pattern: same class, one discriminator. Two or more ingredients use the Philippine FDA generic name. (Sec. IV)"},
      {q:"An order reads \".5 mg\" of a potent drug. The patient receives 5 mg. Which rule applies?", lvl:3, opts:["Never use a leading zero", "Use a trailing zero after the number", "Write the dose in Latin", "Always use a leading zero"], a:3, r:"Pattern: adverse effect to culprit. Write `0.5`, never `.5`. (Sec. IV)"},
      {q:"A patient with a suppository swallows it. Which counseling step was missed?", lvl:3, opts:["Stating the route: per rectum", "Stating the brand name", "Stating the retail price", "Stating the PTR number"], a:0, r:"Pattern: counseling question. Instruct how to use it, such as insert suppository per rectum. (Sec. V)"},
      {q:"A patient asks what to do if his drug does not work after the expected time. Which counseling item covers this?", lvl:3, opts:["Proper storage requirements", "Onset, and what to do if none", "Disposal of unused drugs", "Drug-food interactions"], a:1, r:"Pattern: counseling. Counseling covers the expected onset and what to do if the action does not occur. (Sec. V)"},
      {q:"A prescription reads \"Amoxicillin 500mg/capsule, Amoxil\" (brand not in parentheses). Which action is correct?", lvl:3, opts:["Fill, keep and report", "Do not fill, report it", "Return it to the patient unfilled", "Fill without any report"], a:0, r:"Pattern: same class, one discriminator. Brand not in parentheses is erroneous: filled and reported. (Sec. VI)"},
      {q:"A pharmacist cannot read the generic name, but the brand is clear. What type is it?", lvl:3, opts:["Erroneous", "Impossible", "Violative", "Correct"], a:2, r:"Pattern: same class, one discriminator. Generic illegible with a legible brand is violative. (Sec. VI)"},
      {q:"Both generic and brand names are unreadable. Which type and action?", lvl:3, opts:["Violative, and it is filled", "Impossible, not filled", "Erroneous, and it is filled", "Correct, and it is filled"], a:1, r:"Pattern: same class, one discriminator. Both illegible is impossible: not filled, reported. (Sec. VI)"},
      {q:"A prescription lists amoxicillin and paracetamol on one form, generics first with brands in parentheses. Per the trans's examples, how is it classed?", lvl:3, opts:["Erroneous prescription", "Correct prescription", "Violative prescription", "Impossible prescription"], a:1, r:"Pattern: less common indication. Figure No. 17 shows two drugs on one form as correct; the one-drug rule was amended by A.O. No. 90. (Sec. VI)"},
      {q:"A 12 kg child needs amoxicillin `20-40 mg/kg/day` from `457mg/5mL`, given twice. A colleague used `20 mg/kg`. Which dose matches the trans's choice?", lvl:4, opts:["`1.5 mL` twice a day", "`6 mL` twice a day", "`3 mL` twice a day", "`4 mL` twice a day"], a:2, r:"Pattern: safety and dose adjustment. The trans uses `40 mg`: `480 mg/day` → `6 mL/day` → `3 mL` twice a day. (Sec. VII)"},
      {q:"A 10 kg child needs paracetamol `10mg/kg/dose`. The resident writes \"100mg every 4 hours\". What is wrong?", lvl:3, opts:["100 mg is too high", "Paracetamol is not for children", "Pediatric dose should be in mL", "The interval must be daily"], a:2, r:"Pattern: safety. A pediatric dose should be in mL volume: `1mL` of `100mg/mL`. (Sec. VII)"},
      {q:"A 15 kg child needs amoxicillin `250mg/5mL` at `25-50mg/kg/day` TID. What can be decided without more data?", lvl:3, opts:["The brand name to dispense", "The dose range and frequency", "The child's diagnosis", "The number of refills"], a:1, r:"Pattern: not enough data. The trans gives only the dose range, frequency and `50mkd`; the final volume is not given. (Sec. VII)"},
      {q:"Integration: a child with asthma gets salbutamol and develops palpitations. Which pharmacology concept links the drug to the effect?", lvl:4, opts:["Covalent binding to receptors", "Ion trapping in the urine", "Slow acetylator status", "Beta stimulation of the heart"], a:3, r:"Pattern: integration. Salbutamol is a beta agonist; overstimulated cardiac muscle gives palpitations (see M8 Adrenergic Agents). (Sec. I)"},
      {q:"Integration: the dosing regimen step depends on which earlier PHARM20 concept?", lvl:4, opts:["Prescription format laws under R.A. 5921", "Brand naming rules", "Pharmacokinetics of the drug", "Abbreviation lists"], a:2, r:"Pattern: integration. The regimen is set primarily by **pharmacokinetics** (M1, M4). (Sec. I)"},
      {q:"Integration: a signa says \"after meals\". Which pharmacokinetic phase does this protect?", lvl:4, opts:["Excretion", "Distribution to the fetus", "Absorption", "Receptor binding"], a:2, r:"Pattern: integration. Food intake can alter some drugs' **absorption** (M1, M4). (Sec. II)"},
      {q:"Integration: a common cold is treated with an antibiotic. Which MIC20 fact makes this irrational?", lvl:4, opts:["Rhinovirus is a bacterium", "Antibiotics kill all viruses", "Rhinovirus is a virus", "Colds are fungal"], a:2, r:"Pattern: integration. Rhinovirus is viral, so antimicrobials do not treat it (MIC20 virology). (Sec. I)"},
      {q:"Integration: amoxicillin-clavulanic acid is computed from the amoxicillin part. Which concept explains why clavulanic acid is not counted?", lvl:4, opts:["Clavulanate is the main antibiotic", "Clavulanate has no measurable mass in it", "Amoxicillin is only a salt", "The dose is set for amoxicillin alone"], a:3, r:"Pattern: integration. The dose is for amoxicillin; clavulanic acid is the second component (`57mg` in `457mg`). (Sec. VII)"}
    ]}
  ],
  match: [
    {id:"m3-match1", title:"Part of the prescription and its content", left:"Part", right:"Content", pairs:[
      ["Superscription","Patient, date and the Rx symbol"],
      ["Inscription","Drug name, strength and quantity"],
      ["Signa","Instructions to the patient"],
      ["Subscription","Instructions to the pharmacist, refills"]
    ]},
    {id:"m3-match2", title:"Incorrect prescription type and example", left:"Type", right:"Example", pairs:[
      ["Erroneous","Generic name written in parenthesis"],
      ["Violative","\"No substitution\" added"],
      ["Impossible","Brand does not match the generic"],
      ["Correct","Generic first, brand in parentheses"]
    ]},
    {id:"m3-match3", title:"Risky abbreviation and safe alternative", left:"Abbreviation", right:"Write instead", pairs:[
      ["qd","\"Once daily\""],
      ["prn","\"As needed for [symptom]\""],
      ["u or IU","\"Units\""],
      ["gtt","\"Drops\""]
    ]},
    {id:"m3-match4", title:"Generic and brand in the trans", left:"Generic", right:"Brand", pairs:[
      ["Lacidipine","Lacipil"],
      ["Losartan","Lifezar"],
      ["Nifedipine","Calcibloc"],
      ["Amoxicillin","Amoxil"],
      ["Cefalexin","Cefalin"],
      ["Procaterol","Meptin"],
      ["Paracetamol","Biogesic"],
      ["Levocetirizine + montelukast","Zykast"]
    ]},
    {id:"m3-match5", title:"Law or rule and what it requires", left:"Rule", right:"Requirement", pairs:[
      ["A.O. No. 62 (1989)","Implements the Generics Act, adopted the PNDF"],
      ["R.A. 5921","Patient and prescriber details plus date"],
      ["Section 3, Generics Act","Generic names in all prescriptions"],
      ["Trailing zero rule","Write 5mg, never 5.0 mg"]
    ]},
    {id:"m3-match6", title:"Other drugs in the lecture", left:"Drug", right:"Point", pairs:[
      ["Salbutamol","Beta agonist bronchodilator for asthma"],
      ["Simethicone","As needed for bloating"],
      ["Ibuprofen","Every 6 hours for severe pain"],
      ["Bacillus clausii","Nebule taken by mouth"],
      ["Clavulanic acid","Second component, not counted in the dose"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m3", value: {
  title: "M3 · Prescription Writing",
  tables: [
    {title:"Parts of the prescription", head:["Part","Content"], rows:[
      ["**Superscription**","Patient name, age, date, Rx"],
      ["**Inscription**","Drug name, strength, quantity"],
      ["**Signa**","Instructions to the patient"],
      ["**Subscription**","Instructions to the pharmacist, refills"]
    ]},
    {title:"Incorrect prescriptions", head:["Type","Examples","Action"], rows:[
      ["**Erroneous**","Brand first, generic in parenthesis, brand not in parenthesis","Filled, kept and reported"],
      ["**Violative**","No generic, illegible generic with legible brand, no substitution","Not filled, reported, prescriber advised"],
      ["**Impossible**","Illegible, generic and brand mismatch, not registered with BFAD","Not filled, reported, DOH notifies the doctor and PRC"]
    ]},
    {title:"Abbreviations to avoid", head:["Abbreviation","Misread as","Write"], rows:[
      ["qd","qid","Once daily"],
      ["prn","No threshold","As needed for [symptom]"],
      ["u or IU","`0` or `4`","Units"],
      ["gtt","Grams or mg","Drops"]
    ]},
    {title:"Dose computations in the trans", head:["Case","Working","Answer"], rows:[
      ["Amoxicillin `250 mg` 3x a day x 7 days","`3 x 7`","`21` capsules"],
      ["Amoxicillin suspension `5 mL` 3x a day x 7 days","`105 mL`","2 bottles of `60 mL`"],
      ["Amoxicillin-clavulanic acid, `12 kg` x `40 mg`","`480 x 5 ÷ 400` = `6 mL`","`3 mL` twice a day"],
      ["Paracetamol `10mg/kg/dose`, `10kg`","`100mg` of `100mg/mL`","`1mL`"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
