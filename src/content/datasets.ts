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
    faqs: SHARED_FAQS("neurology"),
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
    faqs: SHARED_FAQS("chronic kidney disease"),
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
    faqs: SHARED_FAQS("COPD and asthma"),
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
    faqs: SHARED_FAQS("inflammatory bowel disease"),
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
      { q: "Where does the imaging data come from?", a: "From BCONZ partner networks in the United States and India, including populations that are under-represented in public imaging datasets. Which sources fit a project is confirmed during feasibility." },
      { q: "Do the studies come with reports?", a: "Studies are paired with their clinical report where available, as text linked to the study. Report coverage for a project is confirmed during feasibility." },
      { q: "Can we see a sample before committing?", a: "Yes. Submit a research data request with Imaging selected and you'll see watermarked preview images straight away. If the data fits your project, a small de-identified evaluation sample can then be arranged under NDA with the data partner." },
      { q: "Is this a free dataset download?", a: "No. Access is licensed for a defined research or development purpose under a data use agreement, after feasibility and governance review." },
    ],
  },
];

export const areaBySlug = (slug: AreaSlug) => areas.find((a) => a.slug === slug)!;
