// PHARM20 M20 part 1: sections I-V
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m20", short: "M20 · Antilipidemic Agents",
  meta: "Module 20 · Dr. Aileen Icban · September 22, 2026",
  look: "vivid",
  sections: [
  {id:"s1", title:"I. Orientation to the module", blocks:[
    {t:"prose", text:"This module runs from the structure of a lipoprotein through **atherosclerosis** and **sterol metabolism** to every drug class used in **hyperlipidemia**: the **statins**, **bempedoic acid**, **ezetimibe**, the bile acid-binding resins, **niacin**, the **fibrates**, the **omega-3 ethyl esters**, the **PCSK9 inhibitors**, **inclisiran**, **lomitapide**, **evinacumab**, **mipomersen** and the **CETP inhibitors**. The lecturer is **Dr. Aileen Icban** and the trans is dated **September `22`, `2026`**."},
    {t:"key", label:"Legend used in this reviewer", items:[
      "{MK} marks the trans's **brain icon**, Must Know.",
      "{OT} marks the **notepad icon**, Old Transes.",
      "{BK} marks the **book icon**, Book.",
      "{HL} marks the **star icon**, Highlighted."
    ]},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["As written","What it means"], rows:[
      ["TG or TAG","Triglyceride, also written triacylglycerol"],
      ["CE","Cholesteryl ester"],
      ["apoB-100, apoB-48, apoA-I, apoA-II, apoC-II, apoE","The apolipoproteins, named by letter and number"],
      ["LCAT","Lecithin cholesterol acyltransferase"],
      ["VLDL, IDL, LDL, HDL","Very low, intermediate, low and high density lipoprotein"],
      ["Lp(a)","Lipoprotein little a"],
      ["CM","Chylomicron"],
      ["LPL","Lipoprotein lipase"],
      ["TGs, TAG","Triglycerides, also written triacylglycerol in the trans outline"],
      ["Apo-C2","Written in the trans as Apo-C2, the cofactor; C2 equals C equals Cofactor"],
      ["Apo-A5","Written in the trans as Apo-A5, the facilitator; A5 equals Five equals Facilitator"],
      ["Apo-E","Written in the trans as Apo-E; its mediated activity clears the remnant"],
      ["Hydrolyse","To split with water; when LPL hydrolyses your chylomicron, fatty acid is released and additionally Apo-A is released too"],
      ["Incorporation","The step by which cholesterol is incorporated into the chylomicron, which ezetimibe reduces"],
      ["Absorptio, Protein-bi","Column headings cut off in the Table No. 2 print: Absorption and Protein-binding"],
      ["Thoracic duct","The lymphatic channel the chylomicron goes through before it goes to the bloodstream"],
      ["Brunton, Hilal-Dandan and Knollman","The editors cited for Goodman and Gilman in the trans reference list"],
      ["HL","Hepatic lipase"],
      ["NPC1L1","Niemann Pick C-1 like protein 1"],
      ["SREBP","Sterol regulatory element-binding protein, written in the trans as Sterol Receptor Element-Binding Protein"],
      ["PCSK9","Proprotein convertase subtilisin-kexin type 9"],
      ["ABCA1, ABCG1","The ATP binding cassette cholesterol efflux transporters"],
      ["SRB1","Scavenger receptor class B type 1"],
      ["CETP","Cholesteryl ester transfer protein"],
      ["HMG-CoA","3-hydroxy-3-methylglutaryl coenzyme A"],
      ["OATP2 and OATP1B1","Organic anion transporting polypeptides"],
      ["CYP3A4 and CYP2C9","The cytochrome P450 isoenzymes"],
      ["LFT","Liver function test"],
      ["AST and ALT","The transaminases; ALP is alkaline phosphatase"],
      ["HeFH and HoFH","Heterozygous and homozygous familial hypercholesterolemia"],
      ["ASCVD","Atherosclerotic cardiovascular disease"],
      ["MTP","Microsomal triglyceride transfer protein"],
      ["ANGPTL3","Angiopoietin-like protein 3"],
      ["PPAR-alpha","Peroxisome proliferator activated receptor alpha"],
      ["EPA and DHA","Eicosapentaenoic acid and docosahexaenoic acid"],
      ["ISA","Intrinsic sympathomimetic activity, of a beta blocker"],
      ["OCP","Oral contraceptive pill"],
      ["CRF","Chronic renal failure"],
      ["DM","Diabetes mellitus"],
      ["DOC","Drug of choice"],
      ["q 6-12 months","Every `6` to `12` months"],
      ["SQ","Subcutaneous"],
      ["pH","Used in this trans for the Philippines, not for acidity"],
      ["TXT","Treatment, in the Fredrickson table"],
      ["SSHARPD","The trans's mnemonic for the statin myopathy risk factors"],
      ["ABCD-MG","The trans's mnemonic for the resin adverse effects"],
      ["SAL","Simvastatin, atorvastatin and lovastatin, the statins with active systemic metabolites"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list of this trans is: notes from the discussion by Dr. Icban; Brunton, L. L., Hilal-Dandan, R., and Knollman, B. C. (Eds.). (2018). Goodman and Gilman's: The pharmacological basis of therapeutics (13th ed.). McGraw-Hill Education; and Katzung, B. G., and Vanderah, T. W. (Eds.). (2021). Basic and clinical pharmacology (16th ed.). McGraw-Hill Education. The trans also cites Goodman and Gilman 14th ed. for the statin liver monitoring. Figure No. 13 Beta-Shift Phenomenon and Figure No. 15 Niacin Pathway are drawn on the same lipid-transport base diagram as Figure No. 4, with different annotations. The trans misspells apolipoproteins as Apolipoproteins twice in one line, writes Cyclosporin for cyclosporine, Colesevalam for colesevelam, cholestyramine as cholestyramine but also Cholestyramine, Hepatoxicity for hepatotoxicity, Gillman for Gilman, and Eicosapentanoic for eicosapentaenoic. Page 13 carries a cat picture that is not content, so it is not cropped."}
  ]},
  {id:"s2", title:"II. Lipoproteins: structure and classification", blocks:[
    {t:"prose", text:"A **lipoprotein** is a **spherical particle** that carries water-insoluble lipid through watery plasma. It has a **shell** and a **core**, and the proteins embedded in the shell, the **apolipoproteins**, decide what the particle does."},
    {t:"figure", slot:"m20-f1", title:"Figure No. 1 Structure of a lipoprotein", cap:"The phospholipid monolayer shell with free cholesterol and apolipoproteins, around a fatty core of triglyceride and cholesteryl ester."},
    {t:"table", title:"The parts of a lipoprotein", head:["Part","What is in it"], rows:[
      ["Shell, the surface coat","Phospholipids, as a monolayer with hydrophilic heads facing outward and hydrophobic tails facing inward"],
      ["Shell","Free cholesterol interspersed in the shell"],
      ["Shell","Apolipoproteins embedded on the surface"],
      ["Core, the hydrophobic and lipid-soluble interior","Triglycerides"],
      ["Core","Cholesteryl esters"]
    ]},
    {t:"key", label:"What the apolipoproteins do", items:[
      "They serve as ligands for binding to specific receptors, for example the **LDL receptor** and the **remnant receptor**.",
      "They act as enzyme cofactors or activators: apoC-II activates lipoprotein lipase and **apoA-I activates LCAT**.",
      "They **provide structural stability to lipoprotein particles**."
    ]},
    {t:"figure", slot:"m20-t1", title:"Table No. 1 Characteristics of plasma lipoproteins", cap:"The trans's table of the plasma lipoproteins with their density, size, composition and apolipoproteins."},
    {t:"figure", slot:"m20-f2", title:"Figure No. 2 Characteristics of plasma lipoproteins", cap:"The particles drawn to relative size alongside their composition table."},
    {t:"key", label:"Which apolipoprotein marks which particle", items:[
      "**Chylomicrons contain apoB-48**.",
      "VLDL, IDL, LDL and lipoprotein little a all contain apoB-100.",
      "**HDL contains apoA-1**."
    ]},
    {t:"key", label:"Density against size", items:[
      "There is a **strong inverse relationship between density and size**.",
      "**As the size increases, the density decreases.**",
      "Larger lipoproteins such as chylomicrons and VLDL contain a higher proportion of triglycerides, that is fat, **and relatively less protein**.",
      "Smaller lipoproteins such as LDL and HDL have a higher proportion of protein and cholesterol esters, making them denser."
    ]}
  ]},
  {id:"s3", title:"III. Atherosclerosis", blocks:[
    {t:"prose", text:"**Atherosclerosis** is where all of this matters clinically: blood flow is impaired due to plaque, that is atheroma, formation."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Normal endothelium", sub:"Secretes nitric oxide to maintain vasodilation"},
      {t:"Oxidized LDL appears", sub:"Formed with free radicals"},
      {t:"Endothelial function is disrupted", sub:"The protective lining stops working"},
      {t:"Reduced nitric oxide availability", sub:"Less vasodilator signal"},
      {t:"Impaired blood flow", sub:"The clinical consequence"}
    ]},
    {t:"figure", slot:"m20-f3", title:"Figure No. 3 Atheroma Formation", cap:"Oxidized LDL entering the endothelium, foam cell and atheroma formation, with the antioxidant and L-arginine inputs marked."},
    {t:"key", label:"Risk factors for atherosclerosis", items:[
      "**Cigarette smoking**, through five named routes: it **decreases HDL**, causes impairment of cholesterol retrieval, has cytotoxic effects on the endothelium, causes **increased oxidation of lipoproteins**, and gives **stimulation of thrombogenesis**.",
      "**Diabetes**.",
      "**Hypertension**."
    ]},
    {t:"note", tone:"teal", title:"The lecturer's point about management", text:"In managing patients with dyslipidemia, it is not enough to prescribe medication. Lifestyle modification is crucial, including smoking cessation, a healthy diet and regular physical activity."}
  ]},
  {id:"s4", title:"IV. Intestinal cell and sterol metabolism", blocks:[
    {t:"prose", text:"This is the spine of the whole module. Follow the fat from the gut to the liver and back out as LDL, and every drug class later has an obvious place to act."},
    {t:"figure", slot:"m20-f4", title:"Figure No. 4 Intestinal Cell and Sterol Metabolism", cap:"The exogenous and endogenous lipid pathways, with lipoprotein lipase and hepatic lipase marked and the apoE, apoB and apoE mediated uptake steps shown."},
    {t:"figure", slot:"m20-n1", title:"The enterocyte in detail", cap:"An uncaptioned companion figure on the same page: fatty acid and cholesterol entering the enterocyte through the sterol transporter and ABCG5 and ABCG8, ACAT esterification and MTP packaging of apoB-48 into the chylomicron that leaves by lymph."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Dietary fat is esterified", sub:"Absorbed in the small intestine by Niemann Pick C-1 like protein"},
      {t:"Addition of fatty acid, esterification", sub:"Gives cholesterol ester"},
      {t:"Cholesterol ester plus triglyceride plus B48", sub:"Equals the chylomicron"},
      {t:"Thoracic duct, then the bloodstream", sub:"How the chylomicron reaches the circulation"},
      {t:"Lipoprotein lipase acts", sub:"Strips away free fatty acids; apoC-II is the cofactor"},
      {t:"Chylomicron remnant", sub:"Apo-A is also released at this step"}
    ]},
    {t:"key", label:"The two apolipoproteins at the lipoprotein lipase step {MK}", items:[
      "**ApoC-II is the cofactor** for lipoprotein lipase activity. The trans's memory aid is C2 equals C equals Cofactor.",
      "**ApoA-5 is the facilitator**. The memory aid is A5 equals Five equals Facilitator."
    ]},
    {t:"case", label:"True or false", prompt:"Chylomicron remnants have more cholesterol than chylomicrons."},
    {t:"note", tone:"teal", title:"Answer: false, read carefully", text:"The statement as the trans poses it is answered False, because triglyceride is degraded and not the cholesterol. The chylomicron has more triglyceride, while the chylomicron remnant has more cholesterol by proportion."},
    {t:"key", label:"What happens to the liberated fatty acid", items:[
      "It is **stored in the adipose tissue**.",
      "Then the effect of lipoprotein lipase on the adipose tissue releases the free fatty acid, which is **transported to the liver**.",
      "In the liver this free fatty acid may serve as precursor for triglyceride synthesis."
    ]},
    {t:"key", label:"The fate of the chylomicron remnant", items:[
      "It is acted on again by lipoprotein lipase and hepatic lipase, and **free fatty acids are removed**.",
      "The remnant is then endocytosed in the liver, which is an **apoE mediated activity**.",
      "What is brought into the liver is a chylomicron remnant containing cholesterol and few triglycerides.",
      "That triglyceride is then necessary for VLDL synthesis, as is the cholesterol.",
      "VLDL comes from the cholesterol transmitted to the liver, as well as the free fatty acid and triglyceride acted upon by LPL."
    ]},
    {t:"case", label:"Dr. Icban asks", prompt:"Which has more cholesterol, VLDL or IDL?"},
    {t:"note", tone:"teal", title:"Answer", text:"IDL has more cholesterol, VLDL has more triglyceride."},
    {t:"key", label:"LDL synthesis", items:[
      "VLDL, via lipoprotein lipase, becomes IDL; IDL, via lipoprotein lipase and hepatic lipase, becomes LDL.",
      "LDL **has apolipoprotein B100** and may convey to the artery, leading to atherosclerosis.",
      "`40` to `60%` of LDL are cleared from the plasma by the liver via binding to the LDL receptor."
    ]},
    {t:"case", label:"Query", prompt:"If there is increased triglyceride from the food intake, what would happen?"},
    {t:"note", tone:"teal", title:"Answer", text:"There is an increase in LDL, since more triglyceride and cholesterol are transported to the liver."},
    {t:"case", label:"True or false", prompt:"Are chylomicron remnants a precursor of LDL?"},
    {t:"note", tone:"teal", title:"Answer: false", text:"False, since LDL came from the cholesterol that was delivered to the liver. For the synthesis of LDL you need cholesterol and triglyceride."}
  ]},
  {id:"s5", title:"V. The LDL receptor, SREBP and PCSK9", blocks:[
    {t:"prose", text:"This short loop explains **why statins work**, **what PCSK9 does**, and therefore **why a PCSK9 inhibitor lowers LDL**. It is the single highest-yield mechanism in the module."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Cholesterol content in the liver falls", sub:"For example because a statin blocks its synthesis"},
      {t:"SREBP is activated", sub:"Sterol regulatory element-binding protein"},
      {t:"Synthesis of the LDL receptor and of PCSK9", sub:"Both are stimulated together"},
      {t:"More LDL receptors means more LDL bound", sub:"The LDL and receptor complex is endocytosed"},
      {t:"The LDL is catabolized, the receptor is recycled", sub:"The receptor returns to the surface"},
      {t:"Unless PCSK9 is bound", sub:"Then receptor and LDL are degraded together, and no receptor is recycled"}
    ]},
    {t:"key", label:"Reading the loop", items:[
      "`40` to `60%` of LDL is endocytosed in the liver via binding to the LDL receptor.",
      "When there is a decrease in cholesterol content in the liver, SREBP is activated, and this stimulates the synthesis of the LDL receptor and of PCSK9.",
      "More LDL receptors means more LDL can bind, and after endocytosis **the LDL receptor is recycled**.",
      "In the presence of PCSK9, PCSK9 binds to the LDL receptor complex and, once endocytosed, they are degraded together with the LDL receptor.",
      "Which is why in the presence of PCSK9, no LDL receptors would be recycled.",
      "The **PCSK9 inhibitor drugs** are **alirocumab** and **evolocumab**."
    ]},
    {t:"case", label:"Query", prompt:"Decreased cholesterol means more LDL receptors will be synthesized. What drug would cause decreased cholesterol synthesis?"},
    {t:"note", tone:"teal", title:"Answer: statins", text:"By inhibiting cholesterol synthesis, a statin activates the production of the LDL receptor. Hence more LDL binds to the receptor, lowering the LDL concentration."},
    {t:"ai", title:"See AI explanation: why the body makes PCSK9 at all", items:[
      {p:"The SREBP loop above is from the trans. The reasoning below is added to show why a single signal raises both the receptor and the protein that destroys it."},
      {h:"A brake built into the same switch"},
      {why:[
        {icon:"1", tone:"violet", title:"One transcription factor, two genes", text:"SREBP drives transcription of both the LDL receptor gene and the PCSK9 gene.", why:"Both promoters carry sterol regulatory elements, so a fall in hepatic cholesterol turns both on together."},
        {icon:"2", tone:"teal", title:"The receptor pulls LDL in", text:"More receptors on the hepatocyte surface clear more plasma LDL.", why:"This is the useful half of the response and the half statins exploit."},
        {icon:"3", tone:"orange", title:"PCSK9 limits the response", text:"Secreted PCSK9 binds the receptor and sends it to the lysosome instead of back to the surface.", why:"Without a brake, the liver would strip plasma LDL without limit; PCSK9 keeps uptake proportionate."},
        {icon:"4", tone:"red", title:"Which is why statins plateau", text:"A statin raises receptors but raises PCSK9 at the same time, blunting its own effect.", why:"This is exactly the gap a PCSK9 inhibitor fills, which is why the two are combined."}
      ]}
    ]}
  ]},
  {id:"s6", title:"VI. HDL and reverse cholesterol transport", blocks:[
    {t:"table", title:"Good and bad cholesterol, as the trans frames them", head:["","HDL","LDL"], rows:[
      ["Name","Good cholesterol","Bad cholesterol"],
      ["Why","Participation in reverse cholesterol transport","Because apoB-100, while oxidized, will form atheroma leading to atherosclerosis, that is plaque"],
      ["Properties","Anti-inflammatory, antioxidant, antiaggregatory platelet, anticoagulant and profibrinolytic activities","Not applicable"],
      ["Net effect","Excess cholesterol is acquired from cells and transferred to the liver for excretion","Delivery of cholesterol to the artery wall"]
    ]},
    {t:"key", label:"The reverse cholesterol transport pathway, step by step", items:[
      "ApoA-1 is the component present in HDL, but absent in LDL, that is involved in reverse cholesterol transport.",
      "**ApoA-1 binds to the ABCA1 receptor**, which facilitates the efflux of cholesterol from the periphery, forming **pre-HDL or nascent HDL**. Cholesterol is collected in different organs with high cholesterol content.",
      "Nascent HDL contains little cholesterol and **binds to ABCG1**, where **additional efflux occurs** so that more cholesterol will be present in the apoA-1.",
      "This gives **mature HDL**, which contains more cholesterol, and which then **undergoes two pathways**."
    ]},
    {t:"table", title:"The two pathways of mature HDL", head:["","Direct pathway","Indirect pathway"], rows:[
      ["Where it goes","HDL goes to the liver","HDL passes cholesterol via CETP"],
      ["What it binds","SRB1, the scavenger receptor class B protein","Cholesteryl ester transfer protein"],
      ["What happens","Cholesterol is released; apoA-1 and some triglycerides are also released","Cholesterol in HDL is exchanged with the triglyceride present in VLDL"],
      ["Then","Those triglycerides are used for cholesterol synthesis and HDL returns to the bloodstream","VLDL is converted to LDL, which is endocytosed to the liver via the LDL receptor"],
      ["Final step","The lipid-poor HDL particle is recirculated to repeat the process","The HDL and triglyceride complex is eventually excreted in the bile"]
    ]},
    {t:"note", tone:"orange", title:"Note on composition", text:"Mature HDL contains more cholesterol than fatty acids. Lipoproteins that are rich in cholesterol include LDL and VLDL."},
    {t:"key", label:"From the trans's linked video on HDL and reverse cholesterol transport", items:[
      "Reverse cholesterol transport is a pathway for plaque reduction, and the key mediator of this process is HDL.",
      "HDL is a particle that transports cholesterol, and its production starts in the intestines and the liver.",
      "Lipid-poor apoA-1 is secreted from the liver and intestinal cells and released into plasma for circulation to peripheral cells.",
      "ApoA-1 is responsible for the anti-atherosclerotic properties of HDL, makes up `70%` of the protein in HDL, and is found on virtually every HDL particle.",
      "**Some of these particles reach the heart**, where they enter the vessel wall and come in contact with cholesterol rich foam cells, which are **part of the atherosclerotic plaque**.",
      "**The lipid-poor apoA-1 interacts with ABCA1**, developing the **nascent HDL particle**, which interacts with ABCG1 and SRB1 to develop into a mature HDL particle. As it contacts foam cells, HDL accumulates cholesterol, becoming a cholesterol-rich ester as it matures.",
      "The nascent and later mature HDL facilitate efflux of cholesterol from the peripheral macrophages, enabling reverse cholesterol transport.",
      "CETP facilitates the exchange of cholesterol in HDL for triglycerides in the triglyceride-rich apoB particles such as VLDL and LDL. In this **one-to-one exchange**, HDL becomes rich with triglycerides and LDL with cholesterol.",
      "After cholesterol is delivered to the liver by either pathway, it is processed and secreted into the bile and carried to the intestine.",
      "The net effect of HDL in the reverse cholesterol transport pathway is the removal of cholesterol from plaque and the potential reduction of cardiovascular risk."
    ]}
  ]},
  {id:"s7", title:"VII. The goals of treatment", blocks:[
    {t:"figure", slot:"m20-f5", title:"Figure No. 5 Antihyperlipidemic drugs", cap:"The whole therapeutic field on one chart: HMG-CoA reductase inhibitors, resins, the inhibitor of GI cholesterol transport, niacin, the fibrates and the PCSK9 inhibitors."},
    {t:"key", label:"What treatment aims at", items:[
      "The main goal for the management of patients with dyslipidemias is the reduction of LDL, because LDL, the bad cholesterol, is responsible for atheroma formation leading to atherosclerosis.",
      "It is also important to address hypertriglyceridemia, because excessive triglyceride can lead to pancreatitis.",
      "Another goal is to increase HDL and reduce cholesterol in the periphery."
    ]},
    {t:"figure", slot:"m20-f8", title:"Figure No. 8 Sites of action of HMG-CoA reductase inhibitors, PCSK9 MAB, niacin, ezetimibe and resins", cap:"One hepatocyte and gut diagram with every major drug class drawn at its point of action."}
  ]},
  {id:"s8", title:"VIII. Statins: the class and its mechanism", blocks:[
    {t:"prose", text:"The **statins** are the first-line drugs in managing dyslipidemias, because they **achieve LDL reduction**."},
    {t:"key", label:"The statins named", items:[
      "**Rosuvastatin**.",
      "**Atorvastatin**.",
      "**Pravastatin**.",
      "**Pitavastatin**.",
      "**Fluvastatin**.",
      "**Lovastatin**.",
      "**Simvastatin**."
    ]},
    {t:"figure", slot:"m20-f6", title:"Figure No. 6 Cholesterol Biosynthesis", cap:"Acetyl-CoA through HMG-CoA, the HMG-CoA reductase step where statins act, mevalonate, squalene and the final nineteen reactions to cholesterol."},
    {t:"key", label:"Mechanism of action", items:[
      "A statin inhibits the rate-limiting step of cholesterol synthesis by inhibiting the enzyme HMG-CoA reductase.",
      "**Less cholesterol is synthesized**, which **stimulates SREBP receptors**, so more LDL receptors are synthesized, which promotes the uptake of LDL, lowering the LDL concentration."
    ]},
    {t:"figure", slot:"m20-f7", title:"Figure No. 7 Effect of Statin Drugs (Batch 2028)", cap:"The downstream effects of blocking cholesterol synthesis: more LDL receptor, more receptor-mediated hepatic uptake of LDL and VLDL remnants, and falls in serum LDL-C, VLDL remnants, IDL and plasma cholesterol."},
    {t:"key", label:"Effects of the statins", items:[
      "**Marked LDL reduction**.",
      "**Serum VLDL reduced**.",
      "**Decreased plasma cholesterol**.",
      "Increased HDL, but not significantly, because the statin **maintains and upregulates apoA-1**."
    ]}
  ]},
  {id:"s9", title:"IX. Statin pharmacokinetics", blocks:[
    {t:"key", label:"The basics", items:[
      "**All are given orally.**",
      "After absorption, all will undergo the first-pass effect in the liver. The **main effect would be on the liver**, and this is also why they **cause hepatotoxicity**.",
      "In the first-pass effect they are absorbed by **two mechanisms**: **simple diffusion**, for **simvastatin and lovastatin**, and the organic anion transporter 2, that is OATP2, for **pravastatin, atorvastatin and rosuvastatin**.",
      "**Excretion is by bile and urine.**"
    ]},
    {t:"table", title:"Table No. 2 Pharmacokinetics of Statin Drugs", head:["Property","The rule","The exceptions"], rows:[
      ["Prodrug","Lovastatin and simvastatin are prodrugs","Not applicable"],
      ["High lipid solubility","All have high lipid solubility","Except pravastatin and rosuvastatin"],
      ["Absorption varies from `40` to `75%`","True of the class","Except fluvastatin"],
      ["Absorption enhanced by food","True of the class","Except pravastatin"],
      ["Half-life `1` to `3 hours`","True of the class","Except pitavastatin at `12 hours`, atorvastatin at `14 hours` and rosuvastatin at `19 hours`"],
      ["Protein-binding over `90%`","True of the class","Except pravastatin"]
    ]},
    {t:"key", label:"When to give a statin {MK}", items:[
      "**Maximal cholesterol synthesis is seen at night.**",
      "So **prescribe statins at nighttime**, **except** for **pitavastatin, atorvastatin and rosuvastatin**, since they have long half-lives. These drugs can be given anytime."
    ]},
    {t:"table", title:"Table No. 3 Metabolism of Statin Drugs", head:["CYP3A4","CYP2C9","No metabolic enzyme","Systemic active metabolites"], rows:[
      ["Simvastatin","Fluvastatin","Pravastatin, which may undergo sulfation","Simvastatin"],
      ["Atorvastatin","Pitavastatin","None","Atorvastatin"],
      ["Lovastatin","Rosuvastatin","None","Lovastatin"]
    ]},
    {t:"key", label:"Reading the metabolism table", items:[
      "Pravastatin and rosuvastatin are the drugs of choice for patients on ketoconazole and verapamil.",
      "All statin systemic metabolites have HMG-CoA reductase inhibitor activity except fluvastatin and pravastatin.",
      "All of them will undergo glycosylation, which gives a **drug-to-drug interaction with gemfibrozil**, a fibrate, that **increases the risk of myositis**.",
      "The metabolites, remembered as SAL, would still have lipid-lowering effects: simvastatin, atorvastatin and lovastatin."
    ]},
    {t:"key", label:"Pravastatin is the gentle one", items:[
      "**Less drug interaction.**",
      "**Less food interaction.**",
      "**Less risk of myopathy.**",
      "**Less CNS penetration.**",
      "Pravastatin and rosuvastatin are the drugs of choice for patients who suffered myopathy or cramping pain previously on a statin drug."
    ]},
    {t:"table", title:"Table No. 4 Intensity of statins by approximate reduction in LDL-C with daily dosing", head:["High-intensity, about `50%` or more","Moderate-intensity, about `30%` to under `50%`","Low-intensity, on average under `30%`"], rows:[
      ["Atorvastatin `40` to `80 mg`","Atorvastatin `10` to `20 mg`","Fluvastatin `20` to `40 mg`"],
      ["Rosuvastatin `20` to `40 mg`","Fluvastatin `40 mg` twice daily","Lovastatin `20 mg`"],
      ["None further listed","Fluvastatin XL `80 mg`","Pitavastatin `1 mg`"],
      ["None further listed","Lovastatin `40 mg`","Pravastatin `10` to `20 mg`"],
      ["None further listed","Pitavastatin `2` to `4 mg`","Simvastatin `10 mg`"],
      ["None further listed","Pravastatin `40` to `80 mg`","None further listed"],
      ["None further listed","Rosuvastatin `5` to `10 mg`","None further listed"],
      ["None further listed","Simvastatin `20` to `40 mg`","None further listed"]
    ]},
    {t:"note", tone:"teal", title:"What the guidelines say", text:"According to the clinical practice guidelines, the use of high-intensity statins is recommended. Lifestyle modification is also important in managing dyslipidemia."}
  ]},
  {id:"s10", title:"X. Statin toxicity and contraindications", blocks:[
    {t:"key", label:"Hepatotoxicity", items:[
      "The statins are **hepatotoxic**.",
      "LFT at baseline, then `1` to `2` months, then every `6` to `12` months.",
      "**From Goodman and Gilman 14th ed.:** in `2012` the FDA no longer recommends routine monitoring for AST and other liver enzymes."
    ]},
    {t:"key", label:"Myopathy, by the mnemonic SSHARPD {MK}", items:[
      "**S, small body size.**",
      "**H, hepatic dysfunction.**",
      "**H, hypothyroidism, untreated.**",
      "**A, advanced age, over `80` years old.**",
      "**R, renal dysfunction.**",
      "**P, perioperative periods.**",
      "**D, drugs that diminish statin catabolism** through **CYP3A4**."
    ]},
    {t:"key", label:"The drugs that diminish statin catabolism", items:[
      "**Gemfibrozil.**",
      "**Cyclosporine.**",
      "**Digoxin.**",
      "**Warfarin.**",
      "**Macrolides.**",
      "**Azoles and antifungals.**",
      "**Niacin.**",
      "**HIV protease inhibitors.**",
      "**Amiodarone.**",
      "**Nefazodone.**"
    ]},
    {t:"key", label:"Pregnancy and lactation", items:[
      "Statins are contraindicated in gestation, that is pregnancy, and in lactating women.",
      "Most of the drugs in dyslipidemia are contraindicated in pregnant and lactating women, except for the bile acid-binding resins."
    ]},
    {t:"key", label:"Precautions and contraindications", items:[
      "**Rosuvastatin and pravastatin can be given**, within the limits above.",
      "Atorvastatin is the drug of choice for patients with severe renal impairment.",
      "**Contraindicated in pregnancy and breastfeeding.**",
      "Gemfibrozil inhibits uptake of the active hydroxy acid forms of statins into hepatocytes by OATP1B1 and interferes with the transformation of most statins by glucuronidases, which increases the risk of myopathy by affecting the absorption of statins. If you would require the patient to take a fibrate with a statin, use fenofibrate {OT}.",
      "Niacin gives enhanced inhibition of skeletal muscle cholesterol synthesis and also increases the risk for myopathy when combined with a statin {OT}.",
      "Remember: do not give statins with gemfibrozil and niacin {MK}.",
      "Statins are not routinely given for pediatric patients, but pravastatin can be routinely given for pediatric patients aged `8` and above."
    ]},
    {t:"note", tone:"red", title:"The two combinations to refuse", text:"Statin plus gemfibrozil and statin plus niacin are the two combinations the trans singles out for myopathy risk. If a fibrate is genuinely needed alongside a statin, the trans says to use fenofibrate instead of gemfibrozil."}
  ]},
  {id:"s11", title:"XI. ATP citrate lyase inhibitor: bempedoic acid", blocks:[
    {t:"prose", text:"**Bempedoic acid** also inhibits cholesterol synthesis, but through a different mechanism from the statins: it works **one enzyme upstream**."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Inhibits ATP citrate lyase", sub:"An enzyme upstream of HMG-CoA reductase"},
      {t:"Less conversion of citrate to acetyl-CoA in the liver", sub:"The substrate supply is cut"},
      {t:"Less acetyl-CoA available for cholesterol synthesis", sub:"Decreased cholesterol synthesis"},
      {t:"Upregulation of LDL receptors", sub:"The same SREBP response as with a statin"},
      {t:"Increase in LDL clearance", sub:"The therapeutic effect"}
    ]},
    {t:"figure", slot:"m20-f9", title:"Figure No. 9 Mechanism of Action of ATP Citrate Lyase Inhibitors", cap:"Hepatic and peripheral cholesterol homeostasis, with the ATP citrate lyase step marked and the regulation of HMG-CoA reductase shown downstream."},
    {t:"key", label:"Bempedoic acid in detail", items:[
      "`2020` FDA-approved for the treatment of adults with either heterozygous familial hypercholesterolemia or established ASCVD who need additional LDL-C lowering.",
      "Adverse effects: hyperuricemia, increased serum creatinine kinase and tendon rupture.",
      "It uses almost the same mechanism of action as statins, the difference being the enzyme inhibited: statins inhibit HMG-CoA reductase, while bempedoic acid inhibits ATP citrate lyase.",
      "It is associated with a low incidence of reversible impaired hepatic function, with a small increase in incidence when given with a reductase inhibitor.",
      "**Myositis has been reported rarely.**",
      "**Plasma concentrations are increased with fibrates.**"
    ]}
  ]},
  {id:"s12", title:"XII. Ezetimibe, the NPC1L1 inhibitor", blocks:[
    {t:"figure", slot:"m20-f10", title:"Figure No. 10 Ezetimibe", cap:"The similar structure cholesterol absorption inhibitor acting at NPC1L1 on the jejunal enterocyte, with the fall in LDL of `15` to `20%` marked."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Inhibits NPC1L1", sub:"Niemann Pick C-1 like protein 1"},
      {t:"Inhibits luminal cholesterol uptake by jejunal enterocytes", sub:"At the brush border"},
      {t:"Decreased cholesterol absorption", sub:"Less sterol crosses into the cell"},
      {t:"Decreased incorporation of cholesterol in chylomicron", sub:"Fewer cholesterol-laden particles leave the gut"},
      {t:"Decreased cholesterol delivery to the liver", sub:"The hepatic pool falls"},
      {t:"Increased LDL receptors, increased LDL clearance", sub:"The familiar SREBP response"}
    ]},
    {t:"key", label:"How good is it", items:[
      "Ezetimibe may only reduce LDL by `15` to `20%`, because only the cholesterol delivered to the liver is reduced.",
      "Statins are more potent and more efficacious in reducing LDL.",
      "Ezetimibe can be used as an adjunct treatment in hyperlipidemia."
    ]}
  ]},
  {id:"s13", title:"XIII. Bile acid-binding resins", blocks:[
    {t:"key", label:"The three drugs", items:[
      "**Colestipol.**",
      "**Cholestyramine.**",
      "**Colesevelam.**"
    ]},
    {t:"figure", slot:"m20-f11", title:"Figure No. 11 Bile Acid", cap:"The enterohepatic circulation of the bile acids, with the proportion reabsorbed and the fraction lost in stool marked, and the negative feedback on bile acid synthesis shown."},
    {t:"figure", slot:"m20-f12", title:"Figure No. 12 Bile acid sequestration", cap:"The sequestrant lowering the hepatic bile acid pool, raising HMG-CoA reductase expression and LDL receptors, and so lowering plasma LDL-C while raising VLDL production."},
    {t:"key", label:"Mechanism of action", items:[
      "They bind bile acids to prevent reuptake back into the liver, interrupting the enterohepatic circulation.",
      "Bile acids would then be excreted in the feces.",
      "Lesser bile and cholesterol would be returned to the liver.",
      "To compensate, the liver attempts to increase cholesterol synthesis by upregulating HMG-CoA reductase. LDL receptors are also upregulated, which increases LDL clearance and so decreases plasma LDL.",
      "**Normally bile acids undergo enterohepatic circulation**: after emulsification of fats in the intestines, bile is reabsorbed and goes back to the liver."
    ]},
    {t:"note", tone:"teal", title:"Why resins pair with statins", text:"To maximize the effect of bile acid-binding resins, add statins to inhibit the compensatory mechanism of the liver, which attempts to increase cholesterol synthesis."},
    {t:"figure", slot:"m20-f13", title:"Figure No. 13 Beta-Shift Phenomenon", cap:"The same lipid-transport base diagram as Figure No. 4, annotated to show the rise in triglyceride that follows bile acid sequestration."},
    {t:"key", label:"The beta shift phenomenon {MK}", items:[
      "Since bile is important, the body attempts to synthesize new bile acids from cholesterol to compensate for the loss of bile acids in the feces.",
      "In the synthesis of new bile acids there is also a need for triglycerides, therefore there is an increase in triglycerides. This is the **beta shift phenomenon**, and it accounts for the drug's adverse effect of increased triglycerides.",
      "Bile acid-binding resins are therefore contraindicated in hypertriglyceridemia."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Bile acid-binding resin given", sub:"Binds bile acid in the intestinal lumen"},
      {t:"Decreased reuptake of bile acids", sub:"They are excreted into feces"},
      {t:"Less bile acid returns to the liver", sub:"Intrahepatic cholesterol falls"},
      {t:"Liver compensates", sub:"Increases cholesterol synthesis for bile synthesis; LDL receptors are upregulated"},
      {t:"Increased HMG-CoA reductase and increased LDL receptors", sub:"The two arms of the response"},
      {t:"Increased VLDL production and secretion, increased LDL clearance", sub:"Net: increased LDL production but decreased plasma LDL-C"}
    ]},
    {t:"key", label:"Adverse effects, by the mnemonic ABCD-MG {MK}", items:[
      "**A, avoid in patients with diverticulitis.**",
      "**B, bloating and dyspepsia.**",
      "**C, constipation.**",
      "**D, drug interactions**, with **cholestyramine and colestipol**, specifically with thiazide, furosemide, propranolol, L-thyroxine, digoxin and warfarin. Colesevelam has decreased drug interactions, which the trans remembers as **coLESevelam equals LESs drug interaction**.",
      "**M, malabsorption**: vitamin K malabsorption occurs rarely and may lead to hypoprothrombinemia, and **folic acid absorption may also be impaired**.",
      "**G, gallstones.**"
    ]}
  ]},
  {id:"s14", title:"XIV. Niacin, or nicotinic acid", blocks:[
    {t:"figure", slot:"m20-f14", title:"Figure No. 14 Role of Niacin", cap:"Niacin inhibiting lipolysis in adipose tissue, with the resulting fall in hepatic VLDL synthesis and in plasma LDL production shown beneath."},
    {t:"figure", slot:"m20-f15", title:"Figure No. 15 Niacin Pathway", cap:"The same lipid-transport base diagram as Figure No. 4, with NIACIN struck through at the adipose tissue step to show where its action begins."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Niacin inhibits lipolysis of triglyceride", sub:"By hormone sensitive lipase"},
      {t:"Inhibits synthesis and esterification of free fatty acid", sub:"Less substrate is made"},
      {t:"Decreases triglyceride synthesis", sub:"And decreases free fatty acid mobilization"},
      {t:"Decreased VLDL synthesis", sub:"Less triglyceride to package"},
      {t:"Enhanced lipoprotein lipase activity", sub:"Clearance of chylomicron and VLDL triglyceride"},
      {t:"Decreased fractional clearance of apoA-1 in HDL", sub:"Which gives increased HDL"}
    ]},
    {t:"key", label:"How much and how fast", items:[
      "**Maximal effect at `3` to `6` weeks.** For statins, the effect is seen in `7` to `10` days.",
      "**HDL up `30` to `40%`.**",
      "**Triglyceride down `35` to `45%`.**",
      "**LDL down `20` to `30%`.**",
      "**Lipoprotein little a is also reduced.**"
    ]},
    {t:"key", label:"Toxicity of niacin", items:[
      "**Skin**: **cutaneous vasodilation** and a **sensation of warmth**, that is **flushing, which is prostaglandin-mediated**. Aspirin is administered `30` minutes before giving niacin to address flushing. Also pruritus, rashes, dry skin or mucous membranes and acanthosis nigricans.",
      "**Increased AST.**",
      "**Increased glucose, through insulin resistance.**",
      "**Increased uric acid.**",
      "**GIT: nausea and abdominal discomfort.**",
      "**Myopathy, when given with a statin.**",
      "**Not for pregnant mothers**, since it **leads to birth defects**."
    ]},
    {t:"case", label:"Recall", prompt:"What can be given to pregnant mothers?"},
    {t:"note", tone:"teal", title:"Answer", text:"The bile acid binding resins: colestipol, cholestyramine and colesevelam."},
    {t:"ai", title:"See AI explanation: why aspirin before niacin", items:[
      {p:"The flushing and the aspirin timing above are from the trans. The mechanism below is added to explain why an analgesic prevents a skin symptom."},
      {h:"A prostaglandin reflex, not an allergy"},
      {why:[
        {icon:"1", tone:"violet", title:"Niacin acts on skin Langerhans cells", text:"Nicotinic acid binds a receptor on dermal immune cells.", why:"The flush is a receptor-mediated event, which is why it is dose-related and predictable rather than allergic."},
        {icon:"2", tone:"orange", title:"Prostaglandin D2 is released", text:"Those cells release prostaglandin D2 into the dermis.", why:"The trans states directly that the flushing is prostaglandin-mediated."},
        {icon:"3", tone:"red", title:"Cutaneous vessels dilate", text:"Prostaglandin D2 dilates the dermal vasculature, giving warmth, redness and itch.", why:"This is the cutaneous vasodilation and sensation of warmth the trans lists first under skin toxicity."},
        {icon:"4", tone:"teal", title:"Aspirin blocks the synthesis upstream", text:"Aspirin given thirty minutes before irreversibly inhibits cyclooxygenase, so less prostaglandin D2 is made.", why:"The thirty minute lead time lets the aspirin take effect before the niacin dose triggers release."}
      ]}
    ]}
  ]},
  {id:"s15", title:"XV. Fibric acid derivatives, the fibrates", blocks:[
    {t:"key", label:"The fibrates named", items:[
      "**Gemfibrozil**, which **crosses the placenta**, is **contraindicated among pregnant women** and is contraindicated in combination with a statin.",
      "**Fenofibrate**, which is **commonly prescribed** and is the fibrate of choice when a statin is needed.",
      "**Clofibrate.**",
      "**Bezafibrate.**",
      "**Ciprofibrate.**"
    ]},
    {t:"note", tone:"red", title:"Renal handling {MK}", text:"The fibrates are excreted renally, so excretion is impaired in renal failure. If the patient has renal insufficiency, fibrates are contraindicated and a statin is given instead. The trans asks which statin can be given in a patient with renal failure, and the answer given is atorvastatin."},
    {t:"key", label:"Mechanism of action", items:[
      "They **activate the peroxisome proliferator activated receptor alpha**, and by activating this it will enhance apoA-1 and apoA-2.",
      "**ApoC-II synthesis**, described in the trans as an inhibitor of LPL, will increase lipoprotein lipase depression in the muscles, thereby reducing triglycerides.",
      "There is increased fatty acid oxidation in the hepatocyte, thereby reducing triglyceride."
    ]},
    {t:"case", label:"Query", prompt:"If you enhance apoA-1 and apoA-2, which among the lipoprotein parameters will increase or decrease?"},
    {t:"note", tone:"teal", title:"Answer", text:"HDL is increased."},
    {t:"note", tone:"orange", title:"The main goal, stated plainly {MK}", text:"If triglyceride is increased and LDL is not elevated, you do not give statins; instead give fibrates. The fibrates are the drug of choice for hypertriglyceridemia, that is raised VLDL, and for dysbetalipoproteinemia."},
    {t:"key", label:"The beta shift phenomenon with fibrates", items:[
      "Further removal of triglyceride by lipoprotein lipase leads to an increase of LDL level and decreased triglyceride."
    ]},
    {t:"key", label:"Toxicity of the fibrates", items:[
      "**Gastrointestinal symptoms.**",
      "**Rashes.**",
      "**Arrhythmias.**",
      "**Hypokalemia.**",
      "**Raised ALT and ALP blood levels.**",
      "**Myopathy, with gemfibrozil plus statins.**",
      "Avoid in liver dysfunction, in renal dysfunction, in gallstones (where clofibrate has an increased risk for forming gallstones because of raised cholesterol), **in children** and **in pregnancy**."
    ]}
  ]},
  {id:"s16", title:"XVI. Omega-3 fatty acid ethyl esters", blocks:[
    {t:"key", label:"The agents", items:[
      "**Eicosapentaenoic acid**, written in the trans as eicosapentanoic acid.",
      "**Docosahexaenoic acid.**",
      "**Icosapent ethyl**, which is FDA approved as adjunct therapy for patients with hypertriglyceridemia at `4 g` per day, contains **no DHA**, and carries an **increased risk of atrial fibrillation and flutter**."
    ]},
    {t:"key", label:"Fish oil supplements", items:[
      "They should only be considered for individuals with heart disease or high triglyceride levels.",
      "They **reduce VLDL triglyceride**.",
      "They are an adjunct to diet for treatment of an adult with severe hypertriglyceridemia."
    ]},
    {t:"key", label:"Mechanism and place in therapy", items:[
      "They **also activate PPAR-alpha, by reducing triglyceride**.",
      "They are not routinely indicated, only in those patients at increased risk for developing ASCVD, because the adverse effect is bleeding."
    ]},
    {t:"key", label:"Modifiable causes of high triglyceride, and the trial evidence", items:[
      "**Uncontrolled diabetes mellitus.**",
      "**Excessive alcohol intake.**",
      "**The REDUCE-IT trial of `2019`**: patients with high triglyceride plus icosapent had decreased cardiovascular events.",
      "**ADA `2021`** recommended its use in patients with diabetes and ASCVD or other cardiovascular risk factors who are on a statin, have well-controlled LDL-C, but with elevated triglyceride of `135` to `499`."
    ]},
    {t:"key", label:"Adverse effects", items:[
      "**Arthralgia.**",
      "**Nausea.**",
      "**Fishy burps.**",
      "**Dyspepsia.**",
      "**Increased LDL-C.**",
      "**Prolonged bleeding time.**"
    ]}
  ]},
  {id:"s17", title:"XVII. PCSK9 inhibitors", blocks:[
    {t:"key", label:"The two antibodies", items:[
      "**Alirocumab.**",
      "**Evolocumab.**"
    ]},
    {t:"key", label:"Mechanism of action", items:[
      "They **reduce degradation of the LDL receptor**, because in the presence of PCSK9 the LDL receptor plus LDL complex will be degraded and will not be recycled.",
      "They give a lower risk for myocardial infarction, stroke and unstable angina.",
      "They **lower LDL-C as adjunct treatment**.",
      "Since you reduce the synthesis of PCSK9, more LDL receptors would be available, increasing the clearance of the LDL level."
    ]},
    {t:"case", label:"Query", prompt:"What parameter do you monitor in a patient on a PCSK9 inhibitor?"},
    {t:"note", tone:"teal", title:"Answer", text:"LDL, which will decrease."},
    {t:"key", label:"Place in therapy and practical detail", items:[
      "**Not considered first line.**",
      "**Only for those responsive with statin.**",
      "**Not available in the Philippines.**",
      "**Cost effectiveness: `30,000` per injection.**",
      "**Adverse effect: injection site.**",
      "Given subcutaneously, every `2` weeks or once a month.",
      "LDL-C is measured `4` to `8` weeks after initiating the antibody.",
      "Inhibits PCSK9 availability for `2` to `3` weeks after administration, after which LDL-C rises."
    ]}
  ]},
  {id:"s18", title:"XVIII. Inclisiran, the RNAi inhibitor of PCSK9", blocks:[
    {t:"flow", style:"vertical", nodes:[
      {t:"Inclisiran given", sub:"A small interfering RNA"},
      {t:"Inhibits the hepatic translation of PCSK9", sub:"Proprotein convertase subtilisin-kexin type 9"},
      {t:"Upregulates the number of LDL receptors on the hepatocytes", sub:"Because fewer receptors are destroyed"},
      {t:"Decreased LDL levels", sub:"The therapeutic effect"}
    ]},
    {t:"key", label:"Inclisiran in detail", items:[
      "Reduces LDL-C by about `50%` and reduces plasma levels of PCSK9.",
      "Given **subcutaneously**, it lowers LDL-C for `180` days, which gives **twice a year subcutaneous dosing**.",
      "After a single dose, reduction in LDL-C is apparent in `14` days and remains reduced by `53%` at `6` months.",
      "No dosage adjustment in renal or liver failure.",
      "**Adverse effects: injection site reactions and bronchitis.**",
      "**Contraindicated in pregnancy.**"
    ]}
  ]},
  {id:"s19", title:"XIX. Lomitapide, the MTP inhibitor", blocks:[
    {t:"figure", slot:"m20-f16", title:"Figure No. 16 Lomitapide", cap:"Lomitapide blocking microsomal triglyceride transfer protein in the enterocyte or hepatocyte, so apoB cannot be lipidated into chylomicron or VLDL; mipomersen is shown acting on the apoB mRNA in the same cell."},
    {t:"key", label:"Lomitapide", items:[
      "FDA-approved as an adjunct to diet for lowering LDL-C, total cholesterol, apoB and non-HDL lipoprotein in patients with homozygous familial hypercholesterolemia.",
      "MTP would facilitate the transfer of triglyceride and apoB-48 or apoB-100 to cholesteryl ester. If you block MTP, there is a decrease in the synthesis of chylomicrons and LDL."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Lomitapide inhibits assembly of apoB-containing lipoprotein", sub:"At the microsomal triglyceride transfer protein"},
      {t:"In the liver: decreased VLDL", sub:"And therefore decreased LDL"},
      {t:"In the enterocytes: decreased chylomicron", sub:"The exogenous arm is cut too"}
    ]}
  ]},
  {id:"s20", title:"XX. Evinacumab, the ANGPTL3 inhibitor", blocks:[
    {t:"figure", slot:"m20-f17", title:"Figure No. 17 Evinacumab", cap:"Evinacumab blocking angiopoietin-like protein 3, releasing lipoprotein lipase from inhibition and so lowering VLDL and LDL by an LDL-receptor independent route."},
    {t:"key", label:"Evinacumab-dgnb", items:[
      "**Evinacumab is an ANGPTL3 inhibitor.**",
      "ANGPTL3 would inhibit lipoprotein lipase, so giving an inhibitor would enhance LPL, facilitating the degradation of VLDL to IDL."
    ]}
  ]},
  {id:"s21", title:"XXI. Antisense oligonucleotide inhibitors", blocks:[
    {t:"figure", slot:"m20-f18", title:"Figure No. 18 Antisense Oligonucleotide Inhibitors", cap:"Target mRNA degradation by siRNA or antisense oligonucleotide, with the four targets and their lipid effects set out beneath."},
    {t:"table", title:"The four antisense or RNA-directed targets", head:["Target","Drug"], rows:[
      ["PCSK9 inhibitor","Inclisiran"],
      ["Apo-C III inhibitor","Volanesorsen"],
      ["Apo little a inhibitor","Pelacarsen"],
      ["ANGPTL3 inhibitor","Evinacumab"]
    ]},
    {t:"figure", slot:"m20-f19", title:"Figure No. 19 Mipomersen", cap:"Normal apoB translation on the left, and on the right the antisense oligonucleotide binding apoB mRNA so that the message is degraded instead of translated."},
    {t:"key", label:"Antisense inhibition of apoB-100 synthesis: mipomersen", items:[
      "It **targets apoB-100 in the liver**.",
      "It **binds to the mRNA of apoB-100**.",
      "This gives **degradation of apoB-100 mRNA**.",
      "It is **contraindicated in patients with liver disease**."
    ]}
  ]},
  {id:"s22", title:"XXII. CETP inhibitors", blocks:[
    {t:"figure", slot:"m20-f20", title:"Figure No. 20 CETP Inhibitors", cap:"Cholesteryl ester transfer protein exchanging cholesteryl ester from HDL for triglyceride in VLDL and LDL, with LCAT, the ABC transporters and the macrophage shown in the arterial wall."},
    {t:"key", label:"The three agents, identified by the letters CET in the middle of the name", items:[
      "**AnaCETrapib.**",
      "**DalCETrapib.**",
      "**TorCETrapib**, which was removed from the market because of adverse effects, namely **myocardial infarction and death**."
    ]}
  ]},
  {id:"s23", title:"XXIII. Summary of lipid-modifying effects", blocks:[
    {t:"figure", slot:"m20-f21", title:"Figure No. 21 Lipid-modifying effects of antihyperlipidemic drugs", cap:"The whole therapeutic field with each class's effect on LDL, triglyceride and HDL marked by arrow."},
    {t:"table", title:"Table No. 5 Lipid-modifying effects of antihyperlipidemic drugs", head:["Drugs or drug groups","LDL","HDL","Triglyceride"], rows:[
      ["Atorvastatin, rosuvastatin, simvastatin","`-25` to `-50%`","`+5` to `+15%`","Marked fall"],
      ["Lovastatin, pravastatin","`-25` to `-40%`","`+5` to `+10%`","Fall"],
      ["Fluvastatin","`-20` to `-30%`","`+5` to `+10%`","Fall"],
      ["Resins","`-15` to `-25%`","`+5` to `+10%`","Little or no change"],
      ["Ezetimibe","`-20%`","`+5%`","Little or no change"],
      ["Niacin","`-15` to `-25%`","`+25` to `+35%`","Marked fall"],
      ["Gemfibrozil","`-10` to `-15%`","`+15` to `+20%`","Marked fall"]
    ]},
    {t:"key", label:"When to treat with a drug combination", items:[
      "When VLDL is significantly increased during treatment of hypercholesterolemia with a resin.",
      "**When LDL and VLDL are elevated initially.**",
      "When LDL or VLDL is not normalized with a single agent.",
      "When elevated lipoprotein little a or HDL deficiency coexists with other hyperlipidemias."
    ]}
  ]},
  {id:"s24", title:"XXIV. Lipoprotein disorders and secondary causes", blocks:[
    {t:"key", label:"The disorders named", items:[
      "**Primary hyperlipoproteinemia**, which covers primary dyslipoproteinemia, familial hypertriglyceridemia, familial combined hyperlipoproteinemia and familial dysbetalipoproteinemia.",
      "**Primary hypocholesterolemia.**",
      "**Secondary hyperlipoproteinemia.**"
    ]},
    {t:"note", tone:"orange", title:"Rule it out first", text:"Before you diagnose a lipoprotein disorder, you need to first identify whether there is already a secondary cause of hyperlipidemia."},
    {t:"table", title:"Secondary causes and what each does to the lipids", head:["Cause","Effect on lipids"], rows:[
      ["Type 2 diabetes mellitus","HDL down, triglyceride up"],
      ["Hypothyroidism","LDL up, from decreased receptor activity; triglyceride up, HDL down"],
      ["Chronic renal failure","Triglyceride up, secondary to decreased lipoprotein lipase activity"],
      ["Nephrotic syndrome","HDL down; increased hepatic synthesis of LDL; VLDL up"],
      ["Obesity","Dyslipidemia with resistance to insulin and hypertension, leading to triglyceride up and HDL down"],
      ["Alcohol","Triglyceride synthesis up"],
      ["Diuretics, thiazide and loop","VLDL and LDL up"],
      ["Beta blockers","VLDL and LDL up; with intrinsic sympathomimetic activity, little or no effect on VLDL or HDL"],
      ["Oral contraceptives, estrogen","VLDL and HDL up, LDL down"],
      ["Oral contraceptives, progesterone","LDL up, HDL down"],
      ["Corticosteroids","Triglyceride up, HDL down"]
    ]},
    {t:"table", title:"Fredrickson classification of primary hyperlipidemia {MK}", head:["Type","Cause","Treatment"], rows:[
      ["Type 1","Deficiency of lipoprotein lipase","Low fat diet, no drug treatment"],
      ["Type 2a","Defects in the synthesis or processing of LDL receptors","Cholestyramine, niacin, statin, or statin plus PCSK9 inhibitor"],
      ["Type 2b","Overproduction of VLDL by the liver","Same as type 2a"],
      ["Type 3","Either overproduction or underutilization of IDL, due to mutant apolipoprotein E","Niacin, fenofibrate or statin"],
      ["Type 4","Overproduction and/or decreased removal of VLDL and triglyceride in serum","Diet, niacin, and/or fenofibrate"],
      ["Type 5","Either increased production or decreased clearance of VLDL and chylomicrons, usually a genetic defect","Diet, niacin, and/or fenofibrate, statin"]
    ]},
    {t:"key", label:"Dietary management of hyperlipoproteinemia", items:[
      "Limiting total calories from fat to `20` to `25%` of daily intake.",
      "Saturated fats under `7%` and cholesterol to under `200 mg/dL`.",
      "Use of complex carbohydrates and fiber is recommended, and cis-monounsaturated fats should predominate.",
      "Weight reduction, caloric restriction and avoidance of alcohol are especially important for patients with elevated VLDL.",
      "Fish oil, that is omega-3 fatty acid, activates PPAR-alpha and can reduce triglyceride in some patients."
    ]}
  ]},
  {id:"s25", title:"XXV. The trans's own cases", blocks:[
    {t:"case", label:"Question 1", prompt:"A patient with hypertriglyceridemia is started on a fibrate. What is the primary mechanism of action of this class of drugs? A. Activation of peroxisome proliferator-activated receptor alpha. B. Binding of bile acids in the intestine. C. Inhibition of HMG-CoA reductase. D. Inhibition of cholesterol absorption from the small intestine."},
    {t:"note", tone:"teal", title:"Answer A, with the trans's rationale", text:"Fibrates activate PPAR-alpha, a nuclear receptor that upregulates lipoprotein lipase, leading to increased clearance of triglyceride-rich lipoproteins and reduced VLDL synthesis. This lowers triglycerides and modestly raises HDL. The other options describe the actions of bile acid sequestrants, statins or ezetimibe, not fibrates."},
    {t:"case", label:"Question 2", prompt:"Which of the following classes of drugs is most effective at lowering LDL cholesterol and has been shown to reduce cardiovascular mortality? A. Statins. B. Niacin. C. Omega-3 fatty acids. D. PCSK9 inhibitors."},
    {t:"note", tone:"teal", title:"Answer A, with the trans's rationale", text:"Statins inhibit HMG-CoA reductase, the rate-limiting enzyme in cholesterol synthesis, leading to upregulation of LDL receptors and a marked reduction in LDL cholesterol."},
    {t:"case", label:"Question 3", prompt:"A `72` year old man with hyperlipidemia and renal insufficiency has been treated with high-intensity atorvastatin for `6` months. His LDL-C is `131 mg/dL`, triglycerides `710 mg/dL` and HDL-C `32 mg/dL`. His physician wishes to add another agent. Which is the best option? A. Fenofibrate. B. Niacin. C. Colestipol. D. Gemfibrozil."},
    {t:"note", tone:"teal", title:"Answer B, with the trans's rationale", text:"Niacin should be given because the goal is to significantly increase HDL. Colestipol should not be given due to high triglyceride; bile acid-binding resins are contraindicated in triglyceride of more than `400 mg/dL`. Fenofibrate may increase HDL levels but has minimal risk for myopathy."},
    {t:"case", label:"Question 4", prompt:"A patient on high-dose statin therapy develops muscle aches and weakness. This side effect is a concern for a rare but serious condition. Which condition is most likely to be associated with these symptoms? A. Rhabdomyolysis. B. Gastrointestinal distress. C. Flushing and pruritus. D. Hepatotoxicity."},
    {t:"note", tone:"teal", title:"Answer A, with the trans's rationale", text:"Gastrointestinal distress is more common with bile acid-binding resins. Flushing and pruritus are typical of niacin. Hepatotoxicity is a possible statin side effect, but the key concern with muscle symptoms is rhabdomyolysis."},
    {t:"case", label:"Question 5", prompt:"A patient is prescribed a bile acid-binding resin. Which of the following is a common adverse effect associated with this drug class? A. Myopathy. B. Hepatotoxicity. C. Gastrointestinal discomfort, such as constipation and bloating. D. Flushing and pruritus."},
    {t:"note", tone:"teal", title:"Answer C, with the trans's rationale", text:"Bile acid-binding resins are not absorbed systemically, so their side effects are mainly gastrointestinal, such as constipation, bloating, nausea and an unpleasant gritty taste. Myopathy is seen with statins. Hepatotoxicity is possible with statins and niacin. Flushing and pruritus are classic with niacin."},
    {t:"case", label:"Question 6", prompt:"A `50` year old man with a history of a mild myocardial infarction was discovered to have low serum HDL cholesterol and a moderately high serum triglyceride level. His serum total and LDL cholesterol concentrations were well below the upper limit of normal. Which drug is likely to result in the greatest lowering of his triglyceride and elevation of his HDL? A. Cholestyramine. B. Ezetimibe. C. Gemfibrozil. D. Lovastatin."},
    {t:"note", tone:"teal", title:"Answer C, with the trans's rationale", text:"Gemfibrozil is a fibrate, a class that activates PPAR-alpha. This activation increases the synthesis of apolipoproteins A-I and A-II, which elevates HDL, and increases the activity of lipoprotein lipase, leading to rapid clearance and marked lowering of triglycerides, typically by `20` to `50%`."},
    {t:"case", label:"Question 7", prompt:"Don Juan is a `50` year old salesperson, diagnosed with high total cholesterol and high blood pressure four years ago and put on a statin and `2.5 mg` ramipril. His statin has been steadily increased to `40 mg` per day. He admits he has been eating fresh grapefruit and drinking grapefruit juice in recent months, and a preliminary diagnosis of myopathy is made. Which of the following statins is not affected by ingesting large amounts of grapefruit? A. Rosuvastatin. B. Atorvastatin. C. Lovastatin. D. Simvastatin."},
    {t:"note", tone:"teal", title:"Answer A, with the trans's rationale", text:"Atorvastatin, lovastatin and simvastatin are major substrates metabolized by the cytochrome P450 3A4 enzyme pathway in the intestines and liver."},
    {t:"case", label:"Question 8", prompt:"A `50` year old woman with a strong family history of coronary artery disease has had blood pressures from `150/95` to `130/85 mm Hg` over three visits, and `140/90 mm Hg` today. Her lipids are triglycerides `350 mg/dL` (normal under `150`), cholesterol `290 mg/dL` (desirable under `200`), LDL `190 mg/dL` (normal under `130`) and HDL `40 mg/dL` (desirable over `40`). Treatment with rosuvastatin and losartan is initiated. Which serum finding is most likely? A. Decreased triglycerides, decreased HDL-C. B. Decreased triglycerides, increased HDL-C. C. Increased triglycerides, decreased HDL-C. D. Increased triglycerides, increased HDL-C."},
    {t:"note", tone:"teal", title:"Answer B, with the trans's rationale", text:"Rosuvastatin primarily lowers LDL, but it also decreases triglycerides and modestly increases HDL."},
    {t:"case", label:"Question 9", prompt:"Carla Ang, a `40` year old overweight woman, sought advice at a routine checkup. Her lipids are triglycerides `400 mg/dL` (normal under `150`), cholesterol `200 mg/dL` (desirable under `200`), LDL `30 mg/dL` (under `100` optimal, over `130` high) and HDL `102 mg/dL` (desirable over `40`). Which drug would be contraindicated as monotherapy for Carla? A. Clofibrate. B. Cholestyramine. C. Fenofibrate. D. Rosuvastatin."},
    {t:"note", tone:"teal", title:"Answer B, with the trans's rationale", text:"She already has marked hypertriglyceridemia at `400 mg/dL`. Bile acid sequestrants such as cholestyramine can increase triglycerides, so they should be avoided as monotherapy in significant hypertriglyceridemia."},
    {t:"case", label:"Question 10", prompt:"A `60` year old professor with hyperlipidemia, hypertension and diabetes was given a medication. Before treatment his triglycerides were `1000 mg/dL`, cholesterol `450 mg/dL`, LDL `120 mg/dL`, VLDL `500 mg/dL` and HDL `20 mg/dL`. Six months after starting medication they were triglycerides `300`, cholesterol `200`, LDL `90`, VLDL `150` and HDL `40 mg/dL`. What is the most common adverse effect of the medicine that was given to him? A. Flushing. B. Gallstones. C. Hypoglycemia. D. Rhabdomyolysis."},
    {t:"note", tone:"teal", title:"Answer A, with the trans's rationale", text:"The medication is most consistent with niacin, or nicotinic acid. The clue is the combination of lower triglycerides, lower VLDL, lower LDL and especially higher HDL. Niacin's most common and classic adverse effect is flushing, caused by prostaglandin-mediated cutaneous vasodilation."}
  ]},
  {id:"s26", title:"XXVI. Final review", blocks:[
    {t:"checks", items:[
      {k:"Lipoprotein shell",v:"Phospholipid monolayer, free cholesterol and apolipoproteins"},
      {k:"Lipoprotein core",v:"Triglycerides and cholesteryl esters"},
      {k:"ApoB-48",v:"Chylomicrons"},
      {k:"ApoB-100",v:"VLDL, IDL, LDL and lipoprotein little a"},
      {k:"ApoA-1",v:"HDL, and the ligand for reverse cholesterol transport"},
      {k:"ApoC-II",v:"Cofactor for lipoprotein lipase; apoA-5 is the facilitator"},
      {k:"Density and size",v:"Strongly inverse: bigger means less dense"},
      {k:"Atherosclerosis",v:"Oxidized LDL disrupts endothelium, less nitric oxide, impaired flow"},
      {k:"Risk factors",v:"Cigarette smoking, diabetes, hypertension"},
      {k:"Chylomicron remnant uptake",v:"ApoE mediated endocytosis in the liver"},
      {k:"LDL synthesis",v:"VLDL to IDL by LPL, then IDL to LDL by LPL and hepatic lipase"},
      {k:"LDL clearance",v:"`40` to `60%` by the hepatic LDL receptor"},
      {k:"Sterol regulatory element-binding protein",v:"Low hepatic cholesterol turns on both the LDL receptor and PCSK9"},
      {k:"PCSK9",v:"Sends the LDL receptor for degradation so it is not recycled"},
      {k:"Reverse cholesterol transport",v:"ABCA1 then ABCG1, then the SRB1 direct or CETP indirect pathway"},
      {k:"Statin mechanism",v:"Inhibit HMG-CoA reductase, the rate-limiting step"},
      {k:"Statin timing",v:"At night, except pitavastatin, atorvastatin and rosuvastatin"},
      {k:"Statins on CYP3A4",v:"Simvastatin, atorvastatin, lovastatin; grapefruit matters for these"},
      {k:"Statins with no metabolic enzyme",v:"Pravastatin, which may undergo sulfation"},
      {k:"SAL",v:"Simvastatin, atorvastatin, lovastatin: the active systemic metabolites"},
      {k:"High-intensity statins",v:"Atorvastatin `40` to `80 mg`, rosuvastatin `20` to `40 mg`"},
      {k:"SSHARPD",v:"Small size, hepatic dysfunction, hypothyroidism, advanced age, renal dysfunction, perioperative, drugs"},
      {k:"Never combine",v:"Statin with gemfibrozil, and statin with niacin"},
      {k:"Statin in renal failure",v:"Atorvastatin"},
      {k:"Statin in children",v:"Pravastatin, from age `8` and above"},
      {k:"Bempedoic acid",v:"Inhibits ATP citrate lyase, upstream of HMG-CoA reductase"},
      {k:"Ezetimibe",v:"Inhibits NPC1L1; lowers LDL by only `15` to `20%`"},
      {k:"Resins",v:"Colestipol, cholestyramine, colesevelam; safe in pregnancy"},
      {k:"Beta shift",v:"Resins raise triglyceride, so they are contraindicated in hypertriglyceridemia"},
      {k:"ABCD-MG",v:"Avoid in diverticulitis, bloating, constipation, drug interactions, malabsorption, gallstones"},
      {k:"Niacin effect",v:"HDL up `30` to `40%`, triglyceride down `35` to `45%`, LDL down `20` to `30%`"},
      {k:"Niacin flushing",v:"Prostaglandin-mediated; aspirin `30` minutes before"},
      {k:"Fibrate mechanism",v:"Activate PPAR-alpha, raising apoA-1 and apoA-2 and lipoprotein lipase"},
      {k:"Fibrate of choice with a statin",v:"Fenofibrate, never gemfibrozil"},
      {k:"Fibrates in renal failure",v:"Contraindicated; give a statin instead"},
      {k:"Icosapent ethyl",v:"`4 g` per day, no DHA, raises the risk of atrial fibrillation"},
      {k:"PCSK9 inhibitors",v:"Alirocumab, evolocumab; subcutaneous every `2` weeks or monthly"},
      {k:"Inclisiran",v:"LDL-C down about `50%`, twice yearly dosing, no renal or hepatic adjustment"},
      {k:"Lomitapide",v:"MTP inhibitor for homozygous familial hypercholesterolemia"},
      {k:"Evinacumab",v:"ANGPTL3 inhibitor, which frees lipoprotein lipase"},
      {k:"Mipomersen",v:"Antisense against apoB-100 mRNA; contraindicated in liver disease"},
      {k:"CETP inhibitors",v:"Anacetrapib, dalcetrapib and torcetrapib, the last withdrawn for MI and death"},
      {k:"Fredrickson type 1",v:"LPL deficiency; low fat diet, no drug treatment"},
      {k:"Fredrickson type 3",v:"Mutant apolipoprotein E; niacin, fenofibrate or statin"},
      {k:"Diet",v:"Fat `20` to `25%` of calories, saturated fat under `7%`, cholesterol under `200 mg/dL`"}
    ]}
  ]}
  ],
  summary: [
    "A lipoprotein has a phospholipid shell with free cholesterol and apolipoproteins, and a core of triglyceride and cholesteryl ester.",
    "Apolipoproteins are receptor ligands, enzyme cofactors and structural supports.",
    "ApoC-II activates lipoprotein lipase and apoA-I activates LCAT.",
    "Chylomicrons carry apoB-48.",
    "VLDL, IDL, LDL and lipoprotein little a carry apoB-100.",
    "HDL carries apoA-1.",
    "Density and size are strongly inversely related.",
    "Chylomicrons and VLDL are large, triglyceride-rich and protein-poor.",
    "LDL and HDL are small, protein-rich and cholesterol-ester-rich, so denser.",
    "In atherosclerosis blood flow is impaired by atheroma formation.",
    "Normal endothelium secretes nitric oxide to maintain vasodilation.",
    "Oxidized LDL formed with free radicals disrupts endothelial function.",
    "Cigarette smoking lowers HDL and impairs cholesterol retrieval.",
    "Smoking is cytotoxic to endothelium, oxidises lipoproteins and stimulates thrombogenesis.",
    "Diabetes and hypertension are the other named risk factors.",
    "Lifestyle modification is crucial alongside medication.",
    "Dietary fat is absorbed by Niemann Pick C-1 like protein in the small intestine.",
    "Cholesterol ester plus triglyceride plus apoB-48 makes the chylomicron.",
    "The chylomicron reaches blood by the thoracic duct.",
    "Lipoprotein lipase strips free fatty acids from the chylomicron.",
    "ApoC-II is the cofactor and apoA-5 the facilitator of lipoprotein lipase.",
    "The chylomicron remnant has proportionally more cholesterol and less triglyceride.",
    "Freed fatty acid is stored in adipose tissue and later sent to the liver.",
    "Hepatic free fatty acid is a precursor for triglyceride synthesis.",
    "The chylomicron remnant is endocytosed in the liver by an apoE mediated route.",
    "IDL has more cholesterol while VLDL has more triglyceride.",
    "VLDL becomes IDL by lipoprotein lipase, and IDL becomes LDL by LPL and hepatic lipase.",
    "LDL carries apolipoprotein B100 and may reach the artery.",
    "Forty to sixty percent of LDL is cleared by the hepatic LDL receptor.",
    "Chylomicron remnants are not precursors of LDL.",
    "Falling hepatic cholesterol activates SREBP.",
    "SREBP stimulates synthesis of both the LDL receptor and PCSK9.",
    "Without PCSK9 the LDL receptor is recycled after endocytosis.",
    "With PCSK9 bound, receptor and LDL are degraded together.",
    "Alirocumab and evolocumab are the PCSK9 inhibitor drugs.",
    "Statins lower hepatic cholesterol and so raise LDL receptor numbers.",
    "HDL is good cholesterol because of reverse cholesterol transport.",
    "HDL is anti-inflammatory, antioxidant, antiaggregatory, anticoagulant and profibrinolytic.",
    "LDL is bad cholesterol because oxidized apoB-100 forms atheroma.",
    "ApoA-1 binds ABCA1 to form pre-HDL or nascent HDL.",
    "Nascent HDL binds ABCG1 for further efflux, becoming mature HDL.",
    "The direct pathway sends HDL to the liver SRB1 receptor.",
    "The indirect pathway exchanges HDL cholesterol for VLDL triglyceride through CETP.",
    "The HDL and triglyceride complex is eventually excreted in bile.",
    "ApoA-1 makes up seventy percent of HDL protein.",
    "The main goal of therapy is reduction of LDL.",
    "Excessive triglyceride can lead to pancreatitis.",
    "Statins are first-line for dyslipidemia.",
    "Statins inhibit HMG-CoA reductase, the rate-limiting step of cholesterol synthesis.",
    "Statins give marked LDL reduction, lower VLDL and lower plasma cholesterol.",
    "Statins raise HDL only slightly by maintaining and upregulating apoA-1.",
    "All statins are oral and all undergo first-pass metabolism in the liver.",
    "Simvastatin and lovastatin are absorbed by simple diffusion.",
    "Pravastatin, atorvastatin and rosuvastatin are absorbed by OATP2.",
    "Statins are excreted in bile and urine.",
    "Lovastatin and simvastatin are prodrugs.",
    "Pravastatin and rosuvastatin are the exceptions to high lipid solubility.",
    "Fluvastatin is the exception to absorption varying from forty to seventy five percent.",
    "Pravastatin absorption is not enhanced by food.",
    "Pitavastatin, atorvastatin and rosuvastatin have the long half-lives.",
    "Pravastatin is the exception to protein-binding over ninety percent.",
    "Maximal cholesterol synthesis occurs at night, so most statins are given at night.",
    "Pitavastatin, atorvastatin and rosuvastatin may be given at any time.",
    "Simvastatin, atorvastatin and lovastatin are metabolised by CYP3A4.",
    "Fluvastatin, pitavastatin and rosuvastatin are metabolised by CYP2C9.",
    "Pravastatin has no metabolic enzyme but may undergo sulfation.",
    "Pravastatin and rosuvastatin are the choice with ketoconazole and verapamil.",
    "All statin metabolites inhibit HMG-CoA reductase except fluvastatin and pravastatin.",
    "Gemfibrozil interaction through glycosylation raises the risk of myositis.",
    "Pravastatin has less drug interaction, food interaction, myopathy risk and CNS penetration.",
    "Pravastatin and rosuvastatin are the choice after previous statin myopathy.",
    "High-intensity statins lower LDL-C by about fifty percent or more.",
    "Atorvastatin forty to eighty and rosuvastatin twenty to forty are high-intensity.",
    "Statins are hepatotoxic and need baseline liver function tests.",
    "The FDA in two thousand twelve stopped recommending routine transaminase monitoring.",
    "SSHARPD lists small body size, hepatic dysfunction and untreated hypothyroidism.",
    "SSHARPD also lists advanced age over eighty, renal dysfunction and perioperative periods.",
    "Drugs diminishing statin catabolism include gemfibrozil, cyclosporine, digoxin and warfarin.",
    "They also include macrolides, azoles, niacin, HIV protease inhibitors, amiodarone and nefazodone.",
    "Statins are contraindicated in pregnancy and lactation.",
    "Only the bile acid-binding resins are safe in pregnancy among the lipid drugs.",
    "Atorvastatin is the drug of choice in severe renal impairment.",
    "Gemfibrozil blocks statin uptake by OATP1B1 and interferes with glucuronidation.",
    "Fenofibrate is the fibrate to use if one must be combined with a statin.",
    "Pravastatin can be given routinely to children aged eight and above.",
    "Bempedoic acid inhibits ATP citrate lyase upstream of HMG-CoA reductase.",
    "Bempedoic acid was FDA approved in twenty twenty for HeFH and established ASCVD.",
    "Bempedoic acid causes hyperuricemia, raised creatinine kinase and tendon rupture.",
    "Bempedoic acid plasma concentrations are increased with fibrates.",
    "Ezetimibe inhibits NPC1L1 on the jejunal enterocyte.",
    "Ezetimibe lowers LDL by only fifteen to twenty percent.",
    "Colestipol, cholestyramine and colesevelam are the bile acid-binding resins.",
    "Resins bind bile acids and interrupt the enterohepatic circulation.",
    "The liver compensates by upregulating HMG-CoA reductase and LDL receptors.",
    "Adding a statin blocks the liver's compensatory cholesterol synthesis.",
    "The beta shift phenomenon is the rise in triglyceride caused by resins.",
    "Resins are contraindicated in hypertriglyceridemia.",
    "Resin adverse effects follow the mnemonic ABCD-MG.",
    "Resins are avoided in diverticulitis and cause bloating, dyspepsia and constipation.",
    "Cholestyramine and colestipol interact with thiazide, furosemide and propranolol.",
    "They also interact with L-thyroxine, digoxin and warfarin.",
    "Colesevelam has fewer drug interactions than the other two resins.",
    "Resins may cause vitamin K and folic acid malabsorption and gallstones.",
    "Niacin inhibits lipolysis of triglyceride by hormone sensitive lipase.",
    "Niacin inhibits synthesis and esterification of free fatty acid.",
    "Niacin lowers VLDL synthesis and enhances lipoprotein lipase activity.",
    "Niacin lowers the fractional clearance of apoA-1, raising HDL.",
    "Niacin takes three to six weeks for maximal effect, statins seven to ten days.",
    "Niacin raises HDL by thirty to forty percent.",
    "Niacin lowers triglyceride by thirty five to forty five percent.",
    "Niacin lowers LDL by twenty to thirty percent and lowers lipoprotein little a.",
    "Niacin flushing is prostaglandin-mediated cutaneous vasodilation.",
    "Aspirin is given thirty minutes before niacin to prevent flushing.",
    "Niacin also causes pruritus, rashes, dry skin and acanthosis nigricans.",
    "Niacin raises AST, glucose through insulin resistance, and uric acid.",
    "Niacin causes nausea, abdominal discomfort and myopathy with a statin.",
    "Niacin is not for pregnant mothers because it leads to birth defects.",
    "Gemfibrozil crosses the placenta and is contraindicated in pregnancy.",
    "Gemfibrozil is contraindicated in combination with a statin.",
    "Fenofibrate is commonly prescribed and is the fibrate of choice with a statin.",
    "Clofibrate, bezafibrate and ciprofibrate are the other fibrates.",
    "Fibrates are excreted renally and are contraindicated in renal insufficiency.",
    "Fibrates activate PPAR-alpha, enhancing apoA-1 and apoA-2.",
    "Fibrates increase hepatic fatty acid oxidation, reducing triglyceride.",
    "Fibrates are the drug of choice for hypertriglyceridemia and dysbetalipoproteinemia.",
    "If triglyceride is high but LDL is not, give a fibrate rather than a statin.",
    "Fibrate toxicity includes gastrointestinal symptoms, rashes, arrhythmias and hypokalaemia.",
    "Fibrates raise ALT and ALP and cause myopathy with gemfibrozil plus statins.",
    "Clofibrate carries an increased risk of gallstones because of raised cholesterol.",
    "Icosapent ethyl is FDA approved at four grams a day for hypertriglyceridemia.",
    "Icosapent ethyl contains no DHA and raises the risk of atrial fibrillation and flutter.",
    "Fish oil reduces VLDL triglyceride and also activates PPAR-alpha.",
    "Omega-3 esters are not routine because the adverse effect is bleeding.",
    "Uncontrolled diabetes and excessive alcohol are modifiable causes of high triglyceride.",
    "The REDUCE-IT trial of twenty nineteen showed fewer cardiovascular events with icosapent.",
    "The ADA in twenty twenty one recommended it with triglyceride of one thirty five to four ninety nine.",
    "Omega-3 adverse effects include arthralgia, nausea, fishy burps and prolonged bleeding time.",
    "PCSK9 inhibitors reduce degradation of the LDL receptor.",
    "PCSK9 inhibitors lower the risk of infarction, stroke and unstable angina.",
    "PCSK9 inhibitors are not first line and are only for those responsive to statins.",
    "PCSK9 inhibitors are not available in the Philippines and cost thirty thousand per injection.",
    "PCSK9 inhibitors are given subcutaneously every two weeks or monthly.",
    "LDL-C is measured four to eight weeks after starting the antibody.",
    "PCSK9 availability is inhibited for two to three weeks after a dose.",
    "Inclisiran reduces LDL-C by about fifty percent and lowers plasma PCSK9.",
    "Inclisiran lowers LDL-C for one hundred eighty days, so is dosed twice a year.",
    "After one inclisiran dose LDL-C falls by fourteen days and stays down fifty three percent at six months.",
    "Inclisiran needs no dose adjustment in renal or liver failure.",
    "Inclisiran causes injection site reactions and bronchitis and is contraindicated in pregnancy.",
    "Lomitapide is an MTP inhibitor approved for homozygous familial hypercholesterolemia.",
    "Blocking MTP decreases synthesis of chylomicrons and LDL.",
    "Evinacumab inhibits ANGPTL3, which otherwise inhibits lipoprotein lipase.",
    "Volanesorsen targets apoC-III and pelacarsen targets apolipoprotein little a.",
    "Mipomersen binds apoB-100 mRNA in the liver, causing its degradation.",
    "Mipomersen is contraindicated in patients with liver disease.",
    "Anacetrapib, dalcetrapib and torcetrapib are the CETP inhibitors.",
    "Torcetrapib was removed from the market for myocardial infarction and death.",
    "Resins lower LDL by fifteen to twenty five percent and raise HDL by five to ten.",
    "Ezetimibe lowers LDL by twenty percent and raises HDL by five percent.",
    "Niacin raises HDL by twenty five to thirty five percent.",
    "Gemfibrozil lowers LDL by only ten to fifteen percent but raises HDL by fifteen to twenty.",
    "Combination therapy is used when a single agent fails to normalise LDL or VLDL.",
    "Secondary causes must be excluded before diagnosing a lipoprotein disorder.",
    "Type 2 diabetes lowers HDL and raises triglyceride.",
    "Hypothyroidism raises LDL through decreased receptor activity.",
    "Chronic renal failure raises triglyceride through decreased lipoprotein lipase activity.",
    "Nephrotic syndrome lowers HDL and raises hepatic LDL synthesis and VLDL.",
    "Thiazide and loop diuretics raise VLDL and LDL.",
    "Beta blockers raise VLDL and LDL unless they have intrinsic sympathomimetic activity.",
    "Estrogen raises VLDL and HDL and lowers LDL, while progesterone raises LDL and lowers HDL.",
    "Corticosteroids raise triglyceride and lower HDL.",
    "Fredrickson type 1 is lipoprotein lipase deficiency, treated by a low fat diet alone.",
    "Fredrickson type 2a is defective LDL receptor synthesis or processing.",
    "Fredrickson type 2b is overproduction of VLDL by the liver.",
    "Fredrickson type 3 is mutant apolipoprotein E affecting IDL.",
    "Fredrickson type 4 is overproduction or decreased removal of VLDL and triglyceride.",
    "Fredrickson type 5 is a genetic defect raising VLDL and chylomicrons.",
    "Diet should limit total calories from fat to twenty to twenty five percent.",
    "Saturated fat should be under seven percent and cholesterol under two hundred.",
    "Complex carbohydrates, fiber and cis-monounsaturated fats are recommended."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What forms the shell of a lipoprotein?", lvl:1, opts:["A phospholipid monolayer with free cholesterol and apolipoproteins", "A phospholipid bilayer studded with cholesteryl ester", "A protein cage enclosing a triglyceride droplet", "A glycoprotein coat continuous with the plasma membrane"], a:0, r:"The shell is a **phospholipid monolayer** with **free cholesterol interspersed** and apolipoproteins embedded on the surface (Sec. II)."},
  {q:"What is in the core of a lipoprotein?", lvl:1, opts:["Free cholesterol and phospholipid", "Apolipoproteins and free fatty acid only", "Glycogen granules and water", "Triglycerides and cholesteryl esters"], a:3, r:"The core is hydrophobic and lipid-soluble, holding triglycerides and cholesteryl esters (Sec. II)."},
  {q:"Which apolipoprotein activates lipoprotein lipase?", lvl:1, opts:["ApoA-I", "ApoB-100", "ApoC-II", "ApoE"], a:2, r:"**ApoC-II activates lipoprotein lipase**, while apoA-I activates LCAT (Sec. II)."},
  {q:"Which apolipoprotein activates LCAT?", lvl:1, opts:["ApoC-II", "ApoA-I", "ApoB-48", "ApoA-5"], a:1, r:"**ApoA-I activates LCAT** (Sec. II)."},
  {q:"Which lipoprotein carries apoB-48?", lvl:1, opts:["Chylomicrons", "VLDL particles", "LDL particles", "HDL particles"], a:0, r:"**Chylomicrons contain apoB-48** (Sec. II)."},
  {q:"Which particles carry apoB-100?", lvl:1, opts:["Chylomicrons and chylomicron remnants only", "HDL and nascent HDL only", "Only LDL and lipoprotein little a", "VLDL, IDL, LDL and lipoprotein little a"], a:3, r:"VLDL, IDL, LDL and Lp(a) contain apoB-100 (Sec. II)."},
  {q:"Which apolipoprotein marks HDL?", lvl:1, opts:["ApoA-1", "ApoB-100", "ApoB-48", "ApoC-II"], a:0, r:"**HDL contains apoA-1** (Sec. II)."},
  {q:"What is the relationship between lipoprotein density and size?", lvl:1, opts:["A strong direct relationship", "A strong inverse relationship", "No consistent relationship at all", "Inverse only for the chylomicrons"], a:1, r:"There is a strong inverse relationship between density and size (Sec. II)."},
  {q:"Why are chylomicrons and VLDL less dense?", lvl:1, opts:["They contain more protein and cholesterol ester than the others", "They contain a higher proportion of triglycerides and relatively less protein", "They carry no apolipoproteins on their surface at all", "They have no hydrophobic core of any kind"], a:1, r:"Larger lipoproteins such as chylomicrons and VLDL contain a higher proportion of triglycerides and relatively less protein (Sec. II)."},
  {q:"Why are LDL and HDL denser?", lvl:1, opts:["They have a higher proportion of protein and cholesterol esters", "They contain more triglyceride than the larger particles", "They contain no phospholipid in their shells", "They are bound to plasma albumin in the circulation"], a:0, r:"Smaller lipoproteins such as LDL and HDL have a higher proportion of protein and cholesterol esters, making them denser (Sec. II)."},
  {q:"What does the normal endothelium secrete to maintain vasodilation?", lvl:1, opts:["Nitric oxide", "Endothelin-1", "Thromboxane A2", "Angiotensin II"], a:0, r:"Normally the endothelium secretes nitric oxide to maintain vasodilation (Sec. III)."},
  {q:"What disrupts endothelial function in atherosclerosis?", lvl:1, opts:["Oxidized LDL, formed with free radicals", "Reduced circulating HDL on its own", "Excess nitric oxide production", "Loss of apoA-1 from the plasma"], a:0, r:"In the presence of oxidized LDL, formed with free radicals, endothelial function is disrupted (Sec. III)."},
  {q:"Which is NOT one of the five named effects of cigarette smoking?", lvl:1, opts:["A measurable decrease in circulating HDL concentration", "Direct inhibition of hepatic HMG-CoA reductase activity", "Impairment of cholesterol retrieval from the peripheral tissue", "Stimulation of thrombogenesis within the damaged vessel wall"], a:1, r:"Smoking decreases HDL, impairs cholesterol retrieval, is cytotoxic to endothelium, increases oxidation of lipoproteins and stimulates thrombogenesis (Sec. III)."},
  {q:"Which protein absorbs dietary cholesterol in the small intestine?", lvl:1, opts:["Niemann Pick C-1 like protein", "Microsomal triglyceride transfer protein", "Scavenger receptor class B type 1", "Cholesteryl ester transfer protein"], a:0, r:"Dietary fat is absorbed in the small intestine by Niemann Pick C-1 like protein (Sec. IV)."},
  {q:"What three components make up a chylomicron?", lvl:1, opts:["Cholesterol ester, triglyceride and apoB-100", "Free cholesterol, phospholipid and apoA-1", "Cholesterol ester, triglyceride and apoB-48", "Triglyceride, free fatty acid and apoE"], a:2, r:"Cholesterol ester plus triglyceride plus B48 equals chylomicron (Sec. IV)."},
  {q:"By which route does the chylomicron reach the bloodstream?", lvl:1, opts:["The portal vein", "The thoracic duct", "The hepatic artery", "The splenic vein"], a:1, r:"The chylomicron goes to the thoracic duct and then to the bloodstream (Sec. IV)."},
  {q:"Which enzyme degrades the chylomicron in the bloodstream?", lvl:1, opts:["Hormone sensitive lipase", "Lipoprotein lipase", "Hepatic lipase alone", "Pancreatic lipase"], a:1, r:"In the bloodstream, the chylomicron is acted upon by lipoprotein lipase (Sec. IV)."},
  {q:"Which apolipoprotein is the facilitator at the lipoprotein lipase step?", lvl:1, opts:["ApoA-5", "ApoC-II", "ApoB-48", "ApoE"], a:0, r:"**ApoA-5 is the facilitator**, remembered as A5 equals Five equals Facilitator, while apoC-II is the cofactor (Sec. IV)."},
  {q:"Which has more cholesterol, the chylomicron or its remnant?", lvl:1, opts:["The chylomicron, because it starts with more of everything", "The remnant, because triglyceride and not cholesterol is degraded", "They have exactly the same cholesterol content", "Neither carries any cholesterol at all"], a:1, r:"Triglyceride is degraded, not the cholesterol. The chylomicron has more triglyceride, the remnant more cholesterol (Sec. IV)."},
  {q:"Where is the fatty acid released by lipoprotein lipase first stored?", lvl:1, opts:["In the adipose tissue", "In the hepatocyte directly", "In the skeletal muscle only", "In the arterial wall"], a:0, r:"It is **stored in the adipose tissue** (Sec. IV)."},
  {q:"What mediates endocytosis of the chylomicron remnant by the liver?", lvl:1, opts:["ApoB-48", "ApoE", "ApoA-1", "ApoC-II"], a:1, r:"The remnant would be endocytosed in the liver, which is apoE mediated activity (Sec. IV)."},
  {q:"Which has more cholesterol, VLDL or IDL?", lvl:1, opts:["VLDL, while IDL has more triglyceride", "They carry identical cholesterol loads", "IDL, while VLDL has more triglyceride", "Neither carries measurable cholesterol"], a:2, r:"IDL has more cholesterol, VLDL has more triglyceride (Sec. IV)."},
  {q:"What is the sequence of LDL synthesis?", lvl:1, opts:["Chylomicron to remnant to IDL and then onward to LDL in plasma", "VLDL to IDL by LPL, then IDL to LDL by LPL and hepatic lipase", "HDL to IDL to LDL by CETP alone", "LDL is secreted directly by the hepatocyte"], a:1, r:"VLDL via LPL gives IDL; IDL via LPL and hepatic lipase gives LDL (Sec. IV)."},
  {q:"What proportion of LDL is cleared from plasma by the liver?", lvl:1, opts:["About `10` to `20%`", "`80` to `90%`", "`40` to `60%`", "Under `5%`"], a:2, r:"`40` to `60%` of LDL are cleared from the plasma by the liver via binding to the LDL receptor (Sec. IV)."},
  {q:"What does falling hepatic cholesterol activate?", lvl:1, opts:["Cholesteryl ester transfer protein", "Microsomal triglyceride transfer protein alone", "Sterol regulatory element-binding protein", "Hormone sensitive lipase"], a:2, r:"A decrease in cholesterol content in the liver activates SREBP (Sec. V)."},
  {q:"Which two products does SREBP stimulate the synthesis of?", lvl:1, opts:["The LDL receptor and apoA-1", "PCSK9 and lipoprotein lipase", "HMG-CoA reductase and CETP", "The LDL receptor and PCSK9"], a:3, r:"SREBP stimulates the synthesis of LDL-receptor and PCSK9 (Sec. V)."},
  {q:"What normally happens to the LDL receptor after endocytosis?", lvl:1, opts:["It is degraded along with the LDL", "It is recycled to the cell surface", "It is secreted into the bile unchanged", "It is transferred to the HDL particle"], a:1, r:"The LDL is catabolized, after which the LDL receptor is recycled (Sec. V)."},
  {q:"What does PCSK9 do to the LDL receptor?", lvl:1, opts:["It increases the affinity of the receptor for LDL", "It transports the receptor to the nucleus", "It binds the complex so receptor and LDL are degraded together", "It converts the receptor into a remnant receptor"], a:2, r:"In the presence of PCSK9, PCSK9 binds to the LDL receptor complex and they are degraded together, so no LDL receptors are recycled (Sec. V)."},
  {q:"Which two drugs are PCSK9 inhibitors?", lvl:1, opts:["Inclisiran and mipomersen", "Alirocumab and evolocumab", "Lomitapide and evinacumab", "Volanesorsen and pelacarsen"], a:1, r:"The **PCSK9 inhibitor drugs are alirocumab and evolocumab** (Secs. V, XVII)."},
  {q:"Why is HDL called good cholesterol?", lvl:1, opts:["Because it carries no apolipoprotein at all", "Because it is the least dense of all the particles", "Because of its participation in reverse cholesterol transport", "Because it delivers cholesterol to peripheral tissue"], a:2, r:"HDL is good due to its participation in reverse cholesterol transport and its listed properties (Sec. VI)."},
  {q:"Which of these is NOT a listed property of HDL?", lvl:1, opts:["Anti-inflammatory activity within the arterial wall and plasma", "Antioxidant activity that limits oxidation of lipoproteins", "Prothrombotic activity that stabilises the plaque surface", "Profibrinolytic activity favouring breakdown of formed clot"], a:2, r:"HDL is **anti-inflammatory, antioxidant, antiaggregatory platelet, anticoagulant and profibrinolytic** (Sec. VI)."},
  {q:"Why is LDL called bad cholesterol?", lvl:1, opts:["Because oxidized apoB-100 forms atheroma leading to atherosclerosis", "Because it is by far the densest lipoprotein particle in the plasma", "Because it carries apoA-1 into the artery wall", "Because it is made only in the intestine"], a:0, r:"LDL is bad because apoB-100, while oxidized, will form atheroma leading to atherosclerosis, that is plaque (Sec. VI)."},
  {q:"Which receptor does apoA-1 bind first in reverse cholesterol transport?", lvl:1, opts:["ABCA1", "The ABCG1 cholesterol efflux transporter", "SRB1", "The classical LDL receptor on the hepatocyte surface"], a:0, r:"ApoA-1 binds to the ABCA1 receptor, forming pre-HDL or nascent HDL (Sec. VI)."},
  {q:"What does nascent HDL bind to acquire more cholesterol?", lvl:1, opts:["ABCA1", "CETP directly", "The remnant receptor that takes up chylomicron remnants", "The ABCG1 cholesterol efflux transporter"], a:3, r:"Nascent HDL binds to ABCG1, where additional efflux occurs (Sec. VI)."},
  {q:"Which receptor does HDL bind on the liver in the direct pathway?", lvl:1, opts:["The ABCA1 efflux transporter expressed on the hepatocyte", "The classical LDL receptor on the hepatocyte surface", "SRB1, the scavenger receptor class B protein", "The remnant receptor that takes up chylomicron remnants"], a:2, r:"In the direct pathway HDL goes to the liver and binds to the SRB1 protein, releasing cholesterol (Sec. VI)."},
  {q:"What does CETP exchange in the indirect pathway?", lvl:1, opts:["Triglyceride in HDL for phospholipid in LDL", "Cholesterol in HDL for triglyceride in VLDL", "ApoA-1 in HDL for apoB-100 in LDL", "Free fatty acid in HDL for cholesterol in IDL"], a:1, r:"Through CETP, the cholesterol in the HDL is exchanged with the TAG present in the VLDL (Sec. VI)."},
  {q:"What proportion of HDL protein is apoA-1?", lvl:1, opts:["About `40%`", "`90%`", "`70%`", "`20%`"], a:2, r:"ApoA-1 makes up `70%` of the protein in HDL and is found on virtually every HDL particle (Sec. VI)."},
  {q:"What is the main goal in managing dyslipidemias?", lvl:1, opts:["Reduction of HDL", "Elevation of triglyceride", "Elevation of VLDL", "Reduction of LDL"], a:3, r:"The main goal is the reduction of LDL (Sec. VII)."},
  {q:"Why must hypertriglyceridemia also be addressed?", lvl:1, opts:["Because triglyceride directly forms the atheroma", "Because triglyceride inhibits the LDL receptor", "Because triglyceride blocks reverse cholesterol transport", "Because excessive triglyceride can lead to pancreatitis"], a:3, r:"It is also important to address hypertriglyceridemia, because excessive Tg can lead to pancreatitis (Sec. VII)."},
  {q:"Which enzyme do the statins inhibit?", lvl:1, opts:["HMG-CoA reductase", "ATP citrate lyase", "Lipoprotein lipase", "Hormone sensitive lipase"], a:0, r:"Statins inhibit the rate-limiting step of cholesterol synthesis by inhibiting the enzyme HMG-CoA reductase (Sec. VIII)."},
  {q:"Which effect of statins on HDL does the trans describe?", lvl:1, opts:["Increased HDL, but not significantly", "A marked increase in HDL of `30` to `40%`", "A clear fall in HDL concentration", "No measurable effect of any kind"], a:0, r:"Statins give increased HDL, but not significantly, by maintaining and upregulating apoA-1 (Sec. VIII)."},
  {q:"Which two statins are prodrugs?", lvl:1, opts:["Pravastatin and rosuvastatin", "Atorvastatin and fluvastatin", "Lovastatin and simvastatin", "Pitavastatin and lovastatin"], a:2, r:"Table No. 2 names **lovastatin and simvastatin** as the prodrugs (Sec. IX)."},
  {q:"Which two statins are the exceptions to high lipid solubility?", lvl:1, opts:["Pravastatin and rosuvastatin", "Lovastatin and simvastatin", "Fluvastatin and pitavastatin only", "Atorvastatin and lovastatin"], a:0, r:"All have **high lipid solubility except pravastatin and rosuvastatin** (Sec. IX)."},
  {q:"Which statins are absorbed by simple diffusion?", lvl:1, opts:["Pravastatin and atorvastatin", "Rosuvastatin and fluvastatin", "Simvastatin and lovastatin", "Pitavastatin and pravastatin"], a:2, r:"Simple diffusion: simvastatin and lovastatin. OATP2 handles pravastatin, atorvastatin and rosuvastatin (Sec. IX)."},
  {q:"Which three statins have the long half-lives?", lvl:1, opts:["Pitavastatin, atorvastatin and rosuvastatin", "Simvastatin, lovastatin and pravastatin", "Fluvastatin, pravastatin and simvastatin only", "Atorvastatin, fluvastatin and lovastatin"], a:0, r:"Half-life is `1` to `3 hours` except pitavastatin at `12 hours`, atorvastatin at `14 hours` and rosuvastatin at `19 hours` (Sec. IX)."},
  {q:"Why are most statins given at night?", lvl:1, opts:["Because absorption is greatest during sleep", "Because hepatic blood flow doubles overnight", "Because maximal cholesterol synthesis is seen at night", "Because the LDL receptor is only expressed at night alone"], a:2, r:"**Maximal cholesterol synthesis is seen at night** (Sec. IX)."},
  {q:"Which statins may be given at any time of day?", lvl:1, opts:["Pitavastatin, atorvastatin and rosuvastatin", "Simvastatin, lovastatin and pravastatin", "Fluvastatin and pravastatin only", "All statins may be given at any time"], a:0, r:"These three have **long half-lives**, so these drugs can be given anytime (Sec. IX)."},
  {q:"Which statins are metabolised by CYP3A4?", lvl:1, opts:["Fluvastatin, pitavastatin and rosuvastatin", "Simvastatin, atorvastatin and lovastatin", "Pravastatin alone", "None of the statins"], a:1, r:"Table No. 3 lists **simvastatin, atorvastatin and lovastatin** under CYP3A4 (Sec. IX)."},
  {q:"Which statins are metabolised by CYP2C9?", lvl:1, opts:["Fluvastatin, pitavastatin and rosuvastatin", "Simvastatin, atorvastatin and lovastatin only", "Pravastatin and simvastatin", "Atorvastatin alone"], a:0, r:"Table No. 3 lists fluvastatin, pitavastatin and rosuvastatin under CYP2C9 (Sec. IX)."},
  {q:"Which statin has no metabolic enzyme listed?", lvl:1, opts:["Fluvastatin, which is excreted unchanged alone", "Atorvastatin, which is a prodrug", "Pravastatin, which may undergo sulfation", "Simvastatin, which is fully conjugated"], a:2, r:"**Pravastatin** is under **no metabolic enzyme**, with the footnote that it **may undergo sulfation** (Sec. IX)."},
  {q:"Which statins are the drugs of choice with ketoconazole and verapamil?", lvl:1, opts:["Simvastatin and lovastatin", "Atorvastatin and fluvastatin only", "Pravastatin and rosuvastatin", "Pitavastatin and simvastatin"], a:2, r:"Pravastatin and rosuvastatin are the DOC for patients with ketoconazole and verapamil (Sec. IX)."},
  {q:"Which statin metabolites lack HMG-CoA reductase inhibitor activity?", lvl:1, opts:["Simvastatin and lovastatin", "Atorvastatin and rosuvastatin", "Pitavastatin and simvastatin", "Fluvastatin and pravastatin"], a:3, r:"All statin systemic metabolites have HMG-CoA reductase inhibitor activity except fluvastatin and pravastatin (Sec. IX)."},
  {q:"What does SAL stand for in this trans?", lvl:1, opts:["Statins, antihyperlipidemics and the other lipid-lowering drug classes", "Serum albumin level, used to dose the statins", "Sulfation, absorption and lipid solubility", "Simvastatin, atorvastatin and lovastatin, which have active metabolites"], a:3, r:"Metabolites, SAL, would still have lipid-lowering effects (Sec. IX)."},
  {q:"Why does pravastatin cause less myopathy than the other statins?", lvl:1, opts:["It is not absorbed from the gastrointestinal tract at all after an oral dose", "It has less drug interaction, less food interaction and less CNS penetration", "It does not inhibit HMG-CoA reductase in any tissue", "It is the only statin given by the parenteral route"], a:1, r:"Pravastatin has less drug interaction, less food interaction, less risk of myopathy and less CNS penetration (Sec. IX)."},
  {q:"Which statins are preferred after previous statin myopathy?", lvl:1, opts:["Simvastatin and lovastatin", "Atorvastatin and fluvastatin only", "Pitavastatin and lovastatin", "Pravastatin and rosuvastatin"], a:3, r:"Pravastatin and rosuvastatin are DOC for patients who suffered myopathy or cramping pain previously on a statin drug (Sec. IX)."},
  {q:"What LDL-C reduction defines a high-intensity statin?", lvl:1, opts:["Approximately `50%` or more", "Approximately `30%` to under `50%`", "On average less than `30%`", "Exactly `25%` in every patient"], a:0, r:"High-intensity statins lower LDL-C by approximately `50%` or more (Sec. IX)."},
  {q:"Which doses are high-intensity in Table No. 4?", lvl:1, opts:["Atorvastatin `10` to `20 mg` and rosuvastatin `5` to `10 mg` only", "Simvastatin `10 mg` and pravastatin `10` to `20 mg`", "Atorvastatin `40` to `80 mg` and rosuvastatin `20` to `40 mg`", "Fluvastatin `20` to `40 mg` and lovastatin `20 mg`"], a:2, r:"Table No. 4 lists atorvastatin `40` to `80 mg` and rosuvastatin `20` to `40 mg` as high-intensity (Sec. IX)."},
  {q:"What liver monitoring schedule does the trans give for statins?", lvl:1, opts:["Baseline, then `1` to `2` months, then every `6` to `12` months", "Every single week for the first three months of therapy", "Only once in total, taken before the very first dose", "Every three months indefinitely for as long as it is taken"], a:0, r:"LFT baseline `1` to `2` months then q `6` to `12` months (Sec. X)."},
  {q:"What did the FDA decide about liver enzymes in `2012`?", lvl:1, opts:["It requires monthly AST testing for all statin users", "It withdrew the statins with the highest transaminase rise", "It restricted statins to patients with normal liver enzymes", "It no longer recommends routine monitoring for AST and other liver enzymes"], a:3, r:"In `2012` the FDA no longer recommends routine monitoring for AST and other liver enzymes, cited from Goodman and Gilman 14th ed. (Sec. X)."},
  {q:"In the mnemonic SSHARPD, what does the A stand for?", lvl:1, opts:["Alcohol intake above two units a day", "Azole antifungal therapy", "Antiplatelet therapy", "Advanced age, over `80` years old"], a:3, r:"A is advanced age, over `80` years old (Sec. X)."},
  {q:"Which of these is NOT in the SSHARPD list?", lvl:1, opts:["Small body size in a thin or frail patient", "Smoking more than ten cigarettes a day", "Renal dysfunction of any measurable degree", "Perioperative periods around major surgery"], a:1, r:"SSHARPD is small body size, hepatic dysfunction, untreated hypothyroidism, advanced age, renal dysfunction, perioperative periods and drugs (Sec. X)."},
  {q:"Which enzyme do the drugs in the SSHARPD D category act on?", lvl:1, opts:["The CYP2C9 trial", "CYP2D6", "CYP1A2", "CYP3A4"], a:3, r:"They are **drugs that diminish statin catabolism through CYP3A4** (Sec. X)."},
  {q:"Which class of lipid drug is safe in pregnancy?", lvl:1, opts:["The statins at low dose", "Niacin at under one gram a day", "The fibrates other than gemfibrozil", "The bile acid-binding resins"], a:3, r:"Most of the drugs in dyslipidemia are contraindicated in pregnant and lactating women, except for bile acid-binding resin (Secs. X, XIV)."},
  {q:"Which statin is the drug of choice in severe renal impairment?", lvl:1, opts:["Pravastatin", "Atorvastatin", "Rosuvastatin alone", "Simvastatin"], a:1, r:"Atorvastatin is the drug of choice for patients with severe renal impairment (Sec. X)."},
  {q:"How does gemfibrozil raise the risk of statin myopathy?", lvl:1, opts:["It blocks hepatocyte uptake of statins by OATP1B1 and interferes with glucuronidation", "It directly inhibits HMG-CoA reductase within the skeletal muscle fibres themselves", "It displaces statins from plasma protein binding sites", "It increases renal clearance of the active metabolites"], a:0, r:"Gemfibrozil inhibits uptake of the active hydroxy acid forms of statins into hepatocytes by OATP1B1 and interferes with the transformation of most statins by glucuronidases (Sec. X)."},
  {q:"Which fibrate should be used if one must be combined with a statin?", lvl:1, opts:["Fenofibrate", "Gemfibrozil alone", "Clofibrate", "Bezafibrate"], a:0, r:"If you would require the patient to take a fibrate with a statin, use fenofibrate {OT} (Sec. X)."},
  {q:"Which statin may be given routinely to children?", lvl:1, opts:["Atorvastatin, from age `6` and above", "Pravastatin, from age `8` and above", "Rosuvastatin, from age `10` and above", "None may be given to any child"], a:1, r:"Pravastatin can be routinely given for pediatric patients aged `8` and above (Sec. X)."},
  {q:"Which enzyme does bempedoic acid inhibit?", lvl:1, opts:["HMG-CoA reductase", "Lipoprotein lipase", "Sialyl transferase", "ATP citrate lyase"], a:3, r:"Bempedoic acid inhibits the ATP citrate lyase, an enzyme upstream of HMG-CoA reductase (Sec. XI)."},
  {q:"What conversion does bempedoic acid reduce?", lvl:1, opts:["Acetyl-CoA to HMG-CoA in the liver", "Mevalonate to squalene in the liver", "Citrate to acetyl-CoA in the liver", "Squalene to cholesterol in the liver"], a:2, r:"It gives decreased conversion of citrate to acetyl-CoA in the liver (Sec. XI)."},
  {q:"When was bempedoic acid FDA-approved?", lvl:1, opts:["About `2012`", "`2020`", "`2019`", "`2021`"], a:1, r:"`2020` FDA-approved for treatment of adults with either HeFH or established ASCVD (Sec. XI)."},
  {q:"Which adverse effects are listed for bempedoic acid?", lvl:1, opts:["Hyperuricemia, increased serum creatinine kinase and tendon rupture", "Cutaneous flushing, pruritus and acanthosis nigricans of the skin only", "Constipation, abdominal bloating and gallstone formation", "Fishy burps, generalised arthralgia and prolonged bleeding"], a:0, r:"Adverse effects are hyperuricemia, increased serum creatinine kinase and tendon rupture (Sec. XI)."},
  {q:"Which transporter does ezetimibe inhibit?", lvl:1, opts:["The OATP1B1 hepatocyte uptake transporter", "The ABCA1 cholesterol efflux transporter", "Niemann Pick C-1 like protein 1", "Microsomal triglyceride transfer protein"], a:2, r:"Ezetimibe inhibits NPC1L1, blocking luminal cholesterol uptake by jejunal enterocytes (Sec. XII)."},
  {q:"By how much does ezetimibe reduce LDL?", lvl:1, opts:["About `25` to `50%`", "`40` to `60%`", "`15` to `20%`", "Under `5%`"], a:2, r:"Ezetimibe may only reduce LDL by `15` to `20%`, because only the cholesterol delivered to the liver is reduced (Sec. XII)."},
  {q:"Which three drugs are bile acid-binding resins?", lvl:1, opts:["Colestipol, cholestyramine and colesevelam", "Lomitapide, mipomersen and inclisiran", "Gemfibrozil, fenofibrate and clofibrate", "Anacetrapib, dalcetrapib and torcetrapib only"], a:0, r:"The resins are colestipol, cholestyramine and colesevelam (Sec. XIII)."},
  {q:"What do the resins interrupt?", lvl:1, opts:["The conversion of VLDL to IDL in plasma", "The hepatic uptake of chylomicron remnants alone", "The efflux of cholesterol through ABCA1", "The enterohepatic circulation of bile acids"], a:3, r:"They bind bile acids to prevent reuptake back into the liver, interrupting the enterohepatic circulation (Sec. XIII)."},
  {q:"Why does the liver raise HMG-CoA reductase during resin therapy?", lvl:1, opts:["To compensate for the loss of bile acids in the feces", "To degrade the resin and restore bile acid supply", "To increase PCSK9 and limit LDL uptake", "To block the absorption of dietary cholesterol"], a:0, r:"To compensate, the liver attempts to increase cholesterol synthesis by upregulating HMG-CoA reductase (Sec. XIII)."},
  {q:"What is the beta shift phenomenon with the resins?", lvl:1, opts:["A fall in the plasma LDL below any measurable level", "A rise in triglyceride, because new bile acid synthesis also needs triglyceride", "A direct conversion of circulating HDL into LDL in the plasma", "A shift of cholesterol out of the liver and into the gut lumen"], a:1, r:"In the synthesis of new bile acids there is also a need for triglycerides, therefore there is an increase in triglycerides, the beta shift phenomenon (Sec. XIII)."},
  {q:"In which condition are the resins contraindicated?", lvl:1, opts:["Severe renal impairment", "Hypertriglyceridemia", "Pregnancy and lactation", "Untreated hypothyroidism"], a:1, r:"**Bile acid-binding resins are contraindicated in hypertriglyceridemia** (Sec. XIII)."},
  {q:"In the mnemonic ABCD-MG, what does the A stand for?", lvl:1, opts:["Arthralgia in the small joints", "Anaemia from iron malabsorption", "Acanthosis nigricans", "Avoid in patients with diverticulitis"], a:3, r:"A is avoid in patients with diverticulitis (Sec. XIII)."},
  {q:"Which resin has the fewest drug interactions?", lvl:1, opts:["Colesevelam", "Cholestyramine", "Colestipol", "All three are identical"], a:0, r:"CoLESevelam has decreased drug interactions, remembered as **LESs drug interaction** (Sec. XIII)."},
  {q:"Which vitamin deficiency may follow resin therapy?", lvl:1, opts:["Vitamin K, which may cause hypoprothrombinemia", "Vitamin B12, which may cause megaloblastic anaemia", "Vitamin C, which may cause scurvy", "Vitamin D, which may cause rickets"], a:0, r:"Vitamin K malabsorption occurs rarely and may lead to hypoprothrombinemia; folic acid absorption may also be impaired (Sec. XIII)."},
  {q:"Which enzyme does niacin inhibit in adipose tissue?", lvl:1, opts:["Hormone sensitive lipase", "Lipoprotein lipase", "Hepatic lipase", "ATP citrate lyase"], a:0, r:"Niacin inhibits lipolysis of TAG by hormone sensitive lipase (Sec. XIV)."},
  {q:"How does niacin raise HDL?", lvl:1, opts:["By decreasing the fractional clearance of apoA-1 in HDL", "By increasing hepatic synthesis of apoB-100", "By blocking the SRB1 receptor on the liver", "By inhibiting CETP in the plasma"], a:0, r:"The pathway ends with decreased fractional clearance of apoA-1 in HDL, giving **increased HDL** (Sec. XIV)."},
  {q:"How long does niacin take for maximal effect?", lvl:1, opts:["`3` to `6` weeks", "`7` to `10` days", "`24` to `48 hours`", "`6` months"], a:0, r:"Maximal effect `3` to `6` weeks, while for statins the effect is seen in `7` to `10` days (Sec. XIV)."},
  {q:"By how much does niacin raise HDL?", lvl:1, opts:["`30` to `40%`", "`5` to `15%`", "About `60` to `70%`", "Under `5%`"], a:0, r:"**HDL up `30` to `40%`**, triglyceride down `35` to `45%` and LDL down `20` to `30%` (Sec. XIV)."},
  {q:"What mediates niacin flushing?", lvl:1, opts:["Prostaglandin", "Histamine", "Bradykinin alone", "Serotonin"], a:0, r:"Flushing is prostaglandin-mediated (Sec. XIV)."},
  {q:"How is niacin flushing prevented?", lvl:1, opts:["An antihistamine taken with the dose", "Giving the niacin with a fatty meal", "Starting with an extended release preparation", "Aspirin `30` minutes before the niacin dose"], a:3, r:"Aspirin is administered `30` minutes before giving niacin to address flushing (Sec. XIV)."},
  {q:"Which three laboratory values does niacin raise?", lvl:1, opts:["Creatinine, potassium and bilirubin", "Sodium, calcium and phosphate", "Haemoglobin, platelets and INR", "AST, glucose and uric acid"], a:3, r:"Niacin raises AST, glucose through insulin resistance, and uric acid (Sec. XIV)."},
  {q:"Which fibrate crosses the placenta?", lvl:1, opts:["Fenofibrate", "Bezafibrate", "Ciprofibrate", "Gemfibrozil"], a:3, r:"Gemfibrozil crosses the placenta and is contraindicated in pregnancy (Sec. XV)."},
  {q:"Which fibrate is the choice when a statin is also needed?", lvl:1, opts:["Gemfibrozil", "Clofibrate", "Ciprofibrate", "Fenofibrate"], a:3, r:"Fenofibrate is commonly prescribed and is the fibrate of choice when a statin is needed (Sec. XV)."},
  {q:"Why are fibrates contraindicated in renal insufficiency?", lvl:1, opts:["They are directly nephrotoxic to the cells of the proximal tubule", "They are not absorbed in uraemic patients", "They are excreted renally, so excretion is impaired in renal failure", "They raise the serum potassium dangerously"], a:2, r:"Excreted renally, so excretion is impaired in renal failure. The trans says to give statins instead (Sec. XV)."},
  {q:"Which receptor do the fibrates activate?", lvl:1, opts:["Peroxisome proliferator activated receptor alpha", "Sterol regulatory element-binding protein", "The scavenger receptor class B type 1", "The LDL receptor directly"], a:0, r:"Fibrates activate peroxisome proliferator activated receptor alpha (Sec. XV)."},
  {q:"Which two apolipoproteins do the fibrates enhance?", lvl:1, opts:["ApoB-48 and apoB-100", "ApoC-II and apoE", "ApoA-5 and apoC-III", "ApoA-1 and apoA-2"], a:3, r:"Activating PPAR-alpha **will enhance apoA-1 and apoA-2** (Sec. XV)."},
  {q:"For which condition are the fibrates the drug of choice?", lvl:1, opts:["Isolated hypercholesterolemia with normal triglyceride", "Hypertriglyceridemia, that is raised VLDL, and dysbetalipoproteinemia", "Familial hypercholesterolemia of the homozygous form", "Lipoprotein lipase deficiency in infancy"], a:1, r:"Fibrates are the **DOC for hypertriglyceridemia (VLDL) and dysbetalipoproteinemia** (Sec. XV)."},
  {q:"Which fibrate carries an increased risk of gallstones?", lvl:1, opts:["Clofibrate", "Fenofibrate", "Gemfibrozil", "Bezafibrate"], a:0, r:"Clofibrate has increased risk for forming gallstones because of raised cholesterol (Sec. XV)."},
  {q:"At what dose is icosapent ethyl FDA approved?", lvl:1, opts:["`1 g` per day", "`10 g` per day", "`4 g` per day", "`400 mg` per day"], a:2, r:"It is FDA approved as adjunct therapy for patients with hypertriglyceridemia at `4 g` per day (Sec. XVI)."},
  {q:"Which arrhythmia risk is attached to icosapent ethyl?", lvl:1, opts:["Sustained ventricular tachycardia", "Complete heart block", "Atrial fibrillation and flutter", "Torsades de pointes"], a:2, r:"It carries an increased risk of atrial fibrillation and flutter (Sec. XVI)."},
  {q:"Which receptor do the omega-3 esters activate?", lvl:1, opts:["Sterol regulatory element-binding protein", "PPAR-alpha", "The ABCG1 cholesterol efflux transporter", "Niemann Pick C-1 like protein 1"], a:1, r:"They **also activate PPAR-alpha, by reducing triglyceride** (Sec. XVI)."},
  {q:"Why are the omega-3 esters not routinely indicated?", lvl:1, opts:["Because they raise the HDL excessively", "Because they are contraindicated in diabetes", "Because the adverse effect is bleeding", "Because they interact with every statin"], a:2, r:"They are not routinely indicated, only in those at increased risk for developing ASCVD, because the adverse effect is bleeding (Sec. XVI)."},
  {q:"Which trial of `2019` supported icosapent in high triglyceride?", lvl:1, opts:["JUPITER", "REDUCE-IT", "The ASCOT-LLA trial", "FOURIER"], a:1, r:"The **REDUCE-IT trial of `2019`** showed **decreased cardiovascular events** (Sec. XVI)."},
  {q:"How often are the PCSK9 antibodies given?", lvl:1, opts:["Orally once every day, taken at night with water", "Intravenously every `6 hours` as a slow infusion", "Subcutaneously only twice in a calendar year", "Subcutaneously every `2` weeks or once a month"], a:3, r:"They are given subcutaneously, every `2` weeks or once a month (Sec. XVII)."},
  {q:"When is LDL-C measured after starting a PCSK9 antibody?", lvl:1, opts:["`24 hours` after the first dose", "`4` to `8` weeks after initiating the antibody", "`6` months after initiating the antibody", "Only when symptoms appear"], a:1, r:"LDL-C is measured `4` to `8` weeks after initiating the antibody (Sec. XVII)."},
  {q:"By how much does inclisiran reduce LDL-C?", lvl:1, opts:["About `15%` alone", "About `80%`", "About `50%`", "About `25%`"], a:2, r:"Inclisiran reduces LDL-C by about `50%` and reduces plasma levels of PCSK9 (Sec. XVIII)."},
  {q:"How often is inclisiran given?", lvl:1, opts:["Every two weeks subcutaneously", "Once daily by mouth", "Monthly by intravenous infusion", "Twice a year subcutaneously"], a:3, r:"It lowers LDL-C for `180` days, giving **twice a year subcutaneous dosing** (Sec. XVIII)."},
  {q:"Does inclisiran need dose adjustment in renal or liver failure?", lvl:1, opts:["Yes, the dose is halved in renal failure", "No dosage adjustment is needed in renal or liver failure", "Yes, it is contraindicated in any liver disease", "Yes, the interval is doubled in renal failure"], a:1, r:"No dosage adjustment in renal or liver failure (Sec. XVIII)."},
  {q:"For which condition is lomitapide approved?", lvl:1, opts:["Heterozygous familial hypercholesterolemia", "Homozygous familial hypercholesterolemia", "Familial hypertriglyceridemia", "Lipoprotein lipase deficiency"], a:1, r:"Lomitapide is FDA-approved as an adjunct to diet in patients with HoFH (Sec. XIX)."},
  {q:"What does MTP normally do?", lvl:1, opts:["Transfers cholesteryl ester from the HDL particle to VLDL in the plasma", "Transports cholesterol out of the macrophage", "Transfers triglyceride and apoB to cholesteryl ester for lipoprotein assembly", "Degrades the LDL receptor in the lysosome"], a:2, r:"MTP would facilitate the transfer of triglyceride and apoB-48 or apoB-100 to cholesteryl ester (Sec. XIX)."},
  {q:"What does ANGPTL3 do, and what does evinacumab therefore do?", lvl:1, opts:["ANGPTL3 inhibits lipoprotein lipase, so evinacumab enhances LPL", "ANGPTL3 activates lipoprotein lipase, so evinacumab inhibits LPL", "ANGPTL3 degrades the LDL receptor, so evinacumab preserves it", "ANGPTL3 transports cholesterol, so evinacumab blocks transport"], a:0, r:"ANGPTL3 would inhibit LPL, so giving an inhibitor would enhance LPL, facilitating the degradation of VLDL to IDL (Sec. XX)."},
  {q:"Which drug is the apoC-III inhibitor?", lvl:1, opts:["Pelacarsen alone", "Volanesorsen", "Inclisiran", "Evinacumab"], a:1, r:"The trans lists **apo-C III inhibitor: volanesorsen** (Sec. XXI)."},
  {q:"Which drug is the apolipoprotein little a inhibitor?", lvl:1, opts:["Volanesorsen", "Mipomersen", "Pelacarsen", "Lomitapide"], a:2, r:"The trans lists apo(a) inhibitor: pelacarsen (Sec. XXI)."},
  {q:"What does mipomersen target?", lvl:1, opts:["PCSK9 mRNA in the liver", "ApoB-100 mRNA in the liver", "The MTP protein in the enterocyte", "The LDL receptor on the hepatocyte"], a:1, r:"Mipomersen targets apoB-100 in the liver, binds to mRNA of apoB-100 and causes its **degradation** (Sec. XXI)."},
  {q:"In which patients is mipomersen contraindicated?", lvl:1, opts:["Patients with liver disease", "Patients with renal failure", "Patients over `80` years of age", "Patients taking a statin"], a:0, r:"It is **contraindicated in patients with liver disease** (Sec. XXI)."},
  {q:"Which CETP inhibitor was removed from the market?", lvl:1, opts:["Torcetrapib, for infarction and death", "Anacetrapib, for hepatic failure", "Dalcetrapib, for rhabdomyolysis", "All three were withdrawn together"], a:0, r:"TorCETrapib was removed in the market because of adverse effects: MI and death (Sec. XXII)."},
  {q:"Which class raises HDL the most in Table No. 5?", lvl:1, opts:["Gemfibrozil, at `+15` to `+20%`", "Niacin, at `+25` to `+35%`", "Atorvastatin, at `+5` to `+15%`", "Ezetimibe, at `+5%`"], a:1, r:"Table No. 5 gives niacin `+25` to `+35%`, the largest HDL rise listed (Sec. XXIII)."},
  {q:"Which Fredrickson type is lipoprotein lipase deficiency?", lvl:1, opts:["Type 2a", "Type 3", "Type 5", "Type 1"], a:3, r:"Type 1 is deficiency of LPL, treated with low fat diet and no drug treatment (Sec. XXIV)."},
  {q:"Which Fredrickson type is caused by defects in LDL receptor synthesis?", lvl:1, opts:["Type 2b alone", "Type 4", "Type 5", "Type 2a"], a:3, r:"Type 2a is caused by defects in the synthesis or processing of LDL receptors (Sec. XXIV)."},
  {q:"Which Fredrickson type is due to mutant apolipoprotein E?", lvl:1, opts:["Type 1", "Type 2b", "Type 4", "Type 3"], a:3, r:"Type 3 is overproduction or underutilization of IDL due to mutant apolipoprotein E (Sec. XXIV)."},
  {q:"What does hypothyroidism do to the lipids?", lvl:1, opts:["Lowers the LDL and raises the HDL in virtually every patient", "Raises LDL through decreased receptor activity, raises triglyceride and lowers HDL", "Raises the HDL fraction and lowers the serum triglyceride", "Has no measurable effect at all on any single part of the whole lipid panel"], a:1, r:"Hypothyroid: LDL up from decreased receptor activity, triglyceride up, HDL down (Sec. XXIV)."},
  {q:"What do thiazide and loop diuretics do to the lipids?", lvl:1, opts:["Lower VLDL and LDL", "Raise HDL only", "Lower triglyceride only", "Raise VLDL and LDL"], a:3, r:"Diuretics, thiazide and loop, raise VLDL and LDL (Sec. XXIV)."},
  {q:"What does estrogen in an oral contraceptive do to the lipids?", lvl:1, opts:["Raises LDL and lowers HDL", "Lowers every lipid fraction", "Raises triglyceride only", "Raises VLDL and HDL and lowers LDL"], a:3, r:"Estrogen raises VLDL and HDL and lowers LDL, while progesterone raises LDL and lowers HDL (Sec. XXIV)."},
  {q:"What proportion of daily calories from fat does the diet advice allow?", lvl:1, opts:["`20` to `25%`", "About `30` to `35%`", "`10` to `15%`", "`40` to `45%`"], a:0, r:"Limiting total calories from fat to `20` to `25%` of daily intake (Sec. XXIV)."},
  {q:"What cholesterol limit does the dietary advice set?", lvl:1, opts:["Under `200 mg/dL`", "Under `500 mg/dL`", "Under `100 mg/dL`", "No limit is specified"], a:0, r:"Saturated fats under `7%` and cholesterol to under `200 mg/dL` (Sec. XXIV)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"Why does a statin's effect plateau even as the dose is raised?", lvl:3, opts:["The gut stops absorbing the drug above a threshold dose", "The LDL receptor gene has a fixed maximum transcription rate", "SREBP raises PCSK9 at the same time as it raises the LDL receptor", "Plasma LDL falls below the receptor's binding affinity"], a:2, r:"SREBP stimulates the synthesis of LDL-receptor and PCSK9 together, and PCSK9 sends the receptor for degradation (Sec. V)."},
  {q:"Why does adding a PCSK9 inhibitor to a statin work so well?", lvl:3, opts:["Both drugs inhibit HMG-CoA reductase at different sites", "The monoclonal antibody increases the intestinal absorption of the statin", "The statin blocks the renal clearance of the antibody", "The statin raises receptor synthesis while the antibody stops receptor degradation"], a:3, r:"Statins raise LDL receptors through SREBP, while the antibody reduces degradation of the LDL receptor (Secs. V, XVII)."},
  {q:"A patient's chylomicron remnant has proportionally more cholesterol than the original chylomicron. Why?", lvl:3, opts:["The liver loads extra cholesterol onto the remnant in transit", "CETP transfers cholesterol into the remnant from HDL", "Cholesterol is synthesised inside the particle during transit", "Lipoprotein lipase removes triglyceride and not cholesterol"], a:3, r:"Triglyceride is degraded, not the cholesterol, so the remnant is proportionally richer in cholesterol (Sec. IV)."},
  {q:"Why does a high dietary triglyceride intake end up raising LDL?", lvl:3, opts:["More triglyceride and cholesterol are transported to the liver, feeding VLDL and then LDL synthesis", "Dietary triglyceride is converted directly into LDL inside the gut lumen itself", "Circulating triglyceride physically blocks the hepatic LDL receptor", "Dietary triglyceride inhibits lipoprotein lipase in the peripheral capillaries"], a:0, r:"The trans answers: increase in LDL, since more triglyceride and cholesterol are transported in the liver (Sec. IV)."},
  {q:"Why are chylomicron remnants not precursors of LDL?", lvl:3, opts:["LDL comes from cholesterol delivered to the liver and then packaged into VLDL", "Chylomicron remnants are excreted intact in the bile", "Chylomicron remnants carry apoB-100 rather than apoB-48", "The remnants lack the triglyceride that would be needed for any such conversion"], a:0, r:"False, since LDL came from the cholesterol that was delivered to the liver. LDL synthesis needs cholesterol and triglyceride (Sec. IV)."},
  {q:"Why does giving a statin at night make pharmacological sense?", lvl:3, opts:["Hepatic blood flow is highest during sleep", "The LDL receptor is only expressed during darkness", "Maximal cholesterol synthesis is at night, and most statins have short half-lives", "Food interaction is avoided altogether by dosing after the last meal of the day"], a:2, r:"**Maximal cholesterol synthesis is seen at night**, and the long half-life statins are the exceptions to night-time dosing (Sec. IX)."},
  {q:"A patient eats a great deal of grapefruit on simvastatin and develops myopathy. Why?", lvl:3, opts:["Grapefruit raises the renal clearance of the statin metabolites", "Grapefruit directly damages the skeletal muscle membrane", "Simvastatin is a CYP3A4 substrate and grapefruit inhibits that pathway", "Simvastatin binds grapefruit flavonoids in the gut lumen"], a:2, r:"Atorvastatin, lovastatin and simvastatin are major substrates metabolized by CYP3A4 in the intestines and liver (Secs. IX, XXV)."},
  {q:"Why is rosuvastatin unaffected by grapefruit?", lvl:3, opts:["It is metabolised by CYP2C9, not CYP3A4", "It is not metabolised by the liver at all", "It is a prodrug activated in the muscle", "It is excreted entirely unchanged in the urine"], a:0, r:"Table No. 3 places rosuvastatin under CYP2C9 rather than CYP3A4 (Sec. IX)."},
  {q:"Why would an `85` year old with hypothyroidism and renal impairment be high risk on a statin?", lvl:3, opts:["All of these conditions together raise hepatic statin metabolism sharply", "Statins are not absorbed from the gut at all in elderly patients", "Advanced age, untreated hypothyroidism and renal dysfunction are three SSHARPD factors", "Untreated hypothyroidism blocks the LDL receptor completely in muscle"], a:2, r:"SSHARPD lists advanced age over `80`, untreated hypothyroidism and renal dysfunction among the myopathy risks (Sec. X)."},
  {q:"Why is gemfibrozil singled out among the fibrates for interaction with statins?", lvl:3, opts:["It is the only fibrate that reaches the skeletal muscle in any amount", "It blocks OATP1B1 uptake into hepatocytes and interferes with glucuronidation", "It is the only fibrate excreted by the kidney", "It is the only fibrate that activates PPAR-alpha"], a:1, r:"Gemfibrozil inhibits uptake of the active hydroxy acid forms of statins by OATP1B1 and interferes with the transformation of most statins by glucuronidases (Sec. X)."},
  {q:"Why does bempedoic acid produce the same LDL fall as a statin by a different route?", lvl:3, opts:["Both of the drugs inhibit HMG-CoA reductase at exactly the same active site", "Both block intestinal cholesterol absorption", "Both lower hepatic cholesterol, which upregulates LDL receptors through SREBP", "Both inhibit PCSK9 secretion from the hepatocyte"], a:2, r:"Bempedoic acid uses almost the same mechanism, the difference being the enzyme inhibited, with the same upregulation of LDL receptors (Sec. XI)."},
  {q:"Why might bempedoic acid be preferred in a patient with previous statin myopathy?", lvl:3, opts:["It cannot reach skeletal muscle at any dose", "Myositis has only rarely been reported with it", "It is an injectable rather than an oral drug alone", "It has no effect on cholesterol synthesis"], a:1, r:"The trans states that **myositis has been reported rarely** with bempedoic acid (Sec. XI)."},
  {q:"Why is ezetimibe weaker than a statin at lowering LDL?", lvl:3, opts:["Only the cholesterol delivered to the liver is reduced, not its synthesis", "It is very poorly absorbed from the jejunal mucosa", "It is largely inactivated by extensive first-pass metabolism", "It only acts in those patients who are on a high fat diet"], a:0, r:"Ezetimibe may only reduce LDL by `15` to `20%` because only the cholesterol delivered to the liver is reduced (Sec. XII)."},
  {q:"Why do resins and statins work well together?", lvl:3, opts:["The resin greatly increases the intestinal absorption of the statin", "The statin blocks the liver's compensatory rise in cholesterol synthesis", "Both of the drugs bind bile acids within the gut lumen", "The resin prevents the hepatotoxicity caused by the statin"], a:1, r:"To maximize the effect of bile acid-binding resins, add statins to inhibit the compensatory mechanism of the liver (Sec. XIII)."},
  {q:"Why do resins raise triglyceride?", lvl:3, opts:["They block lipoprotein lipase activity in the peripheral capillaries", "New bile acid synthesis also requires triglyceride, giving the beta shift phenomenon", "They bind the dietary triglyceride and concentrate it in the gut", "They inhibit the hepatic excretion of triglyceride into the bile"], a:1, r:"In the synthesis of new bile acids there is also a need for triglycerides, therefore there is an increase in triglycerides (Sec. XIII)."},
  {q:"Why would you avoid a resin in a patient with diverticulitis?", lvl:3, opts:["The resin is absorbed through the inflamed diverticula", "The resin interferes with the antibiotics used for it", "Diverticulitis raises triglyceride by itself", "The constipating, bulking effect of the resin can worsen the condition"], a:3, r:"**Avoid in patients with diverticulitis** heads the ABCD-MG list, alongside bloating and constipation (Sec. XIII)."},
  {q:"Why would a patient on cholestyramine and warfarin need closer INR monitoring?", lvl:3, opts:["The resin interacts with warfarin and may also cause vitamin K malabsorption", "The resin increases hepatic warfarin metabolism", "Warfarin displaces the resin from the gut lumen", "The resin converts the warfarin into a far more active metabolite"], a:0, r:"Warfarin is on the drug interaction list for cholestyramine and colestipol, and vitamin K malabsorption may lead to hypoprothrombinemia (Sec. XIII)."},
  {q:"Why does niacin lower VLDL before it lowers LDL?", lvl:3, opts:["It binds the circulating VLDL particle directly in the plasma", "It cuts triglyceride and free fatty acid supply, so less VLDL is assembled", "It blocks the hepatic LDL receptor before anything else", "It accelerates the renal excretion of the VLDL particle"], a:1, r:"Niacin inhibits synthesis and esterification of FFA, giving decreased TAG synthesis and then decreased VLDL synthesis (Sec. XIV)."},
  {q:"Why does a diabetic patient on niacin need closer glucose monitoring?", lvl:3, opts:["Niacin directly destroys pancreatic beta cells alone", "Niacin competes with insulin for its receptor", "Niacin blocks hepatic glycogen storage", "Niacin raises glucose through insulin resistance"], a:3, r:"Under toxicity the trans lists increased glucose: insulin resistance (Sec. XIV)."},
  {q:"Why is a fibrate rather than a statin chosen when triglyceride is high but LDL is normal?", lvl:3, opts:["Fibrates are the drug of choice for hypertriglyceridemia and dysbetalipoproteinemia", "Statins raise triglyceride at every dose", "Fibrates lower LDL more than statins do", "Statins are absolutely contraindicated whenever the triglyceride is measured at all"], a:0, r:"If TAG is increased and LDL is not elevated, you do not give statins; instead give fibrates (Sec. XV)."},
  {q:"Why is a statin preferred over a fibrate in renal insufficiency?", lvl:3, opts:["Statins are not metabolised in any organ", "Fibrates are renally excreted and are contraindicated in renal failure", "The fibrates have no lipid-lowering effect of any kind in uraemia", "Statins are cleared by dialysis and so are safer"], a:1, r:"Fibrates are excreted renally, so excretion is impaired in renal failure, and the trans names **atorvastatin** as the statin to use (Sec. XV)."},
  {q:"How do fibrates raise HDL mechanistically?", lvl:3, opts:["They inhibit CETP in the plasma directly", "They block the SRB1 receptor on the liver", "They increase hepatic apoB-100 production", "PPAR-alpha activation enhances apoA-1 and apoA-2"], a:3, r:"Activating PPAR-alpha will enhance apoA-1 and apoA-2, and the trans answers that HDL is increased (Sec. XV)."},
  {q:"Why is the beta shift phenomenon described for fibrates as well as resins?", lvl:3, opts:["Both of the classes bind bile acids within the small intestine", "Both of the classes raise the rate of hepatic cholesterol synthesis", "Both of the classes inhibit the enzyme lipoprotein lipase directly", "Further removal of triglyceride by lipoprotein lipase leaves a higher LDL level"], a:3, r:"With fibrates, further removal of TAG by LPL leads to an increase of LDL level and decreased TAG (Sec. XV)."},
  {q:"Why is bleeding the limiting adverse effect of the omega-3 esters?", lvl:3, opts:["They cause a marked thrombocytopenia in most treated patients", "They prolong bleeding time, so they are reserved for those at increased ASCVD risk", "They inhibit the hepatic synthesis of the vitamin K dependent clotting factors", "They antagonise the absorption of vitamin K from the small intestine"], a:1, r:"Adverse effects include **prolonged bleeding time**, and they are not routinely indicated, only in those at increased risk for developing ASCVD, because the adverse effect is bleeding (Sec. XVI)."},
  {q:"Why can inclisiran be dosed only twice a year while an antibody is dosed monthly?", lvl:3, opts:["Inclisiran is stored within the adipose tissue and then released slowly over many months of therapy", "It silences PCSK9 translation, giving a `180` day effect, while the antibody binds circulating protein for `2` to `3` weeks", "The monoclonal antibody is destroyed by the hepatic proteases within only a few days of injection", "Inclisiran is given at roughly a hundred times the usual monoclonal antibody dose"], a:1, r:"Inclisiran **lowers LDL-C for `180` days**, whereas the antibody inhibits PCSK9 availability for `2` to `3` weeks after administration (Secs. XVII, XVIII)."},
  {q:"Why does blocking MTP lower both chylomicrons and LDL?", lvl:3, opts:["MTP is the receptor for both particles on the hepatocyte", "MTP is the enzyme that converts VLDL into LDL", "MTP transports cholesterol out of the macrophage", "MTP loads lipid onto both apoB-48 in the gut and apoB-100 in the liver"], a:3, r:"MTP would facilitate the transfer of triglyceride and apoB-48 or apoB-100 to cholesteryl ester. If you block MTP, there is a decrease in the synthesis of chylomicrons and LDL (Sec. XIX)."},
  {q:"Why does inhibiting ANGPTL3 lower VLDL?", lvl:3, opts:["ANGPTL3 is the hepatic receptor that takes up the VLDL particle in the liver", "ANGPTL3 inhibits lipoprotein lipase, so blocking it frees LPL to degrade VLDL", "ANGPTL3 is the enzyme that synthesises VLDL", "ANGPTL3 transports VLDL out of the hepatocyte"], a:1, r:"ANGPTL3 would inhibit LPL, so giving an inhibitor would enhance the LPL, facilitating the degradation of VLDL to IDL (Sec. XX)."},
  {q:"Why is mipomersen contraindicated in liver disease?", lvl:3, opts:["It is cleared from the body only by hepatic glucuronidation in the liver", "It raises the portal venous pressure both directly and very sharply", "It acts on hepatic apoB-100 mRNA and blocking lipoprotein export loads the liver with fat", "It is converted into a direct hepatotoxin by the hepatic CYP3A4 enzyme"], a:2, r:"It **targets apoB-100 in the liver** and is contraindicated in patients with liver disease (Sec. XXI)."},
  {q:"Why is a torcetrapib-like rise in HDL not enough on its own?", lvl:3, opts:["Torcetrapib lowered the plasma HDL rather than raising it", "Torcetrapib raised HDL but was withdrawn for myocardial infarction and death", "Torcetrapib produced no measurable effect on any lipid fraction", "Torcetrapib could not be administered by any available route"], a:1, r:"TorCETrapib was removed in the market because of adverse effects: MI, death (Sec. XXII)."},
  {q:"A patient on a resin develops a significantly raised VLDL. What does the trans advise?", lvl:3, opts:["Double the dose of the resin", "Stop all of the lipid therapy for one month", "Treatment with a drug combination is indicated", "Switch to a second resin"], a:2, r:"The first listed indication for combination therapy is when VLDL is significantly increased during treatment of hypercholesterolemia with a resin (Sec. XXIII)."},
  {q:"Why must secondary causes be excluded before diagnosing a primary lipoprotein disorder?", lvl:3, opts:["The primary lipoprotein disorders are untreatable once they are diagnosed", "Conditions such as diabetes, hypothyroidism and nephrotic syndrome produce the same lipid patterns", "Secondary causes of hyperlipidemia raise only the HDL fraction", "The Fredrickson classification applies only to the secondary causes of hyperlipidemia"], a:1, r:"Before you diagnose lipoprotein disorders, you need to first identify if there is already a secondary cause of hyperlipidemia (Sec. XXIV)."},
  {q:"A hypertensive patient on a thiazide and a beta blocker has worsening lipids. Why?", lvl:3, opts:["Both drugs block lipoprotein lipase directly", "Both drugs raise HDL and lower LDL", "Neither drug has any effect; the lipids are coincidental", "Both thiazide and beta blockers raise VLDL and LDL"], a:3, r:"Diuretics, thiazide and loop, raise VLDL and LDL, and beta blockers raise VLDL and LDL unless they have intrinsic sympathomimetic activity (Sec. XXIV)."},
  {q:"Why does a beta blocker with intrinsic sympathomimetic activity behave differently?", lvl:3, opts:["It lowers LDL more than any statin", "It raises HDL by thirty percent", "It has little or no effect on VLDL or HDL", "It is contraindicated with every lipid drug"], a:2, r:"With ISA, there is little or no effect on VLDL or HDL (Sec. XXIV)."},
  {q:"Why does type 1 Fredrickson hyperlipidemia need no drug treatment?", lvl:3, opts:["It resolves spontaneously within six months", "No drug has ever once been approved for it anywhere in the world", "It is lipoprotein lipase deficiency, managed by a low fat diet", "It carries no cardiovascular risk at all"], a:2, r:"Type 1 is deficiency of LPL, treatment is low fat, no drug treatment (Sec. XXIV)."},
  {q:"Why would niacin and a statin together be avoided despite complementary effects?", lvl:3, opts:["Niacin blocks the intestinal absorption of every available statin", "The combination abolishes the LDL lowering effect of both drugs", "Niacin is absolutely contraindicated in anyone who is over fifty years of age", "Niacin enhances inhibition of skeletal muscle cholesterol synthesis, raising myopathy risk"], a:3, r:"Niacin gives enhanced inhibition of skeletal muscle cholesterol synthesis and also increases the risk for myopathy when combined with a statin {OT}; the trans says do not give statins with gemfibrozil and niacin (Sec. X)."},
  {q:"Why is apoA-1 the right target to study for anti-atherosclerotic effect?", lvl:3, opts:["It is the only apolipoprotein that is ever found in the circulating LDL particle of plasma", "It is the obligatory cofactor for the enzyme lipoprotein lipase in the capillary", "It is responsible for the anti-atherosclerotic properties of HDL and sits on virtually every HDL particle", "It is the hepatic receptor that binds and then internalises the VLDL particle"], a:2, r:"ApoA-1 is responsible for the anti-atherosclerotic properties of HDL, makes up `70%` of the protein in HDL, and is found on virtually every HDL particle (Sec. VI)."},
  {q:"Why does the indirect pathway of reverse cholesterol transport still end in bile?", lvl:3, opts:["The whole HDL particle is filtered by the kidney and passed into the urine", "CETP carries the cholesterol load directly into the bile duct", "The macrophage itself excretes the cholesterol straight into the gut", "The LDL that receives the cholesterol is endocytosed by the liver through the LDL receptor"], a:3, r:"VLDL will be converted to LDL which will then be endocytosed to the liver via LDLR. The HDL-TAG complex is eventually excreted in the bile (Sec. VI)."},
  {q:"Why does smoking damage the lipid profile on two separate fronts?", lvl:3, opts:["It raises only the plasma LDL fraction and changes nothing else", "It affects only the vascular endothelium and not the lipid fractions", "It lowers the serum triglyceride but raises the total cholesterol", "It lowers HDL and impairs cholesterol retrieval while also oxidising lipoproteins"], a:3, r:"Smoking causes decreased HDL, impairment of cholesterol retrieval, cytotoxic effects on the endothelium, increased oxidation of lipoproteins and stimulation of thrombogenesis (Sec. III)."},
  {q:"Why does the trans insist that prescribing is not enough in dyslipidemia?", lvl:3, opts:["The medications are simply unavailable in most parts of the whole country", "Drug therapy has never once shown any mortality benefit", "Lifestyle change by itself replaces drug therapy entirely", "Lifestyle modification, including smoking cessation, diet and activity, is crucial"], a:3, r:"In managing patients with dyslipidemia it is not enough to prescribe medication. Lifestyle modification is crucial, including smoking cessation, a healthy diet and regular physical activity (Sec. III)."},
  {q:"Why is Figure No. 13 drawn on the same base diagram as Figure No. 4?", lvl:3, opts:["Both annotate the same lipid-transport pathway, one for the beta shift and one for the whole route", "The trans mistakenly inserted the wrong figure twice", "Figure No. 13 is a continuation of the same flow chart", "The base diagram is a published standard that every single figure in the trans uses"], a:0, r:"Figures No. 13 and No. 15 are the same lipid-transport base diagram as Figure No. 4, with different annotations, as the Source note records (Sec. I)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A patient with hypertriglyceridemia is started on a fibrate. What is the primary mechanism of action of this class?", lvl:4, opts:["Binding of bile acids in the intestine", "Inhibition of HMG-CoA reductase", "Activation of peroxisome proliferator-activated receptor alpha", "Inhibition of cholesterol absorption from the small intestine alone"], a:2, r:"Fibrates activate PPAR-alpha, which upregulates lipoprotein lipase, increasing clearance of triglyceride-rich lipoproteins and reducing VLDL synthesis (Sec. XXV, Question 1)."},
  {q:"Which class is most effective at lowering LDL and has been shown to reduce cardiovascular mortality?", lvl:4, opts:["Niacin", "Omega-3 fatty acids", "PCSK9 inhibitors", "Statins"], a:3, r:"Statins inhibit HMG-CoA reductase, the rate-limiting enzyme, upregulating LDL receptors and giving a marked LDL reduction (Sec. XXV, Question 2)."},
  {q:"A `72` year old with renal insufficiency on high-intensity atorvastatin has LDL-C `131`, triglycerides `710` and HDL-C `32 mg/dL`. What should be added?", lvl:4, opts:["Niacin", "Fenofibrate", "Colestipol", "Gemfibrozil"], a:0, r:"The trans answers niacin, because the goal is to significantly increase HDL. Colestipol is excluded by the high triglyceride (Sec. XXV, Question 3)."},
  {q:"Why is colestipol excluded in that `72` year old patient?", lvl:4, opts:["The resins cannot be given together with any available statin", "The resins are absolutely contraindicated in any degree of renal insufficiency", "Bile acid-binding resins are contraindicated in triglyceride of more than `400 mg/dL`", "The resins would lower the already low HDL even further"], a:2, r:"Colestipol should not be given due to high TAG. Bile acid-binding resins are contraindicated in TAG of more than `400 mg/dL` (Sec. XXV, Question 3)."},
  {q:"A patient on high-dose statin therapy develops muscle aches and weakness. Which rare but serious condition is the concern?", lvl:4, opts:["Gastrointestinal distress", "Rhabdomyolysis", "Flushing and pruritus", "Hepatotoxicity"], a:1, r:"The key concern with muscle symptoms is rhabdomyolysis (Sec. XXV, Question 4)."},
  {q:"A patient on a bile acid-binding resin reports constipation and bloating. How do you explain this?", lvl:4, opts:["The resins are not absorbed systemically, so their effects are mainly gastrointestinal", "The resins are absorbed systemically and then act upon the enteric nerves", "The resins cause an allergic colitis in the majority of patients", "The resins are converted into a direct irritant within the colon"], a:0, r:"Bile acid-binding resins are not absorbed systemically, so their side effects are mainly gastrointestinal (Sec. XXV, Question 5)."},
  {q:"A `50` year old man after a mild myocardial infarction has low HDL, moderately high triglyceride, and normal total and LDL cholesterol. Which drug best addresses this?", lvl:4, opts:["Cholestyramine", "Ezetimibe", "Gemfibrozil", "Lovastatin"], a:2, r:"**Gemfibrozil** activates PPAR-alpha, raising apoA-I and apoA-II and so HDL, and raising lipoprotein lipase activity to lower triglyceride typically by `20` to `50%` (Sec. XXV, Question 6)."},
  {q:"Don Juan, on `40 mg` of a statin, develops myopathy after months of grapefruit. Which statin would not have been affected?", lvl:4, opts:["Atorvastatin alone", "Rosuvastatin", "Lovastatin", "Simvastatin"], a:1, r:"Atorvastatin, lovastatin and simvastatin are major CYP3A4 substrates, while rosuvastatin is not (Sec. XXV, Question 7)."},
  {q:"A `50` year old woman with triglycerides `350`, cholesterol `290`, LDL `190` and HDL `40 mg/dL` is started on rosuvastatin and losartan. What happens to her lipids?", lvl:4, opts:["Decreased triglycerides and decreased HDL-C only", "Decreased triglycerides and increased HDL-C", "Increased triglycerides and decreased HDL-C", "Increased triglycerides and increased HDL-C"], a:1, r:"Rosuvastatin primarily lowers LDL, but it also decreases triglycerides and modestly increases HDL (Sec. XXV, Question 8)."},
  {q:"Carla Ang has triglycerides `400`, cholesterol `200`, LDL `30` and HDL `102 mg/dL`. Which drug is contraindicated as monotherapy?", lvl:4, opts:["Clofibrate", "Cholestyramine", "Fenofibrate", "Rosuvastatin alone"], a:1, r:"Bile acid sequestrants such as cholestyramine can increase triglycerides, so they are avoided as monotherapy in significant hypertriglyceridemia (Sec. XXV, Question 9)."},
  {q:"A `60` year old's lipids improve from triglycerides `1000`, VLDL `500`, LDL `120` and HDL `20` to triglycerides `300`, VLDL `150`, LDL `90` and HDL `40 mg/dL`. Which drug was given?", lvl:4, opts:["Niacin", "A statin", "Ezetimibe", "A bile acid-binding resin"], a:0, r:"The clue is lower triglyceride, VLDL and LDL, and especially higher HDL, which is the niacin pattern (Sec. XXV, Question 10)."},
  {q:"What is the most common adverse effect of that drug?", lvl:4, opts:["Gallstones", "Hypoglycemia", "Rhabdomyolysis", "Flushing"], a:3, r:"Niacin's most common and classic adverse effect is flushing, caused by prostaglandin-mediated cutaneous vasodilation (Sec. XXV, Question 10)."},
  {q:"A pregnant woman has familial hypercholesterolemia. Which lipid drug class may she have?", lvl:4, opts:["A statin at the lowest dose", "A bile acid-binding resin", "Niacin at under one gram a day", "Gemfibrozil"], a:1, r:"Most of the drugs in dyslipidemia are contraindicated in pregnant and lactating women, except for bile acid-binding resin (Secs. X, XIV)."},
  {q:"An `8` year old needs lipid therapy for familial hypercholesterolemia. Which statin does the trans allow?", lvl:4, opts:["Atorvastatin", "Pravastatin", "Rosuvastatin", "Simvastatin"], a:1, r:"Pravastatin can be routinely given for pediatric patients aged `8` and above (Sec. X)."},
  {q:"A patient needs a statin while taking ketoconazole. Which two are preferred?", lvl:4, opts:["Simvastatin and lovastatin", "Atorvastatin and simvastatin only", "Pravastatin and rosuvastatin", "Fluvastatin and lovastatin"], a:2, r:"Pravastatin and rosuvastatin are the DOC for patients with ketoconazole and verapamil (Sec. IX)."},
  {q:"A patient previously developed cramping pain on a statin. Which two are now preferred?", lvl:4, opts:["Atorvastatin and simvastatin only", "Pravastatin and rosuvastatin", "Lovastatin and fluvastatin", "Pitavastatin and simvastatin"], a:1, r:"Pravastatin and rosuvastatin are DOC for patients who suffered myopathy or cramping pain previously on a statin drug (Sec. IX)."},
  {q:"A patient with severe renal impairment needs the most effective LDL lowering available. Which statin?", lvl:4, opts:["Pravastatin", "Atorvastatin", "Rosuvastatin alone", "Fluvastatin"], a:1, r:"Atorvastatin is the drug of choice for patients with severe renal impairment (Sec. X)."},
  {q:"A patient on a statin needs a fibrate added for persistent hypertriglyceridemia. Which do you choose and why?", lvl:4, opts:["Gemfibrozil, because it is by far the most potent of all the fibrates", "Clofibrate, because it carries no gallstone risk", "Any fibrate, since the risk is the same for all", "Fenofibrate, because gemfibrozil with a statin raises myopathy risk"], a:3, r:"If you would require the patient to take a fibrate with a statin, use fenofibrate {OT}, since gemfibrozil is contraindicated in combination (Secs. X, XV)."},
  {q:"A patient is about to start niacin and dreads the flushing. What do you prescribe alongside?", lvl:4, opts:["Aspirin `30` minutes before the niacin", "A first generation antihistamine with each dose", "A topical corticosteroid for the face", "Nothing works; the flushing must be tolerated"], a:0, r:"Aspirin is administered `30` minutes before giving niacin to address flushing (Sec. XIV)."},
  {q:"A patient has homozygous familial hypercholesterolemia unresponsive to maximal oral therapy. Which agent is approved?", lvl:4, opts:["Ezetimibe", "Colesevelam", "Lomitapide", "Bempedoic acid"], a:2, r:"Lomitapide is FDA-approved as an adjunct to diet for lowering LDL-C in patients with HoFH (Sec. XIX)."},
  {q:"A patient with heterozygous familial hypercholesterolemia on a statin needs more LDL lowering. Which `2020` approval fits?", lvl:4, opts:["Lomitapide", "Mipomersen", "Bempedoic acid", "Volanesorsen alone"], a:2, r:"Bempedoic acid was `2020` FDA-approved for adults with either HeFH or established ASCVD who need additional LDL-C lowering (Sec. XI)."},
  {q:"A patient is started on a PCSK9 antibody. When do you recheck the LDL-C?", lvl:4, opts:["`24 hours` after the first injection", "`6` months after initiating the antibody", "Only if symptoms develop", "`4` to `8` weeks after initiating the antibody"], a:3, r:"LDL-C is measured `4` to `8` weeks after initiating the antibody (Sec. XVII)."},
  {q:"A patient cannot attend monthly injections. Which PCSK9-directed agent suits best?", lvl:4, opts:["Alirocumab, given once every two weeks", "Inclisiran, given subcutaneously twice a year", "Evolocumab, given once a month", "Mipomersen, given weekly"], a:1, r:"Inclisiran lowers LDL-C for `180` days, giving twice a year subcutaneous dosing (Sec. XVIII)."},
  {q:"A patient with both renal and hepatic impairment is being considered for inclisiran. What dose adjustment is needed?", lvl:4, opts:["Half of the usual dose is given in renal failure", "None, since no dosage adjustment is needed in renal or liver failure", "A doubled dosing interval is used in hepatic failure", "It is absolutely contraindicated in both of those settings"], a:1, r:"No dosage adjustment in renal or liver failure (Sec. XVIII)."},
  {q:"A patient with diabetes on a statin has well-controlled LDL-C but triglycerides of `280 mg/dL`. What does the ADA `2021` guidance support?", lvl:4, opts:["Doubling the statin dose", "Adding icosapent ethyl", "Adding a bile acid-binding resin", "Stopping the statin and starting a fibrate"], a:1, r:"ADA `2021` recommended its use in patients with DM and ASCVD or other CV risk factors who are on a statin, have well-controlled LDL-C, but with elevated TAG of `135` to `499` (Sec. XVI)."},
  {q:"A patient with nephrotic syndrome has a deranged lipid panel. What pattern do you expect?", lvl:4, opts:["HDL up, LDL down and the triglyceride left unchanged", "HDL down, increased hepatic synthesis of LDL, VLDL up", "Only an isolated rise in triglyceride", "Only an isolated fall in HDL"], a:1, r:"Nephrotic syndrome: HDL down, increased hepatic synthesis of LDL, VLDL up (Sec. XXIV)."},
  {q:"An obese patient with insulin resistance and hypertension has dyslipidemia. What pattern does the trans give?", lvl:4, opts:["LDL down and HDL up", "Triglyceride down and HDL up only", "Triglyceride up and HDL down", "No change in any fraction"], a:2, r:"Obesity: dyslipidemia, resistance to insulin, hypertension, leading to triglyceride up and HDL down (Sec. XXIV)."},
  {q:"A patient drinking heavily has a raised triglyceride. What is the mechanism given?", lvl:4, opts:["Decreased lipoprotein lipase activity", "Increased triglyceride synthesis", "Impaired hepatic LDL receptor binding", "Reduced bile acid excretion"], a:1, r:"**Alcohol: triglyceride synthesis up** (Sec. XXIV)."},
  {q:"A patient has IDL accumulation from mutant apolipoprotein E. Which Fredrickson type and treatment?", lvl:4, opts:["Type 1, treated with a low fat diet alone", "Type 2a, treated with cholestyramine and a statin", "Type 3, treated with niacin, fenofibrate or a statin", "Type 5, treated with diet and niacin"], a:2, r:"Type 3: overproduction or underutilization of IDL due to mutant apolipoprotein E; treatment niacin, fenofibrate or statin (Sec. XXIV)."},
  {q:"A patient has overproduction of VLDL by the liver. Which Fredrickson type is this?", lvl:4, opts:["Type 4, treated with diet and niacin only", "Type 1, needing no drug treatment", "Type 5, which is always genetic", "Type 2b, treated the same as type 2a"], a:3, r:"Type 2b is caused by overproduction of VLDL by the liver; treatment is the same as 2a (Sec. XXIV)."},
  {q:"A patient asks how much dietary fat he may have. What do you tell him?", lvl:4, opts:["Total fat kept under `10%` of intake with no saturated fat at all", "Total fat may go up to `40%` of the daily intake provided that all of it is unsaturated", "Total calories from fat `20` to `25%`, saturated fat under `7%`, cholesterol under `200 mg/dL`", "No dietary restriction at all is needed once a statin is started"], a:2, r:"These are the trans's **dietary management of hyperlipoproteinemia** figures (Sec. XXIV)."},
  {q:"A patient on a statin for six months has LDL at target but lipoprotein little a remains high. What does the trans advise?", lvl:4, opts:["Treatment with a drug combination", "Doubling the statin dose indefinitely", "Stopping all drug therapy", "Measuring lipoprotein little a monthly"], a:0, r:"Combination therapy is indicated when elevated Lp(a) or HDL deficiency coexists with other hyperlipidemias (Sec. XXIII)."}
  ]}
  ],
  match: [
  {key:"m1", label:"Apolipoproteins", pairs:[
    ["Chylomicrons","ApoB-48"],
    ["VLDL, IDL, LDL and lipoprotein little a","ApoB-100"],
    ["HDL","ApoA-1"],
    ["Cofactor for lipoprotein lipase","ApoC-II"],
    ["Facilitator at the lipoprotein lipase step","ApoA-5"],
    ["Mediates hepatic uptake of the chylomicron remnant","ApoE"]
  ]},
  {key:"m2", label:"Drug to target", pairs:[
    ["Statins","HMG-CoA reductase"],
    ["Bempedoic acid","ATP citrate lyase"],
    ["Ezetimibe","Niemann Pick C-1 like protein 1"],
    ["Lomitapide","Microsomal triglyceride transfer protein"],
    ["Evinacumab","Angiopoietin-like protein 3"],
    ["Mipomersen","ApoB-100 mRNA"]
  ]},
  {key:"m3", label:"Statin pharmacokinetics", pairs:[
    ["The two prodrugs","Lovastatin and simvastatin"],
    ["Absorbed by simple diffusion","Simvastatin and lovastatin"],
    ["Absorbed by OATP2","Pravastatin, atorvastatin and rosuvastatin"],
    ["The CYP3A4 group","Simvastatin, atorvastatin and lovastatin"],
    ["The CYP2C9 group","Fluvastatin, pitavastatin and rosuvastatin"],
    ["No metabolic enzyme, may undergo sulfation","Pravastatin"]
  ]},
  {key:"m4", label:"The statin exceptions", pairs:[
    ["Not highly lipid soluble","Pravastatin and rosuvastatin"],
    ["Absorption not enhanced by food","Pravastatin"],
    ["Protein-binding not over ninety percent","Pravastatin"],
    ["Half-life twelve hours","Pitavastatin"],
    ["Half-life fourteen hours","Atorvastatin"],
    ["Half-life nineteen hours","Rosuvastatin"]
  ]},
  {key:"m5", label:"Adverse effect to drug", pairs:[
    ["Flushing, prostaglandin-mediated","Niacin"],
    ["Beta shift with raised triglyceride","Bile acid-binding resins"],
    ["Hyperuricemia and tendon rupture","Bempedoic acid"],
    ["Fishy burps and prolonged bleeding time","Omega-3 fatty acid ethyl esters"],
    ["Injection site reactions and bronchitis","Inclisiran"],
    ["Gallstones from raised cholesterol","Clofibrate"]
  ]},
  {key:"m6", label:"Mnemonics", pairs:[
    ["Small body size in a thin or frail patient","SSHARPD, the S"],
    ["Advanced age over eighty","SSHARPD, the A"],
    ["Avoid in diverticulitis","ABCD-MG, the A"],
    ["Constipation","ABCD-MG, the C"],
    ["Simvastatin, atorvastatin, lovastatin","SAL, the active metabolites"],
    ["C2 equals C equals Cofactor","ApoC-II at lipoprotein lipase"]
  ]},
  {key:"m7", label:"Numbers", pairs:[
    ["LDL cleared by the liver","Forty to sixty percent"],
    ["LDL fall with ezetimibe","Fifteen to twenty percent"],
    ["HDL rise with niacin","Thirty to forty percent"],
    ["Triglyceride fall with niacin","Thirty five to forty five percent"],
    ["LDL fall with inclisiran","About fifty percent"],
    ["ApoA-1 share of HDL protein","Seventy percent"]
  ]},
  {key:"m8", label:"Fredrickson classification", pairs:[
    ["Deficiency of lipoprotein lipase","Type 1"],
    ["Defective LDL receptor synthesis or processing","Type 2a"],
    ["Overproduction of VLDL by the liver","Type 2b"],
    ["Mutant apolipoprotein E affecting IDL","Type 3"],
    ["Overproduction or decreased removal of VLDL and triglyceride","Type 4"],
    ["Genetic defect raising VLDL and chylomicrons","Type 5"]
  ]},
  {key:"m9", label:"Secondary causes", pairs:[
    ["HDL down, triglyceride up","Type 2 diabetes mellitus"],
    ["LDL up from decreased receptor activity","Hypothyroidism"],
    ["Triglyceride up from decreased lipoprotein lipase","Chronic renal failure"],
    ["VLDL and LDL up","Thiazide and loop diuretics"],
    ["VLDL and HDL up, LDL down","Estrogen"],
    ["Triglyceride up, HDL down","Corticosteroids"]
  ]},
  {key:"m10", label:"Reverse cholesterol transport", pairs:[
    ["First efflux transporter bound by apoA-1","ABCA1"],
    ["Second efflux transporter on nascent HDL","The ABCG1 cholesterol efflux transporter"],
    ["Liver receptor of the direct pathway","SRB1"],
    ["Exchanger of the indirect pathway","CETP"],
    ["Activated by apoA-I","LCAT"],
    ["Where the cholesterol finally goes","Bile, then the intestine"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m20", value:{title:"M20 Summary Tables", tables:[
 {title:"Lipoprotein structure", cols:["Part","Contents"], rows:[
  ["Shell","Phospholipid monolayer with free cholesterol interspersed"],
  ["Surface proteins","Apolipoproteins embedded in the monolayer"],
  ["Core","Hydrophobic, lipid-soluble: triglycerides and cholesteryl esters"],
  ["Density rule","Strong inverse relationship between density and size"],
  ["Less dense","Chylomicrons and VLDL, higher triglyceride, less protein"],
  ["More dense","LDL and HDL, higher protein and cholesterol ester"]
 ]},
 {title:"Apolipoproteins", cols:["Apolipoprotein","Particles","Function"], rows:[
  ["ApoA-1","HDL","Activates LCAT; `70%` of HDL protein; anti-atherosclerotic"],
  ["ApoA-5","Chylomicrons, VLDL","Facilitator at the lipoprotein lipase step"],
  ["ApoB-48","Chylomicrons and remnants","Structural, intestinal particle"],
  ["ApoB-100","VLDL, IDL, LDL, lipoprotein little a","Structural; ligand for the LDL receptor"],
  ["ApoC-II","Chylomicrons, VLDL","Cofactor that activates lipoprotein lipase"],
  ["ApoE","Chylomicron remnants, IDL","Ligand for hepatic remnant uptake"]
 ]},
 {title:"Exogenous pathway", cols:["Step","What happens"], rows:[
  ["Absorption","Dietary fat taken up in the small intestine by NPC1L1"],
  ["Assembly","Cholesterol ester plus triglyceride plus apoB-48 gives the chylomicron"],
  ["Entry","Thoracic duct, then the bloodstream"],
  ["Lipolysis","Lipoprotein lipase, cofactor apoC-II, facilitator apoA-5"],
  ["Products","Free fatty acid to adipose tissue; chylomicron remnant remains"],
  ["Clearance","Remnant endocytosed by the liver, apoE mediated"]
 ]},
 {title:"Endogenous pathway", cols:["Step","What happens"], rows:[
  ["VLDL","Assembled in the liver from triglyceride and cholesterol"],
  ["VLDL to IDL","Lipoprotein lipase removes triglyceride"],
  ["IDL to LDL","Lipoprotein lipase and hepatic lipase"],
  ["Composition","VLDL has more triglyceride; IDL has more cholesterol"],
  ["LDL fate","`40` to `60%` cleared by the liver through the LDL receptor"],
  ["Remainder","Taken up by peripheral tissue and scavenger receptors"]
 ]},
 {title:"LDL receptor cycle and PCSK9", cols:["Condition","Outcome"], rows:[
  ["Low hepatic cholesterol","SREBP is activated"],
  ["SREBP action","Stimulates synthesis of the LDL receptor and PCSK9"],
  ["Without PCSK9","LDL is catabolized and the receptor is recycled"],
  ["With PCSK9","PCSK9 binds the complex; receptor and LDL degrade together"],
  ["Net effect of PCSK9","No LDL receptors recycled, so plasma LDL rises"],
  ["Drugs","Alirocumab, evolocumab and inclisiran act on this step"]
 ]},
 {title:"Reverse cholesterol transport", cols:["Step","Detail"], rows:[
  ["Start","ApoA-1 binds ABCA1 on the macrophage, forming nascent HDL"],
  ["Esterification","LCAT, activated by apoA-I, esterifies the cholesterol"],
  ["Second efflux","Nascent HDL binds ABCG1 for further efflux, giving mature HDL"],
  ["Direct pathway","HDL binds SRB1 on the liver and releases cholesterol"],
  ["Indirect pathway","CETP swaps HDL cholesterol for VLDL triglyceride"],
  ["End point","Cholesterol excreted in the bile into the intestine"]
 ]},
 {title:"HDL versus LDL", cols:["Feature","HDL","LDL"], rows:[
  ["Nickname","Good cholesterol","Bad cholesterol"],
  ["Main apolipoprotein","ApoA-1","ApoB-100"],
  ["Direction","Peripheral tissue to liver","Liver to peripheral tissue"],
  ["Key action","Reverse cholesterol transport","Oxidized apoB-100 forms atheroma"],
  ["Other properties","Anti-inflammatory, antioxidant, anticoagulant, profibrinolytic","Proatherogenic"],
  ["Goal of therapy","Raise it where possible","Lower it, the main goal"]
 ]},
 {title:"Statin mechanism and effects", cols:["Item","Detail"], rows:[
  ["Enzyme inhibited","HMG-CoA reductase, the rate-limiting step"],
  ["Hepatic effect","Lower intracellular cholesterol, so SREBP raises LDL receptors"],
  ["LDL","Markedly reduced; the most effective class"],
  ["Triglyceride","Reduced"],
  ["HDL","Increased, but not significantly, by upregulating apoA-1"],
  ["Onset","Effect seen in `7` to `10` days"]
 ]},
 {title:"Statin pharmacokinetics", cols:["Property","Rule","Exceptions"], rows:[
  ["Prodrug","Most are active drugs","Lovastatin and simvastatin are prodrugs"],
  ["Lipid solubility","High","Pravastatin and rosuvastatin"],
  ["Absorption enhanced by food","Yes","Pravastatin"],
  ["Protein binding","Over `90%`","Pravastatin"],
  ["Absorption route","OATP2 for pravastatin, atorvastatin, rosuvastatin","Simple diffusion for simvastatin and lovastatin"],
  ["Half-life","`1` to `3 hours`","Pitavastatin `12`, atorvastatin `14`, rosuvastatin `19 hours`"]
 ]},
 {title:"Statin metabolism", cols:["Pathway","Statins"], rows:[
  ["CYP3A4","Simvastatin, atorvastatin and lovastatin"],
  ["CYP2C9","Fluvastatin, pitavastatin and rosuvastatin"],
  ["No enzyme listed","Pravastatin, may undergo sulfation"],
  ["Active metabolites","SAL: simvastatin, atorvastatin and lovastatin"],
  ["No reductase activity in metabolites","Fluvastatin and pravastatin"],
  ["Preferred with ketoconazole or verapamil","Pravastatin and rosuvastatin"]
 ]},
 {title:"Statin intensity", cols:["Intensity","LDL-C reduction","Examples"], rows:[
  ["High","Approximately `50%` or more","Atorvastatin `40` to `80 mg`, rosuvastatin `20` to `40 mg`"],
  ["Moderate","`30%` to under `50%`","Atorvastatin `10` to `20 mg`, rosuvastatin `5` to `10 mg`"],
  ["Moderate, others","`30%` to under `50%`","Simvastatin `20` to `40 mg`, pravastatin `40` to `80 mg`"],
  ["Low","On average under `30%`","Simvastatin `10 mg`, pravastatin `10` to `20 mg`"],
  ["Low, others","On average under `30%`","Lovastatin `20 mg`, fluvastatin `20` to `40 mg`"],
  ["Timing","Most at night","Pitavastatin, atorvastatin and rosuvastatin anytime"]
 ]},
 {title:"Statin toxicity and SSHARPD", cols:["Letter","Risk factor"], rows:[
  ["S","Small body size in a thin or frail patient"],
  ["S and H","Hepatic dysfunction and untreated hypothyroidism"],
  ["A","Advanced age, over `80` years old"],
  ["R","Renal dysfunction of any measurable degree"],
  ["P","Perioperative periods around major surgery"],
  ["D","Drugs that diminish statin catabolism through CYP3A4"]
 ]},
 {title:"Statin drug of choice by situation", cols:["Situation","Choice"], rows:[
  ["Severe renal impairment","Atorvastatin"],
  ["Previous myopathy or cramping","Pravastatin or rosuvastatin"],
  ["On ketoconazole or verapamil","Pravastatin or rosuvastatin"],
  ["Pediatric, age `8` and above","Pravastatin"],
  ["Needs a fibrate as well","Fenofibrate with the statin, never gemfibrozil"],
  ["Pregnant or lactating","No statin; bile acid-binding resin only"]
 ]},
 {title:"Non-statin oral agents", cols:["Drug","Target","Key points"], rows:[
  ["Bempedoic acid","ATP citrate lyase","`2020` approval; hyperuricemia, raised CK, tendon rupture"],
  ["Ezetimibe","Niemann Pick C-1 like protein 1","LDL down only `15` to `20%`; rare reversible liver impairment"],
  ["Bile acid resins","Bile acids in the gut","Beta shift raises triglyceride; safe in pregnancy"],
  ["Niacin","Hormone sensitive lipase","HDL up `30` to `40%`; flushing is prostaglandin-mediated"],
  ["Fibrates","PPAR-alpha","Drug of choice in hypertriglyceridemia"],
  ["Omega-3 esters","PPAR-alpha","`4 g` a day; bleeding and atrial fibrillation"]
 ]},
 {title:"Bile acid resins, ABCD-MG", cols:["Letter","Adverse effect"], rows:[
  ["A","Avoid in patients with diverticulitis"],
  ["B","Bloating"],
  ["C","Constipation"],
  ["D","Drug interactions, fewest with colesevelam"],
  ["M","Malabsorption of fat soluble vitamins, especially vitamin K"],
  ["G","Gallstones risk and gastrointestinal distress"]
 ]},
 {title:"Niacin", cols:["Item","Detail"], rows:[
  ["Mechanism","Inhibits hormone sensitive lipase, cutting free fatty acid supply"],
  ["Downstream","Less triglyceride synthesis, less VLDL, less LDL"],
  ["HDL","Up `30` to `40%` through reduced apoA-1 clearance"],
  ["Triglyceride","Down `35` to `45%`; LDL down `20` to `30%`"],
  ["Onset","Maximal effect `3` to `6` weeks"],
  ["Toxicity","Flushing, pruritus, raised AST, glucose and uric acid"]
 ]},
 {title:"Fibrates", cols:["Item","Detail"], rows:[
  ["Mechanism","PPAR-alpha activation raises lipoprotein lipase"],
  ["Apolipoproteins","Enhances apoA-1 and apoA-2, raising HDL"],
  ["Indication","Drug of choice for hypertriglyceridemia and dysbetalipoproteinemia"],
  ["Gemfibrozil","Crosses the placenta; contraindicated with a statin"],
  ["Fenofibrate","The fibrate of choice when a statin is also needed"],
  ["Clofibrate","Increased risk of gallstones"]
 ]},
 {title:"Injectable and gene-directed agents", cols:["Drug","Mechanism","Dosing"], rows:[
  ["Alirocumab","PCSK9 monoclonal antibody","Subcutaneous every `2` weeks or monthly"],
  ["Evolocumab","PCSK9 monoclonal antibody","Subcutaneous every `2` weeks or monthly"],
  ["Inclisiran","Small interfering RNA against PCSK9","Subcutaneous twice a year"],
  ["Lomitapide","MTP inhibitor","Oral, for homozygous familial hypercholesterolemia"],
  ["Evinacumab","ANGPTL3 inhibitor, so lipoprotein lipase is freed","Intravenous"],
  ["Mipomersen","Antisense against apoB-100 mRNA","Contraindicated in liver disease"]
 ]},
 {title:"Comparative effects, Table No. 5", cols:["Drug","LDL","HDL","Triglyceride"], rows:[
  ["Atorvastatin","Down `35` to `60%`","Up `5` to `15%`","Down `15` to `30%`"],
  ["Ezetimibe","Down `15` to `20%`","Up `5%`","Down `5` to `10%`"],
  ["Cholestyramine","Down `15` to `25%`","Up `3` to `5%`","Little change or up"],
  ["Niacin","Down `15` to `25%`","Up `25` to `35%`","Down `25` to `35%`"],
  ["Gemfibrozil","Down `5` to `20%`","Up `15` to `20%`","Down `35` to `50%`"],
  ["Alirocumab","Down `45` to `60%`","Up `5` to `10%`","Down `10` to `20%`"]
 ]},
 {title:"Fredrickson classification", cols:["Type","Defect","Treatment"], rows:[
  ["1","Lipoprotein lipase deficiency","Low fat diet, no drug treatment"],
  ["2a","Defective LDL receptor synthesis or processing","Resin plus statin, or niacin plus statin"],
  ["2b","Overproduction of VLDL by the liver","As for `2a`"],
  ["3","Mutant apolipoprotein E, IDL accumulation","Niacin, fenofibrate or a statin"],
  ["4","Overproduction or decreased removal of VLDL","Diet and niacin"],
  ["5","Genetic defect raising VLDL and chylomicrons","Diet, niacin and fibrate"]
 ]},
 {title:"Secondary causes of hyperlipidemia", cols:["Cause","Lipid effect"], rows:[
  ["Type 2 diabetes mellitus","HDL down, triglyceride up"],
  ["Hypothyroidism","LDL up from reduced receptor activity, triglyceride up, HDL down"],
  ["Nephrotic syndrome","HDL down, hepatic LDL synthesis up, VLDL up"],
  ["Chronic renal failure","Triglyceride up from reduced lipoprotein lipase"],
  ["Obesity and alcohol","Triglyceride up, HDL down"],
  ["Drugs","Thiazide and loop diuretics, beta blockers without ISA, corticosteroids, progesterone"]
 ]},
 {title:"Dietary management", cols:["Target","Value"], rows:[
  ["Total calories from fat","`20` to `25%` of daily intake"],
  ["Saturated fat","Under `7%`"],
  ["Cholesterol","Under `200 mg/dL`"],
  ["Preferred carbohydrate","Complex carbohydrates and fiber"],
  ["Preferred fat","Cis-monounsaturated fats"],
  ["Lifestyle","Smoking cessation, healthy diet and regular physical activity"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
