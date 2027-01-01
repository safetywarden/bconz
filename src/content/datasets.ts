/**
 * Disease-area dataset pages under /data.
 *
 * Target queries (Google autocomplete, 2026-09-27; see docs/seo-data.md):
 * "<disease> dataset" and "<specialty> datasets". Those results are dominated by
 * free public datasets (Kaggle, GitHub), so every page states plainly that these
 * are governed, research-grade datasets licensed through partnerships -- which
 * qualifies commercial buyers and answers the "vs public datasets" question.
 *
 * Claims are limited to what is true today: US EMR/EHR data in these areas.
 * Only disease areas and indications are published -- no patient figures (the
 * cohort for each study is confirmed in feasibility). Data types beyond EHR are
 * "may include", also confirmed in feasibility.
 */

import type { PostSlug } from "@/content/posts";

export type AreaSlug = "ophthalmology" | "neurology" | "nephrology" | "respiratory" | "metabolic" | "immunology" | "imaging";

export type DatasetArea = {
  slug: AreaSlug;
  name: string;
  title: string;          // <= 52 chars before " | BCONZ"
  description: string;    // <= 155 chars
  keywords: string[];
  h1: string;
  /** Indications available in this area. No patient figures are published. */
  diseases: Array<{ name: string }>;
  intro: string;
  uses: Array<{ title: string; text: string }>;
  dataTypes: string[];
  faqs: Array<{ q: string; a: string }>;
  /** Defaults suit the US EHR areas; the imaging area overrides them. */
  listHeading?: string;
  sourceNote?: string;
  /** Unnamed partner archives, described without figures. */
  partnerNote?: string;
  /** Dataset structured data; omitted where no single country applies. */
  coverage?: string;
  /** Optional longer sections shown after the uses. Text may contain [links](/path) and **bold**. */
  guide?: Array<{ h2: string; paragraphs?: string[]; list?: string[] }>;
  /** Insight articles linked under "Related reading". */
  related?: PostSlug[];
};

const SHARED_FAQS = (area: string) => [
  {
    q: `How large is the ${area} cohort for my study?`,
    a: "Cohort size depends on your study's criteria. It is confirmed during feasibility, together with follow-up and the data types available. Tell us your criteria through the research data request form.",
  },
  {
    q: `How are these ${area} datasets different from public datasets on Kaggle or GitHub?`,
    a: "Public datasets are valuable for learning and benchmarking, but they are usually small, single-source, fixed snapshots with limited clinical context and no route to more data. BCONZ datasets are research-grade, de-identified and licensed through governed partnerships, with longitudinal records and a feasibility step to confirm the cohort fits your study before any agreement.",
  },
  {
    q: "Is this a free dataset download?",
    a: "No. Access is licensed for a defined research or development purpose under a data use agreement, after a feasibility review. Tell us what you need through the research data request form.",
  },
  {
    q: "Where does the data come from?",
    a: "From US healthcare data partners, and from partner networks in other regions where a study needs them. Data is de-identified before research use and stays governed by the partner's agreement.",
  },
];

