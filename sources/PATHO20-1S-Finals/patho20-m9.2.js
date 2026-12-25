/* PATHO20 1st Sem Finals · M9.2 Nutritional Pathology
   Source: our batch's trans (Dr. Pierre Givenchy Layson, September 30, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m9.2",
  short: "M9.2 · Nutritional Pathology",
  meta: "Module 9.2 · Dr. Pierre Givenchy Layson · September 30, 2026",
  look: "vivid",
  sections: [
    {
      id: "m9.2-s1",
      title: "I. Nutritional Deficiency and the Global Burden",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from our batch's trans for Module 9.2, Nutritional Pathology, from the discussion by Dr. Pierre Givenchy Layson on September 30, 2026. The trans cites Kumar, V., Abbas, A. K., Aster, J. C., Debnath, J., and Das, A. (2025), Robbins, Cotran and Kumar Pathologic Basis of Disease, 11th edition, Elsevier. Note that this is the 11th edition, while Module 9.1 cited the 10th. Legend used throughout: {MK} Must Know, {OT} Old Transes, {BK} Book, {HL} Highlighted. The trans's outline carries one placeholder line, Sub Sub Sub Topic, under Malnutrition in Developed Settings; it is a template artifact and has no content behind it."},
        {t:"prose", text:"**Malnutrition** is defined in the trans as inadequate intake, digestion, or absorption of proteins and calories, and the consequence is spelled out as a chain: loss of fat, muscle mass, weight, and strength. The word covers both ends of the spectrum, because a diet can fail a person by giving too little or by giving too much of the wrong thing."},
        {t:"key", label:"The two extremes of the global burden", items:[
          "**Low-resource nations**: undernutrition and starvation",
          "**High-resource nations**: obesity linked to diabetes, atherosclerosis, and cancer"
        ]},
        {t:"prose", text:"The trans describes the global burden as an extreme situation in which nutritional deficiencies are more prevalent in third-world countries. In first-world countries the opposite extreme is seen: sometimes nutritional deficiencies, but more commonly **an overabundance of food leading to obesity**. The lecturer adds that this is not only seen here but also in other countries."},
        {t:"prose", text:"The incidence rate has risen because of **changes in dietary factors**. Diets have gradually adapted to the Western diet, which is high in sugar and fat and contains many preservatives. Reading the ingredients of ordinary food shows high amounts of sugar and fat, as well as preservatives."},
        {t:"note", label:"On preservatives", text:"The trans explains that preservatives are added to extend the shelf life of grocery products so that they can be sold for longer periods. The caution is that some preservatives may have deleterious effects because they are artificial."},
        {t:"key", label:"Major topics of nutritional pathology", items:[
          "**Childhood malnutrition**",
          "**Eating disorders**, anorexia and bulimia",
          "**Vitamin and mineral deficiencies**",
          "**Obesity and diet-related diseases**"
        ]}
      ]
    },
    {
      id: "m9.2-s2",
      title: "II. Dietary Insufficiency",
      blocks: [
        {t:"prose", text:"Before naming what goes wrong, the trans sets out what a diet must supply. A **proper diet** is not simply enough food; it is enough of each kind of nutrient."},
        {t:"key", label:"Requirements of a proper diet", items:[
          "**Adequate energy** from carbohydrates, fats, and proteins",
          "**Essential amino acids and fatty acids**",
          "**Vitamins and minerals**"
        ]},
        {t:"prose", text:"The lecturer emphasises the importance of having an adequate amount of food, not only in terms of quantity but also in terms of the different components that make up your diet, and points to the familiar Filipino teaching of **Go, Grow, and Glow foods**. Ideally there is an appropriate distribution of carbohydrates, proteins, fats, and micronutrients, including essential vitamins and minerals. Amino acids are the building blocks of proteins, which is why essential amino acids and essential fatty acids are called out separately."},
        {t:"table", title:"Table · Primary against secondary malnutrition", caption:"The two types named in the trans, separated by where the failure lies.", head:["Type","Where the failure lies","Examples"], rows:[
          ["**Primary malnutrition**","Missing nutrients in diet, that is a **lack of intake**. The primary sources are depleted","Poverty, famine, a diet lacking a nutrient class"],
          ["**Secondary malnutrition**","Malabsorption, poor utilization, excessive loss, or increased demand. The underlying cause is that you are taking it, but your body is not absorbing it","**IBS**, **Crohn disease**, **pernicious anemia**"]
        ]},
        {t:"table", title:"Table · Common causes of dietary insufficiency", caption:"Each cause with the mechanism the trans gives for it.", head:["Cause","How it produces insufficiency"], rows:[
          ["**Poverty**","Socioeconomic status, **lack of access to food, drought, war**"],
          ["**Illness**","**Increased metabolic demands**, for example **cancer** and **AIDS**"],
          ["**Chronic alcoholism**","**Vitamin deficiencies**, especially **thiamine, pyridoxine, folate, and vitamin A**"],
          ["**Ignorance or dietary neglect**","Lack of supplementation in infants and pregnant women"],
          ["**Self-imposed restriction**","**Anorexia nervosa and bulimia**, driven by body image"],
          ["**Other causes**","**GI diseases, malabsorption, drugs, inadequate parenteral nutrition**"]
        ]},
        {t:"note", label:"Two examples from the discussion", text:"On war, the lecturer cites **Gaza**, where people do not have adequate access to nutritious food because of the ongoing conflict and restrictions affecting food access, as an example of **nutritional insufficiency resulting from war**. On ignorance, the lecturer notes that social media, where people are often told to drink this or drink that, can also be a source of dietary insufficiency, especially when the information being promoted is not evidence-based."}
      ]
    },
    {
      id: "m9.2-s3",
      title: "III. Severe Acute Malnutrition",
      blocks: [
        {t:"prose", text:"**Severe acute malnutrition**, abbreviated **SAM**, is defined jointly by UNICEF, the WHO, and the World Bank as a life-threatening wasting disorder from poor nutrient intake and/or recurrent illness. The trans is explicit that **severe acute malnutrition mainly affects pediatric patients** and that **there are two types: kwashiorkor and marasmus**."},
        {t:"key", label:"Impact of severe acute malnutrition", items:[
          "**Weak immunity**, which increases **infection risk and mortality**",
          "**Growth failure and developmental delay**"
        ]},
        {t:"table", title:"Table · Global burden of severe acute malnutrition, 2022", caption:"The figures given in the trans.", head:["Measure","Figure"], rows:[
          ["Children under 5 years wasted","`45 million`, that is `6.8%`"],
          ["Children with severe wasting","`13.6 million`, that is `2.1%`"],
          ["Where the cases are","**75% of cases in Asia** and **22% in Africa**"],
          ["Related condition","20% of children suffer stunting due to chronic malnutrition"]
        ]},
        {t:"table", title:"Table · Diagnostic criteria for severe acute malnutrition", caption:"Any one of these establishes the diagnosis.", head:["Criterion","Threshold"], rows:[
          ["**Mid-upper arm circumference**","**Under 115 mm**"],
          ["**Weight-for-height**","**Below minus 3 standard deviations**, read off the pediatric chart"],
          ["**Bilateral pitting edema**","Present in the **lower limbs**"]
        ]},
        {t:"key", label:"Clinical assessment", items:[
          "**Decreased stored fat**, measured by **skin fold**",
          "**Decreased muscle mass**, measured by **midarm circumference**",
          "**Decreased serum proteins**, namely **albumin and transferrin**"
        ]},
        {t:"key", label:"The two protein compartments", items:[
          "**Somatic**: **skeletal muscle proteins**",
          "**Visceral**: **organ proteins, mainly liver**"
        ]},
        {t:"prose", text:"The distinction between the two compartments is the hinge of the whole topic, because **marasmus depletes the somatic compartment** while **kwashiorkor depletes the visceral compartment**. The trans also adds a **microbiome factor**: altered gut flora may affect nutrient absorption and recovery."}
      ]
    },
    {
      id: "m9.2-s4",
      title: "IV. Marasmus",
      blocks: [
        {t:"prose", text:"**Marasmus** is caused by severe caloric deficiency affecting somatic protein stores. The diagnostic marker given is weight under 60% of normal for sex, height, and age."},
        {t:"figure", slot:"m9.2-f1", label:"Figure No. 1", caption:"Marasmus.", describes:"A young child with marasmus. The face is gaunt with prominent cheekbones and large staring eyes, the ribs and clavicles stand out through the skin of the chest, and the limbs are thin with almost no subcutaneous fat or muscle bulk. The head looks disproportionately large for the wasted body."},
        {t:"key", label:"Features of marasmus", items:[
          "Growth retardation, muscle wasting, loss of subcutaneous fat",
          "**Normal or mildly low serum albumin**",
          "**Old man facies**, that is a **large head with thin limbs**",
          "Low leptin leading to increased cortisol, then lipolysis",
          "**Anemia, vitamin deficiencies, T-cell immune defects**"
        ]},
        {t:"prose", text:"The leptin to cortisol step deserves unpacking, and the trans does unpack it. The fall in leptin is read by the body as starvation, and the response is an adaptive response of the body to increase stress response. The lecturer puts it plainly: if the body does not have increased caloric intake, the body will try to compensate using cortisol, produced in the adrenal glands, causing lipolysis. The fat that is visibly lost in marasmus is therefore not simply unreplaced; it is actively broken down."},
        {t:"prose", text:"The complication that matters most is **susceptibility to infections**, which follows from the **T-cell immune defects** listed above."}
      ]
    },
    {
      id: "m9.2-s5",
      title: "V. Kwashiorkor",
      blocks: [
        {t:"prose", text:"Kwashiorkor is caused by protein deficiency greater than total calorie loss. The classical setting given is **as a result of weaning**."},
        {t:"prose", text:"The trans explains the weaning scenario in full. When there are two successive pediatric patients, the elder pediatric patient has to get rid of breastfeeding because of the introduction of the second pediatric patient. The consequence is that the intake of the elder pediatric patient is sometimes, if not compensated with bottle feeding, decreased, depleting their source of protein. Alongside the lack of protein intake, limited resources within a family is an underlying socioeconomic cause of kwashiorkor."},
        {t:"figure", slot:"m9.2-f2", label:"Figure No. 2", caption:"Kwashiorkor.", describes:"A child with kwashiorkor standing outdoors. The abdomen is distended and protuberant from edema and an enlarged fatty liver, while the limbs are comparatively well covered, since subcutaneous fat and muscle are relatively spared. The face and legs are swollen, and the hair looks sparse and pale compared with normal."},
        {t:"key", label:"Features of kwashiorkor", items:[
          "**Edema from hypoalbuminemia**",
          "Skin: **flaky paint lesions**. Hair: **color loss and fine texture**",
          "**Fatty liver, apathy, loss of appetite**",
          "**Subcutaneous fat and muscle relatively spared**"
        ]},
        {t:"prose", text:"The edema is explained mechanistically in the trans as **an imbalance between oncotic and hydrostatic pressure**, in which hydrostatic pressure surpasses oncotic pressure, leading to edema. Albumin is the main contributor to plasma oncotic pressure, so when the visceral protein compartment is depleted, fluid is no longer held inside the capillary and moves into the interstitium."},
        {t:"ai", title:"See AI explanation", items:[
          {t:"p", text:"The trans gives the oncotic against hydrostatic imbalance in one line. The sequence below is the standard Starling explanation behind it, added for clarity; the facts above are from the trans."},
          {t:"h", text:"Why protein lack, and not calorie lack, makes a child swell"},
          {t:"p", text:"The liver makes albumin from dietary amino acids. In kwashiorkor the child may still take in enough calories, so insulin stays relatively high and fat is not mobilised, but the amino acid supply fails and the liver cannot keep albumin up."},
          {t:"p", text:"Plasma albumin generates most of the capillary oncotic pressure, the inward pull that opposes the outward push of hydrostatic pressure. Lower the albumin and that inward pull falls."},
          {t:"p", text:"Hydrostatic pressure is then unopposed, filtration exceeds reabsorption along the whole capillary, and fluid collects in the interstitium. Gravity makes this show first in the lower limbs as bilateral pitting edema, which is why that sign is one of the diagnostic criteria for severe acute malnutrition."},
          {t:"p", text:"In marasmus, by contrast, the deficit is total calories. Insulin falls, cortisol rises, fat and muscle are broken down for fuel, and because protein synthesis is driven by the amino acids released from muscle, albumin stays normal or only mildly low. That is why the marasmic child is wasted but not edematous."}
        ]},
        {t:"prose", text:"The trans closes the topic with the point that makes kwashiorkor easy to miss. Sometimes patients with kwashiorkor achieve their total caloric intake, but the protein intake is lacking, as in **a carbohydrate-rich diet**, the examples given being **rice** and **kamoteng kahoy**, that is cassava. They can achieve their caloric intake but not the protein intake."},
        {t:"figure", slot:"m9.2-f3", label:"Figure No. 3", caption:"Ten differences between kwashiorkor and marasmus.", describes:"A comparison chart with a kwashiorkor child drawn on the left and a marasmus child on the right, and a ten-row table between them. The kwashiorkor child is labelled with a protuberant belly, an itchy rash, kerosis and poor wound healing. The marasmus child is labelled with prominent bones and a decrease in subcutaneous fat. The table rows contrast the two conditions point by point."},
        {t:"table", title:"Table · Kwashiorkor against marasmus, from Figure No. 3", caption:"The ten contrasts set out in the figure, typed out so they can be read and searched.", head:["Point","Kwashiorkor","Marasmus"], rows:[
          ["Diet at fault","Develops in children whose diets are **deficient in protein**","Due to **deficiency of proteins and calories**"],
          ["Age","Occurs in children between 6 months and 3 years of age","Common in infants **under 1 year of age**"],
          ["Subcutaneous fat","**Preserved**","**Not preserved**"],
          ["Edema","**Present**","**Absent**"],
          ["Liver","**Enlarged fatty liver**","**No fatty liver**"],
          ["Ribs","**Not very prominent**","**Become very prominent**"],
          ["Mental state","**Lethargic**","**Alert and irritable**"],
          ["Muscle wasting","**Mild or absent**","**Severe muscle wasting**"],
          ["Appetite","**Poor appetite**","**Voracious feeder**"],
          ["What the patient needs","Needs **adequate amounts of proteins**","Needs **adequate amounts of proteins, fats, and carbohydrates**"]
        ], fromFig:"m9.2-f3"}
      ]
    },
    {
      id: "m9.2-s6",
      title: "VI. Malnutrition in Developed Settings",
      blocks: [
        {t:"prose", text:"Malnutrition is not confined to low-resource settings. In developed settings it is common in elderly, chronically ill, and bedridden patients, and also in **Alzheimer, Parkinson, and dementia patients**. The trans explains why: their feeding is not enough for their caloric needs, especially protein."},
        {t:"prose", text:"The **signs** are the same two that define the field: loss of fat and muscle, and edema."},
        {t:"table", title:"Table · The two pathways to malnutrition in developed settings", caption:"The trans separates a supply problem from a consumption problem.", head:["Pathway","Mechanism","Typical setting"], rows:[
          ["**Energy or nutrient deficiency**","**Poor intake or absorption**","Bedridden and demented patients who are simply not fed enough"],
          ["**Inflammation-driven malnutrition**","**Cytokine-induced catabolism**","**Cancer, COPD, IBD**"]
        ]},
        {t:"prose", text:"The second pathway is the one students tend to underrate. As the trans puts it, **food intake is catabolized due to inflammations**, so it is **wasted**. The patient may be eating, and still losing tissue, because the cytokines of chronic illness are driving breakdown faster than intake can replace it. The usual laboratory face of this is **anemia of chronic diseases**, seen for example in **CKD** and **cancer**."}
      ]
    },
    {
      id: "m9.2-s7",
      title: "VII. Anorexia Nervosa",
      blocks: [
        {t:"prose", text:"**Anorexia nervosa** is severe restriction of food intake leading to significant weight loss. The trans describes the central disturbance as **an imbalance in the perception**, and puts it in the patient's own frame: iniisip niya na mataba siya kahit payat siya, that is, the patient believes they are fat although they are thin."},
        {t:"figure", slot:"m9.2-f4", label:"Figure No. 4", caption:"A female patient with anorexia nervosa.", describes:"A clinical photograph of a young woman with anorexia nervosa lying on a bed. The body is severely emaciated, with the outline of the ribs, pelvis and long bones visible beneath the skin and almost no subcutaneous fat remaining."},
        {t:"key", label:"Epidemiology", items:[
          "**Highest mortality of any psychiatric disorder**",
          "Mainly affects young females preoccupied with body image",
          "**Males are also affected**"
        ]},
        {t:"prose", text:"On **pathogenesis** the trans is honest about the limits of knowledge: the cause is **unknown**, though **altered serotonin metabolism may contribute**."},
        {t:"table", title:"Table · Clinical features of anorexia nervosa", caption:"By system, with the mechanism where the trans gives one.", head:["System","Feature","Mechanism"], rows:[
          ["General","**Similar to severe acute malnutrition**","Sustained caloric restriction"],
          ["**Endocrine**","**Amenorrhea**","Decreased GnRH leading to decreased LH and FSH, the result of hormonal imbalances"],
          ["**Metabolic**","Cold intolerance, bradycardia, constipation, dry and scaly skin","Adaptive slowing of metabolism"],
          ["**Skeletal**","**Decreased bone density**","**Estrogen deficiency** producing an osteoporosis-like picture"],
          ["**Hematologic**","**Anemia, lymphopenia, hypoalbuminemia**, and **gelatinous bone marrow transformation**, which is **pathognomonic**","Marrow fat is replaced by a gelatinous ground substance"]
        ]},
        {t:"note", label:"The complication that kills", text:"The **major complication** is hypokalemia leading to cardiac arrhythmia and sudden death. The trans gives the reason in one line: potassium is needed for heart contraction."}
      ]
    },
    {
      id: "m9.2-s8",
      title: "VIII. Bulimia",
      blocks: [
        {t:"prose", text:"**Bulimia** is recurrent binge eating followed by purging, the methods named being **vomiting, laxatives, and diuretics**."},
        {t:"key", label:"Epidemiology", items:[
          "**More common than anorexia nervosa**",
          "Occurs in **1 to 2% of females** and **0.1% of males**",
          "Usual onset at **about 20 years old**"
        ]},
        {t:"key", label:"Clinical and laboratory findings", items:[
          "**Menstrual irregularities are common**, but **amenorrhea occurs in under 50%**",
          "Weight and gonadotropin levels are usually near normal"
        ]},
        {t:"prose", text:"The near-normal weight is exactly what makes bulimia harder to spot than anorexia nervosa, and it is why the complications, rather than the appearance, carry the diagnosis. The trans lists **electrolyte imbalance**, specifically **hypokalemia leading to arrhythmias and sudden death**, and a **pulmonary** complication, which in this setting is aspiration from repeated vomiting."},
        {t:"table", title:"Table · Anorexia nervosa against bulimia", caption:"The two eating disorders contrasted on the points the trans gives.", head:["Point","Anorexia nervosa","Bulimia"], rows:[
          ["Core behavior","**Severe restriction of food intake**","**Recurrent binge eating followed by purging**"],
          ["Frequency","Less common","**More common than anorexia nervosa**"],
          ["Prevalence","Mainly young females, males also affected","1 to 2% of females, 0.1% of males, at about 20 years old"],
          ["Weight","**Significant weight loss**","**Usually near normal**"],
          ["Menses","**Amenorrhea** from decreased GnRH","**Irregularities common, amenorrhea in under 50%**"],
          ["Marrow","**Gelatinous transformation, pathognomonic**","Not a feature"],
          ["Shared fatal complication","**Hypokalemia leading to arrhythmia and sudden death**","**Hypokalemia leading to arrhythmia and sudden death**"]
        ]}
      ]
    }
    ,
    {
      id: "m9.2-s9",
      title: "IX. Vitamins: General Classification",
      blocks: [
        {t:"prose", text:"There are **13 essential vitamins for health**. The first division is by solubility, and it is not a filing convenience: solubility decides how a vitamin is absorbed, whether it can be stored, and therefore how fast a deficiency appears and how easily a toxicity develops."},
        {t:"table", title:"Table · Fat-soluble against water-soluble vitamins", caption:"The classification and the key differences given in the trans.", head:["Point","Fat-soluble","Water-soluble"], rows:[
          ["Members","**A, D, E, K**","**All others**, the **B-complex** and **C**"],
          ["Storage and absorption","Stored easily but poorly absorbed in fat metabolism problems","**Less storage, so they require regular intake**"],
          ["Deficiency onset","Slower, because body stores buffer intake","Faster, because there is little reserve"],
          ["Toxicity risk","Higher, because excess accumulates","Lower, because excess is excreted"]
        ]},
        {t:"table", title:"Table · Endogenous synthesis", caption:"Three vitamins the body can make, and from what.", head:["Vitamin","Source of endogenous synthesis"], rows:[
          ["**Vitamin D**","**From precursor steroids**"],
          ["**Vitamin K and biotin**","**By intestinal microflora**"],
          ["**Niacin**","**From tryptophan**"]
        ]},
        {t:"note", label:"Do not over-read endogenous synthesis", text:"The trans states plainly that dietary supply is still essential despite endogenous synthesis. The body's own production supplements, it does not replace, the diet."},
        {t:"key", label:"Types of vitamin deficiency", items:[
          "**Primary**: **inadequate intake**",
          "**Secondary**: **impaired absorption**"
        ]},
        {t:"key", label:"Common features of vitamin deficiency", items:[
          "**Single deficiencies are rare**",
          "**Often associated with severe acute malnutrition**"
        ]},
        {t:"figure", slot:"m9.2-f5", label:"Figure No. 5", caption:"Vitamins: major functions and deficiency syndromes.", describes:"A reference table from the textbook listing every vitamin in two blocks, fat-soluble then water-soluble, with a column for its major functions and a column for its deficiency syndromes. Fat-soluble entries run A, D, E, K; water-soluble entries run thiamine, riboflavin, niacin, pyridoxine, B12, vitamin C, folate, pantothenic acid, and biotin."},
        {t:"table", title:"Table · Vitamins, functions, and deficiency syndromes, from Figure No. 5", caption:"The textbook table typed out in full so it can be read and searched.", head:["Vitamin","Major functions","Deficiency syndrome"], rows:[
          ["**Vitamin A**","A component of visual pigment. Maintenance of specialized epithelia. Maintenance of resistance to infection","Night blindness, xerophthalmia, blindness. Squamous metaplasia. Vulnerability to infection, particularly measles"],
          ["**Vitamin D**","Facilitates intestinal absorption of calcium and phosphorus and mineralization of bone","**Rickets in children. Osteomalacia in adults**"],
          ["**Vitamin E**","Major antioxidant; scavenges free radicals","**Spinocerebellar degeneration, hemolytic anemia in premature infants**"],
          ["**Vitamin K**","Cofactor in hepatic carboxylation of procoagulants, factors II, VII, IX, and X, and protein C and protein S","**Bleeding diathesis**"],
          ["**Vitamin B1, thiamine**","As pyrophosphate, is coenzyme in decarboxylation reactions","Dry and wet beriberi, Wernicke syndrome, Korsakoff syndrome"],
          ["**Vitamin B2, riboflavin**","Converted to coenzymes flavin mononucleotide and flavin adenine dinucleotide, cofactors for many enzymes in intermediary metabolism","**Cheilosis, stomatitis, glossitis, dermatitis, corneal vascularization**"],
          ["**Niacin**","Incorporated into nicotinamide adenine dinucleotide, NAD, and NAD phosphate; involved in a variety of oxidation-reduction reactions","**Pellagra, the three Ds: dementia, dermatitis, diarrhea**"],
          ["**Vitamin B6, pyridoxine**","Derivatives serve as coenzymes in many intermediary reactions","**Cheilosis, glossitis, dermatitis, peripheral neuropathy**"],
          ["**Vitamin B12**","Required for normal folate metabolism and DNA synthesis. Maintenance of myelination of spinal cord tracts","Combined system disease, megaloblastic anemia and degeneration of posterolateral spinal cord tracts"],
          ["**Vitamin C**","Serves in many redox reactions and hydroxylation of collagen","**Scurvy**"],
          ["**Folate**","Essential for transfer and use of one-carbon units in DNA synthesis","**Megaloblastic anemia, neural tube defects**"],
          ["**Pantothenic acid**","Incorporated in coenzyme A","**No nonexperimental syndrome recognized**"],
          ["**Biotin**","Cofactor in carboxylation reactions","**No clearly defined clinical syndrome**"]
        ], fromFig:"m9.2-f5"}
      ]
    },
    {
      id: "m9.2-s10",
      title: "X. Vitamin A",
      blocks: [
        {t:"key", label:"Functions of vitamin A", items:[
          "**Normal vision**",
          "**Cell growth and differentiation**",
          "**Lipid metabolism**"
        ]},
        {t:"key", label:"Forms of vitamin A", items:[
          "**Retinol**",
          "**Retinal**",
          "**Retinoic acid**, the three collectively called vitamin A"
        ]},
        {t:"table", title:"Table · Sources of vitamin A", caption:"Animal and plant sources differ in the chemical form supplied.", head:["Source","Examples","Form"], rows:[
          ["**Animal**","**Liver, fish, eggs, milk, butter**","Preformed vitamin A"],
          ["**Plant**","**Yellow and green vegetables**","**Carotenoids**, which are provitamins that can be metabolized to vitamin A in the body"]
        ]},
        {t:"key", label:"Storage and absorption", items:[
          "**Fat-soluble**, so it **requires bile and pancreatic enzymes**",
          "**90% stored in liver**, predominantly in **perisinusoidal stellate, Ito, cells**"
        ]},
        {t:"figure", slot:"m9.2-f6", label:"Figure No. 6", caption:"Vitamin A metabolism.", describes:"A vertical flow diagram in five bands. Sources at the top show meats giving retinyl ester, preformed vitamin A, and vegetables giving beta-carotenes, provitamin A. In the intestinal cell band, pancreatic enzymes convert both to retinol and then back to retinyl ester. Transport to liver shows retinyl ester carried in a chylomicron to an apolipoprotein E receptor. In the liver storage band, retinyl ester, retinol and retinol binding protein are shown, with RBP synthesized in liver binding to retinol before release. Transport to tissues shows retinol-RBP travelling and RBP being recycled back. In the target cell band retinol is stored as retinyl ester or oxidized to retinoic acid."},
        {t:"figure", slot:"m9.2-f7", label:"Figure No. 7", caption:"Effects of vitamin A deficiency.", describes:"A two-branch diagram from a central box reading vitamin A deficiency. The left branch, vision changes, runs 11-cis-retinal plus opsin to rhodopsin to dim light, and shows eye photographs of Bitot spots, corneal ulcer and keratomalacia. The right branch, cell differentiation, shows healthy epithelium becoming squamous metaplasia, and urinary tract changes with pelvic keratinization and keratin debris forming stones."},
        {t:"table", title:"Table · How vitamin A works, system by system", caption:"Each function with the consequence of deficiency.", head:["Role","Mechanism","Effect of deficiency"], rows:[
          ["**Vision**","**Retinal forms visual pigments**, **rhodopsin in rods** and **iodopsins in cones**","**Impaired dark adaptation**, that is **night blindness**"],
          ["**Cell differentiation**","**Retinoic acid activates RAR and RXR receptors**, which **regulates epithelial differentiation**","**Squamous metaplasia leading to keratinization**"],
          ["**Metabolic regulation**","**RXR and PPAR interaction**","Disturbed **lipid metabolism and adipogenesis**"],
          ["**Skin and renal**","Maintenance of specialized epithelium","**Skin or cell maturation** failure and **renal consequences**, that is keratin debris and stones"]
        ]},
        {t:"key", label:"Immune function", items:[
          "**Enhances resistance to infections**",
          "Supplementation reduces diarrhea and measles mortality by 15 to 30%"
        ]},
        {t:"table", title:"Table · Therapeutic uses of retinoids", caption:"Where vitamin A derivatives are used as drugs.", head:["Use","Agent or note"], rows:[
          ["**Acne and psoriasis**","Retinoids"],
          ["**Acute promyelocytic leukemia**","**All-trans-retinoic acid**. Note that **APML is vulnerable to DIC**"],
          ["**Neuroblastoma prevention**","**13-cis-retinoic acid**"]
        ]},
        {t:"note", label:"Antioxidant role", text:"**Beta-carotene and retinoids act as photoprotective antioxidants.**"},
        {t:"key", label:"Causes of vitamin A deficiency", items:[
          "**Malnutrition**",
          "**Fat malabsorption**",
          "**Infections**",
          "**Bariatric surgery**",
          "**Chronic mineral oil use**"
        ]},
        {t:"table", title:"Table · Manifestations of vitamin A deficiency", caption:"Grouped by the system affected.", head:["System","Manifestations"], rows:[
          ["**Ocular**","**Night blindness, xerophthalmia, Bitot spots, keratomalacia**"],
          ["**Epithelial**","**Squamous metaplasia, follicular hyperkeratosis**"],
          ["**Immune**","**Increased infection susceptibility**"]
        ]},
        {t:"table", title:"Table · Vitamin A toxicity", caption:"Acute, chronic and teratogenic effects.", head:["Pattern","Features"], rows:[
          ["**Acute**","**Headache, dizziness, vomiting, blurred vision**"],
          ["**Chronic**","**Bone pain, weight loss, pseudotumor cerebri**"],
          ["**Teratogenic**","**Avoid in pregnancy**"]
        ]}
      ]
    },
    {
      id: "m9.2-s11",
      title: "XI. Vitamin D",
      blocks: [
        {t:"prose", text:"The **main function** of vitamin D is that it maintains calcium and phosphate for bone mineralization, metabolism, and neuromuscular function. The trans adds a practical note at the outset: dark skin, limited sun, or fat malabsorption decrease vitamin D production."},
        {t:"table", title:"Table · Deficiency diseases of vitamin D", caption:"The same deficiency gives different diseases by age and severity.", head:["Group","Disease"], rows:[
          ["**Children**","**Rickets**"],
          ["**Adults**","**Osteomalacia**"],
          ["**Severe deficiency**","**Hypocalcemic tetany**"]
        ]},
        {t:"table", title:"Table · Sources of vitamin D", caption:"Endogenous synthesis and dietary supply.", head:["Source","Detail"], rows:[
          ["**Endogenous**","Skin synthesis from 7-dehydrocholesterol via UVB at 290 to 315 nm. The trans stresses that **it is important to have sun exposure**"],
          ["**Dietary**","**Deep sea fish, plants as ergosterol, grains**"]
        ]},
        {t:"prose", text:"The lecturer gives the chain in shorthand: **UV lights produce 7-dehydrocholesterol**, which has a **role in the liver as hydroxycholecalciferol**, and the active form is produced in the kidney as dihydroxycholecalciferol. The formal version of that same chain follows."},
        {t:"flow", title:"Metabolism of vitamin D", nodes:[
          {t:"Skin", sub:"**7-dehydrocholesterol to cholecalciferol**"},
          {t:"Gut", sub:"**Dietary absorption, fat-dependent**"},
          {t:"Transport", sub:"Bound to D-binding protein, DBP, to the liver"},
          {t:"Liver", sub:"**25-hydroxylation to 25(OH)D**"},
          {t:"Kidney", sub:"**1-alpha-hydroxylation to 1,25(OH)2D**, the active form"}
        ]},
        {t:"key", label:"Regulators of 1-alpha-hydroxylase", items:[
          "**Increased PTH**",
          "**Hypocalcemia**",
          "**Hypophosphatemia**",
          "**Decreased 1,25(OH)2D and FGF-23**"
        ]},
        {t:"figure", slot:"m9.2-f8", label:"Figure No. 8", caption:"Metabolism of vitamin D.", describes:"A whole-body diagram. At the top, solar UVB radiation acting on skin converts 7-dehydrocholesterol through pre-D3 and heat to vitamin D3, while dietary sources of vitamin D2 and D3 enter via chylomicrons and the lymphatic system. Both reach the circulation bound to DBP. The liver performs 25-hydroxylation to 25(OH)D, and the kidney performs 1-alpha-hydroxylation to 1,25(OH)2D under the control of PTH from the parathyroid glands. The lower half shows the active form acting on bone, where RANKL and RANK drive preosteoclast to mature osteoclast and calcium release, and on intestine, where calcium and phosphorus are absorbed. Three output boxes read bone mineralization, metabolic functions, and neuromuscular functions."},
        {t:"note", label:"How to read Figure No. 8", text:"The trans gives its own reading of the lower half. In the lower part of the illustration, the effects of the active form can be seen. It affects the bones and the GI tract. The left side of the diagram shows the effects on the bones, leading to bone formation and mineralization via the activation of the osteoblasts through the RANKL pathway. The right side shows the activation of the GI tract to absorb calcium and phosphate, which are needed for the mineralization of the bone matrix."},
        {t:"table", title:"Table · Physiologic functions of vitamin D", caption:"Calcium handling first, then the wider roles.", head:["Function","Mechanism"], rows:[
          ["**Increased intestinal calcium absorption**","**Via TRPV6 activation**"],
          ["**Increased renal calcium absorption**","**Via TRPV5**"],
          ["**Calcium release from bone**","Works with PTH to enhance RANKL, giving **osteoclast activation** and **increased serum calcium**"],
          ["**Bone mineralization**","**Promotes it via osteocalcin synthesis**"],
          ["**Gene regulation**","**Binds nuclear VDR**, and **with RXR** regulates transcription"],
          ["**Non-genomic actions**","Activates protein kinase C, which opens calcium channels"],
          ["**Other**","**Modulates immunity and cell proliferation**"]
        ]},
        {t:"table", title:"Table · Vitamin D deficiency and toxicity", caption:"Threshold, causes, results and risk groups.", head:["Item","Detail"], rows:[
          ["**Deficiency threshold**","**Under 20 ng/mL of 25(OH)D**"],
          ["**Causes**","**Poor sunlight, low intake, malabsorption, renal disorders**"],
          ["**Results**","**Rickets, osteomalacia, hypophosphatemia, bone deformities**"],
          ["**Risk groups**","**Veiled females, frequent pregnancies, elderly**, for example bedridden patients with poor vitamin D intake and low sunlight exposure. The lecturer adds workers in the North and South Pole, who go without sunlight exposure"],
          ["**Non-skeletal effects**","**Immune modulation** through macrophages and TLR activation; granulomatous disease with possible hypercalcemia"],
          ["**Toxicity**","Excess intake gives hypercalcemia, bone pain, and soft tissue calcification of the kidney. Severe cases give metastatic calcification, at rodenticide-level toxicity {HL}"],
          ["**What cannot cause toxicity**","**Sunlight cannot cause toxicity**"]
        ]},
        {t:"figure", slot:"m9.2-f9", label:"Figure No. 9", caption:"Histological features of rickets.", describes:"Paired histology panels of the costochondral junction. Panel A shows the normal junction in a young child with orderly palisades of cartilage and a regular transition from cartilage to new bone. Panel B shows a rachitic junction in which the cartilage palisades are lost, with darker well-formed bone trabeculae alongside paler trabeculae of uncalcified osteoid, and an irregular disordered interface."},
        {t:"prose", text:"The trans reads the two panels out. Letter A illustrates the normal costochondral junction of a young child illustrating formation of cartilage palisades and orderly transition from cartilage to new bone. Letter B shows the detail of a rachitic costochondral junction in which the palisades of cartilage are lost. Darker trabeculae are well-formed bone; paler trabeculae consist of uncalcified osteoid."},
        {t:"key", label:"What the rachitic junction shows", items:[
          "**Lack of mineralization**",
          "Because of the abnormal maturation of the bone, blood vessels can go to the apposition area, as illustrated in letter B",
          "There is loss of polarity of the chondrocytes which undergo mineralization"
        ]},
        {t:"note", label:"Recall", text:"The lecturer asks the class to recall the two types of bone formation: endochondral and direct acquisition, that is intramembranous, and notes that the example shows bone formation in the long bones."}
      ]
    }
    ,
    {
      id: "m9.2-s12",
      title: "XII. Vitamin C, Ascorbic Acid",
      blocks: [
        {t:"prose", text:"**Deficiency of vitamin C causes scurvy.** The presentation splits by age: **in children, bone disease**, and in adults, hemorrhage and poor wound healing. The reason both arms trace to one molecule is given in the trans itself: **vitamin C is needed for collagen synthesis**."},
        {t:"note", label:"History", text:"The trans gives the classic story: **limeys**, the nickname for British sailors given lime juice to prevent scurvy."},
        {t:"key", label:"Sources", items:[
          "**Cannot be synthesized by humans**, so it is **obtained from diet**",
          "**Found in fruits, vegetables, milk, liver, fish**",
          "Dietary adequacy is met by all but the most restricted diets"
        ]},
        {t:"table", title:"Table · Functions of vitamin C", caption:"Three roles, with the step each one serves.", head:["Function","How vitamin C serves it"], rows:[
          ["**Collagen synthesis**","Cofactor for prolyl and lysyl hydroxylases in procollagen hydroxylation. Defective hydroxylation gives unstable collagen, then weak vessels and tissues"],
          ["**Neurotransmitter synthesis**","**Needed for hydroxylation of dopamine to norepinephrine**"],
          ["**Antioxidant role**","May protect against reactive oxygen species and **supports immune function**, with **limited clinical proof**"]
        ]},
        {t:"note", label:"A line in the trans to read carefully", text:"Under collagen synthesis the trans also carries the line calcium as the secondary neurotransmitter in cellular signaling. This belongs to signalling in general rather than to vitamin C's own hydroxylase role, and is kept here as the trans has it."},
        {t:"table", title:"Table · Vitamin C deficiency", caption:"Causes and clinical features.", head:["Item","Detail"], rows:[
          ["**Causes**","Poor diet, elderly, alcohol use disorder, living alone, dialysis, food faddism from social media, unsupplemented infant formula"],
          ["**Fragile blood vessels**","**Petechiae, ecchymoses, gum bleeding**"],
          ["**Wound healing**","**Impaired**"],
          ["**Bone**","Bone disease in growing children from defective osteoid formation"],
          ["**Blood**","Anemia due to chronic bleeding and poor iron absorption"]
        ]},
        {t:"prose", text:"The trans notes that scurvy is seen in alcoholic patients because of poor vitamin C intake, and that prevention is a balanced diet rich in fruits and vegetables."},
        {t:"figure", slot:"m9.2-f10", label:"Figure No. 10", caption:"Causes and consequences of impaired collagen formation due to vitamin C deficiency.", describes:"A flow diagram beginning with a vitamin C deficiency box feeding into a fibroblast. Inside the fibroblast, preprocollagen passes to proline hydroxylase and lysine hydroxylase, giving defective procollagen and a defective triple helix, which undergoes enzymatic degradation. Secreted abnormal collagen lacking tensile strength leads to a central box reading impaired collagen formation. From there, poor vessel support results in a bleeding tendency in gums, skin, periosteum and joints, and other effects show osteoblasts, an osteoid matrix and osteocytes with impaired osteoid synthesis giving osteopenia and bone fracture, and impaired wound healing."},
        {t:"table", title:"Table · Vitamin C excess", caption:"Why toxicity is rare, and what happens when it occurs.", head:["Item","Detail"], rows:[
          ["**Why excess is rare**","It is water-soluble, so you tend to excrete it in the urine. The reason for low toxicity is **poor absorption and rapid urinary excretion**"],
          ["**Megadoses for the common cold**","**Not proven** to prevent or cure it"],
          ["**Large-dose trials**","Randomized clinical trials of large doses of vitamin C have failed to identify any protective effect against cancer development, cardiovascular disease, or cataracts and macular degeneration {BK}"],
          ["**Rare outcomes of excess**","Increased absorption leading to iron overload; hemolytic anemia in individuals with G6PD deficiency; **calcium oxalate kidney stones**"]
        ]}
      ]
    },
    {
      id: "m9.2-s13",
      title: "XIII. Obesity: Definition and Epidemiology",
      blocks: [
        {t:"prose", text:"**Obesity** is defined as **excess body fat accumulation that impairs health**. The definition is worth reading slowly, because it is not framed by weight but by fat and by harm."},
        {t:"table", title:"Table · Body mass index categories", caption:"BMI equals weight in kilograms divided by height in metres squared.", head:["Category","BMI"], rows:[
          ["**Normal**","**18.5 to 25 kg/m2**"],
          ["**Overweight**","**25 to 30 kg/m2**"],
          ["**Obese**","**Over 30 kg/m2**"]
        ]},
        {t:"table", title:"Table · Epidemiology of obesity", caption:"The figures given in the trans.", head:["Measure","Figure"], rows:[
          ["**Global prevalence in 2023**","**39% of the population**"],
          ["**Projection**","**51% by 2035**"],
          ["**United States in 2020**","**41.9% of adults and 20% of children**"],
          ["**Public health impact**","**4.3 trillion dollars in annual global cost**"]
        ]}
      ]
    },
    {
      id: "m9.2-s14",
      title: "XIV. Pathogenesis of Obesity",
      blocks: [
        {t:"prose", text:"The **etiology** is **genetic, environmental, and behavioral factors**, and the **pathophysiology** is stated in one phrase that organises the whole section: obesity is **a disorder of energy homeostasis**."},
        {t:"prose", text:"That homeostasis is **controlled by the hypothalamic lipostat**. The **lipostat** is the hypothalamic system that senses how much energy is stored in the body and adjusts intake and expenditure to hold that store steady. It receives **afferent signals**, processes them centrally, and sends **efferent output**."},
        {t:"key", label:"Afferent signals to the lipostat", items:[
          "**Leptin**",
          "**Insulin**",
          "**Ghrelin**",
          "**GLP-1**",
          "**PYY**"
        ]},
        {t:"table", title:"Table · Central processing in the arcuate nucleus", caption:"Two opposing neuron populations, with opposite outputs.", head:["Neurons","Effect"], rows:[
          ["**POMC and CART neurons**","**Decreased food intake, increased energy expenditure**"],
          ["Neuropeptide Y, NPY, and agouti related peptide, AgRP, neurons","**Increased food intake, decreased energy expenditure**"]
        ]},
        {t:"prose", text:"The **efferent output** runs along **catabolic against anabolic pathways**. The trans glosses this simply: **catabolic is breakdown, anabolic is build-up**, and **they oppose each other**. Both have **external stimulators: leptin, insulin, ghrelin, GLP-1, PYY**, and it depends which is activated and the other one is deactivated as a result of the inputs from the stimulators."},
        {t:"table", title:"Table · Leptin", caption:"The adipose signal of energy sufficiency.", head:["Point","Detail"], rows:[
          ["**Source**","**Secreted by fat cells**"],
          ["**Signal carried**","**Energy sufficiency**"],
          ["**Central action**","**Stimulates POMC and CART**, and **inhibits NPY and AgRP**"],
          ["**Net effect**","**Less food intake and more energy expenditure**"],
          ["**In obesity**","**Leptin resistance, causing impaired appetite suppression**"]
        ]},
        {t:"ai", title:"See AI explanation", items:[
          {t:"p", text:"The trans states that leptin resistance occurs in obesity. The reasoning below fills in why a hormone that should prevent obesity does not; the facts above are from the trans."},
          {t:"h", text:"Why more leptin does not mean less eating"},
          {t:"p", text:"Leptin is made in proportion to fat mass, so a person with more adipose tissue has higher circulating leptin, not lower. If the signal worked normally, that high level would suppress appetite and raise expenditure until fat mass fell."},
          {t:"p", text:"In obesity the hypothalamus responds poorly to that signal. Chronic high leptin downregulates its own receptor signalling, and transport of leptin across the blood-brain barrier becomes saturated, so the brain senses less than the blood contains."},
          {t:"p", text:"The hypothalamus therefore reads a state of energy deficiency even while stores are large. NPY and AgRP neurons stay active, POMC and CART neurons stay quiet, and the lipostat defends the higher weight as if it were the correct set point."},
          {t:"p", text:"This is also why giving leptin does not treat common obesity, and why drugs that act on a different afferent arm, such as the GLP-1 agonists named in the trans, succeed where leptin does not."}
        ]},
        {t:"figure", slot:"m9.2-f11", label:"Figure No. 11", caption:"Energy balance regulatory circuitry.", describes:"A large circuit diagram. The afferent system along the bottom shows fat releasing leptin, the pancreas releasing insulin, intestines releasing PYY and GLP-1, K cells releasing GIP, and the stomach's parietal cells releasing ghrelin. These feed upward into central processing in the arcuate nucleus, where first order POMC and CART neurons and NPY and AgRP neurons act through MC4 and Y1 and Y5 receptors on second order neurons, with endocrine, autonomic and behavioral outputs. The efferent system on the right shows energy expenditure and food intake as the two arms of energy balance, illustrated by a running figure and a plate of food."},
        {t:"table", title:"Table · Gut hormones", caption:"The trans notes these are used clinically in obesity and diabetes.", head:["Hormone","Effect"], rows:[
          ["**Ghrelin**","**Increases appetite**"],
          ["**PYY, GLP-1, GIP**","**Decrease appetite and increase insulin**"],
          ["**GLP-1 agonists**","Decrease weight and increase insulin sensitivity. Example: Ozempic, which stimulates the GLP-1 pathway"]
        ]},
        {t:"prose", text:"The trans frames these hormones practically: these are used by clinicians and drug manufacturers for the treatment and management of obesity and diabetes."},
        {t:"table", title:"Table · Adiponectin and adipose tissue", caption:"The other adipose signal, and the tissue itself.", head:["Item","Detail"], rows:[
          ["**Adiponectin**","The **fat burning molecule**. It gives increased fatty acid oxidation and decreased glucose production. It is low in obesity, giving insulin resistance and inflammation"],
          ["**White adipose tissue**","**Energy storage**"],
          ["**Brown adipose tissue**","**Thermogenesis**"],
          ["**Secretory role**","Adipose tissue secretes cytokines, TNF and IL-6, giving chronic inflammation"]
        ]}
      ]
    },
    {
      id: "m9.2-s15",
      title: "XV. Clinical Consequences of Obesity",
      blocks: [
        {t:"prose", text:"**Metabolic syndrome** is described in the trans as the cluster of central obesity, insulin resistance, dyslipidemia, and inflammation."},
        {t:"key", label:"Major associations of metabolic syndrome", items:[
          "**Type 2 diabetes**",
          "**CVD**, cardiovascular disease",
          "**NAFLD**, non-alcoholic fatty liver disease",
          "**Cholelithiasis**",
          "**OSA**, obstructive sleep apnea",
          "**Osteoarthritis**"
        ]},
        {t:"prose", text:"Underlying all of them is an **inflammatory state**, marked by increased CRP, TNF, and IL-1, which gives **vascular and metabolic injury**."},
        {t:"figure", slot:"m9.2-f12", label:"Figure No. 12", caption:"Central obesity leading to metabolic syndrome and insulin resistance.", describes:"A diagram beginning with a figure showing central obesity. Arrows lead to type 2 diabetes mellitus, to insulin resistance, and to metabolic syndrome, whose box lists increased adiposity, glucose intolerance, hypertension and dyslipidemia. Below, an insulin and sex hormone axis box shows increased peripheral aromatase activity and estrogen bioavailability with decreased SHBG production and ovarian androgen, while an insulin and IGF axis box shows hyperinsulinemia with decreased adiponectin, decreased IGFBP-1 and IGFBP-2, and free IGF-1 acting on IGFR1 on a target cell through the RAS and PI3K and AKT pathways. The two arms converge on growth and differentiation and on increased cell proliferation with decreased apoptosis."},
        {t:"prose", text:"The trans reads this figure out directly. This is an illustration on how central obesity leads to insulin resistance and metabolic syndrome. The **insulin growth factor axis, or IGF-1**, acts as the **mediator**, leading to hyperinsulinemia, then an increase in cell proliferation and a decrease in apoptosis. The lecturer adds that this is also a summary on how obesity is tied up with cancer through the IGF-1 pathway, through **increased cell proliferation** and **decreased apoptosis**."},
        {t:"table", title:"Table · Obesity and cancer", caption:"Which cancers, and by what mechanisms.", head:["Item","Detail"], rows:[
          ["**Cancers at increased risk**","**Breast, colon, endometrial, liver, pancreas, and kidney**"],
          ["**Insulin pathway**","**Hyperinsulinemia increases IGF-1, which increases cell proliferation**"],
          ["**Hormonal pathway**","**Increased estrogen and androgens**"],
          ["**Adiponectin pathway**","Decreased adiponectin, giving decreased apoptosis and increased proliferation"],
          ["**Inflammatory pathway**","**Chronic inflammation leading to carcinogenesis**"]
        ]}
      ]
    }
    ,
    {
      id: "m9.2-s16",
      title: "XVI. Diet and Cancer",
      blocks: [
        {t:"prose", text:"The case that diet matters in cancer begins with geography. Cancer incidence varies widely across geographic regions, up to 100-fold, and **environmental factors, especially diet, influence cancer risk**. The example given is rising colon cancer rates among Japanese migrants to the U.S., a natural experiment in which the genes stay the same and the diet changes."},
        {t:"key", label:"Three diet-related carcinogenesis factors", items:[
          "**Exogenous carcinogens**, from outside sources",
          "**Endogenous carcinogen formation**, within the body",
          "**Lack of protective nutrients**, due to nutrient deficiency"
        ]},
        {t:"table", title:"Table · Exogenous and endogenous dietary carcinogens", caption:"The named examples and the cancers they drive.", head:["Type","Agent","Cancer and mechanism"], rows:[
          ["**Exogenous**","**Aflatoxin**","**Hepatocellular carcinoma**, especially with **hepatitis B**, through a specific mutation in codon 249 of the TP53 gene"],
          ["**Exogenous**","**Food additives, sweeteners, pesticides**","**Debated**, not established"],
          ["**Endogenous**","**Nitrosamines and nitrosamides**","**Gastric cancer.** They are formed from nitrites and nitrates, from preservatives and vegetables, plus amines in the gut, and **may form in the stomach**"]
        ]},
        {t:"key", label:"Colon cancer risk", items:[
          "High fat plus low fiber increases bile acids, which gives bacterial carcinogens",
          "Fiber protects by binding carcinogens, reducing mucosal exposure"
        ]},
        {t:"table", title:"Table · Protective factors, claimed and proven", caption:"The trans is careful to separate the two.", head:["Factor","Status"], rows:[
          ["**Vitamins C and E, beta-carotene, selenium**, as antioxidants","**Unproven benefit, with no proven anticancer effect**"],
          ["**Vitamin D deficiency**","**Linked to colon, prostate, and breast cancers**"]
        ]}
      ]
    },
    {
      id: "m9.2-s17",
      title: "XVII. Diet and Systemic Disease",
      blocks: [
        {t:"table", title:"Table · Diet and non-cancer disease", caption:"Each dietary measure with its claimed effect and the strength of the claim.", head:["Measure","Claimed effect","Strength"], rows:[
          ["**Low sodium intake**","**Helps prevent hypertension**","Accepted. **Where sodium goes, water goes**, so hypertensive patients have somewhat restrictive sodium intake, for prevention"],
          ["**High fiber intake**","**May prevent diverticulosis**","Probable"],
          ["**Caloric restriction**","**Increases lifespan in animal studies**","**Mechanism unclear**"],
          ["**Garlic**","**Claimed to protect against heart disease**","**Unproven**"]
        ]},
        {t:"prose", text:"On **cardiovascular disease**, the trans states that diet composition influences non-cancer disease and works through **atherosclerosis**."},
        {t:"key", label:"Diet and atherosclerosis", items:[
          "High intake of cholesterol and saturated fats increases serum cholesterol",
          "Reducing saturated fats to polyunsaturated fats decreases cholesterol 10 to 15%",
          "Omega-3 fish oils were once thought protective, but meta-analyses show little or no effect"
        ]},
        {t:"note", label:"What atherosclerosis is", text:"The lecturer defines it for the class as a process where you have your plaque in the blood vessels that causes heart attack when it ruptures."},
        {t:"prose", text:"On **primary prevention**, the trans states that dietary modification may prevent coronary artery disease in healthy individuals."},
        {t:"key", label:"Conclusion of the module", items:[
          "No single anti-cancer or life-extending diet is proven",
          "Healthy balanced nutrition and weight control remain the best preventive measures"
        ]}
      ]
    },
    {
      id: "m9.2-s18",
      title: "XVIII. Final Review",
      blocks: [
        {t:"checks", label:"Before the exam", title:"The eight things this module tests", tone:"accent", style:"letters", items:[
          {t:"A · Compartments", sub:"Marasmus empties the somatic compartment, skeletal muscle. Kwashiorkor empties the visceral compartment, liver protein. Every difference between them follows from that one fact"},
          {t:"B · Edema", sub:"Kwashiorkor swells because albumin falls and hydrostatic pressure surpasses oncotic pressure. Marasmus does not swell, because albumin stays normal or only mildly low"},
          {t:"C · The three SAM criteria", sub:"Mid-upper arm circumference under 115 mm, weight-for-height below minus 3 SD, bilateral pitting edema of the lower limbs"},
          {t:"D · The two eating disorders", sub:"Anorexia nervosa has the highest mortality of any psychiatric disorder and the pathognomonic gelatinous marrow. Bulimia is commoner and keeps a near-normal weight. Both kill through hypokalemic arrhythmia"},
          {t:"E · Solubility decides everything", sub:"Fat-soluble A, D, E, K are stored and can reach toxicity. Water-soluble B-complex and C need regular intake and rarely poison"},
          {t:"F · Vitamin A has two arms", sub:"Retinal for vision, giving night blindness when deficient; retinoic acid through RAR and RXR for differentiation, giving squamous metaplasia when deficient"},
          {t:"G · Vitamin D is a two-hydroxylation story", sub:"Skin or diet, then 25-hydroxylation in liver, then 1-alpha-hydroxylation in kidney to the active form. Rickets in children, osteomalacia in adults, tetany when severe"},
          {t:"H · Obesity is a lipostat disorder", sub:"Leptin should restrain intake through POMC and CART. In obesity leptin resistance breaks that restraint, adiponectin falls, cytokines rise, and the IGF-1 axis ties the whole picture to cancer"}
        ]},
        {t:"note", label:"Source notes for this module", text:"Two points about the source are worth recording. First, the trans cites the 11th edition of Robbins, Cotran and Kumar Pathologic Basis of Disease, 2025, while Module 9.1 cited the 10th edition from 2021; both citations are kept as written. Second, the trans's outline carries an empty placeholder line under Malnutrition in Developed Settings, with no content behind it in the body; it is a template artifact and nothing is missing. The trans numbers 12 figures and numbers no tables."}
      ]
    }
  ],
  summary: [
    "Malnutrition is inadequate intake, digestion, or absorption of proteins and calories, giving loss of fat, muscle mass, weight and strength.",
    "The global burden has two extremes: undernutrition and starvation in low-resource nations, obesity linked to diabetes, atherosclerosis and cancer in high-resource nations.",
    "The rise in nutritional disease follows the shift to the Western diet, which is high in sugar and fat and contains many preservatives.",
    "Preservatives extend the shelf life of grocery products, but some may have deleterious effects because they are artificial.",
    "A proper diet needs adequate energy from carbohydrates, fats and proteins, essential amino and fatty acids, and vitamins and minerals.",
    "Amino acids are the building blocks of proteins, which is why essential amino acids are specified separately from total protein.",
    "Primary malnutrition is a lack of intake, where the primary sources are depleted.",
    "Secondary malnutrition is due to malabsorption, poor utilization, excessive loss or increased demand, so the nutrient is taken in but not absorbed.",
    "Examples of malabsorption causing secondary malnutrition are IBS, Crohn disease and pernicious anemia.",
    "Poverty causes dietary insufficiency through socioeconomic status, lack of access to food, drought and war.",
    "Illness causes dietary insufficiency through increased metabolic demands, as in cancer and AIDS.",
    "Chronic alcoholism causes vitamin deficiencies, especially thiamine, pyridoxine, folate and vitamin A.",
    "Ignorance or dietary neglect causes insufficiency through lack of supplementation in infants and pregnant women.",
    "Self-imposed restriction causes insufficiency through anorexia nervosa and bulimia, driven by body image.",
    "Severe acute malnutrition is defined by UNICEF, the WHO and the World Bank as a life-threatening wasting disorder from poor nutrient intake or recurrent illness.",
    "Severe acute malnutrition mainly affects pediatric patients and has two types, kwashiorkor and marasmus.",
    "Severe acute malnutrition causes weak immunity with increased infection risk and mortality, and growth failure with developmental delay.",
    "In 2022, 45 million children under 5 years were wasted, which is 6.8 percent.",
    "In 2022, 13.6 million children had severe wasting, which is 2.1 percent.",
    "Of severe acute malnutrition cases, 75 percent are in Asia and 22 percent in Africa.",
    "Twenty percent of children suffer stunting due to chronic malnutrition.",
    "The diagnostic criteria for severe acute malnutrition are mid-upper arm circumference under 115 mm, weight-for-height below minus 3 standard deviations, and bilateral pitting edema of the lower limbs.",
    "Clinical assessment of malnutrition measures decreased stored fat by skin fold, decreased muscle mass by midarm circumference, and decreased serum albumin and transferrin.",
    "The somatic protein compartment is skeletal muscle protein and the visceral compartment is organ protein, mainly liver.",
    "Altered gut flora may affect nutrient absorption and recovery in malnutrition.",
    "Marasmus is caused by severe caloric deficiency affecting somatic protein stores.",
    "The diagnostic marker of marasmus is weight under 60 percent of normal for sex, height and age.",
    "Marasmus gives growth retardation, muscle wasting and loss of subcutaneous fat, with normal or mildly low serum albumin.",
    "Old man facies in marasmus means a large head with thin limbs.",
    "In marasmus low leptin raises cortisol, which drives lipolysis as an adaptive stress response.",
    "Marasmus also gives anemia, vitamin deficiencies and T-cell immune defects, so the main complication is susceptibility to infections.",
    "Kwashiorkor is caused by protein deficiency greater than total calorie loss, classically as a result of weaning.",
    "In the weaning scenario the elder child loses breastfeeding when a second child arrives, and the protein source is depleted if bottle feeding does not compensate.",
    "Limited resources within a family is an underlying socioeconomic cause of kwashiorkor.",
    "Kwashiorkor gives edema from hypoalbuminemia, because hydrostatic pressure surpasses oncotic pressure.",
    "Kwashiorkor gives flaky paint skin lesions, and hair with color loss and fine texture.",
    "Kwashiorkor gives fatty liver, apathy and loss of appetite, with subcutaneous fat and muscle relatively spared.",
    "A kwashiorkor patient may meet the total caloric intake on a carbohydrate-rich diet of rice or kamoteng kahoy while still lacking protein.",
    "Kwashiorkor develops in children deficient in protein between 6 months and 3 years, while marasmus is common in infants under 1 year.",
    "In kwashiorkor subcutaneous fat is preserved, edema is present, the fatty liver is enlarged, the ribs are not prominent and the child is lethargic with poor appetite.",
    "In marasmus subcutaneous fat is not preserved, edema is absent, there is no fatty liver, the ribs become prominent and the child is alert, irritable and a voracious feeder.",
    "Malnutrition in developed settings is common in elderly, chronically ill and bedridden patients, and in Alzheimer, Parkinson and dementia patients.",
    "The two pathways to malnutrition in developed settings are energy or nutrient deficiency from poor intake or absorption, and inflammation-driven malnutrition from cytokine-induced catabolism.",
    "Inflammation-driven malnutrition occurs in cancer, COPD and IBD, where food intake is catabolized and wasted.",
    "Inflammation-driven malnutrition is usually manifested by anemia of chronic disease, as in CKD and cancer.",
    "Anorexia nervosa is severe restriction of food intake leading to significant weight loss, with an imbalance in the perception of body size.",
    "Anorexia nervosa has the highest mortality of any psychiatric disorder, mainly affects young females preoccupied with body image, and also affects males.",
    "The pathogenesis of anorexia nervosa is unknown, though altered serotonin metabolism may contribute.",
    "Anorexia nervosa causes amenorrhea through decreased GnRH, then decreased LH and FSH.",
    "Anorexia nervosa causes cold intolerance, bradycardia, constipation and dry scaly skin.",
    "Anorexia nervosa decreases bone density through estrogen deficiency, giving an osteoporosis-like picture.",
    "Anorexia nervosa gives anemia, lymphopenia, hypoalbuminemia and gelatinous bone marrow transformation, which is pathognomonic.",
    "The major complication of anorexia nervosa is hypokalemia leading to cardiac arrhythmia and sudden death, because potassium is needed for heart contraction.",
    "Bulimia is recurrent binge eating followed by purging with vomiting, laxatives or diuretics.",
    "Bulimia is more common than anorexia nervosa and occurs in 1 to 2 percent of females and 0.1 percent of males at about 20 years old.",
    "In bulimia menstrual irregularities are common but amenorrhea occurs in under 50 percent, and weight and gonadotropin levels are usually near normal.",
    "Bulimia complications are electrolyte imbalance with hypokalemia leading to arrhythmias and sudden death, and a pulmonary complication.",
    "There are 13 essential vitamins for health.",
    "The fat-soluble vitamins are A, D, E and K, and all others are water-soluble, namely the B-complex and vitamin C.",
    "Fat-soluble vitamins are stored easily but poorly absorbed when fat metabolism is impaired.",
    "Water-soluble vitamins have less storage and require regular intake.",
    "Vitamin D is synthesized endogenously from precursor steroids, vitamin K and biotin by intestinal microflora, and niacin from tryptophan.",
    "Dietary supply is still essential despite endogenous synthesis.",
    "Primary vitamin deficiency is inadequate intake and secondary vitamin deficiency is impaired absorption.",
    "Single vitamin deficiencies are rare and are often associated with severe acute malnutrition.",
    "Vitamin A is a component of visual pigment and maintains specialized epithelia and resistance to infection.",
    "Vitamin E is a major antioxidant that scavenges free radicals, and its deficiency gives spinocerebellar degeneration and hemolytic anemia in premature infants.",
    "Vitamin K is a cofactor in hepatic carboxylation of factors II, VII, IX and X and protein C and protein S, and its deficiency gives a bleeding diathesis.",
    "Thiamine deficiency gives dry and wet beriberi and the Wernicke and Korsakoff syndromes.",
    "Riboflavin deficiency gives cheilosis, stomatitis, glossitis, dermatitis and corneal vascularization.",
    "Niacin deficiency gives pellagra, the three Ds of dementia, dermatitis and diarrhea.",
    "Pyridoxine deficiency gives cheilosis, glossitis, dermatitis and peripheral neuropathy.",
    "Vitamin B12 deficiency gives combined system disease, with megaloblastic anemia and degeneration of posterolateral spinal cord tracts.",
    "Folate deficiency gives megaloblastic anemia and neural tube defects.",
    "Pantothenic acid and biotin have no clearly defined clinical deficiency syndrome.",
    "The functions of vitamin A are normal vision, cell growth and differentiation, and lipid metabolism.",
    "The forms of vitamin A are retinol, retinal and retinoic acid.",
    "Animal sources of vitamin A are liver, fish, eggs, milk and butter, and plant sources are yellow and green vegetables containing carotenoids.",
    "Carotenoids are provitamins that can be metabolized to vitamin A in the body.",
    "Vitamin A requires bile and pancreatic enzymes for absorption, and 90 percent is stored in liver perisinusoidal stellate, or Ito, cells.",
    "Retinal forms the visual pigments rhodopsin in rods and iodopsins in cones, so deficiency gives impaired dark adaptation, that is night blindness.",
    "Retinoic acid activates RAR and RXR receptors to regulate epithelial differentiation, so deficiency gives squamous metaplasia and keratinization.",
    "RXR and PPAR interaction governs lipid metabolism and adipogenesis.",
    "Vitamin A enhances resistance to infections, and supplementation reduces diarrhea and measles mortality by 15 to 30 percent.",
    "All-trans-retinoic acid treats acute promyelocytic leukemia, which is vulnerable to DIC, and 13-cis-retinoic acid is used in neuroblastoma prevention.",
    "Beta-carotene and retinoids act as photoprotective antioxidants.",
    "Vitamin A deficiency is caused by malnutrition, fat malabsorption, infections, bariatric surgery and chronic mineral oil use.",
    "The ocular manifestations of vitamin A deficiency are night blindness, xerophthalmia, Bitot spots and keratomalacia.",
    "The epithelial manifestations of vitamin A deficiency are squamous metaplasia and follicular hyperkeratosis.",
    "Acute vitamin A toxicity gives headache, dizziness, vomiting and blurred vision.",
    "Chronic vitamin A toxicity gives bone pain, weight loss and pseudotumor cerebri, and vitamin A is teratogenic so it is avoided in pregnancy.",
    "Vitamin D maintains calcium and phosphate for bone mineralization, metabolism and neuromuscular function.",
    "Dark skin, limited sun and fat malabsorption decrease vitamin D production.",
    "Vitamin D deficiency gives rickets in children, osteomalacia in adults and hypocalcemic tetany when severe.",
    "Endogenous vitamin D comes from skin synthesis from 7-dehydrocholesterol via UVB at 290 to 315 nm.",
    "Dietary vitamin D comes from deep sea fish, plants as ergosterol, and grains.",
    "In the skin 7-dehydrocholesterol becomes cholecalciferol, and gut absorption of dietary vitamin D is fat-dependent.",
    "Vitamin D is transported bound to D-binding protein to the liver, where 25-hydroxylation gives 25(OH)D.",
    "The kidney performs 1-alpha-hydroxylation to give 1,25(OH)2D, the active form.",
    "1-alpha-hydroxylase is increased by raised PTH, hypocalcemia, hypophosphatemia, and low 1,25(OH)2D and FGF-23.",
    "Active vitamin D increases intestinal calcium absorption via TRPV6 and renal calcium absorption via TRPV5.",
    "Vitamin D works with PTH to enhance RANKL, activating osteoclasts and releasing calcium, which raises serum calcium.",
    "Vitamin D promotes bone mineralization via osteocalcin synthesis.",
    "Vitamin D binds the nuclear VDR and acts with RXR for gene regulation, and non-genomically activates protein kinase C to open calcium channels.",
    "Vitamin D also modulates immunity and cell proliferation.",
    "Vitamin D deficiency is defined as 25(OH)D under 20 ng/mL, caused by poor sunlight, low intake, malabsorption or renal disorders.",
    "Vitamin D deficiency results in rickets, osteomalacia, hypophosphatemia and bone deformities.",
    "The risk groups for vitamin D deficiency are veiled females, women with frequent pregnancies, and the elderly.",
    "Non-skeletal vitamin D effects include immune modulation through macrophages and TLR activation, and granulomatous disease with possible hypercalcemia.",
    "Excess vitamin D intake gives hypercalcemia, bone pain and soft tissue calcification of the kidney, with metastatic calcification in severe cases.",
    "Sunlight cannot cause vitamin D toxicity.",
    "In rickets the costochondral cartilage palisades are lost, with darker well-formed bone trabeculae alongside paler uncalcified osteoid.",
    "In rickets there is lack of mineralization and loss of polarity of the chondrocytes that undergo mineralization.",
    "The two types of bone formation are endochondral and direct acquisition, that is intramembranous.",
    "Vitamin C deficiency causes scurvy, with bone disease in children and hemorrhage with poor wound healing in adults.",
    "Vitamin C is needed for collagen synthesis, which is why its deficiency affects both bone and vessels.",
    "Limeys were British sailors given lime juice to prevent scurvy.",
    "Vitamin C cannot be synthesized by humans and is obtained from diet, found in fruits, vegetables, milk, liver and fish.",
    "Dietary adequacy of vitamin C is met by all but the most restricted diets.",
    "Vitamin C is a cofactor for prolyl and lysyl hydroxylases in procollagen hydroxylation, so defective hydroxylation gives unstable collagen and weak vessels and tissues.",
    "Vitamin C is needed for hydroxylation of dopamine to norepinephrine.",
    "Vitamin C may protect against reactive oxygen species and supports immune function, with limited clinical proof.",
    "Vitamin C deficiency is caused by poor diet, old age, alcohol use disorder, living alone, dialysis, food faddism and unsupplemented infant formula.",
    "Vitamin C deficiency gives fragile blood vessels with petechiae, ecchymoses and gum bleeding, and impaired wound healing.",
    "Vitamin C deficiency gives bone disease in growing children from defective osteoid formation.",
    "Vitamin C deficiency gives anemia from chronic bleeding and poor iron absorption.",
    "Vitamin C excess is rare because it is water-soluble, with poor absorption and rapid urinary excretion.",
    "Megadoses of vitamin C have not been proven to prevent or cure the common cold.",
    "Randomized trials of large doses of vitamin C found no protective effect against cancer, cardiovascular disease, cataracts or macular degeneration.",
    "Rare outcomes of vitamin C excess are iron overload from increased absorption, hemolytic anemia in G6PD deficiency, and calcium oxalate kidney stones.",
    "Obesity is excess body fat accumulation that impairs health, measured by body mass index as weight in kilograms over height in metres squared.",
    "A normal BMI is 18.5 to 25, overweight is 25 to 30, and obese is over 30 kg per metre squared.",
    "Global obesity prevalence was 39 percent in 2023 and is projected to reach 51 percent by 2035.",
    "In the United States in 2020, obesity affected 41.9 percent of adults and 20 percent of children.",
    "The annual global cost of obesity is 4.3 trillion dollars.",
    "Obesity arises from genetic, environmental and behavioral factors and is a disorder of energy homeostasis.",
    "Energy homeostasis is controlled by the hypothalamic lipostat, whose afferent signals are leptin, insulin, ghrelin, GLP-1 and PYY.",
    "POMC and CART neurons decrease food intake and increase energy expenditure.",
    "NPY and AgRP neurons increase food intake and decrease energy expenditure.",
    "The efferent output of the lipostat runs along opposing catabolic and anabolic pathways, where catabolic is breakdown and anabolic is build-up.",
    "Leptin is secreted by fat cells and signals energy sufficiency.",
    "Leptin stimulates POMC and CART and inhibits NPY and AgRP, giving less food intake and more energy expenditure.",
    "Leptin resistance in obesity causes impaired appetite suppression.",
    "Ghrelin increases appetite, while PYY, GLP-1 and GIP decrease appetite and increase insulin.",
    "GLP-1 agonists decrease weight and increase insulin sensitivity, for example Ozempic, which stimulates the GLP-1 pathway.",
    "Adiponectin is the fat burning molecule, increasing fatty acid oxidation and decreasing glucose production.",
    "Adiponectin is low in obesity, giving insulin resistance and inflammation.",
    "White adipose tissue stores energy and brown adipose tissue performs thermogenesis.",
    "Adipose tissue secretes the cytokines TNF and IL-6, giving chronic inflammation.",
    "Metabolic syndrome is central obesity, insulin resistance, dyslipidemia and inflammation.",
    "Metabolic syndrome is associated with type 2 diabetes, cardiovascular disease, NAFLD, cholelithiasis, obstructive sleep apnea and osteoarthritis.",
    "The inflammatory state of obesity raises CRP, TNF and IL-1, giving vascular and metabolic injury.",
    "Obesity increases the risk of breast, colon, endometrial, liver, pancreas and kidney cancers.",
    "In obesity hyperinsulinemia raises IGF-1, which increases cell proliferation.",
    "Obesity raises estrogen and androgens, and lowers adiponectin, which decreases apoptosis and increases proliferation.",
    "Chronic inflammation in obesity contributes to carcinogenesis.",
    "Cancer incidence varies up to 100-fold across geographic regions, and environmental factors, especially diet, influence cancer risk.",
    "Rising colon cancer rates among Japanese migrants to the United States show the influence of diet on cancer risk.",
    "The three diet-related carcinogenesis factors are exogenous carcinogens, endogenous carcinogen formation, and lack of protective nutrients.",
    "Aflatoxin causes hepatocellular carcinoma, especially with hepatitis B, through a mutation in codon 249 of the TP53 gene.",
    "The roles of food additives, sweeteners and pesticides in cancer remain debated.",
    "Nitrosamines and nitrosamides form in the stomach from nitrites and nitrates plus amines in food, and contribute to gastric cancer.",
    "High fat with low fiber raises bile acids, which gives bacterial carcinogens and raises colon cancer risk.",
    "Fiber protects against colon cancer by binding carcinogens and reducing mucosal exposure.",
    "Vitamins C and E, beta-carotene and selenium have unproven benefit, with no proven anticancer effect.",
    "Vitamin D deficiency is linked to colon, prostate and breast cancers.",
    "Low sodium intake helps prevent hypertension, since where sodium goes, water goes.",
    "High fiber intake may prevent diverticulosis.",
    "Caloric restriction increases lifespan in animal studies by an unclear mechanism.",
    "Garlic is claimed to protect against heart disease, which is unproven.",
    "High intake of cholesterol and saturated fats increases serum cholesterol.",
    "Reducing saturated fats to polyunsaturated fats decreases cholesterol by 10 to 15 percent.",
    "Omega-3 fish oils were once thought protective, but meta-analyses show little or no effect.",
    "Dietary modification may prevent coronary artery disease in healthy individuals.",
    "No single anti-cancer or life-extending diet is proven, and healthy balanced nutrition with weight control remain the best preventive measures."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Malnutrition is defined in the trans as:", lvl:1, opts:["Any body mass index that falls below the normal range for age and sex", "A deficiency of one or more essential vitamins or minerals", "Loss of more than 10 percent of body weight in six months", "Inadequate intake, digestion, or absorption of proteins and calories"], a:3, r:"Malnutrition: inadequate intake, digestion, or absorption of proteins and calories, giving loss of fat, muscle mass, weight, and strength. (Sec. I)"},
      {q:"The global burden of nutritional disease is described as two extremes. These are:", lvl:1, opts:["Protein deficiency in children and calorie deficiency in adults", "Undernutrition in low-resource nations and obesity in high-resource nations", "Primary malnutrition in urban centres and secondary malnutrition in rural areas", "Vitamin deficiency in the tropics and mineral deficiency in cold climates"], a:1, r:"Low-resource nations show undernutrition and starvation; high-resource nations show obesity linked to diabetes, atherosclerosis, and cancer. (Sec. I)"},
      {q:"The rise in nutritional disease incidence is attributed to:", lvl:1, opts:["A falling global food supply relative to continued population growth worldwide", "Loss of micronutrients from modern soil and farming methods", "Adaptation to the Western diet, high in sugar and fat with many preservatives", "Longer life expectancy exposing more people to chronic disease"], a:2, r:"Our diet has gradually adapted to the Western diet, which is high in sugar and fat and contains many preservatives. (Sec. I)"},
      {q:"Preservatives are added to food in order to:", lvl:1, opts:["Raise the caloric density of processed grocery products for consumers", "Extend shelf life so products can be sold for longer periods", "Replace micronutrients lost during industrial processing", "Improve the absorption of fat-soluble vitamins"], a:1, r:"Preservatives are added to extend the shelf life of grocery products so that they can be sold for longer periods, and some may have deleterious effects because they are artificial. (Sec. I)"},
      {q:"Which is NOT one of the requirements of a proper diet named in the trans?", lvl:1, opts:["Adequate energy from carbohydrates, fats, and proteins", "Dietary fiber in a fixed daily quantity", "Essential amino and fatty acids", "Vitamins and minerals"], a:1, r:"The requirements are adequate energy from carbs, fats, proteins; essential amino and fatty acids; vitamins and minerals. (Sec. II)"},
      {q:"Primary malnutrition means:", lvl:1, opts:["Malabsorption of a nutrient that is already present in an adequate diet", "Missing nutrients in the diet, so the primary sources are depleted", "Increased metabolic demand exceeding a normal intake", "Excessive loss of a nutrient through the kidney or gut"], a:1, r:"Primary malnutrition: missing nutrients in diet, a lack of intake. The primary sources are depleted. (Sec. II)"},
      {q:"Secondary malnutrition means:", lvl:1, opts:["A complete absence of one whole nutrient class from the habitual diet", "Malabsorption, poor utilization, excessive loss, or increased demand", "Deficiency appearing only after a primary deficiency is corrected", "Deficiency confined to the fat-soluble vitamins"], a:1, r:"Secondary malnutrition: due to malabsorption, poor utilization, excessive loss, or increased demand, where you are taking it, but your body is not absorbing it. (Sec. II)"},
      {q:"Which are given as examples of malabsorption causing secondary malnutrition?", lvl:1, opts:["IBS, Crohn disease, pernicious anemia", "Cancer, AIDS, chronic kidney disease", "Anorexia nervosa, bulimia, food faddism", "Drought, famine, war, and displacement"], a:0, r:"Examples of malabsorption are IBS, Crohn disease, pernicious anemia. (Sec. II)"},
      {q:"Illness causes dietary insufficiency chiefly through:", lvl:1, opts:["Direct destruction of the absorptive intestinal villi by the disease", "Increased metabolic demands, as in cancer and AIDS", "Loss of appetite from the disease process itself", "Drug interactions with dietary micronutrients"], a:1, r:"Illness: increased metabolic demands, for example cancer, AIDS. (Sec. II)"},
      {q:"Chronic alcoholism causes deficiency especially of:", lvl:1, opts:["Thiamine, pyridoxine, folate, vitamin A", "Vitamins A, D, E, and K, the fat-soluble group", "Calcium, phosphate, and magnesium", "Iron, zinc, and selenium"], a:0, r:"Chronic alcoholism: vitamin deficiencies, especially thiamine, pyridoxine, folate, vitamin A. (Sec. II)"},
      {q:"Severe acute malnutrition is defined jointly by:", lvl:1, opts:["The WHO and the Department of Health alone", "UNICEF, the WHO, and the World Bank", "The United Nations General Assembly", "Robbins and Cotran in the 11th edition"], a:1, r:"UNICEF, WHO, WB: life-threatening wasting disorder from poor nutrient intake and/or recurrent illness. (Sec. III)"},
      {q:"Severe acute malnutrition mainly affects:", lvl:1, opts:["Elderly bedridden patients", "Pregnant and lactating women", "Patients with chronic inflammatory disease", "Pediatric patients"], a:3, r:"Severe acute malnutrition mainly affects pediatric patients. There are two types: kwashiorkor and marasmus. (Sec. III)"},
      {q:"The impact of severe acute malnutrition includes:", lvl:1, opts:["Weak immunity with increased infection risk and mortality", "Hypercalcemia with soft tissue calcification in the kidney", "Leptin resistance with impaired appetite suppression", "Gelatinous bone marrow transformation"], a:0, r:"Impact: weak immunity could increase the infection risk and mortality; growth failure and developmental delay. (Sec. III)"},
      {q:"In 2022, the number of children under 5 years affected by wasting was:", lvl:1, opts:["45 million, that is 6.8 percent", "13.6 million, that is 2.1 percent", "20 percent, who suffered stunting instead", "39 percent of the global population"], a:0, r:"45 million children under 5 years were wasted, which is 6.8%. (Sec. III)"},
      {q:"The share of children with severe wasting in 2022 was:", lvl:1, opts:["45 million, that is 6.8 percent", "13.6 million, that is 2.1 percent", "75 percent, nearly all of them in Asia", "22 percent, nearly all of them in Africa"], a:1, r:"13.6 million, 2.1%, with severe wasting. (Sec. III)"},
      {q:"Of all severe acute malnutrition cases, the geographic distribution is:", lvl:1, opts:["22 percent in Asia and 75 percent in Africa", "Evenly divided between Asia and Africa", "75 percent in Asia and 22 percent in Africa", "Concentrated in Latin America and the Caribbean"], a:2, r:"75% of cases in Asia, 22% live in Africa. (Sec. III)"},
      {q:"The proportion of children suffering stunting due to chronic malnutrition is:", lvl:1, opts:["6.8 percent, the wasting figure", "2.1 percent, the severe wasting figure", "39 percent, the obesity figure", "20 percent"], a:3, r:"20% of children suffer stunting due to chronic malnutrition. (Sec. III)"},
      {q:"The mid-upper arm circumference cutoff for severe acute malnutrition is:", lvl:1, opts:["Under 60 percent of normal for age", "Below minus 3 standard deviations", "Under 20 ng/mL", "Under 115 mm"], a:3, r:"**Mid-upper arm circumference under 115 mm.** (Sec. III)"},
      {q:"The weight-for-height criterion for severe acute malnutrition is:", lvl:1, opts:["Below minus 1 standard deviation", "Under 115 mm on the pediatric chart", "Under 18.5 kg per metre squared", "Below minus 3 standard deviations"], a:3, r:"Weight-for-height below minus 3 SD, for pediatric ages in the chart. (Sec. III)"},
      {q:"The third diagnostic criterion for severe acute malnutrition is:", lvl:1, opts:["Bilateral pitting edema of the lower limbs", "Unilateral pitting edema of either of the lower limbs", "Generalized anasarca including the face", "Ascites detected on abdominal examination"], a:0, r:"Bilateral pitting edema, lower limbs. (Sec. III)"},
      {q:"Decreased muscle mass in malnutrition is measured clinically by:", lvl:1, opts:["Skin fold thickness", "Midarm circumference", "Serum albumin and transferrin", "Weight-for-height standard deviation"], a:1, r:"Decreased muscle mass, midarm circumference, while decreased fat stored is measured by skin fold. (Sec. III)"},
      {q:"The serum proteins measured in the clinical assessment of malnutrition are:", lvl:1, opts:["C-reactive protein and ferritin", "Leptin and adiponectin", "Albumin and transferrin", "Retinol binding protein and osteocalcin"], a:2, r:"Decreased serum proteins, albumin and transferrin. (Sec. III)"},
      {q:"The somatic protein compartment consists of:", lvl:1, opts:["Skeletal muscle proteins", "Organ proteins, mainly liver", "Circulating plasma proteins", "Structural collagen in bone and skin"], a:0, r:"Somatic: skeletal muscle proteins. Visceral: organ proteins, mainly liver. (Sec. III)"},
      {q:"The visceral protein compartment consists of:", lvl:1, opts:["Skeletal muscle proteins", "Subcutaneous adipose stores", "Intestinal brush border enzymes", "Organ proteins, mainly liver"], a:3, r:"**Visceral: organ proteins, mainly liver.** (Sec. III)"},
      {q:"The microbiome factor in severe acute malnutrition is that:", lvl:1, opts:["Gut bacteria synthesize all of the B-complex vitamins directly", "Bacterial overgrowth directly consumes dietary protein", "Altered gut flora may affect nutrient absorption and recovery", "Gut flora convert nitrates into carcinogenic nitrosamines"], a:2, r:"Microbiome factor: altered gut flora may affect nutrient absorption and recovery. (Sec. III)"},
      {q:"Marasmus is caused by:", lvl:1, opts:["Protein deficiency that is greater than the total calorie loss", "Cytokine-induced catabolism in chronic illness", "Impaired absorption of fat-soluble vitamins", "Severe caloric deficiency affecting somatic protein stores"], a:3, r:"Marasmus: caused by severe caloric deficiency affecting somatic protein stores. (Sec. IV)"},
      {q:"The diagnostic marker of marasmus is weight:", lvl:1, opts:["Under 80 percent of normal for chronological age alone", "Under 60 percent of normal for sex, height, and age", "Below minus 3 standard deviations for height", "Under 115 mm at the mid-upper arm"], a:1, r:"Diagnostic marker includes weight under 60% of normal for sex, height, and age. (Sec. IV)"},
      {q:"Serum albumin in marasmus is:", lvl:1, opts:["Severely low, giving edema", "Normal or mildly low", "Normal, with transferrin severely low", "Raised, from hemoconcentration"], a:1, r:"**Normal or mildly low serum albumin** in marasmus, which is why there is no edema. (Sec. IV)"},
      {q:"Old man facies in marasmus refers to:", lvl:1, opts:["Flaky paint skin lesions on the face", "Loss of hair color with fine texture", "A large head with thin limbs", "Bilateral periorbital edema"], a:2, r:"Old man facies: large head, thin limbs. (Sec. IV)"},
      {q:"The hormonal sequence driving fat loss in marasmus is:", lvl:1, opts:["High leptin, then decreased cortisol, then lipogenesis", "Low insulin, then increased adiponectin, then ketosis", "Low leptin, then increased cortisol, then lipolysis", "Low ghrelin, then decreased GLP-1, then anorexia"], a:2, r:"Low leptin leads to increased cortisol, then lipolysis, which is an adaptive response of the body to increase stress response. (Sec. IV)"},
      {q:"Cortisol in marasmus is produced in the:", lvl:1, opts:["Hypothalamus", "Anterior pituitary", "Adrenal glands", "Adipose tissue"], a:2, r:"The body compensates using cortisol, produced in the adrenal glands, causing lipolysis. (Sec. IV)"},
      {q:"The immune defect listed in marasmus is:", lvl:1, opts:["B-cell failure with hypogammaglobulinemia", "Neutrophil chemotactic failure", "Complement pathway deficiency", "T-cell immune defects"], a:3, r:"Anemia, vitamin deficiencies, T-cell immune defects, so the complication is **susceptibility to infections**. (Sec. IV)"},
      {q:"Kwashiorkor is caused by:", lvl:1, opts:["Severe caloric deficiency with preserved protein intake", "Equal deficiency of protein, fat, and carbohydrate", "Protein deficiency that is greater than the total calorie loss", "Impaired absorption of all macronutrients"], a:2, r:"Caused by protein deficiency greater than total calorie loss, classically **as a result of weaning**. (Sec. V)"},
      {q:"The classic social setting for kwashiorkor described in the trans is:", lvl:1, opts:["An infant fed exclusively on commercial infant formula milk", "An adolescent restricting intake for body image", "An elderly patient who is bedridden and underfed", "An elder child weaned when a second child is born"], a:3, r:"When there are two successive pediatric patients, the elder pediatric patient has to get rid of breastfeeding because of the introduction of the second pediatric patient. (Sec. V)"},
      {q:"The edema of kwashiorkor is explained by:", lvl:1, opts:["Hydrostatic pressure surpassing oncotic pressure", "Oncotic pressure surpassing hydrostatic pressure", "Lymphatic obstruction from protein deposits", "Increased renal sodium retention from aldosterone"], a:0, r:"Due to an imbalance between oncotic and hydrostatic pressure; hydrostatic pressure surpasses oncotic pressure, leading to edema. (Sec. V)"},
      {q:"The skin lesion characteristic of kwashiorkor is:", lvl:1, opts:["Follicular hyperkeratosis", "Petechiae and ecchymoses", "Flaky paint lesions", "Raindrop hypopigmentation"], a:2, r:"Skin: flaky paint lesions; hair: color loss, fine texture. (Sec. V)"},
      {q:"Subcutaneous fat and muscle in kwashiorkor are:", lvl:1, opts:["Severely wasted, as in marasmus", "Replaced by edema fluid entirely", "Relatively spared", "Normal in fat but severely wasted in muscle"], a:2, r:"**Subcutaneous fat and muscle relatively spared** in kwashiorkor. (Sec. V)"},
      {q:"A kwashiorkor patient on a rice and cassava diet illustrates that:", lvl:1, opts:["Protein intake can be met while total calorie intake is lacking", "Both protein and calories must fail together", "Carbohydrate excess directly destroys hepatic protein", "Caloric intake can be met while protein intake is lacking"], a:3, r:"They can achieve their caloric intake but not the protein intake, as with a carbohydrate-rich diet, rice, kamoteng kahoy. (Sec. V)"},
      {q:"Per Figure No. 3, kwashiorkor occurs in children aged:", lvl:1, opts:["Under 1 year of chronological age", "Between 3 and 5 years", "Between 6 months and 3 years", "Over 5 years of age"], a:2, r:"It occurs in children between 6 months and 3 years of age, while marasmus is common in infants under 1 year of age. (Sec. V)"},
      {q:"In Figure No. 3, the child with marasmus is described as:", lvl:1, opts:["Alert and irritable, and a voracious feeder", "Lethargic and apathetic, with a poor appetite", "Apathetic, with an enlarged fatty liver", "Edematous, with preserved subcutaneous fat"], a:0, r:"Marasmus: alert and irritable with a **voracious feeder** appetite, against kwashiorkor's **lethargic** and **poor appetite**. (Sec. V)"},
      {q:"Ribs in kwashiorkor against marasmus are:", lvl:1, opts:["Very prominent in kwashiorkor, and not at all prominent in marasmus", "Equally prominent in both conditions", "Not very prominent in kwashiorkor, very prominent in marasmus", "Obscured by edema in both conditions"], a:2, r:"Ribs are not very prominent in kwashiorkor and **become very prominent** in marasmus. (Sec. V)"},
      {q:"Malnutrition in developed settings is most common in:", lvl:1, opts:["Adolescents with disordered eating behavior and body image concerns", "Infants weaned onto carbohydrate-rich diets", "Adults with occupational toxic exposures", "Elderly, chronically ill, and bedridden patients"], a:3, r:"Common in elderly, chronically ill, bedridden patients, also Alzheimer, Parkinson, dementia patients. (Sec. VI)"},
      {q:"The two pathways to malnutrition in developed settings are:", lvl:1, opts:["Primary vitamin deficiency and secondary vitamin deficiency together", "Energy or nutrient deficiency, and inflammation-driven malnutrition", "Somatic and visceral protein depletion", "Caloric restriction and caloric excess"], a:1, r:"Two pathways: energy/nutrient deficiency from poor intake or absorption, and inflammation-driven malnutrition from cytokine-induced catabolism. (Sec. VI)"},
      {q:"Inflammation-driven malnutrition occurs in:", lvl:1, opts:["Anorexia nervosa and bulimia", "Kwashiorkor and marasmus", "Rickets and osteomalacia", "Cancer, COPD, and IBD"], a:3, r:"Inflammation-driven malnutrition, cytokine-induced catabolism, for example cancer, COPD, IBD. (Sec. VI)"},
      {q:"The usual laboratory manifestation of inflammation-driven malnutrition is:", lvl:1, opts:["Megaloblastic anemia from folate loss", "Microcytic anemia from iron malabsorption", "Hemolytic anemia from oxidant stress", "Anemia of chronic disease"], a:3, r:"Usually manifested by anemia of chronic diseases, for example CKD, cancer. (Sec. VI)"},
      {q:"Anorexia nervosa has which epidemiological distinction?", lvl:1, opts:["Highest prevalence of any recognised eating disorder", "Equal prevalence in males and females", "Highest mortality of any psychiatric disorder", "Onset typically after the age of 40"], a:2, r:"**Highest mortality of any psychiatric disorder**, and it mainly affects young females preoccupied with body image. (Sec. VII)"},
      {q:"The pathogenesis of anorexia nervosa is:", lvl:1, opts:["A defined leptin receptor mutation in the hypothalamic arcuate nucleus", "Unknown, though altered serotonin metabolism may contribute", "Cytokine-induced catabolism, as in chronic illness", "Primary gonadotropin failure from pituitary disease"], a:1, r:"**Pathogenesis: unknown; altered serotonin metabolism may contribute.** (Sec. VII)"},
      {q:"Amenorrhea in anorexia nervosa arises through:", lvl:1, opts:["Primary ovarian failure from estrogen excess", "Hyperprolactinemia from a pituitary adenoma", "Increased SHBG binding all free estrogen", "Decreased GnRH, then decreased LH and FSH"], a:3, r:"Endocrine effects: amenorrhea, decreased GnRH leading to decreased LH and FSH. (Sec. VII)"},
      {q:"The metabolic changes of anorexia nervosa include:", lvl:1, opts:["Heat intolerance, tachycardia, diarrhea, and warm moist skin", "Cold intolerance, bradycardia, constipation, dry scaly skin", "Hypertension, hyperglycemia, and central adiposity", "Flushing, tremor, and weight gain"], a:1, r:"Metabolic changes: cold intolerance, bradycardia, constipation, dry and scaly skin. (Sec. VII)"},
      {q:"The skeletal effect of anorexia nervosa is:", lvl:1, opts:["Increased bone density from reduced mechanical loading of the skeleton", "Rickets from impaired vitamin D hydroxylation", "Osteomalacia from calcium malabsorption", "Decreased bone density from estrogen deficiency"], a:3, r:"Skeletal effects: decreased bone density, estrogen deficiency giving an osteoporosis-like picture. (Sec. VII)"},
      {q:"Which hematologic finding in anorexia nervosa is pathognomonic?", lvl:1, opts:["Lymphopenia with a normal neutrophil count", "Anemia with hypoalbuminemia", "Basophilic stippling of the red cells", "Gelatinous bone marrow transformation"], a:3, r:"Hematologic findings: anemia, lymphopenia, hypoalbuminemia, gelatinous bone marrow transformation, which is pathognomonic. (Sec. VII)"},
      {q:"The major complication of anorexia nervosa is:", lvl:1, opts:["Hypokalemia leading to cardiac arrhythmia and sudden death", "Hypercalcemia leading to widespread soft tissue calcification", "Hypoglycemia leading to irreversible brain injury", "Hypoalbuminemia leading to generalized edema"], a:0, r:"Major complications: hypokalemia leading to cardiac arrhythmia and sudden death, because potassium is needed for heart contraction. (Sec. VII)"},
      {q:"Bulimia is defined as:", lvl:1, opts:["Severe restriction of intake with significant weight loss", "Compulsive exercise without dietary restriction", "Night eating with daytime food avoidance", "Recurrent binge eating followed by purging"], a:3, r:"Bulimia: recurrent binge eating followed by purging, with vomiting, laxatives, diuretics. (Sec. VIII)"},
      {q:"The prevalence of bulimia is:", lvl:1, opts:["1 to 2 percent of males and only 0.1 percent of females", "20 percent of adolescent females", "Equal in both sexes at about 5 percent", "1 to 2 percent of females and 0.1 percent of males"], a:3, r:"Occurs in 1 to 2% of females, 0.1% of males, usually at about 20 years old. (Sec. VIII)"},
      {q:"Compared with anorexia nervosa, bulimia is:", lvl:1, opts:["More common", "Less common", "Equally common", "Found only in males"], a:0, r:"**More common than anorexia nervosa.** (Sec. VIII)"},
      {q:"Amenorrhea in bulimia occurs in:", lvl:1, opts:["Under 50 percent of patients", "Over 90 percent of patients", "All patients, as in anorexia nervosa", "No patients, since weight stays normal"], a:0, r:"Menstrual irregularities common; amenorrhea under 50%. (Sec. VIII)"},
      {q:"Weight and gonadotropin levels in bulimia are usually:", lvl:1, opts:["Near normal", "Severely reduced", "Markedly raised", "Normal in weight but absent in gonadotropins"], a:0, r:"Weight and gonadotropin levels usually near normal. (Sec. VIII)"},
      {q:"The total number of essential vitamins is:", lvl:1, opts:["4, counting only the fat-soluble ones", "9, counting only the water-soluble ones", "20, including all the trace minerals", "13"], a:3, r:"Total: 13 essential vitamins for health. (Sec. IX)"},
      {q:"The fat-soluble vitamins are:", lvl:1, opts:["A, D, E, K", "B-complex and C", "A, C, D, E", "D, E, K, and folate"], a:0, r:"Fat-soluble: A, D, E, K. Water-soluble: all others, B-complex and C. (Sec. IX)"},
      {q:"Fat-soluble vitamins are characterised by:", lvl:1, opts:["Easy storage but poor absorption when fat metabolism is impaired", "Poor storage, which requires a regular dietary intake instead", "Synthesis entirely by intestinal microflora", "Rapid urinary excretion preventing toxicity"], a:0, r:"Fat-soluble: stored easily but poorly absorbed in fat metabolism problems. (Sec. IX)"},
      {q:"Which vitamin is synthesized from tryptophan?", lvl:1, opts:["Vitamin D", "Niacin", "Biotin", "Vitamin K"], a:1, r:"**Niacin: from tryptophan.** (Sec. IX)"},
      {q:"Which are synthesized by intestinal microflora?", lvl:1, opts:["Vitamin K and biotin", "Vitamin D and niacin", "Vitamin A and vitamin E", "Folate and vitamin B12"], a:0, r:"**Vitamin K and biotin: by intestinal microflora.** (Sec. IX)"},
      {q:"Despite endogenous synthesis, the trans stresses that:", lvl:1, opts:["Dietary supply is still essential", "Endogenous synthesis alone suffices for vitamin D", "Only water-soluble vitamins need dietary supply", "Supplementation is required for all 13 vitamins"], a:0, r:"Dietary supply still essential despite endogenous synthesis. (Sec. IX)"},
      {q:"Single vitamin deficiencies are:", lvl:1, opts:["The commonest presentation of any clinical vitamin disease", "Seen only with the fat-soluble vitamins", "Restricted to patients on parenteral nutrition", "Rare, and often associated with severe acute malnutrition"], a:3, r:"**Single deficiencies are rare** and are often associated with severe acute malnutrition. (Sec. IX)"},
      {q:"Per Figure No. 5, vitamin E deficiency gives:", lvl:1, opts:["Spinocerebellar degeneration and hemolytic anemia in premature infants", "Bleeding diathesis from impaired hepatic carboxylation of clotting factors", "Megaloblastic anemia and neural tube defects", "Pellagra with dementia, dermatitis, and diarrhea"], a:0, r:"Vitamin E: major antioxidant, scavenges free radicals. Deficiency gives spinocerebellar degeneration, hemolytic anemia in premature infants. (Sec. IX)"},
      {q:"Per Figure No. 5, vitamin K is a cofactor for carboxylation of:", lvl:1, opts:["Factors V, VIII, XI, and XIII of the clotting cascade", "Fibrinogen and von Willebrand factor", "Plasminogen and antithrombin III", "Factors II, VII, IX, X, and proteins C and S"], a:3, r:"Vitamin K: cofactor in hepatic carboxylation of procoagulants, factors II, VII, IX, and X, and protein C and protein S. (Sec. IX)"},
      {q:"Per Figure No. 5, niacin deficiency gives:", lvl:1, opts:["Pellagra, the three Ds of dementia, dermatitis, diarrhea", "Dry and wet beriberi with the Wernicke and Korsakoff syndromes", "Cheilosis with corneal vascularization", "Combined system disease of the spinal cord"], a:0, r:"Niacin: pellagra, the three Ds, dementia, dermatitis, diarrhea. (Sec. IX)"},
      {q:"Per Figure No. 5, vitamin B12 deficiency gives:", lvl:1, opts:["Scurvy with hemorrhage, gum bleeding and poor wound healing", "Rickets in children and osteomalacia in adults", "Combined system disease with posterolateral cord degeneration", "Spinocerebellar degeneration with hemolysis"], a:2, r:"Vitamin B12: combined system disease, megaloblastic anemia and degeneration of posterolateral spinal cord tracts. (Sec. IX)"},
      {q:"Per Figure No. 5, which vitamins have no clearly defined deficiency syndrome?", lvl:1, opts:["Folate and vitamin C, the water-soluble pair", "Pantothenic acid and biotin", "Riboflavin and pyridoxine", "Vitamins D and K"], a:1, r:"Pantothenic acid: no nonexperimental syndrome recognized. Biotin: no clearly defined clinical syndrome. (Sec. IX)"},
      {q:"The three functions of vitamin A are:", lvl:1, opts:["Vision, collagen synthesis, and modulation of the immune response", "Bone mineralization, vision, and antioxidant defence", "Normal vision, cell growth and differentiation, lipid metabolism", "Vision, neurotransmitter synthesis, and coagulation"], a:2, r:"Function: normal vision; cell growth and differentiation; lipid metabolism. (Sec. X)"},
      {q:"The three forms of vitamin A are:", lvl:1, opts:["Retinol, carotene, rhodopsin", "Retinal, iodopsin, opsin", "Retinoic acid, calcitriol, ergosterol", "Retinol, retinal, retinoic acid"], a:3, r:"Forms: retinol, retinal, retinoic acid, collectively. (Sec. X)"},
      {q:"Carotenoids from plant sources are:", lvl:1, opts:["The active form of vitamin A, which requires no further conversion", "Storage forms found only in the liver", "Provitamins that can be metabolized to vitamin A in the body", "Antagonists of retinoic acid at the RAR receptor"], a:2, r:"Plant: yellow and green vegetables, carotenoids, provitamins that can be metabolized to vitamin A in the body. (Sec. X)"},
      {q:"Vitamin A absorption requires:", lvl:1, opts:["Intrinsic factor from gastric parietal cells", "Bile and pancreatic enzymes", "An acidic gastric pH below 2", "Active transport by the TRPV6 channel"], a:1, r:"Fat-soluble: requires bile and pancreatic enzymes. (Sec. X)"},
      {q:"Vitamin A is stored predominantly in:", lvl:1, opts:["Hepatocyte cytoplasm as retinol binding protein", "Adipose tissue alongside the other fat-soluble vitamins", "Liver perisinusoidal stellate, or Ito, cells", "Renal tubular cells bound to D-binding protein"], a:2, r:"90% stored in liver, stellate cells, predominantly in perisinusoidal stellate, Ito, cells. (Sec. X)"},
      {q:"The visual pigment formed by retinal in rods is:", lvl:1, opts:["Iodopsin", "Opsin alone", "Rhodopsin", "Melanopsin"], a:2, r:"Retinal forms visual pigments, rhodopsin in rods and iodopsins in cones. (Sec. X)"},
      {q:"Vitamin A deficiency impairs dark adaptation, producing:", lvl:1, opts:["Color blindness", "Tunnel vision", "Night blindness", "Sudden painless visual loss"], a:2, r:"Deficiency gives impaired dark adaptation, that is night blindness. (Sec. X)"},
      {q:"Retinoic acid regulates epithelial differentiation through:", lvl:1, opts:["RAR and RXR receptors", "VDR and RXR receptors", "PPAR receptors alone", "Nuclear glucocorticoid receptors"], a:0, r:"Retinoic acid activates RAR/RXR receptors, which regulates epithelial differentiation. (Sec. X)"},
      {q:"The epithelial consequence of vitamin A deficiency is:", lvl:1, opts:["Squamous metaplasia leading to keratinization", "Glandular metaplasia with abundant mucin production in the epithelium", "Dysplasia progressing rapidly to carcinoma", "Atrophy without any change in cell type"], a:0, r:"**Deficiency gives squamous metaplasia leading to keratinization.** (Sec. X)"},
      {q:"Vitamin A supplementation reduces diarrhea and measles mortality by:", lvl:1, opts:["50 to 70 percent of baseline", "5 to 10 percent", "Over 90 percent", "15 to 30 percent"], a:3, r:"Supplementation reduces diarrhea and measles mortality by 15 to 30%. (Sec. X)"},
      {q:"All-trans-retinoic acid is used in the treatment of:", lvl:1, opts:["Acute promyelocytic leukemia", "Neuroblastoma prevention in children", "Hepatocellular carcinoma", "Gastric cancer of the antrum"], a:0, r:"Acne, psoriasis, acute promyelocytic leukemia, all-trans-retinoic acid, and **APML is vulnerable to DIC**. (Sec. X)"},
      {q:"13-cis-retinoic acid is used in:", lvl:1, opts:["Acute promyelocytic leukemia", "Rickets in children", "Scurvy in adults", "Neuroblastoma prevention in children"], a:3, r:"**Neuroblastoma prevention, 13-cis-retinoic acid.** (Sec. X)"},
      {q:"Which is NOT a listed cause of vitamin A deficiency?", lvl:1, opts:["Fat malabsorption", "Excessive sun exposure", "Bariatric surgery", "Chronic mineral oil use"], a:1, r:"Deficiency causes: malnutrition, fat malabsorption, infections, bariatric surgery, chronic mineral oil use. (Sec. X)"},
      {q:"The ocular manifestations of vitamin A deficiency are:", lvl:1, opts:["Cataract, glaucoma, and age-related macular degeneration", "Corneal vascularization and conjunctival injection", "Papilledema with pseudotumor cerebri", "Night blindness, xerophthalmia, Bitot spots, keratomalacia"], a:3, r:"**Ocular: night blindness, xerophthalmia, Bitot spots, keratomalacia.** (Sec. X)"},
      {q:"Chronic vitamin A toxicity gives:", lvl:1, opts:["Bone pain, weight loss, pseudotumor cerebri", "Headache, dizziness, vomiting, blurred vision", "Hypercalcemia with soft tissue calcification in the kidney", "Hemolytic anemia in G6PD deficiency"], a:0, r:"Chronic: bone pain, weight loss, pseudotumor cerebri. Acute: headache, dizziness, vomiting, blurred vision. (Sec. X)"},
      {q:"Vitamin A in pregnancy is:", lvl:1, opts:["Required at supraphysiologic doses", "Teratogenic, so it is avoided", "Protective against neural tube defects", "Of no consequence to the fetus"], a:1, r:"**Teratogenic: avoid in pregnancy.** (Sec. X)"},
      {q:"The main function of vitamin D is to maintain:", lvl:1, opts:["Collagen hydroxylation needed for vessel wall and connective tissue integrity", "Visual pigment regeneration in the retina", "Calcium and phosphate for bone mineralization and neuromuscular function", "Hepatic carboxylation of the clotting factors"], a:2, r:"Maintains calcium and phosphate for bone mineralization, metabolism, and neuromuscular function. (Sec. XI)"},
      {q:"Vitamin D deficiency in children gives:", lvl:1, opts:["Osteomalacia", "Osteoporosis", "Scurvy", "Rickets"], a:3, r:"Children: rickets. Adults: osteomalacia. Severe deficiency: hypocalcemic tetany. (Sec. XI)"},
      {q:"Severe vitamin D deficiency gives:", lvl:1, opts:["Hypocalcemic tetany", "Hypercalcemic nephrocalcinosis", "Hypophosphatemic rickets only", "Metastatic calcification"], a:0, r:"**Severe deficiency: hypocalcemic tetany.** (Sec. XI)"},
      {q:"Endogenous vitamin D synthesis begins with:", lvl:1, opts:["Ergosterol absorbed from dietary plant sources in the gut", "7-dehydrocholesterol acted on by UVB at 290 to 315 nm", "Cholecalciferol hydroxylated in the liver", "Calcitriol released from hepatic stores"], a:1, r:"Endogenous: skin synthesis from 7-dehydrocholesterol via UVB at 290 to 315 nm. (Sec. XI)"},
      {q:"Dietary sources of vitamin D include:", lvl:1, opts:["Deep sea fish, plants as ergosterol, grains", "Liver, eggs, milk, and butter, the animal sources", "Yellow and green vegetables", "Fruits, vegetables, milk, liver, and fish"], a:0, r:"Dietary: deep sea fish, plants as ergosterol, grains. (Sec. XI)"},
      {q:"Vitamin D is transported to the liver bound to:", lvl:1, opts:["Retinol binding protein", "D-binding protein", "Albumin exclusively", "Transferrin"], a:1, r:"Transport: bound to D-binding protein, DBP, to the liver. (Sec. XI)"},
      {q:"The liver step in vitamin D metabolism is:", lvl:1, opts:["1-alpha-hydroxylation to 1,25(OH)2D", "Conversion of 7-dehydrocholesterol to cholecalciferol", "Binding to the nuclear VDR with RXR", "25-hydroxylation to 25(OH)D"], a:3, r:"Liver: 25-hydroxylation to 25(OH)D. Kidney: 1-alpha-hydroxylation to 1,25(OH)2D, the active form. (Sec. XI)"},
      {q:"The active form of vitamin D is produced in the:", lvl:1, opts:["Liver", "Kidney", "Skin", "Intestine"], a:1, r:"**Kidney: 1-alpha-hydroxylation to 1,25(OH)2D, the active form.** (Sec. XI)"},
      {q:"Which does NOT increase 1-alpha-hydroxylase activity?", lvl:1, opts:["Increased PTH", "Hypercalcemia", "Hypophosphatemia", "Decreased 1,25(OH)2D"], a:1, r:"Regulators of 1-alpha-hydroxylase: increased PTH, hypocalcemia, hypophosphatemia, decreased 1,25(OH)2D and FGF-23. (Sec. XI)"},
      {q:"Intestinal calcium absorption by vitamin D occurs via:", lvl:1, opts:["TRPV5", "TRPV6", "RANKL", "Osteocalcin"], a:1, r:"Increased intestinal calcium absorption via TRPV6 activation; increased renal calcium absorption via TRPV5. (Sec. XI)"},
      {q:"Vitamin D works with PTH to release calcium from bone by enhancing:", lvl:1, opts:["RANKL, which activates osteoclasts", "Osteocalcin, which activates osteoblasts", "TRPV5, which activates renal reabsorption", "FGF-23, which activates phosphate excretion"], a:0, r:"Works with PTH to enhance RANKL, giving osteoclast activation and calcium release. (Sec. XI)"},
      {q:"Vitamin D promotes bone mineralization via:", lvl:1, opts:["RANKL activation", "Protein kinase C activation", "D-binding protein transport", "Osteocalcin synthesis"], a:3, r:"Promotes bone mineralization via osteocalcin synthesis. (Sec. XI)"},
      {q:"The non-genomic action of vitamin D is:", lvl:1, opts:["Binding the nuclear VDR together with RXR to regulate transcription", "Hydroxylation of 25(OH)D in the proximal tubule", "Direct inhibition of parathyroid hormone release", "Activation of protein kinase C, which opens calcium channels"], a:3, r:"Non-genomic actions: activates protein kinase C, which opens calcium channels. (Sec. XI)"},
      {q:"The deficiency threshold for vitamin D is 25(OH)D:", lvl:1, opts:["Under 20 ng/mL", "Under 115 ng/mL", "Under 60 percent of normal", "Below minus 3 standard deviations"], a:0, r:"Deficiency: under 20 ng/mL 25(OH)D. (Sec. XI)"},
      {q:"Which is a named risk group for vitamin D deficiency?", lvl:1, opts:["Patients taking long-term high-dose vitamin A supplementation", "Children between 6 months and 3 years of age", "Veiled females and women with frequent pregnancies", "Adolescent females with disordered eating"], a:2, r:"Risk groups: veiled females, frequent pregnancies, elderly, plus **workers in the North and South Pole**. (Sec. XI)"},
      {q:"The non-skeletal effects of vitamin D include:", lvl:1, opts:["Direct stimulation of erythropoiesis within the bone marrow compartment", "Regulation of hepatic clotting factor carboxylation", "Immune modulation through macrophages and TLR activation", "Maintenance of the rod and cone visual pigments"], a:2, r:"Non-skeletal effects: immune modulation, macrophages and TLR activation; granulomatous disease with possible hypercalcemia. (Sec. XI)"},
      {q:"Excess vitamin D intake causes:", lvl:1, opts:["Hypocalcemic tetany with bone deformity and growth retardation", "Pseudotumor cerebri and bone pain", "Hypercalcemia, bone pain, and renal soft tissue calcification", "Iron overload and calcium oxalate stones"], a:2, r:"Excess intake gives hypercalcemia, bone pain, soft tissue calcification of the kidney, with **metastatic calcification at rodenticide-level toxicity** in severe cases. (Sec. XI)"},
      {q:"Regarding sunlight and vitamin D toxicity:", lvl:1, opts:["Prolonged sunlight can cause hypercalcemia", "Sunlight toxicity occurs only in fair skin", "Sunlight cannot cause toxicity", "Sunlight raises 25(OH)D above the toxic range"], a:2, r:"**Sunlight cannot cause toxicity.** (Sec. XI)"},
      {q:"In the rachitic costochondral junction, the cartilage palisades are:", lvl:1, opts:["Lost", "Thickened and hypercellular", "Normal, with only the bone abnormal", "Replaced by fibrous tissue"], a:0, r:"Letter B shows the detail of a rachitic costochondral junction in which the palisades of cartilage are lost. (Sec. XI)"},
      {q:"In Figure No. 9, the paler trabeculae consist of:", lvl:1, opts:["Well-formed mineralized bone", "Uncalcified osteoid", "Hyaline cartilage matrix", "Fibrous scar tissue"], a:1, r:"Darker trabeculae are well-formed bone; paler trabeculae consist of uncalcified osteoid. (Sec. XI)"},
      {q:"The two types of bone formation recalled in the trans are:", lvl:1, opts:["Cortical and trabecular", "Primary and secondary ossification", "Appositional and interstitial", "Endochondral and intramembranous"], a:3, r:"Recall the two types of bone formation: endochondral and direct acquisition, intramembranous. (Sec. XI)"}
    ]},
    {key:"exam2", label:"Vitamin C, Obesity and Diet", items:[
      {q:"Vitamin C deficiency causes:", lvl:1, opts:["Pellagra", "Beriberi", "Scurvy", "Rickets"], a:2, r:"Deficiency causes scurvy, with bone disease in children and hemorrhage and poor wound healing in adults. (Sec. XII)"},
      {q:"Scurvy in children presents chiefly as:", lvl:1, opts:["Hemorrhage and poor wound healing", "Night blindness and xerophthalmia", "Bone disease", "Hypocalcemic tetany"], a:2, r:"Children: bone disease. Adult: hemorrhage and poor wound healing. (Sec. XII)"},
      {q:"The reason vitamin C deficiency affects both bone and vessels is that vitamin C is needed for:", lvl:1, opts:["Calcium absorption in the gut", "Collagen synthesis", "Visual pigment regeneration", "Hepatic carboxylation of clotting factors"], a:1, r:"Since vitamin C is needed for collagen synthesis. (Sec. XII)"},
      {q:"Limeys refers to:", lvl:1, opts:["Dutch sailors who developed scurvy on long voyages", "A nickname for citrus farmers in the Caribbean", "British sailors given lime juice to prevent scurvy", "Patients with calcium oxalate stones from vitamin C"], a:2, r:"History: limeys, British sailors given lime juice to prevent scurvy. (Sec. XII)"},
      {q:"Vitamin C in humans is:", lvl:1, opts:["Synthesized in the liver from glucose, as in most mammals", "Not synthesized, so it must be obtained from diet", "Synthesized by intestinal microflora", "Stored in large amounts in the liver"], a:1, r:"Source: cannot be synthesized by humans; obtained from diet. (Sec. XII)"},
      {q:"Vitamin C is found in:", lvl:1, opts:["Deep sea fish, ergosterol-containing plants, grains", "Yellow and green vegetables only", "Red meat and organ meats only", "Fruits, vegetables, milk, liver, fish"], a:3, r:"**Found in fruits, vegetables, milk, liver, fish.** (Sec. XII)"},
      {q:"Dietary adequacy of vitamin C is:", lvl:1, opts:["Rarely met without supplementation", "Met by all but the most restricted diets", "Met only by diets rich in citrus", "Impossible to achieve in temperate climates"], a:1, r:"Dietary adequacy: met by all but the most restricted diets. (Sec. XII)"},
      {q:"Vitamin C acts as a cofactor for:", lvl:1, opts:["1-alpha-hydroxylase acting in the proximal renal tubule", "Prolyl and lysyl hydroxylases in procollagen hydroxylation", "Hepatic gamma-carboxylase of clotting factors", "Aromatase in peripheral adipose tissue"], a:1, r:"Cofactor for prolyl and lysyl hydroxylases in procollagen hydroxylation. (Sec. XII)"},
      {q:"Defective procollagen hydroxylation leads to:", lvl:1, opts:["Unstable collagen with weak vessels and tissues", "Overproduction of collagen with fibrosis", "Impaired calcium binding to the bone matrix", "Accumulation of uncalcified osteoid in cartilage"], a:0, r:"Defective hydroxylation leads to unstable collagen, then weak vessels and tissues. (Sec. XII)"},
      {q:"Vitamin C is needed in neurotransmitter synthesis for the hydroxylation of:", lvl:1, opts:["Tryptophan to serotonin", "Tyrosine to dopamine", "Dopamine to norepinephrine", "Norepinephrine to epinephrine"], a:2, r:"**Needed for hydroxylation of dopamine to norepinephrine.** (Sec. XII)"},
      {q:"The vascular manifestations of scurvy are:", lvl:1, opts:["Thrombosis of small and medium vessels", "Vasculitis with fibrinoid necrosis", "Petechiae, ecchymoses, and gum bleeding", "Aneurysm formation in the large arteries"], a:2, r:"Fragile blood vessels leading to petechiae, ecchymoses, gum bleeding. (Sec. XII)"},
      {q:"Bone disease in childhood scurvy results from:", lvl:1, opts:["Lack of mineralization of normal osteoid", "Excessive osteoclast activation by RANKL", "Defective osteoid formation", "Loss of cartilage palisades at the growth plate"], a:2, r:"Bone disease in growing children, defective osteoid formation. (Sec. XII)"},
      {q:"The anemia of scurvy is due to:", lvl:1, opts:["Megaloblastic change from folate deficiency", "Hemolysis from oxidant stress", "Chronic bleeding and poor iron absorption", "Marrow aplasia from a toxic metabolite"], a:2, r:"Anemia due to chronic bleeding and poor iron absorption. (Sec. XII)"},
      {q:"Which group is specifically noted to develop scurvy from poor intake?", lvl:1, opts:["Pregnant women in the first trimester", "Children between 6 months and 3 years", "Patients on long-term parenteral nutrition", "Alcoholic patients"], a:3, r:"Seen in alcoholic patients because of poor vitamin C intake. (Sec. XII)"},
      {q:"Vitamin C excess is rare because:", lvl:1, opts:["It is stored in the liver with a long biological half life", "It is degraded by intestinal microflora", "It is water-soluble, with poor absorption and rapid urinary excretion", "It binds irreversibly to plasma proteins"], a:2, r:"Rare since it is water-soluble, you tend to excrete it in the urine, and the reason for low toxicity is poor absorption and rapid urinary excretion. (Sec. XII)"},
      {q:"Megadoses of vitamin C for the common cold are:", lvl:1, opts:["Not proven to prevent or cure it", "Proven to shorten its duration by half", "Proven effective only in children", "Contraindicated because of oxalate stones"], a:0, r:"Megadoses prevent or cure common cold is not proven. (Sec. XII)"},
      {q:"Randomized trials of large-dose vitamin C showed no protective effect against:", lvl:1, opts:["Scurvy, anemia, gum bleeding, and impaired wound healing", "Cancer, cardiovascular disease, cataracts, macular degeneration", "Iron overload and calcium oxalate stones", "Hemolysis in patients with G6PD deficiency"], a:1, r:"Randomized clinical trials of large doses of vitamin C have failed to identify any protective effect against cancer development, cardiovascular disease, or cataracts and macular degeneration {BK}. (Sec. XII)"},
      {q:"A rare outcome of vitamin C excess in G6PD deficiency is:", lvl:1, opts:["Megaloblastic anemia", "Iron deficiency anemia", "Aplastic anemia", "Hemolytic anemia"], a:3, r:"**Hemolytic anemia in individuals with G6PD deficiency.** (Sec. XII)"},
      {q:"Vitamin C excess can cause which type of kidney stone?", lvl:1, opts:["Calcium oxalate", "Uric acid stones", "Struvite", "Cystine"], a:0, r:"**Calcium oxalate kidney stones.** (Sec. XII)"},
      {q:"Obesity is defined as:", lvl:1, opts:["Body weight more than 20 percent above the ideal", "A body mass index above 25 kg per metre squared", "Waist circumference above a sex-specific threshold", "Excess body fat accumulation that impairs health"], a:3, r:"Definition: excess body fat accumulation that impairs health. (Sec. XIII)"},
      {q:"Body mass index is calculated as:", lvl:1, opts:["Weight in kilograms divided by standing height in metres", "Weight in kilograms divided by height in metres squared", "Height in metres squared divided by weight in kilograms", "Weight in pounds divided by height in inches"], a:1, r:"Body Mass Index equals weight in kg over height in metres squared. (Sec. XIII)"},
      {q:"The normal BMI range is:", lvl:1, opts:["25 to 30 kg per metre squared, the overweight band", "18.5 to 25 kg per metre squared", "20 to 28 kg per metre squared", "Under 18.5 kg per metre squared"], a:1, r:"Normal: 18.5 to 25 kg/m2. Overweight: 25 to 30. Obese: over 30. (Sec. XIII)"},
      {q:"Global obesity prevalence in 2023 was:", lvl:1, opts:["39 percent of the population", "51 percent of the population", "41.9 percent of the population", "20 percent of the population"], a:0, r:"Global prevalence 2023: 39% of population, projected 51% by 2035. (Sec. XIII)"},
      {q:"Obesity in U.S. adults in 2020 was:", lvl:1, opts:["41.9 percent", "39 percent, matching the global figure", "20 percent, the childhood figure", "51 percent, the 2035 projection"], a:0, r:"U.S. 2020: 41.9% adults, 20% children. (Sec. XIII)"},
      {q:"The annual global cost of obesity is:", lvl:1, opts:["4.3 billion dollars", "4.3 trillion dollars", "430 million dollars", "Not estimated in the trans"], a:1, r:"Public health impact: 4.3 trillion dollars annual global cost. (Sec. XIII)"},
      {q:"The pathophysiology of obesity is described as:", lvl:1, opts:["A primary defect of adipocyte differentiation", "A failure of thyroid thermogenic regulation", "A disorder of energy homeostasis", "An inherited defect of leptin production"], a:2, r:"Pathophysiology: disorder of energy homeostasis, controlled by the **hypothalamic lipostat**. (Sec. XIV)"},
      {q:"The afferent signals to the lipostat are:", lvl:1, opts:["Cortisol, thyroxine, and growth hormone together", "TNF, IL-6, and C-reactive protein", "Leptin, insulin, ghrelin, GLP-1, PYY", "Adiponectin, IGF-1, and SHBG"], a:2, r:"Afferent signals: leptin, insulin, ghrelin, GLP-1, PYY. (Sec. XIV)"},
      {q:"POMC and CART neurons produce:", lvl:1, opts:["Increased food intake together with decreased energy expenditure", "Increased food intake and increased expenditure", "No change in intake but increased thermogenesis", "Decreased food intake together with increased energy expenditure"], a:3, r:"POMC/CART neurons lead to decreased food intake, increased energy expenditure. (Sec. XIV)"},
      {q:"NPY and AgRP neurons produce:", lvl:1, opts:["Increased food intake together with decreased energy expenditure", "Decreased food intake together with increased energy expenditure", "Decreased food intake with no change in expenditure", "Increased thermogenesis in brown adipose tissue"], a:0, r:"Neuropeptide Y and agouti related peptide neurons lead to increased food intake, decreased energy expenditure. (Sec. XIV)"},
      {q:"In the trans's gloss, catabolic and anabolic pathways are:", lvl:1, opts:["Both are breakdown pathways, differing only in their rate", "Both build-up, differing only in substrate", "Independent, with no interaction between them", "Breakdown and build-up, which oppose each other"], a:3, r:"Catabolic is breakdown; anabolic is build-up. They oppose each other. (Sec. XIV)"},
      {q:"Leptin is secreted by:", lvl:1, opts:["Fat cells", "Pancreatic beta cells", "Gastric parietal cells", "Intestinal L cells"], a:0, r:"Leptin: secreted by fat cells. Signals energy sufficiency. (Sec. XIV)"},
      {q:"Leptin signals:", lvl:1, opts:["Energy deficiency", "Acute hypoglycemia", "Energy sufficiency", "Chronic inflammation"], a:2, r:"Signals energy sufficiency. (Sec. XIV)"},
      {q:"Leptin acts centrally by:", lvl:1, opts:["Stimulating POMC and CART and inhibiting NPY and AgRP", "Stimulating NPY and AgRP while inhibiting POMC and CART neurons", "Stimulating both neuron populations equally", "Acting only on second order neurons downstream"], a:0, r:"Stimulates POMC/CART, inhibits NPY/AgRP. (Sec. XIV)"},
      {q:"The net effect of leptin is:", lvl:1, opts:["More food intake together with less energy expenditure", "Less food intake and less energy expenditure", "No change in intake with increased storage", "Less food intake and more energy expenditure"], a:3, r:"Effect: less food intake and more energy expenditure. (Sec. XIV)"},
      {q:"In obesity, leptin signalling fails because of:", lvl:1, opts:["An absolute deficiency of leptin in the circulating plasma", "Leptin resistance, causing impaired appetite suppression", "Destruction of POMC and CART neurons", "Loss of adipose tissue leptin secretion"], a:1, r:"Leptin resistance in obesity causing impaired appetite suppression. (Sec. XIV)"},
      {q:"Ghrelin:", lvl:1, opts:["Decreases appetite and increases insulin", "Increases appetite", "Increases energy expenditure", "Signals energy sufficiency like leptin"], a:1, r:"**Ghrelin increases appetite**, while PYY, GLP-1, GIP decrease appetite and increase insulin. (Sec. XIV)"},
      {q:"PYY, GLP-1 and GIP together:", lvl:1, opts:["Increase appetite and decrease insulin secretion", "Increase appetite and increase insulin", "Decrease appetite and increase insulin", "Have no effect on insulin secretion"], a:2, r:"PYY, GLP-1, GIP: decrease appetite, increase insulin. (Sec. XIV)"},
      {q:"GLP-1 agonists such as Ozempic act by:", lvl:1, opts:["Blocking ghrelin release from the gastric parietal cells", "Restoring hypothalamic leptin sensitivity", "Increasing brown adipose thermogenesis directly", "Decreasing weight and increasing insulin sensitivity"], a:3, r:"GLP-1 agonists decrease weight and increase insulin sensitivity. Example: Ozempic stimulates the GLP-1 pathway. (Sec. XIV)"},
      {q:"Adiponectin is described as:", lvl:1, opts:["The hunger hormone of the stomach", "The energy sufficiency signal from fat", "An inflammatory cytokine of adipose tissue", "The fat burning molecule"], a:3, r:"**Adiponectin: the fat burning molecule.** (Sec. XIV)"},
      {q:"Adiponectin acts by:", lvl:1, opts:["Decreasing fatty acid oxidation while increasing hepatic glucose production", "Stimulating NPY and AgRP neurons centrally", "Increasing fatty acid oxidation and decreasing glucose production", "Increasing adipocyte cytokine release"], a:2, r:"**Increased fatty acid oxidation, decreased glucose production.** (Sec. XIV)"},
      {q:"Adiponectin levels in obesity are:", lvl:1, opts:["Low, giving insulin resistance and inflammation", "High, giving increased fatty acid oxidation in muscle", "Unchanged, with resistance developing instead", "High in white fat and low in brown fat"], a:0, r:"Low in obesity, giving insulin resistance and inflammation. (Sec. XIV)"},
      {q:"White and brown adipose tissue differ in that:", lvl:1, opts:["Brown adipose stores energy and white adipose performs thermogenesis", "White stores energy and brown performs thermogenesis", "Only brown fat secretes inflammatory cytokines", "Only white fat secretes leptin and adiponectin"], a:1, r:"White is energy storage against brown, which is thermogenesis. (Sec. XIV)"},
      {q:"Adipose tissue secretes which cytokines?", lvl:1, opts:["IL-1 and CRP", "TNF and IL-6", "Interferon gamma and IL-2", "Erythropoietin and thrombopoietin"], a:1, r:"Secretes cytokines, TNF and IL-6, giving chronic inflammation. (Sec. XIV)"},
      {q:"Metabolic syndrome consists of:", lvl:1, opts:["Obesity, hypertension, and hypercholesterolemia without inflammation", "Insulin resistance with normal body fat distribution", "Central obesity, insulin resistance, dyslipidemia, inflammation", "Dyslipidemia with hepatic steatosis and no obesity"], a:2, r:"**Central obesity, insulin resistance, dyslipidemia, inflammation.** (Sec. XV)"},
      {q:"Which is NOT a listed major association of metabolic syndrome?", lvl:1, opts:["Type 2 diabetes", "Rheumatoid arthritis", "NAFLD", "Obstructive sleep apnea"], a:1, r:"Major associations: type 2 diabetes, CVD, NAFLD, cholelithiasis, OSA, osteoarthritis. (Sec. XV)"},
      {q:"The inflammatory markers raised in obesity are:", lvl:1, opts:["IL-4, IL-5, and IL-13", "CRP, TNF, and IL-1", "Interferon alpha and beta", "Complement C3 and C4"], a:1, r:"Inflammatory state: increased CRP, TNF, IL-1, giving vascular and metabolic injury. (Sec. XV)"},
      {q:"Which cancers are increased in obesity?", lvl:1, opts:["Lung, bladder, and skin cancers of environmental origin", "Breast, colon, endometrial, liver, pancreas, kidney", "Gastric, esophageal, and oral cavity", "Leukemia, thyroid, and bone"], a:1, r:"Increased risk for breast, colon, endometrial, liver, pancreas, and kidney cancers. (Sec. XV)"},
      {q:"The insulin pathway linking obesity to cancer runs:", lvl:1, opts:["Hyperinsulinemia to decreased IGF-1 and then to increased apoptosis", "Hypoinsulinemia to increased adiponectin to proliferation", "Insulin resistance to decreased estrogen to proliferation", "Hyperinsulinemia to increased IGF-1 to increased cell proliferation"], a:3, r:"Hyperinsulinemia leads to increased IGF-1, which leads to increased cell proliferation. (Sec. XV)"},
      {q:"Decreased adiponectin contributes to cancer by:", lvl:1, opts:["Decreasing apoptosis and increasing proliferation", "Increasing apoptosis while decreasing cellular proliferation", "Raising estrogen bioavailability directly", "Suppressing chronic inflammation"], a:0, r:"Decreased adiponectin gives decreased apoptosis and increased proliferation. (Sec. XV)"},
      {q:"Per Figure No. 12, the mediator tying obesity to cancer is:", lvl:1, opts:["The insulin growth factor axis, IGF-1", "The leptin and POMC signalling axis", "The RANKL and osteoclast axis", "The RXR and PPAR axis"], a:0, r:"Insulin growth factor axis or IGF-1, the mediator, leading to hyperinsulinemia, then an increase in cell proliferation and decrease in apoptosis. (Sec. XV)"},
      {q:"Cancer incidence varies across geographic regions by up to:", lvl:1, opts:["10-fold", "1000-fold", "100-fold", "2-fold"], a:2, r:"Cancer incidence varies widely across geographic regions, up to 100-fold. (Sec. XVI)"},
      {q:"The migration example given for diet and cancer is:", lvl:1, opts:["Falling gastric cancer rates among European migrants to the U.S.", "Rising colon cancer rates among Japanese migrants to the U.S.", "Rising breast cancer rates among African migrants", "Falling liver cancer rates among Chinese migrants"], a:1, r:"Example: rising colon cancer rates among Japanese migrants to the U.S. (Sec. XVI)"},
      {q:"The three diet-related carcinogenesis factors are:", lvl:1, opts:["Exogenous carcinogens, endogenous carcinogen formation, lack of protective nutrients", "Excess dietary fat, deficient dietary fiber, excess calories, and low antioxidants", "Nitrosamines, aflatoxin, and bile acids", "Vitamin deficiency, obesity, and alcohol"], a:0, r:"Three diet-related carcinogenesis factors: exogenous carcinogens, endogenous carcinogen formation, lack of protective nutrients. (Sec. XVI)"},
      {q:"Aflatoxin causes:", lvl:1, opts:["Gastric cancer of the antrum", "Colon cancer", "Bladder cancer", "Hepatocellular carcinoma"], a:3, r:"Aflatoxin leads to hepatocellular carcinoma, with a TP53 codon 249 mutation. (Sec. XVI)"},
      {q:"The specific mutation caused by aflatoxin is in:", lvl:1, opts:["Codon 12 of the KRAS gene", "The RB1 tumor suppressor gene", "The APC gene on chromosome 5", "Codon 249 of the TP53 gene"], a:3, r:"Causes a specific mutation in codon 249 of the TP53 gene, and is linked to hepatocellular carcinoma, especially with hepatitis B. (Sec. XVI)"},
      {q:"Nitrosamines and nitrosamides are associated with:", lvl:1, opts:["Colon cancer", "Hepatocellular carcinoma", "Endometrial cancer", "Gastric cancer of the antrum"], a:3, r:"Nitrosamines and nitrosamides lead to gastric cancer. (Sec. XVI)"},
      {q:"Nitrosamines are formed from:", lvl:1, opts:["Bile acids acted on by the resident colonic bacteria", "Nitrites and nitrates plus amines in the gut", "Aflatoxin metabolized in the liver", "Saturated fats oxidized in the stomach"], a:1, r:"Formed from nitrites and nitrates, from preservatives and vegetables, plus amines in gut, and **may form in the stomach**. (Sec. XVI)"},
      {q:"The colon cancer mechanism given for a high fat, low fiber diet is:", lvl:1, opts:["Direct mucosal irritation of the colon by dietary fat", "Nitrosamine formation within the colonic lumen", "Increased bile acids giving bacterial carcinogens", "Depletion of protective antioxidant vitamins"], a:2, r:"High fat plus low fiber leads to increased bile acids, then bacterial carcinogens. (Sec. XVI)"},
      {q:"Fiber protects against colon cancer by:", lvl:1, opts:["Neutralizing bile acids chemically within the colonic lumen", "Binding carcinogens and reducing mucosal exposure", "Increasing the number of protective gut bacteria", "Accelerating hepatic clearance of carcinogens"], a:1, r:"Fiber protects by binding carcinogens, reducing mucosal exposure. (Sec. XVI)"},
      {q:"Vitamins C and E, beta-carotene and selenium as anticancer agents are:", lvl:1, opts:["Proven to reduce both colon and breast cancer risk", "Proven harmful and therefore contraindicated", "Effective only when given together with vitamin D", "Of unproven benefit with no proven anticancer effect"], a:3, r:"Vitamins C, E, beta-carotene, selenium, as antioxidants, show unproven benefit with no proven anticancer effect. (Sec. XVI)"},
      {q:"Vitamin D deficiency has been linked to cancers of the:", lvl:1, opts:["Lung, bladder, and skin cancers of environmental origin", "Colon, prostate, and breast", "Stomach, liver, and pancreas", "Thyroid, bone, and marrow"], a:1, r:"Vitamin D deficiency is linked to colon, prostate, breast cancers. (Sec. XVI)"},
      {q:"Low sodium intake is advised because:", lvl:1, opts:["It reduces the risk of gastric cancer arising from dietary nitrosamines", "It prevents diverticulosis of the colon", "It lowers serum cholesterol by 10 to 15 percent", "It helps prevent hypertension, since where sodium goes, water goes"], a:3, r:"Low sodium intake helps prevent hypertension. **Where sodium goes, water goes.** (Sec. XVII)"},
      {q:"High fiber intake may prevent:", lvl:1, opts:["Hypertension in adults", "Cholelithiasis", "Diverticulosis", "Osteoarthritis"], a:2, r:"**High fiber intake may prevent diverticulosis.** (Sec. XVII)"},
      {q:"Caloric restriction:", lvl:1, opts:["Increases lifespan in humans through a fully proven mechanism", "Has been shown to have no effect in any species", "Increases lifespan in animal studies by an unclear mechanism", "Shortens lifespan by inducing a catabolic state"], a:2, r:"Caloric restriction increases lifespan in animal studies, mechanism unclear. (Sec. XVII)"},
      {q:"The claim that garlic protects against heart disease is:", lvl:1, opts:["Unproven", "Proven in randomized trials", "Proven only in observational studies", "Disproven and now regarded as harmful"], a:0, r:"Garlic is claimed to protect against heart disease, which is unproven. (Sec. XVII)"},
      {q:"Replacing saturated fats with polyunsaturated fats decreases cholesterol by:", lvl:1, opts:["10 to 15 percent", "30 to 40 percent of baseline", "1 to 2 percent", "Over 50 percent"], a:0, r:"Reducing saturated fats to polyunsaturated fats decreases cholesterol 10 to 15%. (Sec. XVII)"},
      {q:"The current evidence on omega-3 fish oils is that they:", lvl:1, opts:["Are proven to prevent myocardial infarction in healthy adults", "Increase serum cholesterol and should be avoided", "Act only in patients with established disease", "Were once thought protective, but meta-analyses show little or no effect"], a:3, r:"Omega-3 fish oils were once thought protective, but meta-analyses show little or no effect. (Sec. XVII)"},
      {q:"The trans defines atherosclerosis for the class as:", lvl:1, opts:["Plaque in the blood vessels that causes heart attack when it ruptures", "Fatty change within the hepatocytes caused by excess dietary fat", "Chronic inflammation of the arterial adventitia", "Calcification of the medial layer of large arteries"], a:0, r:"A process where you have your plaque in the blood vessels that causes heart attack when it ruptures. (Sec. XVII)"},
      {q:"On primary prevention, the trans states that dietary modification:", lvl:1, opts:["Reverses coronary plaques that are already established", "Has no role before disease is established", "Is effective only alongside drug therapy", "May prevent coronary artery disease in healthy individuals"], a:3, r:"Dietary modification may prevent coronary artery disease in healthy individuals. (Sec. XVII)"},
      {q:"The conclusion of the module is that:", lvl:1, opts:["No single anti-cancer or life-extending diet is proven", "A Mediterranean diet is proven to extend lifespan", "Antioxidant supplementation is the best prevention", "Caloric restriction should be recommended to all adults"], a:0, r:"No single anti-cancer or life-extending diet is proven. Healthy balanced nutrition and weight control remain the best preventive measures. (Sec. XVII)"}
    ]},
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 2-year-old brought in after a new sibling was born has pitting edema of both legs, a distended abdomen, pale fine hair and peeling skin. Subcutaneous fat is preserved. The diagnosis is:", lvl:3, opts:["Marasmus", "Anorexia nervosa of childhood", "Kwashiorkor", "Severe vitamin D deficiency"], a:2, r:"Kwashiorkor is caused by protein deficiency greater than total calorie loss, classically **as a result of weaning**, with **edema from hypoalbuminemia**, **flaky paint lesions**, and subcutaneous fat and muscle relatively spared. (Sec. V)"},
      {q:"In that child the edema arises because:", lvl:3, opts:["Oncotic pressure surpasses hydrostatic pressure as serum albumin falls", "Lymphatic drainage is obstructed by hepatic enlargement", "Hydrostatic pressure surpasses oncotic pressure as albumin falls", "Renal sodium retention expands the extracellular volume"], a:2, r:"An imbalance between oncotic and hydrostatic pressure; hydrostatic pressure surpasses oncotic pressure, leading to edema. (Sec. V)"},
      {q:"The mother reports the child eats plenty of rice and cassava. This is consistent with kwashiorkor because:", lvl:3, opts:["Carbohydrate intake directly inhibits hepatic albumin synthesis", "Caloric intake can be met while protein intake remains lacking", "Cassava contains a toxin that destroys dietary protein", "Rice interferes with intestinal amino acid absorption"], a:1, r:"Sometimes patients with kwashiorkor achieve their total caloric intake, but the protein intake is lacking, such as having a carbohydrate-rich diet, rice, kamoteng kahoy. (Sec. V)"},
      {q:"A 10-month-old is severely wasted with prominent ribs, thin limbs and a head that looks too large for the body. There is no edema and albumin is normal. The diagnosis is:", lvl:3, opts:["Marasmus", "Kwashiorkor", "Inflammation-driven malnutrition", "Rickets with failure to thrive"], a:0, r:"Marasmus: caused by severe caloric deficiency affecting somatic protein stores, with old man facies, large head, thin limbs and **normal or mildly low serum albumin**. (Sec. IV)"},
      {q:"That infant's fat stores are being actively broken down because:", lvl:3, opts:["Low leptin raises cortisol, which drives lipolysis", "High leptin suppresses insulin, which drives lipolysis", "Adiponectin falls, which raises hepatic glucose output", "Cytokines from chronic inflammation drive catabolism"], a:0, r:"Low leptin leads to increased cortisol, then lipolysis, which is an adaptive response of the body to increase stress response. (Sec. IV)"},
      {q:"A field worker screening children for severe acute malnutrition measures mid-upper arm circumference. The cutoff is:", lvl:3, opts:["Under 60 percent of normal weight", "Below minus 1 standard deviation", "Under 20 ng/mL of 25(OH)D", "Under 115 mm"], a:3, r:"Diagnostic criteria: mid-upper arm circumference under 115 mm. (Sec. III)"},
      {q:"Two children are compared. One is lethargic with poor appetite, the other alert, irritable and a voracious feeder. The first and second respectively are:", lvl:3, opts:["Marasmus and kwashiorkor", "Both kwashiorkor at different stages", "Both marasmus at different stages", "Kwashiorkor and marasmus"], a:3, r:"Kwashiorkor: **lethargic** with **poor appetite**. Marasmus: alert and irritable and a **voracious feeder**. (Sec. V)"},
      {q:"An 82-year-old with advanced dementia in a nursing home has lost fat and muscle and now has ankle edema. The most likely mechanism is:", lvl:3, opts:["Inflammation-driven catabolism arising from an undiagnosed occult malignancy", "Protein-losing enteropathy from an inflammatory bowel disease", "Energy and nutrient deficiency from feeding that does not meet caloric and protein needs", "Hepatic failure with impaired albumin synthesis"], a:2, r:"Malnutrition in developed settings is common in elderly, chronically ill, bedridden patients, also Alzheimer, Parkinson, dementia patients, because their feeding is not enough for their caloric needs, especially protein. (Sec. VI)"},
      {q:"A patient with metastatic lung cancer keeps eating but continues to lose weight, with a normocytic anemia. The mechanism is:", lvl:3, opts:["Simple inadequate oral intake caused by the anorexia of malignancy", "Malabsorption from infiltration of the small bowel", "Protein loss through a tumor-associated nephropathy", "Cytokine-induced catabolism, so food intake is catabolized and wasted"], a:3, r:"**Inflammation-driven malnutrition, cytokine-induced catabolism**, where food intake is catabolized due to inflammations, so it is wasted, usually with **anemia of chronic diseases**. (Sec. VI)"},
      {q:"A 19-year-old woman weighing 38 kg insists she is fat. She has amenorrhea, bradycardia and dry scaly skin. The diagnosis is:", lvl:3, opts:["Anorexia nervosa", "Bulimia", "Severe acute malnutrition from poverty", "Hyperthyroidism with weight loss"], a:0, r:"Anorexia nervosa: severe restriction of food intake leading to significant weight loss, with **an imbalance in the perception**, and amenorrhea, cold intolerance, bradycardia, constipation, dry and scaly skin. (Sec. VII)"},
      {q:"Her amenorrhea is explained by:", lvl:3, opts:["Primary ovarian failure from autoimmune destruction", "Decreased GnRH leading to decreased LH and FSH", "Hyperprolactinemia suppressing the gonadal axis", "Excess peripheral aromatization of androgens"], a:1, r:"Endocrine effects: amenorrhea, decreased GnRH leading to decreased LH and FSH, the result of hormonal imbalances. (Sec. VII)"},
      {q:"A bone marrow biopsy in that patient shows marrow fat replaced by gelatinous material. This finding is:", lvl:3, opts:["A nonspecific feature of any severe malnutrition", "Diagnostic of inflammation-driven catabolism", "Pathognomonic of anorexia nervosa", "Characteristic of bulimia rather than anorexia"], a:2, r:"Gelatinous bone marrow transformation, pathognomonic. (Sec. VII)"},
      {q:"That patient suddenly collapses with a ventricular arrhythmia. The electrolyte to check is:", lvl:3, opts:["Potassium", "Calcium", "Magnesium alone", "Phosphate"], a:0, r:"Major complications: hypokalemia leading to cardiac arrhythmia and sudden death, because potassium is needed for heart contraction. (Sec. VII)"},
      {q:"A 20-year-old of normal weight reports binge eating followed by self-induced vomiting. Gonadotropins are normal. The diagnosis is:", lvl:3, opts:["Anorexia nervosa", "Metabolic syndrome", "Bulimia", "Inflammation-driven malnutrition"], a:2, r:"Bulimia: recurrent binge eating followed by purging, with weight and gonadotropin levels usually near normal. (Sec. VIII)"},
      {q:"Comparing that patient with the anorexia nervosa patient, which is true?", lvl:3, opts:["Only anorexia nervosa carries a risk of sudden death", "Only bulimia causes menstrual irregularity", "Both can die from hypokalemic arrhythmia", "Bulimia is the rarer of the two disorders"], a:2, r:"Both list hypokalemia leading to arrhythmias and sudden death, and bulimia is more common than anorexia nervosa. (Secs. VII and VIII)"},
      {q:"A patient with fat malabsorption from chronic pancreatitis is at particular risk of deficiency of:", lvl:3, opts:["The B-complex vitamins and vitamin C", "Vitamins A, D, E, and K", "Vitamin C alone", "Niacin and biotin, which are endogenously made"], a:1, r:"Fat-soluble: A, D, E, K, stored easily but poorly absorbed in fat metabolism problems. (Sec. IX)"},
      {q:"A patient on long-term broad-spectrum antibiotics develops a bleeding tendency. The vitamin affected is:", lvl:3, opts:["Vitamin K, normally made by intestinal microflora", "Vitamin C, which cannot be synthesized at all in humans", "Vitamin D, normally made from precursor steroids", "Niacin, normally made from tryptophan"], a:0, r:"Vitamin K and biotin are made by intestinal microflora, and vitamin K deficiency gives a bleeding diathesis. (Sec. IX)"},
      {q:"A child in a low-resource setting cannot see at dusk and has foamy white patches on the conjunctiva. The deficiency is:", lvl:3, opts:["Vitamin D", "Vitamin C", "Vitamin B12", "Vitamin A"], a:3, r:"Ocular manifestations: night blindness, xerophthalmia, Bitot spots, keratomalacia. (Sec. X)"},
      {q:"The night blindness in that child reflects failure of:", lvl:3, opts:["Retinoic acid acting at the RAR and RXR receptors", "RXR and PPAR interaction in lipid metabolism", "Carotenoid conversion in the intestinal mucosa", "Retinal forming rhodopsin in the rods"], a:3, r:"Retinal forms visual pigments, rhodopsin in rods; deficiency gives impaired dark adaptation, night blindness. (Sec. X)"},
      {q:"The same child has rough bumpy skin and, on biopsy of a bronchus, squamous epithelium where columnar cells belong. The mechanism is loss of:", lvl:3, opts:["Retinal binding to opsin within the retinal photoreceptors", "Retinoic acid signalling through RAR and RXR", "Vitamin D binding to the nuclear VDR", "Collagen hydroxylation by prolyl hydroxylase"], a:1, r:"Retinoic acid activates RAR/RXR receptors, which regulates epithelial differentiation. Deficiency gives squamous metaplasia leading to keratinization, and **follicular hyperkeratosis**. (Sec. X)"},
      {q:"A patient after bariatric surgery should be monitored for deficiency of:", lvl:3, opts:["Vitamin C, because of reduced fruit intake", "Niacin, because tryptophan absorption falls", "Potassium, because of ongoing vomiting", "Vitamin A, among the fat-soluble vitamins"], a:3, r:"Deficiency causes: malnutrition, fat malabsorption, infections, bariatric surgery, chronic mineral oil use. (Sec. X)"},
      {q:"A patient with acute promyelocytic leukemia is started on all-trans-retinoic acid. The complication to anticipate is:", lvl:3, opts:["Pseudotumor cerebri from retinoid excess", "DIC, to which APML is vulnerable", "Teratogenicity in a male patient", "Hypercalcemia with renal calcification"], a:1, r:"Acute promyelocytic leukemia, all-trans-retinoic acid. **APML is vulnerable to DIC.** (Sec. X)"},
      {q:"A woman planning pregnancy asks about high-dose vitamin A supplements. The correct advice is:", lvl:3, opts:["Take them, because they prevent neural tube defects", "Avoid them, because vitamin A is teratogenic", "Take them only in the first trimester", "They are safe at any dose because A is stored in liver"], a:1, r:"**Teratogenic: avoid in pregnancy.** (Sec. X)"},
      {q:"A patient on long-term retinoid therapy develops headache and papilledema. This is:", lvl:3, opts:["Pseudotumor cerebri from chronic vitamin A toxicity", "Acute vitamin A toxicity with vomiting and blurred vision", "Hypercalcemia from coexisting vitamin D excess", "A paraneoplastic effect of the underlying leukemia"], a:0, r:"**Chronic: bone pain, weight loss, pseudotumor cerebri.** (Sec. X)"},
      {q:"A 14-month-old with bowed legs and widened wrists has low calcium and phosphate. The costochondral junction shows loss of cartilage palisades. The diagnosis is:", lvl:3, opts:["Osteomalacia", "Rickets", "Scurvy with defective osteoid", "Kwashiorkor with bone involvement"], a:1, r:"**Children: rickets.** The rachitic junction shows that the palisades of cartilage are lost, with **paler trabeculae of uncalcified osteoid**. (Sec. XI)"},
      {q:"An adult with the same biochemical picture and bone pain has:", lvl:3, opts:["Rickets", "Osteomalacia", "Osteoporosis from estrogen deficiency", "Metastatic calcification from vitamin D excess"], a:1, r:"**Children: rickets. Adults: osteomalacia.** (Sec. XI)"},
      {q:"A veiled woman with multiple pregnancies and little sun exposure has 25(OH)D of 12 ng/mL. This is:", lvl:3, opts:["Normal, since the threshold is under 10 ng/mL", "Toxic, since the threshold is over 10 ng/mL", "Uninterpretable without the active 1,25(OH)2D level", "Deficiency, since the threshold is under 20 ng/mL"], a:3, r:"Deficiency: under 20 ng/mL 25(OH)D, and the risk groups are veiled females, frequent pregnancies, elderly. (Sec. XI)"},
      {q:"A patient with chronic kidney disease has low calcium despite adequate sun exposure and dietary intake. The defective step is:", lvl:3, opts:["25-hydroxylation in the liver", "Conversion of 7-dehydrocholesterol in the skin", "1-alpha-hydroxylation in the kidney", "Transport bound to D-binding protein"], a:2, r:"Kidney: 1-alpha-hydroxylation to 1,25(OH)2D, the active form, so **renal disorders** are a listed cause of deficiency. (Sec. XI)"},
      {q:"A patient with sarcoidosis develops hypercalcemia. The vitamin D link is:", lvl:3, opts:["Granulomas sequester vitamin D, lowering calcium", "Granulomatous disease can cause hypercalcemia", "Sunlight exposure in sarcoidosis causes toxicity", "Sarcoidosis blocks renal 1-alpha-hydroxylation"], a:1, r:"Non-skeletal effects: immune modulation, macrophages and TLR activation; granulomatous disease leading to possible hypercalcemia. (Sec. XI)"},
      {q:"A patient who sunbathes daily asks whether they can overdose on vitamin D from sunlight. The answer is:", lvl:3, opts:["No, sunlight cannot cause toxicity", "Yes, if exposure exceeds four hours per day", "Yes, but only in people with very fair skin", "Only if they also take dietary supplements"], a:0, r:"**Sunlight cannot cause toxicity.** (Sec. XI)"},
      {q:"A patient taking very high dose vitamin D supplements has hypercalcemia, bone pain and renal calcification. This is:", lvl:3, opts:["Chronic vitamin A toxicity with bone pain and weight loss", "Hyperparathyroidism unrelated to the supplement", "Metabolic syndrome with vascular calcification", "Vitamin D toxicity with soft tissue calcification"], a:3, r:"Toxicity: excess intake leading to hypercalcemia, bone pain, soft tissue calcification of the kidney. (Sec. XI)"},
      {q:"An elderly man living alone on tea and toast has perifollicular hemorrhages, bleeding gums and a wound that will not heal. The diagnosis is:", lvl:3, opts:["Rickets", "Pellagra", "Scurvy", "Kwashiorkor"], a:2, r:"Deficiency causes scurvy, and the causes are poor diet, elderly, alcohol use disorder, living alone, dialysis, food faddism, unsupplemented infant formula. (Sec. XII)"},
      {q:"The bleeding in that patient occurs because vitamin C is a cofactor for:", lvl:3, opts:["Gamma-carboxylation of the clotting factors within the liver", "Prolyl and lysyl hydroxylases in procollagen hydroxylation", "Platelet cyclooxygenase in thromboxane synthesis", "Factor VIII synthesis in vascular endothelium"], a:1, r:"Cofactor for prolyl and lysyl hydroxylases in procollagen hydroxylation. Defective hydroxylation gives unstable collagen, then weak vessels and tissues. (Sec. XII)"},
      {q:"That patient is also anemic. The explanation given in the trans is:", lvl:3, opts:["Megaloblastic change from associated folate deficiency", "Chronic bleeding together with poor iron absorption", "Hemolysis from oxidant stress on the red cell", "Marrow suppression by the underlying malnutrition"], a:1, r:"Anemia due to chronic bleeding and poor iron absorption. (Sec. XII)"},
      {q:"A patient takes 5 g of vitamin C daily for colds. The risks you should mention are:", lvl:3, opts:["Hypercalcemia, bone pain, and renal soft tissue calcification", "Pseudotumor cerebri and teratogenicity", "Iron overload, hemolysis in G6PD deficiency, oxalate stones", "Hypokalemia with cardiac arrhythmia"], a:2, r:"Outcomes, rare: increased absorption leading to iron overload; hemolytic anemia in individuals with G6PD deficiency; calcium oxalate kidney stones. (Sec. XII)"},
      {q:"The same patient asks whether the megadoses will prevent colds. The evidence-based answer is:", lvl:3, opts:["Proven effective for the common cold, though not for cancer or heart disease", "Proven for cancer prevention but not for colds", "Not proven, and large-dose trials found no protective effect on other outcomes either", "Proven for all four outcomes in randomized trials"], a:2, r:"Megadoses prevent or cure common cold is not proven, and randomized clinical trials of large doses have failed to identify any protective effect against cancer development, cardiovascular disease, or cataracts and macular degeneration {BK}. (Sec. XII)"},
      {q:"A 45-year-old with a BMI of 33 kg per metre squared falls into which category?", lvl:3, opts:["Overweight", "Obese", "Normal", "Underweight"], a:1, r:"Normal: 18.5 to 25. Overweight: 25 to 30. Obese: over 30 kg/m2. (Sec. XIII)"},
      {q:"That patient has central obesity, a fasting glucose of 7.2 mmol/L, raised triglycerides and hypertension. The syndrome is:", lvl:3, opts:["Cushing syndrome", "Metabolic syndrome", "Nephrotic syndrome", "Sick building syndrome"], a:1, r:"Metabolic syndrome: central obesity, insulin resistance, dyslipidemia, inflammation, associated with type 2 diabetes, CVD, NAFLD, cholelithiasis, OSA, osteoarthritis. (Sec. XV)"},
      {q:"Their serum leptin is high rather than low. This is because:", lvl:3, opts:["Leptin is produced by the liver in direct proportion to insulin levels", "High leptin is a direct consequence of the hyperglycemia", "Leptin resistance causes impaired appetite suppression despite high levels", "Leptin rises only after weight loss has begun"], a:2, r:"Leptin resistance in obesity causing impaired appetite suppression. (Sec. XIV)"},
      {q:"If leptin signalling were intact in that patient, the expected hypothalamic effect would be:", lvl:3, opts:["NPY and AgRP stimulated, POMC and CART inhibited", "Both populations stimulated equally", "Neither population affected, since leptin acts peripherally", "POMC and CART stimulated, NPY and AgRP inhibited"], a:3, r:"Stimulates POMC/CART, inhibits NPY/AgRP, giving less food intake and more energy expenditure. (Sec. XIV)"},
      {q:"That patient is started on a GLP-1 agonist. The expected effects are:", lvl:3, opts:["Decreased weight and increased insulin sensitivity", "Increased appetite together with improved glycemic control", "Increased adiponectin with no change in weight", "Increased brown adipose thermogenesis alone"], a:0, r:"GLP-1 agonists: decrease weight, increase insulin sensitivity. Example: Ozempic stimulates the GLP-1 pathway. (Sec. XIV)"},
      {q:"Their adiponectin is measured and is low. The consequence is:", lvl:3, opts:["Increased fatty acid oxidation and lower glucose output", "Insulin resistance and inflammation", "Suppression of TNF and IL-6 from adipose tissue", "Restoration of hypothalamic leptin sensitivity"], a:1, r:"Low in obesity, giving insulin resistance and inflammation, since adiponectin normally gives increased fatty acid oxidation and decreased glucose production. (Sec. XIV)"},
      {q:"A postmenopausal woman with long-standing obesity develops endometrial carcinoma. The hormonal mechanism is:", lvl:3, opts:["Decreased estrogen following the loss of ovarian function", "Increased estrogen and androgens from the obese state", "Direct carcinogenic action of stored triglyceride", "Reduced IGF-1 from hepatic insulin resistance"], a:1, r:"Mechanisms: increased estrogen and androgens, alongside hyperinsulinemia leading to increased IGF-1 and increased cell proliferation. (Sec. XV)"},
      {q:"In Figure No. 12, hyperinsulinemia drives cancer risk by:", lvl:3, opts:["Lowering free IGF-1, which decreases cellular proliferation", "Raising SHBG, which lowers estrogen bioavailability", "Raising free IGF-1, which increases proliferation and decreases apoptosis", "Raising adiponectin, which increases apoptosis"], a:2, r:"Insulin growth factor axis or IGF-1, the mediator, leading to hyperinsulinemia, then increased cell proliferation and decreased apoptosis. (Sec. XV)"},
      {q:"A hepatologist sees hepatocellular carcinoma in a patient with hepatitis B who ate mouldy stored grain. The dietary carcinogen is:", lvl:3, opts:["A nitrosamine formed in the stomach from dietary nitrites", "Aflatoxin, acting through a TP53 codon 249 mutation", "A bile acid metabolite from a high fat diet", "A polycyclic hydrocarbon from charred meat"], a:1, r:"Aflatoxin leads to hepatocellular carcinoma, TP53 codon 249 mutation, and is linked to hepatocellular carcinoma, especially with hepatitis B. (Sec. XVI)"},
      {q:"A population eating large amounts of cured preserved foods has a high rate of gastric cancer. The mechanism is:", lvl:3, opts:["Aflatoxin contamination of the cured and preserved products", "Nitrosamines formed in the stomach from nitrites plus amines", "Bile acid conversion by gastric bacteria", "Loss of protective antioxidant vitamins alone"], a:1, r:"Nitrosamines and nitrosamides from nitrites and amines in food may form in the stomach and contribute to gastric cancer. (Sec. XVI)"},
      {q:"Japanese migrants to the United States develop colon cancer at rising rates. This supports:", lvl:3, opts:["Diet rather than ancestry as the dominant influence", "An inherited susceptibility that emerges with advancing age", "A viral etiology acquired on migration", "An occupational exposure specific to the U.S."], a:0, r:"**Environmental factors, especially diet, influence cancer risk.** Example: rising colon cancer rates among Japanese migrants to the U.S. (Sec. XVI)"},
      {q:"A dietitian advises more fiber to reduce colon cancer risk. The mechanism is:", lvl:3, opts:["Fiber neutralizes bile acids chemically within the colonic lumen", "Fiber directly kills carcinogen-producing bacteria", "Fiber binds carcinogens and reduces mucosal exposure", "Fiber increases hepatic clearance of carcinogens"], a:2, r:"Fiber protects by binding carcinogens, reducing mucosal exposure, against high fat plus low fiber leading to increased bile acids, then bacterial carcinogens. (Sec. XVI)"},
      {q:"A patient asks whether antioxidant supplements will prevent cancer. The evidence-based answer is:", lvl:3, opts:["Vitamins C and E, beta-carotene and selenium show no proven anticancer effect", "They are proven effective for both colon and prostate cancer prevention", "They work only when combined with vitamin D", "They are proven harmful and should never be taken"], a:0, r:"Vitamins C, E, beta-carotene, selenium, antioxidants, show unproven benefit, with no proven anticancer effect. (Sec. XVI)"},
      {q:"A hypertensive patient is advised to restrict sodium. The reasoning in the trans is:", lvl:3, opts:["Sodium directly damages the arterial endothelial lining over time", "Where sodium goes, water goes, so restriction helps prevent hypertension", "Sodium raises serum cholesterol and accelerates plaque", "Sodium restriction reduces the risk of diverticulosis"], a:1, r:"Low sodium intake helps prevent hypertension. **Where sodium goes, water goes.** (Sec. XVII)"},
      {q:"A patient asks whether fish oil capsules will prevent a heart attack. The answer is:", lvl:3, opts:["They are proven to halve the risk of myocardial infarction", "They raise cholesterol and should be stopped", "Meta-analyses show little or no effect, despite earlier belief", "They work only in patients who already have disease"], a:2, r:"Omega-3 fish oils were once thought protective, but meta-analyses show little or no effect. (Sec. XVII)"},
      {q:"A healthy 40-year-old asks what diet change will most reduce their cholesterol. The answer supported by the trans is:", lvl:3, opts:["Replace saturated fats with polyunsaturated fats, for a 10 to 15 percent fall", "Add garlic daily, which is proven to protect against heart disease", "Restrict calories, which is proven to extend lifespan", "Add antioxidant vitamins C and E in large doses"], a:0, r:"Reducing saturated fats to polyunsaturated fats decreases cholesterol 10 to 15%. (Sec. XVII)"},
      {q:"A nutrition clinic advertises an anti-cancer diet. The trans's conclusion is that:", lvl:3, opts:["A high fiber low fat diet is proven anti-cancer", "Caloric restriction is proven to extend human lifespan", "No single anti-cancer or life-extending diet is proven", "Antioxidant supplementation is the best preventive measure"], a:2, r:"No single anti-cancer or life-extending diet is proven. Healthy balanced nutrition and weight control remain the best preventive measures. (Sec. XVII)"},
      {q:"Asked why marasmus does not produce edema while kwashiorkor does, the correct answer centres on:", lvl:4, opts:["Marasmic children are simply too dehydrated to develop any edema", "Kwashiorkor involves renal sodium retention that marasmus lacks", "Marasmus spares the liver, which maintains oncotic pressure", "Albumin stays normal or mildly low in marasmus but falls in kwashiorkor"], a:3, r:"Marasmus shows normal or mildly low serum albumin, while kwashiorkor shows **edema from hypoalbuminemia**, with hydrostatic pressure surpassing oncotic pressure. (Secs. IV and V)"},
      {q:"A student asks why kwashiorkor children look better nourished than marasmic ones. The answer is that in kwashiorkor:", lvl:4, opts:["Caloric intake is higher, so the true fat stores are much larger", "The liver enlarges and displaces the abdominal wall only", "Growth retardation is absent, so the child is taller", "Subcutaneous fat and muscle are relatively spared, and edema adds bulk"], a:3, r:"Kwashiorkor shows subcutaneous fat and muscle relatively spared plus **edema from hypoalbuminemia**, while marasmus shows **loss of subcutaneous fat**. (Secs. IV and V)"},
      {q:"Explaining why fat-soluble vitamins reach toxicity more often than water-soluble ones, the key is that they:", lvl:4, opts:["Are absorbed far more completely from the gut in every circumstance", "Bind irreversibly to nuclear receptors once absorbed", "Are stored easily, while water-soluble vitamins are excreted and need regular intake", "Are synthesized endogenously as well as taken in the diet"], a:2, r:"Fat-soluble: stored easily against water-soluble: less storage, require regular intake, and vitamin C excess is rare because of **poor absorption and rapid urinary excretion**. (Secs. IX and XII)"},
      {q:"A patient with cholestatic liver disease has night blindness, bleeding and bone pain. The unifying explanation is:", lvl:4, opts:["Three entirely independent dietary deficiencies arising by coincidence", "Fat malabsorption from lack of bile, affecting vitamins A, D, E and K", "Hepatic failure of 25-hydroxylation alone", "Cytokine-driven catabolism of all micronutrients"], a:1, r:"Fat-soluble vitamins require bile and pancreatic enzymes, so **fat malabsorption** gives vitamin A deficiency with night blindness, vitamin K deficiency with bleeding diathesis, and vitamin D deficiency with osteomalacia. (Secs. IX, X and XI)"},
      {q:"Asked why both scurvy and rickets cause bone disease by different routes, the correct contrast is:", lvl:4, opts:["Scurvy gives defective osteoid formation; rickets gives lack of mineralization of osteoid", "Scurvy gives a lack of mineralization while rickets gives defective osteoid", "Both give defective osteoid formation from collagen failure", "Both give lack of mineralization from calcium deficiency"], a:0, r:"Vitamin C deficiency gives bone disease in growing children from defective osteoid formation, while rickets shows **lack of mineralization** with **paler trabeculae of uncalcified osteoid**. (Secs. XI and XII)"},
      {q:"A patient asks why obesity raises cancer risk through several routes at once. The best summary is:", lvl:4, opts:["Only the IGF-1 pathway matters here, and all of the other routes are incidental", "Hyperinsulinemia, sex hormones, low adiponectin and chronic inflammation all converge on proliferation", "Obesity acts solely by increasing estrogen bioavailability", "Adipose cytokines act independently of insulin signalling"], a:1, r:"The mechanisms are hyperinsulinemia leading to increased IGF-1 and cell proliferation, increased estrogen and androgens, decreased adiponectin giving decreased apoptosis and increased proliferation, and chronic inflammation leading to carcinogenesis. (Sec. XV)"},
      {q:"Comparing the lipostat's two neuron populations, a drug that mimicked leptin would:", lvl:4, opts:["Favor NPY and AgRP output, raising food intake and lowering expenditure", "Suppress both populations, giving no net change", "Favor POMC and CART output, lowering intake and raising expenditure", "Act only on the efferent anabolic pathway"], a:2, r:"Leptin stimulates POMC/CART and inhibits NPY/AgRP, where POMC/CART neurons decrease food intake and increase energy expenditure. (Sec. XIV)"},
      {q:"A public health planner must choose one target to reduce the largest share of nutritional disease globally. The trans's framing suggests:", lvl:4, opts:["Undernutrition alone, since it causes far more deaths worldwide in every year", "Both extremes must be addressed, since undernutrition and obesity each dominate different settings", "Obesity alone, since its prevalence is 39 percent globally", "Vitamin deficiency alone, since single deficiencies are commonest"], a:1, r:"The global burden has two extremes: low-resource nations with undernutrition and starvation, high-resource nations with obesity linked to diabetes, atherosclerosis, and cancer. (Sec. I)"},
      {q:"A clinician must distinguish primary from secondary malnutrition in a patient with Crohn disease and a normal diet. The classification is:", lvl:4, opts:["Primary, since the dietary sources of the nutrient are depleted", "Primary, since inflammation reduces intake", "Neither, since Crohn disease is not a nutritional disorder", "Secondary, since the nutrient is taken in but not absorbed"], a:3, r:"Secondary malnutrition: due to malabsorption, where you are taking it, but your body is not absorbing it, with **Crohn disease** given as an example. (Sec. II)"},
      {q:"Asked why dietary supply is still needed for vitamin D, vitamin K, biotin and niacin despite endogenous synthesis, the answer is:", lvl:4, opts:["Endogenous synthesis supplements but does not replace the diet", "Endogenous synthesis produces only inactive precursor molecules", "Only niacin is truly synthesized; the others are not", "Endogenous synthesis stops entirely after childhood"], a:0, r:"Dietary supply still essential despite endogenous synthesis. (Sec. IX)"},
      {q:"A reviewer asks which single table best explains why marasmus and kwashiorkor differ in every clinical sign. The answer points to:", lvl:4, opts:["The fat-soluble against water-soluble vitamin classes", "The somatic against visceral protein compartments", "The catabolic against anabolic efferent pathways", "The primary against secondary malnutrition types"], a:1, r:"Somatic: skeletal muscle proteins. Visceral: organ proteins, mainly liver. Marasmus depletes the somatic compartment and kwashiorkor the visceral. (Sec. III)"}
    ]}
  ],
  match: [
    {key:"m1", label:"Malnutrition syndromes", pairs:[
      ["Protein deficiency greater than calorie loss","Kwashiorkor"],
      ["Severe caloric deficiency depleting somatic protein","Marasmus"],
      ["Flaky paint skin lesions","Kwashiorkor"],
      ["Old man facies with a large head and thin limbs","Marasmus"],
      ["Mid-upper arm circumference under 115 mm","Severe acute malnutrition"],
      ["Cytokine-induced catabolism in cancer and COPD","Inflammation-driven malnutrition"]
    ]},
    {key:"m2", label:"Eating disorders", pairs:[
      ["Highest mortality of any psychiatric disorder","Anorexia nervosa"],
      ["Gelatinous bone marrow transformation","Anorexia nervosa"],
      ["Recurrent binge eating followed by purging","Bulimia"],
      ["Occurs in 1 to 2 percent of females at about 20 years","Bulimia"],
      ["Amenorrhea from decreased GnRH, LH and FSH","Anorexia nervosa"],
      ["Hypokalemia with arrhythmia and sudden death","Both eating disorders"]
    ]},
    {key:"m3", label:"Vitamins and their deficiency syndromes", pairs:[
      ["Night blindness, xerophthalmia, Bitot spots","Vitamin A"],
      ["Rickets in children, osteomalacia in adults","Vitamin D"],
      ["Spinocerebellar degeneration and hemolysis in premature infants","Vitamin E"],
      ["Bleeding diathesis from impaired hepatic carboxylation of clotting factors","Vitamin K"],
      ["Scurvy with hemorrhage, gum bleeding and poor wound healing","Vitamin C"],
      ["Pellagra, the three Ds","Niacin"]
    ]},
    {key:"m4", label:"Vitamin mechanisms", pairs:[
      ["Forms rhodopsin in rods and iodopsins in cones","Retinal"],
      ["Activates RAR and RXR to regulate epithelial differentiation","Retinoic acid"],
      ["Cofactor for prolyl and lysyl hydroxylases","Vitamin C"],
      ["Increases intestinal calcium absorption via TRPV6","Active vitamin D"],
      ["Stored in liver perisinusoidal stellate cells","Vitamin A"],
      ["Carried to the liver bound to D-binding protein","Vitamin D"]
    ]},
    {key:"m5", label:"Obesity, diet and cancer", pairs:[
      ["Secreted by fat cells and signals energy sufficiency","Leptin"],
      ["The fat burning molecule, low in obesity","Adiponectin"],
      ["Increases appetite from the stomach","Ghrelin"],
      ["Hepatocellular carcinoma via TP53 codon 249","Aflatoxin"],
      ["Gastric cancer from nitrites plus amines","Nitrosamines"],
      ["Binds carcinogens and reduces mucosal exposure","Dietary fiber"]
    ]}
  ]}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m9.2", value:{title:"M9.2 Summary Tables", tables:[
  {title:"Primary against secondary malnutrition", caption:"Where the failure lies decides the type.", head:["Type","Failure","Examples"], rows:[
    ["Primary","Missing nutrients in the diet; the primary sources are depleted","Poverty, famine, war"],
    ["Secondary","Malabsorption, poor utilization, excessive loss, increased demand","IBS, Crohn disease, pernicious anemia"]
  ]},
  {title:"Causes of dietary insufficiency", caption:"The six causes named in the trans.", head:["Cause","Mechanism"], rows:[
    ["Poverty","Socioeconomic status, lack of access to food, drought, war"],
    ["Illness","Increased metabolic demands, as in cancer and AIDS"],
    ["Chronic alcoholism","Deficiency of thiamine, pyridoxine, folate, vitamin A"],
    ["Ignorance or dietary neglect","Lack of supplementation in infants and pregnant women"],
    ["Self-imposed restriction","Anorexia nervosa and bulimia"],
    ["Other","GI diseases, malabsorption, drugs, inadequate parenteral nutrition"]
  ]},
  {title:"Severe acute malnutrition: the numbers", caption:"Global burden figures for 2022.", head:["Measure","Figure"], rows:[
    ["Children under 5 wasted","45 million, 6.8 percent"],
    ["Severe wasting","13.6 million, 2.1 percent"],
    ["Regional share","75 percent in Asia, 22 percent in Africa"],
    ["Stunting from chronic malnutrition","20 percent of children"]
  ]},
  {title:"Diagnosing severe acute malnutrition", caption:"Criteria, assessment and compartments.", head:["Item","Detail"], rows:[
    ["Mid-upper arm circumference","Under 115 mm"],
    ["Weight-for-height","Below minus 3 standard deviations"],
    ["Edema","Bilateral and pitting, in the lower limbs"],
    ["Fat stores","Measured by skin fold"],
    ["Muscle mass","Measured by midarm circumference"],
    ["Serum proteins","Albumin and transferrin"],
    ["Somatic compartment","Skeletal muscle proteins"],
    ["Visceral compartment","Organ proteins, mainly liver"]
  ]},
  {title:"Marasmus against kwashiorkor", caption:"The ten contrasts from Figure No. 3, plus the mechanism.", head:["Point","Kwashiorkor","Marasmus"], rows:[
    ["Deficiency","Protein greater than total calories","Total calories"],
    ["Compartment depleted","Visceral, liver protein","Somatic, skeletal muscle"],
    ["Age","6 months to 3 years","Under 1 year"],
    ["Subcutaneous fat","Preserved","Not preserved"],
    ["Edema","Present, from hypoalbuminemia","Absent"],
    ["Liver","Enlarged and fatty","No fatty liver"],
    ["Serum albumin","Low","Normal or mildly low"],
    ["Ribs","Not very prominent","Very prominent"],
    ["Mental state","Lethargic, apathetic","Alert and irritable"],
    ["Appetite","Poor","Voracious feeder"],
    ["Skin and hair","Flaky paint lesions, hair color loss","Not a feature"],
    ["Hormonal driver","Not emphasized","Low leptin, raised cortisol, lipolysis"]
  ]},
  {title:"Malnutrition in developed settings", caption:"Two pathways with different mechanisms.", head:["Pathway","Mechanism","Settings"], rows:[
    ["Energy or nutrient deficiency","Poor intake or absorption","Elderly, bedridden, Alzheimer, Parkinson, dementia"],
    ["Inflammation-driven","Cytokine-induced catabolism; food intake is catabolized and wasted","Cancer, COPD, IBD, usually with anemia of chronic disease"]
  ]},
  {title:"Anorexia nervosa against bulimia", caption:"The two eating disorders side by side.", head:["Point","Anorexia nervosa","Bulimia"], rows:[
    ["Behavior","Severe restriction of intake","Binge eating then purging"],
    ["Frequency","Less common","More common"],
    ["Prevalence","Young females mainly, males also","1 to 2 percent of females, 0.1 percent of males, about age 20"],
    ["Weight","Significant loss","Near normal"],
    ["Menses","Amenorrhea from decreased GnRH, LH and FSH","Irregular, amenorrhea under 50 percent"],
    ["Metabolic","Cold intolerance, bradycardia, constipation, dry scaly skin","Not emphasized"],
    ["Skeletal","Decreased bone density from estrogen deficiency","Not emphasized"],
    ["Marrow","Gelatinous transformation, pathognomonic","Not a feature"],
    ["Mortality","Highest of any psychiatric disorder","Through hypokalemic arrhythmia"],
    ["Fatal complication","Hypokalemia with arrhythmia and sudden death","Hypokalemia with arrhythmia and sudden death"]
  ]},
  {title:"Vitamin classification", caption:"Solubility decides storage, deficiency onset and toxicity risk.", head:["Point","Fat-soluble","Water-soluble"], rows:[
    ["Members","A, D, E, K","B-complex and C"],
    ["Storage","Stored easily","Little storage"],
    ["Absorption","Poor when fat metabolism is impaired","Not dependent on fat absorption"],
    ["Intake","Stores buffer intake","Regular intake required"],
    ["Toxicity","More likely","Rare"]
  ]},
  {title:"Endogenous vitamin synthesis", caption:"Three vitamins the body makes, and from what.", head:["Vitamin","Source"], rows:[
    ["Vitamin D","Precursor steroids in skin"],
    ["Vitamin K and biotin","Intestinal microflora"],
    ["Niacin","Tryptophan"],
    ["Caveat","Dietary supply is still essential"]
  ]},
  {title:"Vitamins, functions and deficiency syndromes", caption:"The textbook reference table from Figure No. 5.", head:["Vitamin","Major function","Deficiency"], rows:[
    ["A","Visual pigment, specialized epithelia, resistance to infection","Night blindness, xerophthalmia, squamous metaplasia"],
    ["D","Calcium and phosphorus absorption, bone mineralization","Rickets, osteomalacia"],
    ["E","Major antioxidant, scavenges free radicals","Spinocerebellar degeneration, hemolysis in premature infants"],
    ["K","Hepatic carboxylation of factors II, VII, IX, X, protein C and S","Bleeding diathesis"],
    ["B1 thiamine","Coenzyme in decarboxylation","Dry and wet beriberi, Wernicke and Korsakoff"],
    ["B2 riboflavin","FMN and FAD cofactors","Cheilosis, stomatitis, glossitis, corneal vascularization"],
    ["Niacin","NAD and NADP in redox reactions","Pellagra: dementia, dermatitis, diarrhea"],
    ["B6 pyridoxine","Coenzyme in intermediary reactions","Cheilosis, glossitis, dermatitis, peripheral neuropathy"],
    ["B12","Folate metabolism, DNA synthesis, myelination","Combined system disease, megaloblastic anemia"],
    ["C","Redox reactions, hydroxylation of collagen","Scurvy"],
    ["Folate","One-carbon transfer in DNA synthesis","Megaloblastic anemia, neural tube defects"],
    ["Pantothenic acid","Coenzyme A","No nonexperimental syndrome recognized"],
    ["Biotin","Carboxylation reactions","No clearly defined clinical syndrome"]
  ]},
  {title:"Vitamin A: forms, sources and storage", caption:"Where it comes from and where it goes.", head:["Item","Detail"], rows:[
    ["Forms","Retinol, retinal, retinoic acid"],
    ["Animal sources","Liver, fish, eggs, milk, butter"],
    ["Plant sources","Yellow and green vegetables, as carotenoid provitamins"],
    ["Absorption","Requires bile and pancreatic enzymes"],
    ["Storage","90 percent in liver perisinusoidal stellate, Ito, cells"]
  ]},
  {title:"Vitamin A: function and failure", caption:"Each role paired with its deficiency consequence.", head:["Role","Molecule and mechanism","Deficiency"], rows:[
    ["Vision","Retinal forms rhodopsin in rods, iodopsins in cones","Night blindness from impaired dark adaptation"],
    ["Differentiation","Retinoic acid acts at RAR and RXR","Squamous metaplasia with keratinization"],
    ["Lipid metabolism","RXR and PPAR interaction","Disturbed adipogenesis"],
    ["Immunity","Enhances resistance to infection","Increased infection susceptibility"],
    ["Epithelium","Maintains specialized epithelia","Follicular hyperkeratosis, pelvic keratinization with stones"]
  ]},
  {title:"Vitamin A: clinical use and toxicity", caption:"Therapeutic uses, deficiency causes, and overdose.", head:["Item","Detail"], rows:[
    ["Acne and psoriasis","Retinoids"],
    ["Acute promyelocytic leukemia","All-trans-retinoic acid; APML is vulnerable to DIC"],
    ["Neuroblastoma prevention in children","13-cis-retinoic acid"],
    ["Supplementation benefit","Reduces diarrhea and measles mortality by 15 to 30 percent"],
    ["Deficiency causes","Malnutrition, fat malabsorption, infections, bariatric surgery, chronic mineral oil use"],
    ["Acute toxicity","Headache, dizziness, vomiting, blurred vision"],
    ["Chronic toxicity","Bone pain, weight loss, pseudotumor cerebri"],
    ["Pregnancy","Teratogenic, so avoid"]
  ]},
  {title:"Vitamin D metabolism", caption:"Five steps from skin or gut to the active hormone.", head:["Step","What happens"], rows:[
    ["Skin","7-dehydrocholesterol to cholecalciferol under UVB at 290 to 315 nm"],
    ["Gut","Dietary absorption, fat-dependent, from deep sea fish, ergosterol in plants, grains"],
    ["Transport","Bound to D-binding protein to the liver"],
    ["Liver","25-hydroxylation to 25(OH)D"],
    ["Kidney","1-alpha-hydroxylation to 1,25(OH)2D, the active form"],
    ["Regulators of 1-alpha-hydroxylase","Raised PTH, hypocalcemia, hypophosphatemia, low 1,25(OH)2D and FGF-23"]
  ]},
  {title:"Vitamin D: physiologic functions", caption:"Calcium handling and the wider roles.", head:["Function","Mechanism"], rows:[
    ["Intestinal calcium absorption","TRPV6 activation"],
    ["Renal calcium absorption","TRPV5"],
    ["Calcium release from bone","With PTH, enhances RANKL and activates osteoclasts"],
    ["Bone mineralization","Osteocalcin synthesis"],
    ["Gene regulation","Nuclear VDR with RXR"],
    ["Non-genomic","Protein kinase C opens calcium channels"],
    ["Other","Modulates immunity and cell proliferation"]
  ]},
  {title:"Vitamin D: deficiency and toxicity", caption:"Thresholds, causes, groups and overdose.", head:["Item","Detail"], rows:[
    ["Threshold","25(OH)D under 20 ng/mL"],
    ["Causes","Poor sunlight, low intake, malabsorption, renal disorders"],
    ["Results","Rickets, osteomalacia, hypophosphatemia, bone deformities"],
    ["Severe deficiency","Hypocalcemic tetany"],
    ["Risk groups","Veiled females, frequent pregnancies, elderly, polar workers"],
    ["Non-skeletal","Immune modulation; granulomatous disease with hypercalcemia"],
    ["Toxicity","Hypercalcemia, bone pain, renal soft tissue and metastatic calcification"],
    ["Sunlight","Cannot cause toxicity"]
  ]},
  {title:"Rickets: the histology", caption:"What Figure No. 9 shows at the costochondral junction.", head:["Feature","Normal, panel A","Rachitic, panel B"], rows:[
    ["Cartilage palisades","Formed and orderly","Lost"],
    ["Transition to bone","Orderly","Disordered"],
    ["Trabeculae","Well-formed mineralized bone","Darker well-formed bone with paler uncalcified osteoid"],
    ["Mineralization","Normal","Lacking"],
    ["Chondrocytes","Polarity preserved","Loss of polarity"],
    ["Vessels","Normal distribution","Reach the apposition area"]
  ]},
  {title:"Vitamin C: function, deficiency and excess", caption:"One molecule, three functions, and the diseases at both ends.", head:["Item","Detail"], rows:[
    ["Collagen synthesis","Cofactor for prolyl and lysyl hydroxylases; defective hydroxylation gives unstable collagen"],
    ["Neurotransmitter synthesis","Hydroxylation of dopamine to norepinephrine"],
    ["Antioxidant","May protect against reactive oxygen species, with limited proof"],
    ["Deficiency in children","Bone disease from defective osteoid formation"],
    ["Deficiency in adults","Hemorrhage, petechiae, ecchymoses, gum bleeding, poor wound healing"],
    ["Deficiency anemia","From chronic bleeding and poor iron absorption"],
    ["Deficiency causes","Poor diet, elderly, alcohol use disorder, living alone, dialysis, food faddism, unsupplemented formula"],
    ["Why excess is rare","Water-soluble, poor absorption, rapid urinary excretion"],
    ["Excess outcomes","Iron overload, hemolysis in G6PD deficiency, calcium oxalate stones"],
    ["Unproven claims","Common cold, cancer, cardiovascular disease, cataracts, macular degeneration"]
  ]},
  {title:"Obesity: definition and epidemiology", caption:"BMI bands and the global figures.", head:["Measure","Value"], rows:[
    ["Definition","Excess body fat accumulation that impairs health"],
    ["BMI","Weight in kg over height in metres squared"],
    ["Normal","18.5 to 25 kg per metre squared"],
    ["Overweight","25 to 30 kg per metre squared, the overweight band"],
    ["Obese","Over 30 kg per metre squared"],
    ["Global prevalence 2023","39 percent"],
    ["Projection 2035","51 percent"],
    ["United States 2020","41.9 percent of adults, 20 percent of children"],
    ["Annual global cost","4.3 trillion dollars"]
  ]},
  {title:"The lipostat", caption:"Afferent signals, central processing, efferent output.", head:["Level","Components","Effect"], rows:[
    ["Afferent","Leptin, insulin, ghrelin, GLP-1, PYY","Report energy state to the hypothalamus"],
    ["Central, POMC and CART","First order arcuate neurons","Decreased food intake, increased energy expenditure"],
    ["Central, NPY and AgRP","First order arcuate neurons","Increased food intake, decreased energy expenditure"],
    ["Efferent","Catabolic against anabolic pathways","Breakdown against build-up; they oppose each other"]
  ]},
  {title:"Adipose signals and gut hormones", caption:"What each molecule does, and what happens in obesity.", head:["Molecule","Action","In obesity"], rows:[
    ["Leptin","From fat cells; signals energy sufficiency; stimulates POMC and CART, inhibits NPY and AgRP","Leptin resistance with impaired appetite suppression"],
    ["Adiponectin","Fat burning molecule; raises fatty acid oxidation, lowers glucose production","Low, giving insulin resistance and inflammation"],
    ["Ghrelin","Increases appetite","Target of appetite-directed therapy"],
    ["PYY, GLP-1, GIP","Decrease appetite, increase insulin","GLP-1 agonists lower weight and raise insulin sensitivity"],
    ["White adipose","Energy storage","Expanded, secreting TNF and IL-6"],
    ["Brown adipose","Thermogenesis","Limited in adults"]
  ]},
  {title:"Clinical consequences of obesity", caption:"Metabolic syndrome, its associations, and cancer.", head:["Item","Detail"], rows:[
    ["Metabolic syndrome","Central obesity, insulin resistance, dyslipidemia, inflammation"],
    ["Associations","Type 2 diabetes, CVD, NAFLD, cholelithiasis, OSA, osteoarthritis"],
    ["Inflammatory markers","Raised CRP, TNF, IL-1, giving vascular and metabolic injury"],
    ["Cancers","Breast, colon, endometrial, liver, pancreas, kidney"],
    ["Insulin pathway","Hyperinsulinemia raises IGF-1, raising cell proliferation"],
    ["Hormonal pathway","Increased estrogen and androgens"],
    ["Adiponectin pathway","Low adiponectin lowers apoptosis and raises proliferation"],
    ["Inflammatory pathway","Chronic inflammation drives carcinogenesis"]
  ]},
  {title:"Diet and cancer", caption:"The three factors, with named agents.", head:["Factor","Agent","Cancer"], rows:[
    ["Exogenous carcinogen","Aflatoxin, with hepatitis B","Hepatocellular carcinoma, TP53 codon 249 mutation"],
    ["Exogenous, debated","Food additives, sweeteners, pesticides","Not established"],
    ["Endogenous carcinogen","Nitrosamines and nitrosamides from nitrites plus amines","Gastric cancer of the antrum"],
    ["Dietary pattern","High fat with low fiber raising bile acids","Colon cancer from bacterial carcinogens"],
    ["Protective, proven","Fiber binding carcinogens","Lower colon cancer risk"],
    ["Protective, unproven","Vitamins C and E, beta-carotene, selenium","No proven anticancer effect"],
    ["Deficiency link","Vitamin D deficiency","Colon, prostate, breast cancers"]
  ]},
  {title:"Diet and systemic disease", caption:"Each measure with the strength of the evidence.", head:["Measure","Claimed effect","Status"], rows:[
    ["Low sodium","Prevents hypertension","Accepted; where sodium goes, water goes"],
    ["High fiber","Prevents diverticulosis","Probable"],
    ["Caloric restriction","Extends lifespan in animals","Mechanism unclear"],
    ["Garlic","Protects against heart disease","Unproven"],
    ["Saturated to polyunsaturated fat","Lowers cholesterol 10 to 15 percent","Accepted"],
    ["Omega-3 fish oils","Once thought protective","Meta-analyses show little or no effect"],
    ["Dietary modification","Prevents coronary artery disease in healthy people","Primary prevention"],
    ["Overall conclusion","No single anti-cancer or life-extending diet is proven","Balanced nutrition and weight control are best"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
