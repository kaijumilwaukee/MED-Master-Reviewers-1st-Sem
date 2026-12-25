/* PATHO20 1st Sem Finals · M12.1 Heart I (Intro, CHF, Congenital Diseases, Tumors)
   Source: our batch's trans (Dr. Lea Mae Patricia L. Dizon, October 14, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m12.1",
  short: "M12.1 · Heart I",
  meta: "Module 12.1 · Dr. Lea Mae Patricia L. Dizon · October 14, 2026",
  look: "vivid",
  sections: [
    {
      id: "m12.1-s1",
      title: "I. Introduction: Cardiac Structure and the Myocardium",
      blocks: [
        {t:"note", label:"Source note", text:"This module follows our batch's trans for Module 12, Heart I: Intro, CHF, Congenital Diseases, Tumors, from the discussion by Dr. Lea Mae Patricia L. Dizon on October 14, 2026, with material carried over from the Batch 2028 trans. Its book reference is Robbins and Cotran Pathologic Basis of Disease, 11th edition. The trans numbers 45 figures and 11 tables, but it uses the number Figure No. 14 twice, for right-sided heart failure and for liver histology, and the number Figure No. 33 twice, for tricuspid atresia and for aortic stenosis. Both pairs are reproduced here with their numbers as printed and are marked. Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}."},
        {t:"key", label:"The heart in numbers", items:[
          "The heart pumps more than 7,500 L of blood each day",
          "It is the first fully functional organ system, developing at around 8 weeks of age of gestation",
          "Heart weight varies according to the patient's body habitus and is approximately 0.4 to 0.5% of total body weight"
        ]},
        {t:"figure", slot:"m12.1-f1", label:"Figure No. 1", caption:"Gross image of the heart.", describes:"A gross photograph of a whole fixed human heart seen from the front against a green background, with the great vessels cut short at the top, the broad right ventricle on the viewer's left and the apex pointing down and to the viewer's right."},
        {t:"head", text:"Myocardium"},
        {t:"key", label:"Cardiac myocytes", items:[
          "Responsible for coordinated contraction, systole, and coordinated relaxation, diastole",
          "Terminally differentiated, meaning that when they are injured, they cannot readily replicate, unlike liver or skin cells",
          "There is a small number of myocardial stem cells; however, they have very limited replicative potential after neonatal life"
        ]},
        {t:"note", label:"Why terminal differentiation matters", text:"A liver or skin cell that dies is replaced by division of its neighbours, so the organ heals. A cardiac myocyte that dies is replaced by **scar**, because the surviving myocytes cannot divide to fill the gap. This single fact sits underneath almost everything in the heart modules: infarct scar, the irreversibility of ischemic damage, and why hypertrophy rather than hyperplasia is the heart's only way to grow."},
        {t:"figure", slot:"m12.1-f2", label:"Figure No. 2", caption:"Myocardial fibers in longitudinal section.", describes:"A high-power histology image of normal myocardium cut lengthways, showing pink branching muscle fibers running left to right with pale oval nuclei sitting in the centre of each fiber, and faint darker transverse lines, the intercalated discs, crossing the fibers at intervals."},
        {t:"key", label:"What the normal myocardium shows on histology", items:[
          "**Cardiac myocytes are arranged longitudinally**",
          "**The nuclei are centrally located**",
          "Intercalated discs can be appreciated between the cells"
        ]},
        {t:"note", label:"Centrally located nuclei", text:"This is the point that separates cardiac from skeletal muscle on a slide. **Skeletal** muscle has its nuclei pushed to the **periphery**, right under the sarcolemma. **Cardiac** muscle keeps its nucleus in the **centre** of the fiber. The intercalated disc, which is unique to cardiac muscle, carries the gap junctions that let the impulse pass from cell to cell."}
      ]
    },
    {
      id: "m12.1-s2",
      title: "II. The Valves",
      blocks: [
        {t:"prose", text:"**Heart valves maintain unidirectional blood flow.** The trans divides them into two types: semilunar valves and atrioventricular valves."},
        {t:"table", title:"Table · The two valve types", caption:"What each depends on, and which valves belong to it.", head:["Type","What it depends on","Which valves"], rows:[
          ["**Semilunar**","The integrity and coordinated movements of the cuspal attachments","**Pulmonary and aortic valves**"],
          ["**Atrioventricular**","The proper function of the leaflets, tendinous cords, and papillary muscles of the ventricular wall","**Mitral and tricuspid valves**"]
        ]},
        {t:"key", label:"Two facts about valve biology", items:[
          "The valves have a scant blood supply and are mainly nourished by diffusion",
          "The valvular epithelium does not have ABO or histocompatibility antigens. Therefore, cryopreserved valvular tissue can be transplanted without the need for crossmatching"
        ]},
        {t:"note", label:"Why the second fact is clinically useful", text:"Transplanted tissue is normally rejected because the recipient's immune system reads foreign **ABO** and **histocompatibility, HLA** antigens on the graft. Valve tissue carries neither, so it is **immunologically invisible**, and a cryopreserved homograft valve can be placed in any recipient without matching. The same scantiness of blood supply explains why valves heal badly and why an infected valve is so hard to sterilize with antibiotics alone."},
        {t:"figure", slot:"m12.1-f3", label:"Figure No. 3", caption:"Valves of the heart.", describes:"A gross photograph of a heart cut across at the level of the valve plane and viewed from above, against a black background, with the four valve orifices labelled: the aortic valve and the pulmonary valve at the top, the mitral valve on the left and the tricuspid valve at the bottom, and a small compass marking superior, inferior, anterior and posterior."}
      ]
    },
    {
      id: "m12.1-s3",
      title: "III. The Conduction System",
      blocks: [
        {t:"figure", slot:"m12.1-f4", label:"Figure No. 4", caption:"Cardiac conduction system.", describes:"A labelled diagram of the heart in coronal section with the conduction pathway drawn in yellow: the SA node high in the right atrium, the AV node at the interatrial septum, the bundle of His descending into the ventricular septum, the right and left bundle branches, and the Purkinje fibers fanning out through the ventricular walls."},
        {t:"flow", title:"The impulse, from pacemaker to ventricle", nodes:[
          {t:"SA node", sub:"Pacemaker. Located at the junction of the right atrial appendage and the superior vena cava"},
          {t:"AV node", sub:"Located along the interatrial septum on the right atrial side. The gatekeeper, ensuring that the atria contract before the ventricles"},
          {t:"Bundle of His", sub:"The AV bundle. Connects the right atrium to the ventricular septum"},
          {t:"Bundle branches", sub:"Right and left bundle branches stimulate their respective ventricles through arborization into the Purkinje network"}
        ]},
        {t:"note", label:"Why the SA node wins {MK}", text:"Although myocardial cells can depolarize spontaneously and function as pacemakers, the SA node depolarizes the fastest, at 60 to 100 beats per minute, making it the dominant pacemaker. Every pacemaker cell in the heart has its own intrinsic rate, and the fastest one sets the rhythm for all the others, because each of its impulses arrives before the slower cells have had time to reach threshold on their own. That principle, overdrive suppression, is why a conduction block lets a slower subsidiary pacemaker take over at a slower escape rate rather than stopping the heart outright."}
      ]
    },
    {
      id: "m12.1-s4",
      title: "IV. Blood Supply of the Heart",
      blocks: [
        {t:"figure", slot:"m12.1-f5", label:"Figure No. 5", caption:"Great vessels of the heart.", describes:"A labelled colour diagram of the heart and its great vessels, with the aorta arching over the top, the pulmonary trunk and pulmonary veins, and the superior and inferior vena cava entering the right atrium from above and below."},
        {t:"key", label:"Energy and oxygen", items:[
          "The heart primarily relies on oxidative phosphorylation for energy production, which explains why cardiac myocytes have a high density of mitochondria",
          "Cardiac myocytes require a constant supply of oxygenated blood. Without adequate oxygenated blood, the heart muscle becomes vulnerable to ischemia",
          "A blockage in one of the vessels supplying the heart can predispose the cardiac muscle to ischemia"
        ]},
        {t:"flow", title:"The sequence the blood supply follows", nodes:[
          {t:"Epicardial coronary arteries", sub:"**On the surface of the heart**"},
          {t:"Intramural arteries", sub:"**Penetrating the wall**"},
          {t:"Arterioles", sub:"**Resistance vessels**"},
          {t:"Capillaries", sub:"Approximately three capillaries supply each cardiac myocyte, a ratio of 1 myocyte to 3 capillaries"}
        ]},
        {t:"key", label:"Collateral circulation", items:[
          "The right and left main coronary arteries are important sources of blood supply; therefore, blockage of these arteries is undesirable",
          "Numerous intercoronary anastomoses provide connections between coronary vessels. These are called collateral circulation",
          "If a main coronary artery becomes blocked, these connections may provide an alternative blood supply, although it may not be sufficient"
        ]},
        {t:"note", label:"Oxidative phosphorylation as the weak point", text:"Because the heart makes almost all of its ATP by **oxidative phosphorylation**, which requires oxygen, it has essentially no anaerobic reserve. A skeletal muscle can run for a while on glycolysis and pay back an oxygen debt afterwards. A myocyte cannot, so within seconds of losing its blood supply its contraction fails, and within minutes it begins to die. Note that this same point returns in the hypertrophy section: an enlarged myocyte has a higher oxygen demand but no extra capillaries to meet it."}
      ]
    },
    {
      id: "m12.1-s5",
      title: "V. Effects of Aging on the Heart",
      blocks: [
        {t:"figure", slot:"m12.1-t1", label:"Tables No. 1", caption:"Changes in the aging heart.", describes:"A table in banded rows listing the age-related changes of the heart by compartment: under Chambers, increased left atrial cavity size, decreased left ventricular cavity size and a sigmoid-shaped ventricular septum; under Valves, aortic cusp calcification, fibrous mitral leaflet thickening, buckling of the mitral leaflets toward the left atrium and Lambl excrescences; under Epicardial coronary arteries, tortuosity, increased cross-sectional luminal area and calcific atherosclerotic plaques; under Myocardium, increased mass, increased subepicardial fat, brown atrophy, lipofuscin deposition, basophilic degeneration and amyloid deposits; and under Aorta, dilated ascending aorta with rightward shift, elongated thoracic aorta, sinotubular junction calcific deposits and elastic fragmentation with collagen accumulation."},
        {t:"table", title:"Table · The aging heart, change by change", caption:"Each change with the consequence the trans gives for it.", head:["Change","What happens","Consequence"], rows:[
          ["**Chambers**","The size of the left ventricular cavity decreases from the base toward the apex. The table also lists increased left atrial cavity size, decreased left ventricular cavity size, and a sigmoid-shaped ventricular septum","Less room to fill"],
          ["**Degenerative attrition**","Cardiac myocytes decrease in number as the heart ages","Fewer contractile units, and they cannot be replaced"],
          ["**Connective tissue**","**Connective tissue increases, leading to increased fibrosis**","Fibrosis makes the heart less compliant and more resistant to filling"],
          ["**Deposition of extracellular amyloid, transthyretin**","Amyloid accumulates in the interstitium","**Stiffens the heart and decreases diastolic filling**"],
          ["**Valvular changes**","Calcification and thickening of the cusps","**Major cause of ischemic heart diseases**"]
        ]},
        {t:"note", label:"Compliance", text:"**Compliance** is how readily a chamber stretches to accept volume for a given rise in pressure. A **less compliant** ventricle needs a **higher filling pressure** to take in the same volume, and that raised pressure is passed backwards into the atrium and then into the lungs. Both of the age changes above, fibrosis and amyloid, act by reducing compliance, which is why the aged heart tends toward **diastolic** rather than systolic failure."}
      ]
    },
    {
      id: "m12.1-s6",
      title: "VI. Overview of Cardiac Pathophysiology",
      blocks: [
        {t:"prose", text:"The trans frames every cardiac disease that follows as one of six ways the pump can fail. Learning them as a list makes the rest of the module easier, because each congenital lesion and each acquired disease is an example of one of them."},
        {t:"table", title:"Table · The six mechanisms of cardiac dysfunction", caption:"Each mechanism with what goes wrong.", head:["Mechanism","What goes wrong"], rows:[
          ["**Pump failure**","**Most common type of failure.** The cardiac muscles contract weakly, which is systolic dysfunction"],
          ["**Obstruction to flow**","Lesions that prevent valve opening or cause increased ventricular chamber pressure"],
          ["**Regurgitant flow**","Allows backflow of blood, which means the unidirectional flow of blood is not maintained. Increased volume workload, so the volume that remains on the other chamber would be increased"],
          ["**Shunted flow of blood**","Diverts blood inappropriately, giving pressure and volume overloads. Blood does not flow normally because of pressure and volume overloads. This is seen in congenital heart diseases"],
          ["**Disorders of cardiac conduction**","There are uncoordinated impulses or blocked conduction pathways, giving arrhythmias and eventually death"],
          ["**Rupture of the heart or major vessels**","Loss of circulatory continuity gives massive blood loss, hence hypotensive shock, leading to death"]
        ]}
      ]
    }
    ,
    {
      id: "m12.1-s7",
      title: "VII. Heart Failure and the Adaptive Mechanisms of the Heart",
      blocks: [
        {t:"key", label:"Heart failure", items:[
          "**Also known as congestive heart failure**",
          "Condition in which the heart cannot pump blood to adequately meet the metabolic demands of peripheral tissues or can do so only at elevated filling pressures",
          "End stage of many forms of chronic heart disease"
        ]},
        {t:"note", label:"Reading the definition carefully", text:"The clause or can do so only at elevated filling pressures is the part students skip. It means a patient whose cardiac output is still normal can already be in heart failure, provided the heart is buying that output at the cost of a high filling pressure. That raised pressure is what backs up into the lungs or the body and produces the congestion that gives the disease its other name."},
        {t:"head", text:"Adaptive mechanism 1: the Frank-Starling mechanism"},
        {t:"flow", title:"Frank-Starling", nodes:[
          {t:"Filling volumes rise", sub:"**Increased filling volumes of heart chambers**"},
          {t:"Heart dilates", sub:"**Dilate the heart**"},
          {t:"Myocytes stretch", sub:"**Stretch cardiac myocytes**"},
          {t:"More cross-bridges", sub:"**Increased actin-myosin cross-bridge formation**"},
          {t:"Stronger beat", sub:"**Increased systolic contraction**"}
        ]},
        {t:"note", label:"Why stretch strengthens contraction", text:"Stretching a sarcomere slides the thin actin filaments outward so that more of their binding sites line up with the myosin heads, and more **actin-myosin cross-bridges** can form on the next beat. Within limits, a fuller ventricle therefore contracts harder. Past those limits the filaments overlap too little, the curve turns downward, and dilation becomes failure rather than compensation."},
        {t:"head", text:"Adaptive mechanism 2: activation of neurohumoral systems"},
        {t:"table", title:"Table · The three neurohumoral responses", caption:"Each mediator with what it does.", head:["Response","Effect"], rows:[
          ["**Norepinephrine release**","**Increased heart rate and increased contractility**"],
          ["**Activation of RAAS**","**Salt and water retention**"],
          ["**ANP release**","**Counteracts RAAS, causing diuresis**"]
        ]},
        {t:"note", label:"RAAS against ANP", text:"**RAAS**, the renin-angiotensin-aldosterone system, reads the fall in renal perfusion as volume loss and retains salt and water to restore filling. **ANP**, atrial natriuretic peptide, is released by atrial myocytes when they are stretched by that same extra volume, and it pushes the opposite way by causing **diuresis**. The two systems are therefore a pair of opposing arms, and in established failure the RAAS arm wins, which is why the retained fluid becomes part of the disease rather than part of the fix, and why **diuretics and ACE inhibitors** appear in the treatment list."},
        {t:"head", text:"Adaptive mechanism 3: myocardial adaptations"},
        {t:"key", label:"Myocardial adaptations", items:[
          "Cardiac hypertrophy is a compensatory response due to an increase in mechanical work",
          "Ventricular remodeling is a collective molecular structural change in the heart that would adapt it to the stress or to the pressure or volume overload that the heart is experiencing"
        ]},
        {t:"figure", slot:"m12.1-f6", label:"Figure No. 6", caption:"Photomicrograph of normal myocardium (C) and abnormal myocardium showing cellular hypertrophy (D).", describes:"Two histology panels at the same magnification. Panel C shows normal myocardial fibers of even width with small central nuclei. Panel D shows the same tissue with one centrally placed myocyte that is conspicuously broader than its neighbours and carries an enlarged, darker nucleus, circled for emphasis."},
        {t:"key", label:"What Figure No. 6 teaches", items:[
          "These images were taken at the same magnification",
          "In panel D the cardiac myocyte is enlarged, as seen in the centrally located cell",
          "Myocyte hypertrophy does not really correlate with an increase in capillary density, which means that myocytes will increase in size but capillaries do not follow",
          "As the cells enlarge, their oxygen demand increases, but the blood supply may become insufficient to meet this increased demand",
          "Cardiac myocytes rely mainly on oxidative phosphorylation for energy production. Therefore, an inadequate oxygen supply makes them more susceptible to ischemic damage",
          "Eventually, ischemia-related decompensation may occur, leading to heart failure"
        ]},
        {t:"note", label:"The central paradox of hypertrophy", text:"Hypertrophy is the heart's answer to extra work, and in the short run it works. But the myocyte grows while its **capillary supply does not**, so each enlarged cell is further from its nearest capillary and consumes more oxygen than before. The adaptation therefore creates the very vulnerability that undoes it. Every arrow in this module that ends in heart failure passes through this step."}
      ]
    },
    {
      id: "m12.1-s8",
      title: "VIII. Patterns of Hypertrophy",
      blocks: [
        {t:"table", title:"Table · Pressure-overload against volume-overload hypertrophy", caption:"Where the new sarcomeres go, and what shape the heart takes.", head:["Feature","Pressure-overload","Volume-overload"], rows:[
          ["New sarcomeres","Assembled in parallel to the long axes of cells","**Assembled in series with existing sarcomeres**"],
          ["Effect on the cell","**Expands the cross-sectional area of myocytes**","Lengthens the myocyte"],
          ["Effect on the chamber","Concentric increase in wall thickness of the heart","**Ventricular dilation**"],
          ["Wall thickness","Increased","**May be increased, normal, or decreased**"],
          ["Most common causes","**Hypertension, aortic stenosis**","**Valvular regurgitation**"],
          ["Best measure of hypertrophy","Wall thickness","Heart weight is the best measure of hypertrophy in dilated hearts"]
        ]},
        {t:"note", label:"Parallel against series, and why it decides the shape", text:"A sarcomere added **in parallel** sits alongside the existing ones, so the cell gets **wider** and the wall gets **thicker** without the cavity enlarging. That is **concentric** hypertrophy, the answer to a pressure load such as hypertension or aortic stenosis, where the heart must generate higher pressure. A sarcomere added **in series** sits end to end with the existing ones, so the cell gets **longer** and the chamber **dilates**. That is **eccentric** hypertrophy, the answer to a volume load such as valvular regurgitation, where the heart must accommodate more blood. This is why **heart weight**, and not wall thickness, is the honest measure in a dilated heart: the wall may be thinned by the dilation even though a great deal of muscle has been added."},
        {t:"figure", slot:"m12.1-f7", label:"Figure No. 7", caption:"Patterns of hypertrophy.", describes:"Three cross-sections of the left ventricle. The centre of the right-hand group is a normal heart with a moderate cavity and even wall. The heart on the left of panel B has a markedly thickened wall around a small cavity, which is pressure hypertrophy. The heart on the right of panel B has a greatly enlarged cavity with a comparatively thin wall, which is volume hypertrophy."},
        {t:"key", label:"Reading Figure No. 7", items:[
          "In the center of the picture of the right is a normal heart",
          "The heart on the left of picture B is the heart with pressure-hypertrophy",
          "The heart on the right of picture B is the heart with volume-hypertrophy"
        ]},
        {t:"flow", title:"From extra work to failure", nodes:[
          {t:"Demand rises", sub:"**Increase in metabolic demands**"},
          {t:"Heart adapts", sub:"**Increase in mass, heart rate and contractility**"},
          {t:"Oxygen use rises", sub:"**Increased oxygen consumption**"},
          {t:"Ischemia", sub:"**Vulnerable to ischemia-related decompensation**"},
          {t:"Heart failure", sub:"**The end point of the sequence**"}
        ]},
        {t:"figure", slot:"m12.1-f8", label:"Figure No. 8", caption:"Summary of cardiac hypertrophy causes and sequences. {HL}", describes:"A flow diagram in boxes. At the top, pressure overload and volume overload feed into mechanical stretch of the myocyte, which activates stretch-sensitive receptors and releases growth factors and vasoactive agents. These converge on altered gene expression in the myocyte, producing increased protein synthesis, increased myofilament number and cell enlargement, with the lower boxes listing the fibrosis, the immediate-early genes and the fetal gene program that accompany it."},
        {t:"key", label:"The molecular accompaniments of hypertrophy", items:[
          "Fibrosis, giving resistance to diastolic filling, so the heart is not compliant",
          "Induction of immediate-early genes: FOS, JUN, MYC, EGR1",
          "Induction of fetal gene program: fetal forms of myosin, natriuretic peptides, collagen"
        ]},
        {t:"note", label:"The fetal gene program", text:"Under sustained stress the adult myocyte switches back on genes it last used in fetal life, producing **fetal isoforms of myosin**, **natriuretic peptides** and **collagen**. The fetal myosin contracts more slowly but uses less ATP, which is economical under stress but weaker. This is also the molecular reason that **BNP**, a natriuretic peptide, rises in heart failure and can be used as a serum marker, which the diagnosis section returns to."},
        {t:"key", label:"Two must-know qualifiers {MK}", items:[
          "DEGREE OF ANATOMIC ABNORMALITY DOES NOT EQUAL SEVERITY OF DYSFUNCTION",
          "Physiologic hypertrophy: aerobic exercise associated with volume-overload hypertrophy with increased capillary density, decreased heart rate and blood pressure"
        ]},
        {t:"note", label:"Why the athlete's heart is different", text:"The athlete's heart is the one hypertrophy that does not carry the paradox from the previous section, because in **physiologic** hypertrophy the **capillary density increases** along with the muscle. The supply grows with the demand, so there is no ischemic penalty, and the resting heart rate and blood pressure fall rather than rise. Pathologic hypertrophy adds muscle without adding supply."}
      ]
    },
    {
      id: "m12.1-s9",
      title: "IX. Left-Sided Heart Failure",
      blocks: [
        {t:"key", label:"How heart failure is categorized", items:[
          "Left-sided: blood backs up into the LUNGS. The trans's memory aid is **L to L**",
          "Right-sided: blood backs up into the BODY. The trans's memory aid is **R equals rest of the body**",
          "The cardiovascular system is a closed circuit, so left-sided and right-sided heart failure may occur independently, and sometimes they may co-exist, which is biventricular heart failure"
        ]},
        {t:"key", label:"Most common causes of left-sided heart failure", items:[
          "Ischemic heart disease, which is the most common",
          "**Hypertension**",
          "**Aortic and mitral valvular disease**",
          "**Primary myocardial disease**"
        ]},
        {t:"figure", slot:"m12.1-f9", label:"Figure No. 9", caption:"Normal histology of the lungs.", describes:"A low-power histology image of normal lung showing a honeycomb of open alveolar spaces separated by thin pink alveolar walls, with the airspaces empty and aerated."},
        {t:"prose", text:"**In normal histology, thin alveolar walls, aerated.** This is the baseline against which the next figure is read."},
        {t:"figure", slot:"m12.1-f10", label:"Figure No. 10", caption:"Pulmonary edema.", describes:"Two histology panels of lung. The left panel shows alveolar spaces filled with homogeneous pale pink floccular material instead of air, with capillaries in the alveolar walls engorged with red blood cells. The right panel is a higher-power view in which several large macrophages with coarse golden-brown granular cytoplasm, the heart failure cells, lie within the alveolar spaces."},
        {t:"key", label:"Reading the pulmonary edema figure", items:[
          "So, what is abnormal here is that instead of air filling your alveolar spaces, the center of the alveolar sacs are filled with floccular pink material",
          "If there is fluid in the lungs, what is your diagnosis? There is pulmonary edema",
          "Also, there are red blood cells that are filling out the capillaries within the alveolar walls, and this is indicative of pulmonary congestion",
          "Heart failure cells, the brown-colored cells on the right image, are actually macrophages that engulf hemosiderin, hence they have brownish discoloration"
        ]},
        {t:"case", label:"Question", prompt:"In what organ do you see your heart failure cells? In the Lungs. And the qualifier the lecturer added: when you have heart failure cells, it is not really pathognomonic of left-sided heart failure but it is a good clue that you have a left-sided heart failure. If you have manifestations of the lung, that is left-sided heart failure."},
        {t:"note", label:"Where the brown pigment comes from", text:"Congested alveolar capillaries leak red cells into the airspace. Alveolar macrophages phagocytose them, break down the haemoglobin, and store the iron as **hemosiderin**, which is the golden-brown granular pigment. The cell is therefore a hemosiderin-laden alveolar macrophage, and **heart failure cell** is simply its clinical name."}
      ]
    }
    ,
    {
      id: "m12.1-s10",
      title: "X. Clinical Manifestations of Left-Sided Heart Failure",
      blocks: [
        {t:"figure", slot:"m12.1-f11", label:"Figure No. 11", caption:"Signs and symptoms of left sided failure.", describes:"A cartoon of a breathless patient sitting forward and coughing, with labels radiating from the figure: on the left, elevated pulmonary capillary wedge pressure, pulmonary congestion, cough, crackles, wheezes, blood-tinged sputum and tachypnea, and on the right, restlessness, confusion, orthopnea, exertional dyspnea, fatigue and cyanosis, with paroxysmal nocturnal dyspnea boxed at the top."},
        {t:"key", label:"The sequence of symptoms", items:[
          "For the earliest manifestations of left-sided heart failure pertaining to the lungs, you have your pulmonary congestion",
          "Patients may also exhibit exertional dyspnea, and eventually, orthopnea",
          "Orthopnea is defined as when the dyspnea that occurs in a supine position disappears when the patient sits or stands",
          "Paroxysmal nocturnal dyspnea, PND, occurs when the patient has difficulty breathing at night",
          "When PND progresses, it eventually leads to dyspnea at rest in severe cases",
          "Tachycardia, as a form of compensation, with the S3 and S4 heart sounds"
        ]},
        {t:"note", label:"Why lying down makes it worse", text:"Standing holds a large volume of blood in the dependent veins of the legs and abdomen. Lying flat returns that volume to the chest, raising pulmonary venous pressure and pushing more fluid into the alveoli. That is **orthopnea**, relieved by sitting up. **Paroxysmal nocturnal dyspnea** is the same mechanism given hours to work: fluid reabsorbed from the legs overnight accumulates in the lungs until the patient wakes abruptly, gasping. The progression from exertional dyspnea, to orthopnea, to PND, to dyspnea at rest is therefore a measure of how much reserve has been lost."},
        {t:"figure", slot:"m12.1-f12", label:"Figure No. 12", caption:"Normal heart (A) and cardiomegaly (B) on chest X-ray.", describes:"Two chest radiographs side by side. In panel A the cardiac silhouette occupies less than half the width of the thorax. In panel B the cardiac silhouette is grossly widened, filling much more than half the transverse diameter of the chest, which is cardiomegaly."},
        {t:"key", label:"Reading the chest film", items:[
          "**Normal heart (A) and cardiomegaly (B)**",
          "When you see cardiomegaly on X-ray, you think of heart failure as well",
          "Other than X-ray findings in cardiomegaly, you can also hear the S3 and S4 heart sounds"
        ]},
        {t:"note", label:"S3 and S4", text:"**S3** is produced when blood rushes into a ventricle that is already dilated and full, which is why it accompanies **volume overload and systolic failure**. **S4** is produced when the atrium contracts against a **stiff**, poorly compliant ventricle, which is why it accompanies **pressure overload and diastolic dysfunction**. Both are low-pitched sounds heard after S2 and before S1 respectively, and together they are the auscultatory counterpart of the two failure patterns set out in the next table."},
        {t:"figure", slot:"m12.1-f13", label:"Figure No. 13", caption:"Left: valvular regurgitation showing backward blood flow. Right: comparison of normal cardiac rhythm and atrial fibrillation, demonstrating disorganized atrial electrical activity and an irregular heartbeat.", describes:"A composite figure. On the left, a cut heart with a yellow arrow marking blood flowing backwards through an incompetent valve, labelled regurgitation, beside a small diagram of normal forward flow. On the right, two pairs of heart diagrams and rhythm strips, the upper showing an organized regular rhythm and the lower showing the chaotic baseline and irregular ventricular response of atrial fibrillation."},
        {t:"prose", text:"Another manifestation is regurgitation. Patients are prone to having atrial fibrillation, uncoordinated contractions of the atrium."},
        {t:"head", text:"Effects on other organs"},
        {t:"table", title:"Table · Kidney and brain in left-sided failure", caption:"What happens, and why.", head:["Organ","What happens"], rows:[
          ["**Kidneys**","Moderate heart failure may affect the kidneys as there is a decrease in the blood supply going to the kidneys. As a compensatory mechanism, the RAAS will be activated and would cause salt and water retention"],
          ["**Brain**","Advanced cardiac heart failure may eventually affect the brain due to hypoperfusion to the brain causing encephalopathy, eventually stupor and coma"]
        ]}
      ]
    },
    {
      id: "m12.1-s11",
      title: "XI. Systolic Against Diastolic Dysfunction",
      blocks: [
        {t:"table", title:"Table No. 2 · Left-sided heart failure dysfunctions", caption:"The trans's own Table No. 2, reproduced in full.", head:["Feature","Systolic","Diastolic"], rows:[
          ["Phase affected","**Contraction**","**Relaxation**"],
          ["The defect","Progressive deterioration of myocardial contractile function, which is pump failure","Inability of the heart chamber to expand and fill sufficiently; the ventricle is stiff and cannot relax"],
          ["Ejection fraction","Decreased LVEF under 40%, giving HFrEF. Normal is 50 to 70%","**Preserved LVEF over 50%, giving HFpEF**"],
          ["Causes","**Ischemic injury, hypertension, valvular disease, ventricular dilation**","Hypertension, left ventricular hypertrophy, myocardial fibrosis, constrictive pericarditis, amyloid deposition"],
          ["Patient and overload","**Due to volume overload, giving eccentric hypertrophy**","Older and female. Obesity and type II diabetes mellitus. Due to pressure overload, giving concentric hypertrophy"]
        ]},
        {t:"key", label:"Forward and backward failure", items:[
          "Forward failure: decreased cardiac output and tissue perfusion",
          "Backward failure: pooling of blood in the veins"
        ]},
        {t:"figure", slot:"m12.1-fsd", label:"Figure · Review, systolic against diastolic dysfunction", caption:"The review diagram printed without a figure number in the trans.", describes:"A comparison diagram in three columns labelled Normal, Systolic Dysfunction and Diastolic Dysfunction, each showing a small heart in section with its ventricular cavity and wall drawn to scale. The systolic column shows a dilated thin-walled ventricle with reduced emptying, and the diastolic column shows a thick-walled ventricle with a small cavity that fills poorly."},
        {t:"key", label:"The lecturer's summary of the review figure", items:[
          "For systolic dysfunction, the heart cannot pump efficiently, blood may pool, and **ejection fraction is affected or decreased**",
          "For diastolic dysfunction, there is not enough filling during relaxation, and **ejection fraction is generally preserved**"
        ]},
        {t:"note", label:"Why ejection fraction can be normal in a failing heart", text:"**Ejection fraction** is stroke volume divided by end-diastolic volume, a **ratio**, not an absolute output. In diastolic dysfunction the ventricle only takes in a small volume, and it ejects a normal **fraction** of that small volume, so the ratio looks fine while the actual stroke volume is low. This is why **HFpEF**, heart failure with preserved ejection fraction, is a real diagnosis rather than a contradiction, and why a normal echo ejection fraction never excludes heart failure."}
      ]
    },
    {
      id: "m12.1-s12",
      title: "XII. Right-Sided Heart Failure",
      blocks: [
        {t:"figure", slot:"m12.1-f14", label:"Figure No. 14", caption:"Right-sided heart failure.", describes:"A labelled summary diagram with the right side of the heart in the centre. Arrows run backward from the right atrium into the liver, kidneys, abdomen and lower limbs, each organ captioned with its consequence, while the lower band contrasts the right side pumping blood into the lungs with failure happening because of increased pulmonary vascular resistance."},
        {t:"note", label:"Source note on the figure number", text:"The trans prints two different figures both numbered Figure No. 14, this one for right-sided heart failure and the liver histology below. Both are reproduced with the numbers as printed, and the second is marked **(second)**."},
        {t:"key", label:"The mechanism", items:[
          "If the right side of the heart is having a hard time to pump blood, the blood will pull back to the rest of the body",
          "It occurs when the right ventricle cannot pump blood effectively into the pulmonary circulation. As a result, blood backs up into the systemic venous circulation, causing congestion and fluid accumulation in various parts of the body",
          "The primary manifestation of right-sided heart failure is systemic venous congestion, which leads to fluid accumulation throughout the body"
        ]},
        {t:"table", title:"Table · Organs affected in right-sided heart failure", caption:"Each organ with its manifestation.", head:["Organ","Manifestation"], rows:[
          ["**Liver**","**Hepatomegaly**"],
          ["**Kidney**","**Renal failure**"],
          ["**Lower extremities**","**Peripheral edema**, and in **bedridden patients, sacral edema**"],
          ["**Abdomen**","**Ascites**"]
        ]},
        {t:"prose", text:"Fluid may also accumulate in other areas, resulting in dependent edema, pleural effusion, and pericardial effusion. These manifestations occur because increased systemic venous pressure promotes fluid leakage from blood vessels into surrounding tissues and body cavities."},
        {t:"key", label:"The most common cause {HL}", items:[
          "Common cause of right-sided heart failure: left-sided heart failure",
          "If the left side of the heart fails, the right side will also be bound to fail",
          "When the left ventricle fails to pump blood effectively, pressure builds up in the pulmonary circulation. This increases the workload of the right ventricle, which may eventually weaken and fail"
        ]},
        {t:"key", label:"When the right side fails on its own {OT}", items:[
          "Left heart failure is also associated with an increase in pulmonary circulation, for example chronic lung disorders",
          "However, there are individuals who are predisposed to having right-sided heart failure, specifically those with chronic lung diseases, also known as cor pulmonale",
          "Cor pulmonale will primarily affect the pulmonary circulation; however, in right-sided heart failure the rest of the body is affected",
          "Other disorders that will implicate pulmonary circulation: primary pulmonary hypertension, recurrent pulmonary thromboembolism, pulmonary vessel constriction"
        ]},
        {t:"note", label:"Cor pulmonale against ordinary right heart failure", text:"The distinction the lecturer draws is worth keeping. **Cor pulmonale** is right ventricular enlargement and failure caused by disease of the **lungs or pulmonary vasculature**, so the problem starts in the chest. Right heart failure that follows **left** heart failure starts in the left ventricle. By convention, right ventricular failure caused by left-sided disease is **not** called cor pulmonale, even though the right ventricle fails in both."},
        {t:"figure", slot:"m12.1-f14b", label:"Figure No. 14 (second)", caption:"Histology of liver showing central veins and portal triad. Review: normal histology of the liver.", describes:"A low-power histology image of normal liver showing cords of hepatocytes radiating from a central vein, with a portal triad containing a bile duct, a portal venule and a hepatic arteriole at the corner of the lobule."},
        {t:"key", label:"Why the liver is affected", items:[
          "Blood will pull back into different organs, for instance, liver",
          "The liver is particularly affected because blood drainage from the liver becomes impaired, resulting in hepatic venous congestion",
          "In right-sided heart failure the systemic circulation is engorged"
        ]},
        {t:"figure", slot:"m12.1-f15", label:"Figure No. 15", caption:"Gross and microscopic nutmeg liver.", describes:"Two panels. The left panel is a gross photograph of a cut liver surface with a mottled pattern of dark red congested areas alternating with paler tan areas, resembling a cut nutmeg. The right panel is a histology image in which the zones around the central veins are dark with congested sinusoids while the periportal tissue is pale and preserved."},
        {t:"key", label:"Nutmeg liver", items:[
          "**Alternating red and tan appearance**",
          "**Microscopically, chronic passive congestion can be seen**",
          "Red areas on the right side are congested areas which affect centrilobular areas, which is the area of the central vein",
          "**However, the portal triad remains unaffected**",
          "In uncomplicated early congestion, the most prominent changes occur around the central veins"
        ]},
        {t:"note", label:"Why the damage is centrilobular", text:"Blood enters the hepatic lobule at the **portal triad** and leaves at the **central vein**, so the periportal hepatocytes get the first and best-oxygenated blood and the centrilobular hepatocytes get the last and poorest. Congestion raises pressure from the **central vein** backwards, so the centrilobular zone is both the most congested and the least oxygenated, and it is the zone that dies first. That is the whole explanation for the nutmeg pattern: dark congested centrilobular zones against pale surviving periportal tissue."}
      ]
    },
    {
      id: "m12.1-s13",
      title: "XIII. Diagnosis and Treatment of Heart Failure",
      blocks: [
        {t:"table", title:"Table · Diagnosis and treatment", caption:"Everything the trans lists for each.", head:["","Items"], rows:[
          ["**Diagnosis**","**History and physical examination.** Serum marker: serum B-type natriuretic factor, BNP, which indicates the extent of chronic heart failure. 2D-echo, which measures ejection fraction, wall motion, valvular function, possible mural thrombosis"],
          ["**Treatment**","Correct the underlying cause. **Salt restriction.** Diuretics, positive inotropes, ACE inhibitors. **Cardiac resynchronization therapy.** Mechanical ventricular assist device"]
        ]},
        {t:"note", label:"Why each treatment works", text:"Each item on the treatment list attacks one of the adaptive mechanisms from section VII. **Salt restriction and diuretics** undo the salt and water retention driven by RAAS. **ACE inhibitors** block RAAS itself, at the step that makes angiotensin II. **Positive inotropes** strengthen contraction when the Frank-Starling reserve is exhausted. **Cardiac resynchronization therapy** paces the two ventricles to contract together when conduction disease has made them contract out of step. The **ventricular assist device** takes over the pumping mechanically when nothing else is left."}
      ]
    }
    ,
    {
      id: "m12.1-s14",
      title: "XIV. Congenital Heart Disease: Definition, Categories and Incidence",
      blocks: [
        {t:"key", label:"Congenital heart disease", items:[
          "Abnormalities of the heart or great vessels present at birth",
          "Occurs due to faulty embryogenesis at 3 to 8 weeks age of gestation"
        ]},
        {t:"table", title:"Table · The three categories of congenital heart disease", caption:"Each category with what goes wrong.", head:["Category","What goes wrong"], rows:[
          ["**Septal defects**","**Incomplete, holes in the heart**"],
          ["**Stenotic lesions**","When a heart valve or blood vessel is abnormally narrowed or constricted, obstructing blood flow. Happens at the level of the valves, wherein valves become stiff"],
          ["**Outflow tract anomalies**","Occur when the outflow tracts or great vessels develop abnormally, resulting in improper connections or positioning of the major blood vessels. Inappropriate routing of the great vessels from the ventricles or any coronary arteries"]
        ]},
        {t:"key", label:"Incidence", items:[
          "Small muscular ventricular septal defects or atrial septal defects: 5% of live births",
          "Bicuspid aortic valve: 1 to 2% beyond infancy",
          "**More serious defects: 1% worldwide**"
        ]},
        {t:"figure", slot:"m12.1-t3", label:"Table No. 3", caption:"Frequencies of congenital cardiac malformations.", describes:"A table of congenital cardiac malformations with their incidence per million live births and percentage in brackets: ventricular septal defect 4,482 and 42 percent; atrial septal defect 1,043 and 10 percent; pulmonary stenosis 836 and 8 percent; patent ductus arteriosus 781 and 7 percent; tetralogy of Fallot 577 and 5 percent; coarctation of the aorta 492 and 5 percent; atrioventricular septal defect 396 and 4 percent; aortic stenosis 388 and 4 percent; transposition of the great arteries 388 and 4 percent; truncus arteriosus 136 and 1 percent; total anomalous pulmonary venous connection 120 and 1 percent; tricuspid atresia 118 and 1 percent; with a total of 9,757."},
        {t:"table", title:"Table typed from Table No. 3 · The malformations by frequency", caption:"The six most frequent, in order.", head:["Rank","Malformation","Incidence per million live births","Percent"], rows:[
          ["1","Ventricular septal defect","4,482","42"],
          ["2","Atrial septal defect","1,043","10"],
          ["3","Pulmonary stenosis","836","8"],
          ["4","Patent ductus arteriosus","781","7"],
          ["5","Tetralogy of Fallot","577","5"],
          ["6","Coarctation of the aorta","492","5"]
        ], fromFig:"m12.1-t3"}
      ]
    },
    {
      id: "m12.1-s15",
      title: "XV. Etiology and Pathogenesis of Congenital Heart Disease {OT}",
      blocks: [
        {t:"figure", slot:"m12.1-f16", label:"Figure No. 16", caption:"Cardiac morphogenesis.", describes:"A sequence diagram of heart development, moving left to right from the cardiac crescent, to the linear heart tube, to the looping heart, to the four-chambered heart, with the contributions of the right and left atria and of the right and left ventricles colour-coded at each stage."},
        {t:"key", label:"Why congenital heart disease happens", items:[
          "Happens due to errors during migration of cells and reshaping of tissue during cardiac morphogenesis",
          "Clinical manifestations would depend on the timing of your environmental insult and what step of morphogenesis is affected"
        ]},
        {t:"table", title:"Table · Causes of congenital heart disease", caption:"The three groups the trans gives.", head:["Group","Detail"], rows:[
          ["**Environmental exposures**","**Congenital rubella infection, teratogens, gestational diabetes**"],
          ["**Nutritional factors**","Folate supplementation during early pregnancy reduces congenital heart disease incidence"],
          ["**Genetic factors**","Best established causes, but a minority of cases"]
        ]},
        {t:"table", title:"Table · The named genetic causes", caption:"Each syndrome with its gene or chromosome and its cardiac lesion.", head:["Genetic cause","Detail"], rows:[
          ["**Trisomy 21, Down syndrome**","**Most common known genetic cause**"],
          ["**DiGeorge syndrome**","Deletion of chromosome 22q11.2, involving the TBX1 transcription factor"],
          ["**Notch pathway mutation**","Bicuspid aortic valve through NOTCH1; tetralogy of Fallot through JAG1 and NOTCH2"],
          ["**Fibrillin mutation**","Marfan syndrome, with valvular defects and aortic aneurysms"]
        ]},
        {t:"note", label:"The qualifier that matters most for the exam", text:"Remember: in 90% of infants presenting with congenital heart disease, the causes are unknown. The named genetic syndromes are the best understood causes precisely because they are identifiable, but they account for a **minority** of cases. Keep these two statements together, because they are easy to confuse: the genetic causes are the best established, and they are still the minority."},
        {t:"key", label:"Signaling pathways affected", items:[
          "Proper orchestration of these remarkable transformations depends on a network of transcription factors",
          "**WNT**",
          "**Hedgehog**",
          "**Vascular endothelial growth factor, VEGF**",
          "**Transforming growth factor-beta, TGF-beta**",
          "**Bone morphogenic protein, BMP**",
          "**Fibroblast growth factor, FGF**",
          "**Notch pathways**"
        ]}
      ]
    },
    {
      id: "m12.1-s16",
      title: "XVI. Formation of the Heart and the Normal Blood Flow {BK}",
      blocks: [
        {t:"figure", slot:"m12.1-f17", label:"Figure No. 17", caption:"Formation of the heart.", describes:"A multi-stage embryological diagram showing the cardiac precursors migrating from the lateral mesoderm to the midline, the formation of the beating heart tube, the looping of the tube, and the septation that produces the four chambers, each stage annotated with its day of development."},
        {t:"note", label:"Scope note", text:"Doc did not discuss this part thoroughly but she said to review our embryology. The detail below is from the **book** {BK} and is included so the figure can be read, not because it was lectured on."},
        {t:"key", label:"The first and second heart fields", items:[
          "Derived from cells in the lateral mesoderm, the earliest cardiac precursors move to the midline in two migratory waves, called the first and second heart fields, within the first 15 days of fetal development",
          "These multipotent progenitor cells can produce all the major cell types of the heart: endocardium, myocardium, and smooth muscle cells",
          "Cells in the first wave will form the developing left ventricle",
          "Those in the second wave will form the outflow tract, right ventricle, and most of the atria",
          "Thus, defects in this process can explain some of the congenital heart diseases involving discrete structures"
        ]},
        {t:"table", title:"Table · The two milestone days", caption:"What is complete by each.", head:["Day","What has happened"], rows:[
          ["**Day 20 of development**","The nascent heart has become a beating tube, which begins to form the basic heart chambers roughly 8 days later. Neural crest-derived cells migrate into the outflow tract, where they participate in the septation of the aortic and pulmonic outflow tracts and the formation of the aortic arch. Interstitial connective tissue expands to become definitive endocardial cushions that will form the atrioventricular canals and outflow tracts"],
          ["**Day 50 of development**","Further septation of the ventricles, atria, and atrioventricular valves produces a four-chambered heart"]
        ]},
        {t:"figure", slot:"m12.1-f18", label:"Figure No. 18", caption:"Blood flow of the heart.", describes:"A colour diagram of the heart with blue arrows tracing deoxygenated blood from the venae cavae through the right atrium, tricuspid valve, right ventricle and pulmonary valve to the lungs, and red arrows tracing oxygenated blood from the pulmonary veins through the left atrium, mitral valve, left ventricle and aortic valve into the aorta."},
        {t:"flow", title:"The circuit, in the lecturer's own words", nodes:[
          {t:"Vena cava", sub:"From your vena cava, it will go to your right atrium"},
          {t:"Tricuspid valve", sub:"Passing by your tricuspid valve going to your right ventricle"},
          {t:"Pulmonary valve", sub:"Passing by your pulmonary valve, going to your lungs"},
          {t:"Lungs", sub:"After being oxygenated into the lungs, it will pass by your pulmonary arteries going to your left atrium"},
          {t:"Mitral valve", sub:"From left atrium going to mitral valve going to left ventricle"},
          {t:"Aorta", sub:"Then it will eventually go to your aorta to supply the rest of the body"}
        ]},
        {t:"note", label:"One wording to correct", text:"The trans says the blood returns from the lungs by your pulmonary arteries going to your left atrium. Anatomically it returns by the **pulmonary veins**; the pulmonary arteries carry deoxygenated blood from the right ventricle to the lungs. The lecturer's sequence is otherwise exactly right, and Figure No. 18 draws the veins correctly. The trans also ends the sentence with **the rest of the valve** where **the rest of the body** is meant."}
      ]
    },
    {
      id: "m12.1-s17",
      title: "XVII. Clinical Features: Shunts and Obstructions",
      blocks: [
        {t:"figure", slot:"m12.1-f19", label:"Figure No. 19", caption:"Shunts.", describes:"A hand-drawn summary sheet headed congenital heart defect, divided into a right-to-left panel listing deoxygenated blood entering the systemic circulation with cyanosis, and a left-to-right panel listing acyanotic lesions with signs of heart failure, shortness of breath, infections and failure to thrive, with a central heart diagram joining the two."},
        {t:"key", label:"The two structural categories", items:[
          "Most of the various structural anomalies in congenital heart disease can be categorized as shunts and/or obstructions",
          "Shunt: an abnormal communication between chambers or blood vessels. The lecturer's gloss: Pag may butas yung septum, alam mo na may shunt, then blood is redirected somewhere else kaya di naffollow yung normal na blood circulation",
          "Obstruction: abnormal narrowing of chambers, valves, or blood vessels"
        ]},
        {t:"figure", slot:"m12.1-f20", label:"Figure No. 20", caption:"Shunts.", describes:"A two-column summary sheet. The left column, headed cyanotic right to left shunt, shows a heart with blue blood crossing to the left side and lists the five T lesions. The right column, headed acyanotic left to right shunt, shows a heart with red blood crossing to the right side and lists the three D lesions, with a cartoon child beneath each column showing the typical presentation."},
        {t:"head", text:"Right-to-left shunts"},
        {t:"key", label:"Right-to-left shunts", items:[
          "Occur when blood from the right side of the circulation flows directly into the left side, giving hypoxemia and cyanosis",
          "**The baby will present bluish at birth**"
        ]},
        {t:"table", title:"Table · What a longstanding or severe right-to-left shunt produces", caption:"The four consequences the trans lists.", head:["Consequence","Explanation"], rows:[
          ["**Paradoxical embolism**","Emboli from the peripheral veins bypass the lungs and enter the systemic circulation or aorta, which may cause a venous thrombus that presents with emboli in the brain. This can occur because of congenital disease, and embolism is more common in veins"],
          ["**Polycythemia**","Increased numbers of red blood cells as a compensatory mechanism"],
          ["**Clubbing of the fingers**","Peculiar distal blunting and enlargement of the tips of the fingers and toes. You have to suspect a heart condition when this manifests, like congenital heart disease"],
          ["**Hypertrophic osteoarthropathy**","**Increase in proliferation and some bony changes**"]
        ]},
        {t:"note", label:"Why a paradoxical embolus is paradoxical", text:"A thrombus that forms in a **vein** normally travels to the right heart and lodges in the **lungs**, because the pulmonary capillary bed filters it out. If a right-to-left shunt exists, the clot bypasses that filter and enters the **systemic** arterial circulation, where it can reach the brain. The paradox is that a venous clot produces an arterial, systemic infarct, which is why a young patient with a stroke and no arterial source should raise the question of a shunt."},
        {t:"head", text:"Left-to-right shunts"},
        {t:"key", label:"Left-to-right shunts", items:[
          "Increase pulmonary blood flow but are not initially associated with cyanosis",
          "They are asymptomatic, and do not present with cyanosis at birth. This is more common than the right-to-left shunt",
          "Signs: exercise intolerance, shortness of breath, poor feeding, failure to thrive"
        ]},
        {t:"note", label:"Eisenmenger syndrome {MK}", text:"Eisenmenger syndrome happens when a left-to-right shunt is converted to a right-to-left shunt, and the patient will suddenly manifest with cyanosis. The mechanism is worth tracing. A left-to-right shunt drives extra blood through the lungs, and that chronic overload thickens the pulmonary arterioles and raises pulmonary vascular resistance. When pulmonary pressure finally exceeds systemic pressure, the shunt **reverses**, and deoxygenated blood crosses into the systemic circulation. A child who was pink becomes blue, and at that point the defect can no longer be safely closed. This is why the treatment entries below keep repeating early correction to prevent irreversible pulmonary vascular disease."},
        {t:"head", text:"Obstruction"},
        {t:"key", label:"Obstruction", items:[
          "Examples of obstruction: coarctation of the aorta, aortic valvular stenosis, pulmonary valvular stenosis",
          "**Atresia: failure of development, giving complete obstruction**",
          "Decrease in volume and muscle mass of a cardiac chamber: hypoplasia occurs before birth, which is prenatal, while atrophy occurs after birth, which is postnatal",
          "Note: if you see a gross specimen, identify whether there is a shunt or an obstruction"
        ]},
        {t:"note", label:"Hypoplasia against atrophy", text:"Both words describe a chamber that is too small, but the timing differs. **Hypoplasia** means the chamber never grew to full size in the first place, so the defect is **prenatal**. **Atrophy** means the chamber reached normal size and then shrank, so the process is **postnatal**. A hypoplastic right ventricle in tricuspid atresia is the first; a disused chamber shrinking after birth is the second."}
      ]
    }
    ,
    {
      id: "m12.1-s18",
      title: "XVIII. Left-to-Right Shunts: Atrial Septal Defect",
      blocks: [
        {t:"figure", slot:"m12.1-f21", label:"Figure No. 21", caption:"Left-to-right shunts.", describes:"A row of four heart diagrams, each showing an acyanotic left-to-right shunt: atrial septal defect with flow across the atrial septum, ventricular septal defect with flow across the ventricular septum, patent ductus arteriosus with flow from aorta to pulmonary artery, and atrioventricular septal defect, with red blood crossing into the blue right-sided chambers in each."},
        {t:"key", label:"Two frequency facts", items:[
          "Most common congenital heart disease among your left-to-right shunts: ventricular septal defect",
          "Most common variant of congenital heart diseases are left-to-right shunts {OT}"
        ]},
        {t:"figure", slot:"m12.1-f22", label:"Figure No. 22", caption:"Atrial septal defect (ASD).", describes:"A diagram of the heart in coronal section with an opening in the atrial septum, through which an arrow shows oxygenated red blood passing from the left atrium into the right atrium, with the right-sided chambers and the pulmonary artery enlarged by the extra volume."},
        {t:"table", title:"Table No. 4 · Atrial septal defect", caption:"The trans's own Table No. 4, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Abnormal, fixed openings in the atrial septum**"],
          ["**Morphology**","**Classified according to LOCATION.** 1. Secundum, 90%, the most common, near the center of the atrial septum, any size. 2. Primum, 5%, adjacent to the AV valves, associated with AV valve abnormality with or without a ventricular septal defect. 3. Sinus venosus, 5%, near the entrance of the superior vena cava, associated with anomalous pulmonary venous return to the right atrium"],
          ["**Clinical features**","**Asymptomatic until adulthood.** **Less likely to close spontaneously.** A murmur due to excessive flow through the pulmonary valve"],
          ["**Treatment**","Surgical or intravascular closure, to preempt heart failure, avoid paradoxical embolization and irreversible pulmonary vascular disease"]
        ]},
        {t:"note", label:"Why the murmur is at the pulmonary valve, not the septum", text:"This catches students out. The hole in the atrial septum itself is large and low-pressure, so blood crosses it almost silently. The murmur comes from the **extra volume** that the right ventricle must then eject through a **normal-sized pulmonary valve**, which creates a relative, or functional, pulmonary stenosis. So the murmur of an ASD is a flow murmur at a normal valve, not the sound of the defect."},
        {t:"figure", slot:"m12.1-f23", label:"Figure No. 23", caption:"Atrial septal defect (ASD).", describes:"Two gross photographs of opened hearts seen from the right atrial side. In each, a yellow circle marks a clear round opening in the atrial septum where the septal wall is absent, the left panel showing a reddish-brown fresh specimen and the right panel a paler fixed specimen with the defect appearing as a dark hole."},
        {t:"prose", text:"The larger the defect, the more pronounced the clinical presentation."}
      ]
    },
    {
      id: "m12.1-s19",
      title: "XIX. Ventricular Septal Defect",
      blocks: [
        {t:"figure", slot:"m12.1-f25", label:"Figure No. 25", caption:"Ventricular septal defect (VSD).", describes:"Two cutaway heart diagrams labelling the locations of ventricular septal defects: the left diagram marks the perimembranous VSD high on the septum, and the right diagram marks the inlet VSD, the muscular VSD and the infundibular VSD at their respective positions along the ventricular septum."},
        {t:"table", title:"Table No. 5 · Ventricular septal defect", caption:"The trans's own Table No. 5, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Incomplete closure of the ventricular septum**"],
          ["**Morphology**","**Classified according to LOCATION and MAGNITUDE.** 1. Membranous, 90%, the most common, in the region of the membranous interventricular septum, and may also be called perimembranous VSD, measuring 2 to 3 cm {OT}. 2. Infundibular, 10%, below the pulmonary valve or within the muscular septum"],
          ["**Clinical features**","**Mainly asymptomatic.** Symptomatic VSDs are associated with other cardiac anomalies such as tetralogy of Fallot, in 70 to 80% {OT}. **Isolated defect is detected only in adulthood.** Large VSDs present at birth, with early right ventricular hypertrophy and pulmonary hypertension. **50% of small muscular VSDs close spontaneously**"],
          ["**Treatment**","Early correction for large defects, to prevent irreversible obstructive pulmonary vascular disease"]
        ]},
        {t:"figure", slot:"m12.1-f26", label:"Figure No. 26", caption:"Ventricular septal defect (VSD).", describes:"Two gross photographs of opened hearts. The left panel shows a fresh specimen with an instrument passed through a defect in the thick ventricular septum. The right panel shows a fixed pale specimen in which a clear opening is visible in the ventricular septum below the valve plane."},
        {t:"prose", text:"The lecturer's tip for telling the gross specimens apart: Mas obvious na nasa ventricle ka kasi mas thick yung wall. The ventricular septum is far thicker than the atrial septum, so a hole set in a thick muscular wall is a VSD and a hole set in a thin wall is an ASD."},
        {t:"table", title:"Table · ASD against VSD", caption:"The two septal defects side by side.", head:["Feature","Atrial septal defect","Ventricular septal defect"], rows:[
          ["Frequency","**10% of malformations**","**42% of malformations, the most common**"],
          ["Most common type","Secundum, 90%, near the center of the atrial septum","Membranous or perimembranous, 90%, 2 to 3 cm"],
          ["Other types","**Primum 5%, sinus venosus 5%**","**Infundibular 10%**"],
          ["Spontaneous closure","**Less likely to close spontaneously**","**50% of small muscular defects close spontaneously**"],
          ["When detected","**Asymptomatic until adulthood**","Isolated defect detected only in adulthood; large defects present at birth"],
          ["Wall on gross specimen","Thin atrial wall","**Thick ventricular wall**"]
        ]}
      ]
    },
    {
      id: "m12.1-s20",
      title: "XX. Patent Ductus Arteriosus",
      blocks: [
        {t:"figure", slot:"m12.1-f27", label:"Figure No. 27", caption:"Patent ductus arteriosus.", describes:"A diagram of the heart and great vessels with the patent ductus arteriosus drawn as a short channel joining the pulmonary artery to the aorta just beyond the arch, labelled PDA, with the four chambers marked RA, RV, LA and LV."},
        {t:"key", label:"The normal ductus and what goes wrong", items:[
          "The ductus arteriosus arises from the pulmonary artery and joins the aorta distal to the origin of the left subclavian artery",
          "It permits blood flow from the pulmonary artery to the aorta, intrauterine",
          "It constricts and is functionally closed within 1 to 2 days of birth",
          "If it is patent, there is a problem, because the connection from the pulmonary artery and aorta is maintained"
        ]},
        {t:"table", title:"Table No. 6 · Patent ductus arteriosus", caption:"The trans's own Table No. 6, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","Delay or absence of ductal closure in infants with hypoxia"],
          ["**Clinical features**","**Continuous, harsh, machinery-like murmur** {MK}, and the lecturer's rule: if read in a case, automatically think of PDA. **Asymptomatic at birth.** Large shunts give obstructive changes in pulmonary arteries, then reversal of flow"],
          ["**Treatment**","Isolated PDA should be closed early in life. Prostaglandin synthesis inhibitors, indomethacin or aspirin. **Percutaneous or surgical interventions**"]
        ]},
        {t:"note", label:"Notes from Batch 2028 on the ductus", text:"The older trans adds the physiology. The ductus arteriosus arises from the pulmonary artery and joins the aorta distal to the origin of the left subclavian artery. It permits the flow from pulmonary circulation from your lungs to the aorta, because at the time in utero, your lungs are not yet functional. Normally, it will close 1 to 2 days after birth. However, if there is an increase in your arterial oxygenation, decrease in the pulmonary vascular resistance, decrease in prostaglandin E2, then PDA. If it is obliterated, it is called ligamentum arteriosum."},
        {t:"note", label:"Why indomethacin closes it and prostaglandin keeps it open", text:"**Prostaglandin E2** is what holds the ductus open in fetal life. **Indomethacin and aspirin** inhibit prostaglandin synthesis, so giving them removes the signal and the ductus constricts, which is why they appear as the medical treatment. The reverse is used in duct-dependent lesions such as the severe aortic stenosis and transposition below, where prostaglandin is **given** to keep the ductus open until surgery."},
        {t:"note", label:"Why the murmur is continuous", text:"Most murmurs occur in only one part of the cardiac cycle, because the pressure difference driving them exists only in systole or only in diastole. The aorta is at higher pressure than the pulmonary artery **throughout** the cycle, so blood flows across a PDA continuously, and the murmur runs through systole into diastole without a break. That continuous machinery-like quality is why the lecturer says to think of PDA at once."}
      ]
    },
    {
      id: "m12.1-s21",
      title: "XXI. Patent Foramen Ovale",
      blocks: [
        {t:"key", label:"Patent foramen ovale {OT}", items:[
          "The foramen ovale closes permanently in 80% of people by 2 years, which is normal",
          "If it is patent, there is a problem",
          "When there is communication between the right and left atrium, that is a PFO"
        ]},
        {t:"table", title:"Table · Patent foramen ovale", caption:"The trans's own table, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Happens 20% of the time.** The unsealed flap opens if right-sided pressure becomes elevated"],
          ["**Clinical features**","Sustained pulmonary hypertension or transient increases in right-sided pressure, such as straining during bowel movement, coughing or sneezing, give brief periods of right-to-left shunting. **Most of the time, there is none** {OT}"]
        ]},
        {t:"figure", slot:"m12.1-f24", label:"Figure No. 24", caption:"Patent foramen ovale, gross.", describes:"Two gross photographs of an opened heart at the atrial septum, in which a dark red thrombus is seen lying across the region of the foramen ovale and extending through it, with an arrow in the specimen pointing to the clot."},
        {t:"key", label:"Reading Figure No. 24", items:[
          "**The arrow points to a blood clot**",
          "The blood clot may go directly to the aorta, a paradoxical embolism"
        ]},
        {t:"note", label:"Photo explanation from the book {BK}", text:"Normally, left atrial pressure keeps the foramen closed, but if right atrial pressure increases with pulmonary hypertension, acutely with pulmonary embolus, the foramen may open and even allow a thromboembolus, shown in the left panel, to go from right to left. This is a rare paradoxical embolus, so called because a thromboembolus arising within the venous circulation can travel to the systemic circulation."},
        {t:"note", label:"Why the flap is a valve, not a hole", text:"The foramen ovale is covered by a **flap** of septum primum that is held shut by the higher pressure in the left atrium. It is therefore a one-way valve rather than an open hole, which is why a PFO is silent most of the time and only shunts when something raises **right** atrial pressure above left, such as a Valsalva manoeuvre or an acute pulmonary embolus. This is also why a PFO produces no murmur: in the usual state nothing flows through it."}
      ]
    }
    ,
    {
      id: "m12.1-s22",
      title: "XXII. Right-to-Left Shunts: Tetralogy of Fallot",
      blocks: [
        {t:"figure", slot:"m12.1-f28", label:"Figure No. 28", caption:"Right-to-left shunts.", describes:"A row of four heart diagrams showing the cyanotic lesions: congenitally corrected transposition of the great arteries, tetralogy of Fallot, truncus arteriosus and transposition of the great arteries, each drawn with blue, red and purple blood to show where deoxygenated blood reaches the systemic circulation."},
        {t:"note", label:"Legend of Figure No. 28", text:"Blue equals deoxygenated blood; red equals oxygenated blood; purple equals mixed blood; A equals aorta; PA equals pulmonary artery."},
        {t:"key", label:"Three facts about the right-to-left group", items:[
          "**ALL START WITH LETTER T**",
          "**Manifests with cyanosis**",
          "**Most common: tetralogy of Fallot** {OT}"
        ]},
        {t:"figure", slot:"m12.1-f29", label:"Figure No. 29", caption:"Tetralogy of Fallot. {OT}", describes:"A labelled diagram contrasting a normal heart with a heart showing tetralogy of Fallot, in which four features are marked: a ventricular septal defect in the septum, stenosis of the narrowed valve of the pulmonary trunk, an overriding aorta sitting above the septal defect, and a thickened right ventricular wall."},
        {t:"table", title:"Table No. 7 · Tetralogy of Fallot", caption:"The trans's own Table No. 7, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","1. Ventricular septal defect, represented by the red arrow. There is a connection between the right and left ventricles {OT}. 2. Subpulmonic stenosis, narrowing of the infundibulum, giving obstruction of the right ventricular outflow tract, represented by the black arrow. 3. Overriding aorta, represented by the yellow circle. 4. Right ventricular hypertrophy"],
          ["**Morphology**","Boot-shaped heart, due to marked right ventricular hypertrophy"],
          ["**Clinical features**","MILD subpulmonic stenosis gives a left-to-right shunt, which is Pink TOF. SEVERE gives a right-to-left shunt with cyanosis, which is Classic TOF"],
          ["**Treatment**","Complete surgical repair is possible but complicated if there is pulmonary atresia and dilated bronchial arteries"]
        ]},
        {t:"note", label:"Why the severity of the stenosis decides the colour", text:"This is the single most useful idea in tetralogy of Fallot. The ventricular septal defect connects the two ventricles, so the direction of flow across it is decided by which side meets more resistance. If the **subpulmonic stenosis is mild**, the right ventricle still empties easily into the lungs and the shunt runs **left to right**, so the child is pink: **Pink TOF**. If the **stenosis is severe**, the right ventricle meets more resistance ahead of it than across the septal defect, so blood takes the easier route into the left ventricle and aorta, and the shunt runs **right to left**: **Classic TOF** with cyanosis. The degree of pulmonary stenosis, not the size of the hole, is therefore what determines the clinical picture."},
        {t:"figure", slot:"m12.1-f30", label:"Figure No. 30", caption:"Boot-shaped heart due to right ventricular hypertrophy.", describes:"Two chest radiographs, the right one annotated with a yellow outline tracing the cardiac silhouette into the shape of a boot, with an upturned apex produced by right ventricular hypertrophy and a concave segment where the pulmonary artery would normally bulge."},
        {t:"prose", text:"Presence of a boot-shaped heart due to right ventricular hypertrophy. The upturned apex is produced by the hypertrophied right ventricle lifting the cardiac apex off the diaphragm, while the concavity above it is the underfilled pulmonary artery segment."}
      ]
    },
    {
      id: "m12.1-s23",
      title: "XXIII. Transposition of the Great Arteries and Tricuspid Atresia",
      blocks: [
        {t:"figure", slot:"m12.1-f31", label:"Figure No. 31", caption:"Transposition of the great arteries (TGA).", describes:"A pair of heart diagrams. The normal heart on the left shows the aorta arising from the left ventricle and the pulmonary trunk from the right. The transposed heart on the right shows the two great vessels switched, with the aorta arising from the right ventricle and the pulmonary trunk from the left, labelled great vessels switched."},
        {t:"table", title:"Table No. 7 (second) · Transposition of the great arteries", caption:"The trans numbers this table 7 as well; it is reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Ventriculoarterial discordance.** Major arteries are connected to the wrong ventricles of the heart"],
          ["**Morphology**","1. Dextro-TGA or d-TGA: aorta from the right ventricle, pulmonary artery from the left ventricle. 2. Levo-TGA or l-TGA, congenitally corrected TGA: the right atrium connects to the ventricle with the internal morphology of the left ventricle, which is atrioventricular discordance, and that ventricle empties into the pulmonary artery, which is ventriculoarterial discordance. More compatible with life"],
          ["**Clinical features**","d-TGA with VSD, 35%, gives a stable shunt. TGA with PFO or PDA, 65%, closes early in life. l-TGA is asymptomatic but may result in hypertrophy of the morphologic right ventricle, leading to heart failure"],
          ["**Treatment**","**Balloon atrial septostomy.** Surgical correction, repositioning of blood vessels to the correct chambers"]
        ]},
        {t:"note", label:"Why levo-TGA is called congenitally corrected", text:"In **d-TGA** there is one discordance, between ventricle and artery, so the two circulations run as separate closed loops and the infant cannot survive without a shunt. In **l-TGA** there are **two** discordances, atrium to ventricle and ventricle to artery, and the two errors cancel: deoxygenated blood still reaches the lungs and oxygenated blood still reaches the body. That is why it is **more compatible with life** and may be **asymptomatic**. The long-term problem is that the **morphologic right ventricle** ends up doing the systemic work it was never built for, hypertrophies, and eventually fails."},
        {t:"note", label:"Why a shunt is lifesaving in d-TGA", text:"Because the circulations are parallel rather than in series, survival depends entirely on some point of mixing between them. That is why a **VSD, PFO or PDA** is listed under clinical features rather than as a complication, and why the first treatment is a **balloon atrial septostomy**, which deliberately creates an atrial communication to allow mixing until definitive surgery."},
        {t:"figure", slot:"m12.1-f32", label:"Figure No. 32", caption:"Dextro-transposition and congenitally corrected transposition of the great arteries (levo-TGA).", describes:"Three panels side by side comparing a normal heart, a dextro-transposition in which the aorta rises in front from the right ventricle, and a congenitally corrected levo-transposition in which both the atrioventricular and ventriculoarterial connections are discordant."},
        {t:"head", text:"Tricuspid atresia"},
        {t:"figure", slot:"m12.1-f33", label:"Figure No. 33", caption:"Tricuspid atresia.", describes:"A labelled heart diagram in which the tricuspid valve is replaced by a solid wall between the right atrium and right ventricle, with an atrial septal defect allowing blood to cross to the left atrium, a ventricular septal defect, and an underdeveloped small right ventricle, with oxygen-poor, oxygen-rich and mixed blood colour-coded."},
        {t:"prose", text:"The lecturer's reading of the image {OT}: in the image, there is a solid wall instead of a valve in the right atrium."},
        {t:"table", title:"Table No. 8 · Tricuspid atresia", caption:"The trans's own Table No. 8, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Complete occlusion of the tricuspid valve orifice**"],
          ["**Morphology**","**The mitral valve is larger than normal.** **Right ventricular hypoplasia.** Circulation can be maintained through an interatrial communication, that is an ASD or a PFO with a VSD"],
          ["**Clinical features**","**Cyanosis at birth.** **Early mortality**"]
        ]},
        {t:"note", label:"Why the right ventricle is hypoplastic", text:"A chamber that never receives blood never grows. With the tricuspid orifice completely occluded, no blood enters the right ventricle during fetal life, so it remains **hypoplastic**, which by the definition in section XVII is a **prenatal** failure of growth rather than postnatal atrophy. The mitral valve, by contrast, carries the entire output and is **larger than normal**. The same logic returns in pulmonary atresia below."}
      ]
    },
    {
      id: "m12.1-s24",
      title: "XXIV. Obstructive Lesions: Coarctation of the Aorta",
      blocks: [
        {t:"figure", slot:"m12.1-f34", label:"Figure No. 34", caption:"Normal heart vs coarctation of the aorta.", describes:"Two heart diagrams side by side. The normal heart on the left shows an evenly calibred aortic arch. The coarctation on the right shows a sharply narrowed segment of the aorta just beyond the arch, labelled narrowed aorta, with the patent ductus arteriosus and the pulmonary artery marked beside it."},
        {t:"table", title:"Table No. 9 · Coarctation of the aorta", caption:"The trans's own Table No. 9, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","**Narrowing or constriction of the aorta**"],
          ["**Morphology, preductal or infantile**","Tubular hypoplasia of the aortic branch proximal to a PDA. Circumferential narrowing between the left subclavian artery and the ductus arteriosus. **Symptomatic in early childhood.** **May manifest right ventricular hypertrophy**"],
          ["**Morphology, postductal or adult**","**More common.** Discrete ridge-like infolding of the aorta opposite the closed ductus arteriosus, the ligamentum arteriosum, distal to the arch vessels. **May manifest left ventricular hypertrophy**"],
          ["**Association**","**50% accompanied by a bicuspid aortic valve**"],
          ["**Clinical features**","Coarctation with a PDA manifests early in life, with cyanosis to the lower half of the body. Without a PDA, most are asymptomatic, with hypertension in the upper extremities, weak pulses and hypotension in the lower extremities, and arterial insufficiency giving claudication and coldness. Collateral circulation gives rib notching, with a murmur or vibratory thrill"],
          ["**Treatment**","Surgical or catheter-based intervention to occlude the PDA. Resection and end-to-end anastomosis, or a prosthetic graft"]
        ]},
        {t:"figure", slot:"m12.1-f35", label:"Figure No. 35", caption:"Preductal vs postductal coarctation.", describes:"Two small diagrams of the aortic arch. The preductal version shows the narrowing lying proximal to the ductus arteriosus, so that the ductus delivers blood to the segment beyond it. The postductal version shows a discrete narrowing distal to the ligamentum arteriosum, beyond the arch vessels."},
        {t:"key", label:"The rule for telling them apart", items:[
          "Preductal coarctation is proximal to the ductus arteriosus",
          "Postductal coarctation is distal to the ductus arteriosus"
        ]},
        {t:"note", label:"Why only the preductal form turns the legs blue", text:"In **preductal** coarctation the narrowing lies **before** the ductus, so the lower body is supplied through the still-open ductus by **deoxygenated** blood from the pulmonary artery. The arms, supplied upstream of the narrowing, stay pink while the legs turn blue: differential cyanosis of the lower half of the body. In **postductal** coarctation the narrowing lies beyond the ductus, so there is no such source of blue blood for the legs; instead the lower body is supplied at a lower pressure through collaterals, giving upper limb hypertension with weak, cold lower limbs."},
        {t:"figure", slot:"m12.1-f36", label:"Figure No. 36", caption:"Rib notching.", describes:"A chest radiograph of the posterior ribs in which white arrows point to scalloped indentations along the inferior margins of several ribs, produced by enlarged intercostal arteries eroding the bone."},
        {t:"prose", text:"Rib notching due to the presence of collateral circulation. The internal mammary and intercostal arteries enlarge to carry blood around the narrowed segment, and the dilated, pulsating intercostal vessels erode the undersurface of the ribs they run along, leaving the scalloped margins seen on the film."},
        {t:"figure", slot:"m12.1-f37", label:"Figure No. 37", caption:"Gross specimen showing constricted, narrowing portions of the aorta.", describes:"Two gross photographs of an opened aorta laid flat, each showing a short segment where the lumen is abruptly narrowed by a ridge-like infolding of the wall, with the surrounding intima showing yellowish atherosclerotic change."},
        {t:"key", label:"Reading the gross specimen", items:[
          "The constricted portions are prone to atherosclerosis due to the turbulent blood flow"
        ]},
        {t:"case", label:"Question {OT}", prompt:"What type of coarctation of the aorta would this be? Answer: **Postductal coarctation**, because the narrowing lies **distal to your narrowed aorta**, beyond the arch vessels and opposite the ligamentum arteriosum."}
      ]
    },
    {
      id: "m12.1-s25",
      title: "XXV. Pulmonary and Aortic Stenosis and Atresia",
      blocks: [
        {t:"table", title:"Table No. 10 · Pulmonary stenosis and atresia", caption:"The trans's own Table No. 10, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","Obstruction at the level of the pulmonary valve. Atretic valve means no communication between the right ventricle and lungs"],
          ["**Morphology**","Right ventricular hypertrophy and post-stenotic dilation of the pulmonary arteries, since there is no communication, so the right ventricle tries to pump harder, leading to hypertrophy. An atretic valve gives a hypoplastic right ventricle and an ASD, and as the lecturer put it, eventually it will be hypoplastic, wala na siyang use kasi hindi naman pumupunta sa lungs yung blood. **Blood reaches the lungs through a PDA**"],
          ["**Clinical features**","MILD STENOSIS is asymptomatic and compatible with long life"]
        ]},
        {t:"figure", slot:"m12.1-f38", label:"Figure No. 38", caption:"Normal heart vs. pulmonary stenosis.", describes:"Two heart diagrams with inset close-ups of the pulmonary valve. The normal panel shows a wide valve orifice with three thin cusps. The stenotic panel shows the same valve with thickened cusps and a conspicuously narrowed central opening, with the right ventricular wall drawn thickened."},
        {t:"key", label:"Reading the figure", items:[
          "Take note of the lumen of the stenotic pulmonary valve compared to the normal pulmonary valve",
          "Mas maliit na yung lumen because of the stenosis due to the thickening of your arterial wall {OT}"
        ]},
        {t:"note", label:"Post-stenotic dilation", text:"Blood forced through a narrow orifice emerges as a high-velocity jet that strikes the vessel wall just beyond it. The turbulence and the repeated impact weaken that segment, which then dilates. This is why the pulmonary artery **downstream** of a stenotic valve is wider than normal, and the same principle explains the atherosclerosis seen beyond the coarctation in the previous section."},
        {t:"table", title:"Table No. 11 · Aortic stenosis and atresia", caption:"The trans's own Table No. 11, reproduced in full.", head:["Heading","Detail"], rows:[
          ["**Defect**","Obstruction at the level of the aortic valve. **Isolated lesion in 80%**"],
          ["**Morphology**","1. Valvular: cusps may be hypoplastic, which is small, dysplastic, which is thickened and nodular, or abnormal in number, with 1 or no commissures. 2. Sub-valvular: thickened ring or collar of dense endocardial fibrous tissue below the level of the cusps. 3. Supravalvular: congenital aortic dysplasia with thickening and constriction of the ascending aortic wall, due to elastin gene mutations"],
          ["**Clinical features**","SEVERE gives hypoplasia of the left ventricle and ascending aorta. The ductus arteriosus must be patent to allow blood flow to the aorta and coronary arteries. Sub-valvular disease gives a prominent systolic murmur and a thrill. Left ventricular hypertrophy, which is pressure hypertrophy, due to obstruction to blood flow, giving a risk of sudden cardiac death"]
        ]},
        {t:"figure", slot:"m12.1-f33b", label:"Figure No. 33 (second)", caption:"Aortic stenosis.", describes:"A diagram contrasting a normal aortic valve with three thin cusps and a wide triangular opening against a stenotic bicuspid valve with two thickened leaflets and a narrow slit-like opening, with the aorta and left ventricle drawn around each."},
        {t:"note", label:"Source note on the figure number", text:"The trans gives this figure the number **Figure No. 33**, which it has already used for tricuspid atresia. Both are kept with the numbers as printed, and this one is marked **(second)**."},
        {t:"key", label:"Reading the aortic stenosis figure", items:[
          "**Normal aortic valve equals three valve leaflets**",
          "**Stenotic aortic valve equals two valve leaflets**",
          "Take note of the difference in the lumen between the normal and the abnormal valve",
          "Because there are only two valve leaflets, the lumen is more narrow compared to the normal"
        ]},
        {t:"figure", slot:"m12.1-f39", label:"Figure No. 39", caption:"Normal vs. abnormal aortic valve.", describes:"Two gross photographs of aortic valves viewed from above. The normal valve shows three cusps meeting at three commissures around a wide triangular orifice. The abnormal stenotic valve shows two thickened cusps meeting at two commissures around a narrow slit."},
        {t:"key", label:"Commissures", items:[
          "**Normal equals three commissures**",
          "**Abnormal and stenotic equals two commissures**"
        ]},
        {t:"note", label:"Why a bicuspid valve becomes stenotic", text:"A **commissure** is the point where two adjacent cusps meet. A bicuspid valve is not stenotic at birth, but its two cusps must open and close against a flow designed for three, so each cusp takes abnormal mechanical stress on every beat. Over decades that injury drives fibrosis and calcification, and the valve becomes stenotic much earlier than a normal three-cusp valve would. This is why **bicuspid aortic valve** appears both here and as the lesion found in `50%` of coarctations, and why it is listed in section XIV as occurring in 1 to 2% of people beyond infancy."}
      ]
    }
    ,
    {
      id: "m12.1-s26",
      title: "XXVI. Tumors of the Heart",
      blocks: [
        {t:"figure", slot:"m12.1-f40", label:"Figure No. 40", caption:"Stenosis.", describes:"A diagram of the heart in section with a rounded pale mass labelled Tumor projecting into one of the chambers from the septal wall, with the valves and great vessels drawn around it."},
        {t:"note", label:"Source note on this caption", text:"The trans captions this figure **Stenosis**, but the figure it introduces opens the section on **tumors of the heart** and shows a mass projecting into a cardiac chamber, labelled **Tumor** in the image itself. The caption is reproduced as printed, and the image is described as what it actually shows."},
        {t:"key", label:"Primary cardiac tumors in general", items:[
          "**Uncommon**",
          "**Most are benign**",
          "In decreasing order of frequency, the most frequent would be myxomas, then fibromas, then lipomas, then papillary fibroelastomas, then rhabdomyosarcomas",
          "**Malignant cardiac tumors are RARE**",
          "If they are present, they can be due to an angiosarcoma or undifferentiated sarcomas secondary to MDM2 oncogene amplification"
        ]},
        {t:"note", label:"MDM2", text:"**MDM2** is a negative regulator of **p53**: it binds p53 and marks it for degradation. **Amplification** of MDM2 therefore produces too much of this regulator, so p53 is destroyed faster than it accumulates and the cell loses its main brake on damaged-DNA proliferation, without any mutation in the p53 gene itself. This is the mechanism behind the undifferentiated cardiac sarcomas named above."},
        {t:"head", text:"Myxoma"},
        {t:"key", label:"Myxoma", items:[
          "Most common primary tumor in an adult heart",
          "**Arising from the primitive multipotent mesenchymal cells**",
          "90% arise in the atria, LEFT more than right",
          "Fossa ovalis is the favored site of origin"
        ]},
        {t:"table", title:"Table · The two syndromes associated with myxoma", caption:"Each with its gene and the direction of the mutation.", head:["Syndrome","Mutation"], rows:[
          ["**McCune-Albright syndrome**","Gain of function mutation in the gene GNAS1"],
          ["**Carney complex**","**Loss of function mutation in PPKAR1A**"]
        ]},
        {t:"key", label:"Clinical manifestations and outcome", items:[
          "Clinical manifestations are often due to the valvular ball valve-like obstruction of the mass",
          "The mass may obstruct the valves and cause embolization of its gelatinous or myxoid contents",
          "Sometimes, the patient may only present with constitutional signs and symptoms, such as fever and malaise, secondary to the production of IL-6",
          "**Excision of myxomas is curative**",
          "However, if it is improperly or incompletely excised, it may recur within months or years"
        ]},
        {t:"note", label:"Three very different ways a myxoma presents", text:"The tumor is benign, so everything it does comes from **where it sits** and **what it secretes**. Sitting on a stalk at the fossa ovalis in the left atrium, it swings into the mitral orifice with each beat and intermittently blocks it, which is the **ball valve** effect and gives symptoms that come and go with posture. Fragments of its soft gelatinous substance break off and **embolize**. And the tumor cells make **IL-6**, a pyrogenic cytokine, so the patient may have nothing but **fever and malaise** and be investigated for an infection or a connective tissue disease."},
        {t:"figure", slot:"m12.1-f41", label:"Figure No. 41", caption:"Myxoma.", describes:"Three panels. The left panel is a gross photograph of an opened left atrium containing a pale gelatinous polypoid mass attached by a short stalk near the fossa ovalis. The middle panel shows the same tumor filling the atrial cavity in a fixed specimen. The right panel is a histology image of scattered stellate cells lying in an abundant pale myxoid matrix."},
        {t:"head", text:"Papillary fibroelastoma"},
        {t:"key", label:"Papillary fibroelastoma", items:[
          "**Sea-anemone-shaped endocardial tumor**",
          "**Usually incidental in nature**",
          "**Has a tendency to embolize**",
          "May resemble smaller Lambl excrescences, which are usually at the valve areas",
          "**Over 80% located on valves**, specifically the ventricular surfaces of semilunar valves and atrial surfaces of atrioventricular valves",
          "**Usually asymptomatic**",
          "Surgical resection is recommended to prevent the possibility of embolization"
        ]},
        {t:"figure", slot:"m12.1-f42", label:"Figure No. 42", caption:"Papillary fibroelastoma.", describes:"A gross photograph against a dark background of a small white tumor whose surface is broken into many fine hair-like fronds radiating from a central attachment, resembling a sea anemone, photographed beside a metric ruler showing it to be about two centimetres across."},
        {t:"figure", slot:"m12.1-f43", label:"Figure No. 43", caption:"Lambl excrescences in valves.", describes:"Two panels. The left panel is a gross view of a valve leaflet edge bearing several tiny filiform white projections along the line of closure. The right panel shows histologic sections of these projections, stained to show their fibrous and elastic cores."},
        {t:"note", label:"Why the two look alike", text:"**Lambl excrescences** are small filiform strands that form along the line of valve closure with age, and they are a degenerative finding rather than a tumor. A **papillary fibroelastoma** is a true neoplasm with the same frond-like architecture but is larger and solitary. Size and solitariness are what separate them, which is why the trans says the fibroelastoma **may resemble smaller Lambl excrescences**."},
        {t:"head", text:"Rhabdomyoma"},
        {t:"key", label:"Rhabdomyoma", items:[
          "Most common primary tumor in a pediatric heart",
          "**50% due to sporadic mutations**",
          "**50% due to tuberous sclerosis**, from mutations in TSC1 or TSC2 tumor suppressor genes, the hamartin and tuberin proteins, which give the **mechanism for myocyte overgrowth**",
          "**May regress spontaneously**",
          "**Referred to as a hamartoma**",
          "May obstruct a valve orifice or cardiac chambers, causing sudden cardiac death",
          "Excision may be performed for left ventricular outflow tract obstruction or any refractory arrhythmia"
        ]},
        {t:"key", label:"Microscopic features of rhabdomyoma", items:[
          "**Bizarre, markedly enlarged cells**",
          "**Clearing due to the presence of glycogen**",
          "Spider cells can be observed on high power, and they have thin strands of cytoplasm"
        ]},
        {t:"note", label:"Why spider cells look the way they do", text:"The tumor cell is distended with **glycogen**, which dissolves out during routine processing and leaves the cytoplasm looking empty. What remains are thin strands of cytoplasm running from the central nucleus to the cell membrane across that cleared space, like the legs of a spider in its web. The name **hamartoma** fits for the same reason: this is disordered overgrowth of tissue native to the site rather than a true neoplasm, which is also why it can **regress spontaneously**."},
        {t:"figure", slot:"m12.1-f44", label:"Figure No. 44", caption:"Rhabdomyoma.", describes:"Two panels. The left panel is a gross photograph of an opened heart with pale nodular masses bulging into the ventricular cavity from the wall. The right panel is a histology image of large pale vacuolated cells with small central nuclei and thin radiating strands of cytoplasm crossing the cleared cytoplasm."},
        {t:"table", title:"Table · The three primary cardiac tumors compared", caption:"Age group, site, association and behaviour.", head:["Tumor","Who","Where","Association","Behaviour"], rows:[
          ["**Myxoma**","**Adults**","90% in the atria, left more than right, favoring the fossa ovalis","McCune-Albright through GNAS1 gain of function; Carney complex through PPKAR1A loss of function","Ball valve obstruction, embolization, IL-6 fever. Excision is curative but incomplete excision recurs"],
          ["**Papillary fibroelastoma**","Any age, usually incidental","Over 80% on valves: ventricular surfaces of semilunar, atrial surfaces of atrioventricular","Resembles Lambl excrescences","Usually asymptomatic, but tends to embolize, so resection is recommended"],
          ["**Rhabdomyoma**","**Children**","**Ventricular wall, may obstruct the outflow tract**","50% tuberous sclerosis through TSC1 or TSC2, giving hamartin and tuberin","A hamartoma that may regress spontaneously. Spider cells on microscopy. Excision for outflow obstruction or refractory arrhythmia"]
        ]}
      ]
    },
    {
      id: "m12.1-s27",
      title: "XXVII. Metastatic Neoplasms of the Heart",
      blocks: [
        {t:"key", label:"Metastatic neoplasms", items:[
          "**5% of patients dying of cancer**",
          "**Lung and breast cancers, melanoma, leukemia, lymphoma**"
        ]},
        {t:"table", title:"Table · Routes of spread to the heart", caption:"Each route with the tumors that use it.", head:["Route","Tumors"], rows:[
          ["**Retrograde lymphatic extension**","**Intrathoracic tumors**"],
          ["**Direct venous extension**","**Kidney or liver**"]
        ]},
        {t:"figure", slot:"m12.1-f45", label:"Figure No. 45", caption:"Metastatic tumor on surface epicardium.", describes:"Two panels. The left panel is a gross photograph of the epicardial surface of a heart studded with numerous small pale rounded nodules scattered over the glistening surface. The right panel is a line diagram of the heart labelling the SVC, aorta, pulmonary artery, IVC and the four chambers for orientation."},
        {t:"key", label:"Reading the figure and the manifestations", items:[
          "In the epicardial surface, you will see nodules, and these represent metastatic tumor",
          "Manifestations: pericardial effusions or mass effect, which restrict cardiac filling",
          "Myocardial masses, which are clinically silent or non-specific"
        ]},
        {t:"note", label:"Why metastases are commoner than primary tumors", text:"Primary cardiac tumors are **uncommon** because the myocyte is terminally differentiated and does not divide, and tumors arise from dividing cells. Metastases face no such restriction, because the dividing cells came from somewhere else. That is why **5% of all cancer deaths** show cardiac involvement, a far higher figure than for any primary cardiac tumor, and why a nodular epicardial surface should be read as secondary disease until proven otherwise."}
      ]
    },
    {
      id: "m12.1-s28",
      title: "XXVIII. Post Test",
      blocks: [
        {t:"case", label:"Question 1", prompt:"TRUE OR FALSE. The degree of anatomic abnormality is directly proportional to the severity of cardiac dysfunction. Answer: **FALSE.** Rationale: even if the abnormality is severe, the dysfunction may not be that severe."},
        {t:"figure", slot:"m12.1-pt1", label:"Post-test image 1", caption:"Classify heart failure, right or left-sided.", describes:"Two histology panels of lung. The left panel shows alveolar spaces filled with pale pink proteinaceous material. The right panel is a higher-power view with macrophages containing coarse golden-brown hemosiderin granules sitting within the alveolar spaces."},
        {t:"case", label:"Question 2", prompt:"**Classify heart failure, right or left-sided.** Answer: **Left-sided.** Rationale: left sided heart failure because of the congested lungs."},
        {t:"figure", slot:"m12.1-pt2", label:"Post-test image 2", caption:"Classify heart failure, right or left-sided.", describes:"Two panels of liver. The left panel is a gross photograph of a cut liver with a mottled red and tan nutmeg pattern. The right panel is a histology image with dark congested sinusoids around the central vein and paler preserved periportal tissue."},
        {t:"case", label:"Question 3", prompt:"**Classify heart failure, right or left-sided.** Answer: **Right-sided.** Rationale: right sided heart failure because of the congested liver."},
        {t:"figure", slot:"m12.1-pt3", label:"Post-test image 3", caption:"Identify this clinical manifestation.", describes:"A clinical photograph of both hands seen from above, the fingertips broadened and bulbous with the nails curving over them, and the normal angle at the nail fold lost."},
        {t:"case", label:"Question 4", prompt:"**Identify this clinical manifestation.** Answer: **Clubbing.** Rationale: clubbing of the fingers is a manifestation of cyanosis which is a right to left shunt. Follow-up: Based on the previous picture, is this likely a right-left or left-right shunt? Answer: **Right-left shunt.**"},
        {t:"case", label:"Question 5", prompt:"What do you call the syndrome wherein the original left-to-right shunt is converted into a right-to-left shunt? Answer: **Eisenmenger syndrome.**"},
        {t:"figure", slot:"m12.1-pt4", label:"Post-test image 4", caption:"Diagnosis?", describes:"A gross photograph of an opened heart in which the great vessels are seen arising from the wrong ventricles, with a blue-tipped probe passed through one of them to demonstrate the abnormal connection."},
        {t:"case", label:"Question 6", prompt:"**Diagnosis?** Answer: **Dextro-transposition of the great arteries.** Rationale: vessels are improperly located. Originally, the aorta should be connected to the left ventricle, but in this case, the aorta is connected to the right ventricle, thus the transposition of the great vessels."},
        {t:"figure", slot:"m12.1-pt5", label:"Post-test image 5", caption:"Diagnosis?", describes:"A gross photograph of an opened aorta in which a black arrow points to an abrupt ridge-like narrowing of the lumen a short distance beyond the arch."},
        {t:"case", label:"Question 7", prompt:"**Diagnosis?** Answer: **Coarctation of the aorta, postductal type.** Rationale: there is an obstruction or constriction in the pointed arrow, which is located in the aorta."},
        {t:"figure", slot:"m12.1-pt6", label:"Post-test image 6", caption:"Where is the most common location?", describes:"Two panels. The left panel is a gross photograph of an opened cardiac chamber containing a smooth rounded pale polypoid mass attached to the septal wall. The right panel is a small orientation diagram of the heart with the chambers labelled."},
        {t:"case", label:"Question 8", prompt:"**Where is the most common location?** Answer: Left atrium, at the region of the fossa ovalis. Rationale: myxoma is the most common tumor in the adult heart, which is most commonly located in the left atrium."},
        {t:"figure", slot:"m12.1-pt7", label:"Post-test image 7", caption:"TRUE OR FALSE. Most common tumor in adult heart.", describes:"A gross photograph of an opened pale fixed heart showing the ventricular chambers and valve apparatus, with a pale nodular mass within the ventricular wall."},
        {t:"case", label:"Question 9", prompt:"TRUE OR FALSE. Most common tumor in adult heart. Answer: **FALSE.** Rationale: rhabdomyoma is a tumor commonly located in a pediatric heart."},
        {t:"head", text:"Other images"},
        {t:"figure", slot:"m12.1-pt8", label:"Other image · Paradoxical embolism", caption:"Paradoxical embolism.", describes:"An illustration of the venous and arterial circulation drawn side by side in blue and red, with a clot shown crossing from the venous side into the arterial side and travelling onward to the cerebral vessels."},
        {t:"figure", slot:"m12.1-pt9", label:"Other image · Polycythemia", caption:"Polycythemia.", describes:"Two circular fields side by side labelled polycythemia and normal blood. The polycythemia field is densely packed with red blood cells with few spaces between them, while the normal blood field shows the same cells more sparsely distributed."}
      ]
    },
    {
      id: "m12.1-s29",
      title: "XXIX. Final Review",
      blocks: [
        {t:"head", text:"Structure and physiology"},
        {t:"key", label:"The essentials", items:[
          "The heart pumps more than 7,500 L of blood each day, is the first fully functional organ system at around 8 weeks age of gestation, and weighs about 0.4 to 0.5% of total body weight",
          "Cardiac myocytes are terminally differentiated and cannot readily replicate, and the small number of myocardial stem cells has very limited replicative potential after neonatal life",
          "On histology, cardiac myocytes are arranged longitudinally with centrally located nuclei and visible intercalated discs",
          "Semilunar valves are the pulmonary and aortic; atrioventricular valves are the mitral and tricuspid",
          "Valves have a scant blood supply and are nourished by diffusion, and carry no ABO or histocompatibility antigens, so cryopreserved valve tissue needs no crossmatching",
          "The SA node sits at the junction of the right atrial appendage and the superior vena cava and depolarizes fastest at 60 to 100 beats per minute, so it is the dominant pacemaker",
          "The AV node sits on the right atrial side of the interatrial septum and is the gatekeeper that makes the atria contract before the ventricles",
          "Blood supply runs epicardial coronary arteries, then intramural arteries, then arterioles, then capillaries, with three capillaries per myocyte",
          "Intercoronary anastomoses form the collateral circulation, which may be insufficient"
        ]},
        {t:"head", text:"Aging, pathophysiology and heart failure"},
        {t:"key", label:"The essentials", items:[
          "The aging heart shows a decreased left ventricular cavity, increased left atrial cavity, sigmoid septum, fewer myocytes, more connective tissue with fibrosis, and transthyretin amyloid, all of which reduce compliance",
          "The six mechanisms of cardiac dysfunction are pump failure, obstruction to flow, regurgitant flow, shunted flow, disorders of conduction, and rupture",
          "Heart failure is the inability to meet metabolic demands, or to do so only at elevated filling pressures, and is the end stage of many chronic heart diseases",
          "The three adaptive mechanisms are Frank-Starling, neurohumoral activation with norepinephrine, RAAS and ANP, and myocardial adaptation with hypertrophy and ventricular remodeling",
          "Myocyte hypertrophy is not matched by an increase in capillary density, so oxygen demand outstrips supply and ischemia-related decompensation follows",
          "Pressure overload adds sarcomeres in parallel, giving concentric thickening, from hypertension and aortic stenosis. Volume overload adds sarcomeres in series, giving dilation, from valvular regurgitation, and heart weight is the best measure in dilated hearts",
          "Degree of anatomic abnormality does not equal severity of dysfunction",
          "Physiologic hypertrophy from aerobic exercise is volume-overload hypertrophy with increased capillary density and decreased heart rate and blood pressure"
        ]},
        {t:"head", text:"Left and right heart failure"},
        {t:"key", label:"The essentials", items:[
          "Left-sided failure backs blood into the LUNGS; right-sided failure backs blood into the BODY",
          "The most common cause of left-sided failure is ischemic heart disease, then hypertension, aortic and mitral valvular disease and primary myocardial disease",
          "Pulmonary edema fills alveoli with floccular pink material, congests the alveolar capillaries, and produces heart failure cells, which are hemosiderin-laden macrophages found in the lungs",
          "Left-sided failure gives pulmonary congestion, exertional dyspnea, orthopnea, paroxysmal nocturnal dyspnea, dyspnea at rest, tachycardia, S3 and S4, cardiomegaly on X-ray and atrial fibrillation",
          "It affects the kidneys through reduced perfusion and RAAS activation, and in advanced disease the brain through hypoperfusion, giving encephalopathy, stupor and coma",
          "Systolic dysfunction is failure of contraction with LVEF under 40%, which is HFrEF; diastolic dysfunction is failure of relaxation with LVEF over 50%, which is HFpEF. Normal LVEF is 50 to 70%",
          "Forward failure is decreased cardiac output and tissue perfusion; backward failure is pooling of blood in the veins",
          "The most common cause of right-sided heart failure is left-sided heart failure {HL}",
          "Right-sided failure gives hepatomegaly, renal failure, peripheral edema with sacral edema in the bedridden, ascites, pleural and pericardial effusion",
          "Cor pulmonale is right-sided failure from chronic lung disease, and it primarily affects the pulmonary circulation",
          "Nutmeg liver shows alternating red and tan areas, with chronic passive congestion centred on the central veins while the portal triad is spared",
          "Diagnosis uses history and physical examination, serum BNP and 2D-echo; treatment corrects the underlying cause with salt restriction, diuretics, positive inotropes, ACE inhibitors, cardiac resynchronization therapy and a ventricular assist device"
        ]},
        {t:"head", text:"Congenital heart disease"},
        {t:"key", label:"The essentials", items:[
          "Congenital heart disease is present at birth, from faulty embryogenesis at 3 to 8 weeks age of gestation, in the categories septal defects, stenotic lesions and outflow tract anomalies",
          "By frequency: ventricular septal defect 42%, atrial septal defect 10%, pulmonary stenosis 8%, patent ductus arteriosus 7%, tetralogy of Fallot 5%, coarctation 5%",
          "Trisomy 21 is the most common known genetic cause; DiGeorge is 22q11.2 with TBX1; NOTCH1 gives bicuspid aortic valve while JAG1 and NOTCH2 give tetralogy of Fallot; fibrillin gives Marfan syndrome",
          "In 90% of infants presenting with congenital heart disease, the causes are unknown",
          "Right-to-left shunts give cyanosis at birth and may produce paradoxical embolism, polycythemia, clubbing and hypertrophic osteoarthropathy. They all start with the letter T, and tetralogy of Fallot is the most common",
          "Left-to-right shunts increase pulmonary blood flow without initial cyanosis and are more common, with ventricular septal defect the most common of them",
          "Eisenmenger syndrome is the conversion of a left-to-right shunt into a right-to-left shunt, with sudden cyanosis",
          "Atrial septal defect: secundum 90%, primum 5%, sinus venosus 5%. Asymptomatic until adulthood, less likely to close spontaneously, murmur from flow through the pulmonary valve",
          "Ventricular septal defect: membranous or perimembranous 90% at 2 to 3 cm, infundibular 10%. 50% of small muscular defects close spontaneously, and 70 to 80% of symptomatic defects go with other anomalies such as tetralogy of Fallot",
          "Patent ductus arteriosus gives a continuous, harsh, machinery-like murmur, and is treated with prostaglandin synthesis inhibitors, indomethacin or aspirin. The obliterated duct is the ligamentum arteriosum",
          "Patent foramen ovale: the foramen closes permanently in 80% by 2 years, and a PFO is present 20% of the time, shunting only when right-sided pressure rises",
          "Tetralogy of Fallot: ventricular septal defect, subpulmonic stenosis, overriding aorta and right ventricular hypertrophy, giving a boot-shaped heart. Mild stenosis gives Pink TOF, severe gives Classic TOF with cyanosis",
          "Transposition of the great arteries is ventriculoarterial discordance. d-TGA has the aorta from the right ventricle; l-TGA is congenitally corrected and more compatible with life. Treatment is balloon atrial septostomy and surgical correction",
          "Tricuspid atresia is complete occlusion of the tricuspid orifice with a larger than normal mitral valve, right ventricular hypoplasia, cyanosis at birth and early mortality",
          "Coarctation: preductal or infantile is proximal to the ductus and symptomatic in early childhood with right ventricular hypertrophy; postductal or adult is more common, distal to the ligamentum arteriosum, with left ventricular hypertrophy. 50% have a bicuspid aortic valve",
          "With a PDA, coarctation gives cyanosis of the lower half of the body. Without one, there is upper limb hypertension with weak, cold lower limbs, and collateral circulation gives rib notching",
          "Pulmonary stenosis gives right ventricular hypertrophy with post-stenotic dilation; an atretic valve gives a hypoplastic right ventricle with an ASD, and blood reaches the lungs through a PDA. Mild stenosis is compatible with long life",
          "Aortic stenosis is an isolated lesion in 80%, and may be valvular, sub-valvular or supravalvular, the last from elastin gene mutations. A normal valve has three cusps and three commissures; the stenotic valve has two"
        ]},
        {t:"head", text:"Tumors"},
        {t:"key", label:"The essentials", items:[
          "Primary cardiac tumors are uncommon and most are benign, in the order myxoma, fibroma, lipoma, papillary fibroelastoma, rhabdomyosarcoma. Malignant tumors are rare and include angiosarcoma and undifferentiated sarcomas from MDM2 amplification",
          "Myxoma is the most common primary tumor of the adult heart, arises from primitive multipotent mesenchymal cells, is 90% atrial with left more than right, and favours the fossa ovalis. It goes with McCune-Albright through GNAS1 gain of function and Carney complex through PPKAR1A loss of function. It causes ball valve obstruction, embolization and IL-6 fever, and excision is curative",
          "Papillary fibroelastoma is a sea-anemone-shaped endocardial tumor, over 80% on valves, usually incidental and asymptomatic, resembling Lambl excrescences, and is resected because it tends to embolize",
          "Rhabdomyoma is the most common primary tumor of the pediatric heart, 50% sporadic and 50% with tuberous sclerosis through TSC1 or TSC2, encoding hamartin and tuberin. It is a hamartoma that may regress spontaneously and shows spider cells with glycogen clearing",
          "Metastatic tumors affect 5% of patients dying of cancer, most often lung and breast cancer, melanoma, leukemia and lymphoma, spreading by retrograde lymphatic extension from intrathoracic tumors or direct venous extension from kidney or liver"
        ]},
        {t:"note", label:"Source notes", text:"Two numbering slips in this trans. **Figure No. 14** is used twice, for right-sided heart failure and for liver histology, and **Figure No. 33** is used twice, for tricuspid atresia and for aortic stenosis; both second instances are marked **(second)** here. **Table No. 7** is likewise used for both tetralogy of Fallot and transposition of the great arteries. **Figure No. 40** is captioned **Stenosis** but opens the tumor section and shows a cardiac mass. One further wording point: the trans's description of the normal circuit says blood returns from the lungs by the **pulmonary arteries**, where the **pulmonary veins** are meant, and ends with **the rest of the valve** where **the rest of the body** is meant. The references are the notes from the discussion by Dr. Lea Mae Patricia L. Dizon and Robbins and Cotran Pathologic Basis of Disease, 11th edition."}
      ]
    }
  ],
  summary: [
    "The heart pumps more than 7,500 litres of blood each day.",
    "The heart is the first fully functional organ system, developing at around 8 weeks age of gestation.",
    "Heart weight varies with body habitus and is approximately 0.4 to 0.5 percent of total body weight.",
    "Cardiac myocytes carry out coordinated contraction, which is systole, and coordinated relaxation, which is diastole.",
    "Cardiac myocytes are terminally differentiated, so when injured they cannot readily replicate, unlike liver or skin cells.",
    "There is a small number of myocardial stem cells, but they have very limited replicative potential after neonatal life.",
    "Normal myocardium shows myocytes arranged longitudinally, nuclei centrally located, and intercalated discs between the cells.",
    "Heart valves maintain unidirectional blood flow and come in two types, semilunar and atrioventricular.",
    "Semilunar valves are the pulmonary and aortic valves, and they depend on the integrity and coordinated movements of the cuspal attachments.",
    "Atrioventricular valves are the mitral and tricuspid valves, and they depend on the leaflets, tendinous cords and papillary muscles.",
    "The valves have a scant blood supply and are mainly nourished by diffusion.",
    "The valvular epithelium has no ABO or histocompatibility antigens, so cryopreserved valvular tissue can be transplanted without crossmatching.",
    "The SA node is the pacemaker and lies at the junction of the right atrial appendage and the superior vena cava.",
    "Although myocardial cells can depolarize spontaneously, the SA node depolarizes fastest at 60 to 100 beats per minute and is therefore the dominant pacemaker.",
    "The AV node lies along the interatrial septum on the right atrial side and is the gatekeeper ensuring that the atria contract before the ventricles.",
    "The bundle of His, also called the AV bundle, connects the right atrium to the ventricular septum.",
    "The right and left bundle branches stimulate their respective ventricles through arborization into the Purkinje network.",
    "The heart relies primarily on oxidative phosphorylation for energy, which is why cardiac myocytes have a high density of mitochondria.",
    "Blood supply runs from epicardial coronary arteries to intramural arteries to arterioles to capillaries.",
    "Approximately three capillaries supply each cardiac myocyte, a ratio of one myocyte to three capillaries.",
    "Numerous intercoronary anastomoses provide the collateral circulation, which may give an alternative blood supply but may not be sufficient.",
    "In the aging heart the left atrial cavity size increases, the left ventricular cavity size decreases, and the ventricular septum becomes sigmoid-shaped.",
    "Degenerative attrition means cardiac myocytes decrease in number as the heart ages.",
    "Connective tissue increases with age, leading to fibrosis, which makes the heart less compliant and more resistant to filling.",
    "Deposition of extracellular amyloid, specifically transthyretin, stiffens the heart and decreases diastolic filling.",
    "Valvular changes with age are a major cause of ischemic heart diseases.",
    "Pump failure is the most common type of cardiac failure, in which the cardiac muscles contract weakly, which is systolic dysfunction.",
    "Obstruction to flow means lesions that prevent valve opening or cause increased ventricular chamber pressure.",
    "Regurgitant flow allows backflow of blood so that unidirectional flow is not maintained, increasing the volume workload.",
    "Shunted flow diverts blood inappropriately, giving pressure and volume overloads, and is seen in congenital heart diseases.",
    "Disorders of cardiac conduction give uncoordinated impulses or blocked pathways, leading to arrhythmias and eventually death.",
    "Rupture of the heart or major vessels causes loss of circulatory continuity and massive blood loss, giving hypotensive shock and death.",
    "Heart failure, also called congestive heart failure, is the inability of the heart to pump blood to meet the metabolic demands of peripheral tissues, or to do so only at elevated filling pressures.",
    "Heart failure is the end stage of many forms of chronic heart disease.",
    "The Frank-Starling mechanism works by increased filling volumes dilating the heart, stretching the myocytes, increasing actin-myosin cross-bridge formation and so increasing systolic contraction.",
    "Norepinephrine release increases heart rate and contractility.",
    "Activation of the renin-angiotensin-aldosterone system causes salt and water retention.",
    "Atrial natriuretic peptide release counteracts the renin-angiotensin-aldosterone system, causing diuresis.",
    "Cardiac hypertrophy is a compensatory response to an increase in mechanical work.",
    "Ventricular remodeling is the collective molecular and structural change that adapts the heart to pressure or volume overload.",
    "Myocyte hypertrophy does not correlate with an increase in capillary density, so myocytes increase in size but capillaries do not follow.",
    "As myocytes enlarge their oxygen demand increases while the blood supply may become insufficient, and because they depend on oxidative phosphorylation they become more susceptible to ischemic damage.",
    "Ischemia-related decompensation eventually leads to heart failure.",
    "In pressure-overload hypertrophy new sarcomeres are assembled in parallel to the long axes of cells, expanding cross-sectional area and giving a concentric increase in wall thickness.",
    "The most common causes of pressure-overload hypertrophy are hypertension and aortic stenosis.",
    "In volume-overload hypertrophy new sarcomeres are assembled in series with existing sarcomeres, giving ventricular dilation.",
    "In volume-overload hypertrophy wall thickness may be increased, normal or decreased, so heart weight is the best measure of hypertrophy in dilated hearts.",
    "Valvular regurgitation is a common cause of volume-overload hypertrophy.",
    "Fibrosis accompanying hypertrophy gives resistance to diastolic filling so that the heart is not compliant.",
    "Hypertrophy induces the immediate-early genes FOS, JUN, MYC and EGR1.",
    "Hypertrophy induces the fetal gene program, with fetal forms of myosin, natriuretic peptides and collagen.",
    "The degree of anatomic abnormality does not equal the severity of dysfunction.",
    "Physiologic hypertrophy from aerobic exercise is volume-overload hypertrophy with increased capillary density, decreased heart rate and decreased blood pressure.",
    "Left-sided heart failure backs blood up into the lungs, remembered as L to L.",
    "Right-sided heart failure backs blood up into the body, remembered as R equals rest of the body.",
    "The cardiovascular system is a closed circuit, so left-sided and right-sided failure may occur independently or co-exist as biventricular heart failure.",
    "The most common cause of left-sided heart failure is ischemic heart disease, followed by hypertension, aortic and mitral valvular disease and primary myocardial disease.",
    "Normal lung histology shows thin alveolar walls and aerated spaces.",
    "In pulmonary edema the alveolar sacs are filled with floccular pink material instead of air.",
    "Red blood cells filling the capillaries within the alveolar walls indicate pulmonary congestion.",
    "Heart failure cells are macrophages that have engulfed hemosiderin, which gives them their brownish discoloration, and they are seen in the lungs.",
    "Heart failure cells are not pathognomonic of left-sided heart failure but are a good clue to it.",
    "The earliest manifestation of left-sided heart failure in the lungs is pulmonary congestion.",
    "Patients with left-sided heart failure exhibit exertional dyspnea and eventually orthopnea.",
    "Orthopnea is dyspnea that occurs in a supine position and disappears when the patient sits or stands.",
    "Paroxysmal nocturnal dyspnea is difficulty breathing at night, and when it progresses it leads to dyspnea at rest in severe cases.",
    "Tachycardia with S3 and S4 heart sounds is a form of compensation in left-sided heart failure.",
    "Cardiomegaly on chest X-ray should make you think of heart failure.",
    "Patients with left-sided heart failure are prone to atrial fibrillation, which is uncoordinated contraction of the atrium.",
    "Moderate heart failure reduces renal blood supply, activating the renin-angiotensin-aldosterone system and causing salt and water retention.",
    "Advanced cardiac heart failure causes brain hypoperfusion with encephalopathy, eventually stupor and coma.",
    "Systolic dysfunction is progressive deterioration of myocardial contractile function, which is pump failure.",
    "Systolic dysfunction gives a decreased left ventricular ejection fraction under 40 percent, called HFrEF, while normal is 50 to 70 percent.",
    "Systolic dysfunction follows ischemic injury, hypertension, valvular disease and ventricular dilation, and arises from volume overload with eccentric hypertrophy.",
    "Diastolic dysfunction is the inability of the heart chamber to expand and fill sufficiently because the ventricle is stiff and cannot relax.",
    "Diastolic dysfunction gives a preserved left ventricular ejection fraction over 50 percent, called HFpEF.",
    "Diastolic dysfunction follows hypertension, left ventricular hypertrophy, myocardial fibrosis, constrictive pericarditis and amyloid deposition.",
    "Diastolic dysfunction affects older and female patients, those with obesity and type II diabetes mellitus, and arises from pressure overload with concentric hypertrophy.",
    "Forward failure is decreased cardiac output and tissue perfusion, while backward failure is pooling of blood in the veins.",
    "Right-sided heart failure occurs when the right ventricle cannot pump blood effectively into the pulmonary circulation, so blood backs up into the systemic venous circulation.",
    "The primary manifestation of right-sided heart failure is systemic venous congestion leading to fluid accumulation throughout the body.",
    "Right-sided heart failure affects the liver with hepatomegaly, the kidney with renal failure, the lower extremities with peripheral edema, and the abdomen with ascites.",
    "In bedridden patients the dependent edema of right-sided heart failure appears as sacral edema.",
    "Fluid in right-sided heart failure may also give dependent edema, pleural effusion and pericardial effusion, because increased systemic venous pressure promotes leakage into tissues and cavities.",
    "The most common cause of right-sided heart failure is left-sided heart failure.",
    "When the left ventricle fails, pressure builds in the pulmonary circulation, increasing the workload of the right ventricle, which may eventually weaken and fail.",
    "Cor pulmonale is right-sided heart failure in patients with chronic lung diseases, and it primarily affects the pulmonary circulation.",
    "Other disorders implicating the pulmonary circulation are primary pulmonary hypertension, recurrent pulmonary thromboembolism and pulmonary vessel constriction.",
    "Nutmeg liver shows an alternating red and tan appearance with chronic passive congestion microscopically.",
    "In nutmeg liver the red congested areas are the centrilobular areas around the central vein, while the portal triad remains unaffected.",
    "In uncomplicated early hepatic congestion the most prominent changes occur around the central veins.",
    "Heart failure is diagnosed by history and physical examination, by serum B-type natriuretic factor which indicates the extent of chronic heart failure, and by 2D-echo.",
    "2D-echo measures ejection fraction, wall motion, valvular function and possible mural thrombosis.",
    "Heart failure is treated by correcting the underlying cause, salt restriction, diuretics, positive inotropes, ACE inhibitors, cardiac resynchronization therapy and a mechanical ventricular assist device.",
    "Congenital heart disease is an abnormality of the heart or great vessels present at birth, due to faulty embryogenesis at 3 to 8 weeks age of gestation.",
    "The categories of congenital heart disease are septal defects, stenotic lesions and outflow tract anomalies.",
    "Small muscular ventricular septal defects or atrial septal defects occur in 5 percent of live births.",
    "Bicuspid aortic valve occurs in 1 to 2 percent beyond infancy, and more serious defects in 1 percent worldwide.",
    "By frequency the congenital cardiac malformations run ventricular septal defect 42 percent, atrial septal defect 10 percent, pulmonary stenosis 8 percent, patent ductus arteriosus 7 percent, tetralogy of Fallot 5 percent and coarctation of the aorta 5 percent.",
    "Congenital heart disease happens because of errors during migration of cells and reshaping of tissue during cardiac morphogenesis.",
    "Clinical manifestations depend on the timing of the environmental insult and which step of morphogenesis is affected.",
    "Environmental causes of congenital heart disease include congenital rubella infection, teratogens and gestational diabetes.",
    "Folate supplementation during early pregnancy reduces congenital heart disease incidence.",
    "Genetic factors are the best established causes of congenital heart disease but account for a minority of cases.",
    "Trisomy 21, or Down syndrome, is the most common known genetic cause of congenital heart disease.",
    "DiGeorge syndrome is a deletion of chromosome 22q11.2 involving the TBX1 transcription factor.",
    "A NOTCH1 mutation gives bicuspid aortic valve, while JAG1 and NOTCH2 mutations give tetralogy of Fallot.",
    "A fibrillin mutation gives Marfan syndrome with valvular defects and aortic aneurysms.",
    "In 90 percent of infants presenting with congenital heart disease the causes are unknown.",
    "The signaling pathways involved in cardiac morphogenesis are WNT, Hedgehog, VEGF, TGF-beta, bone morphogenic protein, fibroblast growth factor and Notch.",
    "The earliest cardiac precursors derive from lateral mesoderm and move to the midline in two migratory waves, the first and second heart fields, within the first 15 days of fetal development.",
    "Cells in the first heart field wave form the developing left ventricle, while those in the second wave form the outflow tract, right ventricle and most of the atria.",
    "By day 20 of development the nascent heart has become a beating tube, which begins to form the basic chambers roughly 8 days later.",
    "Neural crest-derived cells migrate into the outflow tract to participate in septation of the aortic and pulmonic outflow tracts and formation of the aortic arch.",
    "Interstitial connective tissue expands to become the definitive endocardial cushions that form the atrioventricular canals and outflow tracts.",
    "By day 50 of development further septation of the ventricles, atria and atrioventricular valves produces a four-chambered heart.",
    "Blood flows from the vena cava to the right atrium, through the tricuspid valve to the right ventricle, through the pulmonary valve to the lungs, back through the pulmonary veins to the left atrium, through the mitral valve to the left ventricle and out the aorta.",
    "Most structural anomalies in congenital heart disease are categorized as shunts or obstructions.",
    "A shunt is an abnormal communication between chambers or blood vessels, so blood is redirected and the normal circulation is not followed.",
    "An obstruction is an abnormal narrowing of chambers, valves or blood vessels.",
    "Right-to-left shunts occur when blood from the right side flows directly into the left side, giving hypoxemia and cyanosis, so the baby presents bluish at birth.",
    "A longstanding or severe right-to-left shunt produces paradoxical embolism, polycythemia, clubbing of the fingers and hypertrophic osteoarthropathy.",
    "Paradoxical embolism occurs when emboli from the peripheral veins bypass the lungs and enter the systemic circulation, and may present as emboli in the brain.",
    "Polycythemia in a right-to-left shunt is an increase in red blood cells as a compensatory mechanism.",
    "Clubbing is peculiar distal blunting and enlargement of the tips of the fingers and toes, and should raise suspicion of a heart condition.",
    "Left-to-right shunts increase pulmonary blood flow but are not initially associated with cyanosis, are asymptomatic at birth, and are more common than right-to-left shunts.",
    "The signs of a left-to-right shunt are exercise intolerance, shortness of breath, poor feeding and failure to thrive.",
    "Eisenmenger syndrome happens when a left-to-right shunt is converted to a right-to-left shunt, and the patient suddenly manifests cyanosis.",
    "Examples of obstruction are coarctation of the aorta, aortic valvular stenosis and pulmonary valvular stenosis.",
    "Atresia is failure of development giving complete obstruction.",
    "Hypoplasia is a decrease in volume and muscle mass of a cardiac chamber occurring before birth, while atrophy occurs after birth.",
    "The most common congenital heart disease among left-to-right shunts is ventricular septal defect.",
    "The most common variant of congenital heart disease overall is the left-to-right shunt.",
    "Atrial septal defect is an abnormal, fixed opening in the atrial septum, classified according to location.",
    "The secundum atrial septal defect is 90 percent of cases, the most common, lies near the center of the atrial septum and may be of any size.",
    "The primum atrial septal defect is 5 percent, lies adjacent to the atrioventricular valves and is associated with AV valve abnormality with or without a ventricular septal defect.",
    "The sinus venosus atrial septal defect is 5 percent, lies near the entrance of the superior vena cava and is associated with anomalous pulmonary venous return to the right atrium.",
    "Atrial septal defect is asymptomatic until adulthood, is less likely to close spontaneously, and gives a murmur due to excessive flow through the pulmonary valve.",
    "Atrial septal defect is treated by surgical or intravascular closure to preempt heart failure, avoid paradoxical embolization and prevent irreversible pulmonary vascular disease.",
    "The larger the septal defect, the more pronounced the clinical presentation.",
    "Ventricular septal defect is incomplete closure of the ventricular septum, classified according to location and magnitude.",
    "The membranous or perimembranous ventricular septal defect is 90 percent of cases, the most common, lies in the region of the membranous interventricular septum and measures 2 to 3 centimetres.",
    "The infundibular ventricular septal defect is 10 percent and lies below the pulmonary valve or within the muscular septum.",
    "Ventricular septal defects are mainly asymptomatic, and symptomatic ones are associated with other cardiac anomalies such as tetralogy of Fallot in 70 to 80 percent.",
    "An isolated ventricular septal defect is detected only in adulthood, while large defects present at birth with early right ventricular hypertrophy and pulmonary hypertension.",
    "Fifty percent of small muscular ventricular septal defects close spontaneously.",
    "Large ventricular septal defects need early correction to prevent irreversible obstructive pulmonary vascular disease.",
    "On a gross specimen a defect in a thick wall is ventricular while a defect in a thin wall is atrial.",
    "The ductus arteriosus arises from the pulmonary artery and joins the aorta distal to the origin of the left subclavian artery.",
    "The ductus arteriosus permits blood flow from pulmonary artery to aorta in utero and constricts to functional closure within 1 to 2 days of birth.",
    "Patent ductus arteriosus is a delay or absence of ductal closure in infants with hypoxia.",
    "Patent ductus arteriosus gives a continuous, harsh, machinery-like murmur, and a case describing this murmur should make you think of PDA automatically.",
    "Patent ductus arteriosus is asymptomatic at birth, and large shunts give obstructive changes in the pulmonary arteries with reversal of flow.",
    "An isolated patent ductus arteriosus should be closed early in life, using prostaglandin synthesis inhibitors such as indomethacin or aspirin, or percutaneous or surgical intervention.",
    "An obliterated ductus arteriosus is called the ligamentum arteriosum.",
    "An increase in arterial oxygenation, a decrease in pulmonary vascular resistance and a decrease in prostaglandin E2 normally close the ductus.",
    "The foramen ovale closes permanently in 80 percent of people by 2 years of age.",
    "A patent foramen ovale is a communication between the right and left atrium and is present 20 percent of the time.",
    "In patent foramen ovale the unsealed flap opens if right-sided pressure becomes elevated.",
    "Sustained pulmonary hypertension or transient increases in right-sided pressure from straining, coughing or sneezing give brief periods of right-to-left shunting through a patent foramen ovale.",
    "All the right-to-left shunts start with the letter T, they manifest with cyanosis, and the most common is tetralogy of Fallot.",
    "The four components of tetralogy of Fallot are ventricular septal defect, subpulmonic stenosis with narrowing of the infundibulum obstructing the right ventricular outflow tract, overriding aorta, and right ventricular hypertrophy.",
    "Tetralogy of Fallot gives a boot-shaped heart due to marked right ventricular hypertrophy.",
    "Mild subpulmonic stenosis in tetralogy of Fallot gives a left-to-right shunt, called Pink TOF.",
    "Severe subpulmonic stenosis in tetralogy of Fallot gives a right-to-left shunt with cyanosis, called Classic TOF.",
    "Complete surgical repair of tetralogy of Fallot is possible but complicated if there is pulmonary atresia and dilated bronchial arteries.",
    "Transposition of the great arteries is ventriculoarterial discordance, in which the major arteries connect to the wrong ventricles.",
    "In dextro-TGA the aorta arises from the right ventricle and the pulmonary artery from the left ventricle.",
    "Levo-TGA is congenitally corrected transposition, in which the right atrium connects to the ventricle with the internal morphology of the left ventricle, which empties into the pulmonary artery, and it is more compatible with life.",
    "Dextro-TGA with a ventricular septal defect, 35 percent of cases, gives a stable shunt, while TGA with a patent foramen ovale or patent ductus arteriosus, 65 percent, closes early in life.",
    "Levo-TGA is asymptomatic but may result in hypertrophy of the morphologic right ventricle and heart failure.",
    "Transposition of the great arteries is treated by balloon atrial septostomy and surgical correction repositioning the vessels to the correct chambers.",
    "Tricuspid atresia is complete occlusion of the tricuspid valve orifice.",
    "In tricuspid atresia the mitral valve is larger than normal, the right ventricle is hypoplastic, and circulation is maintained through an interatrial communication.",
    "Tricuspid atresia gives cyanosis at birth and early mortality.",
    "Coarctation of the aorta is a narrowing or constriction of the aorta.",
    "Preductal or infantile coarctation is tubular hypoplasia of the aortic branch proximal to a patent ductus arteriosus, with circumferential narrowing between the left subclavian artery and the ductus arteriosus, symptomatic in early childhood and manifesting right ventricular hypertrophy.",
    "Postductal or adult coarctation is more common and is a discrete ridge-like infolding of the aorta opposite the closed ductus arteriosus, distal to the arch vessels, manifesting left ventricular hypertrophy.",
    "Fifty percent of coarctations are accompanied by a bicuspid aortic valve.",
    "Coarctation with a patent ductus arteriosus manifests early in life with cyanosis of the lower half of the body.",
    "Coarctation without a patent ductus arteriosus is mostly asymptomatic, with hypertension in the upper extremities, weak pulses and hypotension in the lower extremities, and arterial insufficiency giving claudication and coldness.",
    "Collateral circulation in coarctation gives rib notching with a murmur or vibratory thrill.",
    "Coarctation is treated by surgical or catheter-based intervention to occlude the patent ductus arteriosus, and by resection with end-to-end anastomosis or a prosthetic graft.",
    "The constricted portions of a coarcted aorta are prone to atherosclerosis because of turbulent blood flow.",
    "Pulmonary stenosis is obstruction at the level of the pulmonary valve, while an atretic valve means no communication between the right ventricle and the lungs.",
    "Pulmonary stenosis gives right ventricular hypertrophy and post-stenotic dilation of the pulmonary arteries, because the right ventricle tries to pump harder.",
    "An atretic pulmonary valve gives a hypoplastic right ventricle and an atrial septal defect, and blood reaches the lungs through a patent ductus arteriosus.",
    "Mild pulmonary stenosis is asymptomatic and compatible with long life.",
    "Aortic stenosis is obstruction at the level of the aortic valve and is an isolated lesion in 80 percent of cases.",
    "Valvular aortic stenosis has cusps that may be hypoplastic, dysplastic with thickening and nodularity, or abnormal in number with one or no commissures.",
    "Sub-valvular aortic stenosis is a thickened ring or collar of dense endocardial fibrous tissue below the level of the cusps.",
    "Supravalvular aortic stenosis is congenital aortic dysplasia with thickening and constriction of the ascending aortic wall, due to elastin gene mutations.",
    "Severe aortic stenosis gives hypoplasia of the left ventricle and ascending aorta, and the ductus arteriosus must be patent to allow blood flow to the aorta and coronary arteries.",
    "Sub-valvular aortic stenosis gives a prominent systolic murmur and a thrill.",
    "Aortic stenosis gives left ventricular hypertrophy from pressure overload, with a risk of sudden cardiac death.",
    "A normal aortic valve has three leaflets and three commissures, while a stenotic aortic valve has two leaflets and two commissures with a narrower lumen.",
    "Primary cardiac tumors are uncommon and most are benign.",
    "In decreasing order of frequency the primary cardiac tumors run myxoma, fibroma, lipoma, papillary fibroelastoma and rhabdomyosarcoma.",
    "Malignant cardiac tumors are rare and may be angiosarcoma or undifferentiated sarcoma secondary to MDM2 oncogene amplification.",
    "Myxoma is the most common primary tumor in an adult heart and arises from primitive multipotent mesenchymal cells.",
    "Ninety percent of myxomas arise in the atria, with the left more often than the right, and the fossa ovalis is the favored site of origin.",
    "Myxoma is associated with McCune-Albright syndrome, from a gain of function mutation in GNAS1, and with Carney complex, from a loss of function mutation in PPKAR1A.",
    "Myxoma manifests through ball valve-like obstruction of the valves and embolization of its gelatinous or myxoid contents.",
    "A myxoma patient may present only with constitutional signs such as fever and malaise, secondary to the production of interleukin 6.",
    "Excision of a myxoma is curative, but improper or incomplete excision may lead to recurrence within months or years.",
    "Papillary fibroelastoma is a sea-anemone-shaped endocardial tumor, usually incidental, with a tendency to embolize.",
    "Papillary fibroelastoma may resemble smaller Lambl excrescences, which are usually at the valve areas.",
    "Over 80 percent of papillary fibroelastomas are located on valves, specifically the ventricular surfaces of semilunar valves and the atrial surfaces of atrioventricular valves.",
    "Papillary fibroelastoma is usually asymptomatic, and surgical resection is recommended to prevent embolization.",
    "Rhabdomyoma is the most common primary tumor in a pediatric heart.",
    "Fifty percent of rhabdomyomas are due to sporadic mutations and 50 percent to tuberous sclerosis.",
    "Tuberous sclerosis involves mutations in the TSC1 or TSC2 tumor suppressor genes, encoding the hamartin and tuberin proteins, which provide the mechanism for myocyte overgrowth.",
    "Rhabdomyoma may regress spontaneously and is referred to as a hamartoma.",
    "Rhabdomyoma may obstruct a valve orifice or cardiac chamber, causing sudden cardiac death.",
    "Excision of a rhabdomyoma may be performed for left ventricular outflow tract obstruction or any refractory arrhythmia.",
    "Microscopically rhabdomyoma shows bizarre, markedly enlarged cells with clearing due to glycogen, and spider cells with thin strands of cytoplasm on high power.",
    "Metastatic neoplasms involve the heart in 5 percent of patients dying of cancer.",
    "The tumors that metastasize to the heart are lung and breast cancers, melanoma, leukemia and lymphoma.",
    "Metastasis to the heart occurs by retrograde lymphatic extension from intrathoracic tumors or by direct venous extension from kidney or liver.",
    "Nodules on the epicardial surface represent metastatic tumor.",
    "Cardiac metastases manifest as pericardial effusions or mass effect restricting cardiac filling, and as myocardial masses that are clinically silent or non-specific."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"How much blood does the heart pump each day?", lvl:1, opts:["Approximately 500 L in a resting adult of average body habitus", "Between 50 and 70 L, matching the normal ejection fraction range", "About 0.4 to 0.5 L for every kilogram of total body weight", "More than 7,500 L"], a:3, r:"The heart pumps more than 7,500 L of blood each day (Sec. I)."},
      {q:"At what point in gestation does the heart become the first fully functional organ system?", lvl:1, opts:["Between 3 and 8 weeks, which is when faulty embryogenesis causes defects", "Around 8 weeks", "Within the first 15 days, when the heart fields migrate to the midline", "At day 50, when septation produces a four-chambered heart"], a:1, r:"It is the first fully functional organ system, developing at around 8 weeks of age of gestation (Sec. I)."},
      {q:"Heart weight is approximately what fraction of total body weight?", lvl:1, opts:["0.4 to 0.5 percent", "5 percent, the same figure quoted for cardiac involvement in cancer deaths", "1 to 2 percent, the figure quoted for bicuspid aortic valve beyond infancy", "50 to 70 percent, which is instead the normal ejection fraction range"], a:0, r:"Heart weight varies according to the patient's body habitus and is approximately 0.4 to 0.5% of total body weight (Sec. I)."},
      {q:"Cardiac myocytes are responsible for which pair of actions?", lvl:1, opts:["Conduction of the impulse and maintenance of unidirectional flow", "Secretion of natriuretic peptides and regulation of vascular tone", "Production of interleukin 6 and recruitment of inflammatory cells", "Coordinated contraction and coordinated relaxation"], a:3, r:"Cardiac myocytes are responsible for coordinated contraction, systole, and coordinated relaxation, diastole (Sec. I)."},
      {q:"What does it mean that cardiac myocytes are terminally differentiated?", lvl:3, opts:["They can divide only once more before they reach senescence and die", "When injured, they cannot readily replicate", "They have completed their migration and can no longer change position", "They can no longer respond to mechanical stress with hypertrophy"], a:1, r:"Terminally differentiated, meaning that when they are injured, they cannot readily replicate, unlike liver or skin cells (Sec. I)."},
      {q:"What does the trans say about myocardial stem cells?", lvl:1, opts:["They are abundant and readily replace myocytes lost to ischemic injury", "They are absent from the human heart at every stage of development", "There is a small number, with very limited replicative potential after neonatal life", "They give rise only to endothelial cells and never to contractile myocytes"], a:2, r:"There is a small number of myocardial stem cells; however, they have very limited replicative potential after neonatal life (Sec. I)."},
      {q:"Where are the nuclei of normal cardiac myocytes located?", lvl:1, opts:["At the periphery of the fiber, immediately beneath the sarcolemma", "Within the intercalated disc, at the junction between two adjacent cells", "Clustered at one end of the fiber in a longitudinal row", "Centrally"], a:3, r:"**The nuclei are centrally located** (Sec. I)."},
      {q:"Which structure is seen between adjacent cardiac myocytes on histology?", lvl:1, opts:["Intercalated discs", "Endocardial cushions derived from expanded interstitial connective tissue", "Tendinous cords inserting into the papillary muscles of the wall", "Lambl excrescences along the line of closure"], a:0, r:"Intercalated discs can be appreciated between the cells (Sec. I)."},
      {q:"Which valves are the semilunar valves?", lvl:1, opts:["Mitral and tricuspid, which depend on leaflets and tendinous cords", "Pulmonary and aortic", "Mitral and aortic, which are the two valves of the left side of the heart", "Tricuspid and pulmonary, which are the two valves of the right side"], a:1, r:"Semilunar valves… include the pulmonary and aortic valves (Sec. II)."},
      {q:"What do atrioventricular valves depend on for proper function?", lvl:1, opts:["The integrity and coordinated movements of the cuspal attachments alone", "A dedicated arterial blood supply arising from the coronary circulation", "The presence of three commissures evenly spaced around the orifice", "Leaflets, tendinous cords, and papillary muscles"], a:3, r:"Atrioventricular valves depend on the proper function of the leaflets, tendinous cords, and papillary muscles of the ventricular wall (Sec. II)."},
      {q:"How are the heart valves nourished?", lvl:1, opts:["By a dense capillary network within the body of each cusp", "Mainly by diffusion", "By the coronary arteries through dedicated valvular branches", "By the lymphatic channels that drain the valve annulus"], a:1, r:"The valves have a scant blood supply and are mainly nourished by diffusion (Sec. II)."},
      {q:"Why can cryopreserved valvular tissue be transplanted without crossmatching?", lvl:3, opts:["Cryopreservation destroys every antigen on the surface of the tissue", "The valvular epithelium has no ABO or histocompatibility antigens", "The valve is avascular, so no immune cell can ever reach the graft", "Valve tissue secretes an immunosuppressive cytokine that protects it"], a:1, r:"The valvular epithelium does not have ABO or histocompatibility antigens. Therefore, cryopreserved valvular tissue can be transplanted without the need for crossmatching (Sec. II)."},
      {q:"Where is the SA node located?", lvl:1, opts:["Along the interatrial septum on the right atrial side, above the tricuspid valve", "At the junction of the right atrial appendage and the superior vena cava", "Within the membranous portion of the interventricular septum", "At the base of the aortic root, between the right and left coronary cusps"], a:1, r:"SA node, pacemaker: located at the junction of the right atrial appendage and the superior vena cava (Sec. III)."},
      {q:"At what rate does the SA node depolarize? {MK}", lvl:1, opts:["40 to 60 beats per minute, which is slower than the ventricular escape rate", "60 to 100 beats per minute", "100 to 150 beats per minute, which is why tachycardia is the normal state", "20 to 40 beats per minute, the rate of the Purkinje network"], a:1, r:"The SA node depolarizes the fastest, at 60 to 100 beats per minute, making it the dominant pacemaker (Sec. III)."},
      {q:"Why is the SA node the dominant pacemaker?", lvl:3, opts:["It is the only cardiac tissue capable of spontaneous depolarization at all", "It depolarizes fastest of all the cells that can depolarize spontaneously", "It directly suppresses the AV node through a sympathetic connection", "It receives the richest blood supply of any part of the conduction system"], a:1, r:"Although myocardial cells can depolarize spontaneously and function as pacemakers, the SA node depolarizes the fastest… making it the dominant pacemaker (Sec. III)."},
      {q:"What is the function of the AV node?", lvl:1, opts:["It is the dominant pacemaker, setting the rate for the whole heart", "It is the gatekeeper, ensuring that the atria contract before the ventricles", "It arborizes into the Purkinje network of both ventricular walls", "It connects the right atrium directly to the apex of the left ventricle"], a:1, r:"AV node… serves as the gatekeeper, ensuring that the atria contract before the ventricles (Sec. III)."},
      {q:"What does the bundle of His connect?", lvl:1, opts:["The sinoatrial node to the atrioventricular node across the right atrium", "The left bundle branch to the Purkinje network of the right ventricle", "The pulmonary artery to the aorta distal to the left subclavian artery", "The right atrium to the ventricular septum"], a:3, r:"Bundle of His, AV bundle: connects the right atrium to the ventricular septum (Sec. III)."},
      {q:"How do the bundle branches reach the ventricular muscle?", lvl:1, opts:["Through direct insertion into the papillary muscles of each ventricle", "Through gap junctions with the endocardial cushion tissue", "Through arborization into the Purkinje network", "Through the intramural arteries that penetrate the ventricular wall"], a:2, r:"Right and left bundle branches: stimulate their respective ventricles through arborization into the Purkinje network (Sec. III)."},
      {q:"Why do cardiac myocytes have a high density of mitochondria?", lvl:3, opts:["Mitochondria store the glycogen that the myocyte uses during ischemia", "The heart relies primarily on oxidative phosphorylation for energy", "Mitochondria generate the calcium current that triggers contraction", "Mitochondria produce the natriuretic peptides released on stretch"], a:1, r:"The heart primarily relies on oxidative phosphorylation for energy production, which explains why cardiac myocytes have a high density of mitochondria (Sec. IV)."},
      {q:"What is the correct sequence of the cardiac blood supply?", lvl:3, opts:["Intramural arteries, epicardial coronary arteries, capillaries, arterioles", "Arterioles, capillaries, intramural arteries, epicardial coronary arteries", "Capillaries, arterioles, intramural arteries, epicardial coronary arteries", "Epicardial coronary arteries, intramural arteries, arterioles, capillaries"], a:3, r:"Epicardial coronary arteries, then intramural arteries, then arterioles, then capillaries (Sec. IV)."},
      {q:"How many capillaries supply each cardiac myocyte?", lvl:1, opts:["Approximately one, giving a ratio of one myocyte to one capillary", "Approximately ten, which is why the myocardium resists ischemia so well", "Approximately three", "The number varies with heart rate rather than being fixed"], a:2, r:"Approximately three capillaries supply each cardiac myocyte, a ratio of 1 myocyte to 3 capillaries (Sec. IV)."},
      {q:"What are the intercoronary anastomoses called?", lvl:1, opts:["The Purkinje network, which distributes the impulse to the ventricles", "The endocardial cushions, which form the atrioventricular canals", "The vasa vasorum, which nourish the wall of the great vessels", "Collateral circulation"], a:3, r:"Numerous intercoronary anastomoses provide connections between coronary vessels. These are called collateral circulation (Sec. IV)."},
      {q:"What does the trans say about the adequacy of collateral circulation?", lvl:3, opts:["It fully replaces the supply of any main coronary artery that occludes", "It is present only in patients who have already suffered an infarction", "It develops within hours of an acute coronary occlusion", "It may provide an alternative supply, although it may not be sufficient"], a:3, r:"These connections may provide an alternative blood supply, although it may not be sufficient (Sec. IV)."},
      {q:"What happens to the left ventricular cavity with aging?", lvl:1, opts:["It increases in size, matching the increase in left atrial cavity size", "It stays unchanged while only the septum alters in shape", "It becomes sigmoid-shaped, which is the change the septum undergoes", "It decreases in size"], a:3, r:"Increased left atrial cavity size, decreased left ventricular cavity size, and a sigmoid-shaped ventricular septum (Sec. V)."},
      {q:"What is degenerative attrition in the aging heart?", lvl:1, opts:["Connective tissue increases, leading to increased interstitial fibrosis", "Extracellular transthyretin amyloid is deposited in the myocardium", "The valve cusps calcify and thicken along the lines of closure", "Cardiac myocytes decrease in number"], a:3, r:"Degenerative attrition: cardiac myocytes decrease in number as the heart ages (Sec. V)."},
      {q:"What is the consequence of increased connective tissue in the aging heart?", lvl:3, opts:["Fibrosis, which makes the heart less compliant and more resistant to filling", "Dilation of the ventricle with a reduced ejection fraction below 40 percent", "An increase in capillary density that protects against future ischemia", "Spontaneous closure of any small septal defect that is present"], a:0, r:"Connective tissue increases, leading to increased fibrosis. Fibrosis makes the heart less compliant and more resistant to filling (Sec. V)."},
      {q:"Which protein forms the extracellular amyloid deposited in the aging heart?", lvl:1, opts:["Fibrillin, whose mutation causes Marfan syndrome with aortic aneurysms", "Hamartin, the product of the TSC1 tumor suppressor gene", "Transthyretin", "Tuberin, the product of the TSC2 tumor suppressor gene"], a:2, r:"**Deposition of extracellular amyloid, transthyretin** (Sec. V)."},
      {q:"What does amyloid deposition do to the heart?", lvl:1, opts:["Dilates it and reduces the ejection fraction below 40 percent", "Increases its capillary density in proportion to the muscle mass", "Stiffens it and decreases diastolic filling", "Produces uncoordinated impulses and blocked conduction pathways"], a:2, r:"**Stiffens the heart and decreases diastolic filling** (Sec. V)."},
      {q:"Valvular changes with aging are described as a major cause of what?", lvl:1, opts:["Congenital heart diseases present from the moment of birth", "Paradoxical embolization through a patent foramen ovale", "Ischemic heart diseases", "Pulmonary vascular disease and subsequent shunt reversal"], a:2, r:"Valvular changes are a major cause of ischemic heart diseases (Sec. V)."},
      {q:"Which is the most common type of cardiac failure?", lvl:1, opts:["Obstruction to flow from lesions preventing valve opening", "Regurgitant flow allowing backflow of blood through a valve", "Shunted flow of blood, as seen in congenital heart diseases", "Pump failure"], a:3, r:"**Pump failure: most common type of failure** (Sec. VI)."},
      {q:"Weak contraction of the cardiac muscles is which kind of dysfunction?", lvl:1, opts:["Systolic", "Diastolic, in which the stiff ventricle cannot relax and fill", "Conduction, in which impulses are uncoordinated or blocked", "Obstructive, in which the valve fails to open adequately"], a:0, r:"The cardiac muscles contract weakly, which is systolic dysfunction (Sec. VI)."},
      {q:"What is the consequence of regurgitant flow?", lvl:3, opts:["Increased pressure workload, since the valve will not open fully", "Complete obstruction of the chamber from which blood cannot escape", "Increased volume workload, since blood remains in the other chamber", "Uncoordinated atrial contraction with an irregular ventricular response"], a:2, r:"Increased volume workload, the volume that remains on the other chamber would be increased (Sec. VI)."},
      {q:"In which group of diseases is shunted flow of blood seen?", lvl:1, opts:["Ischemic heart disease arising from coronary atherosclerosis", "Congenital heart diseases", "Degenerative valvular disease of the aging heart", "Primary cardiac tumors obstructing a valve orifice"], a:1, r:"**This is seen in congenital heart diseases** (Sec. VI)."},
      {q:"What do disorders of cardiac conduction produce?", lvl:1, opts:["Massive blood loss with hypotensive shock and then death", "Arrhythmias and eventually death", "Backflow of blood through a valve that will not close properly", "Dilation of the ventricle with sarcomeres added in series"], a:1, r:"There are uncoordinated impulses or blocked conduction pathways, giving arrhythmias and eventually death (Sec. VI)."},
      {q:"What is the consequence of rupture of the heart or major vessels?", lvl:1, opts:["Pressure and volume overload of the chamber beyond the rupture", "Progressive concentric thickening of the ventricular wall", "A continuous machinery-like murmur heard across the precordium", "Loss of circulatory continuity with hypotensive shock"], a:3, r:"Loss of circulatory continuity gives massive blood loss, hence hypotensive shock, leading to death (Sec. VI)."},
      {q:"What is the other name for heart failure?", lvl:1, opts:["Cor pulmonale, which is right-sided failure from chronic lung disease", "Eisenmenger syndrome, in which a left-to-right shunt reverses", "Ventricular remodeling, the structural adaptation to overload", "Congestive heart failure"], a:3, r:"**Also known as congestive heart failure** (Sec. VII)."},
      {q:"Which clause completes the definition of heart failure?", lvl:3, opts:["Only when the ejection fraction has fallen below 40 percent", "Only once both ventricles have been affected simultaneously", "Only in the presence of demonstrable pulmonary congestion", "Or can do so only at elevated filling pressures"], a:3, r:"The heart cannot pump blood to adequately meet the metabolic demands of peripheral tissues or can do so only at elevated filling pressures (Sec. VII)."},
      {q:"Heart failure is described as the end stage of what?", lvl:1, opts:["Congenital heart disease alone, once the shunt has reversed", "Ischemic heart disease alone, following a transmural infarction", "Many forms of chronic heart disease", "Primary cardiac tumors obstructing the outflow tract"], a:2, r:"End stage of many forms of chronic heart disease (Sec. VII)."},
      {q:"In the Frank-Starling mechanism, what does stretching the myocytes accomplish?", lvl:3, opts:["Increased actin-myosin cross-bridge formation", "Assembly of new sarcomeres in parallel to the long axis of the cell", "Release of atrial natriuretic peptide that counteracts RAAS", "Induction of the fetal gene program with fetal myosin isoforms"], a:0, r:"Stretch cardiac myocytes, then increased actin-myosin cross-bridge formation, then increased systolic contraction (Sec. VII)."},
      {q:"What does norepinephrine release accomplish in heart failure?", lvl:1, opts:["Salt and water retention through the aldosterone pathway", "Diuresis, counteracting the renin-angiotensin-aldosterone system", "Increased heart rate and increased contractility", "Assembly of sarcomeres in series, giving ventricular dilation"], a:2, r:"Norepinephrine release: increased heart rate and increased contractility (Sec. VII)."},
      {q:"What does activation of RAAS accomplish?", lvl:1, opts:["Diuresis, which reduces the filling pressures of the heart", "Salt and water retention", "An increase in heart rate and in the force of each contraction", "An increase in capillary density to match the enlarged myocytes"], a:1, r:"**Activation of RAAS: salt and water retention** (Sec. VII)."},
      {q:"What does ANP release accomplish?", lvl:1, opts:["It reinforces RAAS, increasing salt and water retention further", "It increases heart rate and contractility alongside norepinephrine", "It counteracts RAAS, causing diuresis", "It stimulates the assembly of new sarcomeres in parallel"], a:2, r:"ANP release: counteract RAAS, causing diuresis (Sec. VII)."},
      {q:"Cardiac hypertrophy is a compensatory response to what?", lvl:1, opts:["A fall in the number of circulating red blood cells", "An increase in mechanical work", "A rise in the serum concentration of B-type natriuretic peptide", "Deposition of transthyretin amyloid in the interstitium"], a:1, r:"Cardiac hypertrophy is a compensatory response due to an increase in mechanical work (Sec. VII)."},
      {q:"What is ventricular remodeling?", lvl:1, opts:["The surgical repositioning of the great vessels to the correct chambers", "Collective molecular structural changes adapting the heart to overload", "The pacing of both ventricles so that they contract together", "The spontaneous closure of a small muscular septal defect"], a:1, r:"Ventricular remodeling is a collective molecular structural change in the heart that would adapt it to the stress or to the pressure or volume overload (Sec. VII)."},
      {q:"What is the central problem with myocyte hypertrophy?", lvl:4, opts:["Myocytes increase in number but each one remains too small to work", "Myocytes increase in size but capillary density does not follow", "The new myocytes are terminally differentiated and cannot contract", "Hypertrophy always converts directly into dilation within months"], a:1, r:"Myocyte hypertrophy does not really correlate with an increase in capillary density, which means that myocytes will increase in size but capillaries do not follow (Sec. VII)."},
      {q:"Why does an enlarged myocyte become more susceptible to ischemic damage?", lvl:4, opts:["Its oxygen demand rises while it depends on oxidative phosphorylation", "It loses its mitochondria as it enlarges and must rely on glycolysis", "It is displaced away from the endocardium toward the epicardium", "Its intercalated discs break down, isolating it from its neighbours"], a:0, r:"As the cells enlarge, their oxygen demand increases, but the blood supply may become insufficient… cardiac myocytes rely mainly on oxidative phosphorylation (Sec. VII)."},
      {q:"In pressure-overload hypertrophy, how are new sarcomeres assembled?", lvl:3, opts:["In parallel to the long axes of cells", "In series with the existing sarcomeres, end to end along the cell", "At right angles to the existing sarcomeres, forming a lattice", "Only at the intercalated discs, between adjacent myocytes"], a:0, r:"New sarcomeres assembled in parallel to the long axes of cells (Sec. VIII)."},
      {q:"What does parallel assembly of sarcomeres produce?", lvl:3, opts:["Expansion of cross-sectional area with concentric wall thickening", "Lengthening of the myocyte with dilation of the ventricular cavity", "An increase in heart weight without any change in cell dimensions", "A reduction in wall thickness with preservation of cavity size"], a:0, r:"Expand the cross-sectional area of myocytes, giving a concentric increase in wall thickness of the heart (Sec. VIII)."},
      {q:"What are the most common causes of pressure-overload hypertrophy?", lvl:1, opts:["Valvular regurgitation and any longstanding left-to-right shunt", "Hypertension and aortic stenosis", "Ischemic heart disease and primary myocardial disease", "Chronic lung disease and recurrent pulmonary thromboembolism"], a:1, r:"**Most common causes: hypertension, aortic stenosis** (Sec. VIII)."},
      {q:"In volume-overload hypertrophy, how are new sarcomeres assembled?", lvl:3, opts:["In series with existing sarcomeres", "In parallel to the long axes of the cells, widening each myocyte", "Only within the subendocardial layer of the ventricular wall", "Only in the atria, which bear the volume load preferentially"], a:0, r:"New sarcomeres assembled in series with existing sarcomeres, giving ventricular dilation (Sec. VIII)."},
      {q:"What is the best measure of hypertrophy in dilated hearts?", lvl:3, opts:["Wall thickness, measured at the midpoint of the free wall", "Cavity diameter measured at end-diastole on echocardiography", "The ratio of myocyte diameter to capillary density on histology", "Heart weight"], a:3, r:"Heart weight: best measure of hypertrophy in dilated hearts (Sec. VIII)."},
      {q:"What is a common cause of volume-overload hypertrophy?", lvl:1, opts:["Aortic stenosis, which obstructs the left ventricular outflow", "Systemic hypertension of long standing and poor control", "Valvular regurgitation", "Constrictive pericarditis restricting diastolic expansion"], a:2, r:"Valvular regurgitation: common cause of volume-overload (Sec. VIII)."},
      {q:"Which genes are the immediate-early genes induced in hypertrophy?", lvl:1, opts:["FOS, JUN, MYC, EGR1", "TSC1 and TSC2, which encode hamartin and tuberin", "GNAS1 and PPKAR1A, which are mutated in the myxoma syndromes", "NOTCH1, JAG1 and NOTCH2, which are mutated in valve defects"], a:0, r:"Induction of immediate-early genes: FOS, JUN, MYC, EGR1 (Sec. VIII)."},
      {q:"What does the fetal gene program induce in the hypertrophied heart?", lvl:1, opts:["Fetal forms of myosin, natriuretic peptides and collagen", "The immediate-early genes FOS, JUN, MYC and EGR1 in sequence", "An increase in capillary density proportional to the muscle mass", "Spontaneous regression of the hypertrophy once stress is removed"], a:0, r:"Induction of fetal gene program: fetal forms of myosin, natriuretic peptides, collagen (Sec. VIII)."},
      {q:"Which statement about anatomic abnormality and dysfunction is correct? {MK}", lvl:3, opts:["The degree of anatomic abnormality does not equal the severity of dysfunction", "The degree of anatomic abnormality is directly proportional to dysfunction", "Anatomic abnormality predicts dysfunction only in congenital disease", "Anatomic abnormality predicts dysfunction only once failure is established"], a:0, r:"DEGREE OF ANATOMIC ABNORMALITY DOES NOT EQUAL SEVERITY OF DYSFUNCTION {MK} (Sec. VIII)."},
      {q:"What distinguishes physiologic hypertrophy from pathologic hypertrophy?", lvl:4, opts:["The sarcomeres are added in parallel rather than in series", "It affects only the atria rather than the ventricular muscle", "It is caused by pressure overload rather than volume overload", "Capillary density increases, and heart rate and blood pressure fall"], a:3, r:"Physiologic hypertrophy: aerobic exercise associated with volume-overload hypertrophy with increased capillary density, decreased heart rate and blood pressure (Sec. VIII)."},
      {q:"In left-sided heart failure, where does blood back up?", lvl:1, opts:["Into the body, which is instead the pattern of right-sided failure", "Into the coronary sinus and the epicardial coronary veins", "Into the lungs", "Into the hepatic veins, giving the nutmeg pattern on the cut surface"], a:2, r:"Left-sided: blood backs up into the LUNGS. L to L (Sec. IX)."},
      {q:"What is the memory aid given for right-sided heart failure?", lvl:1, opts:["R equals rest of the body", "R equals respiratory, since the lungs are the organ affected", "R equals regurgitation, the mechanism by which it develops", "R equals remodeling, the adaptation the right ventricle makes"], a:0, r:"Right-sided: blood backs up into the BODY. R equals rest of the body (Sec. IX)."},
      {q:"What is biventricular heart failure?", lvl:1, opts:["Left-sided and right-sided heart failure co-existing", "Heart failure in which the ejection fraction is preserved above 50 percent", "Failure of both atria while the ventricles continue to function normally", "Failure caused simultaneously by pressure and by volume overload"], a:0, r:"Left-sided and right-sided heart failure may occur independently, sometimes it may co-exist, which is biventricular heart failure (Sec. IX)."},
      {q:"What is the most common cause of left-sided heart failure?", lvl:1, opts:["Hypertension, which is second on the list the trans gives", "Aortic and mitral valvular disease, which is third on that list", "Primary myocardial disease, which is fourth on that list", "Ischemic heart disease"], a:3, r:"Most common causes of left-sided heart failure: ischemic heart disease, which is most common (Sec. IX)."},
      {q:"What does normal lung histology show?", lvl:1, opts:["Alveolar spaces filled with homogeneous floccular pink material", "Macrophages with coarse golden-brown granular cytoplasm in the alveoli", "Capillaries within the alveolar walls engorged with red blood cells", "Thin alveolar walls, aerated"], a:3, r:"**In normal histology, thin alveolar walls, aerated** (Sec. IX)."},
      {q:"What fills the alveolar spaces in pulmonary edema?", lvl:1, opts:["Dense collagenous scar tissue laid down by interstitial fibroblasts", "Granulomas composed of macrophages and multinucleated giant cells", "Floccular pink material", "Clusters of bizarre enlarged cells with glycogen clearing"], a:2, r:"Instead of air filling your alveolar spaces, the center of the alveolar sacs are filled with floccular pink material (Sec. IX)."},
      {q:"What do red blood cells filling the alveolar wall capillaries indicate?", lvl:1, opts:["Pulmonary embolism arising from a thrombus in the deep leg veins", "Chronic passive congestion of the centrilobular zone of the liver", "Polycythemia as a compensatory response to chronic hypoxemia", "Pulmonary congestion"], a:3, r:"There are also red blood cells that are filling out the capillaries within the alveolar walls, and this is indicative of pulmonary congestion (Sec. IX)."},
      {q:"What exactly are heart failure cells?", lvl:3, opts:["Myocytes that have been enlarged by pressure-overload hypertrophy", "Macrophages that have engulfed hemosiderin", "Alveolar epithelial cells distended with stored glycogen", "Fibroblasts that have migrated into the alveolar space"], a:1, r:"Heart failure cells… are actually macrophages that engulf hemosiderin, hence they have brownish discoloration (Sec. IX)."},
      {q:"In which organ are heart failure cells seen?", lvl:1, opts:["The liver, where congestion produces the nutmeg appearance", "The kidney, where reduced perfusion activates the RAAS pathway", "The lungs", "The brain, where hypoperfusion gives encephalopathy and coma"], a:2, r:"In what organ do you see your heart failure cells? In the Lungs (Sec. IX)."},
      {q:"What is the status of heart failure cells as a diagnostic finding?", lvl:3, opts:["Not pathognomonic, but a good clue to left-sided heart failure", "Pathognomonic of left-sided heart failure whenever they are present", "Pathognomonic of right-sided heart failure in a congested liver", "Of no diagnostic value, since they occur in any lung disease"], a:0, r:"It is not really pathognomonic of left-sided heart failure but it is a good clue that you have a left-sided heart failure (Sec. IX)."},
      {q:"What is the earliest manifestation of left-sided heart failure in the lungs?", lvl:1, opts:["Paroxysmal nocturnal dyspnea waking the patient from sleep", "Dyspnea at rest, which marks the most severe stage of the disease", "Pulmonary congestion", "Orthopnea, which appears only once the patient lies flat"], a:2, r:"For the earliest manifestations of left-sided heart failure pertaining to the lungs, you have your pulmonary congestion (Sec. X)."},
      {q:"How is orthopnea defined?", lvl:1, opts:["Dyspnea occurring at night that wakes the patient suddenly from sleep", "Dyspnea that is present continuously regardless of position or exertion", "Dyspnea in a supine position that disappears when the patient sits or stands", "Dyspnea provoked only by exertion and relieved entirely by rest"], a:2, r:"Orthopnea is defined as when the dyspnea that occurs in a supine position disappears when the patient sits or stands (Sec. X)."},
      {q:"When does paroxysmal nocturnal dyspnea occur?", lvl:1, opts:["Only during exertion, and never while the patient is at rest", "At night", "Only when the patient first lies down, resolving on sitting up", "Only in the morning, on first rising from the bed"], a:1, r:"Paroxysmal nocturnal dyspnea occurs when the patient has difficulty breathing at night (Sec. X)."},
      {q:"What does paroxysmal nocturnal dyspnea progress to?", lvl:1, opts:["Orthopnea, which is an earlier stage of the same progression", "Dyspnea at rest, in severe cases", "Exertional dyspnea, which is the mildest form of breathlessness", "Complete resolution once pulmonary congestion has cleared"], a:1, r:"When it progresses, it eventually leads to dyspnea at rest in severe cases (Sec. X)."},
      {q:"Which heart sounds accompany the compensatory tachycardia of left-sided failure?", lvl:1, opts:["S1 and S2, the normal first and second heart sounds", "A continuous machinery-like murmur throughout the cardiac cycle", "S3 and S4", "An opening snap followed by a mid-diastolic rumble"], a:2, r:"Tachycardia: as a form of compensation, the S3 and S4 heart sounds (Sec. X)."},
      {q:"What should cardiomegaly on chest X-ray make you think of?", lvl:1, opts:["Congenital heart disease of the obstructive rather than shunt type", "A primary cardiac tumor filling one of the atrial chambers", "Chronic passive congestion of the liver with a nutmeg pattern", "Heart failure"], a:3, r:"When you see cardiomegaly on X-ray, you think of heart failure as well (Sec. X)."},
      {q:"Which arrhythmia are patients with left-sided failure prone to?", lvl:1, opts:["Complete heart block with a ventricular escape rhythm", "Ventricular fibrillation as the first manifestation of the disease", "Sinus bradycardia from suppression of the dominant pacemaker", "Atrial fibrillation"], a:3, r:"Patients are prone to having atrial fibrillation, uncoordinated contractions of the atrium (Sec. X)."},
      {q:"How does moderate heart failure affect the kidneys?", lvl:3, opts:["Reduced blood supply activates RAAS, causing salt and water retention", "Increased blood supply causes a diuresis that relieves the congestion", "Direct deposition of transthyretin amyloid within the glomeruli", "Embolization of tumor fragments into the renal arterial tree"], a:0, r:"Moderate heart failure may affect the kidneys as there is a decrease in the blood supply going to the kidneys. As a compensatory mechanism, the RAAS will be activated (Sec. X)."},
      {q:"How does advanced cardiac heart failure affect the brain?", lvl:1, opts:["Hyperperfusion causes cerebral edema and raised intracranial pressure", "Paradoxical embolization causes a sudden focal neurologic deficit", "Hypoperfusion causes encephalopathy, eventually stupor and coma", "Amyloid deposition causes progressive memory loss over many years"], a:2, r:"Advanced cardiac heart failure may eventually affect the brain due to hypoperfusion to the brain causing encephalopathy, eventually stupor and coma (Sec. X)."},
      {q:"Which phase of the cardiac cycle is impaired in systolic dysfunction?", lvl:1, opts:["Relaxation, which is instead the phase impaired in diastolic dysfunction", "Contraction", "Both contraction and relaxation equally in every affected patient", "Neither, since the defect lies entirely in the conduction system"], a:1, r:"Systolic: contraction. Diastolic: relaxation (Sec. XI)."},
      {q:"What ejection fraction defines HFrEF?", lvl:1, opts:["Over 50 percent, which is instead the definition of HFpEF", "Between 50 and 70 percent, which is the normal range", "Under 40 percent", "Exactly 40 to 50 percent, a borderline band in every patient"], a:2, r:"**Decreased LVEF under 40%, giving HFrEF** (Sec. XI)."},
      {q:"What is the normal left ventricular ejection fraction?", lvl:1, opts:["Under 40 percent, which is the threshold used to define HFrEF", "50 to 70 percent", "Over 90 percent, since the ventricle empties almost completely", "Around 20 percent, the fraction remaining after each contraction"], a:1, r:"Decreased LVEF under 40% equals HFrEF; normal is 50 to 70% (Sec. XI)."},
      {q:"What ejection fraction defines HFpEF?", lvl:1, opts:["Over 50 percent", "Under 40 percent, the same threshold that defines HFrEF", "Under 20 percent, which indicates end-stage pump failure", "Exactly 70 percent, the upper limit of the normal range"], a:0, r:"**Preserved LVEF over 50%, giving HFpEF** (Sec. XI)."},
      {q:"Which causes are listed for systolic dysfunction?", lvl:1, opts:["Hypertension, left ventricular hypertrophy, fibrosis, constrictive pericarditis", "Ischemic injury, hypertension, valvular disease, ventricular dilation", "Obesity, type II diabetes mellitus and advancing age in female patients", "Chronic lung disease, pulmonary hypertension and thromboembolism"], a:1, r:"Systolic: ischemic injury, HPN, valvular disease, ventricular dilation (Sec. XI)."},
      {q:"Which causes are listed for diastolic dysfunction?", lvl:1, opts:["Ischemic injury with ventricular dilation and valvular regurgitation", "Congenital septal defects that have not closed spontaneously", "Primary cardiac tumors obstructing the atrioventricular orifice", "Hypertension, hypertrophy, fibrosis, constrictive pericarditis, amyloid"], a:3, r:"Diastolic: HPN, LVH, myocardial fibrosis, constrictive pericarditis, amyloid deposition (Sec. XI)."},
      {q:"Which patient group is associated with diastolic dysfunction?", lvl:1, opts:["Young male smokers under thirty five years of age", "Children under five years with fever and cervical adenopathy", "Older and female, with obesity and type II diabetes mellitus", "Elderly men of Mediterranean or Eastern European origin"], a:2, r:"Older and female. Obesity and DM II (Sec. XI)."},
      {q:"Which overload and hypertrophy pattern goes with systolic dysfunction?", lvl:3, opts:["Pressure overload with concentric hypertrophy", "Pressure overload with eccentric hypertrophy", "Volume overload with concentric hypertrophy", "Volume overload with eccentric hypertrophy"], a:3, r:"Due to volume overload, eccentric hypertrophy (Sec. XI)."},
      {q:"Which overload and hypertrophy pattern goes with diastolic dysfunction?", lvl:3, opts:["Volume overload with eccentric hypertrophy", "Volume overload with concentric hypertrophy", "Pressure overload with eccentric hypertrophy", "Pressure overload with concentric hypertrophy"], a:3, r:"Due to pressure overload, concentric hypertrophy (Sec. XI)."},
      {q:"What is forward failure?", lvl:1, opts:["Decreased cardiac output and tissue perfusion", "Pooling of blood in the veins behind the failing chamber", "Failure of the right ventricle following failure of the left", "Failure in which the ejection fraction remains above 50 percent"], a:0, r:"Forward failure: decreased CO and tissue perfusion (Sec. XI)."},
      {q:"What is backward failure?", lvl:1, opts:["Pooling of blood in the veins", "Decreased cardiac output with poor perfusion of the peripheral tissues", "Reversal of a left-to-right shunt into a right-to-left shunt", "Retrograde conduction from the ventricles back to the atria"], a:0, r:"Backward failure: pooling of blood in the veins (Sec. XI)."},
      {q:"What is the primary manifestation of right-sided heart failure?", lvl:1, opts:["Pulmonary congestion with floccular material filling the alveoli", "Hypoperfusion of the brain with encephalopathy and coma", "Systemic venous congestion", "Cyanosis of the lower half of the body from a reversed shunt"], a:2, r:"The primary manifestation of right-sided heart failure is systemic venous congestion, which leads to fluid accumulation throughout the body (Sec. XII)."},
      {q:"Which liver change does right-sided heart failure produce?", lvl:1, opts:["Cirrhosis with regenerative nodules and portal hypertension", "Fatty change confined to the periportal zone of the lobule", "Granulomatous inflammation surrounding the portal triads", "Hepatomegaly"], a:3, r:"**Liver: hepatomegaly** (Sec. XII)."},
      {q:"In a bedridden patient, where does the dependent edema of right-sided failure appear?", lvl:3, opts:["Sacral", "In the lower extremities below the knee, as in an ambulant patient", "In the face and periorbital tissues on first waking", "In the upper extremities and the neck veins"], a:0, r:"Lower extremities: peripheral edema. Bedridden patients: sacral edema (Sec. XII)."},
      {q:"Which fluid collections does right-sided heart failure produce besides edema?", lvl:1, opts:["Pulmonary edema with heart failure cells in the alveolar spaces", "Ascites, pleural effusion and pericardial effusion", "Chylous effusions following rupture of obstructed lymphatics", "Subarachnoid and intraventricular fluid accumulation in the brain"], a:1, r:"Fluid may also accumulate in other areas, resulting in dependent edema, pleural effusion, and pericardial effusion (Sec. XII)."},
      {q:"What is the most common cause of right-sided heart failure? {HL}", lvl:1, opts:["Chronic lung disease giving cor pulmonale in a predisposed patient", "Left-sided heart failure", "Primary pulmonary hypertension of unknown underlying cause", "Recurrent pulmonary thromboembolism from the deep leg veins"], a:1, r:"Common cause of right-sided heart failure: left-sided heart failure {HL} (Sec. XII)."},
      {q:"What is cor pulmonale? {OT}", lvl:3, opts:["Right-sided heart failure that follows failure of the left ventricle", "Right-sided heart failure in patients with chronic lung disease", "Left-sided heart failure caused by a chronic pulmonary infection", "Biventricular failure in which both sides fail at the same time"], a:1, r:"There are individuals who are predisposed to having right-sided heart failure, specifically those with chronic lung diseases, also known as cor pulmonale {OT} (Sec. XII)."},
      {q:"Which other disorders implicate the pulmonary circulation? {OT}", lvl:1, opts:["Ischemic heart disease, hypertension and aortic valvular disease", "Primary pulmonary hypertension, thromboembolism, vessel constriction", "Transthyretin amyloid deposition and myocardial fibrosis", "Metastatic tumor spread by retrograde lymphatic extension"], a:1, r:"Other disorders that will implicate pulmonary circulation: primary pulmonary hypertension, recurrent pulmonary thromboembolism, pulmonary vessel constriction {OT} (Sec. XII)."},
      {q:"What is the gross appearance of nutmeg liver?", lvl:1, opts:["Uniformly pale and firm throughout the whole cut surface", "Alternating red and tan", "Studded with small pale nodules over the capsular surface", "Finely nodular with intervening bands of dense fibrous tissue"], a:1, r:"**Alternating red and tan appearance** (Sec. XII)."},
      {q:"Which zone of the hepatic lobule is congested in nutmeg liver?", lvl:3, opts:["The periportal area, immediately around the portal triad", "The subcapsular zone alone, sparing the deeper parenchyma", "The whole lobule uniformly, with no zonal pattern at all", "The centrilobular area, around the central vein"], a:3, r:"Red areas are congested areas which affect centrilobular areas, which is the area of central vein (Sec. XII)."},
      {q:"What happens to the portal triad in hepatic congestion?", lvl:3, opts:["It is the first structure to show congestion and necrosis", "It remains unaffected", "It becomes surrounded by granulomatous inflammation", "It is replaced by dense fibrous tissue within days"], a:1, r:"**However, the portal triad remains unaffected** (Sec. XII)."},
      {q:"Which serum marker indicates the extent of chronic heart failure?", lvl:1, opts:["Creatine kinase MB fraction released from damaged myocytes", "B-type natriuretic factor", "Interleukin 6, which is produced by an atrial myxoma", "Transthyretin, the protein deposited as cardiac amyloid"], a:1, r:"Serum marker: serum B-type natriuretic factor, BNP, which indicates the extent of chronic heart failure (Sec. XIII)."},
      {q:"What does 2D-echo measure in heart failure?", lvl:1, opts:["The serum level of B-type natriuretic peptide in the circulation", "The number of capillaries supplying each hypertrophied myocyte", "The presence of hemosiderin-laden macrophages in the alveoli", "Ejection fraction, wall motion, valvular function, possible mural thrombosis"], a:3, r:"2D-echo measures ejection fraction, wall motion, valvular function, possible mural thrombosis (Sec. XIII)."},
      {q:"Which dietary measure is listed in the treatment of heart failure?", lvl:1, opts:["Folate supplementation taken throughout the whole of pregnancy", "Protein restriction to reduce the metabolic demand on the heart", "Salt restriction", "Fluid loading to take advantage of the Frank-Starling mechanism"], a:2, r:"Treatment: correct underlying cause. Salt restriction (Sec. XIII)."},
      {q:"Which drug classes are listed in the treatment of heart failure?", lvl:1, opts:["Prostaglandin synthesis inhibitors such as indomethacin or aspirin", "Diuretics, positive inotropes and ACE inhibitors", "Corticosteroids combined with anti-tumor necrosis factor therapy", "Cyclophosphamide with steroids and anti-B cell monoclonal therapy"], a:1, r:"**Diuretics, positive inotropes, ACE inhibitors** (Sec. XIII)."},
      {q:"Which two device therapies are listed for heart failure?", lvl:1, opts:["Balloon atrial septostomy and surgical repositioning of the great vessels", "Percutaneous closure of the ductus and a prosthetic aortic graft", "Catheter ablation of the AV node and permanent pacemaker insertion", "Cardiac resynchronization therapy and a mechanical ventricular assist device"], a:3, r:"**Cardiac resynchronization therapy. Mechanical ventricular assist device** (Sec. XIII)."},
      {q:"When does the faulty embryogenesis of congenital heart disease occur?", lvl:1, opts:["Within the first 15 days, when the heart fields migrate to the midline", "At around 8 weeks, when the heart becomes fully functional", "At 3 to 8 weeks age of gestation", "Between day 20 and day 50, after the heart tube has begun beating"], a:2, r:"Occurs due to faulty embryogenesis at 3 to 8 weeks AOG (Sec. XIV)."},
      {q:"Which category of congenital heart disease covers holes in the heart?", lvl:1, opts:["Septal defects", "Stenotic lesions, in which a valve or vessel is abnormally narrowed", "Outflow tract anomalies, with improper positioning of great vessels", "Obstructive lesions, which prevent blood from leaving a chamber"], a:0, r:"**Septal defects: incomplete, holes in the heart** (Sec. XIV)."},
      {q:"What is a stenotic lesion in congenital heart disease?", lvl:1, opts:["An abnormal communication between two chambers or two vessels", "Improper connection or positioning of the major blood vessels", "A valve or blood vessel abnormally narrowed, obstructing blood flow", "Complete failure of a structure to develop, giving total obstruction"], a:2, r:"Stenotic lesions: when a heart valve or blood vessel is abnormally narrowed or constricted, obstructing blood flow (Sec. XIV)."},
      {q:"What are outflow tract anomalies?", lvl:1, opts:["Abnormal development of the outflow tracts or great vessels", "Incomplete closure of the septum between two cardiac chambers", "Narrowing of a valve orifice that obstructs the passage of blood", "Failure of a valve to close, allowing blood to flow backwards"], a:0, r:"Outflow tract anomalies occur when the outflow tracts or great vessels develop abnormally, resulting in improper connections or positioning of the major blood vessels (Sec. XIV)."},
      {q:"What proportion of live births have a small muscular VSD or an ASD?", lvl:1, opts:["1 to 2 percent, which is instead the figure for bicuspid aortic valve", "1 percent worldwide, which is the figure for more serious defects", "5 percent", "42 percent, which is the share of VSD among all malformations"], a:2, r:"Small muscular ventricular septal defects or atrial septal defects: 5% live birth (Sec. XIV)."},
      {q:"What proportion beyond infancy have a bicuspid aortic valve?", lvl:1, opts:["5 percent of live births, the figure given for small septal defects", "50 percent, which is the proportion of coarctations with a bicuspid valve", "80 percent, the proportion in whom aortic stenosis is isolated", "1 to 2 percent"], a:3, r:"Bicuspid aortic valve: 1 to 2% beyond infancy (Sec. XIV)."},
      {q:"Which is the most frequent congenital cardiac malformation in Table No. 3?", lvl:1, opts:["Atrial septal defect, which is second with about 10 percent", "Ventricular septal defect", "Pulmonary stenosis, which is third with about 8 percent", "Patent ductus arteriosus, which is fourth with about 7 percent"], a:1, r:"Table No. 3 gives ventricular septal defect at 4,482 per million live births and 42% (Sec. XIV)."},
      {q:"What percentage of congenital cardiac malformations is atrial septal defect?", lvl:1, opts:["42 percent, which is instead the share of ventricular septal defect", "10 percent", "8 percent, which is instead the share of pulmonary stenosis", "5 percent, which is instead the share of tetralogy of Fallot"], a:1, r:"Table No. 3: atrial septal defect 1,043 and 10 percent (Sec. XIV)."},
      {q:"Why does congenital heart disease occur?", lvl:3, opts:["Errors during migration of cells and reshaping of tissue in morphogenesis", "Failure of the terminally differentiated myocyte to divide after birth", "Deposition of transthyretin amyloid within the developing myocardium", "Immune complex damage to the developing endocardial cushions"], a:0, r:"Happens due to errors during migration of cells and reshaping of tissue during cardiac morphogenesis (Sec. XV)."},
      {q:"What determines the clinical manifestations of a congenital defect?", lvl:3, opts:["The sex of the infant and the birth weight at the time of delivery", "The timing of the insult and which step of morphogenesis is affected", "Whether the mother received folate supplementation after delivery", "The number of capillaries supplying each myocyte at birth"], a:1, r:"Clinical manifestations would depend on the timing of your environmental insult and what step of morphogenesis is affected (Sec. XV)."},
      {q:"Which environmental exposures are listed as causes of congenital heart disease?", lvl:1, opts:["Arsenic, thorotrast and polyvinyl chloride in occupational settings", "Tobacco smoke in a genetically susceptible young male patient", "Ionizing radiation delivered therapeutically to the chest wall", "Congenital rubella infection, teratogens, gestational diabetes"], a:3, r:"Environmental exposures: congenital rubella infection, teratogens, gestational diabetes (Sec. XV)."},
      {q:"Which nutritional factor reduces the incidence of congenital heart disease?", lvl:1, opts:["Iron supplementation throughout the third trimester of pregnancy", "Salt restriction maintained from conception through to delivery", "Protein loading during the first eight weeks of gestation", "Folate supplementation during early pregnancy"], a:3, r:"Nutritional factors: folate supplementation during early pregnancy reduces CHD incidence (Sec. XV)."},
      {q:"What is the most common known genetic cause of congenital heart disease?", lvl:1, opts:["DiGeorge syndrome, from deletion of chromosome 22q11.2", "Trisomy 21", "A NOTCH1 mutation producing a bicuspid aortic valve", "A fibrillin mutation producing Marfan syndrome"], a:1, r:"Trisomy 21, Down syndrome: most common known genetic cause (Sec. XV)."},
      {q:"Which chromosomal deletion causes DiGeorge syndrome?", lvl:1, opts:["11p15.5, the locus involved in Beckwith-Wiedemann syndrome", "Trisomy of chromosome 21, as in Down syndrome", "22q11.2", "A deletion of one of the two X chromosomes, as in Turner syndrome"], a:2, r:"DiGeorge syndrome: deletion of chromosome 22q11.2, TBX1 transcription factor (Sec. XV)."},
      {q:"Which transcription factor is involved in DiGeorge syndrome?", lvl:1, opts:["NOTCH1, whose mutation instead gives a bicuspid aortic valve", "Fibrillin, whose mutation instead gives Marfan syndrome", "Hamartin, the product of the TSC1 tumor suppressor gene", "TBX1"], a:3, r:"DiGeorge syndrome: deletion of chromosome 22q11.2, TBX1 transcription factor (Sec. XV)."},
      {q:"Which gene mutation gives a bicuspid aortic valve?", lvl:1, opts:["JAG1 and NOTCH2, which instead give tetralogy of Fallot", "NOTCH1", "TBX1, which is instead deleted in DiGeorge syndrome", "Fibrillin, which instead gives Marfan syndrome"], a:1, r:"Notch pathway mutation: bicuspid aortic valve through NOTCH1 (Sec. XV)."},
      {q:"Which mutations give tetralogy of Fallot?", lvl:1, opts:["NOTCH1 alone, which instead gives a bicuspid aortic valve", "JAG1 and NOTCH2", "GNAS1 and PPKAR1A, which are the myxoma syndrome genes", "TSC1 and TSC2, which encode hamartin and tuberin"], a:1, r:"Notch pathway mutation: TOF through JAG1 and NOTCH2 (Sec. XV)."},
      {q:"Which mutation gives Marfan syndrome?", lvl:1, opts:["Elastin, whose mutation gives supravalvular aortic stenosis", "Fibrillin", "NOTCH1, whose mutation gives a bicuspid aortic valve", "TBX1, which is deleted in DiGeorge syndrome"], a:1, r:"Fibrillin mutation: Marfan syndrome, with valvular defects and aortic aneurysms (Sec. XV)."},
      {q:"In what proportion of infants with congenital heart disease is the cause unknown?", lvl:1, opts:["10 percent, the share of atrial septal defect among malformations", "50 percent, the proportion of rhabdomyomas that are sporadic", "90 percent", "5 percent, the proportion of live births with a small septal defect"], a:2, r:"Remember: 90% of infants presenting with CHD, the causes are unknown (Sec. XV)."},
      {q:"Which pathway is NOT listed among those affected in cardiac morphogenesis?", lvl:3, opts:["RAAS", "WNT", "Hedgehog", "Notch"], a:0, r:"The pathways listed are WNT, Hedgehog, VEGF, TGF-beta, BMP, FGF and Notch (Sec. XV)."},
      {q:"From which tissue do the earliest cardiac precursors derive? {BK}", lvl:1, opts:["Neural crest, which contributes only to outflow tract septation", "Endoderm of the primitive foregut adjacent to the cardiac crescent", "Lateral mesoderm", "Primitive multipotent mesenchymal cells of the fossa ovalis"], a:2, r:"Derived from cells in the lateral mesoderm, the earliest cardiac precursors move to the midline in two migratory waves {BK} (Sec. XVI)."},
      {q:"What do cells of the first heart field form? {BK}", lvl:3, opts:["The outflow tract, right ventricle and most of the atria", "The developing left ventricle", "The endocardial cushions and the atrioventricular canals", "The aortic arch and the septum between the great vessels"], a:1, r:"Cells in the first wave will form the developing left ventricle {BK} (Sec. XVI)."},
      {q:"What do cells of the second heart field form? {BK}", lvl:3, opts:["The developing left ventricle and its associated mitral apparatus", "The outflow tract, right ventricle and most of the atria", "The conduction system from the SA node to the Purkinje network", "The pericardium and the epicardial coronary arterial tree"], a:1, r:"Those in the second wave will form the outflow tract, right ventricle, and most of the atria {BK} (Sec. XVI)."},
      {q:"What has happened by day 20 of development? {BK}", lvl:1, opts:["The nascent heart has become a beating tube", "Septation has produced a complete four-chambered heart", "The endocardial cushions have formed the atrioventricular valves", "The ductus arteriosus has constricted and closed functionally"], a:0, r:"Day 20: the nascent heart has become a beating tube, which begins to form the basic heart chambers roughly 8 days later {BK} (Sec. XVI)."},
      {q:"Which cells migrate into the outflow tract to septate it? {BK}", lvl:3, opts:["Primitive multipotent mesenchymal cells from the fossa ovalis", "Cells of the first heart field migrating in the first wave", "Neural crest-derived cells", "Myocardial stem cells with limited replicative potential"], a:2, r:"Neural crest-derived cells migrate into the outflow tract, where they participate in the septation of the aortic and pulmonic outflow tracts {BK} (Sec. XVI)."},
      {q:"What is complete by day 50 of development? {BK}", lvl:1, opts:["A four-chambered heart after septation of ventricles, atria and AV valves", "The migration of the first and second heart fields to the midline", "Functional closure of the ductus arteriosus and the foramen ovale", "Full maturation of the conduction system with a dominant SA node"], a:0, r:"Day 50: further septation of the ventricles, atria, and atrioventricular valves produces a four-chambered heart {BK} (Sec. XVI)."},
      {q:"Which valve does blood pass through between the right atrium and right ventricle?", lvl:1, opts:["The mitral valve, which lies between the left atrium and left ventricle", "The pulmonary valve, which guards the outflow of the right ventricle", "The tricuspid valve", "The aortic valve, which guards the outflow of the left ventricle"], a:2, r:"From your vena cava, it will go to your right atrium, passing by your tricuspid valve going to your right ventricle (Sec. XVI)."},
      {q:"What is a shunt?", lvl:1, opts:["An abnormal narrowing of a chamber, a valve or a blood vessel", "A complete failure of a structure to develop during embryogenesis", "A decrease in the volume and muscle mass of a cardiac chamber", "An abnormal communication between chambers or blood vessels"], a:3, r:"Shunt: an abnormal communication between chambers of blood vessels (Sec. XVII)."},
      {q:"What is an obstruction in congenital heart disease?", lvl:1, opts:["An abnormal communication allowing blood to cross between chambers", "An abnormal narrowing of chambers, valves or blood vessels", "Reversal of the direction of flow across an existing septal defect", "Failure of a valve to close, allowing blood to flow backwards"], a:1, r:"Obstruction: abnormal narrowing of chambers, valves, or blood vessels (Sec. XVII)."},
      {q:"What do right-to-left shunts produce at birth?", lvl:1, opts:["Increased pulmonary blood flow without any cyanosis at all", "Exercise intolerance, poor feeding and failure to thrive", "Hypoxemia and cyanosis, so the baby presents bluish", "Upper limb hypertension with weak and cold lower limbs"], a:2, r:"Occur when blood from the right side of the circulation flows directly into the left side; hypoxemia and cyanosis. The baby will present bluish at birth (Sec. XVII)."},
      {q:"What is a paradoxical embolism?", lvl:3, opts:["Emboli from the left atrium lodging within the pulmonary arterial tree", "Fragments of a cardiac tumor embolizing into the coronary arteries", "Air entering the venous circulation during a surgical procedure", "Emboli from peripheral veins bypassing the lungs to reach the systemic circulation"], a:3, r:"Paradoxical embolism: emboli from the peripheral veins to bypass the lungs and enter the systemic circulation or aorta (Sec. XVII)."},
      {q:"Why does polycythemia develop in a right-to-left shunt?", lvl:3, opts:["Because the shunt removes red cells from the pulmonary circulation", "As a compensatory mechanism for the hypoxemia", "Because the bone marrow is directly stimulated by the shunted blood", "Because the spleen can no longer remove aged red cells from the blood"], a:1, r:"Polycythemia: increased numbers of RBCs as a compensatory mechanism (Sec. XVII)."},
      {q:"How is clubbing described?", lvl:1, opts:["Scalloped indentations along the inferior margins of several ribs", "Dimpling of the skin surface in the pattern of an orange peel", "Blanching of the distal fingers with a sharp line of demarcation", "Peculiar distal blunting and enlargement of the tips of the fingers and toes"], a:3, r:"Clubbing of the fingers: peculiar distal blunting and enlargement of the tips of the fingers and toes (Sec. XVII)."},
      {q:"What is hypertrophic osteoarthropathy?", lvl:1, opts:["Increase in proliferation with some bony changes", "Erosion of the undersurface of the ribs by enlarged collateral arteries", "Overgrowth of cardiac myocytes driven by hamartin and tuberin loss", "Thickening of the ventricular wall from sarcomeres added in parallel"], a:0, r:"Hypertrophic osteoarthropathy: increase in proliferation and some bony changes (Sec. XVII)."},
      {q:"What do left-to-right shunts do to pulmonary blood flow?", lvl:1, opts:["Decrease it, producing cyanosis from the moment of birth", "Increase it, without initial cyanosis", "Leave it unchanged, since the shunt is at the systemic level", "Reverse it, so that blood flows backward from lung to heart"], a:1, r:"Increase pulmonary blood flow but are not initially associated with cyanosis (Sec. XVII)."},
      {q:"Which signs belong to a left-to-right shunt?", lvl:1, opts:["Cyanosis from birth, clubbing of the fingers and polycythemia", "Exercise intolerance, shortness of breath, poor feeding, failure to thrive", "Upper extremity hypertension with weak and cold lower extremities", "A continuous machinery-like murmur heard across the precordium"], a:1, r:"Signs: exercise intolerance, shortness of breath, poor feeding, failure to thrive (Sec. XVII)."},
      {q:"What is Eisenmenger syndrome? {MK}", lvl:3, opts:["Conversion of a right-to-left shunt into a left-to-right shunt", "Conversion of a left-to-right shunt into a right-to-left shunt", "Spontaneous closure of a small muscular ventricular septal defect", "Failure of the ductus arteriosus to close within two days of birth"], a:1, r:"Eisenmenger syndrome happens when a left-to-right shunt is converted to a right-to-left shunt {MK}, and the patient will suddenly manifest with cyanosis (Sec. XVII)."},
      {q:"What is atresia?", lvl:1, opts:["Narrowing of a structure that still permits some flow to pass", "Decrease in the volume and muscle mass of a chamber after birth", "An abnormal communication between two chambers of the heart", "Failure of development giving complete obstruction"], a:3, r:"**Atresia: failure of development, giving complete obstruction** (Sec. XVII)."},
      {q:"What distinguishes hypoplasia from atrophy?", lvl:3, opts:["Hypoplasia occurs before birth and atrophy after birth", "Hypoplasia occurs after birth and atrophy before birth", "Hypoplasia affects valves while atrophy affects chambers", "Hypoplasia is reversible while atrophy is permanent"], a:0, r:"Hypoplasia: occurs before birth, prenatal. Atrophy: occurs after birth, postnatal (Sec. XVII)."},
      {q:"Which is the most common congenital heart disease among left-to-right shunts?", lvl:1, opts:["Ventricular septal defect", "Atrial septal defect of the secundum type near the septal centre", "Patent ductus arteriosus with a continuous machinery-like murmur", "Patent foramen ovale with an unsealed flap that can open"], a:0, r:"Most common CHD among your left-to-right shunts: ventricular septal defect (Sec. XVIII)."},
      {q:"Which is the most common variant of congenital heart disease overall? {OT}", lvl:1, opts:["Right-to-left shunts, all of which begin with the letter T", "Left-to-right shunts", "Obstructive lesions such as coarctation and valvular stenosis", "Outflow tract anomalies with improperly positioned great vessels"], a:1, r:"Most common variant of congenital heart diseases are left-to-right shunts {OT} (Sec. XVIII)."},
      {q:"How is an atrial septal defect defined?", lvl:1, opts:["An abnormal, fixed opening in the atrial septum", "An unsealed flap that opens only when right-sided pressure rises", "Incomplete closure of the septum between the two ventricles", "A persistent channel between the pulmonary artery and the aorta"], a:0, r:"Defect: abnormal, fixed openings in the atrial septum (Sec. XVIII)."},
      {q:"Which is the most common type of atrial septal defect?", lvl:1, opts:["Primum, at 5 percent, lying adjacent to the atrioventricular valves", "Sinus venosus, at 5 percent, near the entrance of the superior vena cava", "Secundum, at 90 percent", "Membranous, at 90 percent, which is a ventricular rather than atrial type"], a:2, r:"Secundum, 90%, the most common, near the center of the atrial septum, any size (Sec. XVIII)."},
      {q:"Where does a primum atrial septal defect lie, and what is it associated with?", lvl:3, opts:["Near the center of the atrial septum, and it may be of any size", "Near the entrance of the superior vena cava, with anomalous venous return", "In the membranous interventricular septum, measuring 2 to 3 cm", "Adjacent to the AV valves, with AV valve abnormality with or without a VSD"], a:3, r:"Primum, 5%, adjacent to AV valves, associated with AV valve abnormality with or without VSD (Sec. XVIII)."},
      {q:"What is a sinus venosus atrial septal defect associated with?", lvl:3, opts:["Anomalous pulmonary venous return to the right atrium", "Abnormality of the atrioventricular valves with or without a VSD", "A bicuspid aortic valve in half of all affected patients", "Tetralogy of Fallot in 70 to 80 percent of symptomatic cases"], a:0, r:"Sinus venosus, 5%, near entrance of SVC, associated with anomalous pulmonary venous return to the RA (Sec. XVIII)."},
      {q:"When does an atrial septal defect usually become symptomatic?", lvl:1, opts:["At birth, with immediate cyanosis and respiratory distress", "In early childhood, once pulmonary pressures have risen", "Not until adulthood", "Only after Eisenmenger syndrome has already developed"], a:2, r:"**Asymptomatic until adulthood** (Sec. XVIII)."},
      {q:"Why does an atrial septal defect produce a murmur?", lvl:4, opts:["Excessive flow through the pulmonary valve", "Turbulence as blood crosses the hole in the atrial septum itself", "Regurgitation through an incompetent atrioventricular valve", "Continuous flow from the aorta into the pulmonary artery"], a:0, r:"A murmur due to excessive flow through the pulmonary valve (Sec. XVIII)."},
      {q:"Why is an atrial septal defect closed?", lvl:3, opts:["To relieve the cyanosis that is present from the moment of birth", "To prevent the spontaneous closure that would otherwise occur", "To restore the ejection fraction to within the normal range", "To preempt heart failure, paradoxical embolization and pulmonary vascular disease"], a:3, r:"Surgical or intravascular closure, to preempt HF, avoid paradoxical embolization, irreversible pulmonary vascular disease (Sec. XVIII)."},
      {q:"How is a ventricular septal defect defined?", lvl:1, opts:["Incomplete closure of the ventricular septum", "An abnormal fixed opening in the septum between the two atria", "Failure of the ductus arteriosus to close after birth", "Complete occlusion of the tricuspid valve orifice"], a:0, r:"**Defect: incomplete closure of the ventricular septum** (Sec. XIX)."},
      {q:"Which is the most common type of ventricular septal defect?", lvl:1, opts:["Infundibular, at 10 percent, lying below the pulmonary valve", "Secundum, at 90 percent, which is an atrial rather than ventricular type", "Membranous or perimembranous, at 90 percent", "Muscular, which accounts for the large majority of defects"], a:2, r:"Membranous, 90%, the most common, region of membranous interventricular septum, may also be called perimembranous VSD, 2 to 3 cm (Sec. XIX)."},
      {q:"Where does an infundibular ventricular septal defect lie?", lvl:1, opts:["Below the pulmonary valve or within the muscular septum", "In the region of the membranous interventricular septum", "Adjacent to the atrioventricular valves on the atrial side", "Near the entrance of the superior vena cava into the atrium"], a:0, r:"Infundibular, 10%, below the pulmonary valve or within muscular septum (Sec. XIX)."},
      {q:"With which anomaly are symptomatic ventricular septal defects associated? {OT}", lvl:3, opts:["Bicuspid aortic valve, in 50 percent of affected patients", "Anomalous pulmonary venous return to the right atrium", "Tetralogy of Fallot, in 70 to 80 percent", "Tuberous sclerosis through TSC1 or TSC2 mutations"], a:2, r:"Symptomatic VSDs are associated with other cardiac anomalies, TOF, 70 to 80% {OT} (Sec. XIX)."},
      {q:"What happens with large ventricular septal defects?", lvl:1, opts:["They are detected only in adulthood as an isolated incidental finding", "They close spontaneously in half of all cases within the first year", "They produce cyanosis of the lower half of the body from birth", "They present at birth with early right ventricular hypertrophy and pulmonary hypertension"], a:3, r:"Large VSDs present at birth, with early RVH and pulmonary HPN (Sec. XIX)."},
      {q:"What proportion of small muscular ventricular septal defects close spontaneously?", lvl:1, opts:["90 percent, matching the share of membranous defects", "50 percent", "10 percent, matching the share of infundibular defects", "80 percent, matching the proportion in whom the foramen ovale closes"], a:1, r:"**50% of small muscular VSDs close spontaneously** (Sec. XIX)."},
      {q:"Why are large ventricular septal defects corrected early?", lvl:3, opts:["To prevent irreversible obstructive pulmonary vascular disease", "To prevent the spontaneous closure of the muscular portion", "To allow the right ventricle to hypertrophy in a controlled way", "To relieve the cyanosis that is present from the moment of birth"], a:0, r:"Early correction for large defects, to prevent irreversible obstructive pulmonary vascular disease (Sec. XIX)."},
      {q:"How can a ventricular septal defect be told from an atrial one on gross specimen?", lvl:3, opts:["The ventricular defect is always larger than the atrial defect", "Only the atrial defect is surrounded by a rim of fibrous tissue", "The ventricular wall is far thicker than the atrial wall", "Only the ventricular defect contains a thrombus within it"], a:2, r:"Mas obvious na nasa ventricle ka kasi mas thick yung wall (Sec. XIX)."},
      {q:"Where does the ductus arteriosus join the aorta?", lvl:1, opts:["Proximal to the origin of the left subclavian artery", "At the level of the aortic valve within the sinus of Valsalva", "Distal to the origin of the left subclavian artery", "At the bifurcation of the aorta into the common iliac arteries"], a:2, r:"The ductus arteriosus arises from the pulmonary artery and joins the aorta distal to the origin of the left subclavian artery (Sec. XX)."},
      {q:"When does the ductus arteriosus normally close functionally?", lvl:1, opts:["By 2 years of age, as the foramen ovale does", "At 3 to 8 weeks of gestation during embryogenesis", "Only after surgical or percutaneous intervention", "Within 1 to 2 days of birth"], a:3, r:"Constricts and is functionally closed within 1 to 2 days of birth (Sec. XX)."},
      {q:"How is patent ductus arteriosus defined?", lvl:1, opts:["An abnormal fixed opening in the atrial septum of any size", "Incomplete closure of the membranous interventricular septum", "Narrowing of the aorta opposite the ligamentum arteriosum", "Delay or absence of ductal closure in infants with hypoxia"], a:3, r:"Defect: delay or absence of ductal closure in infants with hypoxia (Sec. XX)."},
      {q:"What murmur does patent ductus arteriosus produce? {MK}", lvl:1, opts:["A mid-systolic ejection murmur heard at the pulmonary area", "A continuous, harsh, machinery-like murmur", "A mid-diastolic rumble preceded by an opening snap", "A pansystolic murmur radiating into the left axilla"], a:1, r:"**Continuous, harsh, machinery-like murmur** {MK}, and if read in a case, automatically think of PDA (Sec. XX)."},
      {q:"What do large shunts through a patent ductus arteriosus produce?", lvl:3, opts:["Obstructive changes in pulmonary arteries, then reversal of flow", "Immediate cyanosis of the upper half of the body from birth", "Spontaneous closure of the duct within the first two days", "Rib notching from the development of collateral circulation"], a:0, r:"Large shunts give obstructive changes in pulmonary arteries, then reversal of flow (Sec. XX)."},
      {q:"Which drugs close a patent ductus arteriosus?", lvl:1, opts:["Diuretics combined with positive inotropes and ACE inhibitors", "Corticosteroids combined with anti-tumor necrosis factor therapy", "Prostaglandin synthesis inhibitors, indomethacin or aspirin", "Prostaglandin E2 given by continuous intravenous infusion"], a:2, r:"**Prostaglandin synthesis inhibitors, indomethacin or aspirin** (Sec. XX)."},
      {q:"What is the obliterated ductus arteriosus called? {OT}", lvl:1, opts:["Ligamentum teres, which is the obliterated umbilical vein", "Fossa ovalis, which is the closed site of the foramen ovale", "Ligamentum arteriosum", "Ligamentum venosum, which is the obliterated ductus venosus"], a:2, r:"If it is obliterated, it is called ligamentum arteriosum {OT} (Sec. XX)."},
      {q:"Which changes normally close the ductus arteriosus? {OT}", lvl:3, opts:["Increased arterial oxygenation, decreased pulmonary vascular resistance, decreased prostaglandin E2", "Decreased arterial oxygenation, increased pulmonary vascular resistance, increased prostaglandin E2 after delivery", "Increased pulmonary vascular resistance together with systemic hypotension and a fall in left atrial filling pressure", "Activation of the renin-angiotensin-aldosterone system after delivery"], a:0, r:"If there is an increase in your arterial oxygenation, decrease in the pulmonary vascular resistance, decrease in Prostaglandin E2 {OT} (Sec. XX)."},
      {q:"By what age does the foramen ovale close permanently in most people? {OT}", lvl:1, opts:["By 2 years, in 80 percent of people", "Within 1 to 2 days of birth, as the ductus arteriosus does", "By 8 weeks of gestation, when the heart becomes functional", "By 50 days of development, when septation is complete"], a:0, r:"Foramen ovale closes permanently in 80% of people by 2 years {OT} (Sec. XXI)."},
      {q:"How often is a patent foramen ovale present?", lvl:1, opts:["80 percent of the time, which is instead the closure rate", "20 percent of the time", "50 percent of the time, matching spontaneous VSD closure", "5 percent of live births, the figure for small septal defects"], a:1, r:"**Happens 20% of the time** (Sec. XXI)."},
      {q:"When does the unsealed flap of a patent foramen ovale open?", lvl:3, opts:["Whenever left atrial pressure rises above right atrial pressure", "Continuously, since it is a fixed opening in the septum", "When right-sided pressure becomes elevated", "Only after the pulmonary vascular resistance has fallen"], a:2, r:"The unsealed flap opens if right-sided pressure becomes elevated (Sec. XXI)."},
      {q:"Which everyday events can cause brief right-to-left shunting through a PFO?", lvl:3, opts:["Lying supine, which raises left atrial filling pressures", "Aerobic exercise, which lowers heart rate and blood pressure", "Straining during bowel movement, coughing, sneezing", "Salt restriction combined with diuretic therapy"], a:2, r:"Transient increases in right-sided pressure, straining during bowel movement, coughing, sneezing, give brief periods of right-to-left shunting (Sec. XXI)."},
      {q:"Which letter do all the right-to-left shunt lesions begin with?", lvl:1, opts:["D, as in the three D lesions of the acyanotic group", "P, as in patent ductus arteriosus and patent foramen ovale", "T", "C, as in coarctation and cyanotic congenital heart disease"], a:2, r:"ALL STARTS WITH LETTER T (Sec. XXII)."},
      {q:"Which is the most common right-to-left shunt? {OT}", lvl:1, opts:["Transposition of the great arteries in its dextro form", "Tetralogy of Fallot", "Tricuspid atresia with a hypoplastic right ventricle", "Truncus arteriosus with a single common outflow vessel"], a:1, r:"**Most common: tetralogy of Fallot** {OT} (Sec. XXII)."},
      {q:"Which is NOT one of the four components of tetralogy of Fallot?", lvl:3, opts:["Ventricular septal defect", "Atrial septal defect", "Subpulmonic stenosis", "Overriding aorta"], a:1, r:"The four are ventricular septal defect, subpulmonic stenosis, overriding aorta and right ventricular hypertrophy (Sec. XXII)."},
      {q:"What does the subpulmonic stenosis of tetralogy of Fallot obstruct?", lvl:1, opts:["The left ventricular outflow tract below the aortic cusps", "The right ventricular outflow tract", "The tricuspid orifice between right atrium and right ventricle", "The aortic isthmus opposite the ligamentum arteriosum"], a:1, r:"Subpulmonic stenosis, narrowing of the infundibulum, giving obstruction of RV outflow tract (Sec. XXII)."},
      {q:"What morphology does tetralogy of Fallot give the heart?", lvl:1, opts:["A globular heart with a greatly dilated left ventricular cavity", "A nutmeg pattern of alternating red and tan on the cut surface", "A sigmoid-shaped ventricular septum with a small left cavity", "A boot-shaped heart due to marked right ventricular hypertrophy"], a:3, r:"Boot-shaped heart, due to marked RVH (Sec. XXII)."},
      {q:"What is Pink TOF?", lvl:3, opts:["Severe subpulmonic stenosis giving a right-to-left shunt", "Tetralogy of Fallot after complete surgical repair has been performed", "Mild subpulmonic stenosis giving a left-to-right shunt", "Tetralogy of Fallot in which the aorta does not override the septum"], a:2, r:"MILD subpulmonic stenosis gives a left-to-right shunt, which is Pink TOF (Sec. XXII)."},
      {q:"What is Classic TOF?", lvl:3, opts:["Mild subpulmonic stenosis giving a left-to-right shunt without cyanosis", "Tetralogy of Fallot presenting for the first time in adult life", "Severe subpulmonic stenosis giving a right-to-left shunt with cyanosis", "Tetralogy of Fallot accompanied by pulmonary atresia"], a:2, r:"SEVERE gives a right-to-left shunt with cyanosis, which is Classic TOF (Sec. XXII)."},
      {q:"What complicates the surgical repair of tetralogy of Fallot?", lvl:3, opts:["The presence of a bicuspid aortic valve in half of all cases", "Anomalous pulmonary venous return into the right atrium", "A patent foramen ovale that has failed to close by 2 years", "Pulmonary atresia and dilated bronchial arteries"], a:3, r:"Complete surgical repair is possible but complicated if there is pulmonary atresia and dilated bronchial arteries (Sec. XXII)."},
      {q:"What is the basic defect in transposition of the great arteries?", lvl:1, opts:["Atrioventricular discordance alone, with normal arterial connections", "Incomplete closure of the membranous interventricular septum", "Complete occlusion of the tricuspid valve orifice", "Ventriculoarterial discordance"], a:3, r:"Defect: ventriculoarterial discordance. Major arteries are connected to the wrong ventricles (Sec. XXIII)."},
      {q:"In dextro-TGA, where does the aorta arise?", lvl:1, opts:["From the left ventricle, as it does in the normal heart", "From both ventricles equally, overriding the septal defect", "From a single common trunk shared with the pulmonary artery", "From the right ventricle"], a:3, r:"Dextro-TGA or d-TGA: aorta from RV, PA from LV (Sec. XXIII)."},
      {q:"Why is levo-TGA called congenitally corrected?", lvl:4, opts:["The aorta arises correctly from the left ventricle despite the transposition", "It corrects itself spontaneously within the first two days of life", "There is both atrioventricular and ventriculoarterial discordance, so the errors cancel", "It is always accompanied by a shunt that restores normal flow"], a:2, r:"Levo-TGA, congenitally corrected TGA: RA connects to the ventricle with internal morphology of LV, atrioventricular discordance, which empties into PA, ventriculoarterial discordance. More compatible to life (Sec. XXIII)."},
      {q:"What proportion of d-TGA cases have a VSD giving a stable shunt?", lvl:1, opts:["35 percent", "65 percent, which is the figure for TGA with a PFO or PDA", "50 percent, the proportion of coarctations with a bicuspid valve", "90 percent, the proportion of myxomas that arise in the atria"], a:0, r:"d-TGA plus VSD, 35%, gives a stable shunt (Sec. XXIII)."},
      {q:"What is the long-term problem in levo-TGA?", lvl:3, opts:["Progressive cyanosis from birth with early mortality in infancy", "Hypertrophy of the morphologic right ventricle, leading to heart failure", "Spontaneous reversal of the shunt into a right-to-left direction", "Rib notching from the development of collateral circulation"], a:1, r:"l-TGA is asymptomatic but may result in hypertrophy of morphologic RV, leading to heart failure (Sec. XXIII)."},
      {q:"Which procedure is listed first for transposition of the great arteries?", lvl:1, opts:["Balloon atrial septostomy", "Resection of the narrowed segment with end-to-end anastomosis", "Percutaneous closure of the patent ductus arteriosus", "Cardiac resynchronization therapy with biventricular pacing"], a:0, r:"Balloon atrial septostomy. Surgical correction, repositioning of blood vessels to the correct chambers (Sec. XXIII)."},
      {q:"How is tricuspid atresia defined?", lvl:1, opts:["Narrowing of the tricuspid orifice that still permits some flow", "Failure of the tricuspid valve to close during ventricular systole", "Displacement of the tricuspid valve into the right ventricle", "Complete occlusion of the tricuspid valve orifice"], a:3, r:"Defect: complete occlusion of tricuspid valve orifice (Sec. XXIII)."},
      {q:"What is the state of the mitral valve in tricuspid atresia?", lvl:3, opts:["Smaller than normal, matching the hypoplastic right ventricle", "Completely occluded, as the tricuspid valve is", "Larger than normal", "Replaced by a solid wall of fibrous tissue"], a:2, r:"**The mitral valve is larger than normal** (Sec. XXIII)."},
      {q:"How is circulation maintained in tricuspid atresia?", lvl:3, opts:["Through an interatrial communication, an ASD or a PFO with a VSD", "Through the coronary sinus draining directly into the left atrium", "Through collateral circulation from the intercostal arteries", "Through retrograde flow across a competent pulmonary valve"], a:0, r:"Circulation can be maintained through an interatrial communication, ASD or PFO plus VSD (Sec. XXIII)."},
      {q:"What is the clinical course of tricuspid atresia?", lvl:1, opts:["Asymptomatic until adulthood, when a murmur is first detected", "Cyanosis at birth with early mortality", "Mild and compatible with a long life if the stenosis is mild", "Pink at birth, becoming cyanotic only after shunt reversal"], a:1, r:"**Clinical features: cyanosis at birth. Early mortality** (Sec. XXIII)."},
      {q:"How is coarctation of the aorta defined?", lvl:1, opts:["An abnormal communication between the aorta and pulmonary artery", "Transposition of the aorta onto the wrong ventricle", "Dilation of the ascending aorta with fragmentation of elastin", "Narrowing or constriction of the aorta"], a:3, r:"**Defect: narrowing or constriction of the aorta** (Sec. XXIV)."},
      {q:"Where does preductal coarctation lie?", lvl:1, opts:["Distal to the ductus arteriosus, beyond the arch vessels", "At the level of the aortic valve within the sinus of Valsalva", "Proximal to the ductus arteriosus", "At the bifurcation of the aorta into the iliac arteries"], a:2, r:"Preductal coarctation equals proximal to ductus arteriosus (Sec. XXIV)."},
      {q:"Which coarctation type is more common?", lvl:1, opts:["Postductal, the adult type", "Preductal, the infantile type, which is symptomatic early", "Both are equally common across all age groups", "Neither, since coarctation is always a single uniform lesion"], a:0, r:"Postductal, adult: more common (Sec. XXIV)."},
      {q:"Which hypertrophy does preductal coarctation manifest?", lvl:3, opts:["Right ventricular hypertrophy", "Left ventricular hypertrophy, which belongs to the postductal type", "Biventricular hypertrophy in every affected infant", "Atrial rather than ventricular hypertrophy"], a:0, r:"**Preductal, infantile… may manifest right ventricular hypertrophy** (Sec. XXIV)."},
      {q:"Which hypertrophy does postductal coarctation manifest?", lvl:3, opts:["Right ventricular hypertrophy, which belongs to the preductal type", "Left ventricular hypertrophy", "No hypertrophy at all, since the lesion is asymptomatic", "Hypertrophy confined to the papillary muscles of the mitral valve"], a:1, r:"Postductal, adult… may manifest left ventricular hypertrophy (Sec. XXIV)."},
      {q:"What proportion of coarctations have a bicuspid aortic valve?", lvl:1, opts:["80 percent, the proportion in whom aortic stenosis is isolated", "90 percent, the proportion of myxomas arising in the atria", "50 percent", "1 to 2 percent, the frequency of bicuspid valve beyond infancy"], a:2, r:"50% accompanied by bicuspid aortic valve (Sec. XXIV)."},
      {q:"What does coarctation with a patent ductus arteriosus produce?", lvl:3, opts:["Cyanosis of the upper half of the body with pink lower limbs", "Cyanosis of the lower half of the body, manifesting early in life", "Complete absence of symptoms until adult life", "Rib notching without any difference between limbs"], a:1, r:"COA plus PDA manifests early in life, cyanosis to the lower half of the body (Sec. XXIV)."},
      {q:"What is the limb picture in coarctation without a patent ductus arteriosus?", lvl:3, opts:["Upper extremity hypertension with weak pulses and hypotension in the lower", "Lower extremity hypertension with weak pulses in the upper limbs", "Equal hypertension in all four limbs with bounding pulses", "Hypotension in all four limbs with uniformly weak pulses"], a:0, r:"Hypertension in upper extremities, weak pulses and hypotension in lower extremities (Sec. XXIV)."},
      {q:"What causes rib notching in coarctation?", lvl:4, opts:["Direct erosion of the ribs by the coarcted segment of the aorta", "Collateral circulation", "Hypertrophic osteoarthropathy from chronic hypoxemia", "Metastatic tumor deposits along the inferior rib margins"], a:1, r:"Collateral circulation gives rib notching, with a murmur or vibratory thrill, and rib notching due to the presence of collateral circulation (Sec. XXIV)."},
      {q:"Why are the constricted portions of a coarcted aorta prone to atherosclerosis?", lvl:4, opts:["Turbulent blood flow", "Immune complex deposition at the site of the narrowing", "Direct bacterial seeding of the narrowed segment", "Loss of the vasa vasorum supplying that segment of wall"], a:0, r:"The constricted portions are prone to atherosclerosis due to the turbulent blood flow (Sec. XXIV)."},
      {q:"What is pulmonary atresia?", lvl:1, opts:["Narrowing of the pulmonary valve that still permits reduced flow", "An atretic valve with no communication between the right ventricle and lungs", "Absence of the pulmonary artery beyond the point of the valve", "Failure of the pulmonary valve to close during diastole"], a:1, r:"Atretic valve means no communication between the RV and lungs (Sec. XXV)."},
      {q:"What does pulmonary stenosis do to the right ventricle and pulmonary arteries?", lvl:3, opts:["Right ventricular dilation with narrowing of the pulmonary arteries", "Right ventricular hypertrophy with post-stenotic dilation of the arteries", "Right ventricular hypoplasia with an associated atrial septal defect", "Left ventricular hypertrophy with dilation of the ascending aorta"], a:1, r:"Right ventricular hypertrophy and post-stenotic dilation of pulmonary arteries (Sec. XXV)."},
      {q:"What does an atretic pulmonary valve produce?", lvl:3, opts:["A hypertrophied right ventricle with post-stenotic dilation", "A hypoplastic right ventricle and an atrial septal defect", "A boot-shaped heart with an overriding aorta", "A bicuspid valve with only two commissures"], a:1, r:"Atretic valve gives a hypoplastic RV and ASD (Sec. XXV)."},
      {q:"In pulmonary atresia, how does blood reach the lungs?", lvl:3, opts:["Through the bronchial arteries arising from the descending aorta", "Through an atrial septal defect into the left atrium", "Through a patent ductus arteriosus", "Through retrograde flow across the tricuspid valve"], a:2, r:"**Blood reaches the lungs through a PDA** (Sec. XXV)."},
      {q:"What is the course of mild pulmonary stenosis?", lvl:1, opts:["Cyanosis at birth with early mortality in infancy", "Progressive right ventricular failure within the first year", "Immediate conversion into Eisenmenger syndrome", "Asymptomatic and compatible with long life"], a:3, r:"MILD STENOSIS is asymptomatic and compatible with long life (Sec. XXV)."},
      {q:"In what proportion of cases is aortic stenosis an isolated lesion?", lvl:1, opts:["80 percent", "50 percent, the proportion of coarctations with a bicuspid valve", "90 percent, the share of membranous ventricular septal defects", "20 percent, the frequency of patent foramen ovale"], a:0, r:"Isolated lesion, 80% (Sec. XXV)."},
      {q:"In valvular aortic stenosis, what does dysplastic mean?", lvl:3, opts:["Small, which is instead what hypoplastic means", "Abnormal in number, with one or no commissures", "Fused along one of the three commissural lines", "Thickened and nodular"], a:3, r:"Valvular: cusps may be hypoplastic, small, dysplastic, thickened and nodular, or abnormal in number, 1 or no commissures (Sec. XXV)."},
      {q:"What is sub-valvular aortic stenosis?", lvl:1, opts:["A thickened ring or collar of dense endocardial fibrous tissue below the cusps", "Thickening and constriction of the ascending aortic wall above the cusps", "Cusps that are hypoplastic, dysplastic or abnormal in number", "Narrowing of the aorta opposite the ligamentum arteriosum"], a:0, r:"Sub-valvular: thickened ring or collar of dense endocardial fibrous tissue below the level of the cusps (Sec. XXV)."},
      {q:"What causes supravalvular aortic stenosis?", lvl:1, opts:["Fibrillin mutations, which instead give Marfan syndrome", "Elastin gene mutations", "NOTCH1 mutations, which instead give a bicuspid aortic valve", "TBX1 deletion, which instead gives DiGeorge syndrome"], a:1, r:"Supravalvular: congenital aortic dysplasia with thickening and constriction of the ascending aortic wall; due to elastin gene mutations (Sec. XXV)."},
      {q:"What does severe aortic stenosis produce?", lvl:3, opts:["Hypoplasia of the right ventricle with an atrial septal defect", "Hypoplasia of the left ventricle and ascending aorta", "Dilation of the left ventricle with a reduced ejection fraction", "A boot-shaped heart from right ventricular hypertrophy"], a:1, r:"SEVERE gives hypoplasia of LV and ascending aorta (Sec. XXV)."},
      {q:"Why must the ductus arteriosus stay patent in severe aortic stenosis?", lvl:4, opts:["To allow blood to reach the lungs for oxygenation", "To allow blood flow to the aorta and coronary arteries", "To decompress the hypertrophied right ventricle", "To permit mixing between the two parallel circulations"], a:1, r:"The ductus arteriosus must be patent to allow blood flow to the aorta and coronary arteries (Sec. XXV)."},
      {q:"What risk does the left ventricular hypertrophy of aortic stenosis carry?", lvl:3, opts:["Sudden cardiac death", "Paradoxical embolization into the cerebral circulation", "Rib notching from the growth of collateral vessels", "Reversal of the shunt with sudden onset of cyanosis"], a:0, r:"Left ventricular hypertrophy, pressure hypertrophy, due to obstruction to blood flow, giving risk of sudden cardiac death (Sec. XXV)."},
      {q:"How many commissures does a normal aortic valve have?", lvl:1, opts:["Two, which is the number in a stenotic bicuspid valve", "Three", "One, with the remaining cusps fused together", "None, since the cusps meet along a single continuous line"], a:1, r:"Normal equals three commissures. Abnormal and stenotic equals two commissures (Sec. XXV)."},
      {q:"Which is the most common primary tumor of the adult heart?", lvl:1, opts:["Rhabdomyoma, which is the pediatric rather than adult tumor", "Papillary fibroelastoma, which is usually an incidental finding", "Myxoma", "Angiosarcoma, which is a rare malignant cardiac tumor"], a:2, r:"Myxoma: most common primary tumor in an adult heart (Sec. XXVI)."},
      {q:"From which cells does a myxoma arise?", lvl:1, opts:["Terminally differentiated cardiac myocytes of the atrial wall", "Endothelial cells lining the fossa ovalis", "Neural crest-derived cells of the outflow tract", "Primitive multipotent mesenchymal cells"], a:3, r:"**Arising from the primitive multipotent mesenchymal cells** (Sec. XXVI)."},
      {q:"Where do 90 percent of myxomas arise?", lvl:1, opts:["In the ventricles, left more than right", "On the valves, over 80 percent on the semilunar surfaces", "In the epicardial surface as scattered nodules", "In the atria, left more than right"], a:3, r:"90% arise in the atria, LEFT more than right (Sec. XXVI)."},
      {q:"What is the favored site of origin of a myxoma?", lvl:1, opts:["The fossa ovalis", "The membranous interventricular septum, where VSDs also occur", "The ventricular surface of the aortic valve cusps", "The junction of the right atrial appendage and superior vena cava"], a:0, r:"Fossa ovalis: favored site of origin (Sec. XXVI)."},
      {q:"Which mutation underlies McCune-Albright syndrome?", lvl:1, opts:["Loss of function in PPKAR1A, which is Carney complex", "Mutation of TSC1 or TSC2, which is tuberous sclerosis", "Gain of function in GNAS1", "Amplification of MDM2, which drives undifferentiated sarcoma"], a:2, r:"McCune-Albright syndrome: due to gain of function mutation in the gene GNAS1 (Sec. XXVI)."},
      {q:"Which mutation underlies Carney complex?", lvl:1, opts:["Loss of function in PPKAR1A", "Gain of function in GNAS1, which is McCune-Albright syndrome", "Deletion of chromosome 22q11.2 involving TBX1", "Mutation of the elastin gene in the ascending aortic wall"], a:0, r:"Carney complex: due to loss of function mutation in PPKAR1A (Sec. XXVI)."},
      {q:"What is the ball valve-like effect of a myxoma?", lvl:3, opts:["The mass prevents the valve from closing, giving regurgitation", "The mass fuses the commissures, giving a fixed stenosis", "The mass perforates the septum, creating a new shunt", "The mass obstructs the valve and may embolize its myxoid contents"], a:3, r:"Clinical manifestations are often due to the valvular ball valve-like obstruction of the mass… may obstruct the valves and cause embolization of its gelatinous or myxoid contents (Sec. XXVI)."},
      {q:"Which cytokine produced by a myxoma causes fever and malaise?", lvl:3, opts:["Tumor necrosis factor alpha released by infiltrating macrophages", "Vascular endothelial growth factor driving tumor angiogenesis", "B-type natriuretic peptide released by the stretched atrium", "Interleukin 6"], a:3, r:"Constitutional signs and symptoms such as fever and malaise, secondary to the production of IL-6 (Sec. XXVI)."},
      {q:"What is the outcome of myxoma excision?", lvl:1, opts:["Palliative only, since the tumor always recurs within weeks", "Contraindicated, because the tumor regresses spontaneously", "Reserved for outflow tract obstruction or refractory arrhythmia", "Curative, but incomplete excision may recur within months or years"], a:3, r:"Excision of myxomas is curative… if it is improperly or incompletely excised, it may recur within months or years (Sec. XXVI)."},
      {q:"What shape is a papillary fibroelastoma?", lvl:1, opts:["Boot-shaped, which describes the heart in tetralogy of Fallot", "Sea-anemone-shaped", "Spider-shaped, which describes the cells of a rhabdomyoma", "Nodular and studded over the epicardial surface"], a:1, r:"**Sea-anemone-shaped endocardial tumor** (Sec. XXVI)."},
      {q:"What proportion of papillary fibroelastomas are located on valves?", lvl:1, opts:["Exactly 50 percent, with the rest within the myocardium", "Over 80 percent", "About 5 percent, with the rest on the epicardial surface", "About 90 percent, all of them in the atria"], a:1, r:"**Over 80% located on valves** (Sec. XXVI)."},
      {q:"Which valve surfaces does papillary fibroelastoma favour?", lvl:3, opts:["Atrial surfaces of semilunar valves and ventricular surfaces of AV valves", "Only the ventricular surfaces of all four cardiac valves", "Only the atrial surfaces of all four cardiac valves", "Ventricular surfaces of semilunar valves and atrial surfaces of AV valves"], a:3, r:"Specifically the ventricular surfaces of semilunar valves and atrial surfaces of atrioventricular valves (Sec. XXVI)."},
      {q:"Why is a papillary fibroelastoma resected?", lvl:3, opts:["To prevent the possibility of embolization", "To relieve obstruction of the left ventricular outflow tract", "To stop the production of interleukin 6 causing fever", "To prevent recurrence, since incomplete excision recurs"], a:0, r:"Surgical resection is recommended to prevent the possibility of embolization (Sec. XXVI)."},
      {q:"Which is the most common primary tumor of the pediatric heart?", lvl:1, opts:["Rhabdomyoma", "Myxoma, which is the most common tumor of the adult heart", "Papillary fibroelastoma, usually found incidentally on valves", "Angiosarcoma, a rare malignant tumor of endothelial origin"], a:0, r:"Most common primary tumor in a pediatric heart (Sec. XXVI)."},
      {q:"Which condition accounts for half of all rhabdomyomas?", lvl:1, opts:["Tuberous sclerosis", "Carney complex from PPKAR1A loss of function", "McCune-Albright syndrome from GNAS1 gain of function", "Marfan syndrome from a mutation in fibrillin"], a:0, r:"50% due to sporadic mutations. 50% due to tuberous sclerosis (Sec. XXVI)."},
      {q:"Which genes are mutated in tuberous sclerosis?", lvl:1, opts:["GNAS1 or PPKAR1A, the two myxoma syndrome genes", "NOTCH1, JAG1 or NOTCH2, the Notch pathway genes", "TSC1 or TSC2", "TBX1, deleted along with chromosome 22q11.2"], a:2, r:"Mutations in TSC1 or TSC2 tumor suppressor genes, hamartin and tuberin protein (Sec. XXVI)."},
      {q:"Which proteins do TSC1 and TSC2 encode?", lvl:1, opts:["Fibrillin and elastin, the structural proteins of the vessel wall", "Hamartin and transthyretin, the amyloid protein of the aging heart", "Tuberin and proteinase 3, the target of cytoplasmic ANCA", "Hamartin and tuberin"], a:3, r:"TSC1 or TSC2 tumor suppressor genes, hamartin and tuberin protein (Sec. XXVI)."},
      {q:"What term is used for rhabdomyoma because of its nature?", lvl:1, opts:["Sarcoma, since it arises from mesenchymal tissue", "Teratoma, since it contains more than one germ layer", "Hamartoma", "Adenoma, since it is a benign glandular proliferation"], a:2, r:"Referred to as hamartoma (Sec. XXVI)."},
      {q:"What is the natural history of a cardiac rhabdomyoma?", lvl:1, opts:["It invariably progresses to a rhabdomyosarcoma within years", "It recurs within months unless completely excised at first surgery", "It embolizes repeatedly into the systemic circulation", "It may regress spontaneously"], a:3, r:"**May regress spontaneously** (Sec. XXVI)."},
      {q:"When is excision of a rhabdomyoma performed?", lvl:3, opts:["Always at diagnosis, since the tumor will not regress on its own", "For left ventricular outflow tract obstruction or refractory arrhythmia", "Only when the tumor has produced interleukin 6 and fever", "Only once the patient has developed Eisenmenger syndrome"], a:1, r:"Excision may be performed for left ventricular outflow tract obstruction or any refractory arrhythmia (Sec. XXVI)."},
      {q:"What causes the cytoplasmic clearing in rhabdomyoma cells?", lvl:3, opts:["Glycogen", "Hemosiderin engulfed by infiltrating alveolar macrophages", "Transthyretin amyloid deposited in the extracellular space", "Myxoid gelatinous matrix secreted by the tumor cells"], a:0, r:"Clearing due to presence of glycogen (Sec. XXVI)."},
      {q:"What are spider cells?", lvl:3, opts:["Rhabdomyoma cells with thin strands of cytoplasm", "Macrophages laden with hemosiderin seen in the lungs", "Stellate cells lying in the myxoid matrix of a myxoma", "Multinucleated giant cells within a granuloma"], a:0, r:"Spider cells can be observed on HPO. Have thin strands of cytoplasm (Sec. XXVI)."},
      {q:"Which oncogene amplification is linked to undifferentiated cardiac sarcomas?", lvl:1, opts:["MDM2", "MYC, one of the immediate-early genes induced in hypertrophy", "GNAS1, which is mutated in McCune-Albright syndrome", "NOTCH1, which is mutated in bicuspid aortic valve"], a:0, r:"Angiosarcoma or undifferentiated sarcomas secondary to MDM2 oncogene amplification (Sec. XXVI)."},
      {q:"In what proportion of patients dying of cancer does the heart contain metastases?", lvl:1, opts:["5 percent", "50 percent, matching the proportion of coarctations with a bicuspid valve", "90 percent, matching the proportion of myxomas in the atria", "20 percent, matching the frequency of patent foramen ovale"], a:0, r:"**5% of patients dying of cancer** (Sec. XXVII)."},
      {q:"Which tumors are named as metastasizing to the heart?", lvl:1, opts:["Renal cell and hepatocellular carcinoma spreading by direct venous extension", "Angiosarcoma and undifferentiated sarcoma arising within the heart", "Lung and breast cancers, melanoma, leukemia, lymphoma", "Myxoma, papillary fibroelastoma and rhabdomyoma"], a:2, r:"**Lung and breast cancers, melanoma, leukemia, lymphoma** (Sec. XXVII)."},
      {q:"Which route of spread do intrathoracic tumors use to reach the heart?", lvl:3, opts:["Direct venous extension, which is used by kidney and liver tumors", "Arterial embolization through the coronary circulation", "Retrograde lymphatic extension", "Transdiaphragmatic extension from the peritoneal cavity"], a:2, r:"**Retrograde lymphatic extension: intrathoracic tumors** (Sec. XXVII)."},
      {q:"Which tumors reach the heart by direct venous extension?", lvl:3, opts:["Lung and breast, which spread by retrograde lymphatic extension", "Melanoma, which spreads haematogenously to many organs", "Kidney or liver", "Leukemia and lymphoma, which circulate in the bloodstream"], a:2, r:"**Direct venous extension: kidney or liver** (Sec. XXVII)."},
      {q:"What do nodules on the epicardial surface represent?", lvl:1, opts:["Lambl excrescences, which form along valve closure lines", "Vegetations of infective endocarditis on the valve surfaces", "Metastatic tumor", "Hemosiderin-laden macrophages within the pericardial fluid"], a:2, r:"In the epicardial surface, you will see nodules, and these represent metastatic tumor (Sec. XXVII)."},
      {q:"How do cardiac metastases manifest?", lvl:1, opts:["Pericardial effusions or mass effect restricting cardiac filling", "A continuous machinery-like murmur heard across the precordium", "Cyanosis of the lower half of the body with weak femoral pulses", "Spontaneous regression once the primary tumor is removed"], a:0, r:"Manifestations: pericardial effusions or mass effect, which restrict cardiac filling. Myocardial masses, which are clinically silent or non-specific (Sec. XXVII)."}
    ]},
    {key:"exam2", label:"Application and Analysis", items:[
      {q:"Why does an injured heart heal with scar rather than new muscle?", lvl:4, opts:["Cardiac myocytes are terminally differentiated and cannot readily replicate", "The coronary collateral circulation cannot deliver enough oxygen to heal", "Fibroblasts divide faster than myocytes and simply outcompete them", "Myocardial stem cells are entirely absent from the adult human heart"], a:0, r:"Terminally differentiated, meaning that when they are injured, they cannot readily replicate, and the few stem cells have **very limited replicative potential after neonatal life** (Sec. I)."},
      {q:"Which feature on a slide separates cardiac from skeletal muscle?", lvl:3, opts:["Longitudinal arrangement of the fibers along the axis of the tissue", "Pink staining of the cytoplasm on routine haematoxylin and eosin", "Centrally located nuclei", "The presence of cross-striations within each individual fiber"], a:2, r:"**The nuclei are centrally located** in cardiac muscle, while skeletal muscle keeps its nuclei at the periphery (Sec. I)."},
      {q:"A valve homograft is placed without tissue typing. What makes this safe?", lvl:4, opts:["The valve is cryopreserved, which destroys all of its surface antigens", "The valve has no blood supply, so immune cells can never reach it", "The recipient is immunosuppressed as a routine part of the operation", "Valvular epithelium lacks ABO and histocompatibility antigens"], a:3, r:"The valvular epithelium does not have ABO or histocompatibility antigens. Therefore, cryopreserved valvular tissue can be transplanted without the need for crossmatching (Sec. II)."},
      {q:"If the SA node fails, what determines the resulting heart rate?", lvl:4, opts:["The next fastest spontaneously depolarizing pacemaker takes over", "The heart stops entirely, since no other tissue can depolarize", "The AV node blocks all impulses until the SA node recovers", "The Purkinje network depolarizes faster than the SA node did"], a:0, r:"Myocardial cells can depolarize spontaneously and function as pacemakers, but the SA node is fastest at 60 to 100 beats per minute, so a slower subsidiary pacemaker takes over (Sec. III)."},
      {q:"Why can the heart not tolerate even brief ischemia?", lvl:4, opts:["It has only one capillary for every three myocytes to supply", "It depends on oxidative phosphorylation and has no anaerobic reserve", "Its collateral circulation develops only after an infarction has occurred", "Its myocytes store no glycogen at any stage after neonatal life"], a:1, r:"The heart primarily relies on oxidative phosphorylation for energy production, so cardiac myocytes require a constant supply of oxygenated blood (Sec. IV)."},
      {q:"Two age changes both reduce compliance. Which pair are they?", lvl:3, opts:["Increased connective tissue with fibrosis, and transthyretin amyloid deposition", "Decreased left ventricular cavity size, and a sigmoid-shaped septum", "Degenerative attrition of myocytes, and calcification of the aortic cusps", "Increased left atrial cavity size, and tortuosity of the coronary arteries"], a:0, r:"Fibrosis makes the heart less compliant and more resistant to filling, and amyloid **stiffens the heart and decreases diastolic filling** (Sec. V)."},
      {q:"A patient has normal cardiac output but very high filling pressures. Is this heart failure?", lvl:4, opts:["No, because cardiac output is still adequate for the peripheral tissues", "Yes, because the definition includes doing so only at elevated filling pressures", "No, because the ejection fraction has not yet fallen below 40 percent", "Yes, but only once the patient has developed pulmonary congestion"], a:1, r:"Heart failure is when the heart cannot pump blood to adequately meet the metabolic demands of peripheral tissues or can do so only at elevated filling pressures (Sec. VII)."},
      {q:"Which two neurohumoral systems in heart failure oppose each other?", lvl:3, opts:["Norepinephrine and the Frank-Starling mechanism", "RAAS and ANP", "The immediate-early genes and the fetal gene program", "Pressure-overload and volume-overload hypertrophy"], a:1, r:"Activation of RAAS: salt and water retention. ANP release: counteract RAAS, causing diuresis (Sec. VII)."},
      {q:"Why is cardiac hypertrophy described as an adaptation that creates its own danger?", lvl:4, opts:["Myocytes enlarge without a matching increase in capillary density", "Myocytes divide uncontrollably once the stress stimulus is removed", "Hypertrophy always converts into dilation within a few months", "Hypertrophy abolishes the Frank-Starling mechanism entirely"], a:0, r:"Myocyte hypertrophy does not really correlate with an increase in capillary density… as the cells enlarge, their oxygen demand increases, but the blood supply may become insufficient (Sec. VII)."},
      {q:"A patient with long-standing hypertension has a thick wall and small cavity. Which pattern is this?", lvl:3, opts:["Volume-overload hypertrophy with sarcomeres added in series", "Physiologic hypertrophy from aerobic exercise training", "Eccentric hypertrophy from chronic valvular regurgitation", "Pressure-overload hypertrophy with sarcomeres added in parallel"], a:3, r:"Pressure-overload: new sarcomeres assembled in parallel… concentric increase in wall thickness, from **hypertension, aortic stenosis** (Sec. VIII)."},
      {q:"A patient with chronic mitral regurgitation has a dilated ventricle with a thin wall. How is hypertrophy best measured here?", lvl:4, opts:["By wall thickness measured at the mid free wall", "By the ratio of cavity diameter to wall thickness", "By the left ventricular ejection fraction on echo", "By heart weight"], a:3, r:"Heart weight: best measure of hypertrophy in dilated hearts, because in volume overload wall thickness may be increased, normal, or decreased (Sec. VIII)."},
      {q:"Why is the athlete's heart not at risk of ischemic decompensation?", lvl:4, opts:["Its myocytes do not actually enlarge, only the cavity does", "Its myocytes revert to glycolysis rather than oxidative phosphorylation", "Its hypertrophy is concentric rather than eccentric in pattern", "Its hypertrophy comes with increased capillary density"], a:3, r:"Physiologic hypertrophy: aerobic exercise associated with volume-overload hypertrophy with increased capillary density, decreased HR and BP (Sec. VIII)."},
      {q:"Which gene program explains why BNP rises in heart failure?", lvl:4, opts:["The immediate-early genes FOS, JUN, MYC and EGR1", "The fetal gene program, which induces natriuretic peptides", "The Notch signalling pathway activated during morphogenesis", "MDM2 amplification with loss of p53 regulation"], a:1, r:"Induction of fetal gene program: fetal forms of myosin, natriuretic peptides, collagen, and serum BNP indicates the extent of chronic heart failure (Sec. VIII, XIII)."},
      {q:"A patient's lung biopsy shows alveoli filled with pink material and brown macrophages. Which side of the heart has failed?", lvl:3, opts:["The left", "The right, since systemic congestion produces these changes", "Neither, since this picture is specific for primary lung disease", "Both, since biventricular failure is required for this appearance"], a:0, r:"If you have manifestations of the lung, that is left-sided heart failure, with **heart failure cells** as a good clue (Sec. IX)."},
      {q:"Why does lying flat worsen the dyspnea of left-sided heart failure?", lvl:4, opts:["The diaphragm rises and mechanically compresses the lungs", "Cardiac output falls sharply the moment the patient reclines", "The ejection fraction drops below 40 percent on lying down", "Blood pooled in the dependent veins returns to the chest"], a:3, r:"Orthopnea… dyspnea that occurs in a supine position disappears when the patient sits or stands (Sec. X)."},
      {q:"Which sound indicates a stiff, poorly compliant ventricle?", lvl:3, opts:["S3, which indicates a dilated ventricle receiving a rush of blood", "A continuous machinery-like murmur through systole and diastole", "S4", "A pansystolic murmur radiating into the left axilla"], a:2, r:"Tachycardia, as a form of compensation, the S3 and S4 heart sounds; S4 follows atrial contraction against a stiff ventricle (Sec. X)."},
      {q:"A patient has heart failure with a left ventricular ejection fraction of 58 percent. What does this indicate?", lvl:4, opts:["Systolic dysfunction, which is HFrEF", "Diastolic dysfunction, which is HFpEF", "That the diagnosis of heart failure must be wrong", "That the patient has biventricular rather than left-sided failure"], a:1, r:"Preserved LVEF over 50% equals HFpEF, the diastolic pattern (Sec. XI)."},
      {q:"Which overload pattern links diastolic dysfunction to its usual causes?", lvl:4, opts:["Volume overload with eccentric hypertrophy", "Volume overload with concentric hypertrophy", "Pressure overload with concentric hypertrophy", "Neither, since diastolic dysfunction involves no overload"], a:2, r:"Diastolic dysfunction is due to pressure overload, concentric hypertrophy, from HPN, LVH, myocardial fibrosis (Sec. XI)."},
      {q:"Why does right-sided heart failure follow left-sided heart failure? {HL}", lvl:4, opts:["The two ventricles share a septum, so failure spreads directly across it", "Pressure builds in the pulmonary circulation, increasing right ventricular workload", "Left-sided failure reduces coronary perfusion of the right ventricle", "Left-sided failure causes a shunt that overloads the right ventricle"], a:1, r:"When the left ventricle fails to pump blood effectively, pressure builds up in the pulmonary circulation. This increases the workload of the right ventricle, which may eventually weaken and fail {HL} (Sec. XII)."},
      {q:"A patient with chronic obstructive lung disease develops leg edema and hepatomegaly. What is this called? {OT}", lvl:3, opts:["Biventricular heart failure from a shared underlying cause", "Left-sided heart failure with secondary pulmonary congestion", "Cor pulmonale", "Eisenmenger syndrome following shunt reversal"], a:2, r:"Individuals predisposed to right-sided heart failure, specifically those with chronic lung diseases, also known as cor pulmonale {OT} (Sec. XII)."},
      {q:"Why is the congestion of nutmeg liver centrilobular rather than periportal?", lvl:4, opts:["The portal triad is protected by its own dedicated arterial supply", "The periportal hepatocytes are more resistant to hypoxic injury", "Lymphatic drainage of the periportal zone removes the excess fluid", "Pressure rises backward from the central vein, which also receives the poorest oxygen"], a:3, r:"Red areas are congested areas which affect centrilobular areas, which is the area of central vein… however, the portal triad remains unaffected (Sec. XII)."},
      {q:"Which treatment of heart failure acts directly on the RAAS pathway?", lvl:3, opts:["Positive inotropes, which strengthen myocardial contraction", "Cardiac resynchronization therapy, which paces both ventricles", "A mechanical ventricular assist device supporting the circulation", "ACE inhibitors"], a:3, r:"**Diuretics, positive inotropes, ACE inhibitors** (Sec. XIII)."},
      {q:"Which pair of statements about the genetics of congenital heart disease are both true?", lvl:4, opts:["Genetic factors are the best established causes, and they are a minority of cases", "Genetic factors are the best established causes, and they explain most cases", "Genetic causes are poorly established, and they explain most cases", "Genetic causes are poorly established, and they are a minority of cases"], a:0, r:"Genetic factors: best established causes. Minority of cases, and 90% of infants presenting with CHD, the causes are unknown (Sec. XV)."},
      {q:"Which three malformations together account for the largest share in Table No. 3?", lvl:3, opts:["Ventricular septal defect, atrial septal defect and pulmonary stenosis", "Tetralogy of Fallot, coarctation and transposition of the great arteries", "Aortic stenosis, truncus arteriosus and tricuspid atresia", "Patent ductus arteriosus, atrioventricular septal defect and aortic stenosis"], a:0, r:"Table No. 3 gives VSD 42%, ASD 10%, pulmonary stenosis 8% (Sec. XIV)."},
      {q:"A young adult has a stroke with no arterial source. Which congenital lesion should be sought?", lvl:4, opts:["A left-to-right shunt that has not yet reversed", "A right-to-left shunt allowing paradoxical embolism", "Coarctation of the aorta of the postductal type", "Supravalvular aortic stenosis from an elastin mutation"], a:1, r:"Paradoxical embolism: emboli from the peripheral veins bypass the lungs and enter the systemic circulation… may cause a venous thrombus that presents with emboli in the brain (Sec. XVII)."},
      {q:"What is the sequence that produces Eisenmenger syndrome? {MK}", lvl:4, opts:["Right-to-left shunt, polycythemia, clubbing, then shunt reversal", "Obstruction, concentric hypertrophy, then dilation and failure", "Ductal closure, collateral growth, rib notching, then reversal", "Left-to-right shunt, pulmonary vascular changes, raised resistance, shunt reversal"], a:3, r:"Eisenmenger syndrome happens when left-to-right shunt is converted to a right-to-left shunt, and large shunts give obstructive changes in pulmonary arteries, then reversal of flow {MK} (Sec. XVII, XX)."},
      {q:"Why do so many treatment entries insist on early correction?", lvl:4, opts:["To prevent the defect from closing spontaneously before repair", "To allow the ventricle to hypertrophy before it is overloaded", "To prevent irreversible obstructive pulmonary vascular disease", "To reduce the risk of paradoxical embolization into the lungs"], a:2, r:"Early correction for large defects, to prevent irreversible obstructive pulmonary vascular disease (Sec. XIX)."},
      {q:"Why does an ASD murmur arise at the pulmonary valve rather than at the defect?", lvl:4, opts:["The extra volume must cross a normal-sized pulmonary valve", "The atrial septum is too thick for blood to cross it quietly", "The pulmonary valve becomes stenotic as a direct result of the defect", "The defect itself is covered by a flap that vibrates in systole"], a:0, r:"A murmur due to excessive flow through the pulmonary valve (Sec. XVIII)."},
      {q:"Which septal defect is more likely to close on its own, and by how much?", lvl:3, opts:["The ASD, which closes spontaneously in 90 percent of cases", "The membranous VSD, which closes in 90 percent of cases", "Neither closes spontaneously at any point after birth", "The small muscular VSD, with 50 percent closing spontaneously"], a:3, r:"ASD: less likely to close spontaneously. 50% of small muscular VSDs close spontaneously (Sec. XVIII, XIX)."},
      {q:"A neonate has a continuous harsh murmur that does not stop at S2. Which lesion is it? {MK}", lvl:3, opts:["Atrial septal defect of the secundum type", "Patent ductus arteriosus", "Ventricular septal defect of the membranous type", "Tetralogy of Fallot with severe subpulmonic stenosis"], a:1, r:"**Continuous, harsh, machinery-like murmur**, and if read in a case, automatically think of PDA {MK} (Sec. XX)."},
      {q:"Why does indomethacin close a patent ductus arteriosus?", lvl:4, opts:["It inhibits prostaglandin synthesis, removing the signal that holds it open", "It constricts the pulmonary artery, reducing flow through the duct", "It raises arterial oxygenation directly within the ductal wall", "It increases pulmonary vascular resistance across the lung bed"], a:0, r:"Prostaglandin synthesis inhibitors, indomethacin or aspirin, and decrease in Prostaglandin E2 closes the duct (Sec. XX)."},
      {q:"Why does a patent foramen ovale usually produce no murmur?", lvl:4, opts:["It is a flap valve held shut by higher left atrial pressure, so nothing flows", "It is too small for blood to pass through at any pressure", "It lies in a part of the septum where sound cannot be transmitted", "It is always accompanied by a ventricular defect that masks it"], a:0, r:"The unsealed flap opens if right-sided pressure becomes elevated, and **most of the time, there is none** {OT} (Sec. XXI)."},
      {q:"In tetralogy of Fallot, what decides whether the child is pink or blue?", lvl:4, opts:["The size of the ventricular septal defect", "The degree to which the aorta overrides the septum", "The severity of the subpulmonic stenosis", "The thickness of the right ventricular wall at birth"], a:2, r:"MILD subpulmonic stenosis gives L to R shunt, Pink TOF. SEVERE gives R to L shunt with cyanosis, Classic TOF (Sec. XXII)."},
      {q:"Why is a d-TGA infant dependent on a shunt for survival?", lvl:4, opts:["The aorta is too narrow to carry the full systemic output", "The two circulations run in parallel and need a point of mixing", "The right ventricle cannot generate systemic pressure at birth", "The pulmonary vascular resistance remains high after delivery"], a:1, r:"d-TGA plus VSD, 35%, gives a stable shunt. TGA plus PFO or PDA, 65%, closes early in life, and the first treatment is **balloon atrial septostomy** (Sec. XXIII)."},
      {q:"Why is the right ventricle hypoplastic in tricuspid atresia?", lvl:4, opts:["No blood enters it during fetal life, so it never grows", "It atrophies after birth once the shunt has closed", "It is compressed by the enlarged mitral valve apparatus", "It is replaced by fibrous tissue during morphogenesis"], a:0, r:"Complete occlusion of tricuspid valve orifice… right ventricular hypoplasia, and hypoplasia is prenatal failure of growth (Sec. XVII, XXIII)."},
      {q:"Why does only preductal coarctation give cyanosis of the lower body?", lvl:4, opts:["The lower body receives no blood at all in the preductal form", "The upper body is supplied by the pulmonary artery in that form", "The postductal form closes the duct before cyanosis can appear", "The lower body is supplied through the duct with deoxygenated blood"], a:3, r:"COA plus PDA manifests early in life, cyanosis to the lower half of the body, and preductal coarctation lies proximal to ductus arteriosus (Sec. XXIV)."},
      {q:"A hypertensive young adult has weak femoral pulses and rib notching. What is the diagnosis?", lvl:4, opts:["Postductal coarctation of the aorta", "Preductal coarctation presenting late in adult life", "Supravalvular aortic stenosis from an elastin mutation", "Takayasu arteritis affecting the descending thoracic aorta"], a:0, r:"Hypertension in upper extremities, weak pulses and hypotension in lower extremities, with collateral circulation giving rib notching, in the postductal, adult form (Sec. XXIV)."},
      {q:"Which additional valve lesion should be sought in every coarctation?", lvl:3, opts:["Tricuspid atresia, present in half of affected patients", "Pulmonary atresia with a hypoplastic right ventricle", "Papillary fibroelastoma on the aortic cusps", "Bicuspid aortic valve, present in 50 percent"], a:3, r:"50% accompanied by bicuspid aortic valve (Sec. XXIV)."},
      {q:"Why does post-stenotic dilation occur beyond a stenotic pulmonary valve?", lvl:4, opts:["Blood pools behind the obstruction and stretches the vessel", "The pulmonary artery loses its elastic lamina in congenital disease", "A high-velocity jet strikes and weakens the wall just beyond the orifice", "Collateral vessels enlarge to bypass the narrowed segment"], a:2, r:"Right ventricular hypertrophy and post-stenotic dilation of pulmonary arteries (Sec. XXV)."},
      {q:"Why does a bicuspid aortic valve become stenotic over decades?", lvl:4, opts:["The two cusps are congenitally calcified from the moment of birth", "An elastin gene mutation progressively narrows the ascending aorta", "Two cusps take abnormal stress on every beat, driving fibrosis and calcification", "The missing commissure allows blood to leak back and scar the cusps"], a:2, r:"Stenotic aortic valve equals two valve leaflets… because there are only two valve leaflets, the lumen is more narrow compared to the normal (Sec. XXV)."},
      {q:"Which three levels of aortic stenosis does the trans distinguish?", lvl:3, opts:["Preductal, ductal and postductal", "Membranous, muscular and infundibular", "Secundum, primum and sinus venosus", "Valvular, sub-valvular and supravalvular"], a:3, r:"1. Valvular… 2. Sub-valvular… 3. Supravalvular (Sec. XXV)."},
      {q:"An adult has an atrial mass causing fever and intermittent syncope. Which tumor and which mechanisms?", lvl:4, opts:["Myxoma, through IL-6 production and ball valve obstruction", "Rhabdomyoma, through glycogen accumulation and outflow obstruction", "Papillary fibroelastoma, through embolization from a valve surface", "Metastatic carcinoma, through pericardial effusion and mass effect"], a:0, r:"Myxoma causes **ball valve-like obstruction** and constitutional signs secondary to the production of IL-6 (Sec. XXVI)."},
      {q:"A valve lesion resembles a sea anemone and is resected despite being asymptomatic. Why?", lvl:3, opts:["It is a malignant tumor requiring urgent removal", "It obstructs the left ventricular outflow tract", "Papillary fibroelastoma tends to embolize", "It produces interleukin 6 and sustained fever"], a:2, r:"Usually asymptomatic. Surgical resection is recommended to prevent the possibility of embolization (Sec. XXVI)."},
      {q:"A child with seizures and skin lesions has multiple ventricular masses. Which diagnosis and gene?", lvl:4, opts:["Myxoma in Carney complex, from PPKAR1A loss of function", "Myxoma in McCune-Albright syndrome, from GNAS1 gain of function", "Angiosarcoma from amplification of the MDM2 oncogene", "Rhabdomyoma in tuberous sclerosis, from TSC1 or TSC2"], a:3, r:"Most common primary tumor in a pediatric heart. 50% due to tuberous sclerosis. Mutations in TSC1 or TSC2 (Sec. XXVI)."},
      {q:"Why are primary cardiac tumors so much rarer than cardiac metastases?", lvl:4, opts:["The heart has no lymphatic drainage to carry tumor cells away", "The constant motion of the heart prevents any tumor from implanting", "Cardiac myocytes are terminally differentiated and do not divide", "The coronary circulation washes away transformed cells too quickly"], a:2, r:"Primary cardiac tumors are uncommon, while metastases affect 5% of patients dying of cancer; myocytes are **terminally differentiated** (Sec. I, XXVI, XXVII)."},
      {q:"Which pairing of tumor and age group is correct?", lvl:3, opts:["Rhabdomyoma in adults and myxoma in children", "Papillary fibroelastoma in children and myxoma in adults", "Myxoma in adults and rhabdomyoma in children", "Angiosarcoma in children and rhabdomyoma in adults"], a:2, r:"Myxoma: most common primary tumor in an adult heart. Rhabdomyoma: most common primary tumor in a pediatric heart (Sec. XXVI)."},
      {q:"Which two findings would make you suspect a right-to-left rather than left-to-right shunt?", lvl:3, opts:["Exercise intolerance and poor feeding", "Failure to thrive and shortness of breath", "Rib notching and upper limb hypertension", "Clubbing and polycythemia"], a:3, r:"Right-to-left shunts give paradoxical embolism, polycythemia, clubbing of the fingers, hypertrophic osteoarthropathy, while left-to-right shunts give exercise intolerance, shortness of breath, poor feeding, failure to thrive (Sec. XVII)."},
      {q:"Which two lesions both depend on a patent ductus arteriosus for survival?", lvl:4, opts:["Secundum atrial septal defect and membranous ventricular septal defect", "Postductal coarctation and supravalvular aortic stenosis", "Papillary fibroelastoma and cardiac rhabdomyoma", "Pulmonary atresia and severe aortic stenosis"], a:3, r:"In pulmonary atresia **blood reaches the lungs through a PDA**, and in severe aortic stenosis the ductus arteriosus must be patent to allow blood flow to the aorta and coronary arteries (Sec. XXV)."},
      {q:"Which figure numbers are used twice in this trans?", lvl:3, opts:["Figure No. 7 and Figure No. 8", "Figure No. 21 and Figure No. 22", "Figure No. 44 and Figure No. 45", "Figure No. 14 and Figure No. 33"], a:3, r:"The trans uses **Figure No. 14** twice and **Figure No. 33** twice, and **Table No. 7** twice (Sec. I, XXIX)."},
      {q:"Which edition of Robbins and Cotran does this module cite?", lvl:1, opts:["The 10th edition from 2020, which Module 11.2 cites instead", "The 9th edition, which predates both of these modules", "No textbook at all, only the lecturer's discussion notes", "The 11th edition"], a:3, r:"References are the notes from Dr. Lea Mae Patricia L. Dizon and Robbins and Cotran Pathologic Basis of Disease, 11th edition (Sec. I, XXIX)."},
      {q:"Which pairing of hypertrophy pattern and typical cause is correct?", lvl:3, opts:["Concentric with valvular regurgitation, and eccentric with aortic stenosis", "Concentric with aortic stenosis, and eccentric with valvular regurgitation", "Concentric with aerobic exercise, and eccentric with hypertension", "Both patterns with hypertension, depending on the patient's age"], a:1, r:"Pressure-overload: most common causes hypertension, aortic stenosis. Volume-overload: valvular regurgitation, common cause (Sec. VIII)."}
    ]},
    {key:"cases", label:"Clinical Integration", items:[
      {q:"A 68 year old with long-standing hypertension is breathless on climbing stairs and must sleep on three pillows. Echo shows a thick-walled ventricle with a small cavity and an ejection fraction of 60 percent. What is the diagnosis?", lvl:4, opts:["Systolic dysfunction, HFrEF, from volume-overload eccentric hypertrophy", "Right-sided heart failure secondary to chronic lung disease", "Diastolic dysfunction, HFpEF, from pressure-overload concentric hypertrophy", "Physiologic hypertrophy from a long history of aerobic exercise"], a:2, r:"Preserved LVEF over 50% equals HFpEF, with HPN, LVH as causes and pressure overload, concentric hypertrophy (Sec. XI)."},
      {q:"The same patient's symptom of needing three pillows has a name. What is it and why does it happen?", lvl:4, opts:["Paroxysmal nocturnal dyspnea, because fluid accumulates overnight", "Exertional dyspnea, because the demand rises with activity", "Dyspnea at rest, because the disease has reached its final stage", "Orthopnea, because lying flat returns dependent blood to the chest"], a:3, r:"Orthopnea is defined as when the dyspnea that occurs in a supine position disappears when the patient sits or stands (Sec. X)."},
      {q:"A patient dies of heart failure. The lungs show alveoli filled with pink floccular material and golden-brown macrophages. Name the cells and their pigment.", lvl:4, opts:["Heart failure cells, containing hemosiderin", "Spider cells, containing glycogen that has dissolved out", "Foam cells, containing oxidized low-density lipoprotein", "Giant cells, formed by the fusion of activated macrophages"], a:0, r:"Heart failure cells are actually macrophages that engulf hemosiderin, hence they have brownish discoloration (Sec. IX)."},
      {q:"At the same autopsy the liver shows alternating red and tan areas. Which side of the heart failed, and which zone is congested?", lvl:4, opts:["The left, with congestion of the periportal zone around the triad", "The right, with congestion of the centrilobular zone around the central vein", "The right, with congestion of the periportal zone around the triad", "The left, with uniform congestion of the whole hepatic lobule"], a:1, r:"Nutmeg liver: alternating red and tan appearance… red areas affect centrilobular areas, the area of central vein, in right-sided failure (Sec. XII)."},
      {q:"A 60 year old with severe emphysema has ascites, leg edema and a pulsatile liver. What is the name for this condition? {OT}", lvl:3, opts:["Biventricular heart failure from a single shared cause", "Left-sided heart failure with secondary pulmonary congestion", "Cor pulmonale", "Constrictive pericarditis restricting diastolic filling"], a:2, r:"Individuals predisposed to right-sided heart failure, specifically those with chronic lung diseases, also known as cor pulmonale {OT} (Sec. XII)."},
      {q:"A patient is started on an ACE inhibitor and a diuretic for heart failure. Which compensatory mechanism are both aimed at?", lvl:4, opts:["Activation of RAAS with salt and water retention", "The Frank-Starling mechanism of increased contraction on stretch", "Norepinephrine release raising heart rate and contractility", "Induction of the fetal gene program in the hypertrophied myocyte"], a:0, r:"Activation of RAAS: salt and water retention, treated with salt restriction, diuretics, ACE inhibitors (Sec. VII, XIII)."},
      {q:"A newborn is pink at birth but at 4 years develops cyanosis. A murmur has been present since infancy. What has happened? {MK}", lvl:4, opts:["Tetralogy of Fallot with progressive subpulmonic stenosis", "Eisenmenger syndrome, with reversal of a left-to-right shunt", "Spontaneous closure of a small muscular ventricular septal defect", "Development of cor pulmonale from recurrent chest infection"], a:1, r:"Eisenmenger syndrome happens when a left-to-right shunt is converted to a right-to-left shunt… the patient will suddenly manifest with cyanosis {MK} (Sec. XVII)."},
      {q:"An adult is found to have a murmur and a fixed opening near the centre of the atrial septum. Which type is it, and how common?", lvl:3, opts:["Secundum, 90 percent of atrial septal defects", "Primum, 5 percent, adjacent to the atrioventricular valves", "Sinus venosus, 5 percent, near the superior vena cava", "Membranous, 90 percent, which is a ventricular defect"], a:0, r:"Secundum, 90%, most common, near the center of the atrial septum, any size (Sec. XVIII)."},
      {q:"Why is closure recommended for that patient even though she is comfortable?", lvl:4, opts:["To preempt heart failure, paradoxical embolization and pulmonary vascular disease", "Because the defect will enlarge progressively if it is left alone", "Because the murmur itself places strain on the pulmonary valve", "Because spontaneous closure in adulthood would cause an embolus"], a:0, r:"Surgical or intravascular closure, to preempt HF, avoid paradoxical embolization, irreversible pulmonary vascular disease (Sec. XVIII)."},
      {q:"A specimen shows a defect in a thick muscular wall below the valve plane. Atrial or ventricular?", lvl:3, opts:["Atrial, because atrial defects are always larger", "Ventricular, because atrial defects never lie below the valve plane", "Ventricular, because the ventricular wall is thick", "Impossible to tell without knowing the patient's age"], a:2, r:"Mas obvious na nasa ventricle ka kasi mas thick yung wall (Sec. XIX)."},
      {q:"A 2 day old infant has a continuous harsh murmur. Which drug would be given, and why does it work? {MK}", lvl:4, opts:["Prostaglandin E2, because it holds the ductus arteriosus open", "A diuretic, because it reduces the volume crossing the duct", "An ACE inhibitor, because it lowers the systemic pressure", "Indomethacin, because inhibiting prostaglandin synthesis closes the duct"], a:3, r:"**Continuous, harsh, machinery-like murmur** {MK} of PDA, treated with prostaglandin synthesis inhibitors, indomethacin or aspirin (Sec. XX)."},
      {q:"An adult with a pulmonary embolus suddenly develops a right hemiparesis. What has happened?", lvl:4, opts:["The pulmonary embolus fragmented in the lung and travelled onward through the pulmonary veins to the cerebral circulation", "Raised right atrial pressure opened a patent foramen ovale, giving paradoxical embolism", "The embolus arose in the left atrium from an unsuspected myxoma sitting at the region of the fossa ovalis", "The patient developed cor pulmonale with cerebral hypoperfusion"], a:1, r:"If right atrial pressure increases with pulmonary hypertension, acutely with pulmonary embolus, the foramen may open and even allow a thromboembolus… to go from right to left {BK} (Sec. XXI)."},
      {q:"A cyanotic infant has a boot-shaped heart on X-ray. Name the four components of the lesion.", lvl:4, opts:["ASD, pulmonary stenosis, overriding aorta, left ventricular hypertrophy", "VSD, subpulmonic stenosis, overriding aorta, right ventricular hypertrophy", "VSD, aortic stenosis, overriding pulmonary artery, left hypertrophy", "VSD, tricuspid atresia, overriding aorta, right ventricular hypoplasia"], a:1, r:"Tetralogy of Fallot: 1. Ventricular septal defect. 2. Subpulmonic stenosis. 3. Overriding aorta. 4. Right ventricular hypertrophy, giving a **boot-shaped heart** (Sec. XXII)."},
      {q:"A second infant has the same four anatomic features but is pink. What explains the difference?", lvl:4, opts:["The ventricular septal defect is smaller in this infant", "The aorta overrides the septum to a lesser degree", "The subpulmonic stenosis is mild, so the shunt runs left to right", "The right ventricular hypertrophy has not yet developed"], a:2, r:"MILD subpulmonic stenosis gives L to R shunt equals Pink TOF (Sec. XXII)."},
      {q:"A neonate with d-TGA is stable because of a large ventricular septal defect. Why does that help?", lvl:4, opts:["The defect reduces the pressure load on the right ventricle", "The two parallel circulations need a point of mixing to survive", "The defect allows the aorta to return to the left ventricle", "The defect prevents the ductus arteriosus from closing"], a:1, r:"d-TGA plus VSD, 35%, gives a stable shunt, and the first treatment is **balloon atrial septostomy** to create mixing (Sec. XXIII)."},
      {q:"Another neonate has levo-TGA and is asymptomatic. What will eventually go wrong?", lvl:4, opts:["The two circulations separate and cyanosis appears abruptly", "The morphologic right ventricle hypertrophies and fails under systemic work", "The atrial septum closes and the shunt is lost", "The pulmonary valve becomes atretic over the first years"], a:1, r:"l-TGA is asymptomatic but may result in hypertrophy of morphologic RV, leading to heart failure (Sec. XXIII)."},
      {q:"A cyanotic newborn has a solid wall where the tricuspid valve should be. What else would you expect to find?", lvl:4, opts:["A smaller than normal mitral valve and a hypertrophied right ventricle", "An overriding aorta with subpulmonic infundibular stenosis", "A discrete ridge-like infolding of the aorta beyond the arch", "A larger than normal mitral valve and a hypoplastic right ventricle"], a:3, r:"The mitral valve is larger than normal. Right ventricular hypoplasia (Sec. XXIII)."},
      {q:"A 25 year old has blood pressure 170 over 100 in the arms, 110 over 70 in the legs, and notched ribs. Which type of coarctation?", lvl:4, opts:["Postductal, the more common adult type", "Preductal, the infantile type with lower body cyanosis", "Supravalvular aortic stenosis from an elastin mutation", "Takayasu arteritis affecting the aortic arch branches"], a:0, r:"Postductal, adult: more common, giving hypertension in upper extremities, weak pulses and hypotension in lower extremities with **rib notching** (Sec. XXIV)."},
      {q:"An infant with coarctation and a patent duct has pink arms and blue legs. Which type, and why?", lvl:4, opts:["Postductal, because the collaterals carry deoxygenated blood", "Preductal, because the arms are supplied through the duct", "Postductal, because the duct supplies the upper body only", "Preductal, because the lower body is supplied by the duct with blue blood"], a:3, r:"COA plus PDA manifests early in life, cyanosis to the lower half of the body, and preductal coarctation equals proximal to ductus arteriosus (Sec. XXIV)."},
      {q:"A gross aorta shows a ridge-like narrowing with yellow intimal plaque just beyond it. Why does the plaque form there? {OT}", lvl:4, opts:["Turbulent blood flow at the constricted portion", "Immune complex deposition at the narrowed segment", "Loss of the vasa vasorum in the coarcted wall", "Direct extension of tumor along the aortic intima"], a:0, r:"The constricted portions are prone to atherosclerosis due to the turbulent blood flow, and the answer to the trans's own question is **postductal coarctation** {OT} (Sec. XXIV)."},
      {q:"A neonate has pulmonary atresia. How does any blood reach the lungs, and what is the state of the right ventricle?", lvl:4, opts:["Through an atrial septal defect, with a hypertrophied right ventricle", "Through a patent ductus arteriosus, with a hypoplastic right ventricle", "Through bronchial collaterals, with a dilated right ventricle", "Through the coronary sinus, with a normal right ventricle"], a:1, r:"Atretic valve gives a hypoplastic RV and ASD… blood reaches the lungs through a PDA (Sec. XXV)."},
      {q:"A young adult dies suddenly during exertion. The aortic valve has two cusps and two commissures, and the left ventricle is thick. Explain the sequence.", lvl:4, opts:["Bicuspid valve, regurgitation, volume hypertrophy, then dilation", "Supravalvular stenosis from elastin mutation, then aortic rupture", "Bicuspid valve, stenosis, pressure hypertrophy, then sudden cardiac death", "Coarctation with collaterals, then rupture of an intercostal vessel"], a:2, r:"Stenotic aortic valve equals two valve leaflets… abnormal and stenotic equals two commissures, giving LVH, pressure hypertrophy… risk of sudden cardiac death (Sec. XXV)."},
      {q:"A 55 year old has intermittent syncope that changes with posture, plus fever and a raised ESR. Echo shows a mobile left atrial mass. Diagnosis and site of origin?", lvl:4, opts:["Papillary fibroelastoma arising on the mitral valve surface", "Rhabdomyoma arising within the ventricular septum", "Metastatic carcinoma seeded on the epicardial surface", "Myxoma arising at the fossa ovalis"], a:3, r:"Myxoma… 90% arise in the atria, LEFT more than right. Fossa ovalis: favored site of origin, with **ball valve-like obstruction** and **IL-6** fever (Sec. XXVI)."},
      {q:"That tumor is excised. What should the patient be told about the outcome?", lvl:3, opts:["The tumor always recurs regardless of how completely it is excised", "The tumor will regress spontaneously, so excision was unnecessary", "The tumor is malignant and will metastasize within the first year", "Excision is curative, but incomplete excision may recur in months or years"], a:3, r:"Excision of myxomas is curative… if it is improperly or incompletely excised, it may recur within months or years (Sec. XXVI)."},
      {q:"A 1 year old with tuberous sclerosis has multiple ventricular masses on echo. What should be advised?", lvl:4, opts:["They may regress spontaneously; excise only for outflow obstruction or refractory arrhythmia", "They should be excised immediately at diagnosis, since masses of this kind never regress on their own at any age", "They are malignant tumors of the myocardium and require systemic chemotherapy without any further delay", "They are metastases and the primary tumor must be sought"], a:0, r:"Rhabdomyoma **may regress spontaneously**, and excision may be performed for left ventricular outflow tract obstruction or any refractory arrhythmia (Sec. XXVI)."},
      {q:"Histology from those masses shows large pale cells with thin cytoplasmic strands. What are they called, and why do they look like that?", lvl:4, opts:["Heart failure cells, because engulfed hemosiderin fills the cytoplasm", "Spider cells, because dissolved glycogen leaves strands crossing a cleared cytoplasm", "Foam cells, because lipid droplets fill the cytoplasmic space", "Giant cells, because several macrophages have fused together"], a:1, r:"Clearing due to presence of glycogen. Spider cells can be observed on HPO. Have thin strands of cytoplasm (Sec. XXVI)."},
      {q:"A patient dying of lung cancer has small nodules over the epicardial surface. What are they, and by what route did they arrive?", lvl:4, opts:["Metastases, by direct venous extension from the kidney", "Metastases, by retrograde lymphatic extension", "Primary angiosarcoma from MDM2 oncogene amplification", "Lambl excrescences, a degenerative change of the valve edges"], a:1, r:"Nodules represent metastatic tumor, and retrograde lymphatic extension: intrathoracic tumors (Sec. XXVII)."},
      {q:"A renal cell carcinoma reaches the right atrium. Which route did it use?", lvl:3, opts:["Retrograde lymphatic extension from an intrathoracic source", "Arterial embolization through the coronary circulation", "Direct venous extension", "Transdiaphragmatic spread from the peritoneal cavity"], a:2, r:"**Direct venous extension: kidney or liver** (Sec. XXVII)."},
      {q:"A hypertensive patient's heart weighs far more than normal yet the wall looks thin. How is this explained?", lvl:4, opts:["Volume overload has added sarcomeres in series, dilating the chamber", "Pressure overload has added sarcomeres in parallel, thickening the wall", "The heart has undergone degenerative attrition with myocyte loss", "Transthyretin amyloid has replaced the muscle of the ventricular wall"], a:0, r:"Volume-overload: new sarcomeres in series, ventricular dilation. Wall thickness may be increased, normal, or decreased. Heart weight: best measure of hypertrophy in dilated hearts (Sec. VIII)."},
      {q:"An infant born to a mother with gestational diabetes has a cardiac defect. Into which etiologic group does this fall?", lvl:3, opts:["Environmental exposures", "Nutritional factors, alongside folate deficiency in early pregnancy", "Genetic factors, the best established group of causes", "Idiopathic, since 90 percent of causes are unknown"], a:0, r:"Environmental exposures: congenital rubella infection, teratogens, gestational diabetes (Sec. XV)."}
    ]}
  ],
  match: [
    {key:"m1", label:"Match the conduction structure to its description", pairs:[
      ["Pacemaker at the junction of the right atrial appendage and the superior vena cava","SA node"],
      ["Gatekeeper on the right atrial side of the interatrial septum","AV node"],
      ["Connects the right atrium to the ventricular septum","Bundle of His"],
      ["Arborize to stimulate their respective ventricles","Bundle branches"],
      ["The terminal network reached by arborization","Purkinje fibers"]
    ]},
    {key:"m2", label:"Match the hypertrophy pattern to its feature", pairs:[
      ["New sarcomeres in parallel, giving concentric wall thickening","Pressure overload"],
      ["New sarcomeres in series, giving ventricular dilation","Volume overload"],
      ["Increased capillary density with decreased heart rate and blood pressure","Physiologic hypertrophy"],
      ["Best measure of hypertrophy in a dilated heart","Heart weight"],
      ["Most common causes of concentric thickening","Hypertension and aortic stenosis"]
    ]},
    {key:"m3", label:"Match the failure pattern to its ejection fraction", pairs:[
      ["Under 40 percent, from failure of contraction","HFrEF"],
      ["Over 50 percent, from failure of relaxation","HFpEF"],
      ["50 to 70 percent","Normal ejection fraction"],
      ["Decreased cardiac output and tissue perfusion","Forward failure"],
      ["Pooling of blood in the veins","Backward failure"]
    ]},
    {key:"m4", label:"Match the congenital lesion to its hallmark", pairs:[
      ["Continuous, harsh, machinery-like murmur","Patent ductus arteriosus"],
      ["Boot-shaped heart from right ventricular hypertrophy","Tetralogy of Fallot"],
      ["Rib notching from collateral circulation","Coarctation of the aorta"],
      ["Secundum type in 90 percent, near the centre of the septum","Atrial septal defect"],
      ["Membranous type in 90 percent, measuring 2 to 3 centimetres","Ventricular septal defect"]
    ]},
    {key:"m5", label:"Match the gene to its disease", pairs:[
      ["Deleted at 22q11.2 with the TBX1 transcription factor","DiGeorge syndrome"],
      ["Mutation giving a bicuspid aortic valve","NOTCH1"],
      ["Mutations giving tetralogy of Fallot","JAG1 and NOTCH2"],
      ["Mutation giving valvular defects and aortic aneurysms","Fibrillin, in Marfan syndrome"],
      ["Mutation giving supravalvular aortic stenosis","Elastin gene"]
    ]},
    {key:"m6", label:"Match the cardiac tumor to its key fact", pairs:[
      ["Most common primary tumor of the adult heart, favouring the fossa ovalis","Myxoma"],
      ["Most common primary tumor of the pediatric heart, with spider cells","Rhabdomyoma"],
      ["Sea-anemone-shaped tumor, over 80 percent on valves","Papillary fibroelastoma"],
      ["Gain of function in GNAS1","McCune-Albright syndrome"],
      ["Loss of function in PPKAR1A","Carney complex"]
    ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m12.1", value:{title:"M12.1 Summary Tables", tables:[
  {title:"The heart at a glance", caption:"Structure, numbers and specializations.", head:["Item","Detail"], rows:[
    ["Output","More than 7,500 litres of blood each day"],
    ["Development","First fully functional organ system, at around 8 weeks age of gestation"],
    ["Weight","Approximately 0.4 to 0.5 percent of total body weight, varying with body habitus"],
    ["Myocyte biology","Terminally differentiated, so injured cells cannot readily replicate. Myocardial stem cells are few and have very limited replicative potential after neonatal life"],
    ["Histology","Myocytes arranged longitudinally, nuclei centrally located, intercalated discs visible between cells"],
    ["Energy","Oxidative phosphorylation, hence a high density of mitochondria and vulnerability to ischemia"],
    ["Capillary ratio","Three capillaries per cardiac myocyte"],
    ["Blood supply sequence","Epicardial coronary arteries, intramural arteries, arterioles, capillaries"],
    ["Collaterals","Intercoronary anastomoses, which may provide an alternative supply but may not be sufficient"]
  ]},
  {title:"The valves", caption:"Two types, their dependencies and two biological facts.", head:["Item","Detail"], rows:[
    ["Semilunar valves","Pulmonary and aortic. Depend on the integrity and coordinated movements of the cuspal attachments"],
    ["Atrioventricular valves","Mitral and tricuspid. Depend on the leaflets, tendinous cords and papillary muscles of the ventricular wall"],
    ["Blood supply","Scant, and the valves are mainly nourished by diffusion"],
    ["Antigens","No ABO or histocompatibility antigens, so cryopreserved valvular tissue needs no crossmatching"]
  ]},
  {title:"The conduction system", caption:"Each structure with its position and role.", head:["Structure","Position and role"], rows:[
    ["SA node","Junction of the right atrial appendage and the superior vena cava. Depolarizes fastest at 60 to 100 beats per minute, making it the dominant pacemaker"],
    ["AV node","Interatrial septum on the right atrial side. The gatekeeper ensuring the atria contract before the ventricles"],
    ["Bundle of His","Also the AV bundle. Connects the right atrium to the ventricular septum"],
    ["Bundle branches","Right and left, stimulating their ventricles through arborization into the Purkinje network"]
  ]},
  {title:"Changes in the aging heart", caption:"Table No. 1, with the consequence of each change.", head:["Change","Detail and consequence"], rows:[
    ["Chambers","Increased left atrial cavity size, decreased left ventricular cavity size, sigmoid-shaped ventricular septum"],
    ["Degenerative attrition","Cardiac myocytes decrease in number"],
    ["Connective tissue","Increases, giving fibrosis, which makes the heart less compliant and more resistant to filling"],
    ["Amyloid","Extracellular transthyretin stiffens the heart and decreases diastolic filling"],
    ["Valves","Valvular changes are a major cause of ischemic heart diseases"]
  ]},
  {title:"The six mechanisms of cardiac dysfunction", caption:"Overview of cardiac pathophysiology.", head:["Mechanism","What goes wrong"], rows:[
    ["Pump failure","The most common type. The cardiac muscles contract weakly, which is systolic dysfunction"],
    ["Obstruction to flow","Lesions that prevent valve opening or cause increased ventricular chamber pressure"],
    ["Regurgitant flow","Backflow of blood, so unidirectional flow is not maintained, giving increased volume workload"],
    ["Shunted flow","Blood diverted inappropriately, giving pressure and volume overload, as in congenital heart disease"],
    ["Disorders of conduction","Uncoordinated impulses or blocked pathways, giving arrhythmias and eventually death"],
    ["Rupture","Loss of circulatory continuity with massive blood loss, hypotensive shock and death"]
  ]},
  {title:"Adaptive mechanisms of the heart", caption:"The three groups and what each achieves.", head:["Mechanism","Effect"], rows:[
    ["Frank-Starling","Increased filling volumes dilate the heart, stretch the myocytes, increase actin-myosin cross-bridge formation and so increase systolic contraction"],
    ["Norepinephrine","Increased heart rate and increased contractility"],
    ["RAAS activation","Salt and water retention"],
    ["ANP release","Counteracts RAAS, causing diuresis"],
    ["Cardiac hypertrophy","Compensatory response to increased mechanical work"],
    ["Ventricular remodeling","Collective molecular structural changes adapting the heart to pressure or volume overload"]
  ]},
  {title:"Pressure-overload against volume-overload hypertrophy", caption:"Where the sarcomeres go and what shape results.", head:["Feature","Pressure overload","Volume overload"], rows:[
    ["New sarcomeres","In parallel to the long axes of cells","In series with existing sarcomeres"],
    ["Effect on the chamber","Concentric increase in wall thickness","Ventricular dilation"],
    ["Wall thickness","Increased","May be increased, normal or decreased"],
    ["Most common causes","Hypertension, aortic stenosis","Valvular regurgitation"],
    ["Best measure","Wall thickness","Heart weight, which is best in dilated hearts"],
    ["Associated dysfunction","Diastolic, HFpEF","Systolic, HFrEF"]
  ]},
  {title:"The molecular accompaniments of hypertrophy", caption:"What the stressed myocyte switches on.", head:["Item","Detail"], rows:[
    ["Fibrosis","Resistance to diastolic filling, so the heart is not compliant"],
    ["Immediate-early genes","FOS, JUN, MYC, EGR1"],
    ["Fetal gene program","Fetal forms of myosin, natriuretic peptides, collagen"],
    ["Key limitation","Myocyte hypertrophy is not matched by an increase in capillary density, so oxygen demand outstrips supply and ischemia-related decompensation leads to heart failure"],
    ["Key qualifier","Degree of anatomic abnormality does not equal severity of dysfunction"],
    ["Physiologic hypertrophy","Aerobic exercise, volume-overload hypertrophy with increased capillary density, decreased heart rate and blood pressure"]
  ]},
  {title:"Left-sided against right-sided heart failure", caption:"Where the blood backs up and what it does there.", head:["Feature","Left-sided","Right-sided"], rows:[
    ["Blood backs up into","The lungs, remembered as L to L","The body, remembered as R equals rest of the body"],
    ["Most common cause","Ischemic heart disease, then hypertension, aortic and mitral valvular disease, primary myocardial disease","Left-sided heart failure"],
    ["Organ findings","Pulmonary edema with floccular pink material, pulmonary congestion with engorged alveolar capillaries, heart failure cells which are hemosiderin-laden macrophages","Hepatomegaly with nutmeg liver, renal failure, peripheral and sacral edema, ascites, pleural and pericardial effusion"],
    ["Symptoms","Pulmonary congestion, exertional dyspnea, orthopnea, paroxysmal nocturnal dyspnea, dyspnea at rest, tachycardia with S3 and S4, cardiomegaly on X-ray, atrial fibrillation","Systemic venous congestion with fluid accumulation throughout the body"],
    ["Other organs","Kidney with reduced perfusion and RAAS activation; brain with hypoperfusion giving encephalopathy, stupor and coma","Liver with impaired drainage and hepatic venous congestion"],
    ["Independent cause","Ischemic and hypertensive heart disease","Cor pulmonale from chronic lung disease, primary pulmonary hypertension, recurrent pulmonary thromboembolism, pulmonary vessel constriction"]
  ]},
  {title:"Systolic against diastolic dysfunction", caption:"Table No. 2 reproduced.", head:["Feature","Systolic","Diastolic"], rows:[
    ["Phase","Contraction","Relaxation"],
    ["Defect","Progressive deterioration of myocardial contractile function, which is pump failure","Inability of the chamber to expand and fill sufficiently, the ventricle being stiff and unable to relax"],
    ["Ejection fraction","Under 40 percent, HFrEF. Normal is 50 to 70 percent","Over 50 percent, HFpEF"],
    ["Causes","Ischemic injury, hypertension, valvular disease, ventricular dilation","Hypertension, left ventricular hypertrophy, myocardial fibrosis, constrictive pericarditis, amyloid deposition"],
    ["Patient","Not specified","Older and female, with obesity and type II diabetes mellitus"],
    ["Overload","Volume overload, eccentric hypertrophy","Pressure overload, concentric hypertrophy"]
  ]},
  {title:"Diagnosis and treatment of heart failure", caption:"Everything the trans lists.", head:["Stage","Items"], rows:[
    ["Diagnosis","History and physical examination. Serum B-type natriuretic factor, which indicates the extent of chronic heart failure. 2D-echo for ejection fraction, wall motion, valvular function and possible mural thrombosis"],
    ["Treatment","Correct the underlying cause. Salt restriction. Diuretics, positive inotropes, ACE inhibitors. Cardiac resynchronization therapy. Mechanical ventricular assist device"]
  ]},
  {title:"Congenital heart disease: categories and causes", caption:"Definition, categories, incidence and etiology.", head:["Item","Detail"], rows:[
    ["Definition","Abnormalities of the heart or great vessels present at birth, from faulty embryogenesis at 3 to 8 weeks age of gestation"],
    ["Categories","Septal defects, stenotic lesions, outflow tract anomalies"],
    ["Incidence","Small muscular VSD or ASD in 5 percent of live births. Bicuspid aortic valve in 1 to 2 percent beyond infancy. More serious defects in 1 percent worldwide"],
    ["Environmental causes","Congenital rubella infection, teratogens, gestational diabetes"],
    ["Nutritional","Folate supplementation during early pregnancy reduces incidence"],
    ["Genetic","Best established causes but a minority of cases. In 90 percent of infants the cause is unknown"],
    ["Pathways","WNT, Hedgehog, VEGF, TGF-beta, bone morphogenic protein, fibroblast growth factor, Notch"]
  ]},
  {title:"Genetic causes of congenital heart disease", caption:"Each with its gene and its lesion.", head:["Cause","Genetic basis","Cardiac lesion"], rows:[
    ["Trisomy 21, Down syndrome","Trisomy of chromosome 21","Most common known genetic cause"],
    ["DiGeorge syndrome","Deletion of 22q11.2, TBX1 transcription factor","Outflow tract anomalies"],
    ["Notch pathway","NOTCH1","Bicuspid aortic valve"],
    ["Notch pathway","JAG1 and NOTCH2","Tetralogy of Fallot"],
    ["Marfan syndrome","Fibrillin mutation","Valvular defects and aortic aneurysms"],
    ["Supravalvular aortic stenosis","Elastin gene mutation","Thickening and constriction of the ascending aorta"]
  ]},
  {title:"Frequencies of congenital cardiac malformations", caption:"Table No. 3, the six most frequent.", head:["Malformation","Per million live births","Percent"], rows:[
    ["Ventricular septal defect","4,482","42"],
    ["Atrial septal defect","1,043","10"],
    ["Pulmonary stenosis","836","8"],
    ["Patent ductus arteriosus","781","7"],
    ["Tetralogy of Fallot","577","5"],
    ["Coarctation of the aorta","492","5"]
  ]},
  {title:"Shunts and obstructions", caption:"Definitions and the consequences of each direction.", head:["Item","Detail"], rows:[
    ["Shunt","Abnormal communication between chambers or blood vessels"],
    ["Obstruction","Abnormal narrowing of chambers, valves or blood vessels"],
    ["Right-to-left shunt","Blood from the right side flows into the left, giving hypoxemia and cyanosis, so the baby is bluish at birth. All start with the letter T, and the most common is tetralogy of Fallot"],
    ["Consequences of right-to-left","Paradoxical embolism, polycythemia, clubbing of the fingers, hypertrophic osteoarthropathy"],
    ["Left-to-right shunt","Increases pulmonary blood flow without initial cyanosis, is asymptomatic at birth and is more common. The most common is ventricular septal defect"],
    ["Signs of left-to-right","Exercise intolerance, shortness of breath, poor feeding, failure to thrive"],
    ["Eisenmenger syndrome","Conversion of a left-to-right shunt into a right-to-left shunt, with sudden cyanosis"],
    ["Atresia","Failure of development giving complete obstruction"],
    ["Hypoplasia against atrophy","Hypoplasia occurs before birth; atrophy occurs after birth"]
  ]},
  {title:"Atrial septal defect against ventricular septal defect", caption:"Tables No. 4 and No. 5 side by side.", head:["Feature","Atrial septal defect","Ventricular septal defect"], rows:[
    ["Defect","Abnormal, fixed openings in the atrial septum","Incomplete closure of the ventricular septum"],
    ["Most common type","Secundum, 90 percent, near the centre of the atrial septum, any size","Membranous or perimembranous, 90 percent, 2 to 3 centimetres"],
    ["Other types","Primum 5 percent adjacent to AV valves with AV valve abnormality with or without VSD; sinus venosus 5 percent near the SVC with anomalous pulmonary venous return","Infundibular 10 percent, below the pulmonary valve or within the muscular septum"],
    ["Clinical","Asymptomatic until adulthood, less likely to close spontaneously, murmur from excessive flow through the pulmonary valve","Mainly asymptomatic. Symptomatic defects go with other anomalies such as tetralogy of Fallot in 70 to 80 percent. Isolated defects detected only in adulthood. Large defects present at birth with early right ventricular hypertrophy and pulmonary hypertension. 50 percent of small muscular defects close spontaneously"],
    ["Treatment","Surgical or intravascular closure to preempt heart failure, paradoxical embolization and irreversible pulmonary vascular disease","Early correction for large defects to prevent irreversible obstructive pulmonary vascular disease"]
  ]},
  {title:"Patent ductus arteriosus and patent foramen ovale", caption:"Tables No. 6 and the PFO table.", head:["Feature","Patent ductus arteriosus","Patent foramen ovale"], rows:[
    ["Normal anatomy","Arises from the pulmonary artery and joins the aorta distal to the left subclavian artery. Permits flow from pulmonary artery to aorta in utero and closes functionally within 1 to 2 days of birth","The foramen closes permanently in 80 percent of people by 2 years of age"],
    ["Defect","Delay or absence of ductal closure in infants with hypoxia","Present 20 percent of the time. The unsealed flap opens if right-sided pressure becomes elevated"],
    ["Clinical","Continuous, harsh, machinery-like murmur. Asymptomatic at birth. Large shunts give obstructive pulmonary artery changes and reversal of flow","Sustained pulmonary hypertension or transient rises in right-sided pressure from straining, coughing or sneezing give brief right-to-left shunting. Most of the time there is none"],
    ["Treatment","Close early in life. Prostaglandin synthesis inhibitors, indomethacin or aspirin. Percutaneous or surgical intervention","Not specified in the trans"],
    ["Closure physiology","Increased arterial oxygenation, decreased pulmonary vascular resistance, decreased prostaglandin E2. The obliterated duct is the ligamentum arteriosum","Left atrial pressure normally keeps the flap closed"]
  ]},
  {title:"The right-to-left lesions", caption:"Tetralogy of Fallot, transposition and tricuspid atresia.", head:["Feature","Tetralogy of Fallot","Transposition of the great arteries","Tricuspid atresia"], rows:[
    ["Defect","Ventricular septal defect, subpulmonic stenosis narrowing the infundibulum and obstructing the right ventricular outflow tract, overriding aorta, right ventricular hypertrophy","Ventriculoarterial discordance, with the major arteries connected to the wrong ventricles","Complete occlusion of the tricuspid valve orifice"],
    ["Morphology","Boot-shaped heart from marked right ventricular hypertrophy","d-TGA has the aorta from the right ventricle and the pulmonary artery from the left. l-TGA is congenitally corrected, with both atrioventricular and ventriculoarterial discordance, and is more compatible with life","Mitral valve larger than normal, right ventricular hypoplasia, circulation maintained through an interatrial communication"],
    ["Clinical","Mild subpulmonic stenosis gives a left-to-right shunt and Pink TOF. Severe gives a right-to-left shunt with cyanosis and Classic TOF","d-TGA with VSD in 35 percent gives a stable shunt. TGA with PFO or PDA in 65 percent closes early in life. l-TGA is asymptomatic but the morphologic right ventricle may hypertrophy and fail","Cyanosis at birth with early mortality"],
    ["Treatment","Complete surgical repair, complicated if there is pulmonary atresia and dilated bronchial arteries","Balloon atrial septostomy and surgical correction repositioning the vessels","Not specified in the trans"]
  ]},
  {title:"The obstructive lesions", caption:"Tables No. 9, 10 and 11 together.", head:["Lesion","Detail"], rows:[
    ["Coarctation, preductal or infantile","Tubular hypoplasia of the aortic branch proximal to a patent ductus arteriosus, with circumferential narrowing between the left subclavian artery and the ductus. Symptomatic in early childhood with right ventricular hypertrophy"],
    ["Coarctation, postductal or adult","More common. Discrete ridge-like infolding of the aorta opposite the closed ductus, distal to the arch vessels, with left ventricular hypertrophy. 50 percent have a bicuspid aortic valve"],
    ["Coarctation clinical","With a patent duct, cyanosis of the lower half of the body early in life. Without one, mostly asymptomatic, with upper limb hypertension, weak pulses and hypotension in the lower limbs, claudication and coldness, and rib notching from collateral circulation"],
    ["Coarctation treatment","Surgical or catheter-based intervention to occlude the patent ductus. Resection with end-to-end anastomosis, or a prosthetic graft"],
    ["Pulmonary stenosis and atresia","Obstruction at the pulmonary valve. An atretic valve means no communication between the right ventricle and lungs. Gives right ventricular hypertrophy with post-stenotic dilation, or a hypoplastic right ventricle with an ASD, and blood reaches the lungs through a patent ductus. Mild stenosis is asymptomatic and compatible with long life"],
    ["Aortic stenosis and atresia","Obstruction at the aortic valve, isolated in 80 percent. Valvular with hypoplastic, dysplastic or abnormally numbered cusps; sub-valvular with a fibrous collar below the cusps; supravalvular from elastin gene mutations. Severe disease gives hypoplasia of the left ventricle and ascending aorta, and the duct must stay patent. Left ventricular pressure hypertrophy risks sudden cardiac death"],
    ["Valve commissures","A normal aortic valve has three leaflets and three commissures; a stenotic one has two of each with a narrower lumen"]
  ]},
  {title:"Primary cardiac tumors", caption:"The three named tumors, with the frequency order and the malignant group.", head:["Item","Detail"], rows:[
    ["General","Uncommon, and most are benign. In decreasing order of frequency: myxoma, fibroma, lipoma, papillary fibroelastoma, rhabdomyosarcoma"],
    ["Malignant","Rare. Angiosarcoma or undifferentiated sarcoma secondary to MDM2 oncogene amplification"],
    ["Myxoma","Most common primary tumor of the adult heart, from primitive multipotent mesenchymal cells. 90 percent in the atria, left more than right, favouring the fossa ovalis. Associated with McCune-Albright syndrome through GNAS1 gain of function and Carney complex through PPKAR1A loss of function. Causes ball valve-like obstruction, embolization of gelatinous myxoid contents, and fever and malaise from interleukin 6. Excision is curative but incomplete excision recurs within months or years"],
    ["Papillary fibroelastoma","Sea-anemone-shaped endocardial tumor, usually incidental, with a tendency to embolize. Resembles smaller Lambl excrescences. Over 80 percent on valves, specifically the ventricular surfaces of semilunar valves and the atrial surfaces of atrioventricular valves. Usually asymptomatic, and resected to prevent embolization"],
    ["Rhabdomyoma","Most common primary tumor of the pediatric heart. 50 percent sporadic and 50 percent from tuberous sclerosis through TSC1 or TSC2, encoding hamartin and tuberin, which gives the mechanism for myocyte overgrowth. A hamartoma that may regress spontaneously. May obstruct a valve orifice or chamber, causing sudden cardiac death. Excised for left ventricular outflow tract obstruction or refractory arrhythmia. Shows bizarre enlarged cells, glycogen clearing and spider cells with thin strands of cytoplasm"],
    ["Metastatic neoplasms","5 percent of patients dying of cancer. Lung and breast cancers, melanoma, leukemia, lymphoma. Spread by retrograde lymphatic extension from intrathoracic tumors or direct venous extension from kidney or liver. Epicardial nodules represent metastatic tumor. Manifest as pericardial effusion or mass effect restricting cardiac filling, and myocardial masses that are clinically silent or non-specific"]
  ]},
  {title:"Numbers to remember", caption:"Every figure quoted in this module.", head:["Number","What it refers to"], rows:[
    ["7,500 litres","Blood pumped by the heart each day"],
    ["8 weeks age of gestation","When the heart becomes the first fully functional organ system"],
    ["0.4 to 0.5 percent","Heart weight as a share of total body weight"],
    ["60 to 100 beats per minute","Rate of depolarization of the SA node"],
    ["3 capillaries","Number supplying each cardiac myocyte"],
    ["Under 40 percent","Left ventricular ejection fraction defining HFrEF"],
    ["50 to 70 percent","Normal left ventricular ejection fraction"],
    ["Over 50 percent","Left ventricular ejection fraction defining HFpEF"],
    ["3 to 8 weeks age of gestation","When the faulty embryogenesis of congenital heart disease occurs"],
    ["5 percent of live births","Small muscular ventricular or atrial septal defects"],
    ["1 to 2 percent","Bicuspid aortic valve beyond infancy"],
    ["1 percent worldwide","More serious congenital defects"],
    ["42 percent","Share of ventricular septal defect among malformations"],
    ["10 percent","Share of atrial septal defect among malformations"],
    ["90 percent","Infants with congenital heart disease whose cause is unknown; also secundum among ASDs, membranous among VSDs, and myxomas arising in the atria"],
    ["Day 20 and day 50","Beating heart tube, and the completed four-chambered heart"],
    ["70 to 80 percent","Symptomatic ventricular septal defects with other anomalies such as tetralogy of Fallot"],
    ["50 percent","Small muscular ventricular septal defects closing spontaneously; also coarctations with a bicuspid aortic valve; also rhabdomyomas from tuberous sclerosis"],
    ["1 to 2 days","Functional closure of the ductus arteriosus after birth"],
    ["80 percent by 2 years","Permanent closure of the foramen ovale"],
    ["20 percent","Frequency of patent foramen ovale"],
    ["35 and 65 percent","d-TGA with a ventricular septal defect, and TGA with a patent foramen ovale or patent ductus"],
    ["80 percent","Aortic stenosis occurring as an isolated lesion; also papillary fibroelastomas located on valves"],
    ["5 percent","Patients dying of cancer with cardiac metastases"]
  ]},
  {title:"Commonly confused", caption:"Pairs that are easy to swap.", head:["Pair","How to tell them apart"], rows:[
    ["Systolic against diastolic dysfunction","Systolic is failure of contraction with ejection fraction under 40 percent, from volume overload and eccentric hypertrophy. Diastolic is failure of relaxation with ejection fraction over 50 percent, from pressure overload and concentric hypertrophy"],
    ["Pressure against volume overload","Pressure adds sarcomeres in parallel giving concentric thickening, from hypertension and aortic stenosis. Volume adds them in series giving dilation, from valvular regurgitation"],
    ["Left against right heart failure","Left backs blood into the lungs, giving pulmonary edema and heart failure cells. Right backs blood into the body, giving hepatomegaly, nutmeg liver, edema and ascites"],
    ["Cor pulmonale against right heart failure from left heart failure","Cor pulmonale starts in the lungs and primarily affects the pulmonary circulation. Right failure following left failure starts in the left ventricle"],
    ["Forward against backward failure","Forward is decreased cardiac output and tissue perfusion. Backward is pooling of blood in the veins"],
    ["Right-to-left against left-to-right shunt","Right-to-left is cyanotic from birth, all the lesions beginning with T, with paradoxical embolism, polycythemia and clubbing. Left-to-right is acyanotic, more common, with exercise intolerance and failure to thrive"],
    ["Hypoplasia against atrophy","Hypoplasia is failure of growth before birth. Atrophy is shrinkage after birth"],
    ["Secundum against membranous","Secundum is the 90 percent type of atrial septal defect near the centre of the atrial septum. Membranous is the 90 percent type of ventricular septal defect, measuring 2 to 3 centimetres"],
    ["Patent ductus arteriosus against patent foramen ovale","The duct gives a continuous machinery-like murmur and is closed with indomethacin. The foramen is a silent flap valve that shunts only when right-sided pressure rises"],
    ["Preductal against postductal coarctation","Preductal lies proximal to the duct, is symptomatic in early childhood, gives right ventricular hypertrophy and causes lower body cyanosis when a duct is present. Postductal is more common, lies distal to the ligamentum arteriosum, gives left ventricular hypertrophy, upper limb hypertension and rib notching"],
    ["Pink against Classic tetralogy of Fallot","Pink has mild subpulmonic stenosis with a left-to-right shunt. Classic has severe stenosis with a right-to-left shunt and cyanosis"],
    ["d-TGA against l-TGA","d-TGA has one discordance and needs a shunt to survive. l-TGA has two discordances that cancel, is congenitally corrected and more compatible with life, but the morphologic right ventricle eventually fails"],
    ["Myxoma against rhabdomyoma","Myxoma is the adult tumor, 90 percent atrial, favouring the fossa ovalis, with ball valve obstruction and interleukin 6 fever. Rhabdomyoma is the pediatric tumor, a hamartoma with spider cells, half from tuberous sclerosis, and may regress"],
    ["Papillary fibroelastoma against Lambl excrescence","Both are frond-like at valve closure lines. The fibroelastoma is a larger solitary tumor that embolizes; the excrescence is a small degenerative change"],
    ["GNAS1 against PPKAR1A","GNAS1 gain of function is McCune-Albright syndrome. PPKAR1A loss of function is Carney complex. Both are associated with myxoma"],
    ["NOTCH1 against JAG1 and NOTCH2","NOTCH1 gives bicuspid aortic valve. JAG1 and NOTCH2 give tetralogy of Fallot"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