export const areas: DatasetArea[] = [
  {
    slug: "ophthalmology",
    name: "Ophthalmology",
    title: "Ophthalmology Datasets: AMD, DR and Glaucoma",
    description: "Research-grade US ophthalmology datasets for age-related macular degeneration, diabetic retinopathy and glaucoma, licensed for research and AI.",
    keywords: ["ophthalmology datasets", "diabetic retinopathy dataset", "glaucoma dataset", "amd dataset", "retinal image dataset", "oct dataset"],
    h1: "Ophthalmology datasets for AMD, diabetic retinopathy and glaucoma research",
    diseases: [{ name: "Age-related macular degeneration (AMD)" }, { name: "Diabetic retinopathy" }, { name: "Glaucoma" }],
    intro: "Eye disease research depends on long follow-up and, increasingly, on imaging. BCONZ provides governed, de-identified US ophthalmology datasets for age-related macular degeneration, diabetic retinopathy and glaucoma — for real-world evidence, disease progression studies and the development and validation of retinal AI.",
    uses: [
      { title: "Retinal AI development and external validation", text: "Train or externally validate diabetic retinopathy, AMD or glaucoma models on real-world data from outside the development cohort." },
      { title: "Disease progression", text: "Study progression from early to advanced AMD, or visual field and structural change in glaucoma, over longitudinal follow-up." },
      { title: "Treatment patterns and outcomes", text: "Real-world use and outcomes of anti-VEGF therapy, glaucoma medication and surgery." },
      { title: "Screening programmes", text: "Evidence for diabetic retinopathy screening pathways and referral outcomes." },
    ],
    dataTypes: ["Longitudinal EHR (diagnoses, procedures, medications)", "Visual acuity and intraocular pressure", "Retinal imaging such as OCT and fundus photographs, where available", "Treatment and procedure history"],
    faqs: [
      { q: "Do the ophthalmology datasets include retinal images (OCT or fundus)?", a: "Imaging availability varies by partner and is confirmed during feasibility, together with how images link to the clinical record." },
      { q: "Is the data recorded per eye?", a: "Ophthalmology records usually note which eye a diagnosis, measurement or procedure applies to. How consistently this is recorded, and for which years, is confirmed during feasibility." },
      { q: "Can the data support external validation of a retinal AI model?", a: "Often, yes. External validation needs data from sites, devices and populations outside a model's development cohort. Feasibility confirms the image types and devices available, the labels that can be derived and how images link to the record." },
      { q: "Are treatments for geographic atrophy captured?", a: "Intravitreal injections are recorded as procedures and medications, including treatments approved for geographic atrophy in 2023, where they appear in the record. How many treated patients are available is confirmed during feasibility." },
      ...SHARED_FAQS("ophthalmology"),
    ],
    guide: [
      {
        h2: "What an ophthalmology real-world dataset can contain",
        paragraphs: [
          "Eye disease is followed visit by visit, often for years, and usually one eye at a time. An ophthalmology dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Diagnoses** for AMD, diabetic retinopathy and glaucoma, with the eye affected and, for many codes, the stage or severity.",
          "**Visual acuity** and **intraocular pressure** for each eye, over time.",
          "**Visual field results** for glaucoma, where recorded.",
          "**Procedures and injections**: intravitreal anti-VEGF injections, treatments for geographic atrophy, laser and glaucoma surgery.",
          "**Medications**, including glaucoma eye drops, and systemic conditions such as diabetes with HbA1c.",
          "**Retinal imaging** such as OCT and fundus photographs, and their reports, where available.",
        ],
      },
      {
        h2: "Why eye-level data matters",
        paragraphs: [
          "Each eye can follow its own course: one may need injections while the other stays stable. Outcomes such as vision loss or disease progression are therefore measured per eye, and a dataset needs to keep diagnoses, measurements and treatments tied to the right eye.",
          "Since October 2016, US ICD-10-CM codes for AMD and diabetic retinopathy record which eye is affected, and codes for AMD, diabetic retinopathy and glaucoma also record stage or severity. Older records are often less specific. Visual acuity is recorded in different notations, such as Snellen fractions or logMAR, and has to be put on one scale before analysis. Feasibility checks how consistently each of these is recorded for the years your study needs.",
        ],
      },
      {
        h2: "Retinal AI: linking images to the clinical record",
        paragraphs: [
          "Ophthalmology was the first field to have an autonomous AI diagnostic authorised by the FDA, for diabetic retinopathy screening, in 2018. Retinal AI has grown since, and it faces a common problem: a model trained on images from a few sites and devices may not perform as well elsewhere. [External validation](/insights/external-validation-medical-ai) on data from new sites, devices and populations is what shows whether it does.",
          "For that, images are most useful when linked to the clinical record: diagnoses and stage for labels, and later visits for outcomes such as progression or treatment. Images also carry identifiers of their own, in file headers and sometimes in the pixels, so they are [de-identified](/insights/de-identifying-medical-images) before release.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "How fast does geographic atrophy progress in routine care, and how have treatments approved in 2023 been taken up?",
          "How many anti-VEGF injections do patients with wet AMD or diabetic macular oedema receive, and how much vision do they keep?",
          "Which patients with glaucoma progress despite treatment, judged by pressure, visual fields and further procedures?",
          "How often does diabetic retinopathy screening lead to referral and treatment, and how quickly?",
          "Does a retinal AI model hold up on images from sites and devices outside its development data?",
        ],
      },
    ],
    related: ["external-validation-medical-ai", "public-medical-imaging-datasets-limits", "de-identifying-medical-images"],
  },
  {
    slug: "neurology",
    name: "Neurology",
    title: "Neurology Datasets: Alzheimer's, MS and Migraine",
    description: "Research-grade US neurology datasets for Alzheimer's disease, multiple sclerosis, migraine and myasthenia gravis, licensed for research and AI.",
    keywords: ["alzheimer's disease dataset", "multiple sclerosis dataset", "migraine dataset", "myasthenia gravis dataset", "neurology datasets"],
    h1: "Neurology datasets for Alzheimer's disease, multiple sclerosis, migraine and myasthenia gravis",
    diseases: [{ name: "Migraine" }, { name: "Multiple sclerosis" }, { name: "Alzheimer's disease and related dementias" }, { name: "Myasthenia gravis" }],
    intro: "Neurological diseases unfold over years, so the questions that matter — progression, relapse, treatment response — need longitudinal data. BCONZ provides governed, de-identified US neurology datasets for Alzheimer's disease and related dementias, multiple sclerosis, migraine and myasthenia gravis.",
    uses: [
      { title: "Real-world treatment effectiveness", text: "Outcomes and persistence on disease-modifying therapies in MS, preventive treatments in migraine, and novel therapies in myasthenia gravis." },
      { title: "Disease progression and natural history", text: "Cognitive decline and care pathways in Alzheimer's disease; relapse and disability trajectories in MS." },
      { title: "Rare disease evidence", text: "Myasthenia gravis cohorts for natural history and external comparator work, where a single centre rarely has enough patients." },
      { title: "Model development and validation", text: "Risk and progression models validated on real-world populations beyond trial cohorts." },
    ],
    dataTypes: ["Longitudinal EHR (diagnoses, encounters, medications)", "Procedures and specialist visits", "Brain MRI, where available", "Laboratory results"],
    faqs: [
      { q: "Do the datasets include cognitive or disability scores?", a: "Scores such as cognitive test results or MS disability scales are often recorded in clinical notes rather than as structured fields. Which scores are available, and in what form, is confirmed during feasibility." },
      { q: "Are newer treatments, such as anti-amyloid antibodies, captured?", a: "Prescriptions and infusions recorded in the EHR can be included, including anti-amyloid antibodies approved since 2023, CGRP-targeted migraine treatments and newer myasthenia gravis therapies. How many treated patients are available is confirmed during feasibility." },
      { q: "Can the data support an external comparator for a rare disease such as myasthenia gravis?", a: "Real-world data is often used to build external comparator arms where randomised controls are hard to recruit. Whether a cohort meets your study's criteria, and how outcomes are captured, is confirmed during feasibility." },
      ...SHARED_FAQS("neurology"),
    ],
    guide: [
      {
        h2: "What a neurology real-world dataset can contain",
        paragraphs: [
          "Neurological diseases are followed across many specialist visits, often for a decade or more. A neurology dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Diagnoses** for Alzheimer's disease and related dementias, multiple sclerosis, migraine and myasthenia gravis, with dates of first record.",
          "**Specialist encounters**: neurology visits, emergency attendances and hospital stays.",
          "**Treatments**: disease-modifying therapies for MS, preventive and acute migraine treatments, immunotherapies for myasthenia gravis and, since 2023, anti-amyloid antibodies for early Alzheimer's disease.",
          "**Clinical measures** such as cognitive test results, MS disability scores and headache frequency, often in clinical notes.",
          "**Imaging**, such as brain MRI and its reports, and laboratory results, where available.",
        ],
      },
      {
        h2: "Measuring progression in real-world data",
        paragraphs: [
          "Trials measure progression with standard scales at fixed visits. Routine care does not: a neurologist may record a cognitive score, a disability score or monthly headache days in a note, at irregular intervals, or not at all. Real-world studies therefore often combine structured data, such as relapses treated in hospital, treatment switches and new diagnoses of dementia, with measures extracted from clinical text.",
          "Feasibility checks which measures your study depends on are recorded, how often, and whether they are structured or in notes, before any agreement.",
        ],
      },
      {
        h2: "A changing treatment landscape",
        paragraphs: [
          "Several areas of neurology have new treatment classes. CGRP-targeted treatments for migraine prevention were first approved in 2018. Newer therapies for generalised myasthenia gravis, including complement inhibitors and FcRn blockers, have been approved since 2017. The FDA granted traditional approval to two anti-amyloid antibodies for early Alzheimer's disease, in July 2023 and July 2024.",
          "Each raises real-world questions that trials can't fully answer: who receives the treatment in routine care, how long they stay on it, what happens when they switch, and how outcomes compare in patients who would not have met trial criteria.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "How do relapse rates and treatment switching differ across MS disease-modifying therapies in routine care?",
          "Which patients with early Alzheimer's disease are being considered for anti-amyloid treatment, and what monitoring do they receive?",
          "How has preventive migraine treatment changed since CGRP-targeted therapies became available?",
          "What is the natural history of myasthenia gravis outside specialist trial centres, and can it support an external comparator?",
          "Does a dementia risk model hold up on a population outside its development cohort?",
        ],
      },
    ],
    related: ["external-control-arm-fda-guidance", "what-research-papers-say-about-missing-data", "external-validation-medical-ai", "omop-cdm-explained"],
  },
  {
    slug: "nephrology",
    name: "Nephrology",
    title: "Chronic Kidney Disease Datasets for Research",
    description: "Research-grade US nephrology and chronic kidney disease datasets with longitudinal labs and outcomes, licensed for research, RWE and AI.",
    keywords: ["chronic kidney disease dataset", "ckd dataset", "nephrology datasets", "kidney disease data"],
    h1: "Chronic kidney disease and nephrology datasets",
    diseases: [{ name: "Chronic kidney disease (CKD)" }],
    intro: "Chronic kidney disease research is built on repeated laboratory measures over time — eGFR, albuminuria and the treatments that change their course. BCONZ provides governed, de-identified US nephrology datasets for CKD progression, outcomes and treatment research.",
    uses: [
      { title: "CKD progression", text: "eGFR trajectories and time to kidney replacement therapy in real-world populations." },
      { title: "Cardio-renal-metabolic outcomes", text: "Real-world evidence for SGLT2 inhibitors, GLP-1 receptor agonists and other therapies across kidney, heart and metabolic endpoints." },
      { title: "Risk prediction", text: "Development and validation of CKD risk models on longitudinal laboratory data." },
      { title: "Comorbidity and care pathways", text: "Diabetes, hypertension and heart failure alongside CKD." },
    ],
    dataTypes: ["Longitudinal laboratory results (eGFR, creatinine, albuminuria)", "Diagnoses and comorbidities", "Medications and treatment history", "Encounters and procedures"],
    faqs: [
      { q: "How is CKD stage determined in the data?", a: "Stage can be derived from repeated eGFR and urine albumin-to-creatinine results, following the KDIGO GFR and albuminuria categories, rather than relying on diagnosis codes alone. Which results are available, and how often, is confirmed during feasibility." },
      { q: "Which eGFR equation is used?", a: "Laboratories report eGFR using the equation in place at the time, and many US laboratories moved to the 2021 race-free CKD-EPI equation. Where creatinine, age and sex are available, eGFR can be recalculated with one equation across the whole study period." },
      { q: "Are kidney failure and dialysis captured?", a: "Dialysis, transplant and kidney failure diagnoses recorded in the EHR can be included. How completely they are captured, especially when care moves to a dialysis provider, is confirmed during feasibility." },
      ...SHARED_FAQS("chronic kidney disease"),
    ],
    guide: [
      {
        h2: "What a CKD real-world dataset can contain",
        paragraphs: [
          "CKD is defined and staged by laboratory results, so the core of a CKD dataset is repeated measurements over time. A nephrology dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Kidney function over time**: serum creatinine, eGFR and urine albumin-to-creatinine ratio (uACR).",
          "**Diagnoses** for CKD, diabetes, hypertension, heart failure and other conditions that drive or accompany kidney disease.",
          "**Medications**, including ACE inhibitors and ARBs, SGLT2 inhibitors, finerenone and GLP-1 receptor agonists.",
          "**Other laboratory results**: potassium, haemoglobin, HbA1c and lipids.",
          "**Kidney outcomes**: sustained eGFR decline, dialysis, transplant and kidney failure, alongside cardiovascular events and death.",
        ],
      },
      {
        h2: "Why labs matter more than codes in CKD",
        paragraphs: [
          "Many patients whose laboratory results meet the definition of CKD have no CKD diagnosis code. Cohorts defined by codes alone miss them and over-represent patients already under a nephrologist. CKD cohorts are therefore usually defined from results: two eGFR values below 60 at least 90 days apart, or persistently raised albuminuria, staged using the KDIGO GFR (G1 to G5) and albuminuria (A1 to A3) categories.",
          "Two details matter. First, uACR is tested far less often than creatinine, so albuminuria is missing for many patients. Second, eGFR equations have changed: in 2021, the US National Kidney Foundation and American Society of Nephrology recommended a CKD-EPI equation without a race variable. Where creatinine, age and sex are available, eGFR can be recalculated consistently across the whole study period.",
        ],
      },
      {
        h2: "The cardio-renal-metabolic treatment era",
        paragraphs: [
          "CKD treatment has changed quickly. SGLT2 inhibitors and finerenone now have kidney indications, and in January 2025 the FDA approved semaglutide to reduce the risk of worsening kidney disease, kidney failure and cardiovascular death in adults with type 2 diabetes and CKD. Real-world data shows how quickly these treatments are reaching eligible patients, how they are combined, and whether outcomes in routine care match the trials.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "How fast does eGFR decline across KDIGO stages, and who reaches kidney failure?",
          "What share of eligible patients receive SGLT2 inhibitors, finerenone or GLP-1 receptor agonists, and how are they combined?",
          "How often is albuminuria tested in people with diabetes or hypertension, and what is missed when it isn't?",
          "How do heart failure and cardiovascular events track with CKD progression?",
          "Does a kidney failure risk equation hold up in a population outside its development cohort?",
        ],
      },
    ],
    related: ["what-research-papers-say-about-missing-data", "external-validation-medical-ai", "omop-cdm-explained"],
  },
  {
    slug: "respiratory",
    name: "Respiratory",
    title: "COPD and Asthma Datasets for Research",
    description: "Research-grade US EHR datasets for COPD and asthma, with longitudinal treatment and exacerbation history, licensed for research, RWE and AI.",
    keywords: ["copd dataset", "chronic obstructive pulmonary disease dataset", "asthma dataset", "respiratory datasets"],
    h1: "COPD and asthma datasets",
    diseases: [{ name: "Chronic obstructive pulmonary disease (COPD)" }, { name: "Asthma" }],
    intro: "Respiratory trials enrol tightly selected patients; most people with COPD or asthma would not qualify. Real-world data shows how treatments perform in practice — across exacerbations, healthcare use and comorbidity. BCONZ provides governed, de-identified US EHR datasets for COPD and asthma.",
    uses: [
      { title: "Comparative effectiveness", text: "Real-world outcomes of inhaled therapies and biologics in routine COPD and asthma care." },
      { title: "Exacerbations and healthcare use", text: "Emergency visits, hospitalisation and oral corticosteroid use over time." },
      { title: "Trial generalisability", text: "How trial-eligible patients compare with the wider COPD and asthma populations." },
      { title: "Asthma–COPD overlap and phenotypes", text: "Identifying and following severe, uncontrolled or overlapping disease." },
    ],
    dataTypes: ["Longitudinal EHR (diagnoses, encounters)", "Prescriptions and inhaler therapy", "Exacerbations and hospital visits", "Laboratory and lung function results, where available"],
    faqs: [
      { q: "How are exacerbations identified in EHR data?", a: "Exacerbations are usually identified from events that leave a trace in the record: oral corticosteroid or antibiotic courses, emergency visits and hospital admissions for COPD or asthma. The definition is agreed for each study during feasibility." },
      { q: "Do the datasets include spirometry results?", a: "Lung function results are included where they are recorded, often as structured results or in reports. Spirometry is not done for every patient in routine care, so its coverage is confirmed during feasibility." },
      { q: "Are blood eosinophil counts available?", a: "Blood eosinophil counts come from routine full blood counts, so they are often available for many patients. How many have a count, and how close it is to the time point your study needs, is confirmed during feasibility." },
      ...SHARED_FAQS("COPD and asthma"),
    ],
    guide: [
      {
        h2: "What a COPD and asthma real-world dataset can contain",
        paragraphs: [
          "COPD and asthma are managed mostly outside hospital, with flare-ups that bring patients in. A respiratory dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Diagnoses** for COPD and asthma, and comorbidities such as heart disease, diabetes, anxiety and depression.",
          "**Inhaled therapy** over time: relievers, inhaled corticosteroids and long-acting bronchodilators, alone or in combination.",
          "**Biologic treatments** for severe asthma and, since 2024, for COPD with raised blood eosinophils.",
          "**Exacerbation signals**: oral corticosteroid and antibiotic courses, emergency visits and hospital admissions.",
          "**Lung function** results and **blood eosinophil counts**, where recorded.",
          "**Smoking status**, where recorded.",
        ],
      },
      {
        h2: "Defining exacerbations and severity in real-world data",
        paragraphs: [
          "Exacerbations are the main outcome in most COPD and asthma studies, but there is no single exacerbation code. Real-world studies identify them from events: a short course of oral corticosteroids, an antibiotic prescribed for a chest infection, an emergency visit or a hospital admission for the disease. Moderate and severe exacerbations are usually separated by whether the patient was admitted.",
          "Severity is harder. Spirometry is the standard for confirming COPD and grading airflow limitation, but in routine care many patients are diagnosed and treated without a recorded test. Studies often combine lung function, where available, with treatment step and exacerbation history. Feasibility confirms how much of each your study can rely on.",
        ],
      },
      {
        h2: "Biologics and the eosinophil question",
        paragraphs: [
          "Biologic treatments have changed severe asthma care, and in September 2024 the FDA approved the first biologic for COPD, as an add-on treatment for patients whose disease is not controlled and who have raised blood eosinophils. Blood eosinophil counts come from routine blood tests, so real-world data can show how many patients might qualify, how many are treated, and what happens to their exacerbations afterwards.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "How do exacerbation rates compare across inhaled treatment combinations in routine COPD care?",
          "How many patients with COPD have raised eosinophils and frequent exacerbations, and how many receive a biologic?",
          "How many patients seen in routine care would meet the entry criteria of a recent COPD or asthma trial?",
          "What happens to oral corticosteroid use after a biologic is started in severe asthma?",
          "Does an exacerbation risk model hold up in a population outside its development cohort?",
        ],
      },
    ],
    related: ["what-research-papers-say-about-missing-data", "external-validation-medical-ai", "omop-cdm-explained"],
  },
  {
    slug: "metabolic",
    name: "Metabolic",
    title: "MASH (NASH) Datasets for Research and AI",
    description: "Research-grade US EHR datasets for MASH (formerly NASH), with longitudinal liver labs and comorbidity history, licensed for research and AI.",
    keywords: ["mash dataset", "nash dataset", "nafld dataset", "masld dataset", "metabolic liver disease data"],
    h1: "MASH (NASH) and metabolic liver disease datasets",
    diseases: [{ name: "Metabolic dysfunction-associated steatohepatitis (MASH, formerly NASH)" }],
    intro: "MASH — metabolic dysfunction-associated steatohepatitis, formerly NASH — is a fast-moving development area, and real-world evidence on how patients progress and are treated is still thin. BCONZ provides governed, de-identified US EHR datasets for MASH research, drug development and model building.",
    uses: [
      { title: "Natural history and progression", text: "Liver enzyme and fibrosis-marker trajectories, and progression towards cirrhosis, over longitudinal follow-up." },
      { title: "Real-world treatment evidence", text: "Use and outcomes of newly approved MASH therapies and metabolic treatments such as GLP-1 receptor agonists." },
      { title: "Cardio-metabolic comorbidity", text: "Type 2 diabetes, obesity, dyslipidaemia and cardiovascular disease alongside MASH." },
      { title: "Patient identification", text: "Non-invasive markers and risk scores to find under-diagnosed patients for studies and trials." },
    ],
    dataTypes: ["Longitudinal laboratory results (liver enzymes, lipids, HbA1c)", "Diagnoses and comorbidities", "Medications and treatment history", "Imaging and elastography, where available"],
    faqs: [
      { q: "Do the datasets use the new MASH / MASLD terminology?", a: "Records use the diagnosis codes in place at the time of care, so older records typically refer to NASH or NAFLD. Cohorts are defined across both the older and newer terminology." },
      { q: "Can FIB-4 be calculated from the data?", a: "Yes, where age, AST, ALT and platelet count are recorded close together in time. How many patients have these inputs, and how often they are repeated, is confirmed during feasibility." },
      { q: "Do the datasets include liver biopsy results?", a: "Liver biopsy is uncommon in routine care, so real-world MASH data relies mainly on non-invasive tests such as FIB-4 and elastography. Where pathology results are recorded, their availability is confirmed during feasibility." },
      { q: "Are newer MASH treatments captured?", a: "Prescriptions recorded in the EHR can be included, such as MASH treatments approved since 2024 and GLP-1 receptor agonists. How recent the data is, and how many treated patients it holds, are confirmed during feasibility." },
      ...SHARED_FAQS("MASH"),
    ],
    guide: [
      {
        h2: "What a MASH real-world dataset can contain",
        paragraphs: [
          "MASH develops over years, so its value in real-world data comes from following the same patients through routine care. A MASH dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Diagnoses** under both the older terms (NAFLD, NASH) and the newer ones (MASLD, MASH), with dates.",
          "**Liver and metabolic labs over time**: ALT, AST, platelet count, GGT, lipids, HbA1c and glucose.",
          "**Comorbidities** that drive progression: type 2 diabetes, obesity, high blood pressure, dyslipidaemia and cardiovascular disease.",
          "**Medications**, including GLP-1 receptor agonists, diabetes and lipid treatments, and MASH-specific therapies approved since 2024.",
          "**Imaging and elastography**, where performed, including reports that mention fatty liver.",
          "**Liver outcomes**: cirrhosis, decompensation, liver cancer and transplant.",
        ],
      },
      {
        h2: "How MASH cohorts are defined",
        paragraphs: [
          "MASH is under-recorded: many patients never receive a diagnosis code, and codes don't say how much fibrosis is present. A cohort defined by codes alone misses most patients and over-represents those already seen by a liver specialist.",
          "Cohorts are therefore defined with your criteria during feasibility, and can combine diagnosis codes in both terminologies, repeated liver enzymes, FIB-4 calculated from routine labs, elastography and imaging findings, and cardiometabolic risk factors. Patients with heavier alcohol use, viral hepatitis or other liver diseases can be excluded where the record allows. Our guide to [finding MASH patients in real-world data](/insights/mash-real-world-data) explains each signal and its limits.",
        ],
      },
      {
        h2: "Real-world data, trial data and public datasets",
        paragraphs: [
          "MASH trials enrol selected, biopsy-staged patients and follow them for a defined period. Public liver datasets are few and usually small. Real-world EHR data covers the much larger population seen in routine care, including people who would never enter a trial, over longer follow-up. It is also less uniform: tests are done when clinicians order them, not on a schedule. That is why feasibility checks how often the measures your study depends on, such as FIB-4 inputs, are actually recorded.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "How fast do patients move between FIB-4 risk categories, and who progresses to cirrhosis?",
          "How many patients in routine care would meet the criteria for treatments approved for fibrosis stages F2 to F3?",
          "How are newly approved MASH treatments and GLP-1 receptor agonists being used, and in whom?",
          "What are the cardiovascular and liver outcomes of patients with MASH and type 2 diabetes?",
          "Does a non-invasive risk model hold up on a population outside its development cohort?",
          "Where are the patients for a MASH trial, and how many meet the inclusion criteria?",
        ],
      },
    ],
    related: ["mash-real-world-data", "what-research-papers-say-about-missing-data", "omop-cdm-explained"],
  },
  {
    slug: "immunology",
    name: "Immunology",
    title: "IBD Datasets: Crohn's Disease and Ulcerative Colitis",
    description: "Research-grade US EHR datasets for inflammatory bowel disease, including Crohn's disease and ulcerative colitis, licensed for research and AI.",
    keywords: ["inflammatory bowel disease dataset", "ibd datasets", "crohn's disease dataset", "ulcerative colitis dataset"],
    h1: "Inflammatory bowel disease datasets: Crohn's disease and ulcerative colitis",
    diseases: [{ name: "Inflammatory bowel disease (Crohn's disease and ulcerative colitis)" }],
    intro: "IBD treatment has moved through several generations of therapy, and patients often switch between them. Understanding sequencing, persistence and outcomes needs longitudinal real-world data. BCONZ provides governed, de-identified US EHR datasets for inflammatory bowel disease, including Crohn's disease and ulcerative colitis.",
    uses: [
      { title: "Treatment sequencing and persistence", text: "Switching between conventional, biologic and small-molecule therapies." },
      { title: "Real-world effectiveness and safety", text: "Outcomes, flares, hospitalisation and surgery across therapy classes in routine care." },
      { title: "Disease course", text: "Progression, complications and healthcare use in Crohn's disease and ulcerative colitis." },
      { title: "Patient stratification", text: "Identifying subgroups for trial design and targeted development." },
    ],
    dataTypes: ["Longitudinal EHR (diagnoses, encounters)", "Medications and therapy switching", "Laboratory results and inflammatory markers", "Procedures, endoscopy and surgery"],
    faqs: [
      { q: "Can Crohn's disease and ulcerative colitis be studied separately?", a: "Yes. Diagnosis codes distinguish Crohn's disease from ulcerative colitis, and cohorts can be defined for either or both. Patients whose records carry both diagnoses, or a change of diagnosis over time, are handled with rules agreed during feasibility." },
      { q: "Do the datasets include faecal calprotectin and endoscopy findings?", a: "Laboratory results such as faecal calprotectin and CRP are included where recorded. Endoscopy findings are usually in procedure reports rather than structured fields. Their availability is confirmed during feasibility." },
      { q: "Are biosimilars distinguished from originator biologics?", a: "Where the prescription record names the product, originator and biosimilar versions can be told apart. How consistently products are recorded is confirmed during feasibility." },
      ...SHARED_FAQS("inflammatory bowel disease"),
    ],
    guide: [
      {
        h2: "What an IBD real-world dataset can contain",
        paragraphs: [
          "Inflammatory bowel disease is lifelong, with flares, treatment changes and, for some patients, surgery. An IBD dataset can bring together, where they are recorded:",
        ],
        list: [
          "**Diagnoses** for Crohn's disease and ulcerative colitis, with dates of first record and later complications.",
          "**Treatments over time**: aminosalicylates, corticosteroids, immunomodulators, biologics and oral small-molecule therapies, with start and stop dates.",
          "**Inflammatory markers**: faecal calprotectin, CRP and other laboratory results.",
          "**Procedures**: colonoscopy and other endoscopy, with reports where available, and bowel surgery.",
          "**Healthcare use**: emergency visits and hospital admissions for flares or complications.",
        ],
      },
      {
        h2: "Following treatment lines in real-world data",
        paragraphs: [
          "The number of advanced IBD therapies has grown to several classes, from anti-TNF antibodies to drugs targeting integrins, interleukins and JAK enzymes, alongside biosimilars of older biologics. Patients often move between them. Trials usually test one drug against placebo or one comparator, so real-world data is where questions about sequencing are answered: what comes second or third, how long each treatment lasts, and why it stops.",
          "Answering them needs prescription records with dates, dose and product, and a way to tell a planned switch from a gap in the record. Infusions given in hospital and drugs dispensed by specialty pharmacies are not always in the same part of the record. Feasibility checks that both are captured.",
        ],
      },
      {
        h2: "Measuring disease activity",
        paragraphs: [
          "Trials use composite activity scores, but these are rarely recorded as structured data in routine care. Real-world studies rely on signals that are recorded: faecal calprotectin and CRP results, corticosteroid courses, endoscopy reports, hospital admissions and surgery. Combined, they can describe remission, flares and progression, and feasibility confirms which are available for your study.",
        ],
      },
      {
        h2: "Example research questions",
        list: [
          "Which advanced therapy is used first, second and third in Crohn's disease and ulcerative colitis, and how long does each last?",
          "How often do patients need corticosteroids after starting an advanced therapy?",
          "What happens to persistence and outcomes when patients switch from an originator biologic to a biosimilar?",
          "How many patients need bowel surgery, and how soon after diagnosis?",
          "How many patients in routine care would meet the entry criteria for a new IBD trial?",
        ],
      },
    ],
    related: ["what-research-papers-say-about-missing-data", "external-validation-medical-ai", "omop-cdm-explained"],
  },
  {
    slug: "imaging",
    name: "Medical imaging",
    title: "Medical Imaging Datasets with Reports",
    description: "De-identified medical imaging datasets with clinical reports: X-ray, CT, MRI, ultrasound and echo, licensed for imaging AI and research. Early access open.",
    keywords: ["medical imaging datasets", "medical imaging dataset for ai", "chest x-ray dataset", "ct dataset", "mri dataset", "ultrasound dataset", "echocardiography dataset", "radiology report dataset"],
    h1: "Medical imaging datasets with reports, for imaging AI and research",
    diseases: [{ name: "X-ray" }, { name: "CT" }, { name: "MRI" }, { name: "Ultrasound" }, { name: "Echocardiography" }],
    listHeading: "Modalities",
    partnerNote: "An Indian archive of X-ray, CT and MRI studies from 2016 to 2025, almost all paired with the radiologist's report.",
    sourceNote: "Early access through BCONZ partner networks in the United States and India. Modalities, volume and population for each project are confirmed during feasibility.",
    coverage: "",
    intro: "Imaging AI is limited less by model design than by data: too few studies, too little clinical text, and populations that look alike. BCONZ is opening governed access to de-identified medical imaging datasets with the clinical report, from partner networks in the United States and India, for training, external validation and imaging research. Early access is open now.",
    uses: [
      { title: "Training and fine-tuning", text: "Imaging studies with reports for developing and improving imaging-AI models." },
      { title: "External validation", text: "Test a model on studies and populations outside its development data, before submission or deployment." },
      { title: "Image–report pairs", text: "Images linked to their clinical reports, for vision-language models, report generation and label creation." },
      { title: "Targeted cohorts", text: "Cohorts defined from report text, such as a finding, body area or modality, confirmed during feasibility." },
    ],
    dataTypes: ["DICOM images, de-identified at header and pixel level before release", "Clinical reports linked to each study", "Study metadata such as modality and body area", "Clinical context from linked records, where available"],
    faqs: [
      { q: "Which imaging modalities are available?", a: "X-ray, CT, MRI, ultrasound and echocardiography through BCONZ's partner networks. Availability, volume and population for a project are confirmed during feasibility." },
      { q: "Can I license DICOM data for AI?", a: "Yes. BCONZ licenses de-identified DICOM studies with clinical reports, where available, for AI training, validation and research. The licence sets the permitted use and term. Modalities, volume and population are confirmed during feasibility." },
      { q: "Where does the imaging data come from?", a: "From BCONZ partner networks in the United States and India, including populations that are under-represented in public imaging datasets. Which sources fit a project is confirmed during feasibility." },
      { q: "Do the studies come with reports?", a: "Studies are paired with their clinical report where available, as text linked to the study. Report coverage for a project is confirmed during feasibility." },
      { q: "Can we see a sample before committing?", a: "Yes. Submit a research data request with Imaging selected and you'll see watermarked preview images straight away. If the data fits your project, a small de-identified evaluation sample can then be arranged under NDA with the data partner." },
      { q: "Can studies be selected by finding or body area?", a: "Yes. Cohorts can be defined from report text and study metadata, such as a finding, body area or modality. How many studies match a definition is confirmed during feasibility." },
      { q: "Are images de-identified in the pixels as well as the header?", a: "Both are required before release. Header fields are cleaned against the DICOM standard's confidentiality profile, and images likely to carry burned-in text, such as ultrasound and echo, are checked for names or dates in the pixels. An image that can't be confirmed clean is held back rather than released. We ask every source how its headers, pixels and reports were de-identified and checked, and you can ask the same during feasibility. [How READi de-identifies DICOM images](/platform/readi/dicom-de-identification)." },
      { q: "Is this a free dataset download?", a: "No. Access is licensed for a defined research or development purpose under a data use agreement, after feasibility and governance review." },
    ],
    guide: [
      {
        h2: "What an imaging dataset with reports can contain",
        paragraphs: [
          "A useful imaging dataset is more than a folder of images. For each study, it can bring together, where available:",
        ],
        list: [
          "**DICOM images** at their original resolution, de-identified in the header and the pixels.",
          "**The clinical report** written for the study, as text linked to the images.",
          "**Study metadata**: modality, body area, acquisition date (shifted where needed), and scanner make and model.",
          "**Patient-level context**: age band and sex and, where records are linked, diagnoses and later studies.",
        ],
      },
      {
        h2: "Why reports matter for imaging AI",
        paragraphs: [
          "Most public imaging datasets come with short labels, not the full report. The report is what turns an archive into training data: it describes findings, location and severity in the radiologist's words, so it can be used to select studies, create labels and train models that read and write reports.",
          "Reports also carry risks. They can contain names, dates and places, so they need their own de-identification pass, consistent with any date shifting in the images. Our guide to [de-identifying medical images](/insights/de-identifying-medical-images) explains what that involves.",
        ],
      },
      {
        h2: "Populations and devices beyond the usual datasets",
        paragraphs: [
          "Imaging models are often trained and tested on data from a small number of hospitals and scanner types, and populations from India and much of Asia are scarce in [public imaging datasets](/insights/public-medical-imaging-datasets-limits). Data from new sites, devices and populations is what [external validation](/insights/external-validation-medical-ai) needs, and what regulators and buyers increasingly ask to see. Feasibility confirms the modalities, devices, population and report coverage available for a project.",
        ],
      },
      {
        h2: "Example uses",
        list: [
          "Fine-tuning a chest X-ray or CT model on studies from a population it has not seen.",
          "Testing a model on a new country, site or scanner type before a regulatory submission.",
          "Building image–report pairs for report generation or vision-language models.",
          "Creating labels from report text for a specific finding, then checking them against the images.",
          "Selecting a targeted cohort, such as a finding in one body area, for a focused study.",
        ],
      },
    ],
    related: ["public-medical-imaging-datasets-limits", "external-validation-medical-ai", "licensing-medical-imaging-data-checklist", "de-identifying-medical-images"],
  },
];

export const areaBySlug = (slug: AreaSlug) => areas.find((a) => a.slug === slug)!;
