export const personal = {
  name: "Vaibhav Reddy Bommidi",
  title: "Data Engineer",
  phone: "+1 (901) 501-6805",
  email: "bommidivaibhav2921@gmail.com",
  location: "United States",
  summary:
    "Data Engineer with 4+ years of experience building batch and real-time data pipelines across banking, healthcare, and financial services domains using Spark, Databricks, Kafka, and cloud-based data platforms. Experienced in developing scalable ETL/ELT pipelines, lakehouse architectures, and streaming solutions using Azure Databricks, AWS Glue, BigQuery and Airflow.",
};

export const skills = [
  { category: "Programming", items: ["Python", "SQL", "PySpark", "Scala", "Shell Scripting"] },
  { category: "Cloud Platforms", items: ["Microsoft Azure", "AWS", "GCP"] },
  { category: "Azure", items: ["ADF", "ADLS", "Azure Databricks", "Synapse Analytics", "Azure SQL", "Event Hubs"] },
  { category: "AWS", items: ["S3", "Glue", "EMR", "Redshift", "Kinesis", "Lambda", "Athena", "IAM", "CloudWatch"] },
  { category: "GCP", items: ["BigQuery", "Dataflow", "Pub/Sub", "Cloud Storage"] },
  { category: "Big Data & Streaming", items: ["Apache Spark", "Kafka", "Spark Streaming", "Hadoop", "Hive"] },
  { category: "Data Warehouses", items: ["Snowflake", "Azure Synapse", "Amazon Redshift", "BigQuery"] },
  { category: "ETL & Orchestration", items: ["Azure Data Factory", "Apache Airflow", "AWS Glue", "Apache NiFi"] },
  { category: "DevOps & DataOps", items: ["Git", "Jenkins", "GitHub Actions", "Azure DevOps", "Terraform", "Docker"] },
  { category: "Analytics & BI", items: ["Power BI", "Tableau", "Looker"] },
  { category: "Methodologies", items: ["Agile (Scrum)", "SDLC", "CI/CD", "Data Governance"] },
];

export const experience = [
  {
    title: "AWS Data Engineer",
    company: "DuPont",
    location: "Wilmington, Delaware, USA",
    period: "Apr 2025 – Present",
    environment: "AWS S3, EMR, Redshift, Delta Lake, Spark SQL, Databricks",
    bullets: [
      "Developed batch and near real-time ETL pipelines using PySpark, AWS Glue, Airflow, and Kafka to process manufacturing and operational data for enterprise reporting and analytics.",
      "Designed AWS-based data lake solutions using S3, Redshift, and EMR for centralized storage and analytics of structured and semi-structured enterprise data.",
      "Built and optimized Spark SQL and Databricks workloads for large-scale analytics and enterprise reporting.",
      "Built Kafka-based streaming pipelines integrated with AWS Lambda to support near real-time monitoring and operational analytics.",
      "Automated ETL deployments and workflow scheduling using Airflow, Jenkins, Git, and Docker, improving pipeline reliability and reducing manual effort.",
      "Worked with Amazon RDS, Redshift, and DynamoDB for data storage, transformation, and reporting requirements.",
      "Collaborated with Agile teams at DuPont to deliver secure AWS data platforms leveraging IAM, KMS, CloudWatch, Jupyter, Looker, and Apache NiFi.",
    ],
  },
  {
    title: "Azure Data Engineer",
    company: "Truist Bank",
    location: "Tennessee, USA",
    period: "May 2024 – Mar 2025",
    environment: "Azure Data Factory, Azure Databricks, ADLS, Kafka, Event Hubs",
    bullets: [
      "Developed Azure Data Factory pipelines ingesting 10+ TB/day of banking transaction and customer data into ADLS and Synapse for downstream analytics and reporting.",
      "Built PySpark ETL pipelines on Azure Databricks processing over 200M daily financial transaction records for fraud monitoring and regulatory reporting.",
      "Designed and implemented Medallion (Bronze–Silver–Gold) lakehouse architecture in Databricks.",
      "Implemented real-time streaming pipelines using Kafka and Azure Event Hubs, reducing end-to-end data latency from hours to under 5 minutes.",
      "Optimized Delta Lake tables using Z-ordering, auto-compaction, and partition tuning.",
      "Developed reusable metadata-driven ETL framework in PySpark, reducing onboarding effort for new data pipelines.",
      "Implemented end-to-end data quality and observability framework using Azure Monitor and Log Analytics.",
    ],
  },
  {
    title: "GCP Data Engineer",
    company: "LPL Financial",
    location: "Hyderabad, India",
    period: "Nov 2022 – Nov 2023",
    environment: "BigQuery, Cloud Dataflow, Pub/Sub, Airflow, Cloud Storage",
    bullets: [
      "Designed batch and streaming pipelines using Cloud Dataflow and Pub/Sub to process multi-million financial transactions daily.",
      "Built BigQuery warehouse models using clustering and partitioning, saving approximately $15K per month.",
      "Developed data pipelines supporting fraud detection and customer risk analysis workflows.",
      "Implemented Airflow-driven CI/CD orchestration, reducing manual deployment effort by 50%.",
      "Implemented IAM-based access controls and data governance policies for secure access to financial datasets.",
    ],
  },
  {
    title: "Data Engineer",
    company: "Apollo Hospitals",
    location: "Hyderabad, India",
    period: "Jun 2021 – Oct 2022",
    environment: "Apache Spark, Hive, Kafka, Azure Data Lake, Jenkins, Power BI",
    bullets: [
      "Developed Spark and Hive ETL pipelines migrating 5+ TB clinical data from Oracle and SQL Server into Azure Data Lake.",
      "Built Kafka + Spark Streaming pipelines enabling near real-time ingestion and reducing refresh latency by 60%.",
      "Implemented Delta Lake optimizations in Databricks, improving pipeline stability.",
      "Automated CI/CD workflows using Jenkins and Azure DevOps, shortening release cycles by 40%.",
      "Delivered automated Power BI reporting solutions supporting operational and clinical reporting teams.",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", cloud: "AWS" },
  { name: "Google Cloud Certified Professional Data Engineer", code: "GCP-PDE", cloud: "GCP" },
  { name: "Microsoft Certified: Azure Data Fundamentals", code: "DP-900", cloud: "Azure" },
  { name: "Microsoft Certified: Data Engineer Associate", code: "DP-203", cloud: "Azure" },
];

export const education = [
  {
    degree: "Master's in Management Information Systems",
    school: "University of Memphis",
    location: "Tennessee, USA",
  },
];
