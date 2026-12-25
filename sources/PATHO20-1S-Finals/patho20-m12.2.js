// PATHO20 Finals M12.2 Heart III (Endocarditis, Valvular Disease, Cardiomyopathies)
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{ id: "m12.2", short: "M12.2 · Heart III",
  meta: "Module 12.2 · Dr. Lia Marie Dimacali · October 19, 2026",
  look: "vivid",
  sections: [
  { id:"m12.2-s1", n:"I", title:"Blood Circulation Through the Heart", blocks:[
    {t:"note", label:"Source note", text:"This module is built from the notes of the discussion by Dr. Lia Marie Dimacali and from Robbins and Cotran Pathologic Basis of Disease, eleventh edition. The trans uses four legend icons, carried here as pills: brain for Must Know, notepad for Old Transes, book for Book, and a star for Highlighted."},
    {t:"prose", text:"The module opens by retracing the circuit of blood through the heart, because every valve lesion in the rest of the module is read against it. A **stenotic** valve blocks the forward step of this circuit, and an **insufficient** valve lets blood fall back to the step before it."},
    {t:"flow", nodes:[
      {t:"Superior and inferior vena cava", sub:"Deoxygenated blood returns from the body"},
      {t:"Right atrium", sub:"The first chamber"},
      {t:"Tricuspid valve", sub:"The right atrioventricular valve"},
      {t:"Right ventricle", sub:"Pumps to the lungs"},
      {t:"Pulmonary artery", sub:"Carries deoxygenated blood to the lungs"},
      {t:"Lungs", sub:"Gas exchange"},
      {t:"Pulmonary veins", sub:"Carry oxygenated blood back"},
      {t:"Left atrium", sub:"Receives from the lungs"},
      {t:"Mitral valve", sub:"The left atrioventricular valve"},
      {t:"Left ventricle", sub:"The systemic pump"},
      {t:"Aorta", sub:"Carries oxygenated blood to the body"}
    ]},
    {t:"figure", slot:"m12.2-f1", caption:"Figure No. 1 Blood Circulation Through the Heart."},
    {t:"key", label:"Two things to hold onto", items:[
      "The **pulmonary artery** is the one artery that carries deoxygenated blood, and the **pulmonary veins** are the only veins that carry oxygenated blood.",
      "Blood crosses **four valves** in one full circuit, in the order tricuspid, pulmonary, mitral, aortic."
    ]}
  ]},
  { id:"m12.2-s2", n:"II", title:"The Four Valves of the Heart", blocks:[
    {t:"prose", text:"The heart has two pairs of valves, and the pairs differ in how they are held in place. That difference decides what can go wrong with them."},
    {t:"table", title:"Atrioventricular against semilunar valves", caption:"Which valves have supporting structures, and which do not.", head:["Feature","Atrioventricular valves","Semilunar valves"], rows:[
      ["Which valves","Mitral and tricuspid","Aortic and pulmonary"],
      ["Supporting structures","**Chordae tendineae** and **papillary muscles**","**None**"],
      ["Where they sit","Between an atrium and its ventricle","At the outflow of each ventricle"],
      ["What this means","The valve can fail because its supports fail, even when the leaflets themselves are intact","The valve fails only through the cusps themselves"]
    ]},
    {t:"figure", slot:"m12.2-f2", caption:"Figure No. 2 Heart Valves, with the chordae tendineae, papillary muscles and the commissures labelled."},
    {t:"key", label:"Commissure", items:[
      "A **commissure** is the distinct area where the anterior and posterior leaflets come together at their insertion point. It is where two neighbouring leaflets meet and seal against each other.",
      "Almost every acquired valve lesion in this module either fuses commissures, as rheumatic disease does, or spares them, as calcific degeneration does."
    ]},
    {t:"case", label:"Question {MK}", prompt:"Doc: Which of these valves only has two leaflets?", answer:"The mitral valve.", rationale:"The mitral valve has two leaflets, an anterior and a posterior one, which is where its other name, the bicuspid valve, comes from. The tricuspid, aortic and pulmonary valves each have three."}
  ]},
  { id:"m12.2-s3", n:"III", title:"Valvular Heart Disease: Stenosis", blocks:[
    {t:"prose", text:"**Valvular heart disease** is disease of one or more of the heart valves. Everything a damaged valve can do falls into two failures, and a single valve can show both at once."},
    {t:"key", label:"Stenosis", items:[
      "**Failure of a valve to open completely**, which obstructs forward flow.",
      "The chamber behind the valve must generate higher pressure to push blood through a smaller hole, so stenosis causes **pressure overload** cardiac hypertrophy.",
      "It almost always begins as a **primary leaflet abnormality**, a problem of the cusp itself rather than of its supports."
    ]},
    {t:"prose", text:"Stenosis is a **chronic process**. Clinical signs and symptoms appear only after many years of silence, because the hypertrophied chamber compensates for a long time before it fails."},
    {t:"note", label:"Doc's analogy", text:"A stenotic valve is like the compressed end of a garden hose. The same volume forced through a narrower opening leaves as a fast jet stream, and that jet injures both the myocardium it strikes and the blood itself, producing hemolysis. So the two secondary injuries of stenosis are injury to the endothelium and significant hemolysis."},
    {t:"figure", slot:"m12.2-f3", caption:"Figure No. 3 Aortic Stenosis, comparing a normal valve with a stenotic valve in the closed and the open position."}
  ]},
  { id:"m12.2-s4", n:"IV", title:"Valvular Heart Disease: Insufficiency or Regurgitation", blocks:[
    {t:"key", label:"Insufficiency, also called regurgitation", items:[
      "Failure of a valve to close completely, which allows regurgitation, that is backflow, of blood.",
      "Blood that should have moved forward stays in the area of backflow, so insufficiency causes **volume overload**.",
      "It can arise from the leaflets themselves or from **destruction of the supporting structures**, the chordae tendineae and the papillary muscles."
    ]},
    {t:"figure", slot:"m12.2-f4", caption:"Figure No. 4 Insufficiency, with a normal mitral valve beside a regurgitant one."},
    {t:"table", title:"Stenosis against insufficiency", caption:"The two failures side by side.", head:["Feature","Stenosis","Insufficiency"], rows:[
      ["The failure","Valve does not open completely","Valve does not close completely"],
      ["Flow","Forward flow obstructed","Backflow of blood is allowed"],
      ["Overload","**Pressure overload**","**Volume overload**"],
      ["Hypertrophy","Concentric, with wall thickening","Eccentric, with chamber dilation"],
      ["Usual origin","Primary leaflet abnormality","Leaflets or their supporting structures"],
      ["Secondary injury","Jet stream injures the endothelium and causes hemolysis","Destruction of chordae tendineae and papillary muscles"]
    ]}
  ]},
  { id:"m12.2-s5", n:"V", title:"Clinical Consequences and Etiology of Valve Dysfunction", blocks:[
    {t:"prose", text:"Valvular heart disease may involve **one or more than one valve**, and the **mitral valve** is the one most commonly involved."},
    {t:"key", label:"Murmurs and thrills", items:[
      "A **murmur** is the sound produced by abnormal blood flow across a valve. A **thrill** is the same turbulence felt as a vibration on the chest wall, and it is palpable only if the lesion is severe.",
      "The **nature and severity** of the valvular disease determine the **quality and the timing** of the murmur, which is why a murmur's description is diagnostic rather than decorative."
    ]},
    {t:"table", title:"What decides the clinical consequences", caption:"Four variables, all from the trans.", head:["Variable","Why it matters"], rows:[
      ["**Valve involved**","A mitral lesion backs blood into the lungs, an aortic one loads the left ventricle, and a right-sided one congests the body"],
      ["**Degree of impairment**","How tight the stenosis is, or how large the regurgitant volume is"],
      ["**Tempo of disease onset**","A sudden lesion gives no time for compensation, while a slow one is silent for years"],
      ["**Rate and quality of compensatory mechanism**","How well and how fast the chamber hypertrophies or dilates to absorb the extra load"]
    ]},
    {t:"table", title:"Etiology of the four acquired lesions", caption:"The cause the trans names for each lesion.", head:["Lesion","Usual cause"], rows:[
      ["**Aortic stenosis**","Calcification and sclerosis of anatomically normal or congenitally bicuspid aortic valves"],
      ["**Aortic insufficiency**","Dilation of the ascending aorta, often secondary to hypertension or aging"],
      ["**Mitral stenosis**","Rheumatic heart disease"],
      ["**Mitral insufficiency**","Myxomatous degeneration in mitral valve prolapse, or left ventricular dilation from ischemic or nonischemic heart failure"]
    ]},
    {t:"figure", slot:"m12.2-f5", caption:"Figure No. 5 Etiology of Acquired Valve Disease, listing the causes of mitral and aortic stenosis and regurgitation."},
    {t:"note", label:"How to remember it", text:"Three of the four lesions are degenerative or hemodynamic, and only mitral stenosis is immunologic. If an examination stem gives mitral stenosis, think rheumatic heart disease first."}
  ]},
  { id:"m12.2-s6", n:"VI", title:"Calcific Valvular Degeneration", blocks:[
    {t:"prose", text:"**Calcific valvular degeneration** is the deposition of calcium in a valve as a result of lifelong mechanical wear. It is not an infection and not an immune reaction. It is the price of a structure that bends roughly three billion times in a life."},
    {t:"key", label:"It results from", items:[
      "**Repeated cardiac contractions**, each of which builds a little injury.",
      "**Substantial tissue deformations** during each contraction, since the cusps must fold and unfold completely every beat.",
      "**Transvalvular pressure gradients in the closed phase** of each contraction, of approximately `120 mmHg` for the mitral valve and `80 mmHg` for the aortic valve."
    ]},
    {t:"prose", text:"**Atherosclerotic risk factors are strongly associated** with calcific valvular degeneration, because the two processes share pathogenetic mechanisms of injury: tissue inflammation, calcium deposition and injury. A valve, in this view, calcifies for much the same reasons an artery does."},
    {t:"figure", slot:"m12.2-f6", caption:"Figure No. 6 Calcific Valvular Degeneration, the Robbins four-panel figure. (A) Calcific aortic stenosis of a previously healthy valve. (B) Calcific aortic stenosis of a congenitally bicuspid valve. (C and D) Mitral annular calcification."},
    {t:"note", label:"Image description from Robbins {OT}", text:"(A) Calcific aortic stenosis of a previously healthy valve, with nodular masses of calcium heaped up within the sinuses of Valsalva, marked by the arrow. (B) Calcific aortic stenosis of a congenitally bicuspid valve, in which one cusp has a partial fusion at its centre, called a raphe, marked by the arrow. (C and D) Mitral annular calcification, with calcific nodules at the base, that is the attachment margin, of the anterior mitral leaflet. (D) is a cut section of myocardium showing the lateral wall with dense calcification that extends into the underlying myocardium, marked by the arrow."}
  ]},
  { id:"m12.2-s7", n:"VII", title:"Calcific Aortic Stenosis", blocks:[
    {t:"key", label:"The headline fact {MK}", items:[
      "Calcific aortic stenosis is the **most common of all valvular abnormalities**."
    ]},
    {t:"prose", text:"It is the result of age-associated wear and tear of either anatomically normal valves or congenitally bicuspid valves. The sequence is **chronic progressive injury**, then **valvular degeneration**, then **deposition of hydroxyapatite**, the same calcium phosphate mineral that makes up bone."},
    {t:"table", title:"Degenerative calcific aortic stenosis", caption:"The term, the age and the modifier.", head:["Item","Detail"], rows:[
      ["When the term is used","When the valve was **previously normal**, that is anatomically trileaflet"],
      ["Usual age at presentation","The **seventh to ninth decade** of life"],
      ["If the valve is bicuspid","**Earlier onset** and **more significant damage**"]
    ]},
    {t:"key", label:"Gross morphologic hallmark {MK}", items:[
      "In nonrheumatic calcific aortic stenosis: **heaped-up calcified masses** on the **outflow surfaces of the cusps**, which prevent cuspal opening."
    ]},
    {t:"note", label:"Doc's reading of the gross {MK}", text:"The knobs are the calcifications in the cusps, and they are usually seen at the base of the leaflet. The leaflet becomes heavy, the blood cannot push it open, and the result is stenosis."},
    {t:"prose", text:"Note what is absent. There is **no commissural fusion** in calcific aortic stenosis, and that single negative is what separates it from rheumatic aortic stenosis at the specimen table."}
  ]},
  { id:"m12.2-s8", n:"VIII", title:"Clinical Features of Calcific Aortic Stenosis", blocks:[
    {t:"prose", text:"The clinical story follows one chain, whether the valve started normal or bicuspid. Follow it one link at a time, because each symptom sits at a specific link."},
    {t:"flow", nodes:[
      {t:"Obstruction to left ventricular outflow", sub:"The calcified valve will not open fully"},
      {t:"Gradual narrowing of the valve orifice", sub:"Because of the calcium deposits"},
      {t:"Increasing pressure gradient across the valve", sub:"The ventricle must generate far more pressure"},
      {t:"Increased left ventricular pressure", sub:"The heart requires a lot more power to push out blood"},
      {t:"Concentric left ventricular hypertrophy", sub:"The classic response to pressure overload"},
      {t:"Ischemia and impaired function", sub:"Angina pectoris, then cardiac decompensation"}
    ]},
    {t:"table", title:"The two end points of the chain", caption:"Both follow from the hypertrophied, high-pressure ventricle.", head:["End point","Mechanism"], rows:[
      ["**Ischemia**, giving **angina pectoris**","The increased pressure on the left ventricle and the thickened ventricular muscle outstrip the coronary supply"],
      ["**Impaired systolic and diastolic myocardial function**","Leads to cardiac decompensation and then congestive heart failure"]
    ]},
    {t:"key", label:"Prognosis once symptoms appear", items:[
      "Once **angina**, **congestive heart failure** or **syncope** has appeared, the prognosis is poor.",
      "If untreated, patients die within `5 years` of developing angina, within `3 years` of developing syncope, and within `2 years` of the onset of congestive heart failure."
    ]},
    {t:"key", label:"Treatment {MK}", items:[
      "**Surgical valve replacement**. Medical therapy is ineffective, because no drug removes calcium from a cusp."
    ]},
    {t:"note", label:"How to keep the three intervals straight", text:"Count down as the symptom gets worse: angina five, syncope three, heart failure two. Heart failure is the latest and the deadliest of the three."}
  ]},
  { id:"m12.2-s9", n:"IX", title:"Calcific Stenosis of a Congenitally Bicuspid Aortic Valve", blocks:[
    {t:"prose", text:"A **congenitally bicuspid aortic valve** is a valve born with two functional cusps instead of three. It works adequately at birth, so the disease it causes is a disease of adult life."},
    {t:"key", label:"The anatomy", items:[
      "Two functional cusps of unequal size, with the larger cusp carrying a **midline raphe**.",
      "A **raphe** is the ridge marking where two cusps failed to separate. It is the site of the failure of commissural separation, and it is where calcium is laid down first.",
      "The result is **incomplete commissural separation**."
    ]},
    {t:"figure", slot:"m12.2-f7", caption:"Figure No. 7 Calcific stenosis of a congenitally bicuspid aortic valve, with the midline raphe indicated by the arrow."},
    {t:"key", label:"Complications patients often have", items:[
      "**Aortic regurgitation**.",
      "**Infective endocarditis**, because an abnormal valve surface is a landing site for circulating organisms."
    ]},
    {t:"note", label:"Link back to Module 12.1", text:"The bicuspid aortic valve was met in the congenital heart disease module as the lesion of NOTCH1 mutation, present in one to two per cent of people beyond infancy. Here is where that lesion ends up decades later."}
  ]},
  { id:"m12.2-s10", n:"X", title:"Mitral Annular Calcification", blocks:[
    {t:"prose", text:"The **annulus** is the fibrous ring that supports the mitral leaflets. **Mitral annular calcification** is degenerative calcific deposition in that ring rather than in the leaflets themselves."},
    {t:"figure", slot:"m12.2-f8", caption:"Figure No. 8 Mitral Annular Calcification, with calcific nodules at the attachment margin of the anterior mitral leaflet."},
    {t:"table", title:"Mitral annular calcification at a glance", caption:"Who gets it, what it does, and why it usually does nothing.", head:["Item","Detail"], rows:[
      ["Site","The **fibrous annulus**, the ring that supports the leaflets, not the leaflet body"],
      ["May lead to","**Regurgitation**, **stenosis**, **arrhythmias**"],
      ["Increases with","**Age**, **female sex**, and **mitral valve prolapse**"],
      ["Appearance","Irregular, **stony hard** nodules"],
      ["Usual effect on function","**Usually none**, because the deposits sit at the base of the leaflet rather than along its free edge"]
    ]},
    {t:"note", label:"Why arrhythmias", text:"The deposits can extend from the annulus into the underlying myocardium, and the conduction tissue runs close to the mitral annulus. Calcium in the wrong place interrupts the signal."}
  ]},
  { id:"m12.2-s11", n:"XI", title:"Mitral Valve Prolapse and Myxomatous Degeneration", blocks:[
    {t:"prose", text:"In **mitral valve prolapse**, one or both mitral valve leaflets are floppy and protrude into the left atrium during systole. The underlying tissue change is called **myxomatous degeneration**, meaning the leaflet has taken on a soft, mucoid, gelatinous quality."},
    {t:"figure", slot:"m12.2-f9", caption:"Figure No. 9 Myxomatous Degeneration of the Mitral valve, gross specimen."},
    {t:"note", label:"Doc's reading of the gross", text:"(A) The mitral valve should not look like that. The arrow points to leaflet that should not be protruding into the left atrium during contraction. (B) shows the thrombi that form on the abnormal surface."},
    {t:"table", title:"Mitral valve prolapse: the basics", caption:"Who, why, and what it is associated with.", head:["Item","Detail"], rows:[
      ["Sex","**Female more than male**"],
      ["Etiology","**Unknown**"],
      ["Association","Heritable disorders of connective tissue, including **Marfan syndrome**"]
    ]},
    {t:"key", label:"Characteristic anatomic change", items:[
      "**Ballooning of the mitral leaflets**. It is not exclusive to the mitral valve, but the mitral valve is the one most commonly affected.",
      "Leaflets are usually **enlarged, redundant, thick and rubbery**.",
      "It comes with **left atrial dilation**, because blood pools in the atrium and the chamber compensates by dilating."
    ]},
    {t:"prose", text:"The pooling of blood in a dilated atrium causes **thrombi**, and local atrial dilation causes **fibrillation**. That is the same two-step that will appear again in mitral stenosis and in dilated cardiomyopathy: a chamber that does not empty forms clot and loses rhythm."},
    {t:"figure", slot:"m12.2-f10", caption:"Figure No. 10 (D) Normal heart valve and (E) myxomatous mitral valve, Masson trichrome stain."},
    {t:"note", label:"Image description from Robbins", text:"In myxomatous valves, collagen in the fibrosa layer is loose and disorganized, proteoglycan, that is mucin, deposition marked by the asterisk in the central spongiosa layer is markedly expanded, and elastin in the atrialis layer is disorganized."},
    {t:"key", label:"Key histology {MK}", items:[
      "Marked by **myxomatous degeneration of the spongiosa layer**, the layer marked by the asterisk.",
      "The **fibrosa layer** is altered compared with the normal histology in panel D."
    ]},
    {t:"note", label:"Source note", text:"At this point the recording is unclear about whether the fibrosa layer is thickened or thinned. The trans itself records the uncertainty, so it is left open here rather than guessed at. In Robbins the fibrosa, the valve's structural collagen layer, is attenuated, which is what makes the leaflet floppy."}
  ]},
  { id:"m12.2-s12", n:"XII", title:"Mitral Valve Prolapse: Clinical Features and Complications", blocks:[
    {t:"key", label:"How it presents", items:[
      "**Asymptomatic** in most patients.",
      "Discovered accidentally on auscultation as **mid-systolic clicks**.",
      "The click is caused by abrupt tension on the redundant valve leaflets and chordae tendineae as the valve attempts to close.",
      "It **may or may not** be accompanied by a regurgitant murmur.",
      "**Confirmed by echocardiography**."
    ]},
    {t:"table", title:"Complications of mitral valve prolapse", caption:"Five complications, each with its mechanism.", head:["Complication","Mechanism"], rows:[
      ["**Infective endocarditis**","An abnormal leaflet surface is a landing site for circulating organisms"],
      ["**Mitral insufficiency**, sometimes with chordal rupture","The chordae tendineae eventually give way under the abnormal strain"],
      ["**Stroke or other systemic infarct**","Embolism of leaflet thrombi, the deposits that form on the abnormal surface"],
      ["**Arrhythmias**, both ventricular and atrial","Atrial dilation and the stretch it causes"],
      ["Need for **valve repair or replacement**","Offered to symptomatic patients or those at increased risk of significant complications"]
    ]},
    {t:"note", label:"Why a click and not a murmur", text:"The click is the sound of a floppy leaflet being pulled taut, which happens in mid-systole. A murmur only appears once the leaflet also leaks, so a patient can click for years without ever developing a murmur."}
  ]},
  { id:"m12.2-s13", n:"XIII", title:"Rheumatic Fever and Rheumatic Heart Disease", blocks:[
    {t:"prose", text:"**Rheumatic fever** is an acute, immunologically mediated, multisystem inflammatory disease that classically occurs a few weeks after a **group A streptococcal pharyngitis**. The damage it does to the heart is **rheumatic heart disease**."},
    {t:"note", label:"Doc's qualification", text:"The preceding infection may not necessarily be a throat infection. Rheumatic fever can also follow group A streptococcal skin infections."},
    {t:"key", label:"The two phases", items:[
      "**Acute rheumatic carditis**, which is one of the most common manifestations of rheumatic fever, progresses over years to **chronic rheumatic heart disease**.",
      "Chronic rheumatic heart disease is characterized principally by **deforming fibrotic valvular disease**, particularly involving the **mitral valve**."
    ]},
    {t:"key", label:"Two facts to memorize {MK}", items:[
      "Rheumatic heart disease is **virtually the only cause of mitral stenosis**.",
      "It is a **type II hypersensitivity** reaction, that is antibody-mediated cytotoxicity."
    ]},
    {t:"prose", text:"**Pathogenesis.** The disease results from immune responses to group A streptococcal antigens that **cross-react with host proteins**. The step-by-step sequence is worth following, because every histologic finding later in this module comes out of it."},
    {t:"flow", nodes:[
      {t:"Group A streptococcal infection", sub:"Pharyngitis, or a skin infection"},
      {t:"Antibodies and CD4 positive T cells form", sub:"Directed against streptococcal M proteins"},
      {t:"Cross-reaction", sub:"The same antibodies and T cells recognize cardiac antigens"},
      {t:"Complement activation", sub:"Recruits Fc-receptor-bearing cells, neutrophils and macrophages"},
      {t:"Cytokine production by T cells", sub:"Leads to macrophage activation"},
      {t:"Acute inflammation of the valve", sub:"A combination of antibody and T-cell mediated reactions"},
      {t:"Healing and scarring", sub:"Chronic fibrotic lesions"}
    ]},
    {t:"note", label:"Doc's explanation", text:"The antibodies and CD4 positive T cells are confused. They think the cardiac antigens are the ones that should be attacked, instead of the offending agent."},
    {t:"key", label:"The bacteria are not there {OT}", items:[
      "**Streptococci are completely absent from the lesion.**",
      "Valvular damage is **not caused by bacteria**. The damage comes from the cross-reaction of antigens, so on biopsy and culture no bacteria are found."
    ]},
    {t:"case", label:"Question {MK}", prompt:"What type of hypersensitivity is rheumatic heart disease?", answer:"Type II hypersensitivity, that is antibody-mediated cytotoxicity.", rationale:"Antibodies raised against streptococcal M proteins bind cardiac antigens directly on the tissue, then activate complement and recruit Fc-receptor-bearing cells. That is antibody binding to a fixed tissue antigen, which defines type II."},
    {t:"case", label:"Question {MK}", prompt:"Are there bacteria in the heart? Do you expect to see bacteria in the lesion?", answer:"No.", rationale:"The body is confused, and the antibodies and CD4 positive T cells are attacking the cardiac cells themselves. Because the injury is immunologic rather than infective, no bacteria are seen in the heart."}
  ]},
  { id:"m12.2-s14", n:"XIV", title:"Acute Rheumatic Fever: Histology", blocks:[
    {t:"prose", text:"Three named structures carry the histology of acute rheumatic fever, and their names are close enough to be confused on purpose. Learn them as a set, with their spellings."},
    {t:"figure", slot:"m12.2-f11", caption:"Figure No. 11 Aschoff Bodies."},
    {t:"figure", slot:"m12.2-f12", caption:"Figure No. 12 Aschoff Bodies, annotated, with the area of fibrinoid necrosis and the Anitschkow cells labelled."},
    {t:"key", label:"Aschoff bodies {MK}", items:[
      "The **whole thing**: the entire lesion, present where there is **acute** rheumatic heart disease.",
      "A collection of T lymphocytes, plasma cells and macrophages, that is a collection of inflammatory bodies. {OT}",
      "An **area of fibrinoid necrosis** sits at the centre, surrounded by lymphocytes, plasma cells and macrophages.",
      "**Not seen in chronic rheumatic heart disease**, which manifests differently. {MK}"
    ]},
    {t:"key", label:"Anitschkow cells {MK}", items:[
      "The **macrophages** found within the Aschoff body, pointed out by the arrows in the photographs.",
      "Also known as **caterpillar cells**, after the wavy, ribbon-like appearance of their chromatin. {OT}"
    ]},
    {t:"figure", slot:"m12.2-f13", caption:"Figure No. 13 Anichkov Myocyte."},
    {t:"key", label:"Anichkov myocyte {MK}", items:[
      "**Not to be confused with Anitschkow cells.**",
      "It is a **cardiac cell**, characterized by a thin, long-looking cell with an **elongated nucleus**."
    ]},
    {t:"table", title:"Remember for practicals {MK}", caption:"The three names, and what each one actually is. Take note of the differences, and the spelling.", head:["Name","What it is"], rows:[
      ["**Aschoff bodies**","The **whole section**, the collection of the cells: T lymphocytes, plasma cells, macrophages"],
      ["**Anitschkow cells**","The **macrophages** found in the Aschoff bodies"],
      ["**Anichkov myocyte**","A **cardiac myocyte**"]
    ]},
    {t:"note", label:"A way to hold the three apart", text:"Go from big to small to different. Aschoff is the whole lesion. Anitschkow is one cell type inside that lesion, and it is an immune cell. Anichkov is not an immune cell at all, it is heart muscle."}
  ]},
  { id:"m12.2-s15", n:"XV", title:"Acute Rheumatic Fever: Gross Findings", blocks:[
    {t:"figure", slot:"m12.2-f14", caption:"Figure No. 14 Verrucae, with a diagram of the vegetations along the line of closure and the matching gross specimen."},
    {t:"key", label:"Verrucae {MK}", items:[
      "Small vegetations, measuring `1 to 2 mm`, that overlie the necrotic foci and lie along the lines of closure of the mitral valve.",
      "The word means warts, which is what they look like on the leaflet edge."
    ]},
    {t:"figure", slot:"m12.2-f14b", caption:"Figure No. 14 (continued) Gross specimens of verrucae. Left: the rheumatic fever phase of rheumatic heart disease, marked by small warty vegetations along the lines of closure of the valve leaflets. Right: small vegetations visible along the line of closure of the mitral valve leaflet, indicated by the arrows. {BK}"},
    {t:"figure", slot:"m12.2-f15", caption:"Figure No. 15 MacCallum Plaques."},
    {t:"key", label:"MacCallum plaques {MK}", items:[
      "**Subendocardial lesions**, seen as a whitish-yellow plaque, exacerbated by **regurgitant jets** that induce irregular thickenings, that is fibrosis. {OT}"
    ]},
    {t:"note", label:"Doc's explanation", text:"Recall that because of the stenosis there is a jet stream of blood. If that jet is directed at a certain part of the endocardium, a plaque forms there. It is similar to a callus, which forms from repeated rubbing, except here the rubbing is done by the stream of blood."},
    {t:"checks", label:"Acute rheumatic fever: histological and anatomical findings", items:[
      "Aschoff bodies",
      "Anitschkow cells",
      "Anichkov myocyte",
      "Verrucae",
      "MacCallum plaques"
    ]}
  ]},
  { id:"m12.2-s16", n:"XVI", title:"Chronic Rheumatic Heart Disease", blocks:[
    {t:"prose", text:"Resolution of the acute inflammation leads to **healing and scarring**, and so to the **chronic fibrotic lesions** that define chronic rheumatic heart disease. The acute lesion is inflammatory, the chronic one is fibrotic."},
    {t:"figure", slot:"m12.2-f16", caption:"Figure No. 16 Fish Mouth, the classic buttonhole deformity of the chronically scarred mitral valve."},
    {t:"key", label:"Cardinal anatomic changes of the mitral valve in chronic rheumatic heart disease {MK}", items:[
      "**Leaflet thickening**.",
      "**Commissural fusion and shortening**.",
      "**Thickening and fusion of the tendinous cords**."
    ]},
    {t:"key", label:"Which valves {MK}", items:[
      "The **mitral valve is virtually always involved** in rheumatic heart disease.",
      "**Tricuspid valve involvement is infrequent**, and the pulmonary valve is only rarely affected."
    ]},
    {t:"prose", text:"In rheumatic mitral stenosis, the narrowing is created by calcification and fibrous bridging across the valvular commissures. {OT} That is the point of contrast with calcific aortic stenosis, where the commissures are spared and the calcium sits on the cusps."},
    {t:"figure", slot:"m12.2-f17", caption:"Figure No. 17 Mitral Valve Stenosis, with a normal heart beside one with mitral stenosis."},
    {t:"prose", text:"**The hemodynamic chain in mitral stenosis.** The left atrium progressively dilates, since blood cannot pass into the left ventricle. Blood then backs up into the pulmonary veins, which carry increased pressure. One characteristic result is **right ventricular hypertrophy**. {MK}"},
    {t:"flow", nodes:[
      {t:"Mitral stenosis", sub:"Blood cannot leave the left atrium"},
      {t:"Left atrial dilation", sub:"The chamber enlarges to hold the volume"},
      {t:"Backflow into the pulmonary veins", sub:"Increased pulmonary blood flow pressure"},
      {t:"Increased pressure in the lungs", sub:"The blockage is transmitted backward"},
      {t:"Right ventricle pushes against it", sub:"The right side meets resistance it was not built for"},
      {t:"Right ventricular hypertrophy", sub:"The right ventricle compensates and enlarges"}
    ]},
    {t:"note", label:"Doc's explanation", text:"Since the blood cannot go out of the left atrium, which is connected to the lungs, there will be increased pressure in the lungs. The blood flow from the lungs, which is coming from the right side of the heart, is trying to push back against the blockage. Eventually the right ventricle compensates and pushes back against the increased pressure, which leads to enlargement."}
  ]},
  { id:"m12.2-s17", n:"XVII", title:"Clinical Diagnosis: The Jones Criteria", blocks:[
    {t:"prose", text:"The symptoms of the myocardial disease of rheumatic fever are carried by the mnemonic **CASES**, which is the list of major manifestations."},
    {t:"checks", label:"CASES, the major manifestations", items:[
      "C: Carditis",
      "A: Arthritis",
      "S: Subcutaneous nodules",
      "E: Erythema marginatum",
      "S: Sydenham chorea"
    ]},
    {t:"figure", slot:"m12.2-f18", caption:"Figure No. 18 Symptoms of Myocardial Diseases: migratory polyarthritis, subcutaneous nodules, Sydenham chorea and erythema marginatum. Carditis is not shown."},
    {t:"figure", slot:"m12.2-f19", caption:"Figure No. 19 Jones Criteria, with the major and minor criteria for low-risk and high-risk populations."},
    {t:"key", label:"Minor manifestations, remembered as FRAP {OT}", items:[
      "**F**ever.",
      "**R**aised CRP or ESR, that is increased C-reactive protein or erythrocyte sedimentation rate.",
      "**A**rthralgia, or polyarthralgia.",
      "**P**rolonged PR interval."
    ]},
    {t:"note", label:"Arthralgia against arthritis", text:"Arthralgia is a symptom, joint pain reported by the patient. In arthritis there are also signs that can be seen, such as swelling, warmth and redness. That is why arthritis is a major criterion and arthralgia only a minor one."},
    {t:"key", label:"The evidence of streptococcal infection", items:[
      "The Jones criteria require either a throat swab culture positive for group A hemolytic streptococcus, or **serologic evidence** of group A streptococcal infection, that is a positive anti-DNase or anti-streptolysin O titre."
    ]},
    {t:"table", title:"How many criteria are needed", caption:"The Philippines is a high-risk population, so the right-hand column of the Jones table applies.", head:["Situation","Requirement"], rows:[
      ["**Initial** acute rheumatic fever, high-risk population","**2 major** manifestations, or **1 major plus 2 minor**"],
      ["**Recurrent** acute rheumatic fever","**2 major**, or 1 major plus 2 minor, or **3 minor** manifestations"]
    ]},
    {t:"note", label:"Why the population matters", text:"The threshold is deliberately lower where rheumatic fever is common, because missing a case costs a valve, while over-diagnosing costs a course of penicillin. Dr. Dimacali notes that the Philippines counts as a high-risk population."},
    {t:"figure", slot:"m12.2-f20", caption:"Figure No. 20 World Heart Federation Criteria for Echocardiographic Diagnosis of rheumatic heart disease in individuals under twenty years of age. {OT}"},
    {t:"prose", text:"Sometimes carditis is diagnosed through **echocardiography** rather than by auscultation alone. Dr. Dimacali notes that she will let Internal Medicine explain this part in detail."}
  ]},
  { id:"m12.2-s18", n:"XVIII", title:"Acute Rheumatic Fever: Clinical Course and Prophylaxis", blocks:[
    {t:"table", title:"Acute rheumatic fever at a glance", caption:"Timing, age and the leading manifestations.", head:["Item","Detail"], rows:[
      ["Timing","Usually develops **10 days to 6 weeks** after a group A streptococcal infection"],
      ["Age","**5 to 15 years** of age are usually involved"],
      ["Most predominant manifestations","**Carditis** and **arthritis**"]
    ]},
    {t:"key", label:"Why prophylaxis exists", items:[
      "There is **increased vulnerability to reactivation** of the disease after an initial attack. Having had one attack raises the risk of the next.",
      "This is why most patients receive **prophylaxis**, that is secondary prevention, against recurrent rheumatic heart disease."
    ]},
    {t:"key", label:"Damage to the valves is cumulative {OT}", items:[
      "It **adds up** and **builds up**.",
      "The damage **does not go away**, so if the valve is damaged now and the patient has another attack of rheumatic fever, the damage continues to build."
    ]},
    {t:"figure", slot:"m12.2-f21", caption:"Figure No. 21 Recommendations for Duration of Secondary Prophylaxis for Rheumatic Fever, the American Heart Association table."},
    {t:"note", label:"On the table", text:"These are only recommendations and must be modified by individual circumstances as warranted. Some organizations recommend a minimum of ten years of prophylaxis after the most recent episode, or until twenty-one years of age, whichever is longer, regardless of whether carditis was present with the initial episode."},
    {t:"prose", text:"Clinical manifestations of rheumatic heart disease appear **years or even decades** after the initial episode of rheumatic fever, and they depend on which valves are involved. That long lag is why these patients are followed in Pediatrics, with follow-up both for rheumatic fever and for rheumatic heart disease."},
    {t:"key", label:"What the long-term picture holds", items:[
      "**Cardiac murmurs**, hypertrophy and dilation, **heart failure**, arrhythmias and thromboembolic complications, and **infective endocarditis**.",
      "**Long-term prognosis is highly variable.**",
      "**Surgical repair or replacement** of the diseased valves improves prognosis."
    ]}
  ]},
  { id:"m12.2-s19", n:"XIX", title:"Infective Endocarditis: Definition and the Two Forms", blocks:[
    {t:"prose", text:"**Infective endocarditis** is a microbial infection of the heart valves or the mural endocardium that leads to the formation of **vegetations**. Unlike rheumatic disease, here the organisms really are present in the lesion."},
    {t:"key", label:"Vegetations in infective endocarditis", items:[
      "Composed of **fibrin, microorganisms and abscesses**.",
      "Composed of **thrombotic debris and organisms**, often associated with destruction of the underlying cardiac tissues. {OT}"
    ]},
    {t:"prose", text:"Infective endocarditis is classified into **acute** and **subacute** forms, based on severity and tempo, and on whether there is underlying valvular pathology. Most infections are bacterial in origin, but **fungal or even parasitic** infections can cause infective endocarditis. {OT}"},
    {t:"note", label:"Doc's qualification", text:"For acute and subacute there is no clear delineation. Most of the time, cases fall somewhere in between the two descriptions."},
    {t:"table", title:"Acute against subacute infective endocarditis", caption:"The two forms contrasted on every point the trans gives.", head:["Feature","Acute","Subacute"], rows:[
      ["Tempo and feel","Damages cardiac structures rapidly","**More demure**, more insidious"],
      ["Organism virulence","A **highly virulent** organism, for example Staphylococcus aureus","**Lower virulence** organisms, for example viridans streptococci"],
      ["Valve infected","A **previously normal** heart valve","A **deformed** valve"],
      ["Lesions","**Rapidly destructive**, producing more injury quickly","**Overall less destruction**"],
      ["Course","Short and severe","**Protracted, weeks to months**"],
      ["Cure","**Difficult to cure with antibiotics alone**, usually requires surgery","Cures can often be achieved with **antibiotics alone**"]
    ]}
  ]},
  { id:"m12.2-s20", n:"XX", title:"Infective Endocarditis: Pathogenesis and Organisms", blocks:[
    {t:"table", title:"The organisms", caption:"Each organism with the setting it belongs to.", head:["Organism","Setting"], rows:[
      ["**Staphylococcus aureus**","**Most common overall**, and the major offender among **intravenous drug users**"],
      ["**Streptococcus viridans**","Endocarditis of **native but previously damaged** or otherwise abnormal valves, in `50% to 60%` of cases"],
      ["**Enterococci**","Another named cause"],
      ["**HACEK** group","**H**aemophilus, **A**ctinobacillus, **C**ardiobacterium, **E**ikenella and **K**ingella, all commensals in the oral cavity"],
      ["**Gram-negative bacilli and fungi**","Less common, and associated with the worst outcomes"],
      ["**Prosthetic valve** endocarditis, `1 to 2 months` after implantation","Staphylococcus aureus and Staphylococcus epidermidis"],
      ["**Prosthetic valve** infections **one year or more** after surgery","Streptococci and Staphylococcus aureus"]
    ]},
    {t:"key", label:"Culture-negative endocarditis", items:[
      "In roughly `10%` of endocarditis cases, no organism is isolated from blood.",
      "**Prior antibiotic therapy**, because the physician treating at that time already knows it is dealing with an infectious agent.",
      "**Difficulties in isolating the offending agent**.",
      "**Deeply embedded organisms** within the enlarging vegetation are not readily released into the circulation."
    ]},
    {t:"key", label:"The major predisposing factor", items: [
      "**Microorganism seeding into the bloodstream**, that is **bacteremia or fungemia**.",
      "The source may be an obvious infection elsewhere: a **dental or surgical procedure**, a contaminated needle shared by intravenous drug users, or **trivial breaks in the epithelial barriers** of the gut, oral cavity or skin."
    ]},
    {t:"note", label:"Why the mouth matters so much", text:"The HACEK organisms and viridans streptococci are oral commensals. A toothbrush, a dental extraction or a break in the gum lets them into the blood, and an already abnormal valve gives them somewhere to settle. That is the logic behind antibiotic prophylaxis before dental procedures in high-risk patients."}
  ]},
  { id:"m12.2-s21", n:"XXI", title:"Infective Endocarditis: Morphology", blocks:[
    {t:"key", label:"Hallmark of infective endocarditis", items:[
      "**Vegetations of the heart valves**: friable, bulky, potentially destructive lesions containing fibrin, inflammatory cells, and bacteria or other organisms."
    ]},
    {t:"figure", slot:"m12.2-f22", caption:"Figure No. 22 Vegetations on Heart Valves."},
    {t:"table", title:"Where the vegetations sit and what they do", caption:"Everything the trans gives about the morphology.", head:["Item","Detail"], rows:[
      ["Most common sites","**Aortic and mitral valves**"],
      ["Right heart","Valves of the right heart may also be involved, particularly in **intravenous drug users**"],
      ["Number","**Single or multiple**, and may involve more than one valve"],
      ["Local extension","Can erode into the underlying myocardium and produce an abscess, called a **ring abscess**"],
      ["Embolization","Vegetations are **prone to embolization**, and the embolic fragments often contain **virulent organisms**"],
      ["Where emboli lodge","**Abscesses** frequently develop there, giving **septic infarcts** or **mycotic aneurysms**"]
    ]},
    {t:"note", label:"Why right-sided disease follows the needle", text:"Blood from a vein in the arm reaches the tricuspid valve before it reaches anything else. An organism injected into a peripheral vein therefore meets the right heart first, which is why intravenous drug use is the setting in which right-sided vegetations appear."},
    {t:"note", label:"Mycotic aneurysm", text:"A mycotic aneurysm is an arterial wall weakened and ballooned by infection. The name is misleading, since it is usually bacterial rather than fungal. It forms where an infected embolus lodges and the organisms digest the vessel wall from within."}
  ]},
  { id:"m12.2-s22", n:"XXII", title:"Infective Endocarditis: Clinical Features and Diagnosis", blocks:[
    {t:"key", label:"How it begins", items:[
      "Rapid onset of fever, chills, weakness and lassitude, that is lack of energy.",
      "**Fever is the most consistent sign** of infective endocarditis.",
      "Murmurs are present in the majority of patients with left-sided infective endocarditis."
    ]},
    {t:"figure", slot:"m12.2-f23", caption:"Figure No. 23 Modified Duke Diagnosis Criteria for Infective Endocarditis, with the pathologic, major and minor criteria."},
    {t:"table", title:"Modified Duke criteria in outline", caption:"The structure of the criteria as the figure sets it out.", head:["Group","Content"], rows:[
      ["**Pathologic criteria**","Microorganisms demonstrated by culture or histologic examination in a vegetation, in an embolus, or in a cardiac implantable electronic device"],
      ["**Clinical criteria**","Diagnosis requires **2 major**, or 1 major and 3 minor, or **5 minor** criteria"],
      ["**Major criteria**","Positive **blood culture** for a characteristic organism or persistently positive cultures, positive **echocardiography** showing a valve-related or implanted-material mass, abscess or partial separation of a prosthetic valve, **new valvular regurgitation**, and **direct inspection during heart surgery**"],
      ["**Minor criteria**","**Predisposing heart lesion**, prosthetic valve, implantable device or intravenous drug use; **fever**; **vascular phenomena** such as arterial emboli, septic pulmonary infarcts, mycotic aneurysm, intracranial hemorrhage, conjunctival hemorrhages and **Janeway lesions**; **immunologic phenomena** including glomerulonephritis, **Osler nodes**, **Roth spots** and rheumatoid factor; and **microbiologic evidence** falling short of a major criterion"]
    ]},
    {t:"figure", slot:"m12.2-f24", caption:"Figure No. 24 Other minor manifestations: cutaneous stigmata of bacterial endocarditis, including splinter hemorrhages, Janeway lesions, Osler nodes and conjunctival hemorrhages."},
    {t:"table", title:"The three named peripheral signs", caption:"Each one with its appearance, its site and its mechanism.", head:["Sign","Appearance and site","Mechanism"], rows:[
      ["**Janeway lesions**","Small erythematous or hemorrhagic, **macular**, **non-tender** lesions on the **palms and soles**","The consequence of **septic embolic events**"],
      ["**Osler nodes**","Small, **tender** subcutaneous nodules in the **pulp of the digits**, occasionally more proximally in the fingers; persist for hours to several days","Listed among the **immunologic phenomena**"],
      ["**Roth spots**","**Oval retinal hemorrhages with pale centres**","Listed among the **immunologic phenomena**"]
    ]},
    {t:"figure", slot:"m12.2-f25", caption:"Figure No. 25 Roth Spots, seen on fundoscopy."},
    {t:"note", label:"A way to keep Janeway and Osler apart", text:"Janeway is painless and on the palms and soles, Osler is painful and in the pulp of the fingers. Osler is tender, and both words start with the same sound. Janeway is a jam of septic material in a small vessel, so it is embolic."}
  ]},
  { id:"m12.2-s23", n:"XXIII", title:"Infective Endocarditis: Complications and Outcome", blocks:[
    {t:"key", label:"Complications", items:[
      "They start **within the first few weeks** of onset.",
      "**Glomerular antigen-antibody complex deposition**, causing **glomerulonephritis**.",
      "**Sepsis**, **arrhythmia** and **systemic embolization**.",
      "**Left untreated, infective endocarditis is generally fatal.**"
    ]},
    {t:"prose", text:"Treatment is **appropriate long-term antibiotic therapy**, of six weeks or more, with or without **valve replacement**, and this reduces mortality. The cure rate then depends almost entirely on which organism is responsible."},
    {t:"table", title:"Cure rates by organism", caption:"Why identifying the organism matters so much.", head:["Organism group","Outcome"], rows:[
      ["**Low-virulence organisms**, for example Streptococcus viridans","Cure rate `98%`"],
      ["**Enterococci and Staphylococcus aureus**","Cure rates range from `60% to 90%`"],
      ["**Gram-negative bacilli or fungi**","`50%` of the patients die"]
    ]},
    {t:"note", label:"Why glomerulonephritis belongs here", text:"Circulating antigen from the organism in the vegetation binds antibody in the blood, and the resulting immune complexes lodge in the glomerular basement membrane. It is a type III hypersensitivity sitting alongside a bacterial infection, which is why a patient with endocarditis can present with hematuria."}
  ]},
  { id:"m12.2-s24", n:"XXIV", title:"Noninfected Vegetations: Nonbacterial Thrombotic Endocarditis", blocks:[
    {t:"prose", text:"Not every vegetation is infected. **Nonbacterial thrombotic endocarditis**, previously called **marantic endocarditis**, is the deposition of **sterile** thrombi on the valve leaflets."},
    {t:"note", label:"Where the old name comes from", text:"Marantic shares its root with marasmus, the wasting form of protein-energy malnutrition. The lesion was first described in patients with cancer or sepsis, and so in the setting of malnutrition and wasting."},
    {t:"table", title:"Nonbacterial thrombotic endocarditis", caption:"Size, histology and behaviour.", head:["Item","Detail"], rows:[
      ["Setting","Patients with **cancer or sepsis**"],
      ["The lesion","Small **sterile thrombi**, measuring `1 to 5 mm`, on the leaflets of the cardiac valves"],
      ["Histology","**Bland**, and **loosely attached** to the underlying valve"],
      ["Behaviour of the vegetations","**Non-destructive**, and they **do not elicit any inflammatory reaction**"],
      ["Danger","A source of **systemic emboli** that produce significant infarcts in the brain, heart or elsewhere"]
    ]},
    {t:"figure", slot:"m12.2-f26", caption:"Figure No. 26 Nonbacterial Thrombotic Endocarditis, gross and histologic appearance."},
    {t:"key", label:"Two points that are easy to miss", items:[
      "**Valvular damage is not a prerequisite** for nonbacterial thrombotic endocarditis. The valve may be entirely normal.",
      "**Hypercoagulable states are the usual precursor.**"
    ]},
    {t:"key", label:"The hypercoagulable states named", items:[
      "**Chronic disseminated intravascular coagulation.**",
      "**Hyperestrogenic states.**",
      "States associated with **underlying malignancy**, particularly **mucinous adenocarcinomas**.",
      "**Endocardial trauma** from an indwelling catheter."
    ]},
    {t:"note", label:"Why hyperestrogenic states", text:"Estrogen upregulates several procoagulant factors, among them fibrinogen, factor VII, factor X and von Willebrand factor. More procoagulant protein in the blood means thrombus forms more readily on any surface, including a normal valve."}
  ]},
  { id:"m12.2-s25", n:"XXV", title:"Endocarditis of Systemic Lupus Erythematosus", blocks:[
    {t:"prose", text:"**Libman-Sacks endocarditis** is the valvular lesion of systemic lupus erythematosus. Like nonbacterial thrombotic endocarditis it is sterile, but its mechanism is immune complex deposition rather than hypercoagulability."},
    {t:"key", label:"Libman-Sacks endocarditis", items:[
      "Small **sterile vegetations**, measuring `1 to 4 mm`, in the setting of systemic lupus erythematosus.",
      "They develop as a result of **immune complex deposition**, with **activation of complement** and **recruitment of Fc-receptor-bearing cells**, that is neutrophils and macrophages.",
      "Vegetations can occur anywhere on the valve surface, on the **chordae**, or even on the **atrial or ventricular endocardium**.",
      "**Persistent injury** leads to **valvular scarring and leaflet fusion**."
    ]},
    {t:"figure", slot:"m12.2-f27", caption:"Figure No. 27 Libman-Sacks endocarditis."},
    {t:"table", title:"The three noninfective and infective vegetations compared", caption:"One table for all four vegetation-forming diseases in this module.", head:["Feature","Rheumatic (verrucae)","Infective endocarditis","Nonbacterial thrombotic","Libman-Sacks"], rows:[
      ["Sterile or infected","Sterile","**Infected**","Sterile","Sterile"],
      ["Size","`1 to 2 mm`","Large and bulky","`1 to 5 mm`","`1 to 4 mm`"],
      ["Position on the valve","Along the **lines of closure**","Anywhere, usually the free edge","On the leaflets","**Anywhere**, including both surfaces and the chordae"],
      ["Destructive","Yes, over years, by fibrosis","**Yes, directly**","**No**","Yes, by scarring and leaflet fusion"],
      ["Mechanism","Type II hypersensitivity cross-reaction","Microbial infection","Hypercoagulable state","Immune complex deposition"],
      ["Setting","After group A streptococcal infection","Bacteremia, abnormal or normal valve","Cancer, sepsis, hypercoagulability","Systemic lupus erythematosus"]
    ]}
  ]},
  { id:"m12.2-s26", n:"XXVI", title:"Cardiomyopathies: The Three Patterns", blocks:[
    {t:"prose", text:"**Cardiomyopathy** means heart muscle disease. The term is reserved for **cardiac diseases due to intrinsic myocardial dysfunction**, that is disease of the muscle itself rather than of something acting on it."},
    {t:"table", title:"How cardiomyopathies are classified", caption:"Three terms that describe where the disease comes from.", head:["Term","Meaning"], rows:[
      ["**Primary cardiomyopathies**","Mainly confined to the myocardium"],
      ["**Secondary cardiomyopathies**","The cardiac manifestation of a systemic disorder"],
      ["**Idiopathic**","Unknown etiology"]
    ]},
    {t:"note", label:"The disclaimer that makes most cases idiopathic", text:"The definition excludes myocardial dysfunction secondary to cardiac diseases, hypertensive heart disease, valvular heart disease and congenital heart disease. Once all of those are excluded, most of what remains has no known cause, so most cases are idiopathic."},
    {t:"key", label:"The three distinct pathologic patterns", items:[
      "**Dilated cardiomyopathy**, the **most common**.",
      "**Hypertrophic cardiomyopathy**.",
      "**Restrictive cardiomyopathy**, the **least common**."
    ]},
    {t:"case", label:"Question {MK}", prompt:"Among the three cardiomyopathies, which is the only one with systolic dysfunction?", answer:"Dilated cardiomyopathy.", rationale:"Dilated cardiomyopathy is a failure of contraction, which is systolic dysfunction. Both hypertrophic and restrictive cardiomyopathy are failures of filling, which is diastolic dysfunction."}
  ]},
  { id:"m12.2-s27", n:"XXVII", title:"Dilated Cardiomyopathy: Pathogenesis", blocks:[
    {t:"prose", text:"**Dilated cardiomyopathy** is characterized morphologically and functionally by **progressive cardiac dilation** and contractile, that is systolic, dysfunction, usually with concomitant hypertrophy."},
    {t:"key", label:"Genetic factors", items:[
      "Roughly `50%` of cases are probably **familial**.",
      "Mutations in a varied group of **more than twenty genes** encoding proteins of the cytoskeleton, sarcolemma or nuclear envelope.",
      "**Truncation mutations in TTN**, the gene for titin, are the single most important genetic cause.",
      "**Autosomal dominant inheritance** is the usual pattern."
    ]},
    {t:"table", title:"The less common inheritance patterns", caption:"Each with the defect it causes and the population it affects.", head:["Pattern","Defect","Population"], rows:[
      ["**Mitochondrial**","Defects that affect **oxidative phosphorylation**","Pediatric population"],
      ["**Autosomal recessive**","Mutations in genes encoding enzymes involved in **fatty acid beta-oxidation**","Not specified"],
      ["**X-linked**","Mutations affecting **dystrophin**, that is Duchenne and Becker muscular dystrophies","Puberty into early adulthood"]
    ]},
    {t:"note", label:"Why these three groups make sense together", text:"All three starve or destabilize the contracting cell. Mitochondrial and fatty acid oxidation defects cut off the energy supply to the sarcomere, and dystrophin loss removes the link that anchors the contracting apparatus to the cell membrane. A myocyte that cannot generate or transmit force dilates under load."},
    {t:"table", title:"The acquired causes of dilated cardiomyopathy", caption:"Every non-genetic cause the trans names.", head:["Cause","Detail"], rows:[
      ["**Myocarditis**","Documented progression from myocarditis to dilated cardiomyopathy has been shown in sequential endomyocardial biopsies. Genetic fingerprints of **Coxsackie B** and other viruses are detected in the myocardium"],
      ["**Alcohol and other toxins**","Strongly associated with the development of dilated cardiomyopathy, by a **direct toxic effect** on the myocardium. Alcohol is also associated with **thiamine deficiency**, giving **beriberi heart disease**, itself a form of dilated cardiomyopathy. **Cobalt** and **chemotherapy drugs** do the same. No clinical features distinguish toxin-induced disease from other dilated cardiomyopathy"],
      ["**Peripartum cardiomyopathy**","Occurs late in pregnancy up to `5 months` postpartum. **Multifactorial**: genetic susceptibility, pregnancy, associated hypertension and volume overload. In pregnant women with a genetic predisposition, **elevated antiangiogenic molecules** cause **functional ischemic injury**"],
      ["**Iron overload**","From **hereditary hemochromatosis** or from **excessive red cell transfusions**. Iron interferes with metal-dependent enzyme systems and causes injury through iron-mediated production of reactive oxygen species. Dilated cardiomyopathy is the **most common manifestation**"],
      ["**Supraphysiologic stress**","Persistent **tachycardia**, **hyperthyroidism**, fetuses of **insulin-dependent diabetic mothers**, **pheochromocytoma** patients with excess circulating catecholamines, and the use of **cocaine or vasopressor agents** such as dopamine"]
    ]},
    {t:"key", label:"Takotsubo cardiomyopathy", items:[
      "Also known as **broken heart syndrome**.",
      "A **temporary** heart condition often triggered by **severe emotional or physical stress**, leading to symptoms similar to a heart attack.",
      "The **left ventricular apex** is most often affected.",
      "Characterized by **left ventricular contractile dysfunction** after extreme physical or psychological stress.",
      "Usually seen in the setting of **intense autonomic stimulation** of the heart."
    ]},
    {t:"figure", slot:"m12.2-f28", caption:"Figure No. 28 Takotsubo Cardiomyopathy. The enlarged left ventricle swells and forms a shape like the Japanese octopus pot, the tako-tsubo, from which the condition takes its name."}
  ]},
  { id:"m12.2-s28", n:"XXVIII", title:"Dilated Cardiomyopathy: Morphology", blocks:[
    {t:"figure", slot:"m12.2-f29", caption:"Figure No. 29 Dilated Cardiomyopathy, gross specimen, cut section."},
    {t:"figure", slot:"m12.2-f29b", caption:"Figure No. 29 (continued) The same heart viewed externally, showing the globular, flabby enlargement."},
    {t:"key", label:"The gross heart", items:[
      "**Enlarged, heavy and flabby**, often weighing two to three times normal, due to dilation of all the chambers."
    ]},
    {t:"prose", text:"When there is dilation, there is **stasis**, and so pooling of blood, which leads to **thrombi formation**. There is a risk of forming **mural thrombi** because of stasis of blood in poorly contractile chambers, and these may be a source of **thromboemboli**."},
    {t:"key", label:"What must be absent for the diagnosis", items:[
      "**No primary valvular alterations or abnormalities.**",
      "Coronary arteries free from significant narrowing or atherosclerosis.",
      "If mitral or tricuspid regurgitation is present, it results from left or right ventricular chamber **dilation**, which is called **functional regurgitation**."
    ]},
    {t:"note", label:"Why those exclusions define the disease", text:"Cardiomyopathy means the muscle is the primary problem. A dilated heart with a tight aortic valve or blocked coronaries has a reason outside the muscle, so it is not a cardiomyopathy. Functional regurgitation is the one leak allowed, because the ring stretched as the chamber dilated rather than the valve being diseased."},
    {t:"figure", slot:"m12.2-f30", caption:"Figure No. 30 Interstitial Fibrosis in dilated cardiomyopathy. Histologic section demonstrating variable myocyte hypertrophy and interstitial fibrosis, with collagen highlighted as blue in the Masson trichrome stain."},
    {t:"figure", slot:"m12.2-f31", caption:"Figure No. 31 Dilated Cardiomyopathy, histologic appearance of the enlarged cells with bizarre, hyperchromatic nuclei. {BK}"},
    {t:"key", label:"The ninja star cell {BK}", items:[
      "The bizarre hyperchromatic nuclei are **likened to ninja stars**, the weapons shown in movies.",
      "They are seen in greater numbers in patients with dilated cardiomyopathy caused by **titin-truncating mutations**."
    ]}
  ]},
  { id:"m12.2-s29", n:"XXIX", title:"Dilated Cardiomyopathy: Clinical Features", blocks:[
    {t:"key", label:"Ineffective contraction", items:[
      "There is **systolic dysfunction**. The heart cannot pump or beat effectively because of the dilatation of the heart.",
      "In end-stage dilated cardiomyopathy the **ejection fraction is less than `25%`**, against a normal of `50% to 70%`. {BK}"
    ]},
    {t:"table", title:"Clinical picture of dilated cardiomyopathy", caption:"Age, symptoms, complications and outcome.", head:["Item","Detail"], rows:[
      ["Age","**Can occur at any age**, but most common between `20 and 50 years` of age"],
      ["Symptoms","Signs and symptoms of **congestive heart failure**: dyspnea, easy fatigability, poor exertional capacity"],
      ["Common complications","Secondary mitral regurgitation and **abnormal cardiac rhythms**; embolism from intracardiac thrombi can occur"],
      ["Mortality","**High**, `10% to 50%`"]
    ]},
    {t:"note", label:"Why the mitral valve leaks here", text:"The mitral annulus is a ring set in the ventricular wall. When the ventricle dilates, the ring is pulled wide and the two leaflets no longer meet. The leaflets themselves are normal, which is what makes this secondary, or functional, regurgitation."}
  ]},
  { id:"m12.2-s30", n:"XXX", title:"Arrhythmogenic Right Ventricular Cardiomyopathy", blocks:[
    {t:"prose", text:"Arrhythmogenic right ventricular cardiomyopathy is an **autosomal dominant** disorder that classically manifests with **right-sided heart failure** and **rhythm disturbances**, which can cause **sudden cardiac death**. It mainly involves the right ventricle."},
    {t:"figure", slot:"m12.2-f32", caption:"Figure No. 32 Arrhythmogenic Right Ventricular Cardiomyopathy."},
    {t:"key", label:"What the figure shows {BK}", items:[
      "(A) The right ventricular wall is **severely attenuated** due to **loss of myocytes**, replaced by **fatty infiltration**.",
      "(A) Gross photograph showing **dilation of the right ventricle** and **near-transmural replacement** of the right ventricular free wall by fat and fibrosis. The left ventricle has a virtually normal configuration in this case, but it can also be involved by the disease process.",
      "(B) Histologic section of the right ventricular free wall demonstrating replacement of myocardium, shown red, by **fibrosis**, shown blue and arrowed, and by **fat**, on Masson trichrome stain."
    ]},
    {t:"key", label:"Naxos syndrome", items:[
      "Characterized by **arrhythmogenic cardiomyopathy** together with hyperkeratosis of plantar and palmar skin surfaces.",
      "Associated with **plakoglobin mutations**."
    ]},
    {t:"note", label:"Why skin and heart go together", text:"Plakoglobin is a desmosome protein. Desmosomes hold cells to their neighbours, both in the epidermis and at the intercalated discs of cardiac muscle. A single mutation therefore gives a thickened palm and a right ventricle whose cells pull apart under load."}
  ]},
  { id:"m12.2-s31", n:"XXXI", title:"Hypertrophic Cardiomyopathy", blocks:[
    {t:"prose", text:"**Hypertrophic cardiomyopathy** is a common, clinically heterogeneous, genetic disorder characterized by **myocardial hypertrophy**, a poorly compliant left ventricular myocardium leading to **abnormal diastolic filling**, and **intermittent ventricular outflow obstruction**."},
    {t:"key", label:"How it is defined and diagnosed", items:[
      "It is the **leading cause of left ventricular hypertrophy unexplained** by other clinical or pathologic causes.",
      "For the diagnosis, all other possible causes of left ventricular hypertrophy must first be excluded. If none is found, it is hypertrophic cardiomyopathy."
    ]},
    {t:"prose", text:"Because the heart is thick-walled, the chamber is small, so there is not much room to fill with blood. The problem is one of **filling**, which makes this a **diastolic dysfunction**. {HL} The heart is **thick-walled, heavy and hypercontracting**."},
    {t:"key", label:"The two diseases it must be differentiated from", items:[
      "**Deposition diseases**, for example **amyloidosis** and **Fabry disease**.",
      "**Hypertensive heart disease** with age-related **subaortic septal hypertrophy**."
    ]},
    {t:"key", label:"Pathogenesis", items:[
      "**Autosomal dominant** but with **variable penetrance**, meaning not everyone who carries the mutation shows the disease.",
      "Most commonly caused by mutations in any one of several genes that encode **sarcomere proteins**.",
      "A **gain-of-function mutation** affecting sarcomere proteins leads to **hypercontractility**.",
      "Genes encoding **myosin-binding protein C**, that is MYBP-C, or **beta-myosin heavy chain**, that is beta-MHC or MYH7.",
      "Genes encoding cardiac **troponin I, troponin T, or alpha-tropomyosin**."
    ]},
    {t:"figure", slot:"m12.2-f33", caption:"Figure No. 33 Causes, Pathology and Clinical Consequences of Dilated and Hypertrophic Cardiomyopathy."},
    {t:"table", title:"The defect, side by side", caption:"The single sentence that separates the two genetic cardiomyopathies.", head:["Disease","Where the defect lies","Direction"], rows:[
      ["**Dilated cardiomyopathy**","A defect in **force generation**, **force transmission** or **myocyte signaling**. There is a loss of generation","**Loss-of-function**"],
      ["**Hypertrophic cardiomyopathy**","A defect in energy transfer from mitochondria to sarcomere, or direct **sarcomeric dysfunction**, giving hypercontraction","**Gain-of-function**"]
    ]}
  ]},
  { id:"m12.2-s32", n:"XXXII", title:"Hypertrophic Cardiomyopathy: Morphology", blocks:[
    {t:"key", label:"The essential feature", items:[
      "**Massive myocardial hypertrophy, usually without ventricular dilation.**",
      "The classic pattern involves disproportionate thickening of the ventricular septum relative to the left ventricular free wall, termed **asymmetric septal hypertrophy**."
    ]},
    {t:"note", label:"Doc's explanation of the classic pattern", text:"The left ventricular side is hypertrophied, but when it comes to thickening, the classic pattern is that the ventricular septum is more thickened than the ventricular free wall. That is what is called asymmetric septal hypertrophy."},
    {t:"figure", slot:"m12.2-f34", caption:"Figure No. 34 Hypertrophic Cardiomyopathy, gross specimen."},
    {t:"figure", slot:"m12.2-f35", caption:"Figure No. 35 Hypertrophic Cardiomyopathy with Asymmetric Septal Hypertrophy, gross specimen."},
    {t:"key", label:"The banana-like configuration {HL}", items:[
      "The ventricles are thickened, and the ventricular free wall is thickened as much as the ventricular septum, which leads to a **banana-like configuration** of the heart.",
      "The free wall bulges outward, and that bulge gives the banana shape."
    ]},
    {t:"note", label:"What the gross specimen shows {BK}", text:"The septal muscle bulges into the left ventricular outflow tract, and the left atrium is enlarged. The anterior mitral leaflet has been reflected away from the septum to reveal a fibrous endocardial plaque, marked by the arrow."},
    {t:"figure", slot:"m12.2-f36", caption:"Figure No. 36 Normal Heart against Hypertrophic Cardiomyopathy, with the small left ventricle, thickened ventricular septum and thickened ventricular wall labelled."},
    {t:"prose", text:"Marked hypertrophy is usually prominent in the region where the **anterior mitral leaflet** and the septum meet. When the heart beats, the leaflet and that area of septum come into contact, and eventually the repeated contact causes **fibrosis**. That is why the thickening is prominent there, and it is why blood flow through the aorta also has a hard time, since it is being blocked by the displaced mitral valve."},
    {t:"figure", slot:"m12.2-f37", caption:"Figure No. 37 Hypertrophic Cardiomyopathy with Asymmetric Septal Hypertrophy, histology, panel B."},
    {t:"figure", slot:"m12.2-f37b", caption:"Figure No. 37 (continued) Panel A, with the area of interstitial fibrosis between cardiac cells circled."},
    {t:"key", label:"Histologic features", items:[
      "**Massive cardiomyocyte hypertrophy**: the cardiac cells are thickened.",
      "**Myofiber disarray**: instead of parallel lines there is branching, and the fibers look messy.",
      "**Fibrotic narrowing of small intramural arteries.**",
      "**Interstitial and replacement fibrosis**, seen between the cardiac cells."
    ]},
    {t:"note", label:"Robbins description {BK}", text:"Histologic appearance demonstrating myocyte disarray, extreme hypertrophy and exaggerated myocyte branching, as well as the characteristic interstitial fibrosis."}
  ]},
  { id:"m12.2-s33", n:"XXXIII", title:"Hypertrophic Cardiomyopathy: Clinical Features", blocks:[
    {t:"key", label:"Reduced stroke volume", items:[
      "**Stroke volume** is the volume of blood pumped out of the heart with each beat. {HL}",
      "It is reduced because of **impaired diastolic filling**, caused by the **reduced chamber size** and the **reduced compliance** of the massively hypertrophied left ventricle."
    ]},
    {t:"key", label:"Obstruction to the left ventricular outflow {HL}", items:[
      "The anterior mitral leaflet moves toward the ventricular septum during systole, narrowing the outflow tract exactly when blood is trying to leave.",
      "This produces a **harsh systolic ejection murmur**."
    ]},
    {t:"key", label:"Focal myocardial ischemia", items:[
      "Results from **massive hypertrophy**, high ventricular chamber pressure, and **thick-walled intramural arteries**.",
      "Since the ventricular wall is thickened, the blood vessels within it cannot supply the whole area, so focal myocardial ischemia follows."
    ]},
    {t:"prose", text:"The rest of the clinical picture is **atrial fibrillation**, **mural thrombus formation** leading to **embolization and possible stroke**, **cardiac failure**, **ventricular arrhythmias**, and not infrequently **sudden death**, especially with certain mutations or genetic predispositions."},
    {t:"note", label:"Why a young athlete can die suddenly", text:"Exercise raises the heart rate, which shortens diastole and so shortens the already inadequate filling time. It also raises contractility, which pulls the anterior mitral leaflet harder against the septum and worsens the outflow obstruction. A heart with myofiber disarray and patchy fibrosis is also electrically unstable, so the combination can end in a ventricular arrhythmia."}
  ]},
  { id:"m12.2-s34", n:"XXXIV", title:"Restrictive Cardiomyopathy", blocks:[
    {t:"prose", text:"**Restrictive cardiomyopathy** is characterized by a **primary decrease in ventricular compliance**, resulting in **impaired ventricular diastolic filling**. The ventricle is stiff. It can contract, but it cannot relax enough to fill."},
    {t:"key", label:"The defining points {MK}", items:[
      "**Systolic function is usually unaffected.**",
      "A disorder of the diastole is called **diastolic dysfunction**."
    ]},
    {t:"prose", text:"It is **idiopathic**, or associated with distinct disorders that affect the myocardium, including **amyloidosis**, **sarcoidosis**, **radiation-induced fibrosis**, **metastatic tumors**, or accumulation of metabolites from inborn errors of metabolism."},
    {t:"figure", slot:"m12.2-f38", caption:"Figure No. 38 Restrictive Cardiomyopathy, illustration."},
    {t:"note", label:"Doc's reading of the illustration", text:"As you can see at the bottom, not much is happening to the ventricles. However, the atria are dilated. The heart cannot pump effectively because it is being restricted."},
    {t:"key", label:"Morphology", items:[
      "The gross morphologic features are **nonspecific**. It cannot be seen grossly except for **biatrial dilation**.",
      "**Biatrial dilation may occur.**",
      "**Ventricles are normal or mildly enlarged.**",
      "**Cavities are not dilated.**",
      "**Myocardium is unremarkable.**"
    ]},
    {t:"note", label:"Why the atria dilate and the ventricles do not", text:"The stiff ventricle resists filling, so pressure builds in the chamber behind it. The atrium is a thin-walled chamber and gives way under that pressure, which is why biatrial dilation is the one gross clue in an otherwise normal-looking heart."}
  ]},
  { id:"m12.2-s35", n:"XXXV", title:"Cardiac Amyloidosis", blocks:[
    {t:"prose", text:"**Amyloidosis** is a type of restrictive cardiomyopathy resulting from the **extracellular accumulation of protein fibrils** that form **insoluble beta-pleated sheets**. It may be the consequence of **systemic amyloidosis**, or it can be mainly restricted to the heart, particularly in the aged, when it is termed **senile cardiac amyloidosis**."},
    {t:"table", title:"Cardiac amyloidosis", caption:"Age, protein, prognosis and presentation.", head:["Item","Detail"], rows:[
      ["Age","`70 years` of age and older"],
      ["Prognosis","**Better** than that of systemic amyloidosis"],
      ["The protein","Amyloid deposits are mainly composed of **wild-type transthyretin**, abbreviated ATTRwt"],
      ["Accelerating factor","Can be accelerated by **hereditary transthyretin**, abbreviated hTTR"],
      ["Functional result","Can produce **restrictive cardiomyopathy**"],
      ["Presentation","**Asymptomatic**, or **dilation and arrhythmias**, or it may **mimic ischemic or valvular disease**. The presentation depends on the predominant location of the deposits"]
    ]},
    {t:"key", label:"Morphology", items:[
      "The heart varies in consistency from **normal to firm and rubbery**.",
      "The chambers are usually of normal size but can be **dilated** and have **thickened walls**.",
      "**No gross morphologic features** are seen, but histologically **hyaline eosinophilic deposits of amyloid** may be found in the interstitium, conduction tissue, valves, endocardium, pericardium and small intramural coronary arteries."
    ]},
    {t:"figure", slot:"m12.2-f39", caption:"Figure No. 39 Cardiac amyloidosis in hematoxylin and eosin stain and in Congo red stain."},
    {t:"key", label:"How the deposits are identified", items:[
      "The circled white-pink material lying between the muscle fibers consists of **eosinophilic deposits**.",
      "They can be stained with **Congo red**, and then show **apple green birefringence** under polarized light."
    ]},
    {t:"note", label:"Why transthyretin", text:"Transthyretin is a normal transport protein for thyroxine and retinol. With age the wild-type protein misfolds and aggregates, which is why this is a disease of the very old. A hereditary variant misfolds more readily, so it accelerates the same process."},
    {t:"figure", slot:"m12.2-f40", caption:"Figure No. 40 Cardiomyopathies: Functional Patterns and Causes, the Robbins table giving for each pattern the left ventricular ejection fraction, the mechanism of heart failure, the causes, and the secondary myocardial dysfunction that mimics it."},
    {t:"table", title:"The Robbins functional pattern table, typed out", caption:"Figure No. 40 in text form, so that the numbers can be read directly. Familiarize yourself with it.", fromFig:"m12.2-f40", head:["Pattern","Ejection fraction","Mechanism of heart failure","Causes","Mimicked by"], rows:[
      ["**Dilated**","Under `40%`","Impairment of contractility, that is systolic dysfunction","Genetic, alcohol, peripartum, myocarditis, hemochromatosis, chronic anemia, anthracycline overdose, sarcoidosis, idiopathic","Ischemic heart disease, valvular heart disease, hypertensive heart disease, congenital heart disease"],
      ["**Hypertrophic**","`50% to 80%`","Impairment of compliance, that is diastolic dysfunction","Genetic, Friedreich ataxia, storage diseases, infants of diabetic mothers","Hypertensive heart disease, aortic stenosis"],
      ["**Restrictive**","`45% to 80%`","Impairment of compliance, that is diastolic dysfunction","Amyloidosis, radiation-induced fibrosis, idiopathic","Pericardial constriction"]
    ]},
    {t:"figure", slot:"m12.2-f41", caption:"Figure No. 41 Summary of Cardiomyopathies, showing the healthy heart beside the hypertrophic, dilated and restrictive patterns."},
    {t:"figure", slot:"m12.2-f41b", caption:"Figure No. 41 (continued) Types of cardiomyopathy: dilated chambers dilate and muscle walls become thin and weak, giving systolic dysfunction; hypertrophic heart walls become thick, stiff and non-compliant, giving diastolic dysfunction; restrictive heart muscle becomes stiff and hard like a rock, giving diastolic dysfunction."},
    {t:"table", title:"The three cardiomyopathies side by side", caption:"Everything the module gives about each, in one place.", head:["Feature","Dilated","Hypertrophic","Restrictive"], rows:[
      ["Frequency","**Most common**","Common","**Least common**"],
      ["Chamber","**All chambers dilated**","**Small** left ventricular cavity, thick wall","Normal or mildly enlarged ventricles, **biatrial dilation**"],
      ["Wall","Thin and flabby","**Massively thickened**, asymmetric septal hypertrophy","Normal or thickened"],
      ["Dysfunction","**Systolic**","**Diastolic**","**Diastolic**"],
      ["Ejection fraction","Under `25%` in end-stage disease","Preserved","Preserved"],
      ["Genetics","Autosomal dominant, **TTN truncation**, **loss-of-function**","Autosomal dominant with variable penetrance, sarcomere genes, **gain-of-function**","Mostly not genetic"],
      ["Classic gross shape","Globular, heavy, flabby","**Banana-like**","Nonspecific"],
      ["Classic histology","Myocyte hypertrophy with interstitial fibrosis, **ninja star nuclei**","**Myofiber disarray**","**Hyaline eosinophilic amyloid deposits** in amyloidosis"],
      ["Named causes","Alcohol, peripartum, iron overload, myocarditis, Takotsubo","Sarcomere protein mutations","Amyloidosis, sarcoidosis, radiation, metastatic tumors"]
    ]}
  ]},
  { id:"m12.2-s36", n:"XXXVI", title:"Myocarditis: Causes and Pathogenesis", blocks:[
    {t:"prose", text:"**Myocarditis** is a diverse group of pathologic entities in which **infectious microorganisms** or a **primary inflammatory process**, or both, cause **myocardial injury**. The key word is injury caused by inflammation, as against a muscle that is primarily abnormal, which would be a cardiomyopathy."},
    {t:"figure", slot:"m12.2-f42", caption:"Figure No. 42 Major Causes of Myocarditis, grouped into infections, immune-mediated reactions, and unknown causes."},
    {t:"table", title:"Major causes of myocarditis", caption:"Figure No. 42 typed out.", fromFig:"m12.2-f42", head:["Group","Causes"], rows:[
      ["**Infections**","**Viruses**, for example Coxsackievirus, echovirus, influenza, HIV, cytomegalovirus; **Chlamydiae**, for example Chlamydophila psittaci; **Rickettsiae**, for example Rickettsia typhi, the cause of typhus fever; **Bacteria**, for example Corynebacterium diphtheriae, Neisseria meningococcus, Borrelia, the cause of Lyme disease; **Fungi**, for example Candida; **Protozoa**, for example Trypanosoma cruzi, the cause of Chagas disease, and toxoplasmosis; **Helminths**, for example trichinosis"],
      ["**Immune-mediated reactions**","**Postviral**; **poststreptococcal**, that is rheumatic fever; **systemic lupus erythematosus**; **drug hypersensitivity**, for example to methyldopa or sulfonamides; **transplant rejection**; immune checkpoint inhibitor therapies"],
      ["**Unknown**","**Sarcoidosis**; **giant cell myocarditis**"]
    ]},
    {t:"key", label:"Pathogenesis", items:[
      "**Coxsackie A and B** are the leading causes, followed by **echovirus** and other enteroviruses, then **influenza**, **cytomegalovirus** and **HIV**.",
      "**Viruses are the most common** cause overall.",
      "Not all myocarditis is infectious. Some is **immunologic**.",
      "Injury occurs by a direct cytopathic effect, or by a **destructive immune response**.",
      "Myocardial dysfunction is disproportionate to the extent of myocyte injury, meaning the heart fails more than the amount of dead muscle would predict."
    ]},
    {t:"note", label:"Doc's explanation", text:"The viruses either directly injure the heart, or they induce an inflammatory response. In the second case the immune response provoked by the virus is the one doing the destruction."},
    {t:"table", title:"Non-viral etiologic agents", caption:"Each agent with what the trans says about it.", head:["Agent","Detail"], rows:[
      ["**Trypanosoma cruzi**, Chagas disease","**Endemic in some regions of South America**. May develop chronic immune-mediated myocarditis that may progress to cardiac insufficiency in `10 to 20 years`"],
      ["**Trichinella spiralis**, trichinosis","The **most common helminthic disease** associated with myocarditis"],
      ["**Toxoplasmosis**","Named as a cause"],
      ["**Lyme disease**","Named as a cause"],
      ["**Diphtheria**","Named as a cause"],
      ["**Hypersensitivity myocarditis**","Myocarditis can be **immunologically mediated**"],
      ["**Giant cell myocarditis**","**Idiopathic**, with a distinctive morphology suspected to be of immunologic origin"]
    ]}
  ]},
  { id:"m12.2-s37", n:"XXXVII", title:"Myocarditis: Morphology and Clinical Features", blocks:[
    {t:"figure", slot:"m12.2-f43", caption:"Figure No. 43 Heart in myocarditis, with small yellowish abscesses and an area of hemorrhage circled."},
    {t:"prose", text:"The heart again appears normal, but it can be a little dilated. If the myocarditis is **infectious in origin**, the heart can have **small yellowish abscesses** and **patchy fibrosis**."},
    {t:"figure", slot:"m12.2-f44", caption:"Figure No. 44 Myocarditis, four histologic patterns."},
    {t:"table", title:"The four histologic patterns", caption:"Figure No. 44 panel by panel.", fromFig:"m12.2-f44", head:["Panel","Pattern","What is seen"], rows:[
      ["A","**Lymphocytic myocarditis**","Associated with myocyte injury. There is a **mononuclear infiltrate**, which is non-specific in nature and is the **most common histologic picture**"],
      ["B","**Hypersensitivity myocarditis**","So called because there are a lot of **lymphocytes, macrophages and eosinophils**, the eosinophils being the red cells in the field"],
      ["C","**Giant cell myocarditis**","Accompanied by **lymphocytes, eosinophils, plasma cells and macrophages**"],
      ["D","**Myocarditis of Chagas disease**","**Trypanosomes**, marked by the arrow, already enlarged and taking up space, accompanied by inflammatory infiltrates"]
    ]},
    {t:"key", label:"Clinical features, if symptomatic", items:[
      "**Fatigue, dyspnea, palpitations, precordial discomfort and fever.**",
      "**Complete recovery** most of the time.",
      "**Heart failure or arrhythmias**, which may be followed by **sudden death**.",
      "**Dilated cardiomyopathy**, the late outcome that links this section back to the start of the cardiomyopathies."
    ]},
    {t:"note", label:"Why myocarditis closes the module", text:"Myocarditis is both an inflammatory disease in its own right and a documented route into dilated cardiomyopathy. Sequential endomyocardial biopsies have caught the transition, which is why Coxsackie B fingerprints turn up in the myocardium of some patients carrying a diagnosis of idiopathic dilated cardiomyopathy."}
  ]},
  { id:"m12.2-s38", n:"XXXVIII", title:"Final Review", blocks:[
    {t:"prose", text:"This section gathers the facts most likely to be asked, and records the places where the source trans needs a note."},
    {t:"key", label:"The one-liners", items:[
      "**Calcific aortic stenosis** is the most common of all valvular abnormalities.",
      "**Rheumatic heart disease** is virtually the only cause of mitral stenosis, and it is a **type II hypersensitivity**.",
      "**Staphylococcus aureus** is the most common organism overall in infective endocarditis, and the main offender in intravenous drug users.",
      "**Streptococcus viridans** causes endocarditis of previously damaged native valves.",
      "**Dilated cardiomyopathy** is the most common cardiomyopathy and the only one with systolic dysfunction.",
      "**Restrictive cardiomyopathy** is the least common.",
      "**Aschoff bodies** are not seen in chronic rheumatic heart disease.",
      "**Streptococci are completely absent** from the rheumatic valve lesion.",
      "**Fever** is the most consistent sign of infective endocarditis.",
      "The **mitral valve** is the valve most commonly involved in valvular heart disease, and virtually always involved in rheumatic heart disease."
    ]},
    {t:"checks", label:"Numbers worth memorizing", items:[
      "Transvalvular gradient in the closed phase: 120 mmHg mitral, 80 mmHg aortic",
      "Degenerative calcific aortic stenosis presents in the seventh to ninth decade",
      "Untreated aortic stenosis: 5 years after angina, 3 after syncope, 2 after heart failure",
      "Verrucae measure 1 to 2 mm, nonbacterial thrombotic vegetations 1 to 5 mm, Libman-Sacks 1 to 4 mm",
      "Acute rheumatic fever appears 10 days to 6 weeks after infection, at 5 to 15 years of age",
      "Streptococcus viridans causes 50 to 60 per cent of native damaged valve endocarditis",
      "Around 10 per cent of endocarditis is culture negative",
      "Cure rates: 98 per cent for low-virulence organisms, 60 to 90 per cent for enterococci and S. aureus, 50 per cent mortality for gram-negative bacilli and fungi",
      "Half of dilated cardiomyopathy is familial, ejection fraction under 25 per cent in end-stage disease, mortality 10 to 50 per cent",
      "Peripartum cardiomyopathy up to 5 months postpartum",
      "Cardiac amyloidosis at 70 years and older",
      "Chagas myocarditis progresses over 10 to 20 years"
    ]},
    {t:"note", label:"Source note: a slip in the trans", text:"In the section on calcific aortic stenosis the trans writes that untreated patients die within two years within two years of congestive heart failure onset, repeating the phrase. The figure is two years, as the surrounding sentence shows. The cardiac amyloidosis section likewise repeats the line about acceleration by hereditary transthyretin twice. Both are transcription repetitions rather than two different facts."},
    {t:"note", label:"Source note: an inaudible passage", text:"In the key histology of myxomatous mitral valve degeneration, the trans records that the fibrosa layer is either thickened or thinned compared with normal histology, and marks the recording as inaudible at that point. The uncertainty is kept here rather than resolved silently."},
    {t:"note", label:"Source note: a spelling the trans itself flags", text:"Anitschkow cells and the Anichkov myocyte are spelled differently in the trans on purpose, and the trans warns to take note of the differences and the spelling. Both spellings are kept here exactly as the trans has them."},
    {t:"note", label:"Source note: an outline heading", text:"The module outline lists a subsection as Mayocarditis under the pathogenesis of dilated cardiomyopathy, and as Hypertensive Myocarditis under the morphology of myocarditis. The body of the trans gives these as Myocarditis and Hypersensitivity Myocarditis respectively, and the body wording is followed here."},
    {t:"key", label:"The traps", items:[
      "Stenosis gives pressure overload, insufficiency gives **volume overload**. Do not swap them.",
      "**Calcific aortic stenosis spares the commissures**; rheumatic disease **fuses** them.",
      "**Aschoff body** is the whole lesion, **Anitschkow cell** is the macrophage inside it, **Anichkov myocyte** is a cardiac muscle cell.",
      "**Janeway lesions are painless** and on the palms and soles; **Osler nodes are tender** and in the finger pulp.",
      "Nonbacterial thrombotic endocarditis does not need a damaged valve, and it causes no inflammatory reaction.",
      "In dilated cardiomyopathy the sarcomere defect is **loss-of-function**; in hypertrophic cardiomyopathy it is **gain-of-function**.",
      "**Restrictive cardiomyopathy spares systolic function.**",
      "The regurgitation of dilated cardiomyopathy is **functional**, from a stretched annulus, not from diseased leaflets."
    ]}
  ]}
  ],
  summary: [
    "The heart has four valves. The mitral and tricuspid are atrioventricular valves with chordae tendineae and papillary muscles. The aortic and pulmonary are semilunar valves with no supporting structures.",
    "The mitral valve is the only valve with two leaflets. The other three have three leaflets each.",
    "A commissure is the area where two adjacent leaflets meet at their insertion point.",
    "Stenosis is failure of a valve to open completely, obstructing forward flow, and it causes pressure overload hypertrophy.",
    "Stenosis begins as a primary leaflet abnormality and stays silent for many years.",
    "The stenotic jet injures the endothelium and causes hemolysis, like the compressed end of a garden hose.",
    "Insufficiency, also called regurgitation, is failure of a valve to close completely, and it causes volume overload.",
    "Insufficiency can destroy the supporting structures, the chordae tendineae and the papillary muscles.",
    "The mitral valve is the valve most commonly involved in valvular heart disease.",
    "The nature and severity of a valve lesion determine the quality and timing of its murmur. A thrill is palpable only if the lesion is severe.",
    "The clinical consequences of valve dysfunction depend on the valve involved, the degree of impairment, the tempo of onset, and the rate and quality of compensation.",
    "Aortic stenosis is caused by calcification and sclerosis of normal or congenitally bicuspid valves.",
    "Aortic insufficiency is caused by dilation of the ascending aorta, often secondary to hypertension or aging.",
    "Mitral stenosis is caused by rheumatic heart disease.",
    "Mitral insufficiency is caused by myxomatous degeneration in mitral valve prolapse or by left ventricular dilation.",
    "Calcific valvular degeneration results from repeated contractions, substantial tissue deformation, and transvalvular pressure gradients in the closed phase.",
    "Those closed-phase gradients are about 120 mmHg for the mitral valve and 80 mmHg for the aortic valve.",
    "Atherosclerotic risk factors are strongly associated with calcific valvular degeneration because both share inflammation, calcium deposition and injury.",
    "Calcific aortic stenosis is the most common of all valvular abnormalities.",
    "Its sequence is chronic progressive injury, then valvular degeneration, then deposition of hydroxyapatite.",
    "Degenerative calcific aortic stenosis is the term for a previously normal valve, and it presents in the seventh to ninth decade of life.",
    "A bicuspid valve gives earlier onset and more significant damage.",
    "The gross hallmark is heaped-up calcified masses on the outflow surfaces of the cusps, preventing cuspal opening.",
    "There is no commissural fusion in calcific aortic stenosis.",
    "Calcific aortic stenosis obstructs left ventricular outflow, raising the pressure gradient and causing concentric left ventricular hypertrophy.",
    "That hypertrophy causes ischemia with angina pectoris, and impaired systolic and diastolic function leading to congestive heart failure.",
    "Once angina, heart failure or syncope appears, the prognosis is poor.",
    "Untreated patients die within 5 years of angina, 3 years of syncope, and 2 years of the onset of congestive heart failure.",
    "Treatment of calcific aortic stenosis is surgical valve replacement, since medical therapy is ineffective.",
    "A congenitally bicuspid aortic valve has two cusps of unequal size, the larger carrying a midline raphe.",
    "The raphe marks the failure of commissural separation and is where calcium is laid down first.",
    "Patients with a bicuspid aortic valve often develop aortic regurgitation and infective endocarditis.",
    "Mitral annular calcification is degenerative calcification of the fibrous annulus that supports the leaflets.",
    "It may lead to regurgitation, stenosis or arrhythmias, and it increases with age, female sex and mitral valve prolapse.",
    "Those deposits are irregular and stony hard, and usually do not affect valvular function because they sit at the base of the leaflet.",
    "In mitral valve prolapse one or both leaflets are floppy and protrude into the left atrium during systole.",
    "Mitral valve prolapse is more common in females, has an unknown etiology, and is associated with Marfan syndrome.",
    "The characteristic anatomic change is ballooning of the mitral leaflets, which become enlarged, redundant, thick and rubbery.",
    "Mitral valve prolapse comes with left atrial dilation, which causes thrombi and fibrillation.",
    "Its key histology is myxomatous degeneration of the spongiosa layer, with expanded proteoglycan deposition.",
    "Mitral valve prolapse is usually asymptomatic and is found by auscultation of mid-systolic clicks, confirmed by echocardiography.",
    "The click comes from abrupt tension on the redundant leaflets and chordae as the valve attempts to close.",
    "Complications of mitral valve prolapse are infective endocarditis, mitral insufficiency with chordal rupture, stroke from leaflet thrombi, and arrhythmias.",
    "Rheumatic fever is an acute, immunologically mediated, multisystem inflammatory disease following group A streptococcal pharyngitis.",
    "It can also follow a group A streptococcal skin infection.",
    "Acute rheumatic carditis progresses to chronic rheumatic heart disease, which is deforming fibrotic valvular disease.",
    "Rheumatic heart disease is virtually the only cause of mitral stenosis.",
    "Rheumatic heart disease is a type II hypersensitivity, that is antibody-mediated cytotoxicity.",
    "Antibodies and CD4 positive T cells directed against streptococcal M proteins cross-react with cardiac antigens.",
    "They activate complement and recruit Fc-receptor-bearing cells, the neutrophils and macrophages, while T cell cytokines activate macrophages.",
    "Streptococci are completely absent from the lesion, so biopsy and culture show no bacteria.",
    "An Aschoff body is the whole lesion, a collection of T lymphocytes, plasma cells and macrophages around an area of fibrinoid necrosis.",
    "Aschoff bodies are present in acute rheumatic heart disease and are not seen in chronic rheumatic heart disease.",
    "Anitschkow cells are the macrophages inside the Aschoff body, also called caterpillar cells.",
    "The Anichkov myocyte is a cardiac cell, thin and long, with an elongated nucleus.",
    "Verrucae are small vegetations of 1 to 2 mm along the lines of closure of the mitral valve, overlying the necrotic foci.",
    "MacCallum plaques are subendocardial whitish-yellow lesions caused by regurgitant jets inducing irregular fibrosis.",
    "The five findings of acute rheumatic fever are Aschoff bodies, Anitschkow cells, Anichkov myocyte, verrucae and MacCallum plaques.",
    "The cardinal changes of chronic rheumatic mitral disease are leaflet thickening, commissural fusion and shortening, and thickening and fusion of the tendinous cords.",
    "The mitral valve is virtually always involved in rheumatic heart disease. Tricuspid involvement is infrequent and pulmonary involvement is rare.",
    "Rheumatic mitral stenosis is created by calcification and fibrous bridging across the valvular commissures, giving the fish mouth deformity.",
    "In mitral stenosis the left atrium dilates, blood backs up into the pulmonary veins, and the right ventricle hypertrophies.",
    "The major manifestations of rheumatic fever are remembered as CASES: carditis, arthritis, subcutaneous nodules, erythema marginatum, Sydenham chorea.",
    "The minor manifestations are remembered as FRAP: fever, raised CRP or ESR, arthralgia, prolonged PR interval.",
    "Arthralgia is joint pain alone and is minor. Arthritis adds swelling, warmth and redness and is major.",
    "The Jones criteria also require a positive throat swab culture or serologic evidence such as anti-DNase or anti-streptolysin O.",
    "The Philippines is a high-risk population, so initial acute rheumatic fever needs 2 major, or 1 major plus 2 minor, manifestations.",
    "Recurrent acute rheumatic fever needs 2 major, or 1 major plus 2 minor, or 3 minor manifestations.",
    "Acute rheumatic fever develops 10 days to 6 weeks after infection, usually at 5 to 15 years of age.",
    "Its most predominant manifestations are carditis and arthritis.",
    "There is increased vulnerability to reactivation after an initial attack, which is why secondary prophylaxis is given.",
    "Damage to the valves in rheumatic disease is cumulative. It adds up and it does not go away.",
    "Clinical manifestations of rheumatic heart disease appear years or decades after the initial episode.",
    "Infective endocarditis is microbial infection of the heart valves or mural endocardium leading to vegetations.",
    "Those vegetations are composed of fibrin, microorganisms and abscesses, with thrombotic debris and destruction of underlying tissue.",
    "Acute infective endocarditis infects a previously normal valve with a highly virulent organism such as Staphylococcus aureus.",
    "Acute infective endocarditis is difficult to cure with antibiotics alone and usually requires surgery.",
    "Subacute infective endocarditis involves lower-virulence organisms such as viridans streptococci infecting deformed valves.",
    "Subacute disease runs weeks to months and can often be cured with antibiotics alone.",
    "Staphylococcus aureus is the most common organism overall and the major offender among intravenous drug users.",
    "Streptococcus viridans causes 50 to 60 per cent of endocarditis of native but previously damaged valves.",
    "The HACEK group is Haemophilus, Actinobacillus, Cardiobacterium, Eikenella and Kingella, all oral commensals.",
    "Prosthetic valve endocarditis in the first 1 to 2 months is caused by Staphylococcus aureus and Staphylococcus epidermidis.",
    "Prosthetic valve infections one year or more after surgery are caused by streptococci and Staphylococcus aureus.",
    "About 10 per cent of endocarditis is culture negative, from prior antibiotic therapy, difficulty isolating the agent, or organisms embedded deep in the vegetation.",
    "The major predisposing factor is microorganism seeding into the bloodstream, that is bacteremia or fungemia.",
    "Sources include dental or surgical procedures, contaminated shared needles, and trivial breaks in gut, oral or skin barriers.",
    "The hallmark of infective endocarditis is friable, bulky, destructive vegetations containing fibrin, inflammatory cells and organisms.",
    "The aortic and mitral valves are the most common sites. Right-sided valves are involved in intravenous drug users.",
    "Vegetations can erode into the myocardium to produce a ring abscess.",
    "Vegetations embolize, and the fragments contain virulent organisms, giving septic infarcts or mycotic aneurysms.",
    "Infective endocarditis begins with rapid onset of fever, chills, weakness and lassitude. Fever is its most consistent sign.",
    "Murmurs are present in the majority of patients with left-sided infective endocarditis.",
    "The modified Duke criteria need 2 major, or 1 major and 3 minor, or 5 minor criteria for a clinical diagnosis.",
    "Janeway lesions are small, painless, macular hemorrhagic lesions on the palms and soles, and they are embolic.",
    "Osler nodes are small, tender subcutaneous nodules in the pulp of the digits, and they are immunologic.",
    "Roth spots are oval retinal hemorrhages with pale centres.",
    "Complications of endocarditis start within the first few weeks and include glomerulonephritis from immune complex deposition, sepsis, arrhythmia and systemic embolization.",
    "Untreated infective endocarditis is generally fatal. Treatment is 6 weeks or more of antibiotics with or without valve replacement.",
    "Cure rates are 98 per cent for low-virulence organisms and 60 to 90 per cent for enterococci and Staphylococcus aureus.",
    "In endocarditis due to gram-negative bacilli or fungi, 50 per cent of patients die.",
    "Nonbacterial thrombotic endocarditis, formerly marantic endocarditis, deposits sterile thrombi of 1 to 5 mm on the valve leaflets.",
    "Those vegetations are bland, loosely attached, non-destructive, and they elicit no inflammatory reaction.",
    "They are a source of systemic emboli producing infarcts in the brain, heart or elsewhere.",
    "Valvular damage is not a prerequisite for nonbacterial thrombotic endocarditis. Hypercoagulable states are the usual precursor.",
    "Those states are chronic disseminated intravascular coagulation, hyperestrogenic states, malignancy especially mucinous adenocarcinoma, and catheter trauma.",
    "Hyperestrogenic states upregulate fibrinogen, factor VII, factor X and von Willebrand factor.",
    "Libman-Sacks endocarditis is small sterile vegetations of 1 to 4 mm in systemic lupus erythematosus.",
    "They form by immune complex deposition with complement activation and recruitment of Fc-receptor-bearing cells.",
    "Libman-Sacks vegetations can occur anywhere on the valve surface, on the chordae, or on the atrial or ventricular endocardium.",
    "Persistent injury in Libman-Sacks endocarditis leads to valvular scarring and leaflet fusion.",
    "Cardiomyopathy means cardiac disease due to intrinsic myocardial dysfunction.",
    "Primary cardiomyopathy is confined to the myocardium. Secondary cardiomyopathy is the cardiac manifestation of a systemic disorder.",
    "The definition excludes dysfunction secondary to hypertensive, valvular and congenital heart disease, so most cases are idiopathic.",
    "The three patterns are dilated, the most common, hypertrophic, and restrictive, the least common.",
    "Dilated cardiomyopathy is progressive cardiac dilation with contractile, that is systolic, dysfunction.",
    "About 50 per cent of dilated cardiomyopathy is familial, with mutations in more than twenty genes of the cytoskeleton, sarcolemma or nuclear envelope.",
    "Truncation mutations in TTN, the titin gene, are the key genetic cause, and inheritance is usually autosomal dominant.",
    "Mitochondrial defects affecting oxidative phosphorylation cause dilated cardiomyopathy in the pediatric population.",
    "Autosomal recessive forms involve enzymes of fatty acid beta-oxidation.",
    "X-linked forms affect dystrophin, as in Duchenne and Becker muscular dystrophies, from puberty into early adulthood.",
    "Myocarditis can progress to dilated cardiomyopathy, shown in sequential endomyocardial biopsies, with Coxsackie B fingerprints in the myocardium.",
    "Alcohol causes dilated cardiomyopathy by direct toxic effect, and through thiamine deficiency it causes beriberi heart disease.",
    "Cobalt and chemotherapy drugs also cause dilated cardiomyopathy, with no distinguishing clinical features.",
    "Peripartum cardiomyopathy occurs late in pregnancy up to 5 months postpartum, and is multifactorial.",
    "In peripartum cardiomyopathy, elevated antiangiogenic molecules cause functional ischemic injury in genetically predisposed women.",
    "Iron overload from hereditary hemochromatosis or excessive transfusions causes dilated cardiomyopathy most commonly.",
    "Iron injures the heart by interfering with metal-dependent enzyme systems and by producing reactive oxygen species.",
    "Supraphysiologic stress includes persistent tachycardia, hyperthyroidism, fetuses of insulin-dependent diabetic mothers, pheochromocytoma, cocaine and vasopressors.",
    "Takotsubo cardiomyopathy is broken heart syndrome, a temporary condition triggered by severe emotional or physical stress.",
    "In Takotsubo cardiomyopathy the left ventricular apex is most often affected, in the setting of intense autonomic stimulation.",
    "The dilated heart is enlarged, heavy and flabby, often two to three times normal weight, with all chambers dilated.",
    "Dilation gives stasis, which gives mural thrombi and a source of thromboemboli.",
    "For a diagnosis of dilated cardiomyopathy there must be no primary valvular abnormality and no significant coronary narrowing.",
    "Any mitral or tricuspid regurgitation in dilated cardiomyopathy is functional, resulting from chamber dilation.",
    "Dilated cardiomyopathy histology shows variable myocyte hypertrophy and interstitial fibrosis, with collagen blue on Masson trichrome.",
    "Bizarre hyperchromatic nuclei likened to ninja stars are seen in dilated cardiomyopathy from titin-truncating mutations.",
    "In end-stage dilated cardiomyopathy the ejection fraction is less than 25 per cent, against a normal of 50 to 70 per cent.",
    "Dilated cardiomyopathy occurs at any age but is most common between 20 and 50 years, and its mortality is 10 to 50 per cent.",
    "Arrhythmogenic right ventricular cardiomyopathy is autosomal dominant, with right-sided heart failure, rhythm disturbances and sudden cardiac death.",
    "In that disease the right ventricular wall is attenuated by loss of myocytes and replaced by fat and fibrosis.",
    "Naxos syndrome is arrhythmogenic cardiomyopathy with plantar and palmar hyperkeratosis, from plakoglobin mutations.",
    "Hypertrophic cardiomyopathy is myocardial hypertrophy with a poorly compliant left ventricle, abnormal diastolic filling and intermittent outflow obstruction.",
    "It is the leading cause of left ventricular hypertrophy unexplained by other causes, so other causes must be excluded first.",
    "The hypertrophic heart is thick-walled, heavy and hypercontracting, with a small chamber and so diastolic dysfunction.",
    "Hypertrophic cardiomyopathy must be differentiated from deposition diseases such as amyloidosis and Fabry disease, and from hypertensive heart disease with subaortic septal hypertrophy.",
    "Hypertrophic cardiomyopathy is autosomal dominant with variable penetrance, from gain-of-function mutations in sarcomere protein genes.",
    "Those genes encode myosin-binding protein C, beta-myosin heavy chain, cardiac troponin I, troponin T and alpha-tropomyosin.",
    "In dilated cardiomyopathy the defect is in force generation, force transmission or myocyte signaling, and it is loss-of-function.",
    "In hypertrophic cardiomyopathy the defect is in energy transfer from mitochondria to sarcomere or direct sarcomeric dysfunction, and it is gain-of-function.",
    "The essential feature of hypertrophic cardiomyopathy is massive myocardial hypertrophy without ventricular dilation.",
    "The classic pattern is disproportionate thickening of the ventricular septum relative to the free wall, called asymmetric septal hypertrophy.",
    "When the free wall thickens as much as the septum, the heart takes a banana-like configuration.",
    "The septal muscle bulges into the left ventricular outflow tract, and a fibrous endocardial plaque forms where the anterior mitral leaflet strikes the septum.",
    "Hypertrophic histology shows massive cardiomyocyte hypertrophy, myofiber disarray, fibrotic narrowing of small intramural arteries, and interstitial fibrosis.",
    "Stroke volume is the volume of blood pumped out of the heart, and it is reduced in hypertrophic cardiomyopathy by impaired diastolic filling.",
    "Outflow obstruction occurs because the anterior mitral leaflet moves toward the septum during systole, giving a harsh systolic ejection murmur.",
    "Focal myocardial ischemia follows massive hypertrophy, high chamber pressure and thick-walled intramural arteries.",
    "Hypertrophic cardiomyopathy also gives atrial fibrillation, mural thrombus with embolization and stroke, cardiac failure, ventricular arrhythmias and sudden death.",
    "Restrictive cardiomyopathy is a primary decrease in ventricular compliance with impaired diastolic filling, and systolic function is usually unaffected.",
    "Dilated cardiomyopathy is the only one of the three with systolic dysfunction.",
    "Restrictive cardiomyopathy is idiopathic or associated with amyloidosis, sarcoidosis, radiation-induced fibrosis, metastatic tumors or inborn errors of metabolism.",
    "Its gross features are nonspecific. Biatrial dilation may occur, ventricles are normal or mildly enlarged, and the myocardium is unremarkable.",
    "Cardiac amyloidosis is restrictive cardiomyopathy from extracellular protein fibrils forming insoluble beta-pleated sheets.",
    "Senile cardiac amyloidosis is the form mainly restricted to the heart in the aged.",
    "Cardiac amyloidosis occurs at 70 years and older and has a better prognosis than systemic amyloidosis.",
    "Its deposits are mainly wild-type transthyretin, and the process can be accelerated by hereditary transthyretin.",
    "In cardiac amyloidosis there are no gross features, but hyaline eosinophilic deposits are found in interstitium, conduction tissue, valves, endocardium, pericardium and small intramural coronary arteries.",
    "Amyloid is stained with Congo red and shows apple green birefringence.",
    "Myocarditis is myocardial injury caused by infectious microorganisms or a primary inflammatory process.",
    "Coxsackie A and B are the leading causes, followed by echovirus and other enteroviruses, then influenza, cytomegalovirus and HIV.",
    "Viruses are the most common cause of myocarditis, acting by direct cytopathic effect or by a destructive immune response.",
    "In myocarditis the myocardial dysfunction is disproportionate to the extent of myocyte injury.",
    "Trypanosoma cruzi causes Chagas disease, endemic in parts of South America, progressing to cardiac insufficiency in 10 to 20 years.",
    "Trichinella spiralis causes trichinosis, the most common helminthic disease associated with myocarditis.",
    "Other causes are toxoplasmosis, Lyme disease and diphtheria, plus hypersensitivity myocarditis and giant cell myocarditis.",
    "The myocarditic heart appears normal or slightly dilated. If infectious, it has small yellowish abscesses and patchy fibrosis.",
    "Lymphocytic myocarditis with a mononuclear infiltrate is the most common histologic picture and is non-specific.",
    "Hypersensitivity myocarditis shows lymphocytes, macrophages and eosinophils.",
    "Giant cell myocarditis shows lymphocytes, eosinophils, plasma cells and macrophages.",
    "Chagas myocarditis shows trypanosomes within enlarged myocytes with inflammatory infiltrates.",
    "Symptomatic myocarditis gives fatigue, dyspnea, palpitations, precordial discomfort and fever, with complete recovery most of the time.",
    "Myocarditis may also give heart failure or arrhythmias followed by sudden death, or progress to dilated cardiomyopathy."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Which vessel carries blood from the right ventricle to the lungs?", lvl:1, opts:["The pulmonary vein draining the left lower lobe", "The pulmonary artery", "The superior vena cava returning from the head", "The aorta arising from the left ventricle"], a:1, r:"**The pulmonary artery** is the one artery carrying deoxygenated blood. (Sec. I)"},
      {q:"Blood returns from the lungs to the left atrium through which vessels?", lvl:1, opts:["The pulmonary arteries branching to each lobe", "The coronary sinus draining the heart wall", "The pulmonary veins", "The inferior vena cava from the abdomen"], a:2, r:"The **pulmonary veins** are the only veins carrying oxygenated blood. (Sec. I)"},
      {q:"Which valve lies between the right atrium and the right ventricle?", lvl:1, opts:["The aortic valve at the outflow of the left side", "The mitral valve between left atrium and ventricle", "The tricuspid valve", "The pulmonary valve at the right ventricular outflow"], a:2, r:"The **tricuspid valve** is the right atrioventricular valve. (Sec. I)"},
      {q:"Which structures support the atrioventricular valves?", lvl:1, opts:["The sinuses of Valsalva behind each cusp", "Chordae tendineae and papillary muscles", "The fibrous skeleton of the semilunar ring only", "The moderator band crossing the right ventricle"], a:1, r:"Only the atrioventricular valves have **chordae tendineae and papillary muscles**. (Sec. II)"},
      {q:"Which pair of valves has no supporting structures?", lvl:1, opts:["Mitral and tricuspid, the atrioventricular valves", "Mitral and aortic, the two left-sided valves", "The aortic and pulmonary, the semilunar valves", "Tricuspid and pulmonary, the two right-sided valves"], a:2, r:"**Semilunar valves** have no chordae or papillary muscles. (Sec. II)"},
      {q:"Which valve has only two leaflets?", lvl:1, opts:["The aortic valve with its three cusps", "The tricuspid valve as its name suggests", "The mitral valve", "The pulmonary valve at the outflow tract"], a:2, r:"The **mitral valve** has an anterior and a posterior leaflet. (Sec. II)"},
      {q:"What is a commissure?", lvl:1, opts:["The fibrous ring that supports the leaflet bases", "The thread-like cord running to the papillary muscle", "The pocket behind each semilunar cusp", "The distinct area where adjacent leaflets meet at their insertion"], a:3, r:"A **commissure** is where two neighbouring leaflets come together. (Sec. II)"},
      {q:"How is stenosis defined?", lvl:1, opts:["Failure of a valve to close completely with backflow", "Abnormal communication between two cardiac chambers", "Inflammation of the valve with vegetation formation", "Failure of a valve to open completely, obstructing forward flow"], a:3, r:"**Stenosis** is failure to open. (Sec. III)"},
      {q:"What kind of overload does stenosis produce?", lvl:1, opts:["Volume overload with eccentric chamber dilation", "No overload until the valve is completely atretic", "Mixed overload affecting both ventricles equally", "Pressure overload cardiac hypertrophy"], a:3, r:"Stenosis gives **pressure overload**. (Sec. III)"},
      {q:"Stenosis usually begins as which kind of abnormality?", lvl:1, opts:["Rupture of a papillary muscle after infarction", "A primary leaflet abnormality", "Dilation of the supporting fibrous annulus", "Elongation of the chordae tendineae"], a:1, r:"Stenosis is almost always a **primary leaflet abnormality**. (Sec. III)"},
      {q:"Why does stenosis stay silent for years?", lvl:1, opts:["Because the murmur it makes is quite inaudible to the human ear", "Because the valve orifice widens again during exercise", "Because the obstruction is intermittent rather than fixed", "Because it is a chronic process and the chamber compensates"], a:3, r:"It is a **chronic process** with many years of silence. (Sec. III)"},
      {q:"What two injuries does the stenotic jet stream cause?", lvl:1, opts:["Pericardial effusion and tamponade of the whole heart", "Injury to the endothelium and significant hemolysis", "Coronary dissection and sudden occlusion of the vessel", "Rupture of the interventricular septum and shunting"], a:1, r:"The jet injures the **endothelium** and causes **hemolysis**. (Sec. III)"},
      {q:"How is insufficiency defined?", lvl:1, opts:["Failure of a valve to open completely with obstruction", "Failure of a valve to close completely, allowing regurgitation", "Complete absence of the valve from birth", "Calcification of the ring that supports the leaflets"], a:1, r:"**Insufficiency** is failure to close. (Sec. IV)"},
      {q:"What kind of overload does insufficiency produce?", lvl:1, opts:["Volume overload", "Pressure overload with concentric wall thickening", "Neither, since the total output is unchanged", "Overload confined to the right side of the heart"], a:0, r:"Insufficiency gives **volume overload**. (Sec. IV)"},
      {q:"Which structures does insufficiency destroy?", lvl:1, opts:["The sinoatrial and atrioventricular nodes", "The chordae tendineae and papillary muscles", "The epicardial coronary arteries and their branches", "The fibrous pericardium and its attachments"], a:1, r:"Backflow destroys the **supporting structures**. (Sec. IV)"},
      {q:"Which valve is most commonly involved in valvular heart disease?", lvl:1, opts:["The aortic valve, since it bears the highest pressure", "The mitral valve", "The tricuspid valve, because of its thin leaflets", "The pulmonary valve, because of its low pressure"], a:1, r:"The **mitral valve** is most commonly involved. (Sec. V)"},
      {q:"What determines the quality and timing of a murmur?", lvl:1, opts:["The patient's age alone, irrespective of the lesion", "The nature and severity of the valvular disease", "The position of the stethoscope on the chest wall", "The presence or absence of a palpable thrill"], a:1, r:"The **nature and severity** of the lesion decide it. (Sec. V)"},
      {q:"When is a thrill palpable?", lvl:1, opts:["In every patient who has any audible murmur", "Only if the valvular disease is severe", "Only during diastole, never during systole", "Only after the valve has been surgically replaced"], a:1, r:"A thrill is palpable if severe. (Sec. V)"},
      {q:"Which is not one of the four determinants of the clinical consequences of valve dysfunction?", lvl:1, opts:["The valve involved and the degree of impairment", "The tempo of disease onset", "The patient's blood group and histocompatibility type", "The rate and quality of the compensatory mechanism"], a:2, r:"The four are valve, degree, tempo and compensation. (Sec. V)"},
      {q:"What is the usual cause of aortic stenosis?", lvl:1, opts:["Rheumatic fever following streptococcal pharyngitis", "Myxomatous degeneration of the aortic cusps", "Calcification and sclerosis of normal or bicuspid valves", "Dilation of the ascending aorta from hypertension"], a:2, r:"**Calcification and sclerosis** cause aortic stenosis. (Sec. V)"},
      {q:"What is the usual cause of aortic insufficiency?", lvl:1, opts:["Heaped-up calcium on the outflow surfaces of the cusps", "Commissural fusion following rheumatic carditis", "Rupture of the chordae supporting the aortic cusps", "Dilation of the ascending aorta, often from hypertension or aging"], a:3, r:"**Dilation of the ascending aorta** causes aortic insufficiency. (Sec. V)"},
      {q:"What is virtually the only cause of mitral stenosis?", lvl:1, opts:["Rheumatic heart disease", "Infective endocarditis of a prosthetic valve", "Myxomatous degeneration with leaflet ballooning", "Mitral annular calcification in the elderly"], a:0, r:"**Rheumatic heart disease** is virtually the only cause. (Sec. V)"},
      {q:"What are the two causes of mitral insufficiency given?", lvl:1, opts:["Hydroxyapatite deposition and commissural fusion", "Aortic root dilation and bicuspid valve calcification", "Myxomatous degeneration in prolapse, and left ventricular dilation", "Papillary fibroelastoma and cardiac myxoma"], a:2, r:"Prolapse and ventricular dilation cause mitral insufficiency. (Sec. V)"},
      {q:"What is the closed-phase transvalvular gradient for the mitral valve?", lvl:1, opts:["Approximately 20 millimetres of mercury each beat", "Approximately 80 millimetres of mercury, the aortic figure", "Approximately 200 millimetres of mercury at rest", "Approximately 120 millimetres of mercury"], a:3, r:"About `120 mmHg` for the mitral valve. (Sec. VI)"},
      {q:"What is the closed-phase transvalvular gradient for the aortic valve?", lvl:1, opts:["Approximately 120 millimetres of mercury, the mitral figure", "Approximately 80 millimetres of mercury", "Approximately 40 millimetres of mercury during diastole", "Approximately 160 millimetres of mercury during systole"], a:1, r:"About `80 mmHg` for the aortic valve. (Sec. VI)"},
      {q:"Why are atherosclerotic risk factors associated with calcific valvular degeneration?", lvl:1, opts:["Because atheromatous plaque physically embolizes onto the cusps", "Because statins are known to reverse valvular calcification", "Because both are caused by the same inherited gene defect", "Because both share tissue inflammation, calcium deposition and injury"], a:3, r:"They share **pathogenetic mechanisms of injury**. (Sec. VI)"},
      {q:"Which is the most common of all valvular abnormalities?", lvl:1, opts:["Calcific aortic stenosis", "Rheumatic mitral stenosis in endemic populations", "Mitral valve prolapse in young women", "Tricuspid regurgitation from right ventricular dilation"], a:0, r:"**Calcific aortic stenosis** is the most common. {MK} (Sec. VII)"},
      {q:"What mineral is deposited in calcific aortic stenosis?", lvl:1, opts:["Calcium oxalate crystals as seen in the kidney", "Monosodium urate as deposited in gouty tophi", "Amorphous iron bound to ferritin and hemosiderin", "Hydroxyapatite"], a:3, r:"**Hydroxyapatite**, the mineral of bone. (Sec. VII)"},
      {q:"When does degenerative calcific aortic stenosis usually present?", lvl:1, opts:["In the first decade, shortly after birth", "In the second to third decade in young adults", "In the seventh to ninth decade of life", "Only after a prosthetic valve has been implanted"], a:2, r:"The **seventh to ninth decade**. (Sec. VII)"},
      {q:"What is the gross morphologic hallmark of calcific aortic stenosis?", lvl:1, opts:["Fusion of the commissures with shortening of the cords", "Heaped-up calcified masses on the outflow surfaces of the cusps", "Friable bulky vegetations along the line of closure", "Thinning and ballooning of the cusps into the ventricle"], a:1, r:"**Heaped-up calcified masses** on the outflow surfaces. {MK} (Sec. VII)"},
      {q:"Which feature is absent in calcific aortic stenosis?", lvl:1, opts:["Calcium deposits at the base of the leaflet", "Prevention of cuspal opening by heavy leaflets", "A pressure gradient across the narrowed orifice", "Commissural fusion"], a:3, r:"There is **no commissural fusion**, which separates it from rheumatic disease. (Sec. VII)"},
      {q:"Which symptom follows ischemia in calcific aortic stenosis?", lvl:1, opts:["Erythema marginatum over the trunk and limbs", "Sydenham chorea with involuntary movements", "Haemoptysis from pulmonary capillary rupture", "Angina pectoris"], a:3, r:"Ischemia gives **angina pectoris**. (Sec. VIII)"},
      {q:"How long do untreated patients survive after developing angina?", lvl:1, opts:["Within three years, which is the figure for syncope", "Within two years, which is the figure for heart failure", "Within five years", "Within ten years regardless of further symptoms"], a:2, r:"Within `5 years` of angina. (Sec. VIII)"},
      {q:"How long do untreated patients survive after developing syncope?", lvl:1, opts:["Within three years", "Within five years, which is the figure for angina", "Within two years, which is the figure for heart failure", "Within six months of the first episode"], a:0, r:"Within `3 years` of syncope. (Sec. VIII)"},
      {q:"How long do untreated patients survive after congestive heart failure begins?", lvl:1, opts:["Within two years", "Within five years, which is the figure for angina", "Within three years, which is the figure for syncope", "Within one year in every reported case"], a:0, r:"Within `2 years` of congestive heart failure onset. (Sec. VIII)"},
      {q:"What is the treatment of calcific aortic stenosis?", lvl:1, opts:["Long-term statin therapy to dissolve the calcium deposits", "Six weeks of intravenous antibiotics as for endocarditis", "Lifelong anticoagulation to prevent embolization", "Surgical valve replacement, since medical therapy is ineffective"], a:3, r:"**Surgical valve replacement**. Medical therapy is ineffective. {MK} (Sec. VIII)"},
      {q:"What is a midline raphe?", lvl:1, opts:["The groove between the two papillary muscle heads", "The line of closure along which rheumatic vegetations are deposited", "The attachment margin of the leaflet to the annulus", "The ridge marking failure of commissural separation on the larger cusp"], a:3, r:"The **raphe** marks the failure of commissural separation. (Sec. IX)"},
      {q:"Which two complications do patients with a congenitally bicuspid aortic valve often have?", lvl:1, opts:["Mitral stenosis and atrial fibrillation", "Pericardial constriction and tamponade", "Aortic regurgitation and infective endocarditis", "Coronary dissection and sudden cardiac death"], a:2, r:"**Aortic regurgitation** and **infective endocarditis**. (Sec. IX)"},
      {q:"Where does mitral annular calcification occur?", lvl:1, opts:["Along the free edge at the line of closure", "Within the body of the anterior leaflet only", "On the ventricular surface of the chordae tendineae", "In the fibrous annulus, the ring that supports the leaflets"], a:3, r:"In the **fibrous annulus**. (Sec. X)"},
      {q:"Which group is mitral annular calcification not more common in?", lvl:1, opts:["Young men with a bicuspid aortic valve", "Older people, in whom it increases with age", "Females", "People with mitral valve prolapse"], a:0, r:"It increases with age, female sex and mitral valve prolapse. (Sec. X)"},
      {q:"Why does mitral annular calcification usually not affect valvular function?", lvl:1, opts:["Because the calcium deposits dissolve again during each diastole", "Because the annulus plays no part in valve closure", "Because the leaflets compensate by growing larger", "Because the deposits sit at the base of the leaflet"], a:3, r:"The deposits are at the **base of the leaflet**. (Sec. X)"},
      {q:"What happens to the leaflets in mitral valve prolapse?", lvl:1, opts:["They fuse at the commissures and form a fish mouth orifice", "They become rigid and immobile from heavy calcification", "They are floppy and protrude into the left atrium during systole", "They are destroyed by invading bacterial colonies"], a:2, r:"Floppy leaflets **protrude into the left atrium during systole**. (Sec. XI)"},
      {q:"Which heritable disorder is associated with mitral valve prolapse?", lvl:1, opts:["Down syndrome from trisomy of chromosome 21", "Marfan syndrome", "DiGeorge syndrome from a 22q11.2 deletion", "Naxos syndrome from a plakoglobin mutation"], a:1, r:"**Marfan syndrome**, a heritable disorder of connective tissue. (Sec. XI)"},
      {q:"What is the characteristic anatomic change in mitral valve prolapse?", lvl:1, opts:["Shortening and fusion of the tendinous cords", "Ballooning of the mitral leaflets", "Heaped calcification of the outflow surface", "Perforation of the leaflet by a ring abscess"], a:1, r:"**Ballooning** of the leaflets, which become enlarged, redundant, thick and rubbery. (Sec. XI)"},
      {q:"Which layer shows myxomatous degeneration in mitral valve prolapse?", lvl:1, opts:["The spongiosa layer", "The fibrosa layer, which carries the collagen", "The atrialis layer, which carries the elastin", "The ventricularis layer facing the papillary muscles"], a:0, r:"Myxomatous degeneration of the **spongiosa layer**. {MK} (Sec. XI)"},
      {q:"How is mitral valve prolapse usually discovered?", lvl:1, opts:["By a palpable thrill at the apex in every patient", "By accidental auscultation of mid-systolic clicks", "By the sudden onset of fever, chills and lassitude", "By finding Aschoff bodies on endomyocardial biopsy"], a:1, r:"Accidentally, as **mid-systolic clicks**. (Sec. XII)"},
      {q:"What causes the mid-systolic click?", lvl:1, opts:["Turbulent flow through a heavily calcified orifice", "Rupture of a vegetation from the leaflet surface", "Abrupt tension on the redundant leaflets and chordae", "Pericardial friction between the two inflamed layers of the sac"], a:2, r:"**Abrupt tension** on redundant leaflets and chordae as the valve closes. (Sec. XII)"},
      {q:"What confirms the diagnosis of mitral valve prolapse?", lvl:1, opts:["Blood culture drawn at three separate sites", "A positive anti-streptolysin O titre", "Echocardiography", "Endomyocardial biopsy showing myofiber disarray"], a:2, r:"Confirmed by **echocardiography**. (Sec. XII)"},
      {q:"Which complication of mitral valve prolapse results from embolism of leaflet thrombi?", lvl:1, opts:["Glomerulonephritis from immune complex deposition", "Pulmonary hypertension with right ventricular hypertrophy", "Stroke or other systemic infarct", "Beriberi heart disease from thiamine deficiency"], a:2, r:"**Stroke or other systemic infarct** from leaflet thrombi. (Sec. XII)"},
      {q:"Rheumatic fever classically follows which infection?", lvl:1, opts:["Staphylococcus aureus bacteraemia from a shared needle", "Group A streptococcal pharyngitis", "Coxsackie B viral infection of the upper airway", "Trypanosoma cruzi infection acquired in South America"], a:1, r:"**Group A streptococcal pharyngitis**, and sometimes a skin infection. (Sec. XIII)"},
      {q:"What type of hypersensitivity is rheumatic heart disease?", lvl:1, opts:["Type I, immediate and mediated by immunoglobulin E", "Type II, antibody-mediated cytotoxicity", "Type III, mediated by circulating immune complexes", "Type IV, delayed and mediated by T cells alone"], a:1, r:"**Type II hypersensitivity**. {MK} (Sec. XIII)"},
      {q:"Against which streptococcal structure are the cross-reacting antibodies directed?", lvl:1, opts:["M proteins", "The polysaccharide capsule of the organism", "Streptolysin O released into the circulation", "The peptidoglycan of the bacterial cell wall"], a:0, r:"Against streptococcal **M proteins**. (Sec. XIII)"},
      {q:"Which cells are recruited by complement activation in rheumatic fever?", lvl:1, opts:["Natural killer cells responding to viral antigen", "Mast cells releasing preformed histamine granules", "Fc-receptor-bearing neutrophils and macrophages", "Plasma cells secreting immunoglobulin E"], a:2, r:"**Fc-receptor-bearing cells**, neutrophils and macrophages. (Sec. XIII)"},
      {q:"Are streptococci found in the rheumatic valve lesion?", lvl:1, opts:["Yes, in dense colonies within the vegetation", "No, streptococci are completely absent from the lesion", "Yes, but only on culture and never on histology", "Yes, in about half of all biopsied cases"], a:1, r:"Streptococci are **completely absent**. The damage is immunologic. {OT} (Sec. XIII)"},
      {q:"What is an Aschoff body?", lvl:1, opts:["A single macrophage with caterpillar chromatin", "A cardiac myocyte with an elongated nucleus", "A collection of T lymphocytes, plasma cells and macrophages", "A small warty vegetation on the line of closure"], a:2, r:"The whole lesion, a collection of inflammatory cells. {MK} (Sec. XIV)"},
      {q:"What necrosis sits at the centre of an Aschoff body?", lvl:1, opts:["Caseous necrosis as seen in tuberculosis", "Liquefactive necrosis as seen in the brain", "Fibrinoid necrosis", "Fat necrosis as seen in acute pancreatitis"], a:2, r:"An area of **fibrinoid necrosis**. (Sec. XIV)"},
      {q:"In which phase are Aschoff bodies seen?", lvl:1, opts:["Chronic rheumatic heart disease with fibrotic valves", "Both phases equally throughout the illness", "Only after valve replacement surgery", "Acute rheumatic heart disease"], a:3, r:"Only in **acute** disease. They are not seen in chronic rheumatic heart disease. {MK} (Sec. XIV)"},
      {q:"What are Anitschkow cells?", lvl:1, opts:["Cardiac myocytes with elongated nuclei", "Plasma cells producing cross-reacting antibody", "Endothelial cells lining the valvular surface", "The macrophages found within the Aschoff body"], a:3, r:"The **macrophages** in the Aschoff body, also called caterpillar cells. {MK} (Sec. XIV)"},
      {q:"What is the Anichkov myocyte?", lvl:1, opts:["A cardiac cell, thin and long, with an elongated nucleus", "A macrophage found inside the Aschoff body", "A giant cell formed by fusion of macrophages", "A degenerating neutrophil in the valvular stroma"], a:0, r:"It is a **cardiac cell**, not an immune cell. {MK} (Sec. XIV)"},
      {q:"How large are verrucae?", lvl:1, opts:["One to five millimetres, the size in marantic endocarditis", "One to four millimetres, the size in Libman-Sacks disease", "One to two millimetres", "Over two centimetres in every reported specimen"], a:2, r:"`1 to 2 mm`. (Sec. XV)"},
      {q:"Where are verrucae found?", lvl:1, opts:["On the atrial surface of the tricuspid valve only", "Within the myocardium beneath the endocardium", "Along the lines of closure of the mitral valve", "On the parietal layer of the pericardial sac"], a:2, r:"Along the **lines of closure**, overlying the necrotic foci. {MK} (Sec. XV)"},
      {q:"What are MacCallum plaques?", lvl:1, opts:["Calcified nodules at the base of the anterior mitral leaflet", "Sterile thrombi deposited in hypercoagulable states", "Collections of amyloid in the conduction tissue", "Subendocardial whitish-yellow lesions from regurgitant jets"], a:3, r:"**Subendocardial lesions** exacerbated by regurgitant jets. {MK} (Sec. XV)"},
      {q:"Which is not one of the five findings of acute rheumatic fever?", lvl:1, opts:["Aschoff bodies and Anitschkow cells", "Anichkov myocyte and verrucae", "MacCallum plaques lying on the subendocardial surface", "Ring abscess eroding into the myocardium"], a:3, r:"A ring abscess belongs to infective endocarditis. (Sec. XV)"},
      {q:"Which is a cardinal anatomic change of the mitral valve in chronic rheumatic heart disease?", lvl:1, opts:["Commissural fusion and shortening", "Heaped calcium on the outflow surface with no fusion", "Ballooning of the leaflets into the left atrium", "Perforation of the leaflet by invading organisms"], a:0, r:"**Commissural fusion and shortening**, with leaflet and cord thickening. {MK} (Sec. XVI)"},
      {q:"Which valve is virtually always involved in rheumatic heart disease?", lvl:1, opts:["The pulmonary valve, which is rarely affected", "The mitral valve", "The tricuspid valve, which is infrequently affected", "The aortic valve, which is never involved"], a:1, r:"The **mitral valve**. {MK} (Sec. XVI)"},
      {q:"How is rheumatic mitral stenosis created?", lvl:1, opts:["By hydroxyapatite heaped on the cuspal outflow surface", "By myxomatous expansion of the spongiosa layer", "By calcification and fibrous bridging across the commissures", "By bacterial destruction of the leaflet substance"], a:2, r:"Calcification and fibrous bridging across the commissures. {OT} (Sec. XVI)"},
      {q:"In mitral stenosis, which chamber hypertrophies as a late consequence?", lvl:1, opts:["The left ventricle, which is protected by the stenosis", "The right atrium, which receives the systemic return", "Neither, since the stenosis is purely an atrial problem", "The right ventricle"], a:3, r:"**Right ventricular hypertrophy** follows the raised pulmonary pressure. {MK} (Sec. XVI)"},
      {q:"What does the C in the CASES mnemonic stand for?", lvl:1, opts:["Chorea, which is the second S of the mnemonic", "Calcification of the valvular commissures", "Carditis", "Conjunctival hemorrhage seen in endocarditis"], a:2, r:"C is **carditis**. (Sec. XVII)"},
      {q:"What does the E in CASES stand for?", lvl:1, opts:["Endocarditis of the mitral and aortic valves", "Erythema marginatum", "Embolization of a fragment of the vegetation", "Eosinophilia seen in hypersensitivity myocarditis"], a:1, r:"E is **erythema marginatum**. (Sec. XVII)"},
      {q:"What does the R in the FRAP mnemonic stand for?", lvl:1, opts:["Rheumatic nodules under the skin over bony prominences", "Raised C-reactive protein or erythrocyte sedimentation rate", "Regurgitation of blood through the incompetent valve", "Rupture of the chordae tendineae supporting the leaflet"], a:1, r:"R is **raised CRP or ESR**. {OT} (Sec. XVII)"},
      {q:"What does the P in FRAP stand for?", lvl:1, opts:["Polyarthritis affecting the large joints in turn", "Pericarditis with a friction rub on auscultation", "Pharyngitis caused by the group A streptococcus", "Prolonged PR interval"], a:3, r:"P is **prolonged PR interval**. {OT} (Sec. XVII)"},
      {q:"What distinguishes arthralgia from arthritis?", lvl:1, opts:["Arthralgia affects only the small joints of the hands", "Arthralgia is pain alone, while arthritis adds swelling, warmth and redness", "Arthritis is painless whereas arthralgia is painful", "There is no difference at all, since the two words are used interchangeably"], a:1, r:"Arthralgia is a **symptom**, arthritis adds visible **signs**. (Sec. XVII)"},
      {q:"Which serologic evidence satisfies the Jones criteria?", lvl:1, opts:["A positive anti-DNase or anti-streptolysin O titre", "A positive rheumatoid factor on serum testing", "A rising transthyretin level in a patient over seventy years of age", "Detection of Coxsackie B genome in the myocardium"], a:0, r:"**Anti-DNase or anti-streptolysin O**. (Sec. XVII)"},
      {q:"In a high-risk population, what is needed to diagnose initial acute rheumatic fever?", lvl:1, opts:["Three minor manifestations alone in every case", "Five minor criteria as in the Duke system", "Two major, or one major plus two minor manifestations", "A positive blood culture drawn at two separate peripheral sites"], a:2, r:"**2 major**, or **1 major plus 2 minor**. (Sec. XVII)"},
      {q:"What extra option exists for diagnosing recurrent acute rheumatic fever?", lvl:1, opts:["A single major manifestation alone", "Three minor manifestations alone", "Echocardiography alone in anyone over twenty", "A throat swab culture alone with no manifestations"], a:1, r:"Recurrence may also be diagnosed on **3 minor** manifestations. (Sec. XVII)"},
      {q:"How long after streptococcal infection does acute rheumatic fever usually develop?", lvl:1, opts:["Within twenty-four hours of the sore throat", "Ten to twenty years, as in Chagas disease", "Ten days to six weeks", "Five months postpartum, as in peripartum disease"], a:2, r:"**10 days to 6 weeks**. (Sec. XVIII)"},
      {q:"Which age group is usually involved in acute rheumatic fever?", lvl:1, opts:["Twenty to fifty years of age", "Seventy years of age and older, as in senile cardiac amyloidosis", "Five to fifteen years of age, as in rheumatic fever", "The first six months of life"], a:2, r:"`5 to 15 years` of age. (Sec. XVIII)"},
      {q:"Which are the most predominant manifestations of acute rheumatic fever?", lvl:1, opts:["Carditis and arthritis", "Subcutaneous nodules and erythema marginatum", "Sydenham chorea and prolonged PR interval", "Fever and a raised sedimentation rate alone"], a:0, r:"**Carditis and arthritis**. (Sec. XVIII)"},
      {q:"Why is secondary prophylaxis given after rheumatic fever?", lvl:1, opts:["Because there is increased vulnerability to reactivation after an attack", "Because the organism persists in the valve for life", "Because the antibiotics given dissolve the fibrotic valve lesions already formed", "Because it prevents the development of Aschoff bodies"], a:0, r:"**Increased vulnerability to reactivation**, and valve damage is cumulative. {OT} (Sec. XVIII)"},
      {q:"How is valvular damage in rheumatic disease described?", lvl:1, opts:["Fully reversible once the streptococcus is eradicated", "Confined to a single attack with no further risk", "Limited to the right-sided valves in most patients", "Cumulative, since it adds up and does not go away"], a:3, r:"Damage is **cumulative**. {OT} (Sec. XVIII)"},
      {q:"When do the clinical manifestations of rheumatic heart disease appear?", lvl:1, opts:["Within the first forty-eight hours of the sore throat", "Only during a second attack of acute rheumatic fever", "Only after the fifth decade in every patient", "Years or even decades after the initial episode"], a:3, r:"**Years or even decades** later. (Sec. XVIII)"},
      {q:"What is infective endocarditis?", lvl:1, opts:["Sterile thrombus deposition on normal valves in malignancy", "Microbial infection of heart valves or mural endocardium with vegetations", "An immune cross-reaction between bacterial and cardiac antigens", "Extracellular deposition of beta-pleated protein fibrils"], a:1, r:"**Microbial infection** leading to vegetations. (Sec. XIX)"},
      {q:"What are the vegetations of infective endocarditis composed of?", lvl:1, opts:["Amyloid fibrils in a beta-pleated configuration", "Collections of lymphocytes and plasma cells only", "Hydroxyapatite crystals heaped on the cusp", "Fibrin, microorganisms and abscesses"], a:3, r:"**Fibrin, microorganisms and abscesses**, with thrombotic debris. (Sec. XIX)"},
      {q:"Which organism typifies acute infective endocarditis?", lvl:1, opts:["Staphylococcus aureus", "Streptococcus viridans, the subacute organism", "Trypanosoma cruzi acquired in South America", "Candida species in an immunocompetent host"], a:0, r:"A **highly virulent** organism such as **Staphylococcus aureus**. (Sec. XIX)"},
      {q:"What kind of valve does acute infective endocarditis infect?", lvl:1, opts:["A valve already deformed by rheumatic disease", "A previously normal heart valve", "Only a prosthetic valve implanted within two months", "Only a valve with pre-existing myxomatous change"], a:1, r:"A **previously normal** valve. (Sec. XIX)"},
      {q:"Which organism typifies subacute infective endocarditis?", lvl:1, opts:["Staphylococcus aureus, the acute organism", "Corynebacterium diphtheriae causing myocarditis", "Borrelia burgdorferi causing Lyme disease", "Viridans streptococci"], a:3, r:"Organisms of **lower virulence**, for example viridans streptococci. (Sec. XIX)"},
      {q:"How is acute infective endocarditis usually cured?", lvl:1, opts:["By antibiotics alone over a protracted course", "By anticoagulation to dissolve the vegetation", "It resolves spontaneously once the fever subsides", "Usually by surgery, since antibiotics alone are difficult"], a:3, r:"**Difficult to cure with antibiotics alone**, usually requires surgery. (Sec. XIX)"},
      {q:"Which organism is the most common cause of infective endocarditis overall?", lvl:1, opts:["Staphylococcus aureus", "Streptococcus viridans on damaged native valves", "Enterococci from the gastrointestinal tract", "The HACEK group of oral commensals"], a:0, r:"**Staphylococcus aureus** is most common overall. (Sec. XX)"},
      {q:"Which organism is the major offender among intravenous drug users?", lvl:1, opts:["Streptococcus viridans from the oral cavity", "Staphylococcus aureus", "Candida species from a contaminated solution", "Haemophilus species from the HACEK group"], a:1, r:"**Staphylococcus aureus**. (Sec. XX)"},
      {q:"Streptococcus viridans causes what proportion of native damaged valve endocarditis?", lvl:1, opts:["Ten per cent, which is the culture-negative figure", "Ninety-eight per cent, which is its cure rate", "Fifty to sixty per cent", "Five per cent in all reported series"], a:2, r:"`50% to 60%` of cases. (Sec. XX)"},
      {q:"What does the C in HACEK stand for?", lvl:1, opts:["Candida, which is a fungus rather than a bacterium", "Corynebacterium, the cause of diphtheria", "Coxsackievirus, a leading cause of myocarditis", "Cardiobacterium"], a:3, r:"C is **Cardiobacterium**, an oral commensal. (Sec. XX)"},
      {q:"Which organisms cause prosthetic valve endocarditis in the first one to two months?", lvl:1, opts:["Streptococci and Staphylococcus aureus, the later pattern", "Enterococci and gram-negative bacilli exclusively", "Staphylococcus aureus and Staphylococcus epidermidis", "Fungi alone, since bacteria cannot colonize prostheses"], a:2, r:"S. aureus and S. epidermidis in the first `1 to 2 months`. (Sec. XX)"},
      {q:"Which organisms cause prosthetic valve infections a year or more after surgery?", lvl:1, opts:["Staphylococcus aureus and Staphylococcus epidermidis only", "Trypanosoma cruzi carried by the reduviid bug", "Streptococci and Staphylococcus aureus", "Trichinella spiralis acquired from undercooked meat"], a:2, r:"**Streptococci and Staphylococcus aureus**. (Sec. XX)"},
      {q:"What proportion of endocarditis is culture negative?", lvl:1, opts:["About fifty per cent of all cases reported", "About ten per cent", "About ninety per cent in untreated patients", "Under one per cent in modern laboratories"], a:1, r:"About `10%` with no organism isolated from blood. (Sec. XX)"},
      {q:"Which is a reason for culture-negative endocarditis?", lvl:1, opts:["The organism is always a virus rather than a bacterium", "Blood cultures are never drawn during febrile episodes", "Organisms embedded deep in the vegetation are not released", "The valve is normal and therefore cannot be infected"], a:2, r:"Prior antibiotics, difficulty isolating the agent, and **deeply embedded organisms**. (Sec. XX)"},
      {q:"What is the major factor predisposing to endocarditis?", lvl:1, opts:["A hypercoagulable state from underlying malignancy", "Immune complex deposition on the valve surface", "Extracellular deposition of transthyretin fibrils", "Microorganism seeding into the bloodstream"], a:3, r:"**Bacteremia or fungemia**. (Sec. XX)"},
      {q:"Which is a named source of bacteremia in endocarditis?", lvl:1, opts:["Trivial breaks in the epithelial barriers of gut, mouth or skin", "Inhalation of spores from contaminated air conditioning", "Ingestion of undercooked pork carrying Trichinella", "Transplacental passage from an infected mother"], a:0, r:"Dental or surgical procedures, shared needles, and trivial epithelial breaks. (Sec. XX)"},
      {q:"What is the hallmark of infective endocarditis?", lvl:1, opts:["Friable bulky destructive vegetations on the heart valves", "Aschoff bodies within the myocardial interstitium", "Biatrial dilation with normal-sized ventricles", "Myofiber disarray with extreme myocyte hypertrophy"], a:0, r:"**Vegetations of the heart valves**, friable and bulky. (Sec. XXI)"},
      {q:"Which valves are the most common sites of infective endocarditis?", lvl:1, opts:["The tricuspid and pulmonary valves in most patients", "The pulmonary valve alone in nearly every case", "The aortic and mitral valves", "Only prosthetic valves, never native ones"], a:2, r:"**Aortic and mitral valves**. (Sec. XXI)"},
      {q:"In whom are right-sided valves involved in endocarditis?", lvl:1, opts:["Intravenous drug users", "Patients with systemic lupus erythematosus", "Patients over seventy with wild-type transthyretin deposits", "Pregnant women in the last month of gestation"], a:0, r:"**Intravenous drug users**. (Sec. XXI)"},
      {q:"What is a ring abscess?", lvl:1, opts:["An abscess formed when a vegetation erodes into the myocardium", "A circular retinal hemorrhage with a pale centre", "A ring of calcium around the mitral annulus", "A fibrous plaque on the endocardium of the septum"], a:0, r:"The vegetation erodes into the underlying myocardium. (Sec. XXI)"},
      {q:"What do embolic fragments from an infected vegetation contain?", lvl:1, opts:["Only sterile fibrin with no viable organisms", "Amyloid fibrils that stain with Congo red", "Calcified debris from the valvular annulus", "Virulent organisms, which seed abscesses where they lodge"], a:3, r:"They contain **virulent organisms**, giving septic infarcts or mycotic aneurysms. (Sec. XXI)"},
      {q:"What is the most consistent sign of infective endocarditis?", lvl:1, opts:["A palpable thrill over the precordium", "Fever", "Splinter hemorrhages under the nails", "Prolongation of the PR interval on the tracing"], a:1, r:"**Fever** is the most consistent sign. (Sec. XXII)"},
      {q:"How many criteria are needed for a clinical diagnosis under the modified Duke system?", lvl:1, opts:["Two major manifestations in every case without exception", "Two major, or one major and three minor, or five minor", "One major plus two minor, as in the Jones criteria", "Three minor criteria alone in a high-risk population"], a:1, r:"**2 major**, 1 major and 3 minor, or **5 minor**. (Sec. XXII)"},
      {q:"Which is a major criterion in the modified Duke system?", lvl:1, opts:["Fever recorded on more than one occasion", "Intravenous drug use as a predisposing factor", "Glomerulonephritis found on renal biopsy", "New valvular regurgitation on examination"], a:3, r:"**New valvular regurgitation** is a major criterion. (Sec. XXII)"},
      {q:"Which sign is painless and found on the palms and soles?", lvl:1, opts:["Janeway lesions", "Osler nodes, which are tender and in the finger pulp", "Roth spots, which are seen in the retina", "Splinter hemorrhages, which lie under the nail"], a:0, r:"**Janeway lesions** are macular, non-tender and embolic. (Sec. XXII)"},
      {q:"Which sign is tender and found in the pulp of the digits?", lvl:1, opts:["Janeway lesions, which are painless and on the palms", "Roth spots, which are retinal hemorrhages", "Osler nodes", "Erythema marginatum, which is a rheumatic sign"], a:2, r:"**Osler nodes** are small, tender subcutaneous nodules. (Sec. XXII)"},
      {q:"What are Roth spots?", lvl:1, opts:["Tender subcutaneous nodules in the pulp of the fingers", "Oval retinal hemorrhages with pale centres", "Painless macules on the palms and soles", "Whitish-yellow subendocardial plaques"], a:1, r:"**Oval retinal hemorrhages with pale centres**. (Sec. XXII)"},
      {q:"How long do Osler nodes persist?", lvl:1, opts:["Weeks to months in untreated patients", "Permanently once they have appeared", "Hours to several days", "Only during the febrile spike itself"], a:2, r:"**Hours to several days**. (Sec. XXII)"},
      {q:"Which renal complication follows infective endocarditis?", lvl:1, opts:["Glomerulonephritis from antigen-antibody complex deposition", "Acute tubular necrosis from direct bacterial invasion", "Renal cell carcinoma arising in the proximal tubule", "Polycystic change in both kidneys over time"], a:0, r:"**Glomerular antigen-antibody complex deposition** causing glomerulonephritis. (Sec. XXIII)"},
      {q:"What is the cure rate for endocarditis due to low-virulence organisms?", lvl:1, opts:["Sixty to ninety per cent, the figure for enterococci", "Ninety-eight per cent", "Fifty per cent, with the remainder dying", "Ten per cent, which is the culture-negative rate"], a:1, r:"`98%` for low-virulence organisms such as S. viridans. (Sec. XXIII)"},
      {q:"What is the cure rate for enterococcal and staphylococcal endocarditis?", lvl:1, opts:["Ninety-eight per cent, the low-virulence figure", "Sixty to ninety per cent", "Fifty per cent mortality, the fungal figure", "Under ten per cent in all reported series"], a:1, r:"`60% to 90%`. (Sec. XXIII)"},
      {q:"What proportion of patients with gram-negative or fungal endocarditis die?", lvl:1, opts:["Two per cent, the complement of the cure rate", "Ten per cent, which is the culture-negative rate", "Fifty per cent", "Ninety per cent in every reported series"], a:2, r:"`50%` of the patients die. (Sec. XXIII)"},
      {q:"How long must antibiotic therapy for endocarditis continue?", lvl:1, opts:["Ten days, as for streptococcal pharyngitis", "Six weeks or more", "Two years, matching the survival after heart failure", "Until the next prosthetic valve is implanted"], a:1, r:"**Six weeks or more**, with or without valve replacement. (Sec. XXIII)"},
      {q:"What was nonbacterial thrombotic endocarditis previously called?", lvl:1, opts:["Libman-Sacks endocarditis of lupus", "Marantic endocarditis", "Subacute bacterial endocarditis", "Rheumatic verrucous endocarditis"], a:1, r:"**Marantic endocarditis**, from the root of marasmus. (Sec. XXIV)"},
      {q:"In which patients is nonbacterial thrombotic endocarditis seen?", lvl:1, opts:["Patients with systemic lupus erythematosus only", "Children aged five to fifteen with sore throats", "Intravenous drug users with right-sided disease", "Patients with cancer or sepsis"], a:3, r:"Patients with **cancer or sepsis**, relating to malnutrition. (Sec. XXIV)"},
      {q:"How large are the thrombi of nonbacterial thrombotic endocarditis?", lvl:1, opts:["One to five millimetres", "One to two millimetres, the size of verrucae", "One to four millimetres, the Libman-Sacks size", "Two to three centimetres in most specimens"], a:0, r:"`1 to 5 mm` sterile thrombi. (Sec. XXIV)"},
      {q:"What is the histologic description of these vegetations?", lvl:1, opts:["Densely infiltrated by neutrophils and organisms", "Composed of caseating granulomas containing multinucleate giant cells", "Mineralized with hydroxyapatite throughout", "Bland and loosely attached to the underlying valve"], a:3, r:"**Bland** and **loosely attached**. (Sec. XXIV)"},
      {q:"Do the vegetations of nonbacterial thrombotic endocarditis cause inflammation?", lvl:1, opts:["Yes, they cause a brisk neutrophilic infiltrate", "Yes, they provoke granuloma formation on the leaflet", "Yes, they cause fibrinoid necrosis of the cusp", "No, they are non-destructive and elicit no inflammatory reaction"], a:3, r:"They are **non-destructive** and provoke no inflammatory reaction. (Sec. XXIV)"},
      {q:"Is valvular damage a prerequisite for nonbacterial thrombotic endocarditis?", lvl:1, opts:["Yes, the valve must first be deformed by rheumatic disease", "Yes, a prosthetic valve is always required", "Yes, a bicuspid aortic valve must be present", "No, the valve may be entirely normal"], a:3, r:"**Valvular damage is not a prerequisite**. (Sec. XXIV)"},
      {q:"What is the usual precursor of nonbacterial thrombotic endocarditis?", lvl:1, opts:["A preceding group A streptococcal pharyngitis", "Chronic pressure overload of the left ventricle", "A gain-of-function sarcomere protein mutation", "A hypercoagulable state"], a:3, r:"**Hypercoagulable states** are the usual precursor. (Sec. XXIV)"},
      {q:"Which malignancy is particularly associated with it?", lvl:1, opts:["Squamous carcinoma of the oesophagus", "Classical Hodgkin lymphoma of the mediastinum", "Mucinous adenocarcinoma", "Papillary carcinoma of the thyroid gland"], a:2, r:"Particularly **mucinous adenocarcinomas**. (Sec. XXIV)"},
      {q:"Which procoagulant factors do hyperestrogenic states upregulate?", lvl:1, opts:["Protein C, protein S and antithrombin III", "Plasminogen and tissue plasminogen activator, the fibrinolytic proteins", "Fibrinogen, factor VII, factor X and von Willebrand factor", "Factor V Leiden and prothrombin 20210A"], a:2, r:"Fibrinogen, factors VII and X, and von Willebrand factor. (Sec. XXIV)"},
      {q:"What is the valvular lesion of systemic lupus erythematosus called?", lvl:1, opts:["Marantic endocarditis of malignancy", "Libman-Sacks endocarditis", "Rheumatic verrucous endocarditis", "Acute infective endocarditis of a normal valve"], a:1, r:"**Libman-Sacks endocarditis**. (Sec. XXV)"},
      {q:"How large are Libman-Sacks vegetations?", lvl:1, opts:["One to two millimetres, the size of verrucae", "One to five millimetres, the marantic size", "One to four millimetres", "Over one centimetre in most specimens"], a:2, r:"`1 to 4 mm` sterile vegetations. (Sec. XXV)"},
      {q:"By what mechanism do Libman-Sacks vegetations develop?", lvl:1, opts:["Direct microbial colonization of the leaflet", "Hydroxyapatite deposition after repeated wear", "Immune complex deposition with complement activation", "Extracellular accumulation of wild-type transthyretin fibrils"], a:2, r:"**Immune complex deposition**, with recruitment of Fc-receptor-bearing cells. (Sec. XXV)"},
      {q:"Where can Libman-Sacks vegetations occur?", lvl:1, opts:["Only along the line of closure of the mitral valve", "Only on the outflow surface of the aortic cusps", "Only on prosthetic material after valve replacement", "Anywhere on the valve, the chordae, or the endocardium"], a:3, r:"**Anywhere** on either surface, the chordae, or the atrial or ventricular endocardium. (Sec. XXV)"},
      {q:"What does persistent injury in Libman-Sacks endocarditis lead to?", lvl:1, opts:["Valvular scarring and leaflet fusion", "Complete resolution with no residual damage", "Calcification of the whole mitral annulus", "Replacement of the myocardium by fat and fibrosis"], a:0, r:"**Valvular scarring and leaflet fusion**. (Sec. XXV)"},
      {q:"What does cardiomyopathy mean?", lvl:1, opts:["Any disease that enlarges the heart on a chest film", "Infection of the heart valves or mural endocardium with vegetations", "Cardiac disease due to intrinsic myocardial dysfunction", "Narrowing of the epicardial coronary arteries"], a:2, r:"Heart muscle disease from **intrinsic myocardial dysfunction**. (Sec. XXVI)"},
      {q:"What is a secondary cardiomyopathy?", lvl:1, opts:["The cardiac manifestation of a systemic disorder", "A cardiomyopathy confined entirely to the myocardium", "A cardiomyopathy whose cause is wholly unknown", "Any cardiomyopathy appearing after valve replacement"], a:0, r:"The **cardiac manifestation of a systemic disorder**. (Sec. XXVI)"},
      {q:"Why are most cardiomyopathies idiopathic?", lvl:1, opts:["Because the biopsy technique is too insensitive to show a cause", "Because genetic testing is not available for any of them", "Because hypertensive, valvular and congenital causes are excluded first", "Because the heart is too damaged by the time of diagnosis"], a:2, r:"The definition excludes dysfunction secondary to those diseases. (Sec. XXVI)"},
      {q:"Which cardiomyopathy is the most common?", lvl:1, opts:["Dilated cardiomyopathy", "Hypertrophic cardiomyopathy in young athletes", "Restrictive cardiomyopathy from amyloidosis", "Arrhythmogenic right ventricular cardiomyopathy"], a:0, r:"**Dilated** is the most common. (Sec. XXVI)"},
      {q:"Which cardiomyopathy is the least common?", lvl:1, opts:["Dilated cardiomyopathy with systolic dysfunction", "Hypertrophic cardiomyopathy with septal hypertrophy", "Peripartum cardiomyopathy in late pregnancy", "Restrictive cardiomyopathy"], a:3, r:"**Restrictive** is the least common. (Sec. XXVI)"},
      {q:"Which cardiomyopathy has systolic dysfunction?", lvl:1, opts:["Hypertrophic cardiomyopathy with a small stiff chamber", "Restrictive cardiomyopathy with biatrial dilation", "All three equally share systolic dysfunction", "Dilated cardiomyopathy"], a:3, r:"**Dilated cardiomyopathy** alone. {MK} (Sec. XXVI)"},
      {q:"What proportion of dilated cardiomyopathy is probably familial?", lvl:1, opts:["About fifty per cent", "About ten per cent of all reported cases", "About ninety per cent in every population", "Under one per cent, making it a sporadic disease"], a:0, r:"Roughly `50%` of cases. (Sec. XXVII)"},
      {q:"Which gene carries the key truncation mutations in dilated cardiomyopathy?", lvl:1, opts:["TTN, the titin gene", "MYH7, the beta-myosin heavy chain gene", "TBX1, deleted in DiGeorge syndrome", "NOTCH1, mutated in bicuspid aortic valve"], a:0, r:"**Truncation mutations in TTN**. (Sec. XXVII)"},
      {q:"Which inheritance pattern affects the pediatric population in dilated cardiomyopathy?", lvl:1, opts:["X-linked inheritance affecting dystrophin", "Mitochondrial inheritance, with defects in oxidative phosphorylation", "Autosomal recessive inheritance of fatty acid oxidation enzymes", "Autosomal dominant inheritance of titin truncation"], a:1, r:"**Mitochondrial defects** in oxidative phosphorylation. (Sec. XXVII)"},
      {q:"Which proteins do X-linked forms of dilated cardiomyopathy affect?", lvl:1, opts:["Transthyretin, as in senile cardiac amyloidosis", "Plakoglobin, as in Naxos syndrome", "Alpha-tropomyosin, as in hypertrophic disease", "Dystrophin, as in Duchenne and Becker muscular dystrophies"], a:3, r:"Mutations affecting **dystrophin**. (Sec. XXVII)"},
      {q:"Which virus is detected in the myocardium of some dilated cardiomyopathy patients?", lvl:1, opts:["Human papillomavirus of the high-risk types", "Epstein-Barr virus in its latent form", "Coxsackie B", "Hepatitis B virus with surface antigenaemia"], a:2, r:"Genetic fingerprints of **Coxsackie B** and other viruses. (Sec. XXVII)"},
      {q:"Which deficiency links alcohol to beriberi heart disease?", lvl:1, opts:["Vitamin B12 deficiency with megaloblastic change", "Iron deficiency with a hypochromic anaemia", "Thiamine deficiency", "Folate deficiency in early pregnancy"], a:2, r:"**Thiamine deficiency**, giving beriberi heart disease. (Sec. XXVII)"},
      {q:"Which metal is named as a cause of dilated cardiomyopathy?", lvl:1, opts:["Lead absorbed from old household paint", "Mercury from contaminated predatory fish", "Aluminium from dialysis fluid", "Cobalt"], a:3, r:"**Cobalt** and chemotherapy drugs. (Sec. XXVII)"},
      {q:"How late after delivery can peripartum cardiomyopathy occur?", lvl:1, opts:["Up to five months postpartum", "Up to forty-eight hours after delivery only", "Up to two years after the pregnancy ends", "Only before delivery, never afterwards"], a:0, r:"Late in pregnancy up to `5 months` postpartum. (Sec. XXVII)"},
      {q:"What mediates the injury in peripartum cardiomyopathy?", lvl:1, opts:["Elevated antiangiogenic molecules causing functional ischemic injury", "Direct viral cytopathic effect on the myocyte", "Antibody cross-reaction with cardiac M protein", "Extracellular deposition of insoluble beta-pleated protein fibrils"], a:0, r:"**Elevated antiangiogenic molecules** cause functional ischemic injury. (Sec. XXVII)"},
      {q:"What are the two causes of cardiac iron overload?", lvl:1, opts:["Hereditary hemochromatosis and excessive red cell transfusions", "Dietary excess and alcohol consumption together", "Chronic kidney disease and dialysis fluid contamination", "Pregnancy and the volume overload it causes"], a:0, r:"**Hereditary hemochromatosis** or excessive transfusions. (Sec. XXVII)"},
      {q:"What is the most common cardiac manifestation of iron overload?", lvl:1, opts:["Hypertrophic cardiomyopathy with septal thickening", "Restrictive cardiomyopathy with biatrial dilation", "Infective endocarditis of the aortic valve", "Dilated cardiomyopathy"], a:3, r:"**Dilated cardiomyopathy** is the most common manifestation. (Sec. XXVII)"},
      {q:"How does iron injure the myocardium?", lvl:1, opts:["By depositing as insoluble beta-pleated sheets throughout the interstitium", "By provoking an antibody-mediated cytotoxic reaction", "By interfering with metal-dependent enzymes and producing reactive oxygen species", "By blocking the epicardial coronary arteries"], a:2, r:"Enzyme interference and **iron-mediated production of reactive oxygen species**. (Sec. XXVII)"},
      {q:"Which endocrine tumour is named under supraphysiologic stress?", lvl:1, opts:["Papillary thyroid carcinoma with nodal spread", "Insulinoma causing recurrent hypoglycaemia", "Pituitary adenoma secreting growth hormone", "Pheochromocytoma, with excess circulating catecholamines"], a:3, r:"**Pheochromocytoma** patients, with excess catecholamines. (Sec. XXVII)"},
      {q:"What is the other name for Takotsubo cardiomyopathy?", lvl:1, opts:["Naxos syndrome with palmar hyperkeratosis", "Beriberi heart disease from thiamine deficiency", "Senile cardiac amyloidosis of the elderly", "Broken heart syndrome"], a:3, r:"**Broken heart syndrome**. (Sec. XXVII)"},
      {q:"Which part of the ventricle is most often affected in Takotsubo cardiomyopathy?", lvl:1, opts:["The interventricular septum below the aortic valve", "The right ventricular free wall", "The left ventricular apex", "The posterior wall near the mitral annulus"], a:2, r:"The **left ventricular apex**. (Sec. XXVII)"},
      {q:"How heavy is the heart in dilated cardiomyopathy?", lvl:1, opts:["Often two to three times normal weight", "Exactly normal weight in every specimen", "About half the normal weight from myocyte loss", "Over ten times the normal weight"], a:0, r:"Often **two to three times normal**, enlarged and flabby. (Sec. XXVIII)"},
      {q:"Why do mural thrombi form in dilated cardiomyopathy?", lvl:1, opts:["Because the endocardium is colonized by organisms", "Because estrogen upregulates the procoagulant factors", "Because amyloid deposits roughen the whole endocardial surface", "Because of stasis of blood in poorly contractile chambers"], a:3, r:"**Stasis** in poorly contractile chambers. (Sec. XXVIII)"},
      {q:"What must be absent for a diagnosis of dilated cardiomyopathy?", lvl:1, opts:["Any evidence of myocyte hypertrophy on histology", "Primary valvular abnormality and significant coronary narrowing", "Any family history of cardiac disease at all", "Any degree of chamber dilation on echocardiography"], a:1, r:"No **primary valvular alteration** and coronaries free of significant narrowing. (Sec. XXVIII)"},
      {q:"What is functional regurgitation?", lvl:1, opts:["Regurgitation caused by a perforated leaflet", "Regurgitation from fusion of the commissures", "Regurgitation caused by heavy annular calcification", "Regurgitation resulting from ventricular chamber dilation"], a:3, r:"It results from **chamber dilation** stretching the annulus. (Sec. XXVIII)"},
      {q:"What does Masson trichrome highlight in dilated cardiomyopathy?", lvl:1, opts:["Amyloid, shown as apple green under polarized light", "Iron, shown as blue granules within the myocytes", "Glycogen, shown as magenta within the sarcoplasm", "Collagen, shown as blue, marking interstitial fibrosis"], a:3, r:"Collagen is blue, marking interstitial fibrosis. (Sec. XXVIII)"},
      {q:"What are the bizarre hyperchromatic nuclei of dilated cardiomyopathy likened to?", lvl:1, opts:["Caterpillars crawling along the fibre", "Ninja stars", "Owl eyes seen in Hodgkin lymphoma", "Spider cells seen in cardiac rhabdomyoma"], a:1, r:"**Ninja stars**, seen with titin-truncating mutations. {BK} (Sec. XXVIII)"},
      {q:"What is the ejection fraction in end-stage dilated cardiomyopathy?", lvl:1, opts:["Fifty to seventy per cent, which is normal", "Over eighty per cent from hypercontractility", "Less than twenty-five per cent", "Exactly forty per cent in every patient"], a:2, r:"Under `25%`, against a normal of `50% to 70%`. {BK} (Sec. XXIX)"},
      {q:"In which age range is dilated cardiomyopathy most common?", lvl:1, opts:["Five to fifteen years of age, as in rheumatic fever", "Seventy years and older, as in cardiac amyloidosis", "Twenty to fifty years of age", "The first year of life in almost every case"], a:2, r:"Most common between `20 and 50 years`. (Sec. XXIX)"},
      {q:"What is the mortality of dilated cardiomyopathy?", lvl:1, opts:["Ten to fifty per cent", "Ninety-eight per cent, which is a cure rate", "Under one per cent with modern treatment", "Exactly fifty per cent in every series"], a:0, r:"Mortality is high, `10% to 50%`. (Sec. XXIX)"},
      {q:"How is arrhythmogenic right ventricular cardiomyopathy inherited?", lvl:1, opts:["Autosomal dominant", "Autosomal recessive through fatty acid oxidation enzymes", "X-linked through the dystrophin gene", "Mitochondrial through oxidative phosphorylation defects"], a:0, r:"**Autosomal dominant**. (Sec. XXX)"},
      {q:"What replaces the right ventricular myocytes in that disease?", lvl:1, opts:["Amyloid fibrils forming beta-pleated sheets", "Collections of lymphocytes and eosinophils", "Fat and fibrosis, giving near-transmural replacement", "Heaped hydroxyapatite along the endocardium"], a:2, r:"**Fatty infiltration** and fibrosis replace lost myocytes. {BK} (Sec. XXX)"},
      {q:"What is Naxos syndrome?", lvl:1, opts:["Hypertrophic cardiomyopathy with subaortic septal thickening", "Restrictive cardiomyopathy from wild-type transthyretin", "Arrhythmogenic cardiomyopathy with plantar and palmar hyperkeratosis", "Dilated cardiomyopathy following a viral myocarditis"], a:2, r:"**Arrhythmogenic cardiomyopathy** with hyperkeratosis, from plakoglobin mutations. (Sec. XXX)"},
      {q:"Which gene is mutated in Naxos syndrome?", lvl:1, opts:["Plakoglobin", "Titin, truncated in dilated cardiomyopathy", "Transthyretin, deposited in cardiac amyloidosis", "Fibrillin, mutated in Marfan syndrome"], a:0, r:"**Plakoglobin**, a desmosome protein. (Sec. XXX)"},
      {q:"What kind of dysfunction does hypertrophic cardiomyopathy cause?", lvl:1, opts:["Diastolic dysfunction, since the small stiff chamber cannot fill", "Systolic dysfunction, since the muscle cannot contract", "Neither, since the ejection fraction is preserved", "Both equally from the earliest stage of disease"], a:0, r:"**Diastolic dysfunction** from a poorly compliant ventricle. (Sec. XXXI)"},
      {q:"How is hypertrophic cardiomyopathy diagnosed?", lvl:1, opts:["By excluding all other causes of left ventricular hypertrophy", "By a single positive genetic test with no imaging", "By endomyocardial biopsy showing Aschoff bodies", "By blood culture growing a low-virulence organism"], a:0, r:"All other causes must first be excluded. (Sec. XXXI)"},
      {q:"Which deposition disease must be differentiated from hypertrophic cardiomyopathy?", lvl:1, opts:["Wilson disease with hepatic copper accumulation", "Gaucher disease with splenic infiltration", "Cystinosis with renal tubular damage", "Fabry disease"], a:3, r:"**Amyloidosis** and **Fabry disease**. (Sec. XXXI)"},
      {q:"How is hypertrophic cardiomyopathy inherited?", lvl:1, opts:["Autosomal recessive with complete penetrance", "X-linked recessive affecting males only", "Autosomal dominant with variable penetrance", "Mitochondrial, passed from the mother alone"], a:2, r:"**Autosomal dominant but with variable penetrance**. (Sec. XXXI)"},
      {q:"Which protein is encoded by MYH7?", lvl:1, opts:["Myosin-binding protein C", "Cardiac troponin T of the thin filament", "Beta-myosin heavy chain", "Alpha-tropomyosin of the thin filament"], a:2, r:"**Beta-myosin heavy chain**, that is beta-MHC. (Sec. XXXI)"},
      {q:"What is the direction of the sarcomere defect in hypertrophic cardiomyopathy?", lvl:1, opts:["Gain-of-function, giving hypercontractility", "Loss-of-function, giving failure of force generation", "Neither, since the sarcomere is structurally normal", "A dominant negative effect on the nuclear envelope"], a:0, r:"**Gain-of-function**, leading to hypercontractility. (Sec. XXXI)"},
      {q:"What is the direction of the defect in dilated cardiomyopathy?", lvl:1, opts:["Gain-of-function, with hypercontractility of the sarcomere", "Loss-of-function, with a defect in force generation or transmission", "A purely inflammatory process with no genetic component", "Extracellular protein deposition between the fibres"], a:1, r:"**Loss-of-function**, a defect in force generation, transmission or signaling. (Sec. XXXI)"},
      {q:"What is the essential feature of hypertrophic cardiomyopathy?", lvl:1, opts:["Massive myocardial hypertrophy usually without ventricular dilation", "Dilation of all four chambers with a thin and flabby ventricular wall", "Biatrial dilation with normal-sized ventricles", "Replacement of the free wall by fat and fibrosis"], a:0, r:"Massive myocardial hypertrophy without ventricular dilation. (Sec. XXXII)"},
      {q:"What is asymmetric septal hypertrophy?", lvl:1, opts:["Equal thickening of the ventricular septum and of the free wall", "Thickening of the free wall with a thin septum", "Disproportionate thickening of the septum relative to the free wall", "Thinning of the septum with aneurysmal bulging"], a:2, r:"The septum is more thickened than the free wall. (Sec. XXXII)"},
      {q:"What gives the heart a banana-like configuration?", lvl:1, opts:["Dilation of the right atrium behind a stiff ventricle", "Replacement of the apex by a thin fibrous scar", "The ventricular free wall thickening and bulging outward", "Heaped calcification along the mitral annulus"], a:2, r:"The **free wall bulges out**, giving the banana shape. {HL} (Sec. XXXII)"},
      {q:"What is revealed when the anterior mitral leaflet is reflected away from the septum?", lvl:1, opts:["A ring abscess eroding into the myocardium", "A row of small warty vegetations", "A collection of amyloid staining with Congo red", "A fibrous endocardial plaque"], a:3, r:"A fibrous endocardial plaque, from repeated leaflet contact. {BK} (Sec. XXXII)"},
      {q:"Which histologic feature means the fibres branch instead of running in parallel?", lvl:1, opts:["Interstitial fibrosis between the cells", "Fibrotic narrowing of intramural arteries", "Myofiber disarray", "Massive cardiomyocyte hypertrophy"], a:2, r:"**Myofiber disarray**. (Sec. XXXII)"},
      {q:"What is stroke volume?", lvl:1, opts:["The volume of blood remaining after each contraction", "The fraction of the end-diastolic volume ejected", "The volume of blood pumped out of the heart with each beat", "The volume of blood in the atrium before systole"], a:2, r:"The volume of blood pumped out of the heart. {HL} (Sec. XXXIII)"},
      {q:"Why is stroke volume reduced in hypertrophic cardiomyopathy?", lvl:1, opts:["Because of impaired diastolic filling from a small, stiff chamber", "Because the sarcomeres cannot generate any force", "Because the aortic valve is heavily calcified", "Because the atria have dilated and lost their kick"], a:0, r:"**Impaired diastolic filling** from reduced chamber size and compliance. (Sec. XXXIII)"},
      {q:"What causes outflow obstruction in hypertrophic cardiomyopathy?", lvl:1, opts:["Heaped calcium on the outflow surface of the aortic cusps", "A vegetation occluding the aortic orifice", "The anterior mitral leaflet moving toward the septum during systole", "Fusion of the aortic commissures from rheumatic disease"], a:2, r:"The anterior mitral leaflet moves toward the septum in systole. {HL} (Sec. XXXIII)"},
      {q:"What murmur does that obstruction produce?", lvl:1, opts:["A mid-systolic click without a murmur", "A harsh systolic ejection murmur", "A continuous machinery-like murmur", "An early diastolic decrescendo murmur"], a:1, r:"A **harsh systolic ejection murmur**. (Sec. XXXIII)"},
      {q:"Why does focal myocardial ischemia occur in hypertrophic cardiomyopathy?", lvl:1, opts:["Atherosclerotic occlusion of the epicardial coronary arteries", "Embolization of a fragment of an infected vegetation", "Compression of the coronary ostia by a dilated aorta", "Massive hypertrophy, high chamber pressure and thick-walled arteries"], a:3, r:"Hypertrophy, high pressure and **thick-walled intramural arteries**. (Sec. XXXIII)"},
      {q:"What defines restrictive cardiomyopathy?", lvl:1, opts:["Progressive cardiac dilation with contractile dysfunction", "Massive hypertrophy without ventricular dilation", "A primary decrease in ventricular compliance with impaired filling", "Replacement of the right ventricular wall by fat"], a:2, r:"**Primary decrease in ventricular compliance**. (Sec. XXXIV)"},
      {q:"What is the state of systolic function in restrictive cardiomyopathy?", lvl:1, opts:["Usually unaffected", "Severely reduced below twenty-five per cent", "Increased by hypercontractility of the sarcomere", "Variable, depending on the atrial size"], a:0, r:"**Systolic function is usually unaffected**. {MK} (Sec. XXXIV)"},
      {q:"What is the one gross clue to restrictive cardiomyopathy?", lvl:1, opts:["Dilation of all four chambers with a thin and flabby ventricular wall", "A banana-shaped ventricular cavity", "Fatty replacement of the right ventricular free wall", "Biatrial dilation"], a:3, r:"**Biatrial dilation** in an otherwise unremarkable heart. (Sec. XXXIV)"},
      {q:"Which is not a named association of restrictive cardiomyopathy?", lvl:1, opts:["Amyloidosis and sarcoidosis of the myocardium", "Radiation-induced fibrosis after thoracic treatment", "Metastatic tumours infiltrating the ventricle", "Group A streptococcal pharyngitis in childhood"], a:3, r:"Streptococcal pharyngitis causes rheumatic disease, not restrictive cardiomyopathy. (Sec. XXXIV)"},
      {q:"What structure do amyloid fibrils form?", lvl:1, opts:["Alpha-helical coiled coils of the sarcomere", "Insoluble beta-pleated sheets", "Triple helices of fibrillar collagen", "Crystalline arrays of hydroxyapatite"], a:1, r:"**Insoluble beta-pleated sheets**. (Sec. XXXV)"},
      {q:"What is senile cardiac amyloidosis?", lvl:1, opts:["Amyloidosis of the kidney in multiple myeloma", "Amyloid deposition limited to the valve leaflets", "Amyloid found only in patients under forty", "Amyloidosis mainly restricted to the heart in the aged"], a:3, r:"Amyloid **mainly restricted to the heart**, particularly in the aged. (Sec. XXXV)"},
      {q:"At what age does cardiac amyloidosis occur?", lvl:1, opts:["Five to fifteen years of age, as in rheumatic fever", "Twenty to fifty years of age", "In the first year of life", "Seventy years of age and older, as in senile cardiac amyloidosis"], a:3, r:"`70 years` and older. (Sec. XXXV)"},
      {q:"Which protein makes up the deposits of cardiac amyloidosis?", lvl:1, opts:["Immunoglobulin light chain from a plasma cell clone", "Serum amyloid A from chronic inflammation", "Wild-type transthyretin", "Beta-2 microglobulin from long-term dialysis"], a:2, r:"**Wild-type transthyretin**, abbreviated ATTRwt. (Sec. XXXV)"},
      {q:"What accelerates cardiac amyloidosis?", lvl:1, opts:["Hereditary transthyretin", "Hereditary hemochromatosis with iron deposition", "A preceding attack of acute rheumatic fever", "Chronic alcohol consumption over many years"], a:0, r:"**Hereditary transthyretin**, abbreviated hTTR. (Sec. XXXV)"},
      {q:"How is amyloid identified histologically?", lvl:1, opts:["Blue collagen fibres on a Masson trichrome stain", "Iron granules staining blue with Prussian blue", "Hyaline eosinophilic deposits staining with Congo red", "Glycogen staining magenta with the periodic acid Schiff method"], a:2, r:"**Congo red** staining, with apple green birefringence. (Sec. XXXV)"},
      {q:"What is myocarditis?", lvl:1, opts:["Myocardial injury from infectious organisms or a primary inflammatory process", "Intrinsic myocardial dysfunction with no inflammation", "Infection of the heart valves or mural endocardium with vegetations", "Extracellular accumulation of protein fibrils in the wall"], a:0, r:"Myocardial injury from infection or a primary inflammatory process. (Sec. XXXVI)"},
      {q:"Which viruses are the leading causes of myocarditis?", lvl:1, opts:["Influenza, which follows the enteroviruses", "Cytomegalovirus in immunocompetent adults", "Human immunodeficiency virus in all stages", "Coxsackie A and B"], a:3, r:"**Coxsackie A and B** lead, followed by echovirus and other enteroviruses. (Sec. XXXVI)"},
      {q:"By which two mechanisms do viruses injure the myocardium?", lvl:1, opts:["Calcification of the myocytes and subsequent rupture", "Deposition of amyloid and of hemosiderin together", "Gain-of-function mutation of the sarcomere proteins", "A direct cytopathic effect, or a destructive immune response"], a:3, r:"**Direct cytopathic effect** or a **destructive immune response**. (Sec. XXXVI)"},
      {q:"What is characteristic of the myocardial dysfunction in myocarditis?", lvl:1, opts:["It is exactly proportional to the number of dead myocytes on biopsy", "It is disproportionate to the extent of myocyte injury", "It appears only after complete recovery from infection", "It is confined to the right ventricle in every case"], a:1, r:"**Disproportionate to the extent of myocyte injury**. (Sec. XXXVI)"},
      {q:"Which organism causes Chagas disease?", lvl:1, opts:["Trichinella spiralis, the cause of trichinosis", "Toxoplasma gondii acquired from cat faeces", "Trypanosoma cruzi", "Borrelia burgdorferi transmitted by a tick"], a:2, r:"**Trypanosoma cruzi**, endemic in parts of South America. (Sec. XXXVI)"},
      {q:"Over what period does Chagas disease progress to cardiac insufficiency?", lvl:1, opts:["Ten to twenty years", "Ten days to six weeks after infection", "One to two months after valve implantation", "Within five months of delivery"], a:0, r:"`10 to 20 years`. (Sec. XXXVI)"},
      {q:"Which is the most common helminthic disease associated with myocarditis?", lvl:1, opts:["Chagas disease, caused by a protozoan", "Trichinosis, caused by Trichinella spiralis", "Toxoplasmosis, caused by a protozoan", "Lyme disease, caused by a spirochete"], a:1, r:"**Trichinella spiralis**, that is trichinosis. (Sec. XXXVI)"},
      {q:"Which bacterial cause of myocarditis is listed with Neisseria and Borrelia?", lvl:1, opts:["Corynebacterium diphtheriae", "Staphylococcus aureus from a shared needle", "Streptococcus viridans from the oral cavity", "Enterococcus from the gastrointestinal tract"], a:0, r:"**Corynebacterium diphtheriae**. (Sec. XXXVI)"},
      {q:"Which immune-mediated cause of myocarditis is a modern cancer therapy?", lvl:1, opts:["Methyldopa given for hypertension", "Sulfonamide antibiotics given for infection", "Immune checkpoint inhibitor therapies", "Transplant rejection after cardiac grafting"], a:2, r:"**Immune checkpoint inhibitor therapies**. (Sec. XXXVI)"},
      {q:"Which two causes of myocarditis are listed under unknown?", lvl:1, opts:["Postviral and poststreptococcal myocarditis", "Sarcoidosis and giant cell myocarditis", "Drug hypersensitivity and transplant rejection", "Chlamydiae and rickettsiae"], a:1, r:"**Sarcoidosis** and **giant cell myocarditis**. (Sec. XXXVI)"},
      {q:"What does an infectious myocarditic heart show grossly?", lvl:1, opts:["Heaped calcification of the outflow surfaces", "Small yellowish abscesses and patchy fibrosis", "Near-transmural fatty replacement of the right ventricular free wall", "A banana-like ventricular configuration"], a:1, r:"**Small yellowish abscesses** and **patchy fibrosis**. (Sec. XXXVII)"},
      {q:"Which histologic picture of myocarditis is the most common?", lvl:1, opts:["Hypersensitivity myocarditis with many eosinophils", "Giant cell myocarditis with multinucleate cells", "Chagas myocarditis with intracellular trypanosomes", "Lymphocytic myocarditis with a mononuclear infiltrate"], a:3, r:"**Lymphocytic myocarditis**, non-specific and most common. (Sec. XXXVII)"},
      {q:"Which cell in hypersensitivity myocarditis is described as the red one?", lvl:1, opts:["The lymphocyte with its dense round nucleus", "The macrophage with abundant cytoplasm", "The plasma cell with a clock-face nucleus", "The eosinophil"], a:3, r:"The **eosinophils**, alongside lymphocytes and macrophages. (Sec. XXXVII)"},
      {q:"Which cells accompany giant cell myocarditis?", lvl:1, opts:["Neutrophils alone with no other infiltrate", "Trypanosomes within enlarged myocytes", "Amyloid deposits in the interstitium", "Lymphocytes, eosinophils, plasma cells and macrophages"], a:3, r:"Lymphocytes, eosinophils, plasma cells and macrophages. (Sec. XXXVII)"},
      {q:"What is the usual outcome of symptomatic myocarditis?", lvl:1, opts:["Death from arrhythmia in nearly every patient", "Progression to hypertrophic cardiomyopathy", "Permanent valvular scarring with leaflet fusion", "Complete recovery most of the time"], a:3, r:"**Complete recovery** most of the time. (Sec. XXXVII)"},
      {q:"Which cardiomyopathy can myocarditis progress to?", lvl:1, opts:["Hypertrophic cardiomyopathy with myofiber disarray", "Restrictive cardiomyopathy from amyloid deposition", "Arrhythmogenic right ventricular cardiomyopathy", "Dilated cardiomyopathy"], a:3, r:"**Dilated cardiomyopathy**. (Sec. XXXVII)"}
    ]},
    {key:"exam2", label:"Application and Analysis", items:[
      {q:"A valve lesion produces concentric left ventricular hypertrophy. Which failure is it?", lvl:3, opts:["Insufficiency, because the regurgitant backflow creates volume overload", "Stenosis, because the obstruction creates pressure overload", "Either one, since both overloads thicken the wall equally", "Neither, since hypertrophy is unrelated to valve lesions"], a:1, r:"Pressure overload gives concentric hypertrophy, and pressure overload is the signature of **stenosis**. (Sec. III)"},
      {q:"A patient with a valve lesion has hemolysis on the blood film. Which lesion fits?", lvl:3, opts:["A stenotic valve, whose jet stream shears the red cells", "An incompetent valve, whose regurgitant backflow is slow and gentle", "A normal valve under conditions of exercise", "A valve with mitral annular calcification at the base"], a:0, r:"The **jet stream** of stenosis injures the endothelium and the blood itself. (Sec. III)"},
      {q:"Why does a ruptured chorda tendinea cause mitral insufficiency but never aortic insufficiency?", lvl:3, opts:["Because the aortic valve has chordae that are very much stronger", "Because only the atrioventricular valves have chordae at all", "Because the aortic pressure holds the cusps shut regardless", "Because the chordae of the aortic valve are calcified early"], a:1, r:"Chordae and papillary muscles support only the atrioventricular valves. (Sec. II)"},
      {q:"A specimen shows calcium on the cusps with the commissures entirely free. What is the diagnosis?", lvl:3, opts:["Rheumatic aortic stenosis, which fuses the valvular commissures", "Infective endocarditis with a destroyed leaflet", "Calcific aortic stenosis, which spares the commissures", "Myxomatous degeneration with leaflet ballooning"], a:2, r:"**No commissural fusion** separates calcific from rheumatic stenosis. (Sec. VII)"},
      {q:"A specimen shows fused commissures and shortened cords. What is the diagnosis?", lvl:3, opts:["Degenerative calcific aortic stenosis of a normal valve", "Chronic rheumatic heart disease", "Nonbacterial thrombotic endocarditis in malignancy", "Mitral annular calcification in an elderly woman"], a:1, r:"Commissural fusion and cord shortening are the cardinal rheumatic changes. (Sec. XVI)"},
      {q:"Why does a bicuspid aortic valve calcify earlier than a trileaflet one?", lvl:3, opts:["Because the two cusps have no blood supply at all", "Because two cusps bear a mechanical load designed for three", "Because the raphe contains bone-forming cells from birth", "Because the valve is always stenotic from the moment of birth"], a:1, r:"The abnormal load accelerates the wear that drives calcification, giving earlier onset and more damage. (Sec. VII)"},
      {q:"A patient with aortic stenosis develops syncope. What does this predict?", lvl:3, opts:["Death within about three years if the valve is not replaced", "A benign course with no change in life expectancy", "Spontaneous regression of the calcium deposits", "That the valve was congenitally bicuspid rather than anatomically normal"], a:0, r:"Untreated, patients die within `3 years` of developing syncope. (Sec. VIII)"},
      {q:"Why is medical therapy ineffective in calcific aortic stenosis?", lvl:3, opts:["Because the patient is too old to absorb oral medication", "Because the obstruction is functional rather than structural", "Because antibiotics cannot reach the avascular valve tissue", "Because no drug removes hydroxyapatite already deposited in the cusp"], a:3, r:"The obstruction is a fixed mineral deposit, so **surgical valve replacement** is the treatment. (Sec. VIII)"},
      {q:"Why does mitral annular calcification cause arrhythmias?", lvl:3, opts:["Because the leaflets become too heavy to open at speed", "Because the calcium releases potassium into the blood", "Because the annulus is the site of the sinoatrial node", "Because the deposits can extend into the nearby conduction tissue"], a:3, r:"Calcium extends into the underlying myocardium near the conduction system. (Sec. X)"},
      {q:"Why does mitral valve prolapse lead to atrial fibrillation?", lvl:3, opts:["Because the mid-systolic click disrupts the cardiac rhythm", "Because blood pools in a dilating left atrium that then fibrillates", "Because the spongiosa layer conducts impulses abnormally", "Because the chordae tendineae carry conducting fibres"], a:1, r:"Pooling and **local atrial dilation** lead to fibrillation. (Sec. XI)"},
      {q:"A young woman has a mid-systolic click and tall stature with long fingers. What link is suggested?", lvl:3, opts:["Mitral valve prolapse associated with Marfan syndrome", "Rheumatic mitral stenosis following a childhood sore throat", "Calcific aortic stenosis of a congenitally bicuspid valve", "Libman-Sacks endocarditis in systemic lupus erythematosus"], a:0, r:"Prolapse is associated with **heritable disorders of connective tissue**, including Marfan syndrome. (Sec. XI)"},
      {q:"Why does a patient with mitral valve prolapse risk stroke?", lvl:3, opts:["Because the click itself interrupts cerebral perfusion", "Because thrombi forming on the abnormal leaflet can embolize", "Because the spongiosa layer releases vasoactive mediators", "Because the valve obstructs flow to the carotid arteries"], a:1, r:"**Embolism of leaflet thrombi** causes stroke or other systemic infarct. (Sec. XII)"},
      {q:"A valve biopsy in a febrile child with a sore throat history shows no bacteria. What is the explanation?", lvl:3, opts:["The culture was taken too late for the organism to survive", "The organism is intracellular and cannot be stained", "The injury is immunologic, so streptococci are absent from the lesion", "The infection is viral rather than bacterial in origin"], a:2, r:"Streptococci are **completely absent** in rheumatic disease, which is a cross-reaction. (Sec. XIII)"},
      {q:"Why is rheumatic fever classed as a type II hypersensitivity rather than type III?", lvl:3, opts:["Because it is mediated purely by delayed T cell responses", "Because antibody binds a fixed tissue antigen rather than circulating complexes", "Because immunoglobulin E and mast cell degranulation carry the reaction", "Because complement plays no part in the tissue damage"], a:1, r:"Antibody against M protein binds cardiac antigens on the tissue itself. (Sec. XIII)"},
      {q:"A heart at autopsy shows Aschoff bodies. What does this tell you about the phase?", lvl:3, opts:["The disease is chronic and the valves are already fibrosed", "The disease is in the acute phase, not the chronic one", "The patient had infective endocarditis rather than rheumatic disease", "The lesion is a reaction to a prosthetic valve"], a:1, r:"Aschoff bodies are **not seen in chronic** rheumatic heart disease. (Sec. XIV)"},
      {q:"A slide shows macrophages with caterpillar chromatin inside an inflammatory nodule. Name them.", lvl:3, opts:["Anichkov myocytes, which are cardiac muscle cells", "Giant cells of giant cell myocarditis", "Anitschkow cells within an Aschoff body", "Foamy macrophages of an atheromatous plaque"], a:2, r:"**Anitschkow cells** are the macrophages of the Aschoff body. (Sec. XIV)"},
      {q:"Why do MacCallum plaques form where they do?", lvl:3, opts:["Because calcium is deposited preferentially in the atrial wall", "Because a regurgitant jet repeatedly strikes that part of the endocardium", "Because bacteria colonize the subendocardial tissue there", "Because amyloid accumulates in that region with age"], a:1, r:"They are callus-like thickenings made by the **regurgitant jet**. (Sec. XV)"},
      {q:"Why does the right ventricle hypertrophy in long-standing mitral stenosis?", lvl:3, opts:["Because the stenotic valve directly obstructs right-sided flow", "Because the right ventricle takes over the systemic circulation", "Because raised pulmonary pressure is transmitted back to it", "Because the tricuspid valve fuses at the same time"], a:2, r:"The pressure backs up through the pulmonary veins into the lungs, and the right ventricle meets it. {MK} (Sec. XVI)"},
      {q:"A child has carditis and erythema marginatum only. Can acute rheumatic fever be diagnosed here?", lvl:3, opts:["Yes, because two major manifestations are present", "No, because at least three minor criteria are also needed", "No, because carditis alone is never diagnostic in any system", "Yes, but only if the patient is over twenty years of age"], a:0, r:"Two major manifestations suffice in a high-risk population. (Sec. XVII)"},
      {q:"A child has carditis, fever and a raised sedimentation rate. Does this satisfy the Jones criteria?", lvl:3, opts:["No, because two major manifestations are always required", "No, because fever cannot be counted as a criterion", "Yes, but only for a diagnosis of recurrent disease", "Yes, one major plus two minor manifestations are enough"], a:3, r:"**1 major plus 2 minor** satisfies the criteria for initial disease. (Sec. XVII)"},
      {q:"Why does the Jones system set a lower threshold in the Philippines?", lvl:3, opts:["Because laboratory testing is less widely available there", "Because it is a high-risk population and missed cases cost valves", "Because the local streptococcal strains are more virulent", "Because the population is younger on average"], a:1, r:"The threshold is lower where rheumatic fever is **common**. (Sec. XVII)"},
      {q:"Why is secondary prophylaxis continued for years after a single attack?", lvl:3, opts:["Because the streptococcus remains alive within the valve", "Because valvular damage is cumulative with every further attack", "Because antibiotics reverse the fibrosis already present", "Because the Aschoff bodies persist for decades"], a:1, r:"Damage adds up and does not go away, and reactivation is more likely after an attack. {OT} (Sec. XVIII)"},
      {q:"An intravenous drug user has fever and a tricuspid vegetation. Which organism is most likely?", lvl:3, opts:["Streptococcus viridans from the oral cavity", "Trypanosoma cruzi from a reduviid bug bite", "Borrelia burgdorferi from a tick bite", "Staphylococcus aureus"], a:3, r:"**Staphylococcus aureus** is the major offender among intravenous drug users. (Sec. XX)"},
      {q:"Why do intravenous drug users get right-sided rather than left-sided vegetations?", lvl:3, opts:["Because the right-sided valves have no supporting structures", "Because venous blood reaches the tricuspid valve first", "Because the left-sided valves are protected by higher pressure", "Because the organisms injected prefer low-oxygen environments"], a:1, r:"The organism meets the right heart first after a peripheral vein injection. (Sec. XXI)"},
      {q:"A patient treated with antibiotics before admission has sterile blood cultures but clear endocarditis. Why?", lvl:3, opts:["Endocarditis is never associated with positive blood cultures", "Only fungal endocarditis can ever be culture negative", "Prior antibiotic therapy is a recognized cause of culture-negative disease", "The vegetation prevents the organism from ever entering the blood"], a:2, r:"**Prior antibiotic therapy** is one of three reasons given for culture-negative endocarditis. (Sec. XX)"},
      {q:"A dentist extracts a tooth and a patient with a bicuspid aortic valve develops endocarditis. Explain the link.", lvl:3, opts:["The anaesthetic agent directly damaged the valve leaflets", "The extraction caused a hypercoagulable state with sterile thrombi", "The procedure seeded oral commensals into the blood onto an abnormal valve", "The bleeding caused anaemia that weakened the valve"], a:2, r:"A dental procedure causes bacteremia, and the abnormal valve gives the organisms somewhere to settle. (Sec. XX)"},
      {q:"Why is a mycotic aneurysm usually not fungal?", lvl:3, opts:["Because it forms wherever an infected embolus lodges, usually bacterial", "Because fungi cannot survive in the arterial circulation", "Because the term refers to the mushroom shape of the lesion", "Because the aneurysm is always sterile at the time of rupture"], a:0, r:"Embolic fragments contain **virulent organisms**, most often bacteria, that digest the vessel wall. (Sec. XXI)"},
      {q:"A patient with endocarditis develops haematuria. What is the mechanism?", lvl:3, opts:["A septic embolus has infarcted the entire kidney", "The antibiotics used have caused tubular necrosis", "Immune complexes deposit in the glomeruli, causing glomerulonephritis", "The organism has directly invaded the wall of the urinary bladder"], a:2, r:"**Glomerular antigen-antibody complex deposition** causes glomerulonephritis. (Sec. XXIII)"},
      {q:"Why is the prognosis of fungal endocarditis so much worse than viridans endocarditis?", lvl:3, opts:["Because half the patients with fungal or gram-negative disease die", "Because fungi are easier to culture and so treated too late", "Because fungal vegetations are always on the right side", "Because antifungal drugs cannot be given intravenously"], a:0, r:"`50%` die with gram-negative bacilli or fungi, against a `98%` cure rate for low-virulence organisms. (Sec. XXIII)"},
      {q:"A patient with pancreatic mucinous adenocarcinoma has sterile valve vegetations. What is the diagnosis?", lvl:3, opts:["Acute infective endocarditis of a previously normal valve", "Nonbacterial thrombotic endocarditis in a hypercoagulable state", "Libman-Sacks endocarditis of systemic lupus erythematosus", "Rheumatic verrucous endocarditis after a sore throat"], a:1, r:"Malignancy, **particularly mucinous adenocarcinoma**, is a named precursor. (Sec. XXIV)"},
      {q:"Why can nonbacterial thrombotic endocarditis affect a completely normal valve?", lvl:3, opts:["Because valvular damage is not a prerequisite, the hypercoagulable state is", "Because the valve must first have been destroyed by an infection", "Because every valve carries subclinical myxomatous change", "Because the vegetations arise within the myocardium"], a:0, r:"**Valvular damage is not a prerequisite.** (Sec. XXIV)"},
      {q:"Why do oestrogen-containing states predispose to marantic vegetations?", lvl:3, opts:["Because oestrogen directly damages the valve leaflets", "Because oestrogen upregulates fibrinogen and factors VII and X", "Because oestrogen suppresses the immune response to the bacteria", "Because oestrogen causes calcification of the mitral annulus"], a:1, r:"Hyperestrogenic states upregulate the procoagulant factors. (Sec. XXIV)"},
      {q:"A lupus patient has vegetations on both surfaces of the mitral valve and on the chordae. Which lesion is this?", lvl:3, opts:["Rheumatic verrucae, which lie only on the line of closure", "Infective vegetations, which lie only on the free edge", "Libman-Sacks endocarditis, which can occur anywhere on the valve", "Marantic thrombi, which lie only on the atrial surface"], a:2, r:"Libman-Sacks vegetations occur **anywhere**, including both surfaces and the chordae. (Sec. XXV)"},
      {q:"Why is a dilated heart with tight coronary stenoses not called a cardiomyopathy?", lvl:3, opts:["Because cardiomyopathy requires a hypertrophied rather than dilated wall", "Because coronary disease never causes ventricular dilation", "Because cardiomyopathy is defined only by a genetic mutation", "Because the muscle has a cause outside itself, so it is not intrinsic"], a:3, r:"Cardiomyopathy requires **intrinsic myocardial dysfunction**. (Sec. XXVI, XXVIII)"},
      {q:"Why is the mitral regurgitation of dilated cardiomyopathy called functional?", lvl:3, opts:["Because the leaflets are destroyed by myxomatous change", "Because the regurgitation disappears during exercise", "Because it is caused by fusion of the commissures", "Because a stretched annulus prevents normal leaflets from meeting"], a:3, r:"It results from **chamber dilation**, with normal leaflets. (Sec. XXVIII)"},
      {q:"A heart weighs three times normal and all four chambers are dilated. Which diagnosis fits?", lvl:3, opts:["Hypertrophic cardiomyopathy with asymmetric septal hypertrophy", "Restrictive cardiomyopathy with biatrial dilation only", "Dilated cardiomyopathy", "Cardiac amyloidosis of the senile type"], a:2, r:"**Enlarged, heavy and flabby**, two to three times normal, with all chambers dilated. (Sec. XXVIII)"},
      {q:"Why does dilated cardiomyopathy produce systemic emboli?", lvl:3, opts:["Because the dilated valves become infected with organisms", "Because stasis in poorly contractile chambers forms mural thrombi", "Because amyloid breaks off from the endocardial surface", "Because the coronary arteries occlude and then recanalize"], a:1, r:"**Stasis** gives mural thrombi, which are a source of thromboemboli. (Sec. XXVIII)"},
      {q:"A boy with Duchenne muscular dystrophy develops a dilated heart. Explain the connection.", lvl:3, opts:["The dystrophic muscle releases a toxin that injures myocytes", "Dystrophin links the contracting apparatus to the cell membrane", "The immobility of the disease causes deconditioning of the heart", "The respiratory failure directly dilates the left ventricle"], a:1, r:"X-linked dilated cardiomyopathy involves mutations **affecting dystrophin**. (Sec. XXVII)"},
      {q:"A woman develops heart failure three months after delivery. Which diagnosis fits?", lvl:3, opts:["Takotsubo cardiomyopathy, which affects only the left ventricular apex", "Hypertrophic cardiomyopathy from a sarcomere mutation", "Restrictive cardiomyopathy from amyloid deposition", "Peripartum cardiomyopathy, which can occur up to five months postpartum"], a:3, r:"Peripartum cardiomyopathy occurs late in pregnancy **up to `5 months` postpartum**. (Sec. XXVII)"},
      {q:"A patient receiving repeated transfusions for thalassaemia develops a dilated heart. What is the mechanism?", lvl:3, opts:["Immune complex deposition on the valve leaflets", "Iron overload producing reactive oxygen species and enzyme interference", "A gain-of-function mutation in a sarcomere protein gene", "Deposition of wild-type transthyretin in the interstitium"], a:1, r:"**Excessive red cell transfusions** cause iron overload, whose commonest manifestation is dilated cardiomyopathy. (Sec. XXVII)"},
      {q:"An elderly woman develops apical ballooning hours after her husband's death. Name the condition.", lvl:3, opts:["Acute infective endocarditis of the mitral valve", "Giant cell myocarditis of unknown origin", "Takotsubo cardiomyopathy, also called broken heart syndrome", "Senile cardiac amyloidosis with transthyretin deposits"], a:2, r:"**Takotsubo cardiomyopathy**, triggered by extreme emotional stress, affecting the apex. (Sec. XXVII)"},
      {q:"A young man dies suddenly with a right ventricle replaced by fat. What is the diagnosis?", lvl:3, opts:["Arrhythmogenic right ventricular cardiomyopathy", "Dilated cardiomyopathy from a titin truncation", "Hypertrophic cardiomyopathy with myofiber disarray", "Chagas myocarditis with intracellular trypanosomes"], a:0, r:"**Near-transmural replacement** of the right ventricular free wall by fat and fibrosis. (Sec. XXX)"},
      {q:"Why does one mutation cause both thickened palms and a failing right ventricle in Naxos syndrome?", lvl:3, opts:["Because the skin lesion is an unrelated coincidental finding", "Because the palmar skin shares its blood supply with the myocardium", "Because hyperkeratosis raises the systemic vascular resistance", "Because plakoglobin is a desmosome protein used in skin and heart"], a:3, r:"**Plakoglobin** is a desmosome protein, used both in epidermis and at intercalated discs. (Sec. XXX)"},
      {q:"Why does hypertrophic cardiomyopathy give diastolic rather than systolic dysfunction?", lvl:3, opts:["Because the sarcomeres cannot generate any contractile force at all", "Because the aortic valve is obstructed by heavy calcium", "Because the thick wall makes a small chamber that cannot fill", "Because the atria lose their contribution to filling"], a:2, r:"The chamber is small and the myocardium poorly compliant, so **filling** fails. (Sec. XXXI)"},
      {q:"Why does a sarcomere gain-of-function mutation cause hypertrophy rather than dilation?", lvl:3, opts:["Because the mutation also blocks the nuclear envelope proteins", "Because hypercontractility drives the muscle to grow rather than fail", "Because gain-of-function mutations always shorten the fibre", "Because the extra force ruptures the chordae tendineae"], a:1, r:"The defect gives **hypercontraction**, which is the opposite direction to the loss-of-function of dilated disease. (Sec. XXXI)"},
      {q:"An athlete with a harsh systolic ejection murmur collapses while running. What is the mechanism?", lvl:3, opts:["The murmur itself blocks blood flow through the aortic valve", "Exercise causes acute valvular calcification within minutes", "Exercise shortens diastole and worsens outflow obstruction in a disarrayed heart", "The athlete has acute rheumatic carditis from a recent sore throat"], a:2, r:"Shortened filling time, worsened obstruction and an electrically unstable myocardium with **myofiber disarray**. (Sec. XXXIII)"},
      {q:"Why is there a fibrous endocardial plaque on the septum in hypertrophic cardiomyopathy?", lvl:3, opts:["Because the plaque is a calcified remnant of a vegetation", "Because amyloid has been deposited beneath the endocardium", "Because the septum has infarcted and healed by scarring", "Because the anterior mitral leaflet repeatedly strikes it during systole"], a:3, r:"Repeated contact between leaflet and septum causes **fibrosis** there. (Sec. XXXII)"},
      {q:"Why does a hypertrophied ventricle become ischaemic despite normal coronary arteries?", lvl:3, opts:["Because the thickened wall outgrows what the intramural vessels can supply", "Because the epicardial arteries spasm in response to hypertrophy", "Because the coronary ostia are blocked by the thickened septum", "Because oxygen cannot diffuse across a Congo red positive interstitium"], a:0, r:"Massive hypertrophy, high chamber pressure and **thick-walled intramural arteries**. (Sec. XXXIII)"},
      {q:"Why do the atria dilate in restrictive cardiomyopathy while the ventricles do not?", lvl:3, opts:["Because the thin-walled atria give way under the raised filling pressure", "Because the atrial myocardium is the site of the primary disease", "Because the ventricles have already been replaced by fibrous tissue", "Because the atrioventricular valves are stenotic as well"], a:0, r:"**Biatrial dilation** is the gross clue, produced by the pressure behind a stiff ventricle. (Sec. XXXIV)"},
      {q:"An elderly man has a stiff heart and Congo red positive interstitial deposits. What is the diagnosis?", lvl:3, opts:["Hypertrophic cardiomyopathy from a sarcomere mutation", "Giant cell myocarditis with multinucleate cells", "Dilated cardiomyopathy from a titin truncation", "Cardiac amyloidosis producing restrictive cardiomyopathy"], a:3, r:"**Hyaline eosinophilic amyloid** staining with Congo red, in a man over seventy. (Sec. XXXV)"},
      {q:"Why can myocarditis cause heart failure out of proportion to the dead muscle seen on biopsy?", lvl:3, opts:["Because the biopsy always samples the least affected area", "Because inflammation blocks the coronary arteries completely", "Because the heart valves are destroyed at the same time", "Because myocardial dysfunction is disproportionate to the extent of injury"], a:3, r:"Myocardial dysfunction is disproportionate to the extent of myocyte injury. (Sec. XXXVI)"}
    ]},
    {key:"cases", label:"Clinical Integration", items:[
      {q:"An 82 year old man has exertional angina and syncope. The aortic valve has heaped calcium on the outflow surfaces and free commissures. What is the diagnosis and the treatment?", lvl:4, opts:["Rheumatic aortic stenosis, treated with secondary penicillin prophylaxis", "Infective endocarditis, treated with six weeks of antibiotics", "Degenerative calcific aortic stenosis, treated by surgical valve replacement", "Nonbacterial thrombotic endocarditis, treated by anticoagulation"], a:2, r:"Free commissures and outflow-surface calcium in the eighth decade make this **degenerative calcific aortic stenosis**, treated by **surgical valve replacement**. (Sec. VII, VIII)"},
      {q:"A 54 year old man with a known bicuspid aortic valve now has severe stenosis. Why did he present decades earlier than the usual patient?", lvl:4, opts:["Bicuspid valves give earlier onset and more significant damage", "Bicuspid valves are infected from birth by oral commensals", "Bicuspid valves have no blood supply at all and so degenerate quickly", "Bicuspid valves always carry a sarcomere protein mutation"], a:0, r:"A bicuspid valve calcifies **earlier**, because two cusps carry a load designed for three. (Sec. VII, IX)"},
      {q:"A 9 year old presents with migratory polyarthritis and erythema marginatum three weeks after a sore throat. What is the diagnosis and the immune mechanism?", lvl:4, opts:["Acute rheumatic fever, a type II antibody-mediated cross-reaction", "Infective endocarditis, a direct microbial infection of the heart valve", "Libman-Sacks endocarditis, driven by immune complex deposition", "Giant cell myocarditis, of suspected immunologic origin"], a:0, r:"Two major manifestations after group A streptococcal pharyngitis, mediated by **type II hypersensitivity**. (Sec. XIII, XVII)"},
      {q:"A 30 year old woman has a fish mouth mitral orifice and right ventricular hypertrophy at autopsy. Trace the chain that produced the right-sided change.", lvl:4, opts:["Mitral stenosis, left atrial dilation, pulmonary venous congestion, right ventricular hypertrophy", "Mitral stenosis, left ventricular hypertrophy, aortic dilation, right ventricular strain", "Mitral regurgitation, left atrial pooling, systemic emboli, right ventricular infarction", "Aortic stenosis, left ventricular hypertrophy, angina, right ventricular failure"], a:0, r:"The blockage is transmitted backward through the pulmonary veins into the lungs and onto the **right ventricle**. {MK} (Sec. XVI)"},
      {q:"A valve shows small warty vegetations strictly along the line of closure, with no organisms on culture. What is the diagnosis?", lvl:4, opts:["Infective endocarditis, whose vegetations contain the organism", "Libman-Sacks endocarditis, which occurs on both valve surfaces", "Rheumatic verrucae, which lie along the lines of closure and are sterile", "Marantic endocarditis, which occurs with malignancy"], a:2, r:"**Verrucae**, measuring `1 to 2 mm`, along the lines of closure, with streptococci absent. (Sec. XV)"},
      {q:"A 26 year old intravenous drug user has fever, a tricuspid vegetation and septic pulmonary infarcts. Which organism and which form of disease?", lvl:4, opts:["Streptococcus viridans causing subacute infective endocarditis", "Trypanosoma cruzi causing chronic Chagas myocarditis", "Staphylococcus aureus causing acute infective endocarditis", "Candida species causing culture-negative endocarditis"], a:2, r:"**Staphylococcus aureus** is the major offender in drug users and causes the **acute** form on a normal valve. (Sec. XIX, XX)"},
      {q:"A 60 year old with a repaired mitral valve develops indolent fever over two months, and a low-virulence organism grows. Which form of disease is this, and can antibiotics alone cure it?", lvl:4, opts:["Subacute infective endocarditis, which can often be cured with antibiotics alone", "Acute infective endocarditis, which usually requires surgery", "Nonbacterial thrombotic endocarditis, which needs anticoagulation", "Rheumatic carditis, which needs penicillin prophylaxis"], a:0, r:"**Subacute** disease runs weeks to months and is often curable with **antibiotics alone**. (Sec. XIX)"},
      {q:"A patient with endocarditis has painless macules on the palms and painful nodules in the fingertips. Name both and say which is embolic.", lvl:4, opts:["Osler nodes, which are embolic in origin, and Janeway lesions, which are immunologic", "Roth spots and splinter hemorrhages, both embolic in origin", "Janeway lesions, which are embolic, and Osler nodes, which are immunologic", "Erythema marginatum and subcutaneous nodules, both rheumatic"], a:2, r:"**Janeway lesions** are painless, on the palms and soles, and embolic. **Osler nodes** are tender and listed under immunologic phenomena. (Sec. XXII)"},
      {q:"A woman with systemic lupus erythematosus has sterile vegetations of three millimetres on the chordae and atrial endocardium. What is the diagnosis and the mechanism?", lvl:4, opts:["Nonbacterial thrombotic endocarditis, from a hypercoagulable state", "Rheumatic verrucous endocarditis, from a cross-reacting antibody", "Libman-Sacks endocarditis, from immune complex deposition", "Acute infective endocarditis, from a virulent organism"], a:2, r:"Lupus, sterile vegetations of `1 to 4 mm` in that distribution, formed by **immune complex deposition**. (Sec. XXV)"},
      {q:"A man with metastatic adenocarcinoma has a cerebral infarct and bland sterile thrombi on a normal mitral valve. What links the two findings?", lvl:4, opts:["Infective endocarditis seeded from the tumour, embolizing septic material", "Rheumatic carditis reactivated by the malignancy", "Cardiac amyloidosis from the tumour secreting light chains", "Nonbacterial thrombotic endocarditis in a hypercoagulable state, embolizing to the brain"], a:3, r:"Marantic vegetations are non-destructive but embolize, producing significant infarcts in the brain. (Sec. XXIV)"},
      {q:"A heart weighs 750 grams, all chambers are dilated, the coronaries are clean and the valves are normal. Histology shows ninja star nuclei. What is the diagnosis and the likely gene?", lvl:4, opts:["Dilated cardiomyopathy from a titin-truncating mutation", "Hypertrophic cardiomyopathy from a beta-myosin heavy chain mutation", "Restrictive cardiomyopathy from transthyretin deposition", "Arrhythmogenic right ventricular cardiomyopathy from plakoglobin"], a:0, r:"Those bizarre nuclei are seen in greater numbers with **titin-truncating mutations**. {BK} (Sec. XXVIII)"},
      {q:"A 35 year old alcoholic has heart failure, an ejection fraction of twenty per cent and clean coronaries. Name two mechanisms by which alcohol could be responsible.", lvl:4, opts:["A direct toxic effect on the myocardium, and thiamine deficiency giving beriberi heart disease", "Immune complex deposition, and commissural fusion of the mitral valve", "Iron-mediated production of reactive oxygen species, and a sarcomere gain-of-function", "Elevated antiangiogenic molecules, and functional ischemic injury"], a:0, r:"Alcohol acts by a **direct toxic effect** and through **thiamine deficiency**. (Sec. XXVII)"},
      {q:"A 20 year old athlete has a small stiff left ventricle, a thickened septum and a harsh systolic ejection murmur. What single movement explains the murmur?", lvl:4, opts:["The posterior leaflet prolapsing into the left atrium", "The aortic cusps failing to separate because of a raphe", "The chordae tendineae rupturing at the papillary muscle", "The anterior mitral leaflet moving toward the septum during systole"], a:3, r:"Systolic anterior motion of the mitral leaflet obstructs the outflow tract. {HL} (Sec. XXXIII)"},
      {q:"A patient has heart failure with a normal ejection fraction, a normal-sized ventricle and marked biatrial dilation. Which pattern is this, and which pattern has it been confused with?", lvl:4, opts:["Dilated cardiomyopathy, often confused with ischemic heart disease", "Hypertrophic cardiomyopathy, often confused with hypertensive disease", "Arrhythmogenic cardiomyopathy, often confused with myocarditis", "Restrictive cardiomyopathy, often confused with pericardial constriction"], a:3, r:"Restrictive disease is mimicked by **pericardial constriction**, as the Robbins table shows. (Sec. XXXIV, XXXV)"},
      {q:"A 75 year old has a stiff heart, amyloid in the conduction tissue and a transthyretin-positive stain. Why is the prognosis better than in systemic amyloidosis?", lvl:4, opts:["Because the deposits are confined mainly to the heart in the aged", "Because transthyretin deposits can be dissolved with chelation", "Because cardiac amyloid never affects the conduction tissue", "Because the heart regenerates its myocytes after deposition"], a:0, r:"Cardiac amyloidosis has a better prognosis than systemic disease. (Sec. XXXV)"},
      {q:"A teenager develops heart failure two weeks after a febrile illness, and biopsy shows a mononuclear infiltrate with myocyte injury. What is the diagnosis and the likely organism group?", lvl:4, opts:["Giant cell myocarditis, of unknown immunologic origin", "Hypersensitivity myocarditis, due to a sulfonamide antibiotic", "Lymphocytic myocarditis, most likely due to Coxsackie virus", "Chagas myocarditis, due to Trypanosoma cruzi"], a:2, r:"**Lymphocytic myocarditis** is the most common picture, and **Coxsackie A and B** are the leading causes. (Sec. XXXVI, XXXVII)"},
      {q:"A patient on a sulfonamide develops heart failure, and biopsy shows lymphocytes, macrophages and many eosinophils. What is the diagnosis?", lvl:4, opts:["Hypersensitivity myocarditis", "Lymphocytic myocarditis from an enterovirus", "Giant cell myocarditis of unknown origin", "Myocarditis of Chagas disease"], a:0, r:"Eosinophils alongside lymphocytes and macrophages, in a patient on a drug, make this **hypersensitivity myocarditis**. (Sec. XXXVI, XXXVII)"},
      {q:"A Brazilian immigrant develops heart failure twenty years after a childhood illness, and biopsy shows parasites within enlarged myocytes. What is the diagnosis?", lvl:4, opts:["Trichinosis, caused by Trichinella spiralis", "Toxoplasmosis acquired from contaminated food", "Myocarditis of Chagas disease, caused by Trypanosoma cruzi", "Lyme carditis following a tick bite"], a:2, r:"Chagas disease progresses to cardiac insufficiency in `10 to 20 years`, with **trypanosomes** in the myocytes. (Sec. XXXVI, XXXVII)"},
      {q:"A patient presents with heart failure after immune checkpoint inhibitor therapy for melanoma. Where does this cause fit in the classification of myocarditis?", lvl:4, opts:["Under infections, as a reactivated latent virus", "Under immune-mediated reactions", "Under unknown causes, alongside sarcoidosis", "It is not a recognized cause of myocarditis"], a:1, r:"**Immune checkpoint inhibitor therapies** are listed under immune-mediated reactions. (Sec. XXXVI)"},
      {q:"A patient with idiopathic dilated cardiomyopathy is found to have Coxsackie B genome in the myocardium. What does this suggest about the origin of the disease?", lvl:4, opts:["That the patient has an active acute infection requiring antivirals", "That the diagnosis of cardiomyopathy must be withdrawn", "That the virus was acquired from the biopsy instrument", "That a previous myocarditis progressed to dilated cardiomyopathy"], a:3, r:"Progression from **myocarditis to dilated cardiomyopathy** has been documented in sequential biopsies. (Sec. XXVII, XXXVII)"},
      {q:"A 45 year old woman has a stiff non-compliant ventricle and left ventricular hypertrophy, and Fabry disease is suspected. Why does this matter for the diagnosis of hypertrophic cardiomyopathy?", lvl:4, opts:["Because Fabry disease and hypertrophic cardiomyopathy are one and the same entity", "Because Fabry disease causes only dilated cardiomyopathy", "Because Fabry disease rules out any cardiac involvement", "Because deposition diseases must be excluded before the diagnosis is made"], a:3, r:"Hypertrophic cardiomyopathy is left ventricular hypertrophy **unexplained** by other causes, so deposition disease must be excluded. (Sec. XXXI)"},
      {q:"A patient has a dilated left ventricle, mitral regurgitation and normal leaflets at autopsy. Can the valve be called the primary disease?", lvl:4, opts:["Yes, the regurgitation is primary and caused the dilation", "Yes, because any regurgitation means primary valve disease", "No, the regurgitation is functional and follows the chamber dilation", "No, because mitral regurgitation cannot occur with entirely normal leaflets"], a:2, r:"**Functional regurgitation** follows chamber dilation, so the muscle disease is primary. (Sec. XXVIII)"},
      {q:"An 11 year old is diagnosed with acute rheumatic fever for the second time. Which combination now also suffices for diagnosis?", lvl:4, opts:["One major manifestation alone with no minor ones", "Two minor manifestations with a negative throat culture", "Echocardiography alone with no clinical manifestations", "Three minor manifestations alone"], a:3, r:"Recurrent disease can be diagnosed on **3 minor** manifestations. (Sec. XVII)"},
      {q:"A valve with a ring abscess is found at surgery in a febrile patient. What does the abscess tell you about the process?", lvl:4, opts:["That the vegetation is sterile and non-destructive", "That the lesion is a rheumatic verruca along the line of closure", "That the vegetation has eroded into the underlying myocardium", "That the lesion is an amyloid deposit in the annulus"], a:2, r:"A **ring abscess** forms when an infected vegetation erodes into the myocardium. (Sec. XXI)"},
      {q:"A specimen of mitral valve shows an expanded spongiosa layer rich in proteoglycan and disorganized collagen. What clinical sign would this patient most likely have had?", lvl:4, opts:["A continuous machinery-like murmur throughout the cycle", "A harsh systolic ejection murmur at the left sternal border", "A pericardial friction rub on auscultation", "A mid-systolic click, from abrupt tension on redundant leaflets"], a:3, r:"Myxomatous degeneration of the spongiosa is mitral valve prolapse, found as **mid-systolic clicks**. (Sec. XI, XII)"},
      {q:"A patient with aortic stenosis has a thickened left ventricle and reports chest pain on exertion. Why does the pain occur with normal coronary arteries?", lvl:4, opts:["An embolus from the valve has occluded a coronary artery", "The valve calcium has extended into the coronary ostium", "The pain is referred from the stretched aortic root", "The increased pressure and thickened muscle outstrip the oxygen supply"], a:3, r:"Ischemia follows the increased pressure on the left ventricle and thickened muscle, giving angina pectoris. (Sec. VIII)"},
      {q:"A heart shows a banana-like configuration with a thickened septum and free wall. Which disease and which dysfunction?", lvl:4, opts:["Dilated cardiomyopathy, with systolic dysfunction", "Restrictive cardiomyopathy, with preserved systolic function", "Arrhythmogenic cardiomyopathy, with rhythm disturbance alone", "Hypertrophic cardiomyopathy, with diastolic dysfunction"], a:3, r:"The **banana-like configuration** belongs to hypertrophic disease, which gives **diastolic dysfunction**. {HL} (Sec. XXXII)"},
      {q:"A patient with mitral stenosis develops atrial fibrillation and then a stroke. Put the three events in causal order.", lvl:4, opts:["Stenosis causes atrial dilation and stasis, fibrillation follows, thrombus embolizes", "Stroke causes the fibrillation, which in turn produces the mitral stenosis", "Fibrillation causes stenosis, which then causes atrial dilation", "The three events are unrelated and coincidental"], a:0, r:"The obstructed atrium dilates and pools blood, which gives both fibrillation and thrombus. (Sec. XI, XVI)"},
      {q:"A valve specimen is heavily calcified at the annulus but functions normally. Which lesion is this and why is function spared?", lvl:4, opts:["Mitral annular calcification, because the deposits lie at the leaflet base", "Calcific aortic stenosis, because the valve has three cusps", "Rheumatic mitral stenosis, because the commissures are intact", "Myxomatous degeneration, because the leaflet is still flexible"], a:0, r:"Mitral annular calcification usually does not affect valvular function because it sits at the base. (Sec. X)"},
      {q:"A heart at autopsy shows Aschoff bodies, Anitschkow cells, verrucae and MacCallum plaques together. What stage of which disease is this?", lvl:4, opts:["The chronic phase of rheumatic heart disease with fibrotic valves", "Subacute infective endocarditis of a deformed valve", "Libman-Sacks endocarditis of systemic lupus erythematosus", "The acute phase of rheumatic fever, since Aschoff bodies are present"], a:3, r:"All five findings belong to **acute** rheumatic fever, and Aschoff bodies are absent in the chronic phase. (Sec. XIV, XV)"}
    ]}
  ],
  match: [
    {key:"m1", label:"Valve lesions and their causes", pairs:[
      ["Aortic stenosis","Calcification and sclerosis of normal or bicuspid valves"],
      ["Aortic insufficiency","Dilation of the ascending aorta from hypertension or aging"],
      ["Mitral stenosis","Rheumatic heart disease"],
      ["Mitral insufficiency","Myxomatous degeneration in prolapse, or ventricular dilation"],
      ["Stenosis in general","Pressure overload cardiac hypertrophy"],
      ["Insufficiency in general","Volume overload with destruction of the supports"]
    ]},
    {key:"m2", label:"Rheumatic findings", pairs:[
      ["Aschoff body","The whole lesion, with fibrinoid necrosis at its centre"],
      ["Anitschkow cell","The macrophage inside the lesion, also called a caterpillar cell"],
      ["Anichkov myocyte","A cardiac muscle cell with an elongated nucleus"],
      ["Verrucae","Vegetations of one to two millimetres on the line of closure"],
      ["MacCallum plaque","Subendocardial plaque made by a regurgitant jet"],
      ["Fish mouth deformity","The chronically scarred and commissurally fused mitral orifice"]
    ]},
    {key:"m3", label:"Endocarditis organisms", pairs:[
      ["Staphylococcus aureus","Most common overall and in intravenous drug users"],
      ["Streptococcus viridans","Fifty to sixty per cent of damaged native valve disease"],
      ["Staphylococcus epidermidis","Prosthetic valve infection in the first one to two months"],
      ["HACEK group","Oral commensals including Cardiobacterium and Eikenella"],
      ["Gram-negative bacilli and fungi","Fifty per cent of patients die"],
      ["No organism isolated","About ten per cent of cases, often after prior antibiotics"]
    ]},
    {key:"m4", label:"Peripheral signs", pairs:[
      ["Janeway lesions","Painless macular lesions on the palms and soles"],
      ["Osler nodes","Tender nodules in the pulp of the digits"],
      ["Roth spots","Oval retinal hemorrhages with pale centres"],
      ["Erythema marginatum","A major manifestation of rheumatic fever"],
      ["Subcutaneous nodules","Another major manifestation of rheumatic fever"],
      ["Prolonged PR interval","A minor manifestation in the FRAP mnemonic"]
    ]},
    {key:"m5", label:"Cardiomyopathy genes and associations", pairs:[
      ["TTN truncation","Dilated cardiomyopathy with ninja star nuclei"],
      ["MYH7 and MYBP-C","Hypertrophic cardiomyopathy by gain-of-function"],
      ["Plakoglobin","Naxos syndrome with palmar and plantar hyperkeratosis"],
      ["Dystrophin","X-linked dilated cardiomyopathy in muscular dystrophy"],
      ["Wild-type transthyretin","Senile cardiac amyloidosis in those over seventy"],
      ["Coxsackie B","Myocarditis progressing to dilated cardiomyopathy"]
    ]},
    {key:"m6", label:"Vegetations compared", pairs:[
      ["Rheumatic verrucae","Sterile, one to two millimetres, on the line of closure"],
      ["Infective endocarditis","Infected, bulky and friable, with destructive potential"],
      ["Nonbacterial thrombotic","Sterile, one to five millimetres, bland and non-destructive"],
      ["Libman-Sacks","Sterile, one to four millimetres, anywhere on the valve"],
      ["Ring abscess","Vegetation eroding into the underlying myocardium"],
      ["Mycotic aneurysm","Arterial wall weakened where an infected embolus lodged"]
    ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m12.2", value:{title:"M12.2 Summary Tables", tables:[
  {title:"The four valves", caption:"Which valves have supports, and which do not.", head:["Item","Detail"], rows:[
    ["Atrioventricular valves","Mitral and tricuspid. Supported by chordae tendineae and papillary muscles"],
    ["Semilunar valves","Aortic and pulmonary. No supporting structures"],
    ["Two leaflets","Only the mitral valve. The other three have three leaflets each"],
    ["Commissure","The distinct area where adjacent leaflets meet at their insertion point"]
  ]},
  {title:"Stenosis against insufficiency", caption:"The two failures of a valve.", head:["Feature","Stenosis","Insufficiency"], rows:[
    ["The failure","Does not open completely","Does not close completely"],
    ["Flow","Forward flow obstructed","Backflow allowed"],
    ["Overload","Pressure overload","Volume overload"],
    ["Usual origin","Primary leaflet abnormality","Leaflets or their supporting structures"],
    ["Secondary injury","Jet injures endothelium and causes hemolysis","Destroys chordae tendineae and papillary muscles"],
    ["Tempo","Chronic, silent for many years","Depends on the cause"]
  ]},
  {title:"Etiology of the four acquired lesions", caption:"Figure No. 5 in text.", head:["Lesion","Cause"], rows:[
    ["Aortic stenosis","Calcification and sclerosis of anatomically normal or congenitally bicuspid valves"],
    ["Aortic insufficiency","Dilation of the ascending aorta, often secondary to hypertension or aging"],
    ["Mitral stenosis","Rheumatic heart disease"],
    ["Mitral insufficiency","Myxomatous degeneration in mitral valve prolapse, or left ventricular dilation from ischemic or nonischemic heart failure"]
  ]},
  {title:"Calcific valvular degeneration", caption:"Why valves calcify at all.", head:["Item","Detail"], rows:[
    ["Repeated cardiac contractions","Each one builds a little injury"],
    ["Substantial tissue deformations","The cusps fold and unfold completely every beat"],
    ["Closed-phase gradients","About 120 mmHg for the mitral and 80 mmHg for the aortic valve"],
    ["Atherosclerotic risk factors","Strongly associated, because both share tissue inflammation, calcium deposition and injury"]
  ]},
  {title:"Calcific aortic stenosis", caption:"The most common of all valvular abnormalities.", head:["Item","Detail"], rows:[
    ["Frequency","The most common of all valvular abnormalities"],
    ["Sequence","Chronic progressive injury, valvular degeneration, deposition of hydroxyapatite"],
    ["Degenerative term","Used when the valve was previously normal, presenting in the seventh to ninth decade"],
    ["If bicuspid","Earlier onset and more significant damage"],
    ["Gross hallmark","Heaped-up calcified masses on the outflow surfaces of the cusps, preventing cuspal opening"],
    ["Commissures","Not fused, which separates it from rheumatic disease"]
  ]},
  {title:"Clinical course of calcific aortic stenosis", caption:"From obstruction to death.", head:["Step","Detail"], rows:[
    ["Obstruction","Gradual narrowing of the valve orifice raises the pressure gradient"],
    ["Hypertrophy","Concentric left ventricular hypertrophy from pressure overload"],
    ["Ischemia","Angina pectoris, from increased pressure and thickened muscle"],
    ["Decompensation","Impaired systolic and diastolic function, then congestive heart failure"],
    ["Survival after angina","5 years"],
    ["Survival after syncope","3 years"],
    ["Survival after heart failure","2 years"],
    ["Treatment","Surgical valve replacement. Medical therapy is ineffective"]
  ]},
  {title:"Bicuspid aortic valve and mitral annular calcification", caption:"Two degenerative lesions side by side.", head:["Feature","Congenitally bicuspid aortic valve","Mitral annular calcification"], rows:[
    ["The lesion","Two functional cusps of unequal size, the larger with a midline raphe","Degenerative calcific deposits in the fibrous annulus"],
    ["Mechanism","Incomplete commissural separation at the raphe","Age-related calcification of the supporting ring"],
    ["Who","Present from birth, calcifies in adult life","Increases with age, female sex and mitral valve prolapse"],
    ["Consequence","Aortic regurgitation and infective endocarditis","Regurgitation, stenosis or arrhythmias"],
    ["Usual effect","Progressive stenosis","Usually none, because the deposits are at the leaflet base"]
  ]},
  {title:"Mitral valve prolapse", caption:"Everything on the floppy valve.", head:["Item","Detail"], rows:[
    ["The lesion","One or both leaflets floppy, protruding into the left atrium during systole"],
    ["Who","Female more than male. Etiology unknown"],
    ["Association","Heritable connective tissue disorders including Marfan syndrome"],
    ["Anatomic change","Ballooning of the leaflets, which are enlarged, redundant, thick and rubbery"],
    ["Histology","Myxomatous degeneration of the spongiosa layer, with expanded proteoglycan deposition"],
    ["Presentation","Asymptomatic, found as mid-systolic clicks, confirmed by echocardiography"],
    ["Complications","Infective endocarditis, mitral insufficiency with chordal rupture, stroke from leaflet thrombi, arrhythmias"]
  ]},
  {title:"Rheumatic fever pathogenesis", caption:"From sore throat to scarred valve.", head:["Step","Detail"], rows:[
    ["Trigger","Group A streptococcal pharyngitis, or a skin infection"],
    ["Antibody target","Streptococcal M proteins"],
    ["Cross-reaction","The same antibodies and CD4 positive T cells recognize cardiac antigens"],
    ["Effector cells","Complement activation recruits Fc-receptor-bearing neutrophils and macrophages"],
    ["Hypersensitivity type","Type II, antibody-mediated cytotoxicity"],
    ["Bacteria in the lesion","None. Streptococci are completely absent"],
    ["End point","Healing and scarring, giving chronic fibrotic lesions"]
  ]},
  {title:"The three confusable rheumatic names", caption:"Take note of the differences and the spelling.", head:["Name","What it is"], rows:[
    ["Aschoff body","The whole lesion, a collection of T lymphocytes, plasma cells and macrophages around fibrinoid necrosis"],
    ["Anitschkow cell","The macrophage inside the Aschoff body, also called a caterpillar cell"],
    ["Anichkov myocyte","A cardiac muscle cell, thin and long, with an elongated nucleus"]
  ]},
  {title:"Acute against chronic rheumatic heart disease", caption:"Inflammatory against fibrotic.", head:["Feature","Acute","Chronic"], rows:[
    ["Process","Inflammatory","Fibrotic, from healing and scarring"],
    ["Aschoff bodies","Present","Absent"],
    ["Named findings","Aschoff bodies, Anitschkow cells, Anichkov myocyte, verrucae, MacCallum plaques","Leaflet thickening, commissural fusion and shortening, thickening and fusion of the tendinous cords"],
    ["Mitral orifice","Verrucae along the line of closure","Fish mouth deformity from fibrous bridging across the commissures"],
    ["Timing","Ten days to six weeks after infection","Years or decades after the initial episode"]
  ]},
  {title:"Jones criteria", caption:"CASES and FRAP.", head:["Group","Content"], rows:[
    ["Major, CASES","Carditis, Arthritis, Subcutaneous nodules, Erythema marginatum, Sydenham chorea"],
    ["Minor, FRAP","Fever, Raised CRP or ESR, Arthralgia, Prolonged PR interval"],
    ["Evidence of infection","Positive throat swab for group A hemolytic streptococcus, or anti-DNase or anti-streptolysin O"],
    ["Initial, high-risk population","2 major, or 1 major plus 2 minor"],
    ["Recurrent","2 major, or 1 major plus 2 minor, or 3 minor"],
    ["Arthralgia against arthritis","Arthralgia is pain alone. Arthritis adds swelling, warmth and redness"]
  ]},
  {title:"Acute against subacute infective endocarditis", caption:"Tempo, organism and cure.", head:["Feature","Acute","Subacute"], rows:[
    ["Organism","Highly virulent, for example Staphylococcus aureus","Lower virulence, for example viridans streptococci"],
    ["Valve","Previously normal","Already deformed"],
    ["Destruction","Rapid and marked","Overall less"],
    ["Course","Short and severe","Protracted, weeks to months"],
    ["Cure","Difficult with antibiotics alone, usually needs surgery","Often achieved with antibiotics alone"]
  ]},
  {title:"Endocarditis organisms and settings", caption:"Match the organism to its clinical setting.", head:["Organism","Setting"], rows:[
    ["Staphylococcus aureus","Most common overall, and the major offender in intravenous drug users"],
    ["Streptococcus viridans","Native but previously damaged valves, 50 to 60 per cent of cases"],
    ["Enterococci","Named cause, with a cure rate of 60 to 90 per cent"],
    ["HACEK group","Haemophilus, Actinobacillus, Cardiobacterium, Eikenella, Kingella, all oral commensals"],
    ["S. aureus and S. epidermidis","Prosthetic valve endocarditis in the first 1 to 2 months"],
    ["Streptococci and S. aureus","Prosthetic valve infections a year or more after surgery"],
    ["No organism","About 10 per cent, from prior antibiotics, difficult isolation, or deeply embedded organisms"]
  ]},
  {title:"Infective endocarditis morphology and outcome", caption:"Where it sits and what it does.", head:["Item","Detail"], rows:[
    ["Hallmark","Friable, bulky, destructive vegetations of fibrin, inflammatory cells and organisms"],
    ["Most common sites","Aortic and mitral valves. Right-sided valves in intravenous drug users"],
    ["Local extension","Erodes into the myocardium to form a ring abscess"],
    ["Embolization","Fragments contain virulent organisms, giving septic infarcts or mycotic aneurysms"],
    ["Most consistent sign","Fever"],
    ["Complications","Glomerulonephritis, sepsis, arrhythmia, systemic embolization, starting in the first few weeks"],
    ["Treatment","Six weeks or more of antibiotics, with or without valve replacement"],
    ["Cure rates","98 per cent for low-virulence organisms, 60 to 90 per cent for enterococci and S. aureus, 50 per cent mortality for gram-negative bacilli and fungi"]
  ]},
  {title:"The peripheral signs", caption:"Four signs, two of them easy to swap.", head:["Sign","Appearance and site","Group"], rows:[
    ["Janeway lesions","Small, painless, macular erythematous or hemorrhagic lesions on the palms and soles","Vascular, from septic emboli"],
    ["Osler nodes","Small, tender subcutaneous nodules in the pulp of the digits, lasting hours to days","Immunologic"],
    ["Roth spots","Oval retinal hemorrhages with pale centres","Immunologic"],
    ["Splinter and conjunctival hemorrhages","Under the nails and in the conjunctiva","Vascular"]
  ]},
  {title:"The four vegetations compared", caption:"One table for every vegetation in the module.", head:["Feature","Rheumatic verrucae","Infective","Nonbacterial thrombotic","Libman-Sacks"], rows:[
    ["Sterile or infected","Sterile","Infected","Sterile","Sterile"],
    ["Size","1 to 2 mm","Large and bulky","1 to 5 mm","1 to 4 mm"],
    ["Position","Lines of closure","Anywhere, usually the free edge","On the leaflets","Anywhere, including the chordae and endocardium"],
    ["Destructive","Yes, over years by fibrosis","Yes, directly","No","Yes, by scarring and leaflet fusion"],
    ["Mechanism","Type II cross-reaction","Microbial infection","Hypercoagulable state","Immune complex deposition"],
    ["Setting","After group A streptococcal infection","Bacteremia","Cancer, sepsis, hypercoagulability","Systemic lupus erythematosus"]
  ]},
  {title:"Hypercoagulable states in marantic endocarditis", caption:"Each precursor named in the trans.", head:["State","Note"], rows:[
    ["Chronic disseminated intravascular coagulation","A named precursor"],
    ["Hyperestrogenic states","Upregulate fibrinogen, factor VII, factor X and von Willebrand factor"],
    ["Underlying malignancy","Particularly mucinous adenocarcinomas"],
    ["Endocardial trauma","From an indwelling catheter"]
  ]},
  {title:"The three cardiomyopathies", caption:"The central comparison of the second half of the module.", head:["Feature","Dilated","Hypertrophic","Restrictive"], rows:[
    ["Frequency","Most common","Common","Least common"],
    ["Chamber","All chambers dilated","Small left ventricular cavity","Normal or mildly enlarged, with biatrial dilation"],
    ["Wall","Thin and flabby","Massively thickened, asymmetric septal hypertrophy","Normal or thickened"],
    ["Dysfunction","Systolic","Diastolic","Diastolic"],
    ["Ejection fraction","Under 40 per cent, under 25 per cent in end-stage disease","50 to 80 per cent","45 to 80 per cent"],
    ["Genetic defect","Loss-of-function, TTN truncation","Gain-of-function, sarcomere protein genes","Mostly not genetic"],
    ["Gross shape","Globular, heavy, flabby","Banana-like","Nonspecific"],
    ["Histology","Myocyte hypertrophy with interstitial fibrosis, ninja star nuclei","Myofiber disarray with extreme hypertrophy","Hyaline eosinophilic amyloid deposits in amyloidosis"],
    ["Named causes","Genetic, alcohol, peripartum, myocarditis, iron overload, Takotsubo","Sarcomere protein mutations","Amyloidosis, sarcoidosis, radiation fibrosis, metastatic tumors"],
    ["Mimicked by","Ischemic, valvular, hypertensive and congenital heart disease","Hypertensive heart disease and aortic stenosis","Pericardial constriction"]
  ]},
  {title:"Causes of dilated cardiomyopathy", caption:"Every cause named, with its detail.", head:["Cause","Detail"], rows:[
    ["Genetic","About 50 per cent familial. More than twenty genes of cytoskeleton, sarcolemma and nuclear envelope. TTN truncation. Usually autosomal dominant"],
    ["Mitochondrial","Oxidative phosphorylation defects, in the pediatric population"],
    ["Autosomal recessive","Enzymes of fatty acid beta-oxidation"],
    ["X-linked","Dystrophin, as in Duchenne and Becker muscular dystrophies, from puberty into early adulthood"],
    ["Myocarditis","Documented progression in sequential biopsies, with Coxsackie B fingerprints in the myocardium"],
    ["Alcohol and toxins","Direct toxic effect, plus thiamine deficiency giving beriberi heart disease. Cobalt and chemotherapy drugs"],
    ["Peripartum","Late pregnancy to 5 months postpartum. Elevated antiangiogenic molecules cause functional ischemic injury"],
    ["Iron overload","Hereditary hemochromatosis or excessive transfusions. Enzyme interference and reactive oxygen species"],
    ["Supraphysiologic stress","Tachycardia, hyperthyroidism, infants of diabetic mothers, pheochromocytoma, cocaine, vasopressors"],
    ["Takotsubo","Broken heart syndrome, apex most affected, after extreme physical or psychological stress"]
  ]},
  {title:"Hypertrophic cardiomyopathy", caption:"Genetics, morphology and clinical features together.", head:["Item","Detail"], rows:[
    ["Definition","Myocardial hypertrophy with a poorly compliant left ventricle, abnormal diastolic filling and intermittent outflow obstruction"],
    ["Diagnosis","Leading cause of unexplained left ventricular hypertrophy, after excluding all other causes"],
    ["Differentials","Deposition diseases such as amyloidosis and Fabry disease, and hypertensive heart disease with subaortic septal hypertrophy"],
    ["Inheritance","Autosomal dominant with variable penetrance"],
    ["Genes","MYBP-C, beta-MHC or MYH7, cardiac troponin I and T, alpha-tropomyosin"],
    ["Direction","Gain-of-function, giving hypercontractility"],
    ["Morphology","Massive hypertrophy without dilation, asymmetric septal hypertrophy, banana-like configuration, fibrous endocardial plaque"],
    ["Histology","Massive cardiomyocyte hypertrophy, myofiber disarray, fibrotic narrowing of intramural arteries, interstitial and replacement fibrosis"],
    ["Clinical","Reduced stroke volume, outflow obstruction with a harsh systolic ejection murmur, focal ischemia, atrial fibrillation, mural thrombus, sudden death"]
  ]},
  {title:"Myocarditis", caption:"Causes, histology and outcome.", head:["Item","Detail"], rows:[
    ["Definition","Myocardial injury from infectious organisms or a primary inflammatory process"],
    ["Leading viruses","Coxsackie A and B, then echovirus and other enteroviruses, then influenza, cytomegalovirus and HIV"],
    ["Mechanisms","Direct cytopathic effect, or a destructive immune response"],
    ["Key feature","Myocardial dysfunction is disproportionate to the extent of myocyte injury"],
    ["Protozoa","Trypanosoma cruzi, endemic in parts of South America, progressing over 10 to 20 years"],
    ["Helminths","Trichinella spiralis, the most common helminthic cause"],
    ["Other agents","Toxoplasmosis, Lyme disease, diphtheria"],
    ["Immune-mediated","Postviral, poststreptococcal, lupus, drug hypersensitivity, transplant rejection, immune checkpoint inhibitors"],
    ["Unknown","Sarcoidosis and giant cell myocarditis"],
    ["Gross","Normal or slightly dilated. If infectious, small yellowish abscesses and patchy fibrosis"],
    ["Histologic patterns","Lymphocytic, the most common and non-specific; hypersensitivity with eosinophils; giant cell; Chagas with trypanosomes"],
    ["Clinical","Fatigue, dyspnea, palpitations, precordial discomfort, fever. Complete recovery most of the time, or heart failure, arrhythmias, sudden death, or dilated cardiomyopathy"]
  ]},
  {title:"Numbers to remember", caption:"Every figure quoted in this module.", head:["Number","What it refers to"], rows:[
    ["120 and 80 mmHg","Closed-phase transvalvular gradients for the mitral and aortic valves"],
    ["Seventh to ninth decade","Usual presentation of degenerative calcific aortic stenosis"],
    ["5, 3 and 2 years","Untreated survival after angina, syncope and congestive heart failure in aortic stenosis"],
    ["1 to 2 mm","Size of rheumatic verrucae"],
    ["1 to 5 mm","Size of nonbacterial thrombotic vegetations"],
    ["1 to 4 mm","Size of Libman-Sacks vegetations"],
    ["10 days to 6 weeks","Interval from streptococcal infection to acute rheumatic fever"],
    ["5 to 15 years","Usual age in acute rheumatic fever"],
    ["50 to 60 per cent","Share of damaged native valve endocarditis caused by Streptococcus viridans"],
    ["1 to 2 months","Window for early prosthetic valve endocarditis"],
    ["About 10 per cent","Culture-negative endocarditis"],
    ["6 weeks or more","Duration of antibiotic therapy in endocarditis"],
    ["98 per cent","Cure rate for low-virulence organisms"],
    ["60 to 90 per cent","Cure rate for enterococci and Staphylococcus aureus"],
    ["50 per cent","Mortality with gram-negative bacilli or fungi"],
    ["About 50 per cent","Share of dilated cardiomyopathy that is familial"],
    ["Two to three times normal","Weight of the heart in dilated cardiomyopathy"],
    ["Under 25 per cent","Ejection fraction in end-stage dilated cardiomyopathy, against a normal of 50 to 70 per cent"],
    ["20 to 50 years","Commonest age range for dilated cardiomyopathy"],
    ["10 to 50 per cent","Mortality of dilated cardiomyopathy"],
    ["5 months postpartum","Outer limit for peripartum cardiomyopathy"],
    ["70 years and older","Age of cardiac amyloidosis"],
    ["10 to 20 years","Interval to cardiac insufficiency in Chagas disease"]
  ]},
  {title:"Commonly confused", caption:"Pairs that are easy to swap.", head:["Pair","How to tell them apart"], rows:[
    ["Stenosis against insufficiency","Stenosis fails to open and gives pressure overload. Insufficiency fails to close and gives volume overload"],
    ["Calcific against rheumatic stenosis","Calcific disease heaps calcium on the cusps and spares the commissures. Rheumatic disease fuses them"],
    ["Aschoff against Anitschkow against Anichkov","Aschoff is the whole lesion, Anitschkow is the macrophage inside it, Anichkov is a cardiac muscle cell"],
    ["Janeway against Osler","Janeway is painless, on the palms and soles, and embolic. Osler is tender, in the finger pulp, and immunologic"],
    ["Acute against subacute endocarditis","Acute infects a normal valve with a virulent organism and needs surgery. Subacute infects a deformed valve with a low-virulence organism and often responds to antibiotics"],
    ["Marantic against Libman-Sacks","Marantic follows a hypercoagulable state and provokes no inflammation. Libman-Sacks follows immune complex deposition in lupus and scars the valve"],
    ["Verrucae against infective vegetations","Verrucae are sterile and confined to the line of closure. Infective vegetations contain organisms and are destructive"],
    ["Dilated against hypertrophic","Dilated is loss-of-function with systolic failure. Hypertrophic is gain-of-function with diastolic failure"],
    ["Hypertrophic against restrictive","Both fail in diastole, but hypertrophic has a massively thickened wall and restrictive has a normal-looking wall with biatrial dilation"],
    ["Mitral annular calcification against mitral stenosis","Annular calcification sits at the leaflet base and usually spares function. Rheumatic stenosis fuses the commissures and obstructs"],
    ["Functional against primary regurgitation","Functional regurgitation follows a stretched annulus in a dilated chamber, with normal leaflets. Primary regurgitation means the leaflets or their supports are diseased"],
    ["Arthralgia against arthritis","Arthralgia is pain alone and is a minor criterion. Arthritis adds swelling, warmth and redness and is major"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
