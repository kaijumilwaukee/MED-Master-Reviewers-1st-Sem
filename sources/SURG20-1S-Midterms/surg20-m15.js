// SURG20 M15 Abdominal Wall
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "SURG20", module:
{ id:"m15", short:"M15 · Abdominal Wall",
  meta:"Module 15 · Dr. Jodell Coates · July 1, 2026", look:"vivid",
  sections: [
  { id:"m15-s1", title:"I. Borders, Origin and Layers", blocks:[
    {"t":"note","label":"Source note","text":"From the discussion of Dr. Jodell Coates, Schwartz's Principles of Surgery, 11th edition (Chapter 35), Sabiston, 19th edition (Chapter 45), and the 2028 trans, tagged as Old Transes. The trans has two figures numbered 5. The second is labelled as such."},
    {"t":"table","title":"Borders of the abdominal wall","head":["Side","Border"],"rows":[["**Superior**","Costal margins"],["**Inferior**","Symphysis pubis and pelvic bones"],["**Posterior**","Vertebral column"]],"widths":[30,70],"pad":"snug","caption":"Ribs above, pelvis below, spine behind."},
    {"t":"head","text":"Embryology","lvl":1},
    {"t":"list","items":["The wall is **mesodermal**: paraxial mesoderm becomes somites, then **myotomes**.","In the **6th to 7th week**, myoblasts migrate as two sheets from beside the spine, around the coelomic cavity, to the **anterior midline**. They form the rectus abdominis and the other wall muscles.","**Linea alba**: light fibrous line where the **aponeuroses fuse** (an aponeurosis is a flat sheet of tendon). The right and left rectus sheaths meet here.","**Umbilicus**: the central point where wall structures converge."]},
    {"t":"head","text":"Layers cut in a Rocky-Davis incision","lvl":1},
    {"t":"prose","text":"The **Rocky-Davis incision** is a transverse, muscle-splitting cut in the right lower quadrant over **McBurney's point**. It is a modification of the oblique McBurney (gridiron) incision and is often used for **open appendectomy**."},
    {"t":"table","title":"Layers from outside in","head":["Layer","Point to remember"],"rows":[["**1. Skin**","Cut transversely"],["**2. Subcutaneous tissue**","**Camper's** = fatty. **Scarpa's** = membranous, matters in spread of infection and urine"],["**3. External oblique aponeurosis**","Fibers run **inferomedially**, hands in pockets. Incised"],["**4. Internal oblique muscle**","Fibers run **superomedially**. **Split bluntly, not cut**"],["**5. Transversus abdominis**","Fibers run **horizontally**. Also split"],["**6. Transversalis fascia**","Thin. Weak site in **direct inguinal hernia**"],["**7. Preperitoneal fat**","Variable thickness. Dissect with care to avoid bleeding"],["**8. Parietal peritoneum**","Shiny serous membrane. Opened carefully"],["**9. Peritoneal cavity**","Appendix and cecum come into view"]],"widths":[36,64],"pad":"snug","caption":"Two fasciae, three muscles, one more fascia, fat, peritoneum."},
    {"t":"note","label":"AI suggests","text":"The trans names layer 4 as the inferior oblique, which is an eye muscle. It means the internal oblique."},
    {"t":"case","label":"Why?","prompt":"Why split the muscles instead of cutting them?","answer":"Split fibers fall back together when the retractors come out. The nerves and vessels between them are spared, so the wall stays strong."}
  ]},
  { id:"m15-s2", title:"II. Muscles, Vessels and Nerves", blocks:[
    {"t":"figure","slot":"m15-f1","label":"Figure No. 1","caption":"Muscles of the abdominal wall.","describes":"External oblique on one side, rectus and internal oblique exposed on the other."},
    {"t":"table","title":"Muscles of the abdominal wall","head":["Muscle","Origin","Insertion","Fibers"],"rows":[["**Rectus abdominis**","Pubic crest, symphysis pubis","5th to 7th costal cartilages, xiphoid process","Vertical"],["**External oblique**","Lower eight ribs","Linea alba, anterior iliac crest, pubic tubercle","**Down and medial**"],["**Internal oblique**","Thoracolumbar fascia","Lower costal margin, xiphoid process","**Up and forward**"],["**Transversus abdominis**","Costal margin, lumbar fascia","Linea alba, xiphoid process, pubic symphysis","**Horizontal**"]],"widths":[23,25,33,19],"pad":"snug","minW":600,"caption":"Down, up, across."},
    {"t":"list","items":["**Linea semilunaris**: curved **lateral border** of the rectus.","**Linea nigra**: the linea alba darkened by melanin in pregnancy."]},
    {"t":"table","title":"Supply of the wall","head":["Supply","Structures"],"rows":[["**Arteries**","**Superior and inferior epigastric**, branches of subcostal and lumbar arteries"],["**Lymph**","Superficial **inguinal and axillary** nodes"],["**Motor nerves**","Anterior rami of **T6–T12**, to the rectus"],["**Skin nerves**","Afferent branches of **T4–L1**"]],"widths":[28,72],"pad":"snug","caption":"Above the umbilicus lymph goes up to the axilla, below it goes down to the groin."},
    {"t":"figure","slot":"m15-f2","label":"Figure No. 2","caption":"Nerve supply of the abdominal wall.","describes":"Dermatomes on the left, thoracoabdominal, iliohypogastric and ilioinguinal nerves on the right."},
    {"t":"key","label":"Two landmarks","items":["**Umbilicus = T10. Nipple = T4.** Loss of feeling there points to that nerve root."]},
    {"t":"note","label":"AI suggests","text":"The trans gives the 8th rib as the origin of the external oblique. Anatomy texts say the lower eight ribs, the 5th to the 12th, so the table is corrected. It also calls the transversus abdominis the transversus oblique."},
    {"t":"case","label":"Why?","prompt":"Why does early appendicitis hurt at the umbilicus?","answer":"The appendix sends its pain fibers to T10, the same level as the skin of the umbilicus. The brain reads the signal as skin pain there until the parietal peritoneum is touched."}
  ]},
  { id:"m15-s3", title:"III. Rectus Sheath and Arcuate Line", blocks:[
    {"t":"key","label":"Arcuate line (semicircular line of Douglas)","items":["About one-third of the way from the umbilicus to the pubic crest. Below it there is **no posterior rectus sheath**."]},
    {"t":"table","title":"Rectus sheath by level","head":["Level","In front of the rectus","Behind the rectus"],"rows":[["**Above the costal margin**","**External oblique only**","Costal cartilages 5, 6, 7"],["**Above the arcuate line**","External oblique + front half of **internal oblique**","Back half of **internal oblique** + **transversus abdominis**"],["**Below the arcuate line**","**All three** aponeuroses","**None**. Only transversalis fascia and peritoneum"]],"widths":[26,34,40],"pad":"snug","minW":520,"caption":"The internal oblique splits above the line and gives up below it."},
    {"t":"figrow","figs":[{"slot":"m15-f3","label":"Figure No. 3","caption":"Anterior abdominal wall musculature and arcuate line.","describes":"The arcuate line seen behind the lifted rectus."},{"slot":"m15-f4","label":"Figure No. 4","caption":"Arrangement of rectus sheath above and below the arcuate line.","describes":"Four cross-sections: above the costal margin, above the arcuate line, below it, and just above the pubis."}]},
    {"t":"head","text":"Which layer holds the closure","lvl":1},
    {"t":"list","ord":true,"items":["**Fascia** (rectus sheath, linea alba): the **strength layer** or holding layer. Poor closure leads to **wound dehiscence** (the wound opens) or **incisional hernia**.","**Skin**: cosmetic cover.","**Subcutaneous fat**: no tensile strength.","**Peritoneum**: thin, adds no strength."]},
    {"t":"table","title":"What the wall does","head":["Function","Example"],"rows":[["**Trunk rotation**","Turning the body"],["**Respiration**","Forced expiration and cough"],["**Valsalva maneuver**","Bearing down (pag-ire), used to **examine a hernia**"]],"widths":[36,64],"pad":"snug","caption":"Move, breathe, push."},
    {"t":"note","label":"AI suggests","text":"The trans text gives only the transversus behind the rectus above the arcuate line. Figure No. 4 and Schwartz show the split internal oblique there too. The trans also calls the wall the main muscle of respiration. That is the diaphragm, while the abdominal muscles drive forced expiration."},
    {"t":"case","label":"Why?","prompt":"Why does a bleeding inferior epigastric artery spread more below the arcuate line?","answer":"There is no firm sheath behind the muscle at that level. Blood dissects freely over the peritoneum, so the hematoma grows large and irritates it."}
  ]},
  { id:"m15-s4", title:"IV. Abdominal Incisions and Closure", blocks:[
    {"t":"list","items":["**Longitudinal** or **transverse and oblique**.","Transverse and oblique cuts give fewer incisional hernias but more wound infections."]},
    {"t":"figure","slot":"m15-f5","label":"Figure No. 5","caption":"Abdominal surgical incisions and closure.","describes":"A midline, B paramedian, C right subcostal with saber slash, D chevron with Mercedes Benz, E Rocky-Davis with Weir, F McBurney, G transverse, H Pfannenstiel."},
    {"t":"table","title":"Incisions {OT}","head":["Incision","Location","Use"],"rows":[["## A. Longitudinal"],["**Midline**","Xiphoid to pubis along the **linea alba**","Exploratory laparotomy, **trauma**, bowel, vessels, retroperitoneum, emergency cesarean section"],["**Paramedian**","Parallel and lateral to midline, through the rectus sheath","Gastric, pancreatic, biliary. **Stronger closure**, fewer hernias. Now rarely seen"],["## B. Upper abdomen"],["**Right subcostal (Kocher)**","**2–5 cm below** the right costal margin","**Gallbladder**, biliary tract, liver"],["**Saber slash**","Oblique extension of the right subcostal","Wide exposure of liver and biliary tract"],["**Bilateral subcostal (chevron)**","Both subcostals joined across the epigastrium","**Liver transplant**, bilateral adrenalectomy, diaphragm"],["**Mercedes Benz**","Chevron + **vertical midline** extension","**Orthotopic liver transplant**, lower mediastinum"],["## C. Right lower quadrant"],["**McBurney**","**Oblique**, over ⅓ of the ASIS to umbilicus line","**Classic and most common for appendectomy**"],["**Rocky-Davis**","**Transverse**, muscle-splitting","Appendectomy in children and obese patients, ileocecal surgery. The doctor finds it too high"],["**Weir extension**","Extends the Rocky-Davis medially across the rectus","More exposure in the pelvis and cecum"],["## D. Transverse"],["**Transverse**","Across the abdomen, any level","Pediatric surgery, transverse colon. Better cosmesis, less pain"],["**Pfannenstiel**","Transverse, **just above the pubis**","**Cesarean section**, hysterectomy, pelvic and urologic surgery"]],"widths":[27,33,40],"pad":"snug","minW":600,"caption":"Name the organ, then pick the shortest way in."},
    {"t":"head","text":"Midline closure","lvl":1},
    {"t":"list","items":["Fascia is closed with bites 1 cm from the edge and 1 cm apart.","Know a body part you can measure with. The width of the little finger is about 1 cm."]},
    {"t":"note","label":"AI suggests","text":"The trans places the Weir extension along the right costal margin for liver surgery. Figure No. 5 and Schwartz draw it as the dashed extension of the Rocky-Davis incision in the right lower quadrant, so the table is corrected."},
    {"t":"note","label":"AI explains","text":"The STITCH trial found that small bites, about 5 mm deep and 5 mm apart, gave fewer incisional hernias than 1 cm bites in elective midline closure. Exams may still ask for the classic 1 cm."},
    {"t":"case","label":"Why?","prompt":"Why do midline cuts herniate more often than transverse ones?","answer":"The side muscles pull the edges of a vertical cut apart with every cough. A transverse cut lies along that pull, so the same force does not open it."}
  ]},
  { id:"m15-s5", title:"V. Omphalocele and Gastroschisis", blocks:[
    {"t":"figure","slot":"m15-f5b","label":"Figure No. 5 (second)","caption":"Omphalocele (left) and gastroschisis (right).","describes":"Bowel under a membrane on the left, bare bowel on the right."},
    {"t":"table","title":"Omphalocele vs gastroschisis","head":["Feature","Omphalocele","Gastroschisis"],"rows":[["Covering sac (key)","**Present**: amnion, Wharton's jelly, peritoneum","**Never**"],["Site","**Central**, at the umbilical ring","**Right** of an intact cord"],["Cord","Inserts **into the sac**","Normal place on the wall"],["Size","2–12 cm. Small <5, large >8","**<5 cm**"],["Contents","Bowel. Large ones hold **liver**, spleen, bladder, gonads","Bowel only, **thickened, matted, edematous**"],["Anomalies","**>50–70%**","10–15%"],["Premature or small for age","10–20%","40%"],["Male to female","1.5:1","1:1"],["Mortality","40%","10%"],["Usual treatment","Often primary","Often staged"]]},
    {"t":"table","title":"Background","head":["Point","Omphalocele","Gastroschisis"],"rows":[["**Name**","Greek omphalos, navel","Greek gaster, belly, and schisis, to split"],["**First described**","**Ambroise Paré, 1634**","**James Calder, 1733**"],["**Incidence in the trans**","3 per 5,000","4 per 10,000"],["**Cause**","Midgut fails to return by the 10th week","Lateral folds fail to fuse in the 3rd to 4th week, or the **right omphalomesenteric artery** is disrupted and the wall becomes ischemic"],["**Mother**","**Older**, many pregnancies, twins, consecutive children","**Young**, few pregnancies. Low birth weight"],["**Linked anomalies**","Bowel atresia, imperforate anus, **trisomy 13, 18, 21**, **Beckwith-Wiedemann**, pentalogy of Cantrell","Ventricular septal defect, cleft palate, **intestinal atresia**"]],"widths":[20,40,40],"pad":"snug","minW":560,"caption":"Old mother, sac, syndromes. Young mother, bare bowel, small baby."},
    {"t":"list","items":["The two were once always fatal. Today surgeons and pediatricians work together, and many deaths come from **sepsis** or other anomalies."]},
    {"t":"note","label":"AI suggests","text":"The trans says that a ruptured omphalocele becomes a gastroschisis. They stay separate conditions: the defect of a ruptured omphalocele is still central, with sac remnants and the cord attached to them. Current registries also find gastroschisis to be the more common one, unlike the trans table. The word omphalos is Greek, not Latin."},
    {"t":"case","label":"Why?","prompt":"Why is the bowel matted in gastroschisis but normal in omphalocele?","answer":"Bare bowel floats in amniotic fluid, which carries fetal urine and irritates it. The sac of an omphalocele keeps that fluid out."}
  ]},
  { id:"m15-s6", title:"VI. Treating Omphalocele and Gastroschisis", blocks:[
    {"t":"table","title":"Treatment by size","head":["Condition","Choice","Steps"],"rows":[["## A. Omphalocele"],["**Large, 10–12 cm**","**Conservative**","**Povidone-iodine or silver sulfadiazine** on the intact sac. Eschar and granulation follow. Heals in 12 months, then repaired as a **ventral hernia**"],["**Medium, 6–8 cm**","**Mesh patch**","Bridges the defect"],["**Small, <4 cm**","**Primary closure**","Excise the sac, close fascia and skin"],["## B. Gastroschisis"],["**Bowel easily reduced**","**Primary closure**","Close at once"],["**Bowel does not fit**","**Staged closure**","Fashion a **silo**, excise any sac, sew the silo to the rectus fascia or full thickness"]],"widths":[27,25,48],"pad":"snug","minW":540,"caption":"Paint the giant, patch the medium, close the small, silo the swollen."},
    {"t":"figrow","figs":[{"slot":"m15-f6","label":"Figure No. 6","caption":"Conservative healing of omphalocele.","describes":"The sac has turned into a dark eschar."},{"slot":"m15-f7","label":"Figure No. 7","caption":"Primary closure of omphalocele.","describes":"The sac is excised and the wall closed, with before and after views."},{"slot":"m15-f8","label":"Figure No. 8","caption":"Staged closure of gastroschisis.","describes":"Bowel in a silo that is reduced step by step."}]},
    {"t":"table","title":"After surgery","head":["Omphalocele","Gastroschisis"],"rows":[["NICU and ventilation","NICU"],["Feed with minimal volume","**Feeding delayed for weeks**. Oral stimulation keeps the sucking reflex"],["Antibiotics for 48 hours","Broad-spectrum antibiotics"],["Remaining hernia repaired at 1 year","Silo reduced in stages"]],"widths":[46,54],"pad":"snug","caption":"NICU = neonatal intensive care unit. Inflamed bowel wakes up slowly."},
    {"t":"case","label":"Why?","prompt":"Why not push all the bowel back at once?","answer":"The small belly cannot hold it, so pressure rises. It squeezes the vena cava, lifts the diaphragm and starves the kidneys and bowel of blood, which is abdominal compartment syndrome."}
  ]},
  { id:"m15-s7", title:"VII. Omphalomesenteric Duct Remnants", blocks:[
    {"t":"prose","text":"The **omphalomesenteric (vitelline) duct** joins the midgut to the yolk sac. It should disappear."},
    {"t":"table","title":"Vitelline duct fistula vs Meckel's diverticulum","head":["Feature","Vitelline duct fistula","Meckel's diverticulum"],"rows":[["What persists (key)","The **whole duct**, distal ileum to umbilicus {OT}","The **ileal end** only"],["Presents with","Newborn with **meconium, feces or mucus** from the umbilicus","Often none. **Painless lower GI bleeding**, obstruction, diverticulitis"],["Danger","Skin irritation, infection","Bleeding, gangrene"],["Treatment","Excise the tract and resect the ileal segment","Resect if symptomatic or complicated"]]},
    {"t":"figrow","figs":[{"slot":"m15-f9","label":"Figure No. 9","caption":"Vitelline duct fistula.","describes":"Bowel connected to the umbilicus at surgery."},{"slot":"m15-f10","label":"Figure No. 10","caption":"Meckel's diverticulum.","describes":"A pouch on the antimesenteric side of the ileum."}]},
    {"t":"head","text":"Meckel's diverticulum","lvl":1},
    {"t":"list","items":["Most common congenital anomaly of the GI tract. A **true diverticulum**: it has all layers of the bowel wall.","On the **antimesenteric border** of the ileum, about 2 feet from the ileocecal valve.","May hold **ectopic gastric or pancreatic tissue**. The acid causes the bleeding.","Often found at surgery, since it **mimics acute appendicitis**. If the appendix is normal, look for it."]},
    {"t":"head","text":"Gangrenous Meckel's diverticulum","lvl":1},
    {"t":"figure","slot":"m15-f11","label":"Figure No. 11","caption":"Gangrenous Meckel's diverticulum.","describes":"A black, swollen diverticulum on the bowel."},
    {"t":"list","items":["Rare but severe. **Torsion, volvulus or strangulation** cuts the blood supply and causes necrosis.","Acute abdomen: severe pain, peritonitis, fever, leukocytosis.","Prompt surgery: small necrotic base, remove and suture. **Large base, resect the ileum**."]},
    {"t":"case","label":"Why?","prompt":"Why does the bleeding of Meckel's cause no pain?","answer":"The ectopic mucosa pours acid on the ileum beside it. The ulcer erodes a vessel, but visceral mucosa does not feel an ulcer as sharp pain."}
  ]},
  { id:"m15-s8", title:"VIII. Urachal Anomalies", blocks:[
    {"t":"key","label":"Urachus","items":["A fibromuscular tube left from the **allantois**. It joins the **bladder dome to the umbilicus** and forms as the bladder descends into the pelvis. Normally it closes and becomes the **median umbilical ligament**."]},
    {"t":"figure","slot":"m15-f12","label":"Figure No. 12","caption":"Urachus.","describes":"A removed urachal remnant with its long cord."},
    {"t":"table","title":"When the urachus stays open","head":["Anomaly","What stays open"],"rows":[["**Patent urachus**","The whole tube. **Urine leaks from the umbilicus**"],["**Urachal cyst**","The middle only. **Pus from the umbilicus** when infected {OT}"],["**Urachal sinus**","The umbilical end"],["**Urachal diverticulum**","The bladder end"]],"widths":[36,64],"pad":"snug","caption":"Whole, middle, top, bottom."},
    {"t":"figure","slot":"m15-f13","label":"Figure No. 13","caption":"Remnants of urachal cyst (left) and urachal cyst (right). {OT}","describes":"The tract runs down to the bladder at surgery."},
    {"t":"list","items":["Treatment {OT}: remove the cyst **and close the bladder**."]},
    {"t":"table","title":"What comes out of the umbilicus","head":["Discharge","Source"],"rows":[["**Meconium or feces**","Vitelline duct"],["**Urine**","Patent urachus"],["**Pus**","Infected urachal cyst"]],"widths":[45,55],"pad":"snug","caption":"The fluid names the duct."},
    {"t":"case","label":"Why?","prompt":"Why take out the whole urachus and not just drain the cyst?","answer":"The lining keeps making fluid, so the cyst returns and gets infected again. A remnant can also turn into bladder adenocarcinoma in adults."}
  ]},
  { id:"m15-s9", title:"IX. Acquired Defects and Hernias", blocks:[
    {"t":"prose","text":"A **hernia** is an organ or tissue that pushes through a weak area of the wall. A **ventral hernia** is any hernia of the anterior wall, not only at old scars. **Inguinal hernias** are in the groin and are a separate group. {OT}"},
    {"t":"figure","slot":"m15-f14","label":"Figure No. 14","caption":"Ventral hernia. {OT}","describes":"A large bulge hanging from the anterior wall."},
    {"t":"list","items":["**Cause** {OT}: the **fascia** weakens or tears.","**Risk** {OT}: old age, **obesity, pregnancy, chronic cough**, and drugs that slow healing.","**Symptoms** {OT}: bulge, discomfort and pain on coughing, lifting or bending.","**Repair** {OT}: suture the fascia, with or without **mesh** to prevent recurrence."]},
    {"t":"table","title":"Defects of the anterior wall","head":["Condition","Site","Key points"],"rows":[["**Diastasis recti**","Midline, **recti are separated**","**Not a true hernia**: the fascia is intact. Congenital, or from age, obesity and pregnancy"],["**Epigastric hernia**","Linea alba, xiphoid to umbilicus","Usually small, with preperitoneal fat"],["**Umbilical hernia**","Umbilicus","Bowel or omentum enters. Common in babies. **Trapped bowel** brings pain, obstruction and perforation. Surgical"],["**Spigelian hernia**","**Linea semilunaris**, at or slightly above the **arcuate line** {OT}","Hidden between muscle layers"],["**Incisional hernia**","Old scar: midline, appendectomy, subcostal","**Common**. The fascia is open under closed skin"]],"widths":[25,33,42],"pad":"snug","minW":560,"caption":"Above, at, beside, or through the scar."},
    {"t":"figrow","figs":[{"slot":"m15-f15","label":"Figure No. 15","caption":"Diastasis recti.","describes":"A ridge between the recti when the baby cries."},{"slot":"m15-f16","label":"Figure No. 16","caption":"Epigastric hernia.","describes":"A small bulge between xiphoid and umbilicus."},{"slot":"m15-f17","label":"Figure No. 17","caption":"Umbilical hernia.","describes":"Bulging umbilicus before and during surgery."},{"slot":"m15-f18","label":"Figure No. 18","caption":"Spigelian hernia.","describes":"The sac delivered beside the rectus."},{"slot":"m15-f19","label":"Figure No. 19","caption":"Incisional hernia.","describes":"Front and side views of a midline bulge."}]},
    {"t":"head","text":"Incisional hernia","lvl":1},
    {"t":"list","items":["**Technical**: the fascia was not closed well.","Increased abdominal pressure, the **more common** reason, as in coughing.","Treatment: open the incision and close the fascia. Options are **primary tissue repair**, **mesh repair**, and the **laparoscopic** or **open** approach."]},
    {"t":"note","label":"AI suggests","text":"The trans names antibiotics as drugs that impair healing. Corticosteroids are the usual ones in Schwartz. The custom of taping a coin over a baby's umbilicus does not close the hernia. Most small ones close by themselves by age 4 to 5, and surgery is for those that persist, are large or get trapped."},
    {"t":"case","label":"Why?","prompt":"Why does a Spigelian hernia have a high risk of strangulation?","answer":"The defect is small with firm edges, and the external oblique hides the bulge. Bowel gets pinched before anyone notices."}
  ]},
  { id:"m15-s10", title:"X. Rectus Sheath Hematoma", blocks:[
    {"t":"figure","slot":"m15-f20","label":"Figure No. 20","caption":"Rectus sheath hematoma.","describes":"CT scans with a mass inside the rectus sheath."},
    {"t":"list","items":["**Tender mass** in the abdominal wall.","Possible cause: **rupture of the inferior epigastric artery**."]},
    {"t":"key","label":"Fothergill's sign","items":["Palpate the mass while the patient **contracts the rectus**. It tells a wall mass from an intraperitoneal mass."]},
    {"t":"table","title":"Reading Fothergill's sign","head":["Result","On contraction","Meaning"],"rows":[["**Positive**","Mass stays **palpable, fixed, tender**","**Rectus sheath hematoma**"],["**Negative**","Mass becomes **less distinct**, less tender","**Intra-abdominal mass**"]],"widths":[20,44,36],"pad":"snug","caption":"In front of the muscle or inside it, the mass stays. Behind it, the mass hides."},
    {"t":"note","label":"AI explains","text":"Anticoagulants, cough and age are the usual setting. Most cases stop with rest, compression and reversal of the anticoagulant. Bleeding that continues needs embolization."},
    {"t":"case","label":"Why?","prompt":"Why does a tense rectus hide an intra-abdominal mass?","answer":"The hard muscle becomes a shield between your fingers and the mass. A hematoma lies within the sheath, so it moves with the muscle and stays in reach."}
  ]},
  { id:"m15-s11", title:"XI. Final Review", blocks:[
    {"t":"key","label":"Must remember","items":["Layers: skin, Camper, Scarpa, external, internal, transversus, transversalis fascia, fat, peritoneum","Umbilicus T10, nipple T4","Below the arcuate line: no posterior sheath","Fascia is the strength layer","Kocher for the gallbladder, McBurney for the appendix, Pfannenstiel for the pelvis","Omphalocele: central, sac, syndromes. Gastroschisis: right side, no sac","Meckel's: true diverticulum, 2 feet from the valve, painless bleeding","Umbilical discharge: feces is vitelline, urine is urachus","Incisional hernia: fascia open under closed skin","Fothergill's sign positive: rectus sheath hematoma"]}
  ]}
  ],
  summary: [
    "## I. Borders, Origin and Layers",
    "Camper fat, Scarpa membrane",
    "External down, internal up, transversus across",
    "Transversalis fascia → direct hernia",
    "## II. Muscles, Vessels and Nerves",
    "T10 umbilicus, T4 nipple",
    "Superior and inferior epigastric arteries",
    "Lymph → axilla and groin",
    "## III. Rectus Sheath and Arcuate Line",
    "Arcuate → ⅓ from umbilicus to pubis",
    "Below it → all three in front",
    "Fascia → strength",
    "## IV. Abdominal Incisions and Closure",
    "Transverse → fewer hernias, more infection",
    "Kocher → gallbladder",
    "Chevron + midline → Mercedes Benz",
    "Closure → 1 cm by 1 cm",
    "## V. Omphalocele and Gastroschisis",
    "Omphalocele → sac, midgut fails to return",
    "Gastroschisis → right, bare, matted",
    "Paré 1634, Calder 1733",
    "## VI. Treating Omphalocele and Gastroschisis",
    "Large → silver sulfadiazine",
    "Small → primary",
    "Gastroschisis → silo",
    "## VII. Omphalomesenteric Duct Remnants",
    "Whole duct → fecal umbilicus",
    "Meckel → antimesenteric, 2 feet",
    "## VIII. Urachal Anomalies",
    "Urachus → median umbilical ligament",
    "Patent → urine",
    "Cyst → remove and close bladder",
    "## IX. Acquired Defects and Hernias",
    "Diastasis → no hernia",
    "Spigelian → semilunar line at arcuate line",
    "Incisional → cough, poor closure",
    "## X. Rectus Sheath Hematoma",
    "Inferior epigastric artery",
    "Fothergill + → stays palpable",
    "## Commonly confused",
    "Arcuate line across vs semilunar line at the side",
    "McBurney oblique vs Rocky-Davis transverse",
    "Omphalocele central vs gastroschisis right",
    "Vitelline feces vs urachus urine"
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
    {"q":"The abdominal wall muscles come from which layer?","lvl":1,"opts":["Endoderm of the primitive yolk sac","Paraxial mesoderm","Neural crest","Surface ectoderm"],"a":1,"r":"Through somites and **myotomes**. (Sec. I)","w":["Forms gut lining.","","Not muscle here.","Forms skin."]},
    {"q":"Which layer of superficial fascia is membranous?","lvl":1,"opts":["Camper's fascia, just under skin","Transversalis fascia","Rectus sheath","Scarpa's fascia"],"a":3,"r":"It guides the spread of urine and infection. (Sec. I)","w":["Fatty.","Deep to muscle.","Aponeurosis.",""]},
    {"q":"Weakness of which layer allows a direct inguinal hernia?","lvl":1,"opts":["External oblique aponeurosis","Camper's fascia","Transversalis fascia","Parietal peritoneum"],"a":2,"r":"It lies deep to the **transversus**. (Sec. I)","w":["Forms the front wall.","Only fat.","","Adds no strength."]},
    {"q":"Which muscle has fibers running up and medially?","lvl":1,"opts":["Internal oblique","External oblique, the most superficial","Transversus abdominis","Rectus abdominis"],"a":0,"r":"It is **split bluntly** in appendectomy. (Sec. I)","w":["","Down and medial.","Horizontal.","Vertical."]},
    {"q":"Loss of sensation at the umbilicus points to which root?","lvl":1,"opts":["T4, at the level of the nipple","T7","T10","L1"],"a":2,"r":"**T10** is the umbilicus. (Sec. II)","w":["Nipple.","Upper abdomen.","","Groin."]},
    {"q":"What is the lateral border of the rectus called?","lvl":1,"opts":["Linea alba, where aponeuroses fuse","Linea semilunaris","Arcuate line","Linea nigra"],"a":1,"r":"Site of the **Spigelian** hernia. (Sec. II)","w":["Midline.","","Crosses the back.","Dark midline of pregnancy."]},
    {"q":"Lymph from the abdominal wall drains to which nodes?","lvl":1,"opts":["Celiac and superior mesenteric","Para-aortic only","Cervical","Inguinal and axillary"],"a":3,"r":"The **superficial** groups of each. (Sec. II)","w":["Viscera.","Deep organs.","Head and neck.",""]},
    {"q":"What lies behind the rectus below the arcuate line?","lvl":1,"opts":["Transversalis fascia","Aponeurosis of the internal oblique","Transversus aponeurosis","Costal cartilage"],"a":0,"r":"There is no posterior sheath. (Sec. III)","w":["","Moves in front.","Moves in front.","Above the margin."]},
    {"q":"Which layer gives strength to an abdominal closure?","lvl":1,"opts":["Fascia","Peritoneum with a running suture","Subcutaneous fat","Skin"],"a":0,"r":"It is the **holding layer**. (Sec. III)","w":["","Adds none.","No tensile strength.","Cosmetic."]},
    {"q":"Which incision is classic for the gallbladder?","lvl":1,"opts":["Pfannenstiel, just above the pubis","Right subcostal","McBurney","Left paramedian"],"a":1,"r":"Also named **Kocher**. (Sec. IV)","w":["Pelvis.","","Appendix.","Wrong side."]},
    {"q":"A chevron with a vertical midline extension is called what?","lvl":1,"opts":["Saber slash, from the right side","Weir","Mercedes Benz","Rocky-Davis"],"a":2,"r":"For **liver transplant**. (Sec. IV)","w":["Extends the right subcostal.","Right lower quadrant.","","Right lower quadrant."]},
    {"q":"Transverse incisions have which profile against vertical ones?","lvl":1,"opts":["More hernias and also more infection","Fewer of both","No difference","Fewer hernias, more infection"],"a":3,"r":"The trade-off in the trans. (Sec. IV)","w":["Hernias are fewer.","Infection is higher.","There is one.",""]},
    {"q":"What bite is classic for closing midline fascia?","lvl":1,"opts":["2 cm deep and 3 cm apart, interrupted","3 mm deep, 5 cm apart","Skin only","1 cm deep, 1 cm apart"],"a":3,"r":"It holds the **linea alba**. (Sec. IV)","w":["Too far.","Too few.","No strength.",""]},
    {"q":"Which feature is found only in omphalocele?","lvl":1,"opts":["A covering sac","Bowel outside of the abdominal cavity","Surgical repair","Bowel that is matted"],"a":0,"r":"Amnion, **Wharton's jelly**, peritoneum. (Sec. V)","w":["","Both.","Both.","Gastroschisis."]},
    {"q":"Where is the defect in gastroschisis?","lvl":1,"opts":["At the center of the umbilical ring","Right of the umbilicus","Left of the umbilicus","Above the pubis"],"a":1,"r":"The cord is **intact**. (Sec. V)","w":["Omphalocele.","","Wrong side.","Not here."]},
    {"q":"Which condition is linked with Beckwith-Wiedemann syndrome?","lvl":1,"opts":["Gastroschisis with intestinal atresia","Meckel's diverticulum","Omphalocele","Urachal cyst"],"a":2,"r":"More than half have other **anomalies**. (Sec. V)","w":["Few syndromes.","Not linked.","","Not linked."]},
    {"q":"Large omphaloceles of 10 to 12 cm are first treated how?","lvl":1,"opts":["Immediate primary closure of the fascia","Sac excision at bedside","Mesh patch","Topical agent on the sac"],"a":3,"r":"**Silver sulfadiazine** makes an eschar. (Sec. VI)","w":["Does not fit.","Exposes bowel.","For 6–8 cm.",""]},
    {"q":"Meckel's diverticulum lies about how far from the ileocecal valve?","lvl":1,"opts":["6 feet, in the middle of the jejunum","2 feet","2 inches","10 feet"],"a":1,"r":"On the **antimesenteric** border. (Sec. VII)","w":["Too far.","","Too near.","Too far."]},
    {"q":"What causes bleeding in Meckel's diverticulum?","lvl":1,"opts":["Ectopic gastric mucosa","Rupture of the vitelline artery at birth","Bacterial toxins","Venous varices"],"a":0,"r":"Its **acid** ulcerates the ileum. (Sec. VII)","w":["","Not the cause.","Not the cause.","Not here."]},
    {"q":"What does the urachus become?","lvl":1,"opts":["Ligamentum teres in the falciform","Medial umbilical ligament","Median umbilical ligament","Ligamentum venosum"],"a":2,"r":"One letter apart: **median** is urachus. (Sec. VIII)","w":["Umbilical vein.","Umbilical artery.","","Ductus venosus."]},
    {"q":"A Spigelian hernia passes through which line?","lvl":1,"opts":["Linea semilunaris","Linea alba above the umbilicus","Inguinal ligament","Linea nigra"],"a":0,"r":"Near the **arcuate line**. (Sec. IX)","w":["","Epigastric.","Femoral is below.","Pigment only."]},
    {"q":"Which is NOT a true hernia?","lvl":1,"opts":["Epigastric hernia with fat only","Diastasis recti","Umbilical hernia","Spigelian hernia"],"a":1,"r":"The **fascia is intact**. (Sec. IX)","w":["True defect.","","True defect.","True defect."]},
    {"q":"Which artery ruptures in a rectus sheath hematoma?","lvl":1,"opts":["Superior mesenteric, near its origin","Superficial circumflex iliac","Umbilical","Inferior epigastric"],"a":3,"r":"The **sheath** fills with blood. (Sec. X)","w":["Supplies bowel.","Skin.","Closed after birth.",""]}
  ]},
  { key:"cases", label:"Case-based", items:[
    {"q":"A newborn has bare, thick, matted bowel to the right of a normal cord. It does not fit in the abdomen. What is done?","lvl":3,"opts":["Paint the bowel with silver sulfadiazine","Force primary closure","Silo and staged closure","Wait for one year"],"a":2,"r":"This is **gastroschisis**. (Sec. VI)","w":["For an intact sac.","Raises pressure.","","Bowel is exposed."]},
    {"q":"A 30-year-old has a normal appendix at surgery for right lower quadrant pain. What should the surgeon do next?","lvl":3,"opts":["Close the abdomen and send the patient home","Inspect the distal ileum","Remove the right colon","Explore the pancreas"],"a":1,"r":"**Meckel's diverticulum** mimics appendicitis. (Sec. VII)","w":["Misses other causes.","","No indication.","Not the site."]},
    {"q":"A baby's umbilicus leaks clear fluid that smells of urine. What is the diagnosis?","lvl":3,"opts":["Patent urachus","Vitelline duct fistula to the ileum","Umbilical hernia","Omphalocele"],"a":0,"r":"The bladder dome opens at the **umbilicus**. (Sec. VIII)","w":["","Feces or meconium.","No discharge.","A sac with bowel."]},
    {"q":"A man on warfarin coughs for days and has a tender mass beside the midline. It stays palpable when he lifts his head. What is it?","lvl":3,"opts":["Intra-abdominal abscess behind the muscle","Incisional hernia","Appendiceal mass","Rectus sheath hematoma"],"a":3,"r":"**Fothergill's sign** is positive. (Sec. X)","w":["Would be less distinct.","No scar.","Behind the muscle.",""]},
    {"q":"A year after a laparotomy, a man with chronic cough has a bulge under a healed scar. Which layer has failed?","lvl":3,"opts":["Skin and the subcutaneous fat layer","Peritoneum","Fascia","Mesh"],"a":2,"r":"An **incisional hernia** under closed skin. (Sec. IX)","w":["Healed.","No strength.","","None placed."]},
    {"q":"A woman needs an elective cesarean section with a hidden scar. Which incision fits?","lvl":3,"opts":["Midline, from the umbilicus to the pubis","Pfannenstiel","Kocher","Chevron"],"a":1,"r":"**Transverse, just above the pubis**. (Sec. IV)","w":["For emergencies.","","Gallbladder.","Upper abdomen."]}
  ]},
  { key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {"q":"In an open appendectomy, put these in order from outside in: 1 transversalis fascia, 2 external oblique, 3 Scarpa's fascia, 4 internal oblique.","lvl":4,"opts":["3, 2, 4, 1","2, 3, 4, 1, with muscle before fascia","3, 4, 2, 1","1, 4, 2, 3"],"a":0,"r":"Pattern: layer series. **Transversus** would sit between 4 and 1. (Sec. I)","w":["","Scarpa's is above muscle.","External is first.","This is inside out."]},
    {"q":"All pass in front of the rectus at 2 cm above the pubis EXCEPT:","lvl":4,"opts":["Aponeurosis of the transversus abdominis","Internal oblique aponeurosis","External oblique aponeurosis","Transversalis fascia"],"a":3,"r":"Pattern: level swap. Below the **arcuate line** all three go forward. (Sec. III)","w":["In front.","In front.","In front.",""]},
    {"q":"A 19-year-old's first baby is 1.8 kg with bowel outside the abdomen. Which finding do you expect?","lvl":4,"opts":["Liver in a sac with trisomy 18","Cord at the top of a sac","Cord on normal skin","Imperforate anus"],"a":2,"r":"Pattern: read the mother first. Young, low gravida is gastroschisis. (Sec. V)","w":["Omphalocele.","Omphalocele.","","Omphalocele."]},
    {"q":"Which pair is matched wrongly?","lvl":4,"opts":["Weir extension, liver","Saber slash extension, biliary tract and liver","Paramedian, stomach","Transverse, pediatrics"],"a":0,"r":"Pattern: find the odd site. **Weir** extends an appendectomy cut. (Sec. IV)","w":["","Correct.","Correct.","Correct."]},
    {"q":"Gangrene of a Meckel's diverticulum involves a wide base on the ileum. What is the operation?","lvl":4,"opts":["Diverticulectomy with simple suture closure","Antibiotics alone","Segmental ileal resection","Right hemicolectomy"],"a":2,"r":"Pattern: one detail picks the operation. A big base needs resection. (Sec. VII)","w":["Only for a small base.","Dead tissue stays.","","Too much."]}
  ]}
  ],
  match: [
    {"id":"m15-match1","title":"Incision to use","left":"Incision","right":"Use","pairs":[["Kocher","Gallbladder"],["McBurney","Appendectomy"],["Pfannenstiel","Cesarean section"],["Mercedes Benz","Liver transplant"],["Midline","Trauma laparotomy"]]},
    {"id":"m15-match2","title":"Umbilical finding","left":"Finding","right":"Remnant","pairs":[["Meconium","Vitelline duct fistula"],["Urine","Patent urachus"],["Pus","Urachal cyst"],["Sac with cord on top","Omphalocele"]]},
    {"id":"m15-match3","title":"Hernia to site","left":"Hernia","right":"Site","pairs":[["Epigastric","Linea alba above umbilicus"],["Spigelian","Linea semilunaris"],["Umbilical","Umbilicus"],["Incisional","Old scar"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"SURG20|m15", value:{title:"M15 · Abdominal Wall", tables:[
  {"title":"Omphalocele vs gastroschisis","head":["Point","Omphalocele","Gastroschisis"],"rows":[["Sac","Yes","No"],["Site","Center","Right"],["Bowel","Normal","Matted"],["Anomalies","Over 50%","10–15%"],["Mortality","40%","10%"]]},
  {"title":"Rectus sheath","head":["Level","Front","Back"],"rows":[["Above costal margin","External oblique","Cartilage"],["Above arcuate line","External + internal","Internal + transversus"],["Below arcuate line","All three","None"]]},
  {"title":"Dermatomes","head":["Level","Site"],"rows":[["T4","Nipple"],["T10","Umbilicus"],["L1","Groin"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
