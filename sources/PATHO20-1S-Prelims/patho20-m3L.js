/* PATHO20 1st Sem Prelims · M3 Lab Inflammation and Repair
   Source: our batch's trans (lab, July 1, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m3.2", module:
{
  id: "m3L",
  short: "M3L · Inflammation and Repair (Lab)",
  meta: "Module 3.2 Lab · July 1, 2026",
  look: "vivid",
  sections: [
    {
      id: "m3L-s1",
      title: "I. Acute Appendicitis",
      blocks: [
        {t:"note", label:"Source note", text:"The trans header names the lecturer as Dr. John Doe, a placeholder, so no lecturer is shown. It lists no references. Slide numbers refer to the AUFSOM slide set. Several captions say Figure X; the intended figure is named where it is clear."},
        {t:"prose", text:"Lab module (header: Dr. John Doe, a placeholder name). Captions marked Figure X in the trans are matched to their figures below."},
        {t:"note", label:"Doc said", text:"Always take note of the area where there is still a normal portion of tissue, so you can appreciate the pathology. Identify the layers (e.g., epidermis, dermis) before identifying the pathology."},
        {t:"figrow", figs:[
          {slot:"m3L-f1", label:"Figure No. 1", caption:"Appendicitis (gross).", describes:"A swollen appendix with a congested, red surface covered by yellowish purulent exudate."},
          {slot:"m3L-f2", label:"Figure No. 2", caption:"Appendicitis (cut section).", describes:"Cross-sections of the appendix with a lumen narrowed by edema and a yellow-circled area of mucosal ulceration."}
        ]},
        {t:"table", head:["Feature","Normal appendix","Acute appendicitis"], rows:[
          ["Gross shape and surface","**Vermiform** (worm-like, slender)","**Congested, erythematous** surface covered by **purulent exudates**"],
          ["Lumen","Patent","Narrowed by edema or congestion (no obstruction in this specimen)"],
          ["Mucosa","Intact, colonic-type glands","**Mucosal ulceration**; at the top of the specimen severe ulceration, the mucosa can no longer be appreciated"],
          ["Wall (key)","Lymphoid follicles","==Dense neutrophilic proliferation== in the appendiceal wall, within the muscle {HL}; increased eosinophils at 400X"]
        ], caption:"Neutrophils in the muscle wall make it acute appendicitis."},
        {t:"figrow", figs:[
          {slot:"m3L-f3", label:"Figure No. 3", caption:"Acute appendicitis (AUFSOM Slide 15).", describes:"Scanning view: the top of the section shows severe mucosal ulceration; the wall is packed with inflammatory cells."},
          {slot:"m3L-f4", label:"Figure No. 4", caption:"Appendix, acute appendicitis 40X.", describes:"On the left, residual normal mucosa with colonic-type glands and prominent lymphoid follicles with germinal centers."}
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"How do we know we are looking at the appendix?", answer:"Prominent lymphoid follicles with germinal centers: the appendix is rich in GALT (gut-associated lymphoid tissue), or MALT (mucosa-associated lymphoid tissue) {BK}, and it has colonic-type mucosa."},
        {t:"note", label:"AI suggests", text:"The trans quotes Doc as saying the “appendix is part of mouth tissue”. The next line names GALT or MALT, so the word is likely **MALT** (mucosa-associated lymphoid tissue), misheard as “mouth”."},
        {t:"figrow", figs:[
          {slot:"m3L-f5", label:"Figure No. 5", caption:"Appendix, acute appendicitis 100X (AUFSOM).", describes:"Dense neutrophilic infiltrate."},
          {slot:"m3L-f6", label:"Figure No. 6", caption:"Appendix, acute appendicitis 400X (AUFSOM).", describes:"Neutrophils with segmented nuclei and eosinophils with red granules."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why are neutrophils, not lymphocytes, the diagnostic cells here? 2. Why do we look for residual normal mucosa first?", answer:"1. Acute inflammation is dominated by neutrophils; dense neutrophils in the muscle wall mark the acute process. 2. Normal tissue nearby is the reference that shows what has been lost (ulcerated mucosa) and confirms the organ (colonic-type glands, lymphoid follicles)."},
        {t:"note", label:"Links to", text:"M3.1 Inflammation: in acute appendicitis, so much neutrophil damage occurs that the appendix undergoes liquefactive necrosis."}
      ]
    },
    {
      id: "m3L-s2",
      title: "II. Gastric Ulcer and Chronic Cholecystitis",
      blocks: [
        {t:"head", text:"Gastric ulcer"},
        {t:"figrow", figs:[
          {slot:"m3L-f7", label:"Figure No. 7", caption:"Gastric mucosa (gross).", describes:"Left: residual mucosa with rugal folds. Right: flattened, red mucosa. Red arrow: a punched-out ulcer with smooth, sharp edges and perforation."},
          {slot:"m3L-f8", label:"Figure No. 8", caption:"Gastric mucosa (microscopic).", describes:"A crater lined by fibrinous exudate, below it neutrophils and granulation tissue, and fibrosis at the base."}
        ]},
        {t:"list", items:[
          "Gross: on the left, normal or residual gastric mucosa with **rough rugal folds**; on the right, mucosa **flattened and erythematous** from underlying inflammation (**gastritis**); at the red arrow, a **punched-out** ulcer with smooth, sharp edges and perforation.",
          "==Granulation tissue formation== {HL} does not only occur in the skin, but also in internal organs such as the stomach."
        ]},
        {t:"flow", label:"Diagram 1", title:"Layers of a gastric ulcer, surface to base", style:"vertical", nodes:[
          {t:"Exudate and fibrin", sub:"Cavitary defect with exudates and fibrin formation (superficial layer)"},
          {t:"Neutrophils", sub:"Dense neutrophilic proliferation underneath the exudate"},
          {t:"Granulation tissue", sub:"Proliferation of capillaries"},
          {t:"Fibrosis", sub:"Areas of fibrosis (deepest layer), with dense infiltrates"}
        ]},
        {t:"head", text:"Chronic cholecystitis"},
        {t:"figrow", figs:[
          {slot:"m3L-f9", label:"Figure No. 9", caption:"Gallbladder, chronic cholecystitis (AUFSOM Slide 22).", describes:"Gallbladder wall with inflammatory cells; inset shows foamy and hemosiderin-laden macrophages."},
          {slot:"m3L-f10", label:"Figure No. 10", caption:"Gallbladder, chronic cholecystitis 40X.", describes:"Columnar mucosa, muscularis propria, mucosal outpouchings through the muscle (Rokitansky-Aschoff sinuses) and subserosal fibrosis."},
          {slot:"m3L-f11", label:"Figure No. 11", caption:"Gallbladder, chronic cholecystitis 400X.", describes:"Lymphocytes and plasma cells."}
        ]},
        {t:"table", head:["Feature","Finding"], rows:[
          ["Main inflammatory cells (key)","**Lymphocytes and plasma cells** {HL}"],
          ["Macrophages","Hemosiderin-laden or foamy macrophages: not always present, only seen when there is cholesterolosis"],
          ["Normal mucosa","Lined with regular columnar epithelium"],
          ["Wall","Muscularis propria (muscle bundles); subserosal fibrosis"],
          ["**Rokitansky-Aschoff sinuses** {HL}","Tell of ongoing inflammation: mucosal outpouchings herniating through the muscle layers, often due to increased intraluminal pressure {BK}"]
        ], caption:"Lymphocytes, plasma cells and Rokitansky-Aschoff sinuses mark chronic cholecystitis."},
        {t:"note", label:"Links to", text:"M2.1 Cholesterolosis: the foamy macrophages in the gallbladder mucosa."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a gastric ulcer base contain granulation tissue and fibrosis? 2. Why are Rokitansky-Aschoff sinuses a sign of chronic disease?", answer:"1. The ulcer is a site of ongoing injury and repair: neutrophils under the exudate, then granulation tissue repairing, then fibrosis deepest where repair is oldest. 2. They form when mucosa herniates through the muscle under increased intraluminal pressure over time, telling of ongoing inflammation."}
      ]
    },
    {
      id: "m3L-s3",
      title: "III. Caseating Granulomatous Inflammation and Granulation Tissue",
      blocks: [
        {t:"head", text:"Caseating granulomatous inflammation (as seen in tuberculosis)"},
        {t:"figure", slot:"m3L-f12", label:"Figure No. 12", caption:"Caseating granulomatous inflammation (AUFSOM Slides 19 and 14).", describes:"Granulomas with central pink amorphous necrosis, rimmed by epithelioid histiocytes, Langhans giant cells and a cuff of lymphocytes and plasma cells."},
        {t:"table", title:"Components of granulomatous inflammation", head:["Component","Description"], rows:[
          ["**Granuloma**","The overall nodular collection"],
          ["**Langhans giant cells**","==Horseshoe-shaped arrangement of nuclei==; composed of histiocytes (activated macrophages)"],
          ["**Epithelioid cell formation**","Composed predominantly of histiocytes (activated macrophages), bordered by lymphoplasmacytic infiltrates"],
          ["**Caseous necrosis**","Central area of amorphous, eosinophilic necrotic debris characteristic of tuberculosis"]
        ]},
        {t:"figrow", figs:[
          {slot:"m3L-f13", label:"Figure No. 13", caption:"Caseating granulomatous inflammation 40X.", describes:"Several granulomas with pink necrotic centers."},
          {slot:"m3L-f14", label:"Figure No. 14", caption:"Caseating granulomatous inflammation 100X.", describes:"A Langhans giant cell with peripheral horseshoe nuclei next to epithelioid cells."}
        ]},
        {t:"head", text:"Granulation tissue"},
        {t:"columns", head:["Components of granulation tissue"], cols:[["Thin-walled capillaries","Proliferating fibroblasts","Acute inflammation (inflammatory cells)"]]},
        {t:"figrow", figs:[
          {slot:"m3L-f15", label:"Figure No. 15", caption:"Granulation tissue.", describes:"Loose tissue full of small capillaries and plump fibroblasts with scattered inflammatory cells."},
          {slot:"m3L-f16", label:"Figure No. 16", caption:"Granulation tissue 100X.", describes:"Red blood-filled capillaries in a pink fibrotic background."},
          {slot:"m3L-f17", label:"Figure No. 17", caption:"Granulation tissue 400X.", describes:"Thin-walled capillaries and fibroblasts at high power."}
        ]},
        {t:"list", items:["The **red** portions (Figure No. 16) are capillaries filled with blood; the **pink** area is fibrosis."]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do Langhans giant cells form in TB? 2. Why does granulation tissue look red at low power?", answer:"1. Activated histiocytes (epithelioid cells) fuse; when the nuclei line up at the periphery in a horseshoe, the cell is a Langhans giant cell. 2. It is full of new thin-walled capillaries filled with blood."},
        {t:"note", label:"Links to", text:"M3.1 Granulomatous inflammation and M3.2 Granulation tissue: do not confuse the two words."}
      ]
    },
    {
      id: "m3L-s4",
      title: "IV. Bronchopneumonia and Hypertrophic Scar/Keloid",
      blocks: [
        {t:"head", text:"Bronchopneumonia"},
        {t:"prose", text:"The slide set labels these sections Bronchopneumonia (Emphysema)."},
        {t:"note", label:"Source note", text:"The trans labels Figures No. 18 to 20 Bronchopneumonia (Emphysema). The descriptions are of bronchopneumonia (neutrophils filling alveoli, organizing pneumonia); emphysema is a different lesion (destroyed alveolar walls with enlarged airspaces), so the bracket is likely a slide-box label."},
        {t:"figrow", figs:[
          {slot:"m3L-f18", label:"Figure No. 18", caption:"Bronchopneumonia (labelled emphysema).", describes:"Left: alveolar spaces filled with neutrophils. Right: organizing pneumonia with fibroblast plugs (arrow)."},
          {slot:"m3L-f19", label:"Figure No. 19", caption:"Bronchopneumonia 100X.", describes:"Alveoli obscured by inflammation and hemorrhage, with black anthracotic pigment."},
          {slot:"m3L-f20", label:"Figure No. 20", caption:"Bronchopneumonia.", describes:"Macrophages laden with golden-brown hemosiderin."}
        ]},
        {t:"table", head:["Finding","Meaning"], rows:[
          ["Patent alveolar spaces","Normal lung"],
          ["Alveoli obliterated by **neutrophilic infiltrates** (Figure No. 18, left)","Acute inflammation of pneumonia"],
          ["**Organizing pneumonia** (Figure No. 18, right)","Scar formation by areas of fibroblasts (arrow)"],
          ["Alveoli lost to inflammation and **hemorrhage** (Figure No. 19)","Severe pneumonia"],
          ["**Black spots**","Anthracotic pigments"],
          ["**Hemosiderin-laden macrophages** (Figure No. 20)","Appear eventually in pneumonia: they phagocytose necrotic debris and blood"]
        ]},
        {t:"head", text:"Hypertrophic scar/keloid"},
        {t:"list", items:[
          "Identify the layers (epidermis, dermis) before identifying the pathology.",
          "In the dermis, bundles of collagen are seen as the pink area (left photo of Figure No. 21): these are ==keloidal collagen fibers==.",
          "At 40X, the thick bundles of keloidal collagen fibers are appreciated."
        ]},
        {t:"figrow", figs:[
          {slot:"m3L-f21", label:"Figure No. 21", caption:"Hypertrophic scar/keloid.", describes:"Skin with epidermis on top and a dermis filled with broad pink collagen bundles."},
          {slot:"m3L-f22", label:"Figure No. 22", caption:"Hypertrophic scar/keloid 40X.", describes:"Thick, glassy bundles of keloidal collagen."},
          {slot:"m3L-f23", label:"Figure No. 23", caption:"Hypertrophic scar/keloid 100X.", describes:"Haphazard thick collagen bundles at higher power."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do hemosiderin-laden macrophages appear late in pneumonia? 2. Why is organizing pneumonia a form of repair?", answer:"1. Macrophages phagocytose the blood and necrotic debris left by hemorrhage; breakdown of hemoglobin leaves hemosiderin inside them. 2. Fibroblasts organize the exudate into scar, which is repair by scarring when the exudate is not fully resolved."},
        {t:"note", label:"Links to", text:"M3.2 Excessive scarring: keloid versus hypertrophic scar is decided by whether the scar stays within the wound."}
      ]
    },
    {
      id: "m3L-s5",
      title: "V. Final Review",
      blocks: [
        {t:"key", label:"Slide identification keys", items:[
          "Acute appendicitis: congested appendix with purulent exudate, mucosal ulceration, dense neutrophils in the wall; lymphoid follicles confirm appendix.",
          "Gastric ulcer: punched-out, smooth sharp edges; layers exudate/fibrin → neutrophils → granulation tissue → fibrosis.",
          "Chronic cholecystitis: lymphocytes and plasma cells, Rokitansky-Aschoff sinuses, subserosal fibrosis.",
          "Caseating granuloma: central eosinophilic necrosis, epithelioid histiocytes, Langhans giant cells, lymphoplasmacytic rim.",
          "Granulation tissue: thin-walled capillaries, proliferating fibroblasts, inflammatory cells.",
          "Bronchopneumonia: neutrophil-filled alveoli; organizing pneumonia; hemosiderin-laden macrophages; anthracotic pigment.",
          "Keloid: thick keloidal collagen bundles in the dermis."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Acute Appendicitis",
    "Normal appendix → vermiform (worm-like, slender)",
    "Gross → congested, erythematous, purulent exudate",
    "Lumen → narrowed by edema",
    "Microscopic → mucosal ulceration, dense neutrophils in the wall {HL}",
    "Appendix clue → lymphoid follicles, GALT or MALT {BK}",
    "400X → eosinophils too",
    "## II. Gastric Ulcer and Chronic Cholecystitis",
    "Gastric ulcer → punched-out, smooth sharp edges, perforation",
    "Layers → exudate and fibrin, neutrophils, granulation tissue, fibrosis",
    "Granulation tissue → also in internal organs {HL}",
    "Chronic cholecystitis → lymphocytes and plasma cells {HL}",
    "Rokitansky-Aschoff sinuses → mucosa herniating through muscle {HL}",
    "Foamy macrophages → only with cholesterolosis",
    "## III. Caseating Granulomatous Inflammation and Granulation Tissue",
    "Caseous necrosis → central amorphous eosinophilic debris, TB",
    "Langhans giant cell → horseshoe nuclei",
    "Epithelioid cells → activated histiocytes with lymphoplasmacytic rim",
    "Granulation tissue → capillaries, fibroblasts, inflammatory cells",
    "- Red → blood in capillaries, pink → fibrosis",
    "## IV. Bronchopneumonia and Hypertrophic Scar/Keloid",
    "Bronchopneumonia → neutrophils obliterate alveoli",
    "Organizing pneumonia → fibroblast scar",
    "Black spots → anthracotic pigment",
    "Hemosiderin-laden macrophages → eat blood and debris",
    "Keloid → thick keloidal collagen bundles in dermis",
    "## Commonly confused",
    "Acute appendicitis vs chronic cholecystitis → neutrophils vs lymphocytes and plasma cells",
    "Granulation tissue vs granuloma → capillaries and fibroblasts vs epithelioid cells",
    "Anthracotic pigment vs hemosiderin → black carbon vs golden iron"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"The normal appendix is described as:", lvl:1, opts:["Saccular and dilated","Cuboidal","Pyramidal and broad","Vermiform"], a:3, r:"The normal appendix is **vermiform** (worm-like, slender). (Sec. I)"},
      {q:"Which cell infiltrating the appendiceal wall defines acute appendicitis?", lvl:1, opts:["Plasma cells","Lymphocytes","Neutrophils","Epithelioid cells"], a:2, r:"**Dense neutrophilic proliferation** in the wall. {HL} (Sec. I)"},
      {q:"Which feature confirms a section is from the appendix?", lvl:2, opts:["Rugal folds of the mucosa","Alveoli lined by pneumocytes","Rokitansky-Aschoff sinuses in the wall","Germinal-center lymphoid follicles"], a:3, r:"Prominent **lymphoid follicles** with germinal centers (GALT/MALT). (Sec. I)"},
      {q:"At 400X in acute appendicitis, besides neutrophils, which cells increase?", lvl:1, opts:["Mast cells","Plasma cells","Giant cells","Eosinophils"], a:3, r:"Figure No. 6: increased **eosinophils**. (Sec. I)"},
      {q:"The gross gastric ulcer in the lab has:", lvl:1, opts:["Heaped, rolled, everted edges","Cheesy, caseous necrosis","Punched-out, smooth sharp edges","Polypoid, fungating surface"], a:2, r:"A **punched-out** ulcer with smooth, sharp edges and perforation. (Sec. II)"},
      {q:"The deepest layer of a gastric ulcer is:", lvl:2, opts:["Fibrin","Neutrophils","Granulation tissue","Fibrosis"], a:3, r:"Exudate/fibrin → neutrophils → granulation tissue → **fibrosis** (deepest). (Sec. II)"},
      {q:"The main inflammatory cells of chronic cholecystitis are:", lvl:1, opts:["Neutrophils and eosinophils","Mast cells and basophils","Langhans-type giant cells only","Lymphocytes and plasma cells"], a:3, r:"**Lymphocytes and plasma cells**. {HL} (Sec. II)"},
      {q:"Rokitansky-Aschoff sinuses are:", lvl:1, opts:["Mucosal outpouchings through muscle","Lymphoid follicles in the serosa","Granulomas in the wall","Gastric pits in the mucosa"], a:0, r:"Mucosal outpouchings herniating through the muscle layers. {HL} (Sec. II)"},
      {q:"Foamy macrophages in the gallbladder are seen only with:", lvl:2, opts:["Acute cholecystitis","Gallbladder carcinoma","Cholesterolosis","Typhoid"], a:2, r:"They are not always present, only with **cholesterolosis**. (Sec. II)"},
      {q:"The center of a caseating granuloma contains:", lvl:1, opts:["Neutrophils","Thick keloidal collagen bundles","Amorphous eosinophilic necrotic debris","Thin-walled capillaries"], a:2, r:"**Caseous necrosis**: amorphous eosinophilic debris. (Sec. III)"},
      {q:"Langhans giant cells have nuclei arranged:", lvl:1, opts:["Centrally clumped","In a single row on top","Randomly scattered","In a horseshoe"], a:3, r:"A **horseshoe-shaped** arrangement of nuclei. (Sec. III)"},
      {q:"Epithelioid cells are composed of:", lvl:1, opts:["Activated histiocytes","Plasma cells and lymphocytes","Neutrophils","Proliferating fibroblasts"], a:0, r:"Predominantly **histiocytes (activated macrophages)**. (Sec. III)"},
      {q:"Which is NOT a component of granulation tissue?", lvl:2, opts:["Thin-walled capillaries","Proliferating fibroblasts","Inflammatory cells","Langhans giant cells"], a:3, r:"Granulation tissue: capillaries, fibroblasts, inflammatory cells; **Langhans giant cells** belong to granulomas. (Sec. III)"},
      {q:"In granulation tissue at 100X, the red portions are:", lvl:1, opts:["Dense pink fibrosis areas","Hemosiderin in macrophages","Capillaries filled with blood","Keloidal collagen fibers"], a:2, r:"Red = **capillaries filled with blood**; pink = fibrosis. (Sec. III)"},
      {q:"In bronchopneumonia, alveolar spaces are obliterated by:", lvl:1, opts:["Collagen","Trapped air in enlarged spaces","Langhans-type giant cells","Neutrophilic infiltrates"], a:3, r:"Alveoli are obliterated by **neutrophilic infiltrates**. (Sec. IV)"},
      {q:"Black spots in the lung section are:", lvl:1, opts:["Hemosiderin","Melanin from melanocytes","Anthracotic pigment","Calcium deposits"], a:2, r:"**Anthracotic pigments**. (Sec. IV)"},
      {q:"Organizing pneumonia represents:", lvl:2, opts:["Scar formation by fibroblasts","Acute neutrophil influx","Granuloma formation around eggs","Tumor growth in alveoli"], a:0, r:"Organizing pneumonia is **scar formation** by fibroblasts. (Sec. IV)"},
      {q:"Hemosiderin-laden macrophages in pneumonia form because they:", lvl:2, opts:["Ingest carbon from smoke","Make collagen for the scar","Phagocytose blood and debris","Secrete mucus into the airways"], a:2, r:"They **phagocytose necrotic debris and blood**. (Sec. IV)"},
      {q:"Keloid dermis shows:", lvl:1, opts:["Thick keloidal collagen bundles","Granulomas with giant cells","Neutrophil abscesses","Fat necrosis with saponification"], a:0, r:"Thick bundles of **keloidal collagen fibers**. (Sec. IV)"},
      {q:"Before naming the pathology in a skin slide, you should first:", lvl:2, opts:["Count neutrophils","Look for giant cells","Identify the layers","Measure thickness"], a:2, r:"Identify the **layers** (epidermis, dermis) first. (Sec. IV)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"An appendix is swollen, red and covered with yellow exudate; its wall is packed with neutrophils. Diagnosis?", lvl:3, opts:["Chronic appendicitis","Normal appendix","Carcinoid","Acute appendicitis"], a:3, r:"Congested, purulent surface with dense neutrophils: **acute appendicitis**. (Sec. I)"},
      {q:"A stomach specimen shows a punched-out crater; microscopy shows fibrin, neutrophils, capillary-rich tissue, then fibrosis. Diagnosis?", lvl:3, opts:["Gastric carcinoma","Gastritis without any ulcer","Gastric ulcer with granulation tissue","Caseating granuloma of the wall"], a:2, r:"Classic **gastric ulcer** layers with granulation tissue. (Sec. II)"},
      {q:"A gallbladder wall has lymphocytes, plasma cells and mucosal outpouchings through the muscle. Diagnosis?", lvl:3, opts:["Acute cholecystitis","Cholesterolosis only","Adenocarcinoma of the mucosa","Chronic cholecystitis"], a:3, r:"Lymphoplasmacytic infiltrate with **Rokitansky-Aschoff sinuses**: chronic cholecystitis. (Sec. II)"},
      {q:"A lymph node has nodules with pink necrotic centers, epithelioid cells and horseshoe-nucleated giant cells. Most likely cause in our setting?", lvl:3, opts:["Sarcoidosis","Foreign body","Tuberculosis","Lymphoma with necrosis"], a:2, r:"**Caseating granulomatous inflammation**, characteristic of tuberculosis. (Sec. III)"},
      {q:"A wound base slide shows many small blood-filled capillaries, plump fibroblasts and inflammatory cells. What is it?", lvl:3, opts:["Granuloma with epithelioid cells","Keloid scar tissue","Granulation tissue","Abscess with pus"], a:2, r:"**Granulation tissue**. (Sec. III)"},
      {q:"A lung section shows alveoli filled with neutrophils and areas of fibroblast plugs. Diagnosis?", lvl:3, opts:["Emphysema with enlarged airspaces","Keloid of the pleura","Tuberculosis with caseation","Bronchopneumonia with organization"], a:3, r:"Neutrophil-filled alveoli with **organizing pneumonia**. (Sec. IV)"},
      {q:"A raised ear scar biopsy shows thick, glassy collagen bundles in the dermis. Diagnosis?", lvl:3, opts:["Granulation tissue","Keloid","Granuloma with giant cells","Dermatofibroma"], a:1, r:"**Keloidal collagen** fibers. (Sec. IV)"},
      {q:"A pneumonia lung has golden-brown granular macrophages and black spots. Identify both.", lvl:4, opts:["Melanin and calcium salts","Hemosiderin and anthracotic pigment","Lipofuscin and fibrin strands","Bilirubin and carbon pigment"], a:1, r:"**Hemosiderin**-laden macrophages and **anthracotic** pigment. (Sec. IV)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"On a practical exam, a section shows dense neutrophils in a gut wall with lymphoid follicles and colonic-type glands. What is the best answer?", lvl:3, opts:["Acute colitis","Acute appendicitis","Chronic cholecystitis","Peptic ulcer"], a:1, r:"Pattern: slide identification. Lymphoid follicles with germinal centers point to the **appendix**; neutrophils in the wall make it acute. (Sec. I)"},
      {q:"The appendix lumen is narrowed. No fecalith or obstruction is seen. What narrows it?", lvl:3, opts:["Tumor in the lumen","Edema or congestion","Fibrosis","Granuloma in the wall"], a:1, r:"Pattern: cause-directed. The lumen is narrowed by **edema or congestion**. (Sec. I)"},
      {q:"At the top of an appendicitis slide the mucosa cannot be seen at all. What happened?", lvl:3, opts:["Severe mucosal ulceration","Autolysis artifact from delay","Squamous metaplasia","Atrophy"], a:0, r:"Pattern: morphologic change. **Severe mucosal ulceration**: the mucosa can no longer be appreciated. (Sec. I)"},
      {q:"A student calls neutrophils in appendicitis “mononuclear cells.” Correct?", lvl:3, opts:["Yes, they are mononuclear","No, they are polymorphonuclear","Yes, they are histiocytes","No, they are plasma cells"], a:1, r:"Pattern: counseling question. Neutrophils are polymorphonuclear; mononuclear cells are lymphocytes, plasma cells and histiocytes. Links to M3.1. (Sec. I)"},
      {q:"A gastric ulcer's surface layer is pink fibrinous exudate. Which layer is directly beneath it?", lvl:3, opts:["Fibrosis","Dense neutrophils","Normal mucosa","Muscularis propria only"], a:1, r:"Pattern: sequence. Under the exudate: **dense neutrophilic proliferation**, then granulation tissue. (Sec. II)"},
      {q:"A student says granulation tissue forms only in skin wounds. Best correction?", lvl:3, opts:["Correct, skin only","Also in organs, like the stomach","It forms only in the lungs","It forms only in bone and cartilage"], a:1, r:"Pattern: counseling question. Granulation tissue does not only occur in the skin but also in **internal organs** (e.g., stomach). {HL} (Sec. II)"},
      {q:"The flattened, red gastric mucosa next to the ulcer reflects which process?", lvl:3, opts:["Gastritis","Atrophy","Metaplasia","Necrosis only"], a:0, r:"Pattern: morphologic change. Flattened, erythematous mucosa from underlying inflammation: **gastritis**. (Sec. II)"},
      {q:"A gallbladder slide lacks foamy macrophages. Does that rule out chronic cholecystitis?", lvl:3, opts:["Yes, they are required","No, they appear only with cholesterolosis","Yes, foamy cells define it","No, its absence means carcinoma"], a:1, r:"Pattern: not enough data. Foamy macrophages are **not always present**; lymphocytes, plasma cells and R-A sinuses are the keys. (Sec. II)"},
      {q:"Which mechanism is given for Rokitansky-Aschoff sinus formation?", lvl:3, opts:["Increased intraluminal pressure","Neoplastic invasion","Viral infection of the mucosa","Ischemic necrosis"], a:0, r:"Pattern: cause-directed. Often due to **increased intraluminal pressure**. {BK} (Sec. II)"},
      {q:"The gallbladder serosa shows dense collagen. Which term?", lvl:3, opts:["Subserosal fibrosis","Caseation necrosis","Abscess in the serosa","Hyperplasia"], a:0, r:"Pattern: morphologic change. **Subserosal fibrosis** in chronic cholecystitis. (Sec. II)"},
      {q:"A granuloma has a pink amorphous center and a lymphoplasmacytic rim. Which three cell features complete the picture?", lvl:3, opts:["Epithelioid cells, Langhans cells, caseous necrosis","Neutrophils, fibrin and pus cells","Fibroblasts, capillaries, collagen","Plasma cells and lymphocytes only"], a:0, r:"Pattern: slide identification. Granuloma, **Langhans giant cells**, epithelioid cells and caseous necrosis. (Sec. III)"},
      {q:"An examiner points at a large cell with peripheral nuclei in a C-shape. Name it.", lvl:3, opts:["Foreign body giant cell","Langhans giant cell","Reed-Sternberg cell","Megakaryocyte"], a:1, r:"Pattern: slide identification. Horseshoe nuclei: **Langhans giant cell**. (Sec. III)"},
      {q:"A slide shows granulation tissue. The examiner asks which component makes it look red. Answer?", lvl:3, opts:["Collagen in the stroma","Blood-filled capillaries","Hemosiderin","Neutrophils in the stroma"], a:1, r:"Pattern: morphologic change. Red = **capillaries filled with blood**. (Sec. III)"},
      {q:"Two slides: one with epithelioid histiocytes, one with thin-walled capillaries and fibroblasts. Which discriminator separates granuloma from granulation tissue?", lvl:3, opts:["Presence of epithelioid cells","Presence of any inflammatory cell","Pink color","Location in skin"], a:0, r:"Pattern: same class, one discriminator. **Epithelioid cells** mark a granuloma; granulation tissue is capillaries and fibroblasts. (Sec. III)"},
      {q:"A TB patient's node shows caseation. Which drug class targets the cause?", lvl:4, opts:["Anti-TB antimicrobials","Antihistamines","Steroids given alone","NSAIDs alone"], a:0, r:"Pattern: integration. Caseating granulomatous inflammation is characteristic of **tuberculosis**; treat the cause. Links to PHARM20 anti-TB drugs. (Sec. III)"},
      {q:"A lung slide: alveoli are not visible due to inflammation and hemorrhage. Which statement fits?", lvl:3, opts:["Normal lung","Severe bronchopneumonia","Emphysema with air spaces","Keloid"], a:1, r:"Pattern: morphologic change. Loss of alveolar spaces from inflammation and **hemorrhage**. (Sec. IV)"},
      {q:"Fibroblast plugs fill alveoli after pneumonia. Which outcome of inflammation is this?", lvl:3, opts:["Complete resolution","Healing with fibrosis","Abscess formation","Granuloma"], a:1, r:"Pattern: integration. **Organizing pneumonia** is scar formation, healing with fibrosis. Links to M3.1 outcomes. (Sec. IV)"},
      {q:"A smoker's pneumonic lung has black pigment. Is the pigment a result of the pneumonia?", lvl:3, opts:["Yes, it is hemosiderin","No, it is anthracotic carbon","Yes, it is melanin","No, it is fibrin strands"], a:1, r:"Pattern: same class, one discriminator. Black spots are **anthracotic pigments** (exogenous carbon). Links to M2.1. (Sec. IV)"},
      {q:"Late in pneumonia, golden-brown macrophages appear. Which stain would confirm iron?", lvl:3, opts:["Prussian blue","PAS for glycogen","Congo red","Oil red O"], a:0, r:"Pattern: test selection. Hemosiderin is a storage form of iron, shown with an iron stain (Prussian blue, M2.1). (Sec. IV)"},
      {q:"A skin slide with thick pink collagen bundles is shown. What should you identify before calling it a keloid?", lvl:3, opts:["The layers of the skin","The patient's age","The number of mitoses","Bacteria in the dermis"], a:0, r:"Pattern: safety. Identify the **layers** first, then the keloidal collagen in the dermis. (Sec. IV)"},
      {q:"A keloid and a hypertrophic scar look similar on this slide. Which clinical feature separates them?", lvl:4, opts:["Extension beyond the wound","Color of the collagen fibers","Presence of epidermis","Neutrophils in the dermis"], a:0, r:"Pattern: integration. A **keloid** grows beyond the original boundary and does not regress (M3.2). (Sec. IV)"},
      {q:"Chronic cholecystitis versus acute appendicitis: which pair of dominant cells?", lvl:3, opts:["Neutrophils vs lymphocytes","Lymphoplasmacytic vs neutrophils","Giant cells vs eosinophils","Mast cells vs neutrophils in the wall"], a:1, r:"Pattern: same class, one discriminator. Cholecystitis: **lymphocytes and plasma cells**; appendicitis: neutrophils. (Sec. II)"}
    ,{"q":"Pattern: identify the gross clue. An appendix specimen has a red surface coated with yellow material. Name both findings.","lvl":2,"opts":["Pale surface with fibrous adhesions","Smooth serosa with fat necrosis","Congested surface with purulent exudates","Black surface from gangrene"],"a":2,"r":"Acute appendicitis gross: **Congested, erythematous** surface covered by **purulent exudates**. (Sec. I)"},{"q":"Pattern: high-power detail. At 400X an inflamed appendix wall shows a second cell type besides neutrophils. Which one is described?","lvl":2,"opts":["Langhans giant cells","Plasma cells in sheets","Foamy macrophages","Increased eosinophils"],"a":3,"r":"At 400X the trans notes **increased eosinophils** with the neutrophils. (Sec. I)"},{"q":"Pattern: gross to process. Next to a punched-out gastric ulcer the mucosa looks flat and red. Why is the normal fold pattern lost?","lvl":2,"opts":["Fixation artifact only","Ischemic coagulative necrosis","Underlying inflammation (gastritis)","Normal antral mucosa"],"a":2,"r":"The mucosa is **flattened and erythematous** from underlying inflammation (**gastritis**). (Sec. II)"},{"q":"Pattern: name the outpouching. Mucosa herniates through the muscle of a chronically inflamed gallbladder. What are these, and what do they mean?","lvl":3,"opts":["Crypt abscesses, a sign of an acute flare","Brunner glands, a normal duodenal finding","Fistula tracts, a sign of perforation","Rokitansky-Aschoff sinuses, ongoing inflammation"],"a":3,"r":"**Rokitansky-Aschoff sinuses** tell of ongoing inflammation. (Sec. II)"},{"q":"Pattern: center of the granuloma. Which finding in the center points specifically to tuberculosis?","lvl":2,"opts":["Neutrophil microabscess","Foreign body crystals","Caseous necrosis","Hyaline fibrosis"],"a":2,"r":"**Caseous necrosis**: amorphous, eosinophilic necrotic debris characteristic of tuberculosis. (Sec. III)"},{"q":"Pattern: color coding. On a granulation tissue slide, the pink areas between the red channels represent:","lvl":2,"opts":["Fresh hemorrhage","Neutrophil clusters","Epithelial islands","Fibrosis"],"a":3,"r":"The **red** portions are capillaries filled with blood; the **pink** area is fibrosis. (Sec. III)"},{"q":"Pattern: outcome of pneumonia. After the exudate fails to resolve, fibroblasts fill the alveoli. What is this called?","lvl":3,"opts":["Lobar consolidation","Pulmonary edema","Organizing pneumonia","Abscess formation"],"a":2,"r":"**Organizing pneumonia**: scar formation by areas of fibroblasts. (Sec. IV)"},{"q":"Pattern: the dermal clue. In a keloid, the thick pink bundles seen in the dermis at 40X are:","lvl":2,"opts":["Amyloid deposits","Smooth muscle fascicles","Granulation tissue","Keloidal collagen fibers"],"a":3,"r":"Bundles of collagen in the dermis are **keloidal collagen fibers**. (Sec. IV)"}]}
  ],
  match: [
    {id:"m3L-match1", title:"Slide and key finding", left:"Slide", right:"Key finding", pairs:[
      ["Acute appendicitis","Dense neutrophils in the wall"],["Gastric ulcer","Punched-out crater with granulation tissue"],["Chronic cholecystitis","Rokitansky-Aschoff sinuses"],["Caseating granuloma","Langhans giant cells, caseous necrosis"],["Bronchopneumonia","Neutrophil-filled alveoli"],["Keloid","Thick keloidal collagen"]
    ]},
    {id:"m3L-match2", title:"Finding and what it is", left:"Finding", right:"Meaning", pairs:[
      ["Lymphoid follicles with germinal centers","Confirms appendix"],["Red areas in granulation tissue","Blood-filled capillaries"],["Black spots in lung","Anthracotic pigment"],["Golden-brown lung macrophages","Hemosiderin-laden macrophages"],["Fibroblast plugs in alveoli","Organizing pneumonia"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m3L", value: {
  title: "M3L · Inflammation and Repair (Lab)",
  tables: [
    {title: "Lab slides at a glance", head: ["Slide", "Gross", "Microscopic key"], rows: [
      ["Acute appendicitis", "Congested, purulent exudate", "Ulceration, neutrophils in wall, lymphoid follicles"],
      ["Gastric ulcer", "Punched-out, sharp edges", "Fibrin, neutrophils, granulation tissue, fibrosis"],
      ["Chronic cholecystitis", "Not stated", "Lymphocytes, plasma cells, R-A sinuses, subserosal fibrosis"],
      ["Caseating granuloma", "Not stated", "Caseous center, epithelioid cells, Langhans cells"],
      ["Granulation tissue", "Not stated", "Capillaries, fibroblasts, inflammatory cells"],
      ["Bronchopneumonia", "Not stated", "Neutrophils in alveoli, organization, hemosiderin macrophages"],
      ["Keloid", "Not stated", "Thick keloidal collagen in dermis"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
