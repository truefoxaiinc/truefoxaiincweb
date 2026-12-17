// Business-facing explanatory guides; examples are illustrative, not client case studies.
export type ServiceGuide = {
  title: string; plain: string; fit: string;
  benefits: [string, string][];
  cases: { title: string; problem: string; approach: string; output: string; measure: string }[];
  flow: [string, string][];
  inputs: string[]; deliverables: string[]; limits: string; scope: string;
};
export const serviceGuides: Record<string, ServiceGuide> = {
  "private-ai-assistants": {
    "title": "Make your company knowledge useful in everyday work.",
    "plain": "Think of a private AI assistant as a company-specific knowledge helper. Instead of searching folders, manuals and spreadsheets one by one, authorised employees ask questions in natural language. The system retrieves relevant permitted material and prepares a response with references. It is not a replacement for the source of record or a guarantee of correct answers.",
    "fit": "Useful when valuable information is distributed across departments, document collections or business applications and staff repeatedly need to find, compare or explain it.",
    "benefits": [
      [
        "Less time searching",
        "Measure time to find an approved answer against the existing search process."
      ],
      [
        "More consistent information",
        "Measure whether answers cite the current policy or correct document version."
      ],
      [
        "Controlled access",
        "Test that each user receives only information their role permits."
      ]
    ],
    "cases": [
      {
        "title": "HR and employee helpdesk",
        "problem": "Employees repeatedly ask about leave, expenses and onboarding.",
        "approach": "Connect approved HR policies to a permission-aware assistant; retrieve the relevant policy section before generating an answer.",
        "output": "An answer with a policy reference, or a referral to HR if the policy is unclear.",
        "measure": "Answer correctness, source validity and helpdesk escalation rate."
      },
      {
        "title": "Technical service and maintenance",
        "problem": "Technicians lose time finding the right manual for a machine or product version.",
        "approach": "Index approved manuals, troubleshooting guides and product metadata; filter retrieval by the relevant equipment.",
        "output": "Referenced troubleshooting guidance for a technician to verify before taking action.",
        "measure": "Time to locate instructions and rate of correct document retrieval."
      },
      {
        "title": "Sales and customer support",
        "problem": "Teams need current product information and authorised customer context.",
        "approach": "Retrieve approved product knowledge and permitted CRM records through scoped integrations.",
        "output": "A source-grounded answer or a draft response for staff approval.",
        "measure": "Draft correction rate, response preparation time and access-control test results."
      }
    ],
    "flow": [
      [
        "Connect",
        "Identify approved documents, databases and tools; preserve ownership and access rules."
      ],
      [
        "Retrieve",
        "Search the permitted knowledge index for relevant, current evidence."
      ],
      [
        "Generate",
        "Pass selected context to a language model; provide source references when available."
      ],
      [
        "Verify",
        "Check grounding, refuse unsupported questions and hand off sensitive decisions."
      ]
    ],
    "inputs": [
      "Approved document collection and source owners",
      "Representative questions and expected answers",
      "Identity, role and source-access requirements",
      "Deployment, retention and integration constraints"
    ],
    "deliverables": [
      "Knowledge ingestion and retrieval pipeline",
      "Assistant interface with source references",
      "Access-control and evaluation reports",
      "Deployment, monitoring and knowledge-update plan"
    ],
    "limits": "RAG reduces reliance on model memory but cannot eliminate incorrect answers. Outdated documents, poor retrieval and permission mistakes can still create risk. Sensitive data needs explicit approval, and consequential actions require separate controls.",
    "scope": "Cost and delivery depend on source count, document quality, update frequency, user roles, model hosting, tool integrations and evaluation requirements."
  },
  "ai-smart-security": {
    "title": "Turn camera footage into actionable awareness.",
    "plain": "Conventional CCTV records video for operators to review. AI video analytics can identify configured events within authorised camera streams and surface the relevant moments for review. It supports security and safety teams; it does not determine intent or guarantee that every event is detected.",
    "fit": "Useful when a site has multiple camera feeds, repetitive monitoring tasks, defined safety or perimeter rules and an operator who can verify and respond to alerts.",
    "benefits": [
      [
        "Prioritised monitoring",
        "Measure time from a relevant event to an operator reviewing it."
      ],
      [
        "Searchable event context",
        "Measure time needed to locate a relevant video segment."
      ],
      [
        "More useful alerts",
        "Track missed events, false alerts per camera-hour and alert handling effort."
      ]
    ],
    "cases": [
      {
        "title": "Restricted-area monitoring",
        "problem": "Operators cannot continuously watch all authorised cameras.",
        "approach": "Configure a detection zone and event rules on representative footage; send a relevant event to an authorised operator.",
        "output": "A timestamped alert and permitted visual context for verification.",
        "measure": "Missed events, false alerts and operator response time."
      },
      {
        "title": "Industrial safety awareness",
        "problem": "Safety staff need timely visibility of configured conditions in operating areas.",
        "approach": "Evaluate relevant visual cues under realistic lighting, occlusion and camera conditions.",
        "output": "A reviewable alert for a defined safety condition, not an automatic enforcement decision.",
        "measure": "Detection precision and recall by operating condition."
      },
      {
        "title": "Vehicle and site activity",
        "problem": "Site teams manually review footage to understand vehicle movement or entry events.",
        "approach": "Use authorised camera feeds and defined event rules; connect event records to existing monitoring systems where feasible.",
        "output": "A searchable event record for site staff.",
        "measure": "Event retrieval time and correctly detected events. "
      }
    ],
    "flow": [
      [
        "Capture",
        "Assess compatible cameras, placement, stream access and video quality."
      ],
      [
        "Analyse",
        "Evaluate object or event detection against representative footage."
      ],
      [
        "Notify",
        "Apply configured rules and deliver alerts with permitted context."
      ],
      [
        "Review",
        "Operators verify events, record outcomes and improve alert rules."
      ]
    ],
    "inputs": [
      "Authorised camera streams and site monitoring requirements",
      "Representative footage including difficult conditions",
      "Event definitions and alert escalation procedure",
      "Privacy, retention and deployment requirements"
    ],
    "deliverables": [
      "Camera feasibility and detection evaluation",
      "Configured event detection and alert workflow",
      "Operator review interface or integration",
      "Monitoring, privacy and acceptance-test plan"
    ],
    "limits": "Lighting, occlusion, camera placement and unusual activity can reduce detection quality. Use authorised monitoring only, minimise retained footage and keep human verification before consequential action.",
    "scope": "Scope varies by camera count, video quality, required events, latency, hardware, integration and monitoring coverage."
  },
  "biometric-intelligence": {
    "title": "Connect identity verification to a trustworthy workflow.",
    "plain": "Biometric verification compares a captured characteristic such as a face or fingerprint with an enrolled identity. A practical system also checks capture quality, liveness, permission and the business rule that follows. A biometric match alone is not an access decision.",
    "fit": "Useful for defined attendance, access and identity workflows where enrolment, permissions, privacy safeguards and a non-biometric fallback can be established.",
    "benefits": [
      [
        "Fewer manual identity checks",
        "Measure completion time and manual verification effort."
      ],
      [
        "Better attendance records",
        "Measure record correction rate and integration completeness."
      ],
      [
        "Controlled verification",
        "Evaluate false matches, false non-matches and fallback handling."
      ]
    ],
    "cases": [
      {
        "title": "Workforce attendance",
        "problem": "Manual attendance records require repeated reconciliation.",
        "approach": "Use approved enrolment and verification; connect confirmed events to shift rules and HR systems.",
        "output": "A reviewable attendance record with correction and alternative check-in options.",
        "measure": "Record discrepancies, verification failures and reconciliation effort."
      },
      {
        "title": "Controlled facility access",
        "problem": "A site needs to establish identity and check access permissions.",
        "approach": "Combine verification, liveness checks and an independent access policy with fallback procedures.",
        "output": "An access request result with an audit record and escalation path.",
        "measure": "False acceptance, false rejection and legitimate-user completion rate."
      },
      {
        "title": "Identity verification in an application",
        "problem": "A digital workflow needs an additional identity check.",
        "approach": "Evaluate capture quality and verification under realistic device conditions, subject to lawful processing and user alternatives.",
        "output": "A verification result for a controlled application workflow.",
        "measure": "Completion rate, error rates across relevant groups and manual review workload."
      }
    ],
    "flow": [
      [
        "Enrol",
        "Establish an approved identity record and capture suitable reference data."
      ],
      [
        "Verify",
        "Compare a live sample using quality and anti-spoofing checks."
      ],
      [
        "Authorise",
        "Apply independent permissions and business rules; provide fallback."
      ],
      [
        "Audit",
        "Record permitted events and monitor errors, retention and access."
      ]
    ],
    "inputs": [
      "Defined identity decision and authorised user population",
      "Lawful processing basis, retention and fallback policy",
      "Representative devices, environments and samples",
      "HR, identity or access-system integration details"
    ],
    "deliverables": [
      "Enrolment and verification workflow",
      "Liveness and threshold evaluation",
      "Integration and manual exception handling",
      "Privacy, access-control and operational test plan"
    ],
    "limits": "Biometric data is sensitive. Performance varies across conditions and users; liveness checks are not infallible. Assess disproportionate impacts, minimise retained data and provide review and alternatives before consequential decisions.",
    "scope": "Effort depends on modalities, devices, enrolment quality, acceptable error rates, privacy obligations, integrations and deployment requirements."
  },
  "agentic-automation": {
    "title": "Move repetitive digital work forward with controlled AI agents.",
    "plain": "An AI agent combines reasoning with approved tools and workflow rules. Rather than just answering a question, it can collect information, validate inputs, prepare an output and request permission for an action. The system must know which actions are allowed, when to stop and who is responsible.",
    "fit": "Useful for repetitive multi-step digital workflows with clear owners, available APIs, defined success criteria and a safe way to review or reverse actions.",
    "benefits": [
      [
        "Less manual coordination",
        "Measure time and handoffs needed to complete a workflow."
      ],
      [
        "More consistent execution",
        "Measure completion rate, validation failures and rework."
      ],
      [
        "Traceable decisions",
        "Test whether approvals, tool calls and exceptions are recorded."
      ]
    ],
    "cases": [
      {
        "title": "Sales enquiry coordination",
        "problem": "Staff manually collect enquiry details and prepare CRM updates.",
        "approach": "Read authorised enquiry data, validate required fields and prepare an update for review.",
        "output": "A draft CRM record or follow-up task requiring the appropriate approval.",
        "measure": "Record completeness, review corrections and handling time."
      },
      {
        "title": "Support ticket triage",
        "problem": "Support requests need classification and assignment across teams.",
        "approach": "Retrieve approved support rules, categorise requests and suggest a destination; escalate ambiguous cases.",
        "output": "A proposed assignment and summary for a support operator.",
        "measure": "Routing accuracy, escalation rate and time to first review."
      },
      {
        "title": "Management reporting",
        "problem": "Reports require gathering information from multiple systems.",
        "approach": "Use permitted read-only connectors, reconcile fields and prepare a draft report with data sources.",
        "output": "A reviewable report with missing-data warnings.",
        "measure": "Reconciliation accuracy, preparation time and approval corrections."
      }
    ],
    "flow": [
      [
        "Define",
        "Specify the goal, permitted actions and mandatory approval points."
      ],
      [
        "Plan",
        "Gather approved context and select a bounded sequence of tool operations."
      ],
      [
        "Execute",
        "Validate inputs and outputs, preserve workflow state and request approval before sensitive actions."
      ],
      [
        "Recover",
        "Log results, stop on uncertainty and handle errors, retries or human handoff."
      ]
    ],
    "inputs": [
      "One bounded workflow and process owner",
      "Approved tool/API scopes and test environment",
      "Business rules, approval gates and exception cases",
      "Representative inputs and acceptance criteria"
    ],
    "deliverables": [
      "Workflow orchestration and tool adapters",
      "Approval interface and execution history",
      "Failure handling and evaluation suite",
      "Deployment and monitoring documentation"
    ],
    "limits": "Agents can select incorrect actions or misinterpret context. Use least privilege, deterministic validation, safe retries, human approval and an explicit stopping rule; never assume unrestricted autonomy is safe.",
    "scope": "Effort depends on workflow branches, integration readiness, data quality, action risk, approvals and reliability requirements."
  },
  "iot-edge-ai": {
    "title": "Make connected devices useful where the work happens.",
    "plain": "IoT connects physical devices to software; edge AI processes selected signals near their source instead of sending every raw reading to a central service. The result can combine local decisions with cloud visibility, depending on the device, network and business requirements.",
    "fit": "Useful for distributed equipment, sensors, cameras and field operations that need local processing, remote visibility or resilience during limited connectivity.",
    "benefits": [
      [
        "Timelier local decisions",
        "Measure end-to-end event latency under representative network conditions."
      ],
      [
        "Less unnecessary transfer",
        "Compare bandwidth and data volumes before and after local filtering."
      ],
      [
        "Better operational visibility",
        "Track device availability, telemetry completeness and recovery after disconnection."
      ]
    ],
    "cases": [
      {
        "title": "Industrial equipment monitoring",
        "problem": "Equipment readings are scattered across devices and maintenance logs.",
        "approach": "Integrate suitable sensors and gateways, evaluate local condition rules or models and sync events centrally.",
        "output": "A condition-monitoring dashboard with reviewable alerts.",
        "measure": "Telemetry completeness, event accuracy and time to investigate abnormalities."
      },
      {
        "title": "Retail or warehouse edge analytics",
        "problem": "Continuous video transfer can be costly and slow.",
        "approach": "Process authorised visual signals locally and transmit selected events or summaries.",
        "output": "A central operational view without requiring every frame to leave the site.",
        "measure": "Bandwidth, event accuracy and processing latency."
      },
      {
        "title": "Remote-site environmental monitoring",
        "problem": "A site needs useful readings even with intermittent network access.",
        "approach": "Buffer sensor readings locally, flag configured conditions and synchronise once connectivity returns.",
        "output": "Local status and a reconciled central history.",
        "measure": "Offline duration supported, lost records and synchronisation recovery. "
      }
    ],
    "flow": [
      [
        "Sense",
        "Choose devices, sensors and representative data acquisition."
      ],
      [
        "Process",
        "Run firmware, filtering or selected AI inference within hardware constraints."
      ],
      [
        "Connect",
        "Transfer permitted telemetry and manage connectivity, buffering and device identity."
      ],
      [
        "Operate",
        "Monitor device health, updates, alerts and recovery across the fleet."
      ]
    ],
    "inputs": [
      "Equipment and sensor specifications",
      "Network, power and environmental conditions",
      "Latency, offline and hardware requirements",
      "Telemetry ownership, security and integration constraints"
    ],
    "deliverables": [
      "Device and gateway architecture",
      "Firmware or local processing prototype",
      "Telemetry, device management and integration",
      "Field-test, update and monitoring plan"
    ],
    "limits": "Edge hardware has finite compute, memory and power. Connectivity may fail, sensors can drift and devices need secure updates. Validate in realistic field conditions before fleet rollout.",
    "scope": "Cost and delivery depend on hardware availability, device count, connectivity, power, local model complexity, certification needs and field testing."
  },
  "custom-ai-ml": {
    "title": "Build a model around a decision that matters.",
    "plain": "Custom machine learning learns patterns from relevant examples to support a specific prediction, classification, detection or language task. The model is only one part of a production solution: data pipelines, evaluation, integration and monitoring determine whether its outputs are useful.",
    "fit": "Useful when a decision is repeatable, representative data is available or can be collected, and existing rules or software do not reliably meet the requirement.",
    "benefits": [
      [
        "Better-supported decisions",
        "Compare prediction or classification performance against a simple baseline."
      ],
      [
        "Reduced repetitive review",
        "Measure manual workload while monitoring missed cases and incorrect outputs."
      ],
      [
        "Maintainable improvement",
        "Track drift, retraining needs and model performance after deployment."
      ]
    ],
    "cases": [
      {
        "title": "Manufacturing visual inspection",
        "problem": "Manual inspection varies across operators and production conditions.",
        "approach": "Gather labelled examples of acceptable and defective items; compare models and evaluate on unseen production samples.",
        "output": "A defect-review signal integrated into a controlled inspection workflow.",
        "measure": "Defect recall, false rejects and cycle time."
      },
      {
        "title": "Demand forecasting",
        "problem": "Planning relies on manually compiled historical sales and inventory.",
        "approach": "Evaluate data quality, seasonality and a statistical baseline before selecting a forecasting model.",
        "output": "Forecasts with error estimates for planners to review.",
        "measure": "Forecast error by product and time horizon compared with the baseline."
      },
      {
        "title": "Document classification and extraction",
        "problem": "Staff repeatedly classify documents and re-enter fields.",
        "approach": "Evaluate representative document types, extract fields and validate outputs against business rules.",
        "output": "Structured draft records with uncertain cases routed to staff.",
        "measure": "Field accuracy, correction rate and review effort."
      }
    ],
    "flow": [
      [
        "Define",
        "Identify the decision, baseline, cost of errors and success criteria."
      ],
      [
        "Prepare",
        "Collect lawful representative data; split training, validation and test sets."
      ],
      [
        "Evaluate",
        "Compare simple and advanced approaches; test performance and failure cases."
      ],
      [
        "Operate",
        "Integrate the selected model, monitor drift and manage versions and review."
      ]
    ],
    "inputs": [
      "Business decision and baseline performance",
      "Representative datasets with appropriate rights",
      "Labels, ground truth or validation process",
      "Deployment and acceptable error requirements"
    ],
    "deliverables": [
      "Feasibility and data-quality assessment",
      "Evaluated model and comparison report",
      "Production inference and data integration plan",
      "Monitoring, versioning and maintenance documentation"
    ],
    "limits": "More complex models are not always better. Insufficient or biased data, changing conditions and poorly defined targets can make a model unsuitable. Assess error consequences before automating decisions.",
    "scope": "Effort depends on data availability and labelling, problem complexity, evaluation targets, computing requirements, integration and ongoing model operations."
  },
  "web-mobile-products": {
    "title": "Build digital products around real users and workflows.",
    "plain": "Custom web and mobile development combines interfaces, backend services, data and integrations into software that supports a specific customer or employee workflow. AI can be included where it adds measurable value, but a reliable product does not require AI in every feature.",
    "fit": "Useful when spreadsheets, disconnected systems or generic applications cannot support the required workflow, access rules, customer experience or field conditions.",
    "benefits": [
      [
        "Clearer user journeys",
        "Measure task completion, errors and user feedback."
      ],
      [
        "Connected operations",
        "Measure duplicate data entry and integration failures."
      ],
      [
        "Maintainable delivery",
        "Track reliability, deployment recovery and support issues."
      ]
    ],
    "cases": [
      {
        "title": "Customer self-service portal",
        "problem": "Customers rely on phone or email for routine status requests.",
        "approach": "Design authenticated access to permitted order or support information and clear escalation paths.",
        "output": "A responsive portal with status views and enquiry handling.",
        "measure": "Task completion and routine support request volume."
      },
      {
        "title": "Field workforce mobile app",
        "problem": "Staff capture operational information on paper or in disconnected apps.",
        "approach": "Design mobile workflows with appropriate offline storage, validation and synchronisation.",
        "output": "A field app with controlled access and reliable data capture.",
        "measure": "Record completeness, sync failures and time to complete tasks."
      },
      {
        "title": "Enterprise workflow platform",
        "problem": "Approval and reporting tasks are spread across email and spreadsheets.",
        "approach": "Map roles, states and business rules; integrate existing systems with auditable APIs.",
        "output": "A shared workflow interface with dashboards and permission controls.",
        "measure": "Approval cycle time, rework and audit-record completeness."
      }
    ],
    "flow": [
      [
        "Discover",
        "Map user journeys, accessibility needs, business rules and success criteria."
      ],
      [
        "Design",
        "Prototype interfaces and define data, identity and integration architecture."
      ],
      [
        "Build",
        "Develop frontend, backend and APIs; test key workflows and failure paths."
      ],
      [
        "Launch",
        "Deploy, observe reliability, support users and improve based on evidence."
      ]
    ],
    "inputs": [
      "Target users, critical workflows and business rules",
      "Existing systems, data and integration access",
      "Device, accessibility and security requirements",
      "Release priorities, support and maintenance expectations"
    ],
    "deliverables": [
      "User journey and product design",
      "Responsive web or mobile interface and backend APIs",
      "Integration, security and functional test results",
      "Deployment and operational handover plan"
    ],
    "limits": "A polished interface cannot compensate for unclear workflows, poor data or unreliable integrations. Scope accessibility, security, offline behaviour and ongoing maintenance explicitly.",
    "scope": "Cost depends on screens and workflows, platforms, integrations, data migration, accessibility, security, release and ongoing support requirements."
  },
  "research-development": {
    "title": "Find out whether an ambitious idea can work before scaling.",
    "plain": "Research and development starts with a specific uncertainty. A proof of concept tests technical feasibility; a prototype explores the system or user experience; an MVP is a limited usable product. The correct stage depends on the question that needs evidence, not how impressive a demo looks.",
    "fit": "Useful when a model, device, integration, product or architecture has not yet been validated under representative conditions and a major build decision depends on the result.",
    "benefits": [
      [
        "Reduced uncertainty",
        "Measure agreed feasibility criteria before committing to production."
      ],
      [
        "Better investment decisions",
        "Compare candidate approaches against constraints and baseline evidence."
      ],
      [
        "A clearer next step",
        "Document what worked, what failed and what remains unknown."
      ]
    ],
    "cases": [
      {
        "title": "Computer vision feasibility",
        "problem": "A business wants to detect a defect but does not know whether available images are sufficient.",
        "approach": "Test representative images, lighting and label quality against a simple detection approach.",
        "output": "Evidence of achievable performance and unresolved failure conditions.",
        "measure": "Precision, recall and coverage of representative defect types."
      },
      {
        "title": "Edge hardware prototype",
        "problem": "A proposed device must run a model within power and latency limits.",
        "approach": "Benchmark a candidate model on suitable hardware under realistic conditions.",
        "output": "A prototype with measured latency, resource usage and identified constraints.",
        "measure": "Inference latency, power consumption and stability."
      },
      {
        "title": "New digital product concept",
        "problem": "A team is unsure whether a proposed workflow will meet users' needs.",
        "approach": "Build a limited interactive prototype and evaluate representative tasks with intended users.",
        "output": "User feedback, workflow evidence and a prioritised product scope.",
        "measure": "Task completion, usability findings and unresolved assumptions."
      }
    ],
    "flow": [
      [
        "Question",
        "Agree on the uncertainty and measurable success criteria."
      ],
      [
        "Experiment",
        "Build the smallest representative test using suitable inputs."
      ],
      [
        "Measure",
        "Compare results against the agreed criteria and alternatives."
      ],
      [
        "Decide",
        "Recommend proceed, revise, investigate further or stop; define remaining production work."
      ]
    ],
    "inputs": [
      "One explicit feasibility or product question",
      "Representative data, hardware or intended users",
      "Constraints and baseline or target criteria",
      "Decision owner and acceptable experiment scope"
    ],
    "deliverables": [
      "Experiment plan and working prototype where appropriate",
      "Results, limitations and comparison evidence",
      "Risk and feasibility assessment",
      "Next-step roadmap or documented reason to stop"
    ],
    "limits": "A prototype is evidence for a specific question, not a production certification. Results may not generalise to new data, users, sites or scale; security, reliability and operational readiness need separate validation.",
    "scope": "Scope depends on the uncertainty, experimental materials, data access, hardware, evaluation effort and required evidence."
  }
};
