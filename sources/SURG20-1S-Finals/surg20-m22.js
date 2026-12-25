// SURG20 M22 Minimally Invasive Surgery
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "SURG20", module:
{ id:"m22", short:"M22 · Minimally Invasive Surgery",
  meta:"Module 22 · Dr. Vermie L. Garcia · September 24, 2026", look:"vivid",
  sections: [
  { id:"m22-s1", title:"I. Idea, History and Challenges", blocks:[
    {"t":"note","label":"Source note","text":"From the discussion of Dr. Vermie Garcia. References: Schwartz's Principles of Surgery, 11th ed. (Brunicardi et al., 2019). Notes from Batch 2028 are tagged Old Transes. The trans header still reads Module 1. Figures No. 21 and 22 share one chart, shown once."},
    {"t":"key","label":"Minimally invasive surgery (MIS)","items":["**Not a discipline** but a **philosophy, a way of thinking**, that crosses all specialties. The surgeon works through small ports with long tools and looks through a camera. **Laparoscopic and robotic** surgery both belong to it."]},
    {"t":"list","items":["It does not replace open surgery. Patients once had to be convinced to have it. Now they ask for it, and must be convinced when open surgery is needed.","Cesarean section is a usual exception.","It was not yet standard in the Philippines before, so training had to be taken abroad.","Surgery does not only remove parts, it also **reconstructs** them."]},
    {"t":"figrow","figs":[{"slot":"m22-f1","label":"Figure No. 1","caption":"Laparoscopic colon resection.","describes":"Almost no visible scar on the abdomen."},{"slot":"m22-f2","label":"Figure No. 2","caption":"Transilluminated abdomen.","describes":"The inflated abdomen glows red from the light inside."},{"slot":"m22-f3","label":"Figure No. 3","caption":"Very low anterior resection.","describes":"The stapler closes the rectum deep in the pelvis."},{"slot":"m22-f4","label":"Figure No. 4","caption":"Robotic single staple anastomosis (ROSSA).","describes":"A bending robotic tool joins the bowel."}]},
    {"t":"table","title":"Two examples in the pelvis","head":["Operation","Key facts"],"rows":[["**Very low anterior resection (VLAR)**","4 cm from the anal verge. The **endostapler closes and cuts** at once with **6 lines** of staples: 3 stay with the specimen, 3 with the patient"],["**ROSSA**","A **purse-string suture** on the distal end takes the place of the first staple line. Robot: **3 arms + 1 camera**"]],"widths":[32,68],"pad":"snug","caption":"Fewer staple lines crossing means fewer weak points."},
    {"t":"flow","label":"Diagram 1","title":"History","nodes":[{"t":"1901, Kelling","sub":"Cystoscope into an inflated dog abdomen"},{"t":"1950, Hopkins","sub":"Rod lens"},{"t":"1960, fiber optics","sub":"Flexible endoscopy"},{"t":"1970, CCD","sub":"Chip camera, video-assisted surgery"},{"t":"Lindbergh Operation","sub":"Prof. Jacques Marescaux, New York to France"}],"style":"line"},
    {"t":"list","items":["The **videoscope** is the most important advance in MIS.","**Robotic surgery** began as **telepresence**: treating soldiers from afar. A **scrubbed bedside surgeon** must always stay in the room.","The problem of the **Lindbergh Operation** was **lag time**.","**NOTES** is natural orifice transluminal endoscopic surgery."]},
    {"t":"table","title":"Five challenges","head":["Challenge","Why","Answer"],"rows":[["**Working space**","The wall blocks the hands","**Pneumoperitoneum**"],["**Light and exposure**","The cavity is closed and dark","Light source, camera"],["**Access**","Few holes, fixed angles. An umbilical port reaches the spleen poorly","Plan the ports. Single incision is about 2.1 cm"],["**Specimen retrieval**","A liver cannot leave by a 5 mm hole","**Choose a hidden site**: umbilicus, bikini line, mouth"],["**Suturing and ligation**","**No touch, 2D view**, hard angles","Practice, staplers, 3D"]],"widths":[26,42,32],"pad":"snug","minW":560,"caption":"Space, light, access, removal, sewing."},
    {"t":"list","items":["A thyroid can leave through the gum, and a sella tumor through the nose. **Power morcellators** that dice the uterus are now rarely used for safety."]},
    {"t":"case","label":"Why?","prompt":"Why were power morcellators abandoned?","answer":"A uterus thought to hold fibroids may hide a sarcoma. The spinning blade spreads cancer cells over the peritoneum and turns a local tumor into a late stage one."}
  ]},
  { id:"m22-s2", title:"II. Pneumoperitoneum and the Gas", blocks:[
    {"t":"key","label":"Pneumoperitoneum","items":["**Gas put into the abdomen on purpose** to make space. It lifts the wall and pushes the organs down. Gas left after surgery is absorbed within about 24 hours."]},
    {"t":"table","title":"Table No. 1 · Insufflation gases","head":["Gas","Soluble","Burns","Pain","Effect"],"rows":[["Air","Poor","No","Painful",""],["Nitrous oxide","Rapid","**Yes**","**Least**","Inert"],["**Carbon dioxide**","**Rapid**","**No**","**Most painful**","**Hypercarbia**"],["Helium","No","No","Diffusible","Less effect on the heart"],["Argon","Yes","No","Pain","Depresses the heart"]],"widths":[24,16,14,20,26],"pad":"snug","minW":540,"caption":"CO₂ hurts, but it dissolves and does not explode."},
    {"t":"table","title":"Why the gas matters","head":["Property","If wrong"],"rows":[["**Soluble**","Undissolved gas forms a cavity in blood: **embolism**"],["**Does not burn**","**Cautery** would cause an explosion"],["**Easy to remove and measure**","CO₂ leaves by the lungs and is seen on the monitor"]],"widths":[34,66],"pad":"snug","caption":"Dissolve, do not burn, breathe out."},
    {"t":"key","label":"Gas embolism","items":["Gas moves from **high to low pressure**. **Veins** are at risk: thin wall, low pressure, flow toward the heart. A small amount is tolerated, a large one kills."]},
    {"t":"list","items":["CO₂ is natural to the body, and monitors read CO₂ and O₂ but not nitrogen.","The peritoneum absorbs whatever is put in, which is how **peritoneal dialysis** works.","**If a vein bleeds, do not deflate.** The pressure holds the vein closed, and bleeding rises once it is released."]},
    {"t":"note","label":"AI suggests","text":"The table in the trans prints NO2, which is a toxic gas. Nitrous oxide is N₂O. One note says CO₂ minimizes pain, but it forms carbonic acid that irritates the diaphragm, so shoulder pain is common, as the table says. Argon is in fact poorly soluble."},
    {"t":"case","label":"Why?","prompt":"Why does a patient feel shoulder pain after laparoscopy?","answer":"CO₂ becomes carbonic acid and irritates the diaphragm. The phrenic nerve, C3 to C5, supplies the diaphragm and shares roots with the skin of the shoulder, so the brain places the pain there."}
  ]},
  { id:"m22-s3", title:"III. Pressure and Physiology", blocks:[
    {"t":"table","title":"Pressure settings","head":["Setting","mmHg","Use"],"rows":[["**Standard**","12–15","Most adults"],["**Low**","6–10","**Children**, thin patients"],["Limit","**<20**","Heart filling still kept"],["Outside the abdomen","Up to 35","Neck or preperitoneal work"]],"widths":[36,22,42],"pad":"snug","align":["left","center","left"],"caption":"Flow starts at 1–3 L/min and can pass 10 L/min."},
    {"t":"flow","label":"Diagram 1","title":"What the pressure does","nodes":[{"t":"IVC compressed","sub":"Partly even at 5 mmHg"},{"t":"Venous return falls","sub":"Blood pools in the legs"},{"t":"Cardiac output and BP fall"},{"t":"Diaphragm pushed up","sub":"Chest pressure rises, lungs stiff"},{"t":"Kidney flow falls","sub":"Less GFR, less urine"}],"style":"stack"},
    {"t":"table","title":"Effects by organ","head":["Organ","Effect"],"rows":[["**Veins**","**Stasis and DVT** in the legs. Use **elastic stockings** in long cases"],["**Heart**","Filling pressures read higher, kept if **<20 mmHg**"],["**Lungs**","**Hypercarbia** and acidosis"],["**Kidney**","**Less urine**, more **ADH**, sodium and **water retention**"]],"widths":[24,76],"pad":"snug","caption":"Low urine during laparoscopy does not always mean dry."},
    {"t":"key","label":"Fluids","items":["A closed abdomen loses little water by evaporation, so it is **easy to overload** the patient. In trauma or open surgery, two lines and fast fluid are correct."]},
    {"t":"table","title":"Table No. 1 (second) · Intra-abdominal pressure (IAP)","head":["Grade","mmHg","Outcome"],"rows":[["1","12–15","Low gut flow, IVC compressed, **reversible**"],["2","16–20","**Oliguria**, low cardiac output, hard to ventilate"],["3","21–25","**Hypotension, hypercarbia, anuria**"],["4","**>25**","**Multiple organ failure**"]],"widths":[16,20,64],"pad":"snug","align":["center","center","left"],"caption":"Used for the tense abdomen, such as ascites from cancer."},
    {"t":"table","title":"Hypertension vs compartment syndrome","head":["Feature","Intra-abdominal hypertension","Abdominal compartment syndrome"],"rows":[["Pressure (key)","Sustained **>12 mmHg**","Sustained **>20 mmHg**"],["Organ failure","Not needed","**New organ dysfunction**"]]},
    {"t":"list","items":["**1 mmHg = 1.36 cmH₂O.**","A sudden rise in pressure may mean the patient is waking: the abdominal muscles contract."]},
    {"t":"case","label":"Sample computation","prompt":"A bladder pressure reads 34 cmH₂O. What is it in mmHg?","answer":"34 ÷ 1.36 = 25 mmHg. That is grade 3, and compartment syndrome if an organ fails."},
    {"t":"key","label":"Low pressure laparoscopy","items":["**Less pain, nausea and minor complications** (Clavien-Dindo grade 1–2), **shorter stay**, with no more complications during surgery. The price is **less working space**, which can lead to injury."]},
    {"t":"note","label":"AI suggests","text":"The trans gives several lines in both directions. Venous return falls once pressure compresses the IVC, although the measured central pressure rises. Renin rises, not falls, when kidney flow drops, and that is what retains sodium. Hypercarbia causes respiratory acidosis. Low pressure means below 10 mmHg, where the trans prints above 10."},
    {"t":"case","label":"Why?","prompt":"Why can the heart suddenly slow when the abdomen is inflated?","answer":"Stretching the peritoneum fires the vagus nerve. Stop the gas and release the pressure first, then give atropine if the rate stays low."}
  ]},
  { id:"m22-s4", title:"IV. Advantages of Laparoscopy", blocks:[
    {"t":"table","title":"Laparoscopy vs open surgery","head":["Feature","Laparoscopy","Open"],"rows":[["Wound (key)","**Small**, less inflammation","Large"],["**Water loss**","Almost none","Bowel dries in room air"],["**Bowel**","Less ileus, **eats in 1 day**","Eats in 2–3 days"],["**View**","**Whole abdomen, magnified**","Only what the incision shows"],["**Temperature**","Kept","Cools to room temperature"],["**Lungs, adhesions**","**Fewer problems**","More adhesions, reoperation"],["**Touch, depth**","Lost","**Kept**"]]},
    {"t":"list","items":["Stress hormones and cytokines settle quickly, with **less immune suppression**.","Less pain, less bleeding, **early discharge**, early return to work.","The surgeon goes into the patient. The organs do not come out to the surgeon.","The **serosa**, the outer surface of the bowel, is injured by room air. This is why open surgeons wrap the bowel in warm, wet towels.","Do not feed a patient with ileus: nothing moves down, so the bowel only fills.","One camera sees from the ribs to the pelvis, so two problems need no second incision."]},
    {"t":"note","label":"AI suggests","text":"The trans lists increased cortisol among the advantages. Cortisol does rise with any surgery, but it returns to normal sooner after laparoscopy, which is the advantage."},
    {"t":"case","label":"Why?","prompt":"Why does cooling the bowel lead to bleeding?","answer":"Clotting factors are enzymes. Below 35°C they slow and platelets work poorly, so the patient oozes even with normal counts."}
  ]},
  { id:"m22-s5", title:"V. Anesthesia, Positioning and Setup", blocks:[
    {"t":"key","label":"Anesthesia","items":["**General**, with full relaxation and a **ventilator**. A patient who moves with a tool inside can be injured. Open appendectomy can be done under spinal."]},
    {"t":"list","items":["If **CO₂ rises, hyperventilate**. The anesthesiologist watches it on the monitor.","Short-acting drugs, **care with fluids**, and control of nausea, pain and urine retention."]},
    {"t":"table","title":"Positioning","head":["Aim","How"],"rows":[["Safety","Know the arc of the robot arm, which can hit staff"],["Access","Surgeon stands opposite the organ: gallbladder is right, stand left"],["**Gravity**","Tilt so the bowel falls away"],["**DVT**","Stockings that milk the calf when **>90 minutes**"],["**Ergonomics**","The surgeon's comfort"]],"widths":[26,74],"pad":"snug","caption":"The nurse stands farther away than in open surgery."},
    {"t":"figrow","figs":[{"slot":"m22-f5","label":"Figure No. 5","caption":"Operating room setup 1.","describes":"Team and monitors around the table."},{"slot":"m22-f6","label":"Figure No. 6","caption":"Operating room setup 2.","describes":"3D monitors look blurred without glasses."},{"slot":"m22-f7","label":"Figure No. 7","caption":"Operating room setup 3.","describes":"Transanal surgery with a scope and graspers."},{"slot":"m22-f8","label":"Figure No. 8","caption":"Operating room setup 4.","describes":"Room prepared with the machines in place."}]},
    {"t":"key","label":"Transanal surgery","items":["The rectum is inflated as in colonoscopy, but **graspers** enter with the camera, so surgery can be done."]},
    {"t":"figtext","fig":{"slot":"m22-f9","label":"Figure No. 9","caption":"The Diamond of Success.","describes":"Baseball layout of the ports, 15 cm apart"},"head":"Baseball diamond","paras":["**Home plate** is the telescope.","**First base** is the right hand, **third base** the left.","**Second base** is the target organ."]},
    {"t":"case","label":"Why?","prompt":"Why place the two hand ports apart and not side by side?","answer":"The tools should meet at 60 to 90 degrees at the target. Too close together, they clash like chopsticks and the needle cannot be turned."}
  ]},
  { id:"m22-s6", title:"VI. Principles of Access", blocks:[
    {"t":"table","title":"Closed vs open entry","head":["Feature","Closed, Veress needle","Open, Hasson"],"rows":[["Entry (key)","**Blind** puncture","**Layer by layer, seen**"],["Tool","Spring-loaded needle","Blunt trocar, sutures hold the fascia"],["Risk","Vessel or bowel puncture","Lower for vessels"],["Use","Often at the umbilicus","**99% of the time** for this lecturer"]]},
    {"t":"flow","label":"Diagram 1","title":"How the Veress needle protects","nodes":[{"t":"Push on the wall","sub":"Blunt tip goes in, **sharp tip** cuts"},{"t":"Enter the cavity","sub":"No resistance"},{"t":"Blunt tip springs out","sub":"It meets the bowel first"}],"style":"line"},
    {"t":"table","title":"Where to enter","head":["Site","Why"],"rows":[["**Umbilicus**","**Thinnest part**, layers incomplete, hidden scar"],["**Palmer's point**","**Left subcostal, midclavicular line.** The rib resists the push. Used in **obese patients**, whose umbilicus is displaced"]],"widths":[30,70],"pad":"snug","caption":"First choice is still the umbilicus."},
    {"t":"figrow","figs":[{"slot":"m22-f10","label":"Figure No. 10","caption":"Palmer's point.","describes":"Below the left ribs."},{"slot":"m22-f11","label":"Figure No. 11","caption":"Veress needle.","describes":"The needle, its entry at the umbilicus."},{"slot":"m22-f11b","label":"Figure No. 11, second picture","caption":"Veress needle, inside.","describes":"Blunt inner tip, sharp outer tip and spring."},{"slot":"m22-f12","label":"Figure No. 12","caption":"Insertion of the Veress needle.","describes":"Correct, toward the pelvis, and incorrect."}]},
    {"t":"list","items":["**Aim at the pelvis**: the aorta divides at the umbilicus and is hard to repair."]},
    {"t":"list","ord":true,"items":["Hasson: skin and fat, fascia, muscle, peritoneum.","Suspend the fascia with sutures.","Enter the peritoneum bluntly.","Insert the trocar once the inside is seen."]},
    {"t":"figrow","figs":[{"slot":"m22-f13","label":"Figure No. 13","caption":"Hasson's open technique.","describes":"Hasson cannula and the layers held open."},{"slot":"m22-f13b","label":"Figure No. 13, second picture","caption":"Hasson's open technique in surgery.","describes":"The cone seals the opening."}]},
    {"t":"list","items":["Watch every trocar go in and come out: pressure hides bleeding from small vessels.","**At least 3 ports**: right hand, left hand, camera. A fourth for a retractor."]},
    {"t":"key","label":"Extraperitoneal access","items":["For **hernia** (preperitoneal space, below the rectus) or thyroid. Pressure may go **above 15, up to 35 mmHg**. Watch for **subcutaneous emphysema**, air under the skin."]},
    {"t":"figure","slot":"m22-f14","label":"Figure No. 14","caption":"Extraperitoneal access.","describes":"A balloon opens the space without entering the peritoneum."},
    {"t":"case","label":"Why?","prompt":"Why check for an old midline scar before using the umbilicus?","answer":"Bowel may be stuck to the wall under it. A blind needle then enters bowel. Palmer's point is away from most scars, unless the spleen or stomach was operated on."}
  ]},
  { id:"m22-s7", title:"VII. Imaging System", blocks:[
    {"t":"list","items":["Four parts: **endoscope, camera, monitor, light source**."]},
    {"t":"figrow","figs":[{"slot":"m22-f15","label":"Figure No. 15","caption":"Imaging system.","describes":"Camera, light source and scopes."},{"slot":"m22-f16","label":"Figure No. 16","caption":"Laparoscopy.","describes":"Light goes in, the image goes to the camera and monitor."},{"slot":"m22-f17","label":"Figure No. 17","caption":"Endoscope, rod system.","describes":"Rod lens in the center, fibers around it."},{"slot":"m22-f19","label":"Figure No. 19","caption":"Hopkins lens.","describes":"Rods of glass with little air, against small lenses."}]},
    {"t":"table","title":"Parts and their jobs","head":["Part","Facts"],"rows":[["**Fiber optics**","**Carry light**. About **90% is lost**"],["**Hopkins rod lens**","Glass rods, **less air** between lenses, **better image**"],["**CCD**","Charge coupled device, the **chip** on the tip or head"],["**Camera controller**","Red, green, blue. 2D, HD or 3D"],["**Resolution**","Ability to **tell two lines apart**, 480p to 1080p to 4K"],["**Depth of field**","Distance from near to far that stays **in focus**"]],"widths":[32,68],"pad":"snug","caption":"Fibers bring light in, rods bring the picture out."},
    {"t":"table","title":"Human eye vs laparoscope {MK}","head":["Feature","Human eye","Laparoscope"],"rows":[["Horizontal field (key)","**220 degrees**","**70–90 degrees**"],["Vertical field","135 degrees","Same narrow cone"],["Binocular field","120 degrees","None in 2D"]]},
    {"t":"figrow","figs":[{"slot":"m22-f18","label":"Figure No. 18","caption":"Field of view.","describes":"Red is the camera, green the eye, yellow the blind spot."},{"slot":"m22-f20","label":"Figure No. 20","caption":"3D endoscope.","describes":"Glasses give back depth."}]},
    {"t":"key","label":"Blind spot","items":["Injury can happen outside the camera's view. **Zoom out** to widen the field."]},
    {"t":"list","items":["2D lacks **depth**, and long tools lack **touch**. **3D** helps with both."]},
    {"t":"head","text":"Light","lvl":1},
    {"t":"table","title":"Color temperature","head":["Light","Kelvin","Look"],"rows":[["**Halogen**","About 3,000","Warm, yellow"],["**Standard white**","**About 7,000**","**Best for tissue**"],["**Blue-shifted**","About 10,000","More heat"]],"widths":[36,28,36],"pad":"snug","align":["left","center","left"],"caption":"Other sources: LED, xenon, tungsten."},
    {"t":"figure","slot":"m22-f21","label":"Figure No. 21 and 22","caption":"Kelvin color temperature scale.","describes":"Warm at the bottom, blue sky at the top."},
    {"t":"table","title":"Room lights vs laparoscope light","head":["Feature","Operating room lights","Laparoscope"],"rows":[["Source (key)","**Many**, from many angles","**One point**"],["Shadow","Removed by the angles","Little, as the tip is close"]]},
    {"t":"list","items":["**The light tip burns.** Never rest it on the drapes. Heat is lower once joined to the scope, but the risk stays."]},
    {"t":"case","label":"Why?","prompt":"Why does the picture fog when the scope first enters?","answer":"The lens is colder than the wet, warm abdomen, so water condenses on it. Warming the scope or an anti-fog solution prevents it."}
  ]},
  { id:"m22-s8", title:"VIII. Electrosurgery", blocks:[
    {"t":"table","title":"Monopolar vs bipolar","head":["Feature","Monopolar","Bipolar"],"rows":[["Path (key)","**Tool, body, return pad** on the thigh","**Between the two tips** only"],["Safety","Burns elsewhere","**Safer**, used in neurosurgery"],["Example","**L-hook** lifts tissue off vessels first","Forceps"]]},
    {"t":"figrow","figs":[{"slot":"m22-f23","label":"Figure No. 23","caption":"Monopolar electrodes.","describes":"Hook, ball, needle and blade tips."},{"slot":"m22-f23b","label":"Figure No. 23, second picture","caption":"Cautery pencil.","describes":"The handpiece for open surgery."},{"slot":"m22-f24","label":"Figure No. 24","caption":"Monopolar setup.","describes":"Current goes from the tip to the return electrode."},{"slot":"m22-f25","label":"Figure No. 25","caption":"Bipolar.","describes":"Current stays between the tips."},{"slot":"m22-f26","label":"Figure No. 26","caption":"Conventional device.","describes":"Bipolar forceps for open surgery."},{"slot":"m22-f26b","label":"Figure No. 26, second picture","caption":"Laparoscopic device.","describes":"Jaws of a long sealing tool."}]},
    {"t":"list","items":["Fluid or sweat under the patient draws current and burns the skin.","**Remove all jewelry** and metal contact."]},
    {"t":"table","title":"Effects of temperature on tissue {MK}","head":["Temperature","Effect"],"rows":[["**<45°C**","**Reversible** damage"],["**60°C**","**Cell death**"],["**60–90°C**","**White coagulation**, desiccation"],["**100°C**","**Vaporization**: cut"],["**>200°C**","**Carbonization**: black coagulation"]],"widths":[34,66],"pad":"snug","align":["center","left"],"caption":"Warm, dead, white, steam, black."},
    {"t":"table","title":"Cutting, coagulation and fulguration {MK}","head":["Item","Cutting","Coagulation","Fulguration"],"rows":[["**Temperature**","100°C","60–95°C","**>200°C**"],["**Effect**","**Vaporization**","**White** coagulation","**Black** coagulation"],["**Output**","Cut","**Cut**","**Coagulation**"],["**Electrode**","**Near** contact","**Contact**","None or near"],["**Shape**","Needle","**Wider**","Needle"]],"widths":[22,24,27,27],"pad":"snug","minW":540,"caption":"The name of the button is not the effect: true coagulation uses the cut output."},
    {"t":"table","title":"What each energy can do {MK}","head":["Energy","Coagulate, 60°C","Cut, 100°C","Carbonize, >200°C"],"rows":[["Monopolar","Yes","Desiccate, less tissue injury",""],["Bipolar","Yes","",""],["Ultrasound","Yes","",""],["Gas, argon beam","Yes","Yes","Yes"],["Laser","Yes","Yes","Yes"]],"widths":[24,24,28,24],"pad":"tight","minW":520,"caption":"Typed as the lecturer marked it."},
    {"t":"note","label":"AI suggests","text":"The headings in that last table print amperes. The numbers are degrees Celsius. Argon breath is the argon beam. Monopolar energy can also cut and fulgurate, as the table before it shows."},
    {"t":"case","label":"Why?","prompt":"Why does a small tip burn while the large pad does not?","answer":"The same current passes through both. Over a small tip it is dense and heats fast, over a wide pad it is spread thin. If the pad peels off, the small area left becomes a second burning tip."}
  ]},
  { id:"m22-s9", title:"IX. Stray Burns and Ultrasonic Energy", blocks:[
    {"t":"table","title":"Three ways current escapes","head":["Type","Mechanism"],"rows":[["**Capacitive coupling**","Insulated tool inside a **metal sleeve held by plastic**. Charge builds and jumps to an organ. **No contact needed**"],["**Direct coupling**","The live tip touches or nears another metal tool, such as the scope"],["**Insulation failure**","**Cracks** in the coating let current leak outside the view. **Inspect before surgery**"]],"widths":[30,70],"pad":"snug","caption":"Stored, touched, cracked."},
    {"t":"figrow","figs":[{"slot":"m22-f27","label":"Figure No. 27","caption":"Capacitive coupling.","describes":"The metal and plastic cannula stores charge."},{"slot":"m22-f28","label":"Figure No. 28","caption":"Direct coupling.","describes":"The electrode touches the telescope and burns the bowel."}]},
    {"t":"key","label":"Ultrasonic device (Harmonic scalpel)","items":["A **piezoelectric crystal** turns electricity into **vibration**. The blade cuts and denatures protein to **seal vessels**."]},
    {"t":"list","items":["The blade can pass 300°C and stays hot after use. Touching the bowel causes **delayed perforation**."]},
    {"t":"case","label":"Why?","prompt":"Why does a bowel burn show itself only days later?","answer":"The burned wall dies slowly and holds until the dead tissue falls off, often day 3 to 7. Fever and belly pain after going home should bring this to mind."}
  ]},
  { id:"m22-s10", title:"X. Trocars, Hand Instruments and Levers", blocks:[
    {"t":"key","label":"Trocar","items":["A sleeve through the wall. Sizes 3, 5, 10, 12, 15 mm. Usual **5 and 10 mm**. 3 mm for children. **Robot: 8 mm metal**."]},
    {"t":"table","title":"Special ports","head":["Port","Use"],"rows":[["**Optical trocar**","**Clear tip** and blade. The camera sees each layer"],["**Hand port**","One hand helps inside, as in left colectomy"],["**Single port**","Several tools by one opening. **Bent tools** avoid crossing"]],"widths":[30,70],"pad":"snug","caption":"See through, reach through, share one hole."},
    {"t":"figrow","figs":[{"slot":"m22-f29","label":"Figure No. 29","caption":"Hand-assisted surgery, left colectomy.","describes":"A hand retracts through a sealed port."},{"slot":"m22-f30","label":"Figure No. 30","caption":"Laparoscopic trocar.","describes":"Clear tip with a blade."},{"slot":"m22-f31","label":"Figure No. 31","caption":"Instruments and equipment.","describes":"Ports for one or more tools."},{"slot":"m22-f32","label":"Figure No. 32","caption":"Range of motion as a first class lever.","describes":"Tools pivot at the wall."},{"slot":"m22-f33","label":"Figure No. 33","caption":"Laparoscopic bipolar forceps.","describes":"Tip, shaft, 360 degree rotation, handle."},{"slot":"m22-f34","label":"Figure No. 34","caption":"First class lever.","describes":"The hand moves one way, the tip the other."},{"slot":"m22-f35","label":"Figure No. 35","caption":"Kinds of instruments.","describes":"Grasper, dissector and scissor tips."}]},
    {"t":"key","label":"First class lever","items":["The **fulcrum**, the abdominal wall, lies **between hand and tip**, so **movement is opposite**: hand down, tip up. Hand right, tip left."]},
    {"t":"table","title":"Where the fulcrum lies","head":["Fulcrum near the","Movement at tip","Force at tip"],"rows":[["**Hand**","**Large**","Small"],["**Tip**","Small","**Large**"]],"widths":[36,32,32],"pad":"snug","align":["left","center","center"],"caption":"A small tip gives greater pressure."},
    {"t":"table","title":"Instrument length","head":["Use","Length"],"rows":[["Usual","20–45 cm"],["Bariatric","45 cm"],["Robotic","60 cm"],["**Effective length**","20–25 cm"]],"widths":[56,44],"pad":"snug","align":["left","center"],"caption":"Place ports near the target, higher for the upper abdomen."},
    {"t":"case","label":"Why?","prompt":"Why does a 12 mm port need its fascia closed while a 5 mm port does not?","answer":"Bowel can slip into a hole of 10 mm or more and strangulate. This port-site hernia shows as obstruction a few days after surgery."}
  ]},
  { id:"m22-s11", title:"XI. Robotic Surgery", blocks:[
    {"t":"table","title":"Laparoscopy vs robot","head":["Feature","Laparoscopy","Robot"],"rows":[["Movement (key)","Opposite","**Same as the hand**"],["Tool","Straight, so angles must be changed by traction","**Wrist** that bends"],["Tremor","Passed on","**Filtered**"],["View","2D, unless 3D system","**3D, magnified**"],["Surgeon","Stands, tires","**Sits at a console**, not scrubbed"]]},
    {"t":"list","items":["Systems: **Hugo RAS** (Medtronic) and **da Vinci** (1 pillar, 4 arms)."]},
    {"t":"list","ord":true,"items":["Prepare the robot.","Position the patient.","Insert the trocars.","**Dock**, about 4 minutes.","Adjust tools, focus the camera.","Set up the **console**."]},
    {"t":"figrow","figs":[{"slot":"m22-f36","label":"Figure No. 36","caption":"Hugo RAS by Medtronic.","describes":"Separate arms on their own carts."},{"slot":"m22-f37","label":"Figure No. 37","caption":"Room setup for robotic surgery.","describes":"Surgeon at the console, assistant at the table."},{"slot":"m22-f38","label":"Figure No. 38","caption":"da Vinci.","describes":"Arms, console and theater."},{"slot":"m22-f39","label":"Figure No. 39","caption":"da Vinci controls.","describes":"The tools copy the surgeon's fingers."},{"slot":"m22-f40","label":"Figure No. 40","caption":"Procedures done by the lecturer.","describes":"Transoral thyroidectomy, single port colectomy, total colectomy."}]},
    {"t":"list","items":["**The robot has no sense of force** and can tear a suture. The surgeon limits it by eye.","The operation is **recorded**, and the surgeon can pause to rest. ROSSA has a tracking guide.","**LASSA** is the laparoscopic form of the single staple anastomosis, **ROSSA** the robotic form."]},
    {"t":"key","label":"Trivia","items":["First robotic procedure was a **heart surgery** done in Germany with a robot made in the USA. Its names: Mona, Leonardo, then da Vinci."]},
    {"t":"note","label":"AI suggests","text":"The trivia fits the da Vinci line, used for heart surgery in Germany in 1998. A robot had already guided a brain biopsy in 1985 (PUMA 560)."},
    {"t":"case","label":"Why?","prompt":"What must the team practice for before every robotic case?","answer":"Emergency undocking. If a vessel bleeds, the arms block the way to the patient. The bedside surgeon must remove them in seconds and open the abdomen."}
  ]},
  { id:"m22-s12", title:"XII. Final Review", blocks:[
    {"t":"key","label":"Must remember","items":["CO₂ is soluble and does not burn, but causes pain and hypercarbia","Standard pressure is 12 to 15 mmHg, low is 6 to 10","Compartment syndrome is above 20 mmHg with new organ failure","A sudden rise in pressure means the patient may be waking","Do not deflate when a vein bleeds","Closed entry is Veress, open entry is Hasson","The surgeon stands opposite the organ","Eye 220 degrees, scope 70 to 90","60 kills, 100 cuts, above 200 chars","Capacitive is stored charge, direct is metal to metal","Hand and tip move in opposite directions"]}
  ]}
  ],
  summary: [
    "## I. Idea, History and Challenges",
    "Kelling 1901 dog, Hopkins 1950 rod",
    "Lindbergh → lag time",
    "Endostapler → 6 lines",
    "## II. Pneumoperitoneum and the Gas",
    "Nitrous oxide burns, CO₂ does not",
    "Embolism → veins",
    "## III. Pressure and Physiology",
    "Standard 12–15, low 6–10 mmHg",
    "Grades: 12, 16, 21, 25",
    "Urine down, ADH up",
    "## IV. Advantages of Laparoscopy",
    "Eats in 1 day vs 2–3 days",
    "Lost: touch and depth",
    "## V. Anesthesia, Positioning and Setup",
    "CO₂ up → hyperventilate",
    "Home plate → telescope",
    "## VI. Principles of Access",
    "Veress blind, Hasson seen",
    "Palmer → left subcostal, obese",
    "Aim at the pelvis",
    "## VII. Imaging System",
    "Fiber → light. Rod → image",
    "White light 7,000 K",
    "## VIII. Electrosurgery",
    "45, 60, 100, 200",
    "Bipolar → between tips",
    "## IX. Stray Burns and Ultrasonic Energy",
    "Stored, touched, cracked",
    "Harmonic >300°C → delayed perforation",
    "## X. Trocars, Hand Instruments and Levers",
    "Hand down → tip up",
    "Fulcrum near hand → more movement",
    "## XI. Robotic Surgery",
    "Wrist, no tremor, 3D",
    "da Vinci → 1 pillar, 4 arms",
    "## Commonly confused",
    "Capacitive no contact vs direct metal contact",
    "IAH >12 vs ACS >20 + organ failure",
    "Fulguration black vs coagulation white",
    "Hasson open vs Veress closed"
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
    {"q":"Who first put a cystoscope in an inflated dog abdomen?","lvl":1,"opts":["Hopkins, who described the rod lens","Kelling","Marescaux","Palmer"],"a":1,"r":"In 1901. (Sec. I)","w":["1950.","","Lindbergh.","Entry point."]},
    {"q":"What was the problem of the Lindbergh Operation?","lvl":1,"opts":["Lag time","Bleeding with no bedside surgeon","Gas explosion","Loss of light"],"a":0,"r":"New York to **France**. (Sec. I)","w":["","One was present.","No.","No."]},
    {"q":"How many staple lines does an endostapler lay down?","lvl":1,"opts":["2, with one line on each side","3","6","12"],"a":2,"r":"3 and 3, with a cut between. (Sec. I)","w":["Too few.","On one side only.","","Too many."]},
    {"q":"Which gas is used to insufflate the abdomen?","lvl":1,"opts":["Nitrous oxide, as it gives least pain","Helium","Air","Carbon dioxide"],"a":3,"r":"**Soluble** and does not burn. (Sec. II)","w":["It burns.","Insoluble.","Poorly soluble.",""]},
    {"q":"Why is nitrous oxide avoided with cautery?","lvl":1,"opts":["It is insoluble and forms large bubbles","It causes most pain","It depresses the heart","It is combustible"],"a":3,"r":"Risk of **explosion**. (Sec. II)","w":["It is soluble.","Least pain.","Argon.",""]},
    {"q":"What is the standard laparoscopic pressure?","lvl":1,"opts":["12–15 mmHg","6–10 mmHg, as set for small children","21–25 mmHg","35 mmHg"],"a":0,"r":"Keep it below 20. (Sec. III)","w":["","Low pressure.","Grade 3.","Extraperitoneal."]},
    {"q":"Oliguria with hard ventilation at 18 mmHg is which grade?","lvl":1,"opts":["1, with reversible low gut flow","2","3","4"],"a":1,"r":"16–20 mmHg. (Sec. III)","w":["12–15.","","21–25.","Above 25."]},
    {"q":"What defines abdominal compartment syndrome?","lvl":1,"opts":[">12 mmHg on two readings in a patient with no symptoms at all",">5 mmHg with leg swelling",">20 mmHg with new organ dysfunction","Any pressure with pain"],"a":2,"r":"Pressure and organ failure. (Sec. III)","w":["Hypertension.","IVC effect.","","No."]},
    {"q":"A sudden rise in abdominal pressure during laparoscopy suggests what?","lvl":1,"opts":["The gas is being absorbed by the lungs","The trocar fell out","The light is too hot","The patient is waking"],"a":3,"r":"**Muscles contract**. (Sec. III)","w":["Slow.","Pressure falls.","No effect.",""]},
    {"q":"Which is lost in laparoscopy?","lvl":1,"opts":["View of the whole abdomen on screen","Early feeding","Touch","Body heat"],"a":2,"r":"Also **depth** in 2D. (Sec. IV)","w":["Gained.","Gained.","","Kept."]},
    {"q":"What is the usual anesthesia for laparoscopy?","lvl":1,"opts":["Spinal, with the patient awake and talking","General","Local","Sedation only"],"a":1,"r":"Full **relaxation**. (Sec. V)","w":["Used in open appendectomy.","","Too little.","Patient may move."]},
    {"q":"Where does the surgeon stand in cholecystectomy?","lvl":1,"opts":["On the patient's left","On the right, beside the gallbladder","At the head","At the feet, always"],"a":0,"r":"**Opposite** the organ. (Sec. V)","w":["","Same side.","Anesthesia.","No."]},
    {"q":"In the Diamond of Success, what is at home plate?","lvl":1,"opts":["Telescope","Right hand, moving the dissector","Left hand","Hiatus"],"a":0,"r":"The bases are 15 cm from it. (Sec. V)","w":["","First base.","Third base.","Second base."]},
    {"q":"Which part of the abdominal wall is thinnest?","lvl":1,"opts":["Left subcostal at the midclavicular line","Umbilicus","Right flank","Suprapubic"],"a":1,"r":"The **first choice** of entry. (Sec. VI)","w":["Palmer's point.","","Three muscles.","Thicker."]},
    {"q":"The Veress needle points toward what?","lvl":1,"opts":["Straight down at the umbilicus level","Liver","Pelvis","Spleen"],"a":2,"r":"The **aorta** divides at the umbilicus. (Sec. VI)","w":["Hits the aorta.","Injury.","","Injury."]},
    {"q":"Air under the skin after preperitoneal surgery is called what?","lvl":1,"opts":["Pneumothorax, seen on chest X-ray","Gas embolism","Ileus","Subcutaneous emphysema"],"a":3,"r":"Pressure can reach 35 mmHg. (Sec. VI)","w":["Air in the pleura.","In vessels.","Bowel stops.",""]},
    {"q":"What does the Hopkins rod lens improve?","lvl":1,"opts":["The heat given off by the lamp","Sense of touch","Gas flow","Image quality"],"a":3,"r":"**Less air** between lenses. (Sec. VII)","w":["No.","No.","No.",""]},
    {"q":"What is the field of view of a laparoscope?","lvl":1,"opts":["70–90 degrees","220 degrees, close to the human eye","180 degrees","20 degrees"],"a":0,"r":"The rest is a **blind spot**. (Sec. VII)","w":["","Eye.","Too wide.","Too narrow."]},
    {"q":"Which color temperature is best for tissue?","lvl":1,"opts":["3,000 K, the yellow light of halogen","7,000 K","10,000 K","500 K"],"a":1,"r":"Cool white. (Sec. VII)","w":["Too warm.","","More heat.","Not used."]},
    {"q":"At what temperature does tissue vaporize?","lvl":1,"opts":["45°C, where damage can still reverse","60°C","100°C","250°C"],"a":2,"r":"This is the **cut**. (Sec. VIII)","w":["Reversible.","Cell death.","","Carbonization."]},
    {"q":"In bipolar surgery, where does current flow?","lvl":1,"opts":["Between the two tips","Through the body to a pad on the thigh","Through the scope","Into the table"],"a":0,"r":"No **return pad**. (Sec. VIII)","w":["","Monopolar.","Direct coupling.","Fault."]},
    {"q":"Black coagulation is the effect of what?","lvl":1,"opts":["Coagulation in contact with a wide tip","Fulguration","Cutting","Warming to 45°C"],"a":1,"r":"Above 200°C, with **no contact** or near. (Sec. VIII)","w":["White.","","Vaporizes.","Reversible."]},
    {"q":"Cracks in the coating of a tool cause which burn?","lvl":1,"opts":["Capacitive coupling in a hybrid port","Direct coupling","Pad burn","Insulation failure"],"a":3,"r":"**Inspect** before use. (Sec. IX)","w":["Intact coating.","Metal to metal.","Skin.",""]},
    {"q":"How does a Harmonic scalpel work?","lvl":1,"opts":["Current that returns by a thigh pad","Laser light","Piezoelectric vibration","Freezing"],"a":2,"r":"The tip stays **hot after use**. (Sec. IX)","w":["Monopolar.","Different.","","Cryotherapy."]},
    {"q":"The hand moves right. Where does the tip go?","lvl":1,"opts":["Left","Right, by the same distance as the hand","Up","It stays"],"a":0,"r":"A **first class lever**. (Sec. X)","w":["","Robot.","Hand moved down.","No."]},
    {"q":"Which is NOT an advantage of the robot?","lvl":1,"opts":["Wrist that bends at the tool tip","Tremor filter","3D view","Sense of force"],"a":3,"r":"It can **tear a suture**. (Sec. XI)","w":["Advantage.","Advantage.","Advantage.",""]}
  ]},
  { key:"cases", label:"Case-based", items:[
    {"q":"A vein bleeds during laparoscopy. The assistant wants to release the gas. What do you advise?","lvl":3,"opts":["Deflate fully to see the bleeding point","Keep the pressure constant","Raise to 30 mmHg","Change to air"],"a":1,"r":"Gas compresses the vein. (Sec. II)","w":["It bleeds more.","","Dangerous.","Embolism."]},
    {"q":"A 150 kg patient needs laparoscopy. The umbilicus hangs low. Where to enter?","lvl":3,"opts":["Umbilicus, since it is always the thinnest","Right groin","Palmer's point","Epigastrium midline"],"a":2,"r":"**Left subcostal**. (Sec. VI)","w":["Displaced.","Not used.","","Liver."]},
    {"q":"Four days after surgery with a Harmonic scalpel near the colon, a man has fever and a rigid abdomen. Cause?","lvl":3,"opts":["Delayed perforation","Shoulder pain from retained CO₂ gas","Atelectasis","Normal ileus"],"a":0,"r":"Hot blade touched the bowel. (Sec. IX)","w":["","Mild and early.","No rigid abdomen.","No peritonitis."]},
    {"q":"An insulated hook passes through a metal sleeve fixed by a plastic collar. The coating is intact, yet the bowel burns. Why?","lvl":3,"opts":["Insulation failure along the shaft","Capacitive coupling","Direct coupling","Ultrasonic heat"],"a":1,"r":"Stored charge discharges. (Sec. IX)","w":["Coating intact.","","No metal contact.","Not used."]},
    {"q":"Urine falls during a 3-hour laparoscopy at 15 mmHg. BP is normal. What is the best view?","lvl":3,"opts":["Severe dehydration that needs 3 liters","Ureter injury for certain","Expected pressure effect","Kidney failure"],"a":2,"r":"Less renal flow, more ADH. (Sec. III)","w":["Overload risk.","Not yet proven.","","Reversible."]}
  ]},
  { key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {"q":"A bladder pressure is 30 cmH₂O. What is it in mmHg?","lvl":4,"opts":["41, by multiplying with the factor","30","16","22"],"a":3,"r":"Pattern: set up the factor. 30 ÷ 1.36 = 22, grade 3. (Sec. III)","w":["Wrong direction.","Not converted.","Wrong factor.",""]},
    {"q":"White coagulation is best achieved with which output?","lvl":4,"opts":["Cut","Coagulation, as the button is labeled","Neither","Bipolar only"],"a":0,"r":"Pattern: label trap. The button name is not the effect. (Sec. VIII)","w":["","For fulguration.","One is needed.","Not in the table."]},
    {"q":"All of these fall during pneumoperitoneum EXCEPT:","lvl":4,"opts":["Venous return from the lower limbs","ADH","Urine output","GFR"],"a":1,"r":"Pattern: one item moves the other way. ADH rises. (Sec. III)","w":["Falls.","","Falls.","Falls."]},
    {"q":"\"Fulcrum near the hand\" is changed to \"near the tip\". What happens?","lvl":4,"opts":["More movement and less force at the tip","Both rise","More force, less movement","No change"],"a":2,"r":"Pattern: one-word swap. Force and movement trade. (Sec. X)","w":["Near the hand.","Trade-off.","","It changes."]},
    {"q":"Which is true but does NOT explain why CO₂ is chosen?","lvl":4,"opts":["It dissolves quickly in the blood","It does not burn","It leaves by the lungs","It causes hypercarbia"],"a":3,"r":"Pattern: true, but a drawback. (Sec. II)","w":["Explains.","Explains.","Explains.",""]},
    {"q":"Which pair is wrong?","lvl":3,"opts":["Veress, spring-loaded blunt tip","Palmer, left subcostal point","Hopkins, rod lens","Hasson, blind needle entry"],"a":3,"r":"Pattern: neighbor's property. **Hasson** is open. (Sec. VI)","w":["Correct.","Correct.","Correct.",""]}
  ]}
  ],
  match: [
    {"id":"m22-match1","title":"Temperature to effect","left":"Temperature","right":"Effect","pairs":[["Below 45°C","Reversible"],["60°C","Cell death"],["100°C","Vaporization"],["Above 200°C","Carbonization"]]},
    {"id":"m22-match2","title":"Person to contribution","left":"Person","right":"Known for","pairs":[["Kelling","Dog laparoscopy"],["Hopkins","Rod lens"],["Marescaux","Trans-Atlantic surgery"],["Hasson","Open entry"],["Palmer","Left subcostal point"]]},
    {"id":"m22-match3","title":"Gas to property","left":"Gas","right":"Property","pairs":[["Carbon dioxide","Most painful"],["Nitrous oxide","Burns"],["Argon","Depresses the heart"],["Air","Poorly soluble"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"SURG20|m22", value:{title:"M22 · Minimally Invasive Surgery", tables:[
  {"title":"Abdominal pressure grades","head":["Grade","mmHg","Effect"],"rows":[["1","12–15","Reversible"],["2","16–20","Oliguria"],["3","21–25","Hypotension, anuria"],["4","Above 25","Organ failure"]]},
  {"title":"Entry","head":["Item","Veress","Hasson"],"rows":[["Type","Closed","Open"],["Seen","No","Yes"],["Tool","Needle","Blunt trocar"]]},
  {"title":"Stray burns","head":["Type","Cause"],"rows":[["Capacitive","Stored charge"],["Direct","Metal to metal"],["Insulation failure","Cracked coating"]]},
  {"title":"Eye and scope","head":["Item","Eye","Scope"],"rows":[["Field","220 degrees","70 to 90 degrees"],["Depth","Yes","No in 2D"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
