import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { T } from "./theme.js";
import CheatSheet from "./CheatSheet.jsx";

/* ═══════════════════════════════════════════════════════════════════
   BLAUPAUSE — Learn & test playfully, blueprint-style.
   v2: Lessons (read mode) · glossary tooltips via [[term]] markers ·
   searchable term database · Exam Sprint · bigger question bank.
   Add a new subject: append one object to the SUBJECTS array below.
   ═══════════════════════════════════════════════════════════════════ */

/* Schema:
   { id, name, short, examDate, topics: [{ id, code, title, x, y,
       lesson: [{ h, body: ["text with [[glossary term]] markers"] }],
       quiz:  [{ q, code?, options[4], correct, explain }],
       cards: [{ front, back }],
       pairs: [{ l, r }] }],
     glossary: [{ t, d, topic }], edges: [[a,b]] }
*/
const SUBJECTS = [
  {
    id: "eist",
    name: "Introduction to Software Engineering",
    short: "EIST",
    examDate: "2026-07-20",
    topics: [
      /* ─────────────────────────── L01 ─────────────────────────── */
      {
        id: "l01", code: "L01", title: "Cloud & SE Basics", x: 60, y: 34,
        lesson: [
          { h: "Why the cloud?", body: [
            "Traditional systems ran on dedicated in-house infrastructure. Modern software is designed and deployed in the cloud instead: [[Cloud computing]] delivers computing services over the Internet from large, geo-distributed data centers hosting hundreds of thousands of machines.",
            "To share this hardware efficiently between many customers ([[Multi-tenancy]]), providers use [[Virtualization]]: software mimics physical hardware so that many virtual machines can run on one physical machine. Virtualization exists for compute (VMs, containers), network (Virtual Private Clouds) and storage (pooled storage, data lakes).",
            "Cloud types: a Public cloud is owned by a third-party provider (AWS, Azure, Google Cloud); a Private cloud is used exclusively by one organization (e.g. LRZ at TUM); a [[Hybrid cloud]] combines both, letting data and apps move between them for flexibility and compliance.",
          ]},
          { h: "The three service models", diagram: "cloud-models", body: [
            "[[IaaS]] (Infrastructure as a Service) exposes virtualized servers, storage and networking — ideal when you need full control. Examples: AWS, Azure, GCP.",
            "[[PaaS]] (Platform as a Service) gives you a platform to develop and deploy applications without managing infrastructure. Examples: Heroku, Google App Engine, Fly.io.",
            "[[SaaS]] (Software as a Service) delivers finished applications over the Internet on a subscription basis. Examples: Office 365, Salesforce, Google Workspace.",
            "Benefits of the cloud overall: scalability, cost-effectiveness, flexibility, reliability, and easier collaboration.",
          ]},
          { h: "Software engineering ≠ programming", body: [
            "\u201cSoftware engineering is programming integrated over time.\u201d It covers all tools and processes an organization uses to build and maintain code across the whole life cycle: conception → introduction → maintenance → deprecation.",
            "It is a problem-solving activity: understand the domain, deal with complexity through [[Abstraction]] and models, and deal with change (requirements evolve!).",
            "[[Abstraction]] means ignoring unnecessary details and focusing on WHAT instead of HOW — the basis of information hiding. Classic abstraction layers: the ISA between hardware and software, system calls between OS and applications, and APIs between components. A model is an abstraction of a system, and [[UML]] is the standard notation: class diagrams show classes (attributes + methods) and associations between them.",
          ]},
          { h: "Process models: Waterfall vs. Scrum", diagram: "scrum-cycle", body: [
            "Defined processes plan everything up front and follow strict rules. The classic example is the [[Waterfall model]] (Royce, 1970): strictly sequential phases with no way back — it cannot adapt to changing requirements and is considered obsolete in practice.",
            "Empirical processes inspect progress and adapt. [[Scrum]] is built on three principles: transparency, inspection, adaptation.",
            "Scrum artifacts: the [[Product backlog]] (all requirements, often as user stories), the [[Sprint]] backlog (tasks for one iteration), and the potentially shippable product increment.",
            "Scrum meetings: project kickoff (create & prioritize backlog), sprint planning, the daily scrum (15-minute standup: status, impediments), sprint review (demo to the product owner), and the sprint retrospective (improve the process).",
            "Roles: the [[Product Owner]] defines and prioritizes the backlog (the what & why) — and is part of the team, NOT the external client! The [[Scrum Master]] facilitates the process and removes impediments. The development team is self-organizing.",
          ]},
          { h: "Tactical vs. strategic programming", body: [
            "[[Tactical programming]] gets features working as fast as possible — short-sighted design that makes complexity grow and quality degrade over time.",
            "[[Strategic programming]] treats good design as an investment: working code isn't enough. Clean interfaces, documentation, and trade-off analysis pay off — over a long time the strategic approach makes faster progress (Ousterhout).",
          ]},
        ],
        quiz: [
          { q: "You deploy your app on Heroku without managing any servers. Which cloud service model are you using?", options: ["IaaS", "PaaS", "SaaS", "Baremetal"], correct: 1, explain: "PaaS = a platform for development & deployment without infrastructure management (Heroku, App Engine, Fly.io). IaaS would be a raw AWS VM; SaaS is a finished app like Office 365." },
          { q: "Which principle is NOT one of the three Scrum pillars?", options: ["Transparency", "Inspection", "Documentation", "Adaptation"], correct: 2, explain: "Scrum is built on transparency, inspection and adaptation. Documentation is not a Scrum pillar." },
          { q: "Who defines and prioritizes the product backlog in a Scrum team?", options: ["Scrum Master", "Product Owner", "Development Team", "The external client"], correct: 1, explain: "The Product Owner owns the backlog (the 'what' and 'why'). Careful: the PO is part of the Scrum team and is NOT the external client!" },
          { q: "Why is the waterfall model considered obsolete?", options: ["Its licenses are too expensive", "It cannot adapt to changing requirements", "It forbids documentation", "It only works for small teams"], correct: 1, explain: "Waterfall (Royce 1970) is strictly sequential — once a phase is finished you cannot go back, so changing requirements cannot be accommodated." },
          { q: "\u201cSoftware engineering\u201d differs from \u201cprogramming\u201d mainly through …", options: ["the programming language used", "integration over time: tools & processes for the whole life cycle", "the number of lines of code", "the use of AI tools"], correct: 1, explain: "\u201cSoftware engineering is programming integrated over time\u201d — everything from conception through maintenance to deprecation." },
          { q: "Strategic programming means …", options: ["hacking features as fast as possible", "working code is enough — design comes later", "an investment mindset: clean design, docs, trade-off analysis", "only working with UML diagrams"], correct: 2, explain: "Strategic = long-term thinking: simple interfaces, good documentation, weighing design alternatives. Tactical is faster at first but degrades over time (Ousterhout)." },
          { q: "A company runs some workloads at LRZ (their own data center) and bursts into AWS when load peaks. This is a …", options: ["Public cloud", "Private cloud", "Hybrid cloud", "Serverless cloud"], correct: 2, explain: "Hybrid = combining private and public clouds, letting data and applications move between them — more flexibility, deployment options and compliance control." },
          { q: "What is the main purpose of virtualization in the cloud?", options: ["Making software run faster than on bare hardware", "Sharing physical hardware efficiently among multiple tenants", "Encrypting all customer data", "Replacing operating systems"], correct: 1, explain: "Virtualization creates virtual representations of servers/storage/networks so many tenants can share one physical machine efficiently (multi-tenancy)." },
          { q: "In which Scrum meeting does the team demonstrate the realized backlog items to the product owner?", options: ["Daily Scrum", "Sprint planning", "Sprint review", "Sprint retrospective"], correct: 2, explain: "Sprint review = demo at the end of a sprint. The retrospective afterwards inspects the process itself; the daily scrum is the 15-minute standup." },
          { q: "Which UML diagram shows classes with their attributes, methods and associations?", options: ["Use-case diagram", "Class diagram", "Deployment diagram", "Activity diagram"], correct: 1, explain: "Class diagrams model the structure of classes and their relationships — used in requirements analysis, system design and implementation." },
          { q: "Which of these is a typical SaaS application?", options: ["A rented virtual machine", "Google App Engine", "Customer relationship management (CRM) like Salesforce", "A Kubernetes cluster"], correct: 2, explain: "SaaS = finished software over the internet: mail/office tools, CRM, ERP. A rented VM is IaaS, App Engine is PaaS." },
        ],
        cards: [
          { front: "IaaS vs. PaaS vs. SaaS", back: "IaaS: virtualized infrastructure, full control (AWS, Azure, GCP) · PaaS: platform for dev/deployment (Heroku, App Engine) · SaaS: finished software on subscription (Office 365, Salesforce)" },
          { front: "The 3 Scrum artifacts", back: "Product backlog (all requirements) · Sprint backlog (tasks of one sprint) · Potentially shippable product increment (result of the sprint)" },
          { front: "The 5 Scrum meetings", back: "Kickoff (create backlog) · Sprint planning · Daily scrum (15-min standup) · Sprint review (demo to PO) · Sprint retrospective (improve process)" },
          { front: "What is abstraction?", back: "Ignoring unnecessary details: focus on WHAT instead of HOW. Basis of information hiding. Examples: ISA, syscalls, APIs." },
          { front: "Hybrid cloud", back: "Combination of public and private cloud — data/apps can move between them. Benefits: flexibility, deployment options, compliance." },
          { front: "Tactical vs. strategic programming", back: "Tactical: ship features ASAP, short-sighted, complexity grows. Strategic: investment mindset — clean interfaces, docs, trade-off analysis; faster progress long-term." },
        ],
        pairs: [
          { l: "IaaS", r: "AWS / Azure / GCP" },
          { l: "PaaS", r: "Heroku / Fly.io" },
          { l: "SaaS", r: "Office 365" },
          { l: "Private cloud", r: "LRZ @ TUM" },
          { l: "Scrum Master", r: "removes impediments" },
          { l: "Product Owner", r: "prioritizes the backlog" },
        ],
      },
      /* ─────────────────────────── L02 ─────────────────────────── */
      {
        id: "l02", code: "L02", title: "Requirements & Architectures", x: 300, y: 34,
        lesson: [
          { h: "Requirements: what, not how", body: [
            "Requirements are features and constraints a system must satisfy to be accepted by the client. They describe the user's view — WHAT, not HOW. System design, implementation technology and development methodology are NOT requirements.",
            "[[Functional requirement]]s describe concrete tasks and functions, usually expressed as use cases or user stories (\u201cAs a user, I want … so that …\u201d). [[Non-functional requirement]]s describe quality attributes: performance, reliability, security, maintainability, usability.",
          ]},
          { h: "The 6 stages of requirements engineering", diagram: "re-stages", body: [
            "1) [[Elicitation]]: gather requirements from stakeholders via interviews, surveys, workshops, observation. 2) Analysis: understand, categorize, prioritize, resolve conflicts, check feasibility. 3) Specification: document formally, e.g. in an [[SRS]] with functional + non-functional requirements and acceptance criteria.",
            "4) Validation: [[Verification]] checks that the requirements were captured correctly (stakeholder reviews); [[Validation]] checks that the SYSTEM meets the requirements (tests, prototypes, simulations). 5) Management: prioritize, track changes, keep traceability requirement ↔ design ↔ code ↔ test. 6) Maintenance: keep requirements up to date after deployment.",
          ]},
          { h: "Non-functional requirements in the cloud", body: [
            "Performance: [[Latency]] (time from request to response), [[Throughput]] (work units per time), [[Utilization]] (% of capacity used). An [[SLA]] is a measurable agreement between provider and client about such metrics.",
            "[[Scalability]]: adapting to growing workloads. Vertical scaling (scale-up) = a bigger machine; horizontal scaling (scale-out) = more machines. [[Elasticity]] = automatically growing/shrinking resource usage with the workload.",
            "Reliability: fault tolerance = operating correctly despite failures. Metrics: [[MTBF]] (mean time between failures), [[MTTF]] (mean time to failure, non-repairable), [[MTTR]] (mean time to repair).",
            "[[Availability]] is measured in \u201cnines\u201d: 99.99% (four nines) allows ≈ 52.6 minutes of downtime per year; 99.999% (five nines) ≈ 5.26 minutes per year.",
            "Security is defined by the [[CIA triad]]: Confidentiality, Integrity, Availability. Plus maintainability (modular design, version control, CI/CD) and deployability (build/release management, containers, DevOps pipelines).",
          ]},
          { h: "Client-server, REST and gRPC", body: [
            "The client-server architecture divides work between clients (request services, own the UI) and servers (process requests, manage data) communicating over a network with a request-response protocol.",
            "[[REST]] is resource-centric: resources are identified by URIs (e.g. /repos/owner/repo/branches), operations map to HTTP methods — GET (read), POST (create), PUT (update), DELETE (remove) — and data is usually JSON. REST constraints: client-server separation, stateless, cacheable, uniform interface, transparency.",
            "[[gRPC]] is function-centric: a remote procedure call framework over HTTP/2 that serializes data with [[Protocol Buffers]]. You define message types in .proto files (an [[IDL]]); the protoc compiler generates code for serialization, deserialization and typed accessors in many languages. The client stub performs [[Marshalling]] of arguments, the server unmarshals, executes, and returns the result. Both REST and gRPC are stateless — every request is independent.",
          ]},
          { h: "Monolith vs. microservices", diagram: ["monolith-microservices", "two-phase-commit"], body: [
            "A [[Monolith]] packages all functionality into one deployable unit (e.g. one JAR). Variants: single-process (everything tightly coupled) and modular monolith (one package, independent modules). Benefits: easy development (code reuse, end-to-end tests, simple debugging, unified logging), simple deployment, and performance (shared memory, cheap function calls). A monolith can still be scaled by running multiple instances behind a [[Load balancer]].",
            "Drawbacks appear with growth: tight coupling means one change can affect everything, the whole app must be redeployed, everything scales together, and one bug crashes it all.",
            "[[Microservices]] enforce [[Loose coupling]] (changing one service doesn't require changing others) and high functional cohesion (one service = one well-defined purpose). Advantages: technological heterogeneity (best DB per service), fine-grained scaling, robustness (partial functionality survives failures), composability.",
            "Pain points: harder development/testing, inter-service communication over the network (latency, new attack vectors → encryption/authentication), and distributed data (each service owns its database → consistency problems).",
            "Consistency patterns: [[2PC]] (two-phase commit) — prepare phase: coordinator asks all participants, they vote yes/no; commit phase: unanimous yes → commit, any no → rollback for everyone. The [[Saga pattern]] instead runs local transactions and, on failure, executes compensating actions to undo completed steps. Latency can be hidden with asynchronous communication via a [[Message queue]].",
            "The [[Strangler pattern]] migrates a monolith incrementally: carve out cohesive functions via domain-driven design, split databases so each service owns its data, extract shared data as its own service, and put everything behind REST APIs.",
          ]},
        ],
        quiz: [
          { q: "Which HTTP method do you use in REST to update an existing resource?", options: ["GET", "POST", "PUT", "DELETE"], correct: 2, explain: "GET = read, POST = create, PUT = update, DELETE = remove." },
          { q: "What is the FIRST stage of requirements engineering?", options: ["Specification", "Analysis", "Elicitation", "Validation"], correct: 2, explain: "Order: Elicitation → Analysis → Specification → Validation → Management → Maintenance. Elicitation = gathering requirements (interviews, surveys, workshops)." },
          { q: "\u201cFive nines\u201d (99.999%) availability allows at most how much downtime per year?", options: ["52.6 minutes", "5.26 minutes", "5.26 hours", "52.6 seconds"], correct: 1, explain: "99.999% ≈ 5.26 min/year. For comparison: 99.99% (four nines) ≈ 52.6 min/year." },
          { q: "What does gRPC use to serialize its messages?", options: ["JSON", "XML", "Protocol Buffers", "YAML"], correct: 2, explain: "gRPC uses Protocol Buffers (binary, compact, generated from .proto files) over HTTP/2. REST typically uses JSON over HTTP." },
          { q: "In two-phase commit, ONE participant votes \u201cno\u201d. What happens?", options: ["Only that participant aborts", "The coordinator decides by majority", "All participants roll back", "The transaction retries until everyone agrees"], correct: 2, explain: "2PC guarantees atomicity: commit only on a UNANIMOUS yes. A single no → rollback for everyone." },
          { q: "Which of these is NOT a requirement?", options: ["Error handling", "User interaction", "The implementation technology to use", "Environmental conditions"], correct: 2, explain: "Requirements describe WHAT, not HOW. System design, implementation technology and development methodology are not requirements." },
          { q: "Which advantage belongs to microservices (vs. a monolith)?", options: ["Cheap function calls via shared memory", "Fine-grained scaling of individual services", "Easier end-to-end debugging", "Deploying a single package"], correct: 1, explain: "Microservices: each service scales to its own needs. Shared memory, simple debugging and single-package deployment are monolith advantages." },
          { q: "Checking that the finished system actually meets stakeholder needs (via tests, prototypes, simulations) is called …", options: ["Verification", "Validation", "Elicitation", "Specification"], correct: 1, explain: "Validation = does the SYSTEM meet the requirements? Verification = were the REQUIREMENTS captured correctly (reviews with stakeholders)?" },
          { q: "Your service must handle 3× more users during holiday sales and automatically shrink afterwards. This property is called …", options: ["Elasticity", "Durability", "Cohesion", "Hermeticity"], correct: 0, explain: "Elasticity = the ability to expand/shrink resource usage automatically with increasing/decreasing workload. Scalability is the general ability to adapt to growing load." },
          { q: "Both REST and gRPC follow stateless communication. What does that mean?", options: ["The server never stores any data", "Each request is independent — the server keeps no session state between requests", "Clients cannot send data", "All messages are encrypted"], correct: 1, explain: "Stateless: the server does not maintain state between requests; every request carries what it needs. (The server can still have a database!)" },
          { q: "In the Saga pattern, what happens when one local transaction fails?", options: ["A global lock is taken", "Services that already finished run compensating actions to undo their changes", "The coordinator retries forever", "Nothing — partial results are kept"], correct: 1, explain: "Saga: every microservice runs a local transaction and reports back; on failure, completed services execute compensating (undo) actions. No global atomic commit like 2PC." },
          { q: "In a three-tier architecture, which tiers are allowed to communicate directly?", options: ["Presentation ↔ Data", "Presentation ↔ Application and Application ↔ Data", "All tiers with each other", "Only Data ↔ Data"], correct: 1, explain: "All interactions go through the application tier: presentation (UI) and data (storage) never talk to each other directly." },
        ],
        cards: [
          { front: "Functional vs. non-functional requirements", back: "Functional: concrete tasks/functions (use cases, user stories). Non-functional: quality attributes like performance, security, maintainability, reliability." },
          { front: "MTBF · MTTF · MTTR", back: "MTBF: mean time BETWEEN failures · MTTF: mean time TO failure (non-repairable) · MTTR: mean time TO REPAIR" },
          { front: "Saga pattern", back: "Every microservice runs a local transaction and reports success/failure. On failure: already-finished services run COMPENSATING actions (undo)." },
          { front: "Strangler pattern", back: "Incremental monolith → microservices migration: cut via domain-driven design, split DBs per service, extract shared data as its own service, put everything behind REST APIs." },
          { front: "The REST constraints", back: "Client-server separation · Stateless · Cacheable · Uniform interface · Transparency (proxies/load balancers possible)" },
          { front: "SLA", back: "Service Level Agreement: measurable agreement between provider and client about metrics (e.g. latency, availability)." },
          { front: "gRPC workflow", back: "Define messages in .proto (IDL) → protoc generates code → client stub marshals args → network → server unmarshals, executes, returns → client processes result." },
        ],
        pairs: [
          { l: "GET", r: "read a resource" },
          { l: "POST", r: "create a resource" },
          { l: "PUT", r: "update a resource" },
          { l: "DELETE", r: "remove a resource" },
          { l: "REST", r: "resource-centric · JSON" },
          { l: "gRPC", r: "function-centric · Protobuf" },
        ],
      },
      /* ─────────────────────────── L03 ─────────────────────────── */
      {
        id: "l03", code: "L03", title: "Modularity & Data Management", x: 60, y: 168,
        lesson: [
          { h: "Complexity: the enemy", body: [
            "Tony Hoare: a design is either so simple that there are obviously no deficiencies — or so complicated that there are no obvious deficiencies. [[Complexity]] is anything about a system's structure that makes it hard to understand and modify.",
            "Three symptoms: [[Change amplification]] (a simple change requires edits in many places), [[Cognitive load]] (how much a developer must know to complete a task), and [[Unknown unknowns]] (it isn't obvious which code must be modified).",
            "Two causes: [[Dependency|Dependencies]] (code that cannot be understood in isolation — minimize them, they can't be eliminated) and [[Obscurity]] (important information is not obvious: bad docs, hidden assumptions).",
            "Design goals are the non-functional requirements, and they conflict: efficiency vs. portability, cost vs. robustness, rapid development vs. functionality — good design balances these trade-offs.",
          ]},
          { h: "Modularity: divide & conquer", body: [
            "Decompose the system into [[Module]]s (classes, methods, subsystems, services — microservices are modularity at architecture level).",
            "[[Cohesion]] measures dependency WITHIN one module — high cohesion is good (classes perform related tasks). [[Coupling]] measures dependency BETWEEN modules — low coupling is good (changes stay local).",
            "Goal: high cohesion + low coupling. Achieve it with small interfaces, information hiding, little/no global data, and interactions mostly inside modules. Compiler example: when every subsystem reads and writes the symbol table, cohesion is poor — fix it by making the symbol table its own subsystem.",
            "The [[Facade pattern]] reduces coupling: one unified interface in front of a subsystem; public operations delegate to internal classes. It hides the \u201cdesign spaghetti\u201d, enables mock objects, and lets you integration-test before internals exist.",
          ]},
          { h: "Interfaces: deep beats shallow", body: [
            "An [[Interface]] is the boundary between subsystems. Its formal part is in the code (signatures, types, exceptions); its informal part lives in comments (side effects, preconditions) — developers must know both. Think of the interface as the module's promise; the implementation is the code keeping that promise.",
            "A [[Deep module]] offers lots of functionality behind a small, simple interface — the best abstraction. Prime example: Linux file I/O with only open/read/write/seek/close hides storage layout, caching, permissions and concurrency. A [[Shallow module]] has a big interface but little functionality — it hides almost nothing and creates coupling.",
            "Somewhat general-purpose modules tend to be deeper: the Linux VFS supports ext3/4, BTRFS, ZFS through one clean interface. But beware over-generalization.",
            "[[Information hiding]] (Parnas): each module encapsulates design decisions in its implementation, invisible in the interface → interfaces stay stable while implementations change. The opposite, [[Information leakage]], is a design decision reflected in multiple modules → hidden dependencies.",
          ]},
          { h: "Layered architectures", diagram: "layered", body: [
            "A [[Layered architecture]] divides the system into layers; a layer only depends on services from LOWER layers and knows nothing about higher ones. Examples everywhere: file systems, the TCP/IP network stack, three-tier web apps.",
            "Closed layered architecture: each layer may only call the layer DIRECTLY below → clean interfaces, portability, maintainability. Open layered architecture: a layer may call ANY layer below → performance (e.g. DPDK bypassing the kernel network stack).",
            "Principle A — different layer, different abstraction: adjacent layers must offer different abstractions. A [[Pass-through method]] (it only calls a same-signature method one layer down) signals a bad decomposition — remove it by calling directly, redistributing functionality, or merging classes.",
            "Principle B — pull complexity downwards: hide complexity inside the module instead of pushing it to users. Configuration parameters are often a sign of an incomplete solution: the module should solve the problem completely.",
          ]},
          { h: "Data management systems", body: [
            "Applications manage state through data management systems, each offering a data model + APIs with different trade-offs.",
            "A) [[Key-value store]]: data as key → value with get(key) and put(key, value). Used for caching and simple access patterns; scales well (NoSQL). [[Memcached]] is an in-memory KVS (volatile, hash table with chaining, read caching); [[RocksDB]] is a persistent KVS built on [[LSM tree]]s (MemTable in RAM + SSTables on SSD).",
            "B) Filesystems: persistent storage with a hierarchical namespace (directories/files), metadata, ACLs, and open/close/read/write/seek APIs. They are the general storage layer beneath most other data systems (Linux: VFS as the unified interface).",
            "C) [[Shared log]]s: append-only, totally ordered sequences of records. APIs: append(x) → position, read(p), trim(p) (garbage collection in the background). Great sequential performance; used for monitoring, event streams, stream processing, and database fault tolerance.",
            "D) Relational databases: tables of columns (typed attributes) and rows (records). The [[Primary key]] uniquely identifies a row; a [[Foreign key]] references another table's primary key, creating relationships. [[SQL]] is the declarative language: SELECT … FROM … WHERE …, plus INSERT/UPDATE/DELETE, CREATE/ALTER, GRANT/REVOKE, COMMIT/ROLLBACK.",
            "Transactions guarantee [[ACID]]: Atomicity (all changes or none), Consistency (consistent state before and after), Isolation (intermediate states invisible to others — concurrent transactions appear serialized), Durability (committed changes survive failures).",
          ]},
          { h: "The MVC pattern", diagram: "mvc", body: [
            "[[MVC]] separates an app into Model (data + business logic; notifies the view on changes), View (layout and display), and Controller (routes user input, updates model and view).",
            "Shopping-cart flow: user clicks in the VIEW → CONTROLLER receives it → updates the MODEL (database) → model updates the VIEW.",
            "Pull variant: view/controller fetch data on demand (saves bandwidth, may miss intermediate updates). Push variant: the model sends every change (never misses updates, costs bandwidth). Variants like MVP and MVVM keep the same core idea.",
          ]},
        ],
        quiz: [
          { q: "What characterizes a good system design?", options: ["High coupling + high cohesion", "Low coupling + low cohesion", "High cohesion + low coupling", "Low cohesion + high coupling"], correct: 2, explain: "High cohesion WITHIN modules (related tasks together), low coupling BETWEEN modules (changes stay local)." },
          { q: "What is a \u201cdeep module\u201d (Ousterhout)?", options: ["A module with many public methods", "Lots of functionality behind a small, simple interface", "A module low in the layer stack", "A module with a deep inheritance hierarchy"], correct: 1, explain: "Deep = small interface (low cost), much functionality (high benefit). Prime example: Linux file I/O with only open/read/write/seek/close." },
          { q: "A method only calls a same-named method one layer below — nothing else. Which principle does this pass-through method violate?", options: ["Pull complexity downwards", "Different layer, different abstraction", "Information hiding", "Least privilege"], correct: 1, explain: "Pass-through methods reveal that two adjacent layers offer the same abstraction → bad decomposition. Fix: call directly, redistribute functionality, or merge the classes." },
          { q: "A data management system offers only get(key) and put(key, value). What is it?", options: ["Relational database", "Shared log", "Filesystem", "Key-value store"], correct: 3, explain: "get/put = KVS API. A shared log has append/read/trim, the database SQL, the filesystem open/read/write/seek/close." },
          { q: "ACID: what does the \u201cI\u201d stand for and mean?", options: ["Integrity — data is trustworthy", "Isolation — intermediate states are invisible to other transactions", "Idempotency — repeated execution is harmless", "Immutability — data never changes"], correct: 1, explain: "Isolation: concurrent transactions appear serialized. (A=Atomicity, C=Consistency, D=Durability. Integrity belongs to CIA, not ACID!)" },
          { q: "In the MVC pattern, which component processes user input and updates the model?", options: ["View", "Model", "Controller", "Observer"], correct: 2, explain: "Controller = logic reacting to input, updating model and/or view. Model = data + business logic, View = display." },
          { q: "A seemingly simple change requires code modifications in many different places. This complexity symptom is called …", options: ["Cognitive load", "Change amplification", "Unknown unknowns", "Information leakage"], correct: 1, explain: "Change amplification. Cognitive load = how much you must know; unknown unknowns = it's unclear WHICH code to change." },
          { q: "Which statement about information hiding is correct?", options: ["The interface should expose all design decisions", "Design decisions are encapsulated in the implementation, invisible in the interface", "It means encrypting the source code", "It only applies to databases"], correct: 1, explain: "Information hiding (Parnas): modules hide design decisions → stable interfaces, exchangeable implementations. The opposite (leakage) creates hidden dependencies." },
          { q: "Which architecture allows a layer to call operations from ANY layer below it?", options: ["Closed layered architecture", "Open layered architecture", "Client-server architecture", "Monolith"], correct: 1, explain: "Open = any lower layer callable → performance (e.g. DPDK bypassing the Linux network stack). Closed = only the layer directly below → cleaner, more portable." },
          { q: "RocksDB keeps data both in RAM and on SSD using which core data structure?", options: ["B-tree only", "Log-structured merge (LSM) trees", "Hash table with chaining", "Circular buffer"], correct: 1, explain: "RocksDB is a persistent KVS built on LSM trees: a MemTable in memory for fast writes/lookups plus SSTables on persistent storage. Memcached uses a hash table with chaining, purely in memory." },
          { q: "Which SQL statement retrieves the names of all customers billed in Munich?", code: "SELECT customer_name\nFROM customer_table\nWHERE billing_address = 'Munich';", options: ["This is a data-definition statement", "A declarative query: describe WHAT you want, not HOW to get it", "An imperative loop over all rows", "A transaction commit"], correct: 1, explain: "SQL is declarative: SELECT <columns> FROM <table> WHERE <predicate>. The database engine decides how to execute it." },
          { q: "Which shared-log API call marks a position as no longer containing valid data (enabling garbage collection)?", options: ["append(x)", "read(p)", "trim(p)", "delete(p)"], correct: 2, explain: "trim(p) indicates no valid data exists at position p; garbage collection then works in the background. append adds at the end, read returns an entry." },
        ],
        cards: [
          { front: "3 symptoms of complexity", back: "1) Change amplification: small change → many places · 2) Cognitive load: how much you must know · 3) Unknown unknowns: unclear WHAT must be changed" },
          { front: "Information hiding (Parnas)", back: "Each module encapsulates design decisions in its implementation, invisible in the interface → stable interface, exchangeable implementation. Opposite: information leakage." },
          { front: "Open vs. closed layered architecture", back: "Closed: each layer calls ONLY the one directly below → clean, portable, maintainable. Open: any lower layer callable → performance (e.g. DPDK bypasses kernel stack)." },
          { front: "Memcached vs. RocksDB", back: "Memcached: in-memory KVS, volatile, for read caching (hash table + chaining). RocksDB: persistent KVS, fault-tolerant (LSM trees: MemTable in RAM + SSTables on SSD)." },
          { front: "Shared log APIs", back: "append(X) → position · read(P) → entry · trim(P) → mark invalid (background GC). Append-only, totally ordered by time." },
          { front: "Facade pattern", back: "One unified, simplified interface in front of a subsystem. Reduces coupling, hides 'design spaghetti', enables mocks & early integration testing." },
          { front: "ACID", back: "Atomicity: all or nothing · Consistency: consistent before & after · Isolation: intermediate states invisible (appears serialized) · Durability: committed changes survive failures" },
        ],
        pairs: [
          { l: "Memcached", r: "in-memory KVS (cache)" },
          { l: "RocksDB", r: "persistent KVS (LSM)" },
          { l: "Shared log", r: "append-only, ordered" },
          { l: "SQL", r: "declarative queries" },
          { l: "Primary key", r: "unique row identifier" },
          { l: "Foreign key", r: "reference to another table" },
        ],
      },
      /* ─────────────────────────── L04 ─────────────────────────── */
      {
        id: "l04", code: "L04", title: "Performance & Concurrency", x: 300, y: 168,
        lesson: [
          { h: "Performance metrics & measurement", diagram: "pipeline", body: [
            "Performance directly impacts success (Google's \u201cTail at Scale\u201d, Amazon, Netflix). Key metrics: [[Latency]] — the delay from request to response; latencies of pipeline stages ADD UP. [[Throughput]] — the rate of useful work; a pipeline's throughput is at most the MINIMUM of its stages (the slowest stage is the bottleneck). [[Utilization]] — % of capacity used; overhead is capacity spent on non-useful work (e.g. a VM layer).",
            "Follow a measurement-driven, iterative approach (\u201cMeasure, then build\u201d): measure → pick a metric → find the bottleneck → predict the impact (back-of-the-envelope) → improve → measure again → iterate, respecting diminishing returns.",
            "Manual timing (CPU time vs. wall time) doesn't scale and is noisy. Use automated tools: Linux perf ([[Profiling]] of kernel + userland), Java profilers, gprofng — and visualize stack traces with [[Flame graph]]s to spot hot paths quickly.",
          ]},
          { h: "Five hints for performance", body: [
            "1) Resource splitting: dedicate resources instead of sharing → predictable performance, no noisy neighbors (Intel CAT partitions the last-level cache). Cost: possible waste.",
            "2) [[Caching]]: store the triple [f, x, f(x)] so repeated computations become lookups. Cache hit = fast path; miss = slow path + populate the cache.",
            "3) Compute in background (asynchronous processing): do as little as possible before responding; use idle time for background work. Search engines crawl and index in the background — only serving is synchronous.",
            "4) [[Batch processing]]: collect data and process it in bulk instead of one item at a time.",
            "5) Parallelism: split a task into subtasks running simultaneously — scale-up on multicores/GPUs, scale-out on distributed systems. Parallelizing the bottleneck stage raises pipeline throughput. Fun fact: search engines use all five hints.",
          ]},
          { h: "Threads & scheduling", diagram: "thread-process", body: [
            "A [[Thread]] is a schedulable unit of execution: a set of registers (including the instruction pointer) plus a stack. A [[Process]] is not a thread: it is the program (code) + resources (address space, file descriptors) + one or more threads sharing those resources.",
            "The [[Scheduler]] answers three questions. WHEN? Cooperative (thread yields voluntarily) vs. [[Preemptive scheduling]] (timer interrupt, I/O event, or a higher-priority thread forces a switch). WHICH? Election algorithms: round robin, fairness-based (CFS — the current Linux scheduler picks the thread that needs to catch up most), priority-based (O(1)), earliest deadline first (real-time). WHERE? Respecting shared caches, NUMA, SMT, big.LITTLE, and load balancing.",
            "Server thread management: spawning per request (fork-join style — simple, but thread-creation overhead) vs. a [[Thread pool]] with a shared work queue (no creation overhead, but workers need synchronization).",
          ]},
          { h: "Synchronization", body: [
            "A [[Race condition]]: program behavior depends on the order of operations (two workers popping the same list head). A [[Critical section]] is code only one thread may execute at a time; code is [[Thread-safe]] when shared data is accessed without race conditions.",
            "Primitives (with Java classes): [[Mutex]] — one thread in the critical section; lock()/unlock(); Java: ReentrantLock. [[Readers-writer lock]] — unlimited concurrent readers OR exactly one writer; Java: ReentrantReadWriteLock. [[Semaphore]] — a counter of permits; wait()/acquire() decrements (blocks at 0), signal()/release() increments; both atomic; Java: Semaphore(permits). [[Barrier]] — N threads wait for each other at one point; Java: CyclicBarrier(parties).await().",
            "Hazards: [[Deadlock]] (everyone waits for everyone — no progress), [[Livelock]] (threads keep acting but make no progress), [[Starvation]] (one thread is perpetually denied access). Classic problems: producer-consumer (= our work queue), sleeping barber, dining philosophers.",
            "A lock-free [[Ring buffer]] solves single-producer/single-consumer without locks: array + capacity + producer index + consumer index. FULL when (prod+1) % capacity == cons; EMPTY when prod == cons.",
            "Communication paradigms: synchronous access waits (active polling or blocking); asynchronous access does something else and gets notified — or polls occasionally.",
          ]},
          { h: "Accelerators", body: [
            "AI workloads outgrow CPU-only computing → accelerators: [[GPU]]s (hundreds to thousands of cores, [[SIMD]] — all cores execute the same instruction on different data, own memory hierarchy), FPGAs, TPUs.",
            "Heterogeneous computing: control code runs on the host CPU; compute-intensive kernels run on the accelerator. Flow: initialize GPU with the kernel binary → write inputs to GPU memory → invoke → wait → read outputs.",
          ]},
          { h: "Scalability (scale-out)", body: [
            "Limits of one machine: 2× the specs costs more than 2×, eventually no bigger machine exists, maintenance = outage, one location = high latency for remote users. [[Scale-out]] uses many small machines: no shared memory — communication via network requests. Benefits: cheap commodity hardware, global placement, fault tolerance, huge workloads. At scale, failures are the norm: 2–5% of disks fail per year → with 10,000 disks expect about one failure per day.",
            "Stateless services scale easily: any app server can handle any request behind a [[Load balancer]] — the database is the hard part. Two techniques, usually combined:",
            "[[Replication]]: copies of data on multiple machines. Primary-backup (leader-follower): all WRITES go to the leader, which forwards updates; READS can hit leader or followers — but followers may lag (stale reads!). Weaknesses: write bottleneck, slow/complex failover, sync (consistent, slow) vs. async (fast, may lose data). Replication helps read-heavy workloads and fault tolerance — NOT oversized datasets or write-heavy loads.",
            "[[Sharding]] (partitioning): split the dataset so each machine stores part of it. By key range → skewed load. \u201cHash modulo n\u201d → uniform, but no range queries, and changing n moves almost every key. [[Consistent hashing]]: treat hashes as a ring with k random boundaries per shard — adding a shard only moves keys in the newly assigned ranges.",
            "Consistency models: [[Linearizability]] — all operations appear atomic in one real-time global order (strongest; high latency; CP; Google Spanner). Sequential consistency — one agreed global order, not tied to real time. [[Eventual consistency]] — without new updates all replicas converge eventually; stale reads possible meanwhile (AP; social feeds, product catalogs).",
            "[[Secondary index]]es under sharding: local (document-partitioned) indexes cover only their shard → queries go to ALL shards; global (term-partitioned) indexes → a query hits ONE shard, but writes update indexes on several shards.",
            "[[MapReduce]] batch-processes huge datasets: map(key, value) → list of (key, value); the system sorts and groups by key (shuffle); reduce(key, list of values) → result. Word count: map emits (word, \u201c1\u201d), reduce sums the list. Fault tolerance: replicated input/output, crashed tasks restart, output of failed tasks is discarded — which requires side-effect-free tasks.",
            "General recipe for distributed systems: the [[Controller-worker architecture]] — a controller manages metadata (the control path, like a library catalogue), workers store/process data (the data path, like the shelves). And beware: premature scaling is like premature optimization!",
          ]},
        ],
        quiz: [
          { q: "A pipeline has 3 stages with throughputs 100, 40 and 80 ops/s. What is the total throughput?", options: ["220 ops/s", "100 ops/s", "40 ops/s", "73 ops/s"], correct: 2, explain: "Throughput(pipeline) ≤ min(all stages) → the slowest stage (40) is the bottleneck. Latencies, in contrast, add up!" },
          { q: "What belongs to a thread (as opposed to the process)?", options: ["Its own address space + file descriptors", "Registers (incl. instruction pointer) + a stack", "Its own copy of the program code", "Its own operating system"], correct: 1, explain: "Thread = registers + stack. The process owns code, address space and resources — its threads share all of that." },
          { q: "Two worker threads concurrently read the head of a linked list and advance it — both get the same request. This problem is called a …", options: ["Deadlock", "Race condition", "Starvation", "Livelock"], correct: 1, explain: "Race condition: behavior depends on the order of operations. Fix: protect the critical section with a mutex, or use a lock-free structure." },
          { q: "A thread calls wait()/acquire() on a semaphore whose value is 0. What happens?", options: ["The value becomes -1", "An exception is thrown", "The thread blocks until someone calls signal()/release()", "The thread proceeds anyway"], correct: 2, explain: "At value 0 no permits are available → the thread is queued until a release() increments the counter. Both operations are atomic." },
          { q: "All threads keep performing actions, but no overall progress happens. This is a …", options: ["Deadlock", "Livelock", "Race condition", "Cache miss"], correct: 1, explain: "Livelock: threads are active but not progressing. Deadlock: everyone WAITS. Starvation: ONE thread never gets access." },
          { q: "Why is consistent hashing better than hash(key) % n when adding machines?", options: ["It supports range queries", "It solves the hot-key problem", "Only keys in the newly assigned ranges must move", "It is cryptographically secure"], correct: 2, explain: "With % n, almost every key changes shards when n grows. On the ring with random boundaries, only keys in the new ranges move." },
          { q: "MapReduce word count: what does the reduce() function receive as input?", options: ["One document", "One word + the list of all its counts", "All words of one shard", "The final result"], correct: 1, explain: "map emits (word, \u201c1\u201d) per occurrence; the system sorts & groups by key (shuffle); reduce(key, values) sums the list per word." },
          { q: "Which Java class implements a barrier where N threads wait for each other?", options: ["ReentrantLock", "Semaphore", "CyclicBarrier", "CountDownTimer"], correct: 2, explain: "CyclicBarrier(parties) with await(): each thread waits until `parties` threads have arrived. ReentrantLock = mutex, Semaphore = permit counter." },
          { q: "Your data structure is read constantly by many threads but written rarely. Which primitive maximizes concurrency?", options: ["A single mutex", "A readers-writer lock", "A barrier", "Busy waiting"], correct: 1, explain: "Readers-writer lock: unlimited concurrent readers, but writes take an exclusive lock. Java: ReentrantReadWriteLock with readLock()/writeLock()." },
          { q: "When is a lock-free ring buffer (as in the lecture) safe WITHOUT any locks?", code: "void push(char c) {\n  if ((prod_idx + 1) % capacity == cons_idx)\n      throw ...;          // full\n  array[prod_idx] = c;\n  prod_idx = (prod_idx + 1) % capacity;\n}", options: ["With any number of producers and consumers", "With exactly one producer and one consumer", "Only in single-threaded programs", "Only when capacity is a prime number"], correct: 1, explain: "The single-producer/single-consumer setup means each index is written by only one thread — that's what makes the design lock-free. FULL: (prod+1)%cap==cons · EMPTY: prod==cons." },
          { q: "Replication does NOT help when …", options: ["reads vastly outnumber writes", "a machine fails and you need a copy", "the dataset is too big for one machine", "you want to load-balance reads"], correct: 2, explain: "Replication copies ALL data to every replica — it can't fix an oversized dataset or a write rate one machine can't handle. That's what sharding is for." },
          { q: "Which consistency model guarantees that if operation A completes before B begins, B sees A's result — in real time?", options: ["Eventual consistency", "Sequential consistency", "Linearizability", "Read-your-writes"], correct: 2, explain: "Linearizability: one global order consistent with real time; strongest model, high coordination cost (CP; e.g. Google Spanner). Sequential drops the real-time tie; eventual only converges 'at some point'." },
          { q: "With LOCAL (document-partitioned) secondary indexes, a query on the index must be sent to …", options: ["exactly one shard", "all shards", "the coordinator only", "the leader replica"], correct: 1, explain: "Local indexes only cover their own shard's data → scatter/gather to all shards. Global (term-partitioned) indexes route a query to one shard, but writes touch several." },
          { q: "In the controller-worker architecture, looking up WHERE data lives happens on the …", options: ["data path via a worker", "control path via the controller", "client cache", "load balancer"], correct: 1, explain: "The controller manages metadata (like a library catalogue) = control path; workers store/serve the actual data = data path (the shelves)." },
        ],
        cards: [
          { front: "The 5 performance hints", back: "1) Resource splitting (dedicated resources, e.g. Intel CAT) · 2) Caching · 3) Compute in background (async) · 4) Batch processing · 5) Parallelism. Search engines use all 5!" },
          { front: "Java synchronization classes", back: "ReentrantLock (lock/unlock) · ReentrantReadWriteLock (readLock/writeLock) · Semaphore(permits) (acquire/release) · CyclicBarrier(parties) (await)" },
          { front: "Thread pool vs. spawning per request", back: "Spawning: new thread per request → simple, but creation overhead (fork-join). Pool: fixed workers + work queue → no overhead, but needs synchronization (work stealing)." },
          { front: "Replication vs. sharding", back: "Replication: copies of data → helps with many READS and fault tolerance. Sharding: split data → helps with BIG data and many WRITES. Usually combined." },
          { front: "Consistency models", back: "Linearizability: global real-time order, strongest (CP, Spanner) · Sequential: one agreed order, not real-time-bound · Eventual: converges eventually, stale reads possible (AP, social feeds)" },
          { front: "Lock-free ring buffer conditions", back: "FULL: (prod_idx + 1) % capacity == cons_idx · EMPTY: prod_idx == cons_idx. Lock-free with exactly 1 producer + 1 consumer." },
          { front: "GPU programming flow", back: "Host (CPU) code: 1) init GPU with kernel binary → 2) write inputs to GPU memory → 3) invoke kernel → 4) wait for completion → 5) read outputs. SIMD: all cores run the same instruction on different data." },
        ],
        pairs: [
          { l: "Mutex", r: "ReentrantLock" },
          { l: "Semaphore", r: "counter of permits" },
          { l: "Barrier", r: "N threads wait for each other" },
          { l: "Scale-up", r: "bigger machine" },
          { l: "Scale-out", r: "more machines" },
          { l: "CFS scheduler", r: "fairness-based (Linux)" },
        ],
      },
      /* ─────────────────────────── L05 ─────────────────────────── */
      {
        id: "l05", code: "L05", title: "Security & Fault Tolerance", x: 540, y: 168,
        lesson: [
          { h: "Security engineering", diagram: "cia-triad", body: [
            "Security studies how systems behave in the presence of an adversary. A bug is a flaw with an unexpected outcome; a [[Vulnerability]] is a bug an attacker can EXPLOIT for unauthorized actions.",
            "A [[Threat model]] explicitly lists all threats: it defines the environment, the attacker's capabilities, trusted vs. untrusted parts, and prioritizes risks. Key questions: what are the high-value assets? Which components are most vulnerable? What are the most relevant attack surfaces?",
            "Security properties = the [[CIA triad]]: Confidentiality (limit READING to privileged entities), Integrity (limit MODIFICATION to privileged entities), Availability (the service stays accessible).",
          ]},
          { h: "Three design principles", body: [
            "1) [[Compartmentalization]]: divide the system into compartments with well-defined protocols — a compromise stays contained; the attacker must break every compartment on the path.",
            "2) [[Least privilege]]: every component gets only the privileges it strictly needs — removing any further privilege would remove functionality.",
            "3) [[Isolation]]: components are separated and interact only via a defined API, enforced by a [[Reference monitor]] — it runs at higher privilege, is always invoked, impossible to circumvent, tamperproof, and small enough to validate.",
            "Recipe for secure systems: compartmentalize → isolate → least privilege → treat the interface as the trust boundary → and always minimize the [[TCB]] (trusted computing base).",
          ]},
          { h: "Access control: ACLs vs. capabilities", body: [
            "[[Authentication]] answers WHO you are (identity); [[Authorization]] answers WHAT you may do (access control).",
            "An [[ACL]] is a list of permissions attached to each object — like a guest list; it requires authenticating users. Formally: the access control matrix (subjects × objects → rights like r/w/x). Problems: the matrix is huge and mostly empty, central changes are expensive, and ACLs are vulnerable to the [[Confused deputy]] problem — a privileged program (e.g. a compiler with filesystem access) is tricked by an unprivileged party into misusing its authority (privilege escalation; also happens with third-party services in AWS).",
            "A [[Capability]] is an unforgeable token granting access — like a ticket; whoever holds a valid ticket gets in, no identity needed. Operations: grant, revoke, delegate. Capabilities are finer-grained (process level), better at least privilege, and SOLVE the confused deputy problem: the compiler receives a capability for exactly the output file instead of using its own broad rights.",
          ]},
          { h: "Cloud security stack", body: [
            "Cloud challenges: outsourced infrastructure, multi-tenancy, identity management, compliance (GDPR), misconfiguration, a large TCB.",
            "Compute (data in use): providers isolate tenants with VMs (hypervisor — stronger isolation, slower) or containers (OS-level — weaker, faster). Against an UNTRUSTED provider: [[Confidential computing]] — hardware enclaves / confidential VMs keep data encrypted even in RAM, removing the hypervisor and provider from the TCB.",
            "Network (data in motion): service authenticity via certificates — a digital certificate binds an identity to a public key and is issued by a [[Certificate authority]]; the client verifies the server's certificate against the CA. Secure communication via [[TLS]]: the handshake negotiates versions, verifies identities, agrees on algorithms and session keys — the foundation of HTTPS. Freshness protects against replay attacks. Availability: a [[DoS attack]] floods a service with requests; defend with a trusted gateway that profiles and filters requests via ACLs (e.g. Cloudflare).",
            "Storage (data at rest): confidentiality = encryption; integrity = MACs (hash signatures) detect tampering; freshness = a trusted hardware counter prevents rollback attacks.",
            "Services: [[IAM]] (identity & access management — who may do what on which resources, with audit trails), [[KMS]] (key management service — keys in hardware security modules, APIs for encrypt/decrypt/sign), and [[Remote attestation]] — a client verifies the hardware/software configuration of a remote server via trusted hardware, trusted boot and an attestation protocol.",
          ]},
          { h: "Reliability & availability", diagram: "replication", body: [
            "[[Fault]]s are deviations from expected behavior — caused by hardware, software bugs, operators, or the network. At scale they are the NORM: 10,000 components × 1 failure/year ≈ 27.4 faults per day. Types: transient (bit flips) vs. permanent; effects: [[Fail-stop]] (crash) vs. [[Byzantine fault]]s (arbitrary behavior, data corruption — exploitable).",
            "A fault-tolerant system is reliable (works to spec) and available (there when needed) — metrics: MTBF/MTTF/MTTR and availability nines.",
            "Step 1 — single node: [[Write-ahead logging]]. Changes go FIRST into an append-only log, THEN into the database; recovery replays the log (undo log reverses a transaction, redo log repeats it). Limits: the system is unavailable during recovery, and a permanently failed disk loses everything.",
            "Step 2 — [[Replication]] is the general recipe: keep the state on several nodes/locations for redundancy (and better read performance). Stateless services replicate trivially behind a load balancer; STATEFUL services face the consistency problem.",
            "Step 3 — two approaches for stateful replication: [[Primary-backup replication]] (passive): the primary handles all requests and periodically CHECKPOINTS its state to backups; on failure a backup takes over ([[Failover]]). Simple — but throughput is capped by the primary, failover adds latency, and un-checkpointed state is lost. [[State machine replication]] (active): replicate the OPERATIONS — every replica is a deterministic state machine executing the same operations in the same order, agreed via a [[Consensus]] protocol ([[Raft]], Paxos). More scalable, tolerates failures while a majority lives, minimal failover — but complex.",
          ]},
          { h: "Design patterns: Adapter, Observer, Strategy", body: [
            "A [[Design pattern]] is a reusable solution to a common design problem. Taxonomy: creational (object creation), structural (composition — Adapter, Facade), behavioral (interaction — Observer, Strategy).",
            "[[Adapter pattern]] (structural): an existing component's interface is incompatible with your system. The Adapter implements the Target interface (what the client expects) and holds a reference to the Adaptee (the existing class), converting calls — also called a wrapper; great for legacy systems. Memory hook: power plug — charge() → provide230() → provide110().",
            "[[Observer pattern]] (behavioral, a.k.a. publish-subscribe): a Subject holds a list of Observers (add/remove/notify) and calls update() on all of them when its state changes — one-to-many dependency with loose coupling. Variants: pull (observer fetches state), push (subject sends changes), hybrid. Example: stock prices updating many UIs.",
            "[[Strategy pattern]] (behavioral): a family of interchangeable algorithms selected at RUNTIME. A Context delegates to a Strategy interface; Concrete Strategies implement the algorithms. Example: navigation with FastestRoute / ShortestRoute / EcoRoute.",
            "Recognition clues: interface conversion / legacy reuse → Adapter · one-to-many updates → Observer · switchable algorithms at runtime → Strategy · simplified unified subsystem interface → Facade · separating data/logic/display → MVC.",
          ]},
        ],
        quiz: [
          { q: "CIA properties: what does \u201cIntegrity\u201d guarantee?", options: ["Only privileged entities can READ data", "Only privileged entities can MODIFY data", "The service stays available", "Data is stored encrypted"], correct: 1, explain: "Integrity: data is trustworthy and hasn't been altered by unauthorized parties. Confidentiality = restrict reading, Availability = stay accessible." },
          { q: "Which mechanism solves the confused deputy problem?", options: ["Access control lists", "Firewalls", "Capabilities", "Passwords"], correct: 2, explain: "Capabilities (unforgeable tokens): the compiler receives a capability for EXACTLY the output file — instead of writing with its own broad permissions." },
          { q: "What does the principle of least privilege state?", options: ["Every component has only the minimally required privileges", "Admins hold all privileges", "Privileges are managed centrally", "Every user has at least read access"], correct: 0, explain: "Each component gets only what it strictly needs — removing any further privilege would remove functionality." },
          { q: "Write-ahead logging alone is not enough for fault tolerance because …", options: ["logs consume too much storage", "the system is unavailable during recovery, and permanent hardware failure destroys the data", "logs cannot be written atomically", "SQL does not support logs"], correct: 1, explain: "WAL protects integrity on ONE node (undo/redo logs), but recovery = downtime, and if the disk dies, log AND data are gone → replication needed." },
          { q: "State machine replication replicates … and requires …", options: ["the state … periodic checkpoints", "the operations … a consensus protocol (e.g. Raft)", "the hardware … a hypervisor", "the logs … a load balancer"], correct: 1, explain: "SMR: all replicas execute the same operations in the same order (deterministic state machine); consensus (Paxos/Raft) provides the order. Primary-backup replicates STATE via checkpoints instead." },
          { q: "You want to switch between FastestRoute, ShortestRoute and EcoRoute at runtime without touching the navigation code. Which pattern?", options: ["Adapter", "Observer", "Facade", "Strategy"], correct: 3, explain: "Strategy: a Context delegates to a Strategy interface; concrete strategies encapsulate the algorithms and are swappable at runtime." },
          { q: "Stock prices change and several UIs must update automatically. Which pattern?", options: ["Observer", "Strategy", "Singleton", "Adapter"], correct: 0, explain: "Observer (publish-subscribe): the subject keeps a list of observers and calls update() on all of them when its state changes. Variants: push, pull, hybrid." },
          { q: "What must be true of a reference monitor?", options: ["It runs at lower privilege than the monitored code", "It is optional for trusted components", "It is always invoked, tamperproof and impossible to circumvent", "It must be implemented in hardware"], correct: 2, explain: "A reference monitor mediates all requests: always invoked, non-circumventable, tamperproof, higher-privileged, and ideally small enough to validate." },
          { q: "During a TLS handshake, the two parties do NOT …", options: ["agree on the TLS version", "verify each other's identity", "agree on session keys", "exchange their private keys"], correct: 3, explain: "Private keys never leave their owner! The handshake negotiates versions and algorithms, verifies identities (certificates), and establishes shared SESSION keys." },
          { q: "A malicious tenant floods your API with requests until legitimate users can't get through. Which CIA property is attacked, and what is the attack called?", options: ["Confidentiality — phishing", "Integrity — SQL injection", "Availability — denial of service (DoS)", "Integrity — replay attack"], correct: 2, explain: "DoS targets availability by overwhelming the service. Defense: a trusted gateway profiling requests and filtering via ACLs (e.g. Cloudflare)." },
          { q: "Confidential computing protects against which adversary that classic virtualization does NOT?", options: ["Other tenants on the same host", "A potentially untrusted cloud provider / hypervisor", "Phishing attacks on users", "Malicious browser extensions"], correct: 1, explain: "VMs isolate co-located tenants, but the provider/hypervisor can still inspect memory. Hardware enclaves / confidential VMs keep data encrypted even in RAM — the provider leaves the TCB." },
          { q: "A disk fails permanently roughly once a year. With 10,000 disks, how many failures do you expect per day?", options: ["About 3 per month", "About 1 per day", "About 27 per day", "About 27 per year"], correct: 2, explain: "10,000 / 365 ≈ 27.4 failures per day — faults are the norm at scale, so systems must be designed fault-tolerant." },
          { q: "Which fault type covers arbitrary misbehavior such as silent data corruption — potentially exploitable by attackers?", options: ["Fail-stop fault", "Transient fault", "Byzantine fault", "Heisenbug"], correct: 2, explain: "Byzantine faults = arbitrary behavior (corruption, lies). Fail-stop = clean crash. Transient = temporary (e.g. bit flip)." },
        ],
        cards: [
          { front: "The 3 security design principles", back: "1) Compartmentalization: contain damage in compartments · 2) Least privilege: minimal necessary rights · 3) Isolation: separated components, enforced by a reference monitor. Goal: minimize the TCB!" },
          { front: "Authentication vs. authorization", back: "Authentication: WHO are you? (establish identity) · Authorization: WHAT may you do? (access control via ACL or capability)" },
          { front: "ACL vs. capability", back: "ACL = guest list on the object, needs identity; vulnerable to confused deputy. Capability = unforgeable ticket; grant/revoke/delegate; finer-grained, better for least privilege." },
          { front: "Secure systems stack", back: "Compute (data in use): VMs/containers, confidential computing (enclaves) · Network (data in motion): certificates/CA, TLS handshake, DoS protection via trusted gateway · Storage (data at rest): encryption, MACs, freshness counter" },
          { front: "Primary-backup vs. state machine replication", back: "Primary-backup (passive): leader handles everything, checkpoints state; simple, but failover latency & state loss. SMR (active): operations + consensus (Raft); more scalable, minimal failover, but complex." },
          { front: "Adapter pattern: 3 components", back: "Target (interface the client wants) · Adapter (implements Target, holds reference to Adaptee) · Adaptee (existing, incompatible class). Memory hook: power adapter charge()→provide230()→provide110()." },
          { front: "Pattern recognition clues", back: "Interface conversion/legacy → Adapter · 1-to-n updates → Observer · runtime-switchable algorithms → Strategy · simplify a subsystem → Facade · data/logic/display → MVC" },
        ],
        pairs: [
          { l: "Adapter", r: "connect incompatible interfaces" },
          { l: "Observer", r: "1-to-n notification" },
          { l: "Strategy", r: "choose algorithm at runtime" },
          { l: "Facade", r: "simplify a subsystem" },
          { l: "ACL", r: "guest list" },
          { l: "Capability", r: "ticket" },
        ],
      },
      /* ─────────────────────────── L06 ─────────────────────────── */
      {
        id: "l06", code: "L06", title: "Software Testing", x: 60, y: 302,
        lesson: [
          { h: "Terminology", body: [
            "A [[Failure]] is any deviation of observed from specified behavior (informally: a crash). An [[Error]] is a system state from which a failure can arise. A [[Fault]] is the mechanical or algorithmic CAUSE of the error (informally: the bug). Validation is checking for deviations between observed and specified behavior.",
            "Famous example: Ariane 5 (1996) — reused Ariane 4 software overflowed converting a larger-than-expected velocity → self-destruction 37 seconds after launch.",
            "Dealing with faults: fault avoidance (methodology, configuration management, verification, reviews), fault detection (TESTING = provoking failures in a planned way; debugging = finding and removing the cause; monitoring), and fault tolerance (replication, from L05).",
            "Dijkstra: \u201cTesting shows the presence, not the absence of bugs.\u201d Complete testing is impossible — practically (cost) and theoretically (halting problem).",
          ]},
          { h: "Testing levels", diagram: "testing-levels", body: [
            "[[Unit testing]]: the team tests individual components (method, class, subsystem) — is the component correct?",
            "[[Integration testing]]: groups of subsystems — do the interfaces between subsystems work?",
            "[[System testing]]: the whole system — functional testing validates functional requirements, structure testing the decomposition, performance testing the non-functional requirements.",
            "[[Acceptance testing]]: the CLIENT evaluates the delivered system in the target environment — is it ready for use?",
          ]},
          { h: "Unit testing: black box & white box", body: [
            "[[Black-box testing]] looks only at input/output behavior based on functional requirements. Since all inputs can't be tested, use [[Equivalence partitioning]]: divide inputs into classes and test one representative each (e.g. below / inside / above a valid range). It cannot discover extraneous 'features'.",
            "[[White-box testing]] uses design & implementation knowledge to achieve [[Code coverage]]: statement testing, loop testing (zero, one, many iterations), path testing, branch testing (every outcome of every condition). It tends to test what IS done rather than what SHOULD be done and misses absent use cases. → You need both.",
            "Automated tests beat manual ones: more thorough, cheaper to run, essential for [[Regression testing]]. Popper's view: a test is successful when it GENERATES a failure (falsification).",
          ]},
          { h: "JUnit 5 essentials", body: [
            "[[JUnit]] is Java's standard test framework (Beck & Gamma, designed 'test first' → [[TDD]]: write tests before code — test → code → refactor).",
            "Annotations: @Test marks a test method · @BeforeEach/@AfterEach run before/after EVERY test · @BeforeAll/@AfterAll run ONCE (static — e.g. database connection) · @Timeout fails slow tests · @Disable skips a test.",
            "[[Assertion]]s: assertTrue/assertFalse · assertEquals(expected, actual[, delta]) · assertNull/assertNotNull · assertSame/assertNotSame (reference identity!) · fail(msg) · assertThrows(Expected.class, () -> { … }) verifies an exception is thrown.",
            "Money example: add() throws IllegalArgumentException for different currencies; tests use assertEquals for the happy path and assertThrows for the invalid one. Override equals() properly (this==obj, null check, getClass() comparison, field comparison).",
          ]},
          { h: "Integration strategies", body: [
            "[[Big bang integration]]: test every unit alone, then everything together — integration happens late and problems are overwhelming to localize.",
            "Bottom-up: test the lowest layer first, then the layers calling it. Requires [[Driver]]s (they INVOKE the interface of the module under test, replacing callers). No stubs needed — but the important UI is tested last.",
            "Top-down: test the top layer first, then add lower layers. Requires [[Stub]]s (they PROVIDE the interface with trivially simple answers, replacing callees). Test cases follow functional requirements — but many stubs are hard to write. Sandwich testing mixes both (needs stubs AND drivers).",
            "[[Vertical integration]] integrates per use case / user story across ALL layers (scenario-driven; Scrum's potentially shippable increments) — there is always an executable version (→ continuous integration), addressing the risk of late integration.",
          ]},
          { h: "Automated system testing", body: [
            "[[Fuzzing]] runs a program on many random/abnormal inputs and watches for crashes or hangs — a (semi-)automated way to generate huge test sets, heavily used for reliability and security bugs.",
            "Black-box fuzzing generates inputs without program knowledge — mutation-based (randomly mutate seeds) or generation-based (from an input grammar, e.g. Peach). [[Grey-box fuzzing]] instruments the program for coverage feedback: inputs that reach new paths join the queue (AFL, libFuzzer). White-box fuzzing = [[Symbolic execution]]: run with symbolic variables; at every data-dependent branch the state FORKS; path conditions (constraint sets) are solved by [[SMT solver]]s to produce concrete inputs reaching a bug (KLEE, S2E, angr) — systematic, but suffers path explosion.",
            "[[Chaos Monkey]] (Netflix) randomly TERMINATES instances in production so engineers must build resilient services — a cron job creates the termination schedule.",
          ]},
          { h: "Test doubles & mocks", diagram: "test-doubles", body: [
            "The test model = test cases + input data + [[Oracle]] (predicts expected outputs) + a test system (e.g. JUnit). The [[SUT]] (system under test) interacts with collaborators, replaced in tests by [[Test double]]s.",
            "Taxonomy: a Dummy only fills parameter lists · a Fake is a working shortcut implementation (in-memory DB) · a Stub returns canned answers (an RNG always returning 3.14) · a [[Mock]] mimics the real object AND knows the exact sequence of calls it should receive.",
            "Mocks follow the record-play metaphor (orchestra records to tape = mock; the choir rehearses with the tape): 1) create the mock 2) specify expected behavior (record) 3) replay 4) execute the SUT 5) compare observed vs. expected and VERIFY the calls happened.",
            "[[EasyMock]]: @TestSubject marks the SUT, @Mock the collaborator; expect(mock.call(args)).andReturn(value); replay(mock); run the SUT; assertEquals(...); verify(mock). (Mockito is the equivalent allowed reference: when(...).thenReturn(...), verify(mock).method().)",
          ]},
        ],
        quiz: [
          { q: "The compass shows wrong values — the algorithmic CAUSE of this problem is called a …", options: ["Failure", "Error", "Fault", "Crash"], correct: 2, explain: "Fault = cause ('bug') → Error = erroneous state → Failure = observable deviation from specified behavior." },
          { q: "Which JUnit assertion verifies that a code block throws a specific exception?", code: "assertThrows(IllegalArgumentException.class,\n    () -> m12CHF.add(m14USD));", options: ["assertEquals", "assertThrows", "assertSame", "fail"], correct: 1, explain: "assertThrows(ExpectedType.class, lambda) — the test passes exactly when the exception is thrown inside the lambda." },
          { q: "Which JUnit annotation runs ONCE before all tests (e.g. for the DB connection) and must be static?", options: ["@BeforeEach", "@BeforeAll", "@Timeout", "@Disable"], correct: 1, explain: "@BeforeAll/@AfterAll: once, static, for expensive setups. @BeforeEach/@AfterEach run before/after EVERY test." },
          { q: "You form equivalence classes (below / inside / above the valid range) and test one representative each. Which kind of testing is that?", options: ["White-box testing", "Black-box testing", "Mutation testing", "Fuzzing"], correct: 1, explain: "Black-box: only input/output behavior based on the requirements; equivalence classes reduce the test cases. White-box uses structural knowledge for coverage." },
          { q: "Which integration strategy needs STUBS?", options: ["Bottom-up", "Big bang", "Top-down", "Vertical integration"], correct: 2, explain: "Top-down: upper layers first, lower ones replaced by stubs (canned answers). Bottom-up needs drivers instead (they invoke the module under test)." },
          { q: "What distinguishes a mock from a stub?", options: ["Mocks are faster", "A mock knows the expected sequence of calls and verifies interactions", "Stubs only work in Java", "There is no difference"], correct: 1, explain: "Stub: only returns canned answers. Mock: mimics behavior AND verifies the expected calls happened (record–replay–verify)." },
          { q: "Correct EasyMock order?", options: ["replay → expect → verify → SUT", "expect → replay → execute SUT → verify", "verify → replay → expect → SUT", "execute SUT → expect → replay → verify"], correct: 1, explain: "1) create mock 2) expect(...).andReturn(...) — record 3) replay(mock) 4) execute the SUT 5) assert + verify(mock)." },
          { q: "Which fuzzer type uses coverage feedback through instrumentation (e.g. AFL)?", options: ["Black-box fuzzing", "Grey-box fuzzing", "White-box fuzzing", "Chaos fuzzing"], correct: 1, explain: "Grey-box: the program is instrumented; inputs covering new paths join the queue. White-box = symbolic execution (KLEE); black-box = no program knowledge." },
          { q: "Who performs ACCEPTANCE testing, and where?", options: ["Developers, in CI", "The client, in the target environment", "The QA team, in staging", "Tutors, on Artemis"], correct: 1, explain: "Acceptance testing: the CLIENT evaluates the delivered system in the target environment — is it ready for use? System testing is still done by the development team." },
          { q: "assertSame(expected, actual) passes when …", options: ["both objects are equal via equals()", "both variables refer to the SAME object", "both objects have the same hash code", "both objects are not null"], correct: 1, explain: "assertSame checks reference identity (==). assertEquals checks logical equality via equals()." },
          { q: "In symbolic execution, what happens when the program reaches a branch that depends on a symbolic input?", options: ["Execution stops with an error", "The state forks into two parallel executions (true and false path)", "The branch is skipped", "A random path is chosen"], correct: 1, explain: "The engine forks the state, collecting constraints (path conditions) per path; an SMT solver later produces concrete inputs that trigger a given path — e.g. one reaching a bug." },
          { q: "What is Chaos Monkey designed to test?", options: ["UI rendering speed", "That services survive random instance terminations in production", "Database schema migrations", "Code style compliance"], correct: 1, explain: "Netflix's Chaos Monkey randomly kills production instances on a schedule so engineers must build failure-resilient microservices." },
          { q: "Why is the big-bang integration strategy risky?", options: ["It requires too many stubs", "Integration happens late and failures are hard to localize", "It cannot test the UI", "It only works bottom-up"], correct: 1, explain: "Everything is integrated at once, late in the cycle — unexpected failures pile up and are overwhelming to diagnose. Vertical integration integrates early and often instead." },
          { q: "A test double that is a working in-memory database — not suitable for production — is a …", options: ["Dummy", "Fake", "Stub", "Mock"], correct: 1, explain: "Fake = real, working implementation with a shortcut (in-memory instead of disk). Dummy fills parameters, stub returns canned answers, mock verifies call sequences." },
        ],
        cards: [
          { front: "The 4 testing levels", back: "Unit (single component, team) → Integration (interfaces between subsystems) → System (whole system, functional + performance) → Acceptance (CLIENT in target environment)" },
          { front: "Test double taxonomy", back: "Dummy: fills parameters only · Fake: real shortcut implementation (in-memory DB) · Stub: canned answers · Mock: knows the expected call sequence, verifies interactions" },
          { front: "Dijkstra's testing quote", back: "\u201cTesting shows the presence, not the absence of bugs.\u201d — Complete testing is impossible: practically (cost) and theoretically (halting problem)." },
          { front: "Vertical integration", back: "Integrate per use case / user story across ALL layers (scenario-driven, Scrum increments) → always an executable version, the basis of continuous integration." },
          { front: "Symbolic execution", back: "Run with symbolic variables; every branch forks the state; path conditions solved by SMT solvers → concrete inputs reaching a bug. Tools: KLEE, S2E, angr. Problem: path explosion." },
          { front: "JUnit annotations", back: "@Test · @BeforeEach/@AfterEach (every test) · @BeforeAll/@AfterAll (once, static) · @Timeout(value, unit) · @Disable" },
          { front: "EasyMock 7-step recipe", back: "1) @TestSubject SUT · 2) @Mock collaborator · 3) expect(mock.call()).andReturn(x) · 4) replay(mock) · 5) execute SUT · 6) assertEquals(...) · 7) verify(mock)" },
        ],
        pairs: [
          { l: "Dummy", r: "fills parameter lists" },
          { l: "Fake", r: "in-memory DB" },
          { l: "Stub", r: "canned answers" },
          { l: "Mock", r: "verifies call sequence" },
          { l: "Driver", r: "bottom-up integration" },
          { l: "Stub (integration)", r: "top-down integration" },
        ],
      },
      /* ─────────────────────────── L07 ─────────────────────────── */
      {
        id: "l07", code: "L07", title: "Program Analysis & C", x: 300, y: 302,
        lesson: [
          { h: "Fault–error–failure model", diagram: "fault-chain", body: [
            "Randell's chain: 1) human error (programming mistake) introduces → 2) a system fault ('bug' in the code), which can cause → 3) a system error (erroneous runtime state), which can cause → 4) a system failure (the service visibly misbehaves: crash, wrong data, leak).",
            "Not every fault becomes an error, and not every error becomes a failure — reasons: the code may never execute (coverage), errors may be transient, or fault detection/protection corrects them first.",
            "Strategies: fault avoidance (expressive type systems, Rust, formal methods) · fault detection (static + dynamic analysis: Infer, SpotBugs, sanitizers, Valgrind) · fault tolerance (hardening: bounds checks, stack canaries, memory tagging).",
          ]},
          { h: "Soundness & completeness", body: [
            "[[Soundness]]: if a property is provable, it is true → a sound analysis has NO [[False positive]]s (every report is a real bug). [[Completeness]]: if a property is true, it is provable → a complete analysis has NO [[False negative]]s (no report ⇒ really error-free).",
            "Sound AND complete is fundamentally impossible (Gödel). Practical tools are usually unsound + incomplete: both false positives and false negatives exist — so they optimize for useful signal with low noise.",
            "[[Static analysis]] inspects code WITHOUT executing it: covers large state spaces quickly and cheaply, and can point at faults with good diagnostics. [[Dynamic analysis]] observes the RUNNING program: it finds errors/failures (rarely the root fault) and only ever analyzes the covered state space — with incomplete coverage it is inherently unsound in the 'no report ≠ no bug' sense.",
          ]},
          { h: "Static analysis tools", body: [
            "The compilation pipeline: frontend (lexical → syntax → semantic analysis → IR generation, producing tokens → parse tree → [[AST]] → [[IR]]) and backend (optimization, code generation). Static analyses hook into the frontend; [[LLVM]]'s modular three-phase design (frontends like Clang → LLVM IR → backends) hosts Clang-Tidy checks on the AST and analyses as IR passes.",
            "Compiler warnings & linters: nearly free — Java -Xlint, GCC/Clang -Wall -Wextra, Rust Clippy. Example: javac reports 'variable y might not have been initialized'.",
            "[[Infer]] (Meta): Java/C/C++/Obj-C; few false positives, some false negatives, low cost. Finds null dereferences, memory/resource leaks, locking issues. Usage: infer run -- javac Example.java.",
            "[[SpotBugs]]: Java, works on JVM BYTECODE; finds bad practice, correctness, security, locking and performance issues. Usage: spotbugs -textui myApp.jar (example finding: Thread.sleep() called with a lock held).",
            "Clang Analyzer / [[Clang-Tidy]]: C/C++/Obj-C, part of LLVM; scan-build <compile command>; extensible with custom checks.",
          ]},
          { h: "C essentials for bug hunting", diagram: "memory-layout", body: [
            "In EIST you must READ C and FIX bugs, not build C applications. Basics: #include <stdio.h>, int main(int argc, char *argv[]), compile with cc -Wall -o prog prog.c.",
            "[[Pointer]]s: type *ptr declares · &var takes an address · *ptr dereferences · ptr[N] ≡ *(ptr+N) · const type *ptr is read-only. Arrays: int v[32]; initializers {1,2,3} (rest zero) or {} (all zero); arrays decay to pointers; size macro: sizeof(x)/sizeof((x)[0]). [[Heap]] memory: malloc(n * sizeof(int)) and free(ptr). Tips: initialize variables explicitly; mark file-private functions static.",
            "Process memory layout: text (code) — data/bss (globals) — heap (grows up) — [[Stack]] (one per thread). Virtual address spaces per process; [[ASLR]] randomizes addresses.",
          ]},
          { h: "Undefined behavior & memory safety", body: [
            "[[Undefined behavior]] (UB): the language standard leaves some syntactically valid programs undefined — anything may happen, and the compiler can't catch all of it. Signed integer overflow is UB; UNSIGNED overflow is defined (wrap-around).",
            "[[Memory safety]] errors — illegal accesses to unintended memory — cause 60–75% of severe security vulnerabilities (Chromium, Microsoft, Android). Spatial errors (wrong ADDRESS): [[Buffer overflow]] / out-of-bounds (unchecked strcpy into char buf[10]), stack overflow. Temporal errors (wrong TIME): [[Use-after-free]], double free, [[Use-after-return]] (returning a pointer to a local stack variable!), dangling pointers. Plus: uses of uninitialized memory and data races.",
            "Exploitation: unmitigated errors let attackers reach unintended states — information leaks (Heartbleed = buffer overflow in OpenSSL), arbitrary code execution, DoS.",
            "A [[Data race]] needs ALL of: same memory location + at least one write + at least one NON-ATOMIC access, concurrently. volatile does NOT protect (still a race!); std::atomic/_Atomic does; two reads are fine.",
          ]},
          { h: "Dynamic analysis tools", body: [
            "Dynamic binary instrumentation ([[Valgrind]], Intel Pin, DynamoRIO): instruments UNMODIFIED binaries by emulating instructions — language-agnostic but very high overhead. Usage: valgrind --tool=<name> ./binary. No false positives.",
            "Compiler-assisted instrumentation inserts checks AT COMPILE TIME — aware of language semantics, much faster: the [[Sanitizer]]s (GCC & LLVM). UBSan (-fsanitize=undefined): integer overflow, shifts, null-deref. [[AddressSanitizer]] (-fsanitize=address): out-of-bounds, use-after-free, use-after-return. MemorySanitizer (-fsanitize=memory, Clang only): uses of uninitialized memory. [[ThreadSanitizer]] (-fsanitize=thread): data races. All: no false positives; false negatives only for uncovered states; moderate cost.",
            "How ASan works: [[Redzone]]s ('trip wires') around objects catch out-of-bounds; POISONING freed memory catches use-after-free; metadata lives in [[Shadow memory]] (per addressable byte).",
            "Program hardening = lightweight deterministic dynamic analysis for production (no false positives, acceptable overhead): glibc _FORTIFY_SOURCE (light OOB checks) · -fstack-protector ([[Stack canary]] detects stack smashing) · -ftrivial-auto-var-init (auto stack init) · hardened allocators (Scudo) · [[Memory tagging]] (ARM MTE): memory regions and pointers carry tags; a mismatch raises a CPU exception — cheap OOB and use-after-free detection in hardware.",
            "Fuzzing + sanitizers = find lots of bugs fast: the fuzzer expands coverage, the sanitizer detects the errors.",
          ]},
        ],
        quiz: [
          { q: "A SOUND analysis guarantees …", options: ["no false negatives", "no false positives — every report is a real bug", "full coverage", "that the program terminates"], correct: 1, explain: "Sound: provable ⇒ true → no false positives. Complete: true ⇒ provable → no false negatives. Both together is fundamentally impossible (Gödel)." },
          { q: "Which sanitizer finds use-after-free and out-of-bounds accesses?", options: ["-fsanitize=thread", "-fsanitize=memory", "-fsanitize=address", "-fsanitize=undefined"], correct: 2, explain: "AddressSanitizer (ASan): redzones catch OOB, poisoning catches use-after-free/-return, metadata in shadow memory. TSan = data races, MSan = uninitialized, UBSan = integer overflow & co." },
          { q: "Find the bug:", code: "static const char *strtoupper(const char *s) {\n    char buf[64];\n    strcpy(buf, s);\n    /* ... */\n    return buf;   // ???\n}", options: ["Buffer overflow via strcpy AND use-after-return via return buf", "Only a memory leak", "Double free", "No bug — the code is correct"], correct: 0, explain: "Doubly broken: strcpy has no bounds check (overflow for long strings) AND a pointer to a LOCAL stack variable is returned → use-after-return. ASan finds both." },
          { q: "Which statement about integer overflow in C is correct?", options: ["Signed and unsigned overflow are both defined", "Signed overflow is undefined behavior, unsigned is defined", "Unsigned overflow is undefined behavior, signed is defined", "Both are undefined behavior"], correct: 1, explain: "Signed integer overflow = UB (historically different integer representations). Unsigned overflow is defined (wrap-around)." },
          { q: "When is there a data race?", options: ["Two threads read the same variable", "Two concurrent volatile accesses — volatile protects", "Same location + at least one write + at least one non-atomic access, concurrently", "Whenever no mutex is used"], correct: 2, explain: "All three conditions must hold. Careful: volatile does NOT protect (still a race!), two reads are harmless, std::atomic/_Atomic protects." },
          { q: "SpotBugs analyzes Java programs at the level of …", options: ["source code text", "JVM bytecode", "machine code", "UML diagrams"], correct: 1, explain: "SpotBugs works on JVM bytecode (spotbugs -textui myApp.jar). Infer instead analyzes the build (infer run -- javac ...)." },
          { q: "Valgrind vs. sanitizers: which statement is true?", options: ["Valgrind is compiler-based and faster", "Valgrind instruments unmodified binaries — at very high overhead", "Sanitizers have many false positives", "Valgrind only finds Java bugs"], correct: 1, explain: "Valgrind = dynamic binary instrumentation: runs on finished binaries, emulates instructions → expensive. Sanitizers are inserted at compile time → faster, language-aware. Both: no false positives." },
          { q: "How does AddressSanitizer detect OUT-OF-BOUNDS accesses?", options: ["It encrypts all memory", "It places redzones ('trip wires') around objects and checks shadow memory metadata", "It disables the heap", "It rewrites pointers to be bounds-checked in hardware"], correct: 1, explain: "Redzones surround each object; every access consults shadow memory (metadata per addressable byte). Freed memory is 'poisoned' to catch use-after-free." },
          { q: "What does this program print — and which tool would flag the problem?", code: "int main(int argc, char *argv[]) {\n    char buf[10];\n    strcpy(buf, argv[1]);   // input: \"AAAAAAAAAAAAAAAA\"\n    printf(\"%s\\n\", buf);\n}", options: ["Always exactly 10 As — safe", "Undefined behavior: buffer overflow; AddressSanitizer flags it", "A compile error", "It prints nothing; TSan flags it"], correct: 1, explain: "strcpy copies past the 10-byte buffer → out-of-bounds write = UB. Compile with -fsanitize=address to get a precise report. TSan is for data races, not overflows." },
          { q: "Which hardening technique makes the CPU raise an exception when a pointer's tag doesn't match the memory region's tag?", options: ["Stack canary", "ASLR", "ARM Memory Tagging (MTE)", "_FORTIFY_SOURCE"], correct: 2, explain: "MTE assigns tags to memory and embeds them in pointers; mismatch → CPU exception. Cheap hardware detection of OOB and use-after-free. Stack canaries detect stack smashing; ASLR randomizes addresses." },
          { q: "What does `ptr[3]` mean for `int *ptr`?", options: ["The 3rd bit of ptr", "*(ptr + 3) — the int three elements after ptr", "A compile error — only arrays can be indexed", "ptr shifted by 3 bytes"], correct: 1, explain: "Pointer indexing: ptr[N] ≡ *(ptr + N), scaled by the element size (here sizeof(int)). Arrays decay to pointers, so both index the same way." },
          { q: "Dynamic analysis can only ever be as good as …", options: ["the compiler version", "the state space actually covered during execution", "the number of CPU cores", "the size of the binary"], correct: 1, explain: "Dynamic analysis observes real executions: uncovered states stay unanalyzed. That's why fuzzing (coverage expansion) + sanitizers (error detection) combine so well." },
          { q: "Which static tool would you run as `infer run -- javac Example.java`, and what is a typical finding?", options: ["SpotBugs — style issues", "Infer — NULL_DEREFERENCE", "Valgrind — memory leaks", "AFL — new code paths"], correct: 1, explain: "Infer wraps the compile command and reports issues like NULL_DEREFERENCE, memory/resource leaks and locking problems — with few false positives." },
        ],
        cards: [
          { front: "Fault–error–failure model (Randell)", back: "Human error (programming mistake) → system fault ('bug' in code) → system error (bad runtime state) → system failure (visible misbehavior). Not every fault becomes a failure!" },
          { front: "Spatial vs. temporal memory errors", back: "Spatial (wrong ADDRESS): buffer overflow, out-of-bounds, stack overflow. Temporal (wrong TIME): use-after-free, double free, use-after-return, dangling pointers." },
          { front: "How ASan works", back: "Redzones ('trip wires') around objects → detect OOB · poisoning of freed memory → detect use-after-free · shadow memory holds metadata per addressable byte." },
          { front: "C pointer basics", back: "type *ptr — declare · &var — address · *ptr — dereference · ptr[N] ≡ *(ptr+N) · const type *ptr — read-only · malloc/free for the heap" },
          { front: "Program hardening", back: "Light production checks: _FORTIFY_SOURCE (OOB) · -fstack-protector (stack canary) · -ftrivial-auto-var-init · hardened allocator (Scudo) · ARM MTE (tag mismatch → CPU exception)" },
          { front: "Why memory safety matters", back: "60–75% of severe security vulnerabilities (Chromium, Microsoft, Android) are memory-safety violations. Example: Heartbleed = buffer overflow in OpenSSL." },
          { front: "The 4 sanitizers", back: "ASan (address): OOB, use-after-free/-return · TSan (thread): data races · MSan (memory, Clang only): uninitialized reads · UBSan (undefined): overflow, shifts, null-deref. All: no false positives." },
        ],
        pairs: [
          { l: "ASan", r: "OOB & use-after-free" },
          { l: "TSan", r: "data races" },
          { l: "MSan", r: "uninitialized memory" },
          { l: "UBSan", r: "integer overflow & co." },
          { l: "Valgrind", r: "binary instrumentation" },
          { l: "Infer", r: "null dereference (static)" },
        ],
      },
      /* ─────────────────────────── L08 ─────────────────────────── */
      {
        id: "l08", code: "L08", title: "Git, Builds & DevOps", x: 540, y: 302,
        lesson: [
          { h: "Software configuration management", body: [
            "\u201cSoftware engineering is programming integrated over time\u201d: many people, constant change, multiple parallel versions (in development, released, specialized variants).",
            "Four pillars: 1) version management, 2) system building, 3) change management, 4) release management.",
            "Vocabulary: a codeline / [[Branch]] is a sequence of versions of one component; a [[Baseline]] is a snapshot of ALL component versions making up a system; the [[Mainline]] is a sequence of baselines.",
          ]},
          { h: "Version control & Git", diagram: "git-merge", body: [
            "A [[Version control]] system tracks versions and prevents concurrent changes from interfering; everything lives in a [[Repository]]. Centralized VCS (Subversion, Perforce, CVS): ONE central repository, developers only have workspaces. Distributed VCS (Git, Mercurial): every developer holds a full repository copy; replicas need not be in sync. Git was built for the Linux kernel: distributed, fast, strong at non-linear development.",
            "Everyday commands: git config (identity) · git init / git clone <url> (--depth 1 for shallow) · git status (-s) · git add <path> puts changes into the [[Staging area]] · git commit (-m / -a) creates a [[Commit]] · git log · git checkout -b feature1 creates & switches branches · git merge feature1 · git pull = fetch + merge · git push · git commit --amend · git reset --hard HEAD~1 · git rebase -i ([[Rebase]] rewrites history).",
            "[[Merge]] types: [[Fast-forward]] — possible only when the merged branch is a direct descendant of HEAD; the pointer just moves, no merge commit. Diverged branches without overlapping edits → a merge commit (default strategy 'ort').",
            "A [[Merge conflict]] arises when both branches edit the same lines. Git marks the region with <<<<<<< HEAD / ======= / >>>>>>> branch. Resolve: edit the file to the desired content, remove the markers, git add ., git commit — done.",
          ]},
          { h: "Build systems", body: [
            "A [[Build system]] assembles sources, data, libraries and configs into an executable target system (plus tests) — consistently across platforms.",
            "Task-based systems (Make, Ant, Maven, [[Gradle]]): the unit is a task running commands, depending on other tasks. + precise control, any language. − parallel builds are unsafe (hidden interference), incremental builds fragile (hidden dependencies), hard to maintain. [[Makefile]]s: rules 'target: dependencies' with commands; .PHONY marks rules without real output files (e.g. clean).",
            "Artifact-based systems ([[Bazel]], Buck, Pants): declarative — describe WHAT to build; the system controls HOW. + safe parallel and incremental builds, maintainable; − less flexible, only supported toolchains. Bazel BUILD file: java_binary(name=…, srcs=glob([…]), deps=[\":greeter\"]); build with bazel build //:Target.",
            "A [[Hermetic build]] always returns the same output for the same inputs + config: no embedded timestamps or unique IDs, no reliance on host tools. Hermeticity enables [[Remote caching]] (artifacts fetched from a shared cache keyed by all inputs) and remote execution (a build master farms work out to thousands of workers — Google runs millions of builds/day).",
            "Dependency management: watch out for the [[Diamond dependency]] problem — liba needs libbase v1, libb needs libbase v2, and libuser needs both.",
          ]},
          { h: "Release management & versioning", body: [
            "[[DevOps]]: a development philosophy integrating development and operations to accelerate quality releases. Release goals: higher frequency, fewer bottlenecks, short feedback loops, fewer defects.",
            "Process: change request & approval → release planning & design → release building → acceptance testing → release preparation → release & deployment.",
            "[[Semantic versioning]] MAJOR.MINOR.PATCH: MAJOR ↑ for incompatible API changes · MINOR ↑ for backwards-compatible features · PATCH ↑ for backwards-compatible bug fixes.",
            "Deployment risk reducers: [[Canary release]] (gradual rollout to a subset of users), [[Feature flag]] (toggle functionality without deploying new code), A/B testing.",
          ]},
          { h: "Continuous everything", diagram: "ci-cd", body: [
            "[[CI]] (continuous integration): regularly merge changes into a shared repository + automated builds and tests. Requires version control, build automation (hermetic!) and test automation. Benefits: early bug detection, code quality, visibility.",
            "[[Continuous delivery]]: the software is ALWAYS releasable; deployment to staging is automated, production happens after a manual approval.",
            "[[Continuous deployment]] extends delivery: every successful build goes to production AUTOMATICALLY — requiring full test automation, monitoring, and rollback strategies.",
            "[[Continuous fuzzing]] integrates fuzzing at scale into CI: all fuzzers run continuously, crashes are reported automatically. Challenges: sanitizer builds, restart policies, bisection (finding the bug-introducing commit), deduplication, bug-tracker integration. [[OSS-Fuzz]] (Google, built on ClusterFuzz) has found 8,900+ vulnerabilities and 28,000+ bugs across 850 open-source projects.",
          ]},
        ],
        quiz: [
          { q: "git pull is a shortcut for …", options: ["git fetch + git merge", "git clone + git checkout", "git add + git commit", "git push + git merge"], correct: 0, explain: "pull = fetch (download changes) + merge (integrate them into the current branch)." },
          { q: "When is a fast-forward merge possible?", options: ["Whenever there are no conflicts", "When the merged branch is a direct descendant of the current HEAD", "Only on the main branch", "When both branches have equally many commits"], correct: 1, explain: "Fast-forward: the pointer just moves ahead, no merge commit — only when the target branch lies directly 'ahead' of the current one. Diverged branches → merge commit ('ort' strategy)." },
          { q: "You see this in a file:", code: "<<<<<<< HEAD\nhello from main\n=======\nhello from feature1\n>>>>>>> feature1", options: ["The file is corrupt — re-clone the repo", "A merge conflict: clean it up manually, then git add + git commit", "Git syntax for comments", "A failed rebase — git push --force"], correct: 1, explain: "Both branches changed the same lines. Remove the markers, produce the desired content, git add ., git commit → merge complete." },
          { q: "What makes a build \u201chermetic\u201d?", options: ["It runs in Docker", "Same inputs + config ⇒ always exactly the same output", "It runs on a remote server", "It takes less than a minute"], correct: 1, explain: "Hermetic = reproducible: no embedded timestamps/unique IDs, no dependence on host tools. Prerequisite for remote caching!" },
          { q: "SemVer 2.6.30: you add a backwards-compatible new feature. New version?", options: ["3.0.0", "2.7.0", "2.6.31", "2.6.30-beta"], correct: 1, explain: "MAJOR for incompatible API changes, MINOR for compatible new features, PATCH for compatible bug fixes → 2.7.0." },
          { q: "Difference between continuous delivery and continuous deployment?", options: ["No difference", "Delivery: always releasable, production after manual approval. Deployment: every green build goes to production AUTOMATICALLY", "Deployment is only for containers", "Delivery needs no CI"], correct: 1, explain: "CI: merge + build + test. CD(elivery): staging automated, production after approval. CD(eployment): fully automatic to production — needs monitoring + rollback." },
          { q: "Main advantage of artifact-based build systems (Bazel) over task-based ones (Make, Gradle)?", options: ["Arbitrary shell commands are possible", "Safe parallel & incremental builds, because the system fully controls dependencies", "They are always faster", "They need no configuration"], correct: 1, explain: "Declarative ('what' instead of 'how'): the build system knows all dependencies exactly → safe parallelization, correct incremental builds, remote caching. Trade-off: less flexibility." },
          { q: "In a Makefile, what does .PHONY: clean declare?", code: ".PHONY: clean\nclean:\n\trm -f foobar *.o", options: ["clean runs before every build", "clean is a rule that does not produce a real file", "clean is executed in parallel", "clean is deprecated"], correct: 1, explain: "Phony targets produce no output file — without .PHONY, a file named 'clean' would shadow the rule. make clean removes the listed outputs." },
          { q: "A snapshot of ALL component versions that make up a system is called a …", options: ["Branch", "Baseline", "Mainline", "Workspace"], correct: 1, explain: "Baseline = snapshot of component versions. Codeline/branch = version sequence of one component; mainline = sequence of baselines." },
          { q: "Which command creates a new branch AND switches to it immediately?", options: ["git branch feature1", "git checkout -b feature1", "git switch main", "git merge feature1"], correct: 1, explain: "git checkout -b <name> creates the branch and checks it out in one step. Plain git branch only creates it." },
          { q: "Remote caching of build artifacts only works reliably when builds are …", options: ["task-based", "hermetic (fully reproducible)", "written in Java", "run at night"], correct: 1, explain: "The cache key is derived from all inputs + configuration — if outputs vary for identical inputs (timestamps, host tools), cached artifacts would be wrong." },
          { q: "liba depends on libbase v1, libb depends on libbase v2 — and your app needs liba AND libb. This is called the …", options: ["circular dependency problem", "diamond dependency problem", "double-boss problem", "strangler problem"], correct: 1, explain: "The diamond dependency problem — a core challenge of dependency management (version conflicts in a shared transitive dependency)." },
        ],
        cards: [
          { front: "Codeline · baseline · mainline", back: "Codeline/branch: version sequence of one component · Baseline: snapshot of ALL component versions of a system · Mainline: sequence of baselines" },
          { front: "Centralized vs. distributed VCS", back: "Centralized (Subversion, Perforce, CVS): ONE repo, developers only have workspaces. Distributed (Git, Mercurial): everyone holds a full repo copy; replicas may diverge." },
          { front: "Essential Git commands", back: "clone · status (-s) · add · commit (-m/-a) · log · checkout -b <branch> · merge · pull (=fetch+merge) · push · commit --amend · reset --hard HEAD~1 · rebase -i" },
          { front: "Remote caching & remote execution", back: "Caching: artifacts from a shared cache, key = all inputs+config (requires hermetic builds!). Execution: a build master farms builds to a worker fleet. Google: millions of builds/day." },
          { front: "Semantic versioning", back: "MAJOR.MINOR.PATCH — MAJOR: incompatible API change · MINOR: backwards-compatible feature · PATCH: backwards-compatible bug fix (semver.org)" },
          { front: "Canary release & feature flag", back: "Canary: roll out a new version gradually to a subset of users. Feature flag: toggle functionality without deploying new code. Both reduce deployment risk." },
          { front: "CI vs. CDelivery vs. CDeployment", back: "CI: merge + automated build & test · Delivery: always releasable, staging automated, prod after manual approval · Deployment: every green build automatically to prod (needs monitoring + rollback)" },
        ],
        pairs: [
          { l: "git add", r: "into the staging area" },
          { l: "git clone", r: "copy a repo locally" },
          { l: "Bazel", r: "artifact-based" },
          { l: "Make / Gradle", r: "task-based" },
          { l: "MAJOR", r: "incompatible API change" },
          { l: "PATCH", r: "compatible bug fix" },
        ],
      },
      /* ─────────────────────────── L09 ─────────────────────────── */
      {
        id: "l09", code: "L09", title: "Deployment & Monitoring", x: 180, y: 436,
        lesson: [
          { h: "The four deployment models", diagram: "deployment-models", body: [
            "[[Deployment]] is the process of delivering software from development to a live environment (testing, packaging, installation, configuration, validation). Four models, from most control to least responsibility — what YOU manage: [[Baremetal]] (machine + OS + app) → [[Virtual machine]]s (OS + app) → [[Container]]s (app) → [[Serverless]] (app image only).",
            "Baremetal: OS installed directly on hardware (provisioning via network boot). + full hardware control, no virtualization overhead, no noisy neighbors, isolation. − complex setup, limited scalability, hard disaster recovery. Use cases: HPC, big databases, latency-critical apps (trading, gaming), compliance.",
            "Virtual machines: a [[Hypervisor]] shares a physical server between VMs, each running its own guest OS; provisioned via cloud APIs from VM images. + multiple apps per server, backup/DR, scalability. − virtualization overhead, resource contention, shared-hardware risks. Use cases: legacy apps, dev/test, SaaS multi-tenancy.",
            "Containers: lightweight OS-level virtualization — apps + dependencies isolated in software while SHARING the host kernel. + lightweight & portable images, consistent behavior everywhere, high utilization, rapid deployment/scaling. − orchestration/networking complexity, weaker isolation (shared kernel, container escape). Use cases: microservices, consistent test environments.",
            "Serverless: the provider manages all infrastructure; runtimes are spawned on events (e.g. HTTP requests); pay-per-use. + no infrastructure management, auto-scaling, cheap for sporadic load. − little control, [[Cold start]] latency, vendor lock-in risk. Examples: AWS Lambda, Azure Functions.",
          ]},
          { h: "Hello cloud: Docker in practice", body: [
            "[[Docker]] builds, ships and runs applications in containers; images are pushed to and pulled from a [[Registry]] (docker push / docker run registry/org/image).",
            "A [[Dockerfile]] describes the image. Example for a Flask app: FROM python:3.11-alpine (base image) → WORKDIR /app → create a user and USER app (best practice: never run as root!) → COPY requirements.txt . and RUN pip install (dependencies first — cache-friendly) → COPY . . → EXPOSE 5000 (the app listens here) → CMD [\"python\", \"app.py\"] (start command).",
            "Build & run: docker build -t hello-world . then docker run -p 5000:5000 hello-world (host:container port mapping) → http://localhost:5000. Deploying to a platform like fly.io: a fly.toml with internal_port = 5000, then flyctl apps create + flyctl deploy.",
          ]},
          { h: "Orchestration & Kubernetes", diagram: "k8s", body: [
            "Netflix runs 700+ microservices handling 2B daily API requests — manual deployment cannot scale. Open questions: scaling instances, service discovery (IPs change!), load balancing, health & recovery, resource allocation, configuration for hundreds of services.",
            "[[Orchestration]] automates deployment, scaling and management of containers. Core functions: scheduling (which machine runs which container), service discovery (names instead of IPs), load balancing, self-healing (restart failures), scaling, rolling updates (no downtime). Orchestrators: [[Kubernetes]] (industry standard), Docker Swarm, Amazon ECS, Nomad.",
            "Kubernetes concepts with analogies: a [[Pod]] is the smallest deployable unit (1+ containers sharing IP & storage; ephemeral) → 'the app'. A [[Service (K8s)]] is a stable network endpoint that load-balances across healthy pods with DNS discovery → 'the phone number'. A [[Deployment (K8s)]] declares desired state ('I want 3 replicas'), handles rolling updates and pod lifecycle → 'the manager'. A [[Node]] is a physical/virtual machine running pods → 'the computer'.",
            "You declare WHAT (deployment.yaml: kind: Deployment, replicas: 3, image, containerPort) and Kubernetes decides WHERE; apply with kubectl apply -f deployment.yaml; crashed pods are replaced automatically.",
            "When to use K8s: >10 services, high availability, variable load, many teams, canary/blue-green, multi-cloud. When NOT: 1–3 services, small team, monolith, learning phase (~2 GB overhead). Alternatives: Docker Compose, serverless, PaaS, VMs.",
          ]},
          { h: "System monitoring", diagram: "monitoring", body: [
            "[[Monitoring]] continuously observes a system. Three types — match the question! [[Metric]]s: quantifiable measurements (CPU, memory, response time) — WHAT is happening? [[Logging]]: chronological event records — WHICH events occurred? (debugging, audit, security). [[Tracing]]: follows a single request through all components — WHERE is the problem? (Jaeger, Sentry, Grafana Tempo; ideal for microservices.)",
            "Metric categories: system metrics (CPU, RAM, I/O), application metrics (response time, error rate, active users), business metrics (engagement, conversion).",
            "[[Prometheus]] is the standard open-source monitoring toolkit. PULL model: Prometheus SCRAPES the /metrics HTTP endpoints of services and [[Exporter]]s (e.g. node exporter). Multidimensional data model: time series identified by a metric name + labels, e.g. requests{application=\"mycalendar\", page=\"/login\"} 1.",
            "Data types: a [[Counter]] only increases (or resets) — e.g. total logins; a [[Gauge]] goes up AND down — e.g. CPU usage; a [[Histogram]] samples observations into buckets — e.g. HTTP latency with le=\"0.1\" buckets.",
            "[[PromQL]] queries: http_requests_total{method=\"GET\"} selects series · rate(...[5m]) computes the per-second rate over 5 minutes · sum(rate(...)) by (status) aggregates grouped by label. Visualization: [[Grafana]] dashboards. Alerting: Alertmanager evaluates PromQL rules (expr + for: duration, e.g. 5xx error rate > 1/s for 10 min → severity critical → Slack/phone).",
            "[[Log aggregation]]: collectors on every machine ship logs to a central indexer/search engine (Elasticsearch/Kibana, Grafana Loki) for searching, dashboards and alerts. Best practices: proper log levels, enough context, structured logging, NO sensitive data, full exception details, centralize.",
          ]},
        ],
        quiz: [
          { q: "Sort by decreasing own responsibility: where do you manage the MOST yourself?", options: ["Serverless", "Containers", "Virtual machines", "Baremetal"], correct: 3, explain: "Baremetal (machine + OS + app) → VM (OS + app) → container (app only) → serverless (app image only). Control decreases, provider responsibility increases." },
          { q: "What do containers on one host share?", options: ["Nothing — full isolation", "The host kernel (OS)", "The same hypervisor", "The same IP address"], correct: 1, explain: "Containers = OS-level virtualization: they share the host kernel → lightweight & fast, but weaker isolation than VMs (container-escape risk)." },
          { q: "Typical problem of serverless functions under sporadic load?", options: ["High fixed costs", "Cold starts — variable startup latency", "No auto-scaling", "You must patch servers"], correct: 1, explain: "Cold start: the runtime must spin up first. In exchange: pay-per-use, auto-scaling, zero infrastructure management (AWS Lambda, Azure Functions)." },
          { q: "Kubernetes: what is a pod?", options: ["A physical machine", "The smallest deployable unit (1+ containers sharing IP & storage)", "A stable network endpoint", "A YAML file"], correct: 1, explain: "Analogy: pod = the app · service = the phone number (stable endpoint + load balancing) · deployment = the manager (desired state, e.g. 3 replicas) · node = the computer." },
          { q: "How does Prometheus obtain its metrics?", options: ["Services actively push to Prometheus", "Prometheus SCRAPES the /metrics HTTP endpoints (pull model)", "Via e-mail reports", "Through the Docker registry"], correct: 1, explain: "Pull model: Prometheus polls the exporter endpoints periodically. Visualization: Grafana · alerting: Alertmanager with PromQL rules." },
          { q: "Number of user logins since start — which Prometheus data type?", options: ["Gauge", "Histogram", "Counter", "Summary"], correct: 2, explain: "Counter: monotonically increasing (up or reset only). Gauge: can go up AND down (CPU usage). Histogram: observations in buckets (e.g. HTTP latency)." },
          { q: "\u201cWhere in the microservice chain is the slow request stuck?\u201d — which monitoring type answers this?", options: ["Metrics", "Logging", "Tracing", "Alerting"], correct: 2, explain: "Tracing follows ONE request through all components (Jaeger, Tempo). Metrics = what is happening? Logging = which events occurred?" },
          { q: "In this Dockerfile line, what does EXPOSE 5000 declare?", code: "EXPOSE 5000\nCMD [\"python\", \"app.py\"]", options: ["It opens port 5000 in the host firewall", "It documents that the app listens on TCP port 5000 inside the container", "It maps port 5000 to 8080", "It starts the app on port 5000"], correct: 1, explain: "EXPOSE documents the container's listening port; the actual host mapping happens at run time: docker run -p 5000:5000 image. CMD sets the start command." },
          { q: "Why should containers NOT run as root?", options: ["Root containers are slower", "A compromised root process has far more power if it escapes the container", "Docker forbids root", "Root cannot install pip packages"], correct: 1, explain: "Best practice from the lecture Dockerfile: create a user (addgroup/adduser) and switch with USER app — limiting damage from container escapes (least privilege!)." },
          { q: "What does rate(http_requests_total[5m]) compute in PromQL?", options: ["The total number of requests in 5 minutes", "The per-second average rate of increase over the last 5 minutes", "The 5-minute latency histogram", "The number of 5xx errors"], correct: 1, explain: "rate() converts a counter into a per-second rate over the range vector — the typical way to look at how a counter changes over time." },
          { q: "Your team has 4 developers and 2 services. According to the lecture, you should …", options: ["adopt Kubernetes immediately", "start simple (e.g. Docker Compose) — adopt K8s when manual deployment becomes painful", "use baremetal for everything", "rewrite in serverless"], correct: 1, explain: "K8s brings ~2 GB overhead and real complexity — worth it for >10 services, HA, variable load, many teams. Rule of thumb: start simple." },
          { q: "Which Kubernetes object declares \u201cI want 3 replicas of this image\u201d and performs rolling updates?", options: ["Pod", "Service", "Deployment", "Node"], correct: 2, explain: "The Deployment declares desired state and manages pod lifecycle; kubectl apply -f deployment.yaml. Kubernetes then schedules pods onto nodes — you never pick machines." },
        ],
        cards: [
          { front: "The 4 deployment models", back: "Baremetal: full HW control, no noisy neighbors, but complex · VM: hypervisor, own guest OS, overhead · Container: shares host kernel, light & portable · Serverless: provider does everything, pay-per-use, cold starts" },
          { front: "Dockerfile skeleton", back: "FROM python:3.11-alpine → WORKDIR /app → USER app (never root!) → COPY requirements.txt . → RUN pip install → COPY . . → EXPOSE 5000 → CMD [\"python\", \"app.py\"]. Then: docker build -t name . && docker run -p 5000:5000 name" },
          { front: "6 core functions of orchestration", back: "Scheduling (who runs where) · Service discovery (names, not IPs) · Load balancing · Self-healing (restarts) · Scaling · Rolling updates (no downtime)" },
          { front: "PromQL examples", back: "http_requests_total{method=\"GET\"} — selection · rate(...[5m]) — per-second rate over 5 min · sum(rate(...)) by (status) — aggregation grouped by label" },
          { front: "When (not) to use Kubernetes", back: "YES: >10 services, high availability, variable load, many teams. NO: 1–3 services, small team, monolith, learning phase (~2 GB overhead). Alternatives: Docker Compose, serverless, PaaS." },
          { front: "Metrics · Logging · Tracing", back: "Metrics: WHAT is happening? (quantitative, trends) · Logging: WHICH events occurred? (chronological records, audit) · Tracing: WHERE is the problem? (one request across components)" },
          { front: "Prometheus data types", back: "Counter: monotonically increasing (logins) · Gauge: up and down (CPU) · Histogram: observations in buckets (HTTP latency, le=… buckets)" },
        ],
        pairs: [
          { l: "Pod", r: "smallest deploy unit" },
          { l: "Service (K8s)", r: "stable endpoint" },
          { l: "Deployment (K8s)", r: "desired state (replicas)" },
          { l: "Metrics", r: "what is happening?" },
          { l: "Logging", r: "which events occurred?" },
          { l: "Tracing", r: "where is the problem?" },
        ],
      },
      /* ─────────────────────────── L10 ─────────────────────────── */
      {
        id: "l10", code: "L10", title: "Project Management & Exam", x: 420, y: 436,
        lesson: [
          { h: "Projects, roles & delegation", body: [
            "A [[Project]] is a unique undertaking, limited in time, with a clear goal and budget: start date & duration, deliverables for a client, a schedule, activities, and resources — managed by a project manager (administers resources, maintains accountability, ensures goals are met).",
            "A [[Role]] is a set of responsibilities (project manager, analyst, system architect, tester). Tasks are assigned to roles, roles to people, people to teams. Assignment pitfalls: many-to-few (over-commitment), many-to-too-many (no accountability), incompetence, useless roles, bureaucracy.",
            "Key concepts: authority (make binding decisions), responsibility (commitment to results), accountability (tracking performance to a person), [[Delegation]] (binding a task to another person — for time, expertise, or training). Memorize: you can delegate WORK, but you cannot delegate RESPONSIBILITY — only share it.",
          ]},
          { h: "Work breakdown structure", diagram: "wbs", body: [
            "A project consists of [[Project function]]s, [[Activity|Activities]] and [[Task (PM)|Tasks]].",
            "An activity is major work culminating in a [[Milestone]] — a scheduled event to measure progress that is visible to the CUSTOMER and usually produces a baseline (internal checkpoints are not externally visible). Activities can have precedence relations ('A1 before A2'). Examples: requirements elicitation, analysis, system design, implementation, testing.",
            "A project function spans the ENTIRE project: project management, configuration management, quality management, continuous integration, release management.",
            "A task is the smallest unit the project manager monitors — typically less than 2–4 working days — with a role, [[Work package]], work product, start date, duration and resources. The work package specifies the work: description, preconditions, duration, resources, the [[Work product]]s to produce, ACCEPTANCE CRITERIA and risks. A work product is a tangible outcome (model, review, code, test report); work products delivered to the customer are [[Deliverable]]s.",
          ]},
          { h: "Organization forms", diagram: "pm-org", body: [
            "[[Functional organization]] (line organization): departments per function (finance, production; in software: analysis, design, testing). + deep understanding of the functional area; − duplication/overlap. Fits: high certainty, stability, repetition, clear roles, little communication.",
            "[[Project-based organization]]: people belong to exactly one project; teams assemble at project start and dissolve at the end. + responsive to new requirements, hire the right people, no idle time; − teams assemble slowly, roles redefined each project. Fits: high uncertainty, open communication, changing requirements, new technologies.",
            "[[Matrix organization]]: people from functional departments work on one or more projects. + teams assembled quickly, expertise flexibly applied, consistent procedures; − members unfamiliar with each other, different working styles, competing time demands, and the [[Double-boss problem]] — department manager vs. project manager with conflicting interests.",
            "Every project organization defines three structures: decision (who decides what), reporting (who reports to whom), communication (who talks to whom). Hierarchical information flow handles unexpected change poorly; non-hierarchical structures cut bureaucracy and speed things up — but are harder to manage in conflicts.",
          ]},
          { h: "Communication", body: [
            "In large projects you spend MORE time communicating than coding. Needed skills: collaboration/negotiation, presentation, technical writing, management.",
            "A [[Communication event]] is an information exchange with defined objectives & scope: SCHEDULED (planned: reviews, meetings — e.g. problem definition at project start, project reviews after milestones, client reviews after analysis) or UNSCHEDULED (event-driven: change request, clarification, bug report).",
            "A [[Communication mechanism]] is the tool: synchronous (same time) — informal hallway meetings (+ cheap for simple problems, − information loss) and formal meetings (+ consensus & issue resolution, − expensive); asynchronous — e-mail (+ formal announcements, − misread out of context), chats (+ cheap for interest groups, − informal), wikis (+ linked documents, − poor for fast-changing content).",
          ]},
          { h: "Your exam, decoded (from L10 exam prep)", body: [
            "Monday, 20 July 2026, 08:00 — be in the hall 30 minutes early. 90 minutes, 90 points of PROGRAMMING exercises on [[Artemis]], on your own laptop. Scoring 50% guarantees at least a 4.0 (pass). Homework bonus (10 points) applies only if you pass the exam on your own.",
            "Limited open book: lecture slides (PDF), your own cloned homework solutions, printed notes/cheat sheets, and listed official docs (Java/Baeldung, JUnit, Mockito, EasyMock, Spring Boot, gRPC, Docker, Git, Gradle, ASan/GCC, SpotBugs, Python, C reference, man pages). Strictly forbidden: AI tools (ChatGPT, Copilot, Claude, JetBrains AI), chats and forums — staff roam the halls; suspicion means an oral exam.",
            "Artemis rules: compile errors score 0 — test results are NOT visible during the exam (only compile status). Work in ONE browser window, don't reload (pending changes are lost). Workflow: clone the template → read instructions → implement → test locally → commit & push. And the golden rule: click HAND IN at the end — otherwise the attempt fails!",
            "Setup checklist: Chromium browser, Java 17 + IDE (AI autocompletion OFF), Gradle, C toolchain (gcc ≥ 13.3, clang ≥ 20, make, AddressSanitizer), Docker, SpotBugs/Infer, Spring, Python > 3.6, git — and an SSH key for Artemis to automate authentication. Bring an extension cord; remove privacy screen protectors.",
          ]},
        ],
        quiz: [
          { q: "EIST exam: your code does not compile. How many points do you get for that exercise?", options: ["Partial credit by effort", "50% of the points", "0 points", "Points after manual review"], correct: 2, explain: "Compile error = 0 points! Auto-grading via test cases. Therefore: build locally before every push; stub or comment out broken parts rather than submitting non-compiling code." },
          { q: "What percentage of exam points guarantees at least a 4.0?", options: ["40%", "50%", "60%", "66%"], correct: 1, explain: "Scoring 50% ⇒ at least 4.0 (pass). With 90 points that's 45. And: don't forget to click HAND IN on Artemis — otherwise nothing is graded!" },
          { q: "How large is a \u201ctask\u201d in the work breakdown structure, typically?", options: ["1–2 hours", "Less than 2–4 working days", "2–4 weeks", "A whole sprint"], correct: 1, explain: "Task = smallest unit monitored by the project manager, < 2–4 working days; it has a role, work package, work product, start date, duration and resources." },
          { q: "A project milestone is …", options: ["an internal checkpoint meeting", "a scheduled event VISIBLE TO THE CUSTOMER used to measure progress", "the end of a daily scrum", "a Git baseline"], correct: 1, explain: "Milestones are customer-visible and usually produce a baseline. Internal checkpoints are not externally visible." },
          { q: "The \u201cdouble-boss problem\u201d occurs in which organization form?", options: ["Functional organization", "Project-based organization", "Matrix organization", "Scrum team"], correct: 2, explain: "Matrix: people from functional departments work in projects → two bosses (department + project manager) with partly conflicting interests." },
          { q: "Which statement about delegation is true?", options: ["Work AND responsibility can be delegated", "You can delegate work, but only share responsibility", "Only the project manager may delegate", "Delegation is forbidden in agile teams"], correct: 1, explain: "Memorize: you can delegate work, but you cannot delegate responsibility — you can only share it. Reasons to delegate: time, expertise, training." },
          { q: "Which of these is a PROJECT FUNCTION (spans the whole project) rather than an activity?", options: ["Requirements elicitation", "System design", "Configuration management", "Implementation"], correct: 2, explain: "Project functions span the entire duration: project management, configuration management, quality management, CI, release management. Elicitation/design/implementation are activities ending in milestones." },
          { q: "Which exam resource is FORBIDDEN?", options: ["Your own cloned homework solutions", "Printed cheat sheets", "The JUnit user guide", "GitHub Copilot"], correct: 3, explain: "All AI tools (Copilot, ChatGPT, Claude, JetBrains AI) plus chats/forums are prohibited — staff patrol; suspicion leads to an oral exam. Slides, own homework, notes and the listed docs are allowed." },
          { q: "During the Artemis exam you can see …", options: ["full test results live", "compile status only — test results stay hidden", "other students' scores", "the sample solution after 60 minutes"], correct: 1, explain: "Artemis shows whether your submission compiles, but NOT the test results. So: write your own local tests and reason carefully — and remember compile errors mean 0 points." },
          { q: "A work package must always contain …", options: ["a Gantt chart", "acceptance criteria for the produced work products", "at least three tasks", "a budget in euros"], correct: 1, explain: "A work package specifies: work description, preconditions, duration, resources, work products — and COMPLETION/ACCEPTANCE criteria plus risks." },
          { q: "Work products delivered to the customer are called …", options: ["baselines", "deliverables", "increments", "milestones"], correct: 1, explain: "Deliverable = a work product (model, code, report …) handed to the customer. A milestone is the event; a baseline is the version snapshot." },
        ],
        cards: [
          { front: "Exam facts (20 July, 08:00)", back: "90 min · 90 points of programming on Artemis · own laptop · 50% ⇒ 4.0 · compile error = 0 points · test results NOT visible · ONE browser window · don't reload · click HAND IN at the end!" },
          { front: "Allowed exam resources", back: "Lecture slides (PDF) · your own cloned homework · printed cheat sheets · official docs (Java/Baeldung, JUnit, Mockito, EasyMock, Spring, gRPC, Docker, Git, Gradle, ASan, SpotBugs, Python, C reference). Forbidden: AI tools, chats, forums!" },
          { front: "Work breakdown vocabulary", back: "Project function: spans the WHOLE project (PM, CI, QM) · Activity: ends in a milestone · Task: < 2–4 working days · Work package: description + acceptance criteria · Work product: tangible result; to the customer = deliverable" },
          { front: "3 organization forms", back: "Functional: departments by function (+ expertise, − duplication) · Project-based: team per project (+ responsive, − slow to assemble) · Matrix: department people in projects (+ fast assembly, − double boss)" },
          { front: "Communication event vs. mechanism", back: "Event = exchange with an objective (scheduled: review, meeting · unscheduled: change request, bug report). Mechanism = the tool (synchronous: meeting, call · asynchronous: e-mail, chat, wiki)." },
          { front: "Exam-day tactics for the 4.0", back: "Arrive 07:30 · read BOTH questions fully, start with the easiest tasks (you need only ~45/90 points!) · commit & push often · build locally before pushing · switch tasks when stuck · last 10 min: final push + HAND IN." },
        ],
        pairs: [
          { l: "Functional org.", r: "departments by function" },
          { l: "Project-based org.", r: "team per project" },
          { l: "Matrix org.", r: "double-boss problem" },
          { l: "Milestone", r: "customer-visible" },
          { l: "Deliverable", r: "work product for the customer" },
          { l: "Task", r: "< 2–4 working days" },
        ],
      },
    ],
    edges: [["l01","l02"],["l02","l03"],["l02","l04"],["l02","l05"],["l03","l06"],["l04","l06"],["l05","l08"],["l06","l07"],["l07","l08"],["l07","l09"],["l08","l09"],["l09","l10"],["l08","l10"]],
    /* ─────────── GLOSSARY: searchable term database ───────────
       Every [[term]] used in lessons must appear here.           */
    glossary: [
      /* L01 */
      ["Cloud computing","L01","The delivery of computing services (compute, storage, networking) over the Internet from large, geo-distributed data centers."],
      ["Virtualization","L01","Technology that creates virtual representations of servers, storage and networks so many virtual machines can share one physical machine."],
      ["Multi-tenancy","L01","Multiple customers (tenants) sharing the same physical computing infrastructure, isolated from each other."],
      ["Hybrid cloud","L01","A combination of public and private clouds that lets data and applications move between them for flexibility and compliance."],
      ["IaaS","L01","Infrastructure as a Service: virtualized servers, storage and networking with full control (AWS, Azure, GCP)."],
      ["PaaS","L01","Platform as a Service: a platform for developing and deploying applications without managing infrastructure (Heroku, App Engine, Fly.io)."],
      ["SaaS","L01","Software as a Service: finished applications delivered over the Internet on subscription (Office 365, Salesforce)."],
      ["Abstraction","L01","Ignoring unnecessary details to focus on WHAT instead of HOW — the basis of information hiding. Examples: ISA, syscalls, APIs."],
      ["UML","L01","Unified Modeling Language: the standard notation for modeling software systems; class diagrams show classes and their associations."],
      ["Waterfall model","L01","A strictly sequential defined process (Royce 1970) with no way back between phases — cannot adapt to changing requirements; considered obsolete."],
      ["Scrum","L01","An agile, empirical process framework built on transparency, inspection and adaptation, working in sprints."],
      ["Product backlog","L01","The prioritized list of all requirements for the whole product, often written as user stories; owned by the Product Owner."],
      ["Sprint","L01","One fixed-length iteration in Scrum, producing a potentially shippable product increment from the sprint backlog."],
      ["Product Owner","L01","Scrum role that defines and prioritizes the product backlog (the what & why); part of the team, NOT the external client."],
      ["Scrum Master","L01","Scrum role that facilitates the process, removes impediments and ensures Scrum practices are followed."],
      ["Tactical programming","L01","Getting features working as fast as possible; short-sighted design that lets complexity grow and quality degrade."],
      ["Strategic programming","L01","An investment mindset: clean interfaces, documentation and trade-off analysis — working code isn't enough (Ousterhout)."],
      /* L02 */
      ["Functional requirement","L02","Describes concrete tasks and functions a system must perform, typically as use cases or user stories."],
      ["Non-functional requirement","L02","Describes quality attributes the system must possess: performance, reliability, security, maintainability, usability."],
      ["Elicitation","L02","The first RE stage: gathering requirements from stakeholders via interviews, surveys, workshops and observation."],
      ["SRS","L02","Software Requirements Specification: the formal document containing functional and non-functional requirements with acceptance criteria."],
      ["Verification","L02","Checking that requirements were captured correctly and reflect stakeholder needs (e.g. document reviews)."],
      ["Validation","L02","Checking that the built SYSTEM meets the specified requirements (tests, prototypes, simulations)."],
      ["Latency","L02","The time interval between a request and the corresponding response; pipeline latencies add up."],
      ["Throughput","L02","The number of work units done (requests served) per time unit; a pipeline's throughput is capped by its slowest stage."],
      ["Utilization","L02","The percentage of capacity used to serve a given workload."],
      ["SLA","L02","Service Level Agreement: a measurable agreement between provider and client about metrics such as latency or availability."],
      ["Scalability","L02","The ability of a system to adapt to increasing workloads — vertically (scale-up) or horizontally (scale-out)."],
      ["Elasticity","L02","Automatically expanding/shrinking resource usage as the workload increases/decreases."],
      ["MTBF","L02","Mean Time Between Failures: average operational time between one failure and the next."],
      ["MTTF","L02","Mean Time To Failure: average time a (non-repairable) component works before failing."],
      ["MTTR","L02","Mean Time To Repair: average time needed to repair and restore a failed system."],
      ["Availability","L02","The percentage of time a service is guaranteed to be usable per year, expressed in 'nines' (99.99% ≈ 52.6 min downtime/year)."],
      ["REST","L02","Representational State Transfer: resource-centric communication — resources as URIs, operations via HTTP methods, data usually JSON; stateless."],
      ["RPC","L02","Remote Procedure Call: invoking a function in another address space as if it were local; arguments are marshalled over the network."],
      ["gRPC","L02","A high-performance RPC framework over HTTP/2 that serializes messages with Protocol Buffers; used for internal microservice communication."],
      ["Protocol Buffers","L02","Google's language-neutral serialization format: message types defined in .proto files, compiled by protoc into efficient binary (de)serialization code."],
      ["IDL","L02","Interface Definition Language: language-independent type signatures of RPC functions, used to generate stubs and marshalling code."],
      ["Marshalling","L02","Converting call arguments/results into a transmittable format (and back: unmarshalling) for RPC."],
      ["Three-tier architecture","L02","Presentation (UI) ↔ Application (business logic) ↔ Data (storage); presentation and data only talk via the application tier."],
      ["Monolith","L02","All functionality packaged and deployed as one unit (e.g. one JAR); simple to develop/deploy but tightly coupled at scale."],
      ["Microservices","L02","An architecture of small, loosely coupled services with high functional cohesion, each owning its data and purpose."],
      ["Loose coupling","L02","Changing one service/module does not require changing others — a key microservice principle."],
      ["2PC","L02","Two-Phase Commit: prepare phase (all participants vote) + commit phase (unanimous yes → commit, any no → rollback). Guarantees distributed atomicity."],
      ["Saga pattern","L02","Each service runs a local transaction; on failure, already-completed services execute compensating (undo) actions."],
      ["Strangler pattern","L02","Incremental migration from a monolith to microservices: carve out services, split databases, hide everything behind APIs."],
      ["Message queue","L02","A buffer for asynchronous communication: send the request, keep working, get notified when it is processed — hides latency."],
      ["Load balancer","L02","Distributes incoming requests across multiple service instances, enabling horizontal scaling of stateless services."],
      /* L03 */
      ["Complexity","L03","Anything about a software system's structure that makes it hard to understand and modify."],
      ["Change amplification","L03","Complexity symptom: a seemingly simple change requires modifications in many different places."],
      ["Cognitive load","L03","Complexity symptom: how much a developer needs to know to complete a task."],
      ["Unknown unknowns","L03","Complexity symptom: it is not obvious which pieces of code must be modified."],
      ["Dependency","L03","When a piece of code cannot be understood or modified in isolation; minimize but can't eliminate."],
      ["Obscurity","L03","When important information is not obvious — inadequate documentation and hidden assumptions."],
      ["Module","L03","A unit of decomposition (class, method, subsystem, service) with an interface (its promise) and an implementation."],
      ["Cohesion","L03","Dependency WITHIN one module; HIGH cohesion (related tasks together) is good."],
      ["Coupling","L03","Dependency BETWEEN modules; LOW coupling (changes stay local) is good."],
      ["Facade pattern","L03","A unified, simplified interface in front of a subsystem; reduces coupling and hides internals (structural pattern)."],
      ["Interface","L03","The boundary between subsystems: formal parts in code (signatures) + informal parts in comments (side effects, preconditions)."],
      ["Deep module","L03","Lots of functionality behind a small, simple interface — the best abstraction (e.g. Linux file I/O)."],
      ["Shallow module","L03","A large interface with little functionality — hides almost nothing and creates coupling."],
      ["Information hiding","L03","Encapsulating design decisions inside the implementation, invisible in the interface (Parnas) → stable interfaces."],
      ["Information leakage","L03","A design decision reflected in multiple modules, creating hidden dependencies — the opposite of information hiding."],
      ["Layered architecture","L03","Modularity via layers: each layer depends only on lower layers and knows nothing about higher ones."],
      ["Pass-through method","L03","A method that does little except invoke a same-signature method one layer down — a sign of bad layer decomposition."],
      ["Key-value store","L03","Stores data as key → value with get(key)/put(key, value); great for caching and simple, scalable access."],
      ["Memcached","L03","A single-node, in-memory key-value store (hash table with chaining) used for read caching; volatile."],
      ["RocksDB","L03","A persistent key-value store built on LSM trees (MemTable in RAM + SSTables on disk); fault-tolerant."],
      ["LSM tree","L03","Log-structured merge tree: hybrid structure spanning memory (MemTable) and persistent storage (SSTables) for fast writes."],
      ["Shared log","L03","An append-only, totally ordered sequence of records; APIs: append(x), read(p), trim(p). Fast sequential I/O."],
      ["Primary key","L03","The attribute that uniquely identifies a row in a relational table."],
      ["Foreign key","L03","A reference to another table's primary key, creating a relationship between tables."],
      ["SQL","L03","Structured Query Language: declarative interface for relational databases (SELECT/INSERT/UPDATE/DELETE, CREATE, GRANT, COMMIT)."],
      ["ACID","L03","Transaction guarantees: Atomicity, Consistency, Isolation, Durability."],
      ["Transaction","L03","An indivisible unit of work in a database; either fully applied or not at all (see ACID)."],
      ["MVC","L03","Model-View-Controller: model = data + logic, view = display, controller = routes input and updates model/view."],
      /* L04 */
      ["Profiling","L04","Measuring where a program spends its resources; e.g. Linux perf statistically profiles kernel and userland."],
      ["Flame graph","L04","A visualization of profiled stack traces that makes the most frequent code paths (hot paths) visible at a glance."],
      ["Caching","L04","Storing results of expensive computations [f, x, f(x)] so repeated requests become fast lookups."],
      ["Batch processing","L04","Collecting data over time and processing it in bulk instead of one item at a time."],
      ["Thread","L04","A schedulable unit of execution: registers (incl. instruction pointer) + a stack; threads of a process share its resources."],
      ["Process","L04","A program (code) + resources (address space, file descriptors) + one or more threads sharing those resources."],
      ["Scheduler","L04","The OS component deciding WHEN threads run (cooperative/preemptive), WHICH runs next (round robin, CFS, priority, EDF) and WHERE (cores, NUMA)."],
      ["Preemptive scheduling","L04","The scheduler forces the running thread out — on timer interrupts, I/O events or higher-priority threads becoming ready."],
      ["Thread pool","L04","A fixed set of worker threads consuming tasks from a shared work queue — no per-request creation overhead, but needs synchronization."],
      ["Race condition","L04","Program behavior depends on the order of operations; a bug source when undesired orders are possible."],
      ["Critical section","L04","A code region only one thread may execute at a time to avoid incorrect behavior."],
      ["Thread-safe","L04","Shared data is accessed so that all threads behave correctly, without race conditions."],
      ["Mutex","L04","Mutual exclusion lock: only one thread inside the critical section; lock()/unlock(). Java: ReentrantLock."],
      ["Readers-writer lock","L04","Unlimited concurrent readers OR exactly one writer; ideal for read-heavy data. Java: ReentrantReadWriteLock."],
      ["Semaphore","L04","A counter of permits with atomic wait()/acquire() (decrement, block at 0) and signal()/release() (increment). Java: Semaphore(permits)."],
      ["Barrier","L04","N threads wait for each other at one point before continuing. Java: CyclicBarrier(parties).await()."],
      ["Deadlock","L04","Threads cannot progress because they are all waiting for each other."],
      ["Livelock","L04","Threads keep performing actions but make no overall progress."],
      ["Starvation","L04","A thread is perpetually denied access to a resource."],
      ["Ring buffer","L04","A circular array with producer/consumer indices; lock-free for one producer + one consumer. Full: (prod+1)%cap==cons, empty: prod==cons."],
      ["GPU","L04","Graphics processing unit: hundreds to thousands of cores executing in SIMD fashion, with its own memory hierarchy — used as an accelerator."],
      ["SIMD","L04","Single Instruction Multiple Data: all cores execute the same instruction on different data in parallel."],
      ["Scale-out","L04","Horizontal scaling: adding more machines; no shared memory, communication via network requests."],
      ["Replication","L04","Keeping copies of data on multiple machines; helps read-heavy workloads and fault tolerance."],
      ["Sharding","L04","Partitioning a dataset so each machine stores only part of it; helps with big data and high write rates."],
      ["Consistent hashing","L04","Hashes on a ring with k random boundaries per shard; adding a shard moves only the keys in newly assigned ranges."],
      ["Linearizability","L04","Strongest consistency: all operations appear atomic in one global order consistent with real time (CP; e.g. Google Spanner)."],
      ["Eventual consistency","L04","Weak consistency: without new updates, all replicas converge eventually; stale reads possible meanwhile (AP)."],
      ["Secondary index","L04","An index on non-key attributes; local (per shard, query all shards) or global (term-partitioned, query one shard, writes touch several)."],
      ["MapReduce","L04","Batch framework: map(k,v) → (k,v) pairs, shuffle groups by key, reduce(k, values) → result; fault-tolerant via restarts of side-effect-free tasks."],
      ["Controller-worker architecture","L04","General distributed-systems recipe: a controller manages metadata (control path), workers store/process data (data path)."],
      /* L05 */
      ["Vulnerability","L05","A bug that an attacker can exploit to perform unauthorized actions."],
      ["Threat model","L05","An explicit list of threats: environment, attacker capabilities, trusted vs. untrusted parts, prioritized risks."],
      ["CIA triad","L05","Confidentiality (restrict reading), Integrity (restrict modification), Availability (service stays accessible)."],
      ["Compartmentalization","L05","Dividing a system into compartments with defined protocols so a compromise stays contained."],
      ["Least privilege","L05","Every component gets only the privileges it strictly needs to function."],
      ["Isolation","L05","Separating components so they interact only via a well-defined API, enforced by a security/reference monitor."],
      ["Reference monitor","L05","A higher-privileged mediator of all requests: always invoked, non-circumventable, tamperproof, small enough to validate."],
      ["TCB","L05","Trusted Computing Base: everything that must be trusted for security — smaller is better."],
      ["Authentication","L05","Determining WHO a user is (identity)."],
      ["Authorization","L05","Determining WHAT an authenticated user may do (access control)."],
      ["ACL","L05","Access Control List: permissions attached to each object ('guest list'); formalized by the access control matrix."],
      ["Capability","L05","An unforgeable token granting access ('ticket'); grant/revoke/delegate; solves the confused deputy problem."],
      ["Confused deputy","L05","A privileged program tricked by a less-privileged party into misusing its authority — a privilege escalation."],
      ["Confidential computing","L05","Hardware enclaves / confidential VMs keep data encrypted even in RAM, removing the provider/hypervisor from the TCB."],
      ["Certificate authority","L05","An entity that validates identities and issues digital certificates binding an identity to a public key."],
      ["TLS","L05","Transport Layer Security: the handshake negotiates versions, verifies identities and establishes session keys — the basis of HTTPS."],
      ["DoS attack","L05","Denial of Service: overwhelming a service with requests to make it unavailable; distributed variant: DDoS."],
      ["IAM","L05","Identity and Access Management: authorizes who can act on which cloud resources, with audit trails."],
      ["KMS","L05","Key Management Service: cloud-hosted cryptographic key management backed by hardware security modules."],
      ["Remote attestation","L05","A client verifies the hardware/software configuration of a remote server via trusted hardware, trusted boot and an attestation protocol."],
      ["Fault","L05","A deviation from expected behavior — caused by hardware, software bugs, operators or the network; the norm at scale."],
      ["Fail-stop","L05","A fault effect where the process simply crashes (clean failure)."],
      ["Byzantine fault","L05","Arbitrary misbehavior such as data corruption or lies — potentially exploitable by attackers."],
      ["Write-ahead logging","L05","Changes are first recorded in an append-only log, then applied; recovery replays the log (undo/redo)."],
      ["Failover","L05","Switching to a backup replica when the primary fails (in primary-backup replication)."],
      ["Primary-backup replication","L05","Passive replication: the primary handles requests and periodically checkpoints state to backups; failover on failure."],
      ["State machine replication","L05","Active replication: all replicas execute the same operations in the same order (deterministic state machines + consensus)."],
      ["Consensus","L05","A protocol (Paxos, Raft) by which replicas agree on the order of operations."],
      ["Raft","L05","A widely used, understandable consensus protocol for state machine replication."],
      ["Design pattern","L05","A reusable solution to a common design problem; creational, structural or behavioral."],
      ["Adapter pattern","L05","Structural pattern converting an Adaptee's incompatible interface into the Target interface the client expects ('wrapper')."],
      ["Observer pattern","L05","Behavioral pattern (publish-subscribe): a subject notifies its registered observers via update() on state changes."],
      ["Strategy pattern","L05","Behavioral pattern: interchangeable algorithms behind one Strategy interface, selectable at runtime by the Context."],
      /* L06 */
      ["Failure","L06","Any deviation of observed from specified behavior (informally: a crash)."],
      ["Error","L06","An erroneous system state from which a failure can arise."],
      ["Unit testing","L06","Testing individual components (method, class, subsystem) to confirm they carry out their intended functionality."],
      ["Integration testing","L06","Testing groups of subsystems to validate the interfaces between them."],
      ["System testing","L06","Testing the entire system against functional and non-functional requirements."],
      ["Acceptance testing","L06","The CLIENT evaluates the delivered system in the target environment."],
      ["Black-box testing","L06","Testing only input/output behavior against functional requirements; uses equivalence partitioning."],
      ["White-box testing","L06","Testing with structural knowledge to achieve coverage: statements, loops, paths, branches."],
      ["Equivalence partitioning","L06","Dividing inputs into equivalence classes and testing one representative per class."],
      ["Code coverage","L06","The proportion of code exercised by tests (statements, branches, paths)."],
      ["Regression testing","L06","Re-running tests to ensure changes did not break existing behavior; automation makes it feasible."],
      ["JUnit","L06","Java's standard unit-test framework using annotations (@Test, @BeforeEach, …) and assertions."],
      ["TDD","L06","Test-driven development: write tests first, then code to make them pass, then refactor."],
      ["Assertion","L06","A test-framework check: assertEquals, assertTrue, assertThrows, assertSame, fail, …"],
      ["Stub","L06","A test double providing the same interface with trivially simple canned answers; used in top-down integration."],
      ["Driver","L06","A test double that invokes the interface of the component under test; used in bottom-up integration."],
      ["Big bang integration","L06","Integrating everything at once after unit tests — late integration, failures hard to localize."],
      ["Vertical integration","L06","Integrating per use case/user story across all layers — always an executable version; basis of CI."],
      ["Fuzzing","L06","Running a program on many random/abnormal inputs and watching for crashes or hangs."],
      ["Grey-box fuzzing","L06","Coverage-guided fuzzing: the program is instrumented; inputs reaching new paths join the queue (AFL, libFuzzer)."],
      ["Symbolic execution","L06","Executing with symbolic inputs; branches fork the state; SMT solvers turn path conditions into concrete bug-triggering inputs (KLEE)."],
      ["SMT solver","L06","A constraint solver that finds concrete values satisfying path conditions collected during symbolic execution."],
      ["Chaos Monkey","L06","Netflix tool that randomly terminates production instances to force failure-resilient service design."],
      ["Test double","L06","Any stand-in replacing a real collaborator in tests: dummy, fake, stub or mock."],
      ["Mock","L06","A test double that mimics the real object AND knows the expected sequence of calls (record–replay–verify)."],
      ["Oracle","L06","The part of the test model that predicts the expected output data."],
      ["EasyMock","L06","Java mocking framework: @TestSubject/@Mock, expect(...).andReturn(...), replay(), verify()."],
      ["SUT","L06","System Under Test: the part of the system model being tested; interacts with collaborators (replaced by doubles)."],
      /* L07 */
      ["Static analysis","L07","Analyzing code WITHOUT executing it; covers large state spaces cheaply with good diagnostics."],
      ["Dynamic analysis","L07","Observing the RUNNING program; only the covered state space is analyzed."],
      ["Soundness","L07","If a property is provable, it is true → a sound analysis produces no false positives."],
      ["Completeness","L07","If a property is true, it is provable → a complete analysis has no false negatives."],
      ["False positive","L07","The analysis reports an error that is not real."],
      ["False negative","L07","A real error the analysis fails to report."],
      ["Undefined behavior","L07","Program behavior the language standard does not define — anything may happen (e.g. signed integer overflow in C)."],
      ["Memory safety","L07","Freedom from illegal accesses to unintended memory; violations cause 60–75% of severe security vulnerabilities."],
      ["Buffer overflow","L07","Writing/reading past the bounds of a buffer (spatial memory error), e.g. unchecked strcpy."],
      ["Use-after-free","L07","Accessing heap memory after it was freed (temporal memory error)."],
      ["Use-after-return","L07","Accessing a stack frame after the function returned — e.g. returning a pointer to a local variable."],
      ["Data race","L07","Concurrent conflicting accesses: same location + at least one write + at least one non-atomic access. volatile does NOT protect."],
      ["Sanitizer","L07","Compiler-inserted runtime checks: ASan (address), TSan (thread), MSan (memory), UBSan (undefined). No false positives."],
      ["AddressSanitizer","L07","-fsanitize=address: finds out-of-bounds, use-after-free and use-after-return via redzones, poisoning and shadow memory."],
      ["ThreadSanitizer","L07","-fsanitize=thread: compiler-based data-race detector."],
      ["Valgrind","L07","Dynamic binary instrumentation framework running unmodified binaries — language-agnostic but very high overhead."],
      ["Infer","L07","Meta's static analyzer for Java/C/C++: null dereferences, leaks, locking issues. Usage: infer run -- <compile cmd>."],
      ["SpotBugs","L07","Static analyzer working on JVM bytecode: correctness, security, locking, performance issues."],
      ["Clang-Tidy","L07","LLVM-based linter/analyzer framework for C/C++ with extensible checks."],
      ["AST","L07","Abstract Syntax Tree: the tree the compiler frontend builds from source code after parsing."],
      ["IR","L07","Intermediate Representation: the compiler's internal program form used for optimization and analysis passes."],
      ["LLVM","L07","Modular compiler infrastructure with a three-phase design: frontends (Clang) → LLVM IR → backends (x86, Arm, RISC-V)."],
      ["Pointer","L07","A variable holding a memory address: type *p; &x takes an address, *p dereferences, p[N] ≡ *(p+N)."],
      ["Heap","L07","Dynamically allocated process memory managed with malloc/free."],
      ["Stack","L07","Per-thread memory for function-local variables and return addresses."],
      ["ASLR","L07","Address Space Layout Randomization: randomizes memory addresses to make exploitation harder."],
      ["Redzone","L07","A 'trip wire' region ASan places around objects to detect out-of-bounds accesses."],
      ["Shadow memory","L07","ASan's metadata store: state information for every addressable byte of user memory."],
      ["Stack canary","L07","A guard value before the return address (-fstack-protector); overwriting it reveals stack smashing."],
      ["Memory tagging","L07","ARM MTE: memory regions and pointers carry tags; a mismatch raises a CPU exception — cheap OOB/UAF detection."],
      /* L08 */
      ["Version control","L08","Tracking versions of components and coordinating concurrent changes in a repository."],
      ["Repository","L08","The store holding all versions of components plus metadata."],
      ["Branch","L08","A codeline: a set/sequence of versions of a component; Git supports thousands of branches."],
      ["Baseline","L08","A snapshot of all component versions making up a system."],
      ["Mainline","L08","A sequence of baselines."],
      ["Staging area","L08","Git's index: git add places changes here before they become part of the next commit."],
      ["Commit","L08","A recorded snapshot of staged changes with author, date and message."],
      ["Merge","L08","Combining the changes of one branch into another (fast-forward or merge commit)."],
      ["Fast-forward","L08","A merge where the branch pointer simply moves ahead — possible only when the merged branch is a direct descendant of HEAD."],
      ["Merge conflict","L08","Both branches changed the same lines; Git marks them with <<<<<<< ======= >>>>>>> for manual resolution."],
      ["Rebase","L08","Rewriting history: replaying commits onto another base; git rebase -i can reorder, squash and edit commits."],
      ["Build system","L08","Assembles sources, libraries, data and configs into an executable target system and runs tests."],
      ["Makefile","L08","Task-based build script: rules 'target: dependencies' with commands; .PHONY marks rules without output files."],
      ["Gradle","L08","A task-based build system common in the Java world (used in EIST homework and the exam)."],
      ["Bazel","L08","Google's artifact-based build system: declarative BUILD files, safe parallel/incremental and hermetic builds."],
      ["Hermetic build","L08","Same inputs + configuration always produce the same output: no timestamps, unique IDs or host-tool dependence."],
      ["Remote caching","L08","Fetching build artifacts from a shared cache keyed by all inputs — requires hermetic builds."],
      ["Diamond dependency","L08","liba needs libbase v1, libb needs v2, and your app needs both — the classic dependency-management conflict."],
      ["DevOps","L08","A philosophy integrating development and operations to accelerate quality software releases."],
      ["Semantic versioning","L08","MAJOR.MINOR.PATCH: major = incompatible API change, minor = compatible feature, patch = compatible bug fix."],
      ["Canary release","L08","Gradually rolling out a new version to a subset of users to limit deployment risk."],
      ["Feature flag","L08","Enabling/disabling functionality without deploying new code."],
      ["CI","L08","Continuous Integration: regularly merging into a shared repository with automated builds and tests."],
      ["Continuous delivery","L08","The software is always releasable; staging is automated, production deploys after manual approval."],
      ["Continuous deployment","L08","Every successful build deploys to production automatically — requires monitoring and rollback strategies."],
      ["Continuous fuzzing","L08","Fuzzing at scale inside CI: fuzzers run continuously, crashes are deduplicated, bisected and reported automatically."],
      ["OSS-Fuzz","L08","Google's continuous-fuzzing service for open source: 8,900+ vulnerabilities and 28,000+ bugs found across 850 projects."],
      /* L09 */
      ["Deployment","L09","Delivering software from development to a live environment: testing, packaging, installation, configuration, validation."],
      ["Baremetal","L09","Installing the OS and software directly on physical hardware — full control, no virtualization overhead."],
      ["Virtual machine","L09","A hypervisor-simulated machine with its own guest OS, sharing physical hardware with other VMs."],
      ["Hypervisor","L09","The virtualization layer that multiplexes physical hardware between virtual machines."],
      ["Container","L09","Lightweight OS-level virtualization: app + dependencies isolated in software, sharing the host kernel."],
      ["Serverless","L09","The provider manages all infrastructure; runtimes spawn on events; pay-per-use (AWS Lambda, Azure Functions)."],
      ["Cold start","L09","Startup latency of a serverless runtime that must be spun up before handling a request."],
      ["Docker","L09","Platform for building, shipping and running applications in containers."],
      ["Dockerfile","L09","The recipe for a container image: FROM, WORKDIR, USER, COPY, RUN, EXPOSE, CMD."],
      ["Registry","L09","A store for container images: docker push uploads, docker run pulls and starts."],
      ["Container image","L09","A packaged application with its dependencies, built from a Dockerfile."],
      ["Orchestration","L09","Automating deployment, scaling and management of containers: scheduling, discovery, load balancing, self-healing, rolling updates."],
      ["Kubernetes","L09","The industry-standard container orchestrator: declare WHAT to run, K8s decides WHERE."],
      ["Pod","L09","Kubernetes' smallest deployable unit: one or more containers sharing IP and storage; ephemeral."],
      ["Service (K8s)","L09","A stable network endpoint that load-balances across healthy pods, discoverable via DNS."],
      ["Deployment (K8s)","L09","Declares desired state (e.g. 3 replicas), manages pod lifecycle and rolling updates."],
      ["Node","L09","A physical or virtual machine that runs pods, managed by Kubernetes."],
      ["Monitoring","L09","Continuously observing a system's operation: metrics, logging, tracing, alerting."],
      ["Metric","L09","A quantifiable measurement (timestamp + value + metadata) answering: WHAT is happening?"],
      ["Logging","L09","Chronological records of events answering: WHICH events occurred? Used for debugging, audit, security."],
      ["Tracing","L09","Following a single request through all components, answering: WHERE is the problem? (Jaeger, Tempo)."],
      ["Prometheus","L09","Open-source monitoring: pull model (scraping /metrics endpoints), multidimensional time series with labels, PromQL."],
      ["Exporter","L09","A component exposing metrics on a /metrics HTTP endpoint for Prometheus to scrape (e.g. node exporter)."],
      ["PromQL","L09","Prometheus' query language: selection by labels, rate(...[5m]), aggregations like sum(...) by (label)."],
      ["Counter","L09","Prometheus type: monotonically increasing value (or reset), e.g. total logins."],
      ["Gauge","L09","Prometheus type: a value that goes up and down, e.g. CPU usage."],
      ["Histogram","L09","Prometheus type: samples observations into configurable buckets, e.g. request latency."],
      ["Grafana","L09","Dashboard/visualization tool that renders graphs from PromQL queries."],
      ["Log aggregation","L09","Collecting logs from many machines into a central indexer/search engine (Kibana, Loki) for search and alerts."],
      /* L10 */
      ["Project","L10","A unique, time-limited undertaking with a clear goal and budget, producing deliverables for a client."],
      ["Role","L10","A set of responsibilities (duties/tasks) assigned to a person, e.g. project manager, analyst, architect, tester."],
      ["Delegation","L10","Binding a task assigned to one person to another — you can delegate work, but only SHARE responsibility."],
      ["Milestone","L10","A scheduled, CUSTOMER-VISIBLE event used to measure progress; usually produces a baseline."],
      ["Activity","L10","Major work culminating in a milestone (e.g. analysis, system design, testing); may have precedence relations."],
      ["Task (PM)","L10","The smallest unit monitored by the project manager, typically < 2–4 working days."],
      ["Project function","L10","An activity spanning the ENTIRE project: project management, configuration management, QM, CI, release management."],
      ["Work package","L10","Specifies a task/activity: description, preconditions, duration, resources, work products, acceptance criteria, risks."],
      ["Work product","L10","A tangible outcome of work: model, review, code, test report."],
      ["Deliverable","L10","A work product delivered to the customer."],
      ["Functional organization","L10","People grouped into departments by function; deep expertise, but duplication risk."],
      ["Project-based organization","L10","People belong to exactly one project; teams form and dissolve with the project."],
      ["Matrix organization","L10","Department members work on projects — fast team assembly, but the double-boss problem."],
      ["Double-boss problem","L10","In matrix organizations: department manager vs. project manager with conflicting focuses and demands."],
      ["Communication event","L10","An information exchange with defined objectives: scheduled (review, meeting) or unscheduled (change request, bug report)."],
      ["Communication mechanism","L10","The tool for an event: synchronous (meeting, call) or asynchronous (e-mail, chat, wiki)."],
      ["Artemis","L10","TUM's exercise & exam platform: clone the template, implement, test locally, commit & push — and HAND IN at the end."],
    ],
  },
];

/* ═══════════════ Content augmentation ═══════════════
   Deeper "deep dive" lesson sections, sequence challenges and extra
   quiz / cards / pairs live in EXTRA (grounded in the EIST slide decks),
   merged into the topics above so the data schema stays one shape. */
import { EXTRA } from "./extraContent.js";
SUBJECTS.forEach(subject => (subject.topics || []).forEach(t => {
  const e = EXTRA[t.id];
  if (!e) return;
  if (e.deepen) t.lesson = [...t.lesson, ...e.deepen];
  if (e.order) t.order = [...(t.order || []), ...e.order];
  if (e.quiz) t.quiz = [...t.quiz, ...e.quiz];
  if (e.cards) t.cards = [...t.cards, ...e.cards];
  if (e.pairs) t.pairs = [...t.pairs, ...e.pairs];
}));

/* ═══════════════ Design tokens (blueprint palette) ═══════════════
   Now defined in ./theme.js and imported at the top so CheatSheet.jsx
   can share the exact same palette. */

const STORAGE_KEY = "blaupause-progress-v2";
const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ─────────── persistence (localStorage — survives page refresh) ─────────── */
async function loadProgress() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) return JSON.parse(raw);
  } catch { /* no saved progress yet, or storage blocked */ }
  return null;
}
async function saveProgress(p) {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch { /* storage unavailable (private mode / quota exceeded) */ }
}

const emptyProgress = () => ({ xp: 0, topics: {} });
const topicKey = (sid, tid) => `${sid}:${tid}`;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ═══════════════ Glossary tooltips ═══════════════ */
function buildGlossMap(subject) {
  const m = new Map();
  (subject.glossary || []).forEach(([t, topic, d]) => m.set(t.toLowerCase(), { t, topic, d }));
  return m;
}

function Term({ entry, display }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <span ref={ref} style={{ position: "relative", display: "inline" }}>
      <button
        onClick={() => setOpen(o => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="bp-term"
        aria-expanded={open}
        style={{
          background: "none", border: "none", padding: 0, margin: 0, font: "inherit",
          color: T.cyan, cursor: "help", borderBottom: `1.5px dotted ${T.cyan}`,
        }}>
        {display}
      </button>
      {open && (
        <span role="tooltip" style={{
          position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: "calc(100% + 8px)",
          width: 280, maxWidth: "72vw", background: T.bgDeep, border: `1.5px solid ${T.cyan}`,
          borderRadius: 8, padding: "10px 12px", zIndex: 50, display: "block",
          boxShadow: "0 10px 30px rgba(0,0,0,.5)", textAlign: "left", cursor: "default",
        }}>
          <span style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: T.mono, fontSize: 11, fontWeight: 700, color: T.cyan }}>{entry.t}</span>
            <span style={{ fontFamily: T.mono, fontSize: 9, color: T.faint, letterSpacing: "0.1em" }}>{entry.topic}</span>
          </span>
          <span style={{ display: "block", fontSize: 12.5, lineHeight: 1.5, color: T.ink, fontFamily: T.display, fontWeight: 400 }}>{entry.d}</span>
        </span>
      )}
    </span>
  );
}

/* Renders text with [[term]] / [[term|display]] markers as tooltips */
function Gloss({ text, glossMap }) {
  const parts = useMemo(() => text.split(/(\[\[[^\]]+\]\])/g), [text]);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[\[([^\]]+)\]\]$/);
        if (!m) return <React.Fragment key={i}>{part}</React.Fragment>;
        const [termName, display] = m[1].split("|");
        const entry = glossMap.get(termName.toLowerCase());
        if (!entry) return <React.Fragment key={i}>{display || termName}</React.Fragment>;
        return <Term key={i} entry={entry} display={display || termName} />;
      })}
    </>
  );
}

/* ═══════════════ Small components ═══════════════ */
function Stamp({ children, color = T.cyan }) {
  return (
    <span style={{
      fontFamily: T.mono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
      color, border: `1px solid ${color}`, borderRadius: 3, padding: "2px 7px", opacity: 0.9, whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

function ProgressRule({ value, color = T.amber, height = 6 }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 99, height, overflow: "hidden" }}>
      <div style={{ width: `${Math.min(100, value)}%`, height: "100%", background: color, borderRadius: 99, transition: "width .5s cubic-bezier(.22,1,.36,1)" }} />
    </div>
  );
}

function XPToast({ toasts }) {
  return (
    <div style={{ position: "fixed", top: 76, right: 20, zIndex: 60, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
      {toasts.map(t => (
        <div key={t.id} className="bp-toast" style={{
          fontFamily: T.mono, fontSize: 13, color: T.bgDeep, background: T.amber,
          padding: "6px 14px", borderRadius: 6, fontWeight: 700, boxShadow: "0 6px 18px rgba(0,0,0,.35)",
        }}>+{t.xp} XP {t.label ? `· ${t.label}` : ""}</div>
      ))}
    </div>
  );
}

function Confetti({ show }) {
  if (!show || prefersReducedMotion) return null;
  const pieces = Array.from({ length: 42 }, (_, i) => i);
  const colors = [T.amber, T.cyan, T.green, "#FF9DE0", T.ink];
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 55 }}>
      {pieces.map(i => (
        <div key={i} className="bp-confetti" style={{
          left: `${(i * 41) % 100}%`,
          background: colors[i % colors.length],
          animationDelay: `${(i % 12) * 0.09}s`,
          animationDuration: `${2 + (i % 5) * 0.35}s`,
          width: i % 3 === 0 ? 10 : 7, height: i % 3 === 0 ? 7 : 12,
        }} />
      ))}
    </div>
  );
}

/* ═══════════════ Inline SVG diagrams ═══════════════
   Attach to any lesson section via `diagram: "name"` (or an array of names).
   Every diagram is self-contained vector art — no external images. */
const DG = {
  box: (k, x, y, w, h, title, o = {}) => {
    const { sub, stroke = T.cyan, fill = "rgba(151,196,255,0.06)", tc = T.ink, fs = 12.5, r = 8 } = o;
    return (
      <g key={k}>
        <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
        <text x={x + w / 2} y={y + h / 2 + (sub ? -5 : 1)} textAnchor="middle" dominantBaseline="middle" fontFamily={T.display} fontSize={fs} fontWeight={700} fill={tc}>{title}</text>
        {sub && <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontFamily={T.mono} fontSize={9.5} fill={T.faint}>{sub}</text>}
      </g>
    );
  },
  lbl: (k, x, y, s, o = {}) => {
    const { color = T.faint, fs = 10, anchor = "middle", weight = 400, family = T.mono } = o;
    return <text key={k} x={x} y={y} textAnchor={anchor} fontFamily={family} fontSize={fs} fontWeight={weight} fill={color}>{s}</text>;
  },
  arr: (k, x1, y1, x2, y2, o = {}) => {
    const { color = T.cyan, dashed = false, head = "dg-arrow" } = o;
    return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.6} strokeDasharray={dashed ? "5 5" : undefined} markerEnd={`url(#${head})`} />;
  },
};

function DiagramFrame({ caption, w, h, children }) {
  return (
    <figure style={{ margin: "6px 0 22px", padding: "14px 12px 10px", background: "rgba(10,31,64,0.5)", border: `1px solid ${T.lineFaint}`, borderRadius: 10 }}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w, display: "block", margin: "0 auto", height: "auto" }} role="img" aria-label={caption}>
        <defs>
          {[["dg-arrow", T.cyan], ["dg-arrow-amber", T.amber], ["dg-arrow-green", T.green], ["dg-arrow-red", T.red], ["dg-arrow-faint", T.faint]].map(([id, c]) => (
            <marker key={id} id={id} markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L7,3 L0,6 Z" fill={c} />
            </marker>
          ))}
        </defs>
        {children}
      </svg>
      {caption && <figcaption style={{ fontFamily: T.mono, fontSize: 10.5, color: T.faint, textAlign: "center", marginTop: 8, letterSpacing: "0.03em", lineHeight: 1.4 }}>{caption}</figcaption>}
    </figure>
  );
}

const DIAGRAMS = {
  /* ── L01 ── */
  "cloud-models": () => {
    const layers = ["Applications", "Runtime / Data", "OS", "Virtualization", "Hardware"];
    const models = ["On-prem", "IaaS", "PaaS", "SaaS"];
    const you = { "On-prem": [1, 1, 1, 1, 1], "IaaS": [1, 1, 1, 0, 0], "PaaS": [1, 0, 0, 0, 0], "SaaS": [0, 0, 0, 0, 0] };
    const x0 = 118, cw = 118, gap = 8, y0 = 58, rh = 30, rg = 6;
    return (
      <DiagramFrame caption="Who manages what — green = you manage · grey = the cloud provider manages" w={640} h={276}>
        {models.map((m, j) => DG.lbl("h" + j, x0 + j * (cw + gap) + cw / 2, 42, m, { color: T.cyan, fs: 12, weight: 700 }))}
        {layers.map((l, i) => DG.lbl("l" + i, 104, y0 + i * (rh + rg) + rh / 2 + 4, l, { anchor: "end", fs: 10.5, color: T.faint }))}
        {models.map((m, j) => layers.map((l, i) => (
          <rect key={m + i} x={x0 + j * (cw + gap)} y={y0 + i * (rh + rg)} width={cw} height={rh} rx={5}
            fill={you[m][i] ? "rgba(92,231,155,0.16)" : "rgba(151,196,255,0.05)"}
            stroke={you[m][i] ? T.green : T.lineFaint} strokeWidth={1.4} />
        )))}
      </DiagramFrame>
    );
  },
  "scrum-cycle": () => (
    <DiagramFrame caption="Scrum is empirical: inspect & adapt every sprint — the increment feeds back into the backlog" w={640} h={200}>
      {DG.box("b1", 8, 74, 104, 54, "Product", { sub: "backlog", stroke: T.amber })}
      {DG.box("b2", 140, 74, 104, 54, "Sprint", { sub: "backlog" })}
      <circle cx={330} cy={101} r={48} fill="rgba(127,200,255,0.08)" stroke={T.cyan} strokeWidth={1.6} />
      {DG.lbl("c1", 330, 96, "Sprint", { color: T.ink, fs: 13, weight: 700, family: T.display })}
      {DG.lbl("c2", 330, 112, "2–4 wks · daily scrum", { color: T.faint, fs: 8.5 })}
      {DG.box("b4", 416, 74, 104, 54, "Increment", { sub: "shippable", stroke: T.green })}
      {DG.box("b5", 528, 74, 104, 54, "Review +", { sub: "retrospective" })}
      {DG.arr("a1", 112, 101, 138, 101)}
      {DG.arr("a2", 244, 101, 280, 101)}
      {DG.arr("a3", 378, 101, 414, 101)}
      {DG.arr("a4", 520, 101, 526, 101)}
      <path d="M580,74 C580,26 60,26 60,72" fill="none" stroke={T.amber} strokeWidth={1.6} strokeDasharray="5 5" markerEnd="url(#dg-arrow-amber)" />
      {DG.lbl("fb", 330, 20, "feedback → re-prioritize backlog", { color: T.amber, fs: 10 })}
    </DiagramFrame>
  ),
  /* ── L02 ── */
  "re-stages": () => {
    const st = ["Elicitation", "Analysis", "Specification", "Validation", "Management", "Maintenance"];
    const w = 92, gap = 8, y = 78, h = 56, x0 = 24;
    return (
      <DiagramFrame caption="The 6 stages of requirements engineering — an ongoing loop, not a one-off" w={640} h={168}>
        {st.map((s, i) => (
          <g key={i}>
            {DG.box("b" + i, x0 + i * (w + gap), y, w, h, s, { fs: 11, stroke: i === 3 ? T.amber : T.cyan })}
            {DG.lbl("n" + i, x0 + i * (w + gap) + w / 2, y - 8, String(i + 1), { color: T.amber, fs: 12, weight: 700 })}
            {i < st.length - 1 && DG.arr("a" + i, x0 + i * (w + gap) + w, y + h / 2, x0 + (i + 1) * (w + gap), y + h / 2)}
          </g>
        ))}
        <path d={`M${x0 + 5 * (w + gap) + w / 2},${y + h} C${x0 + 5 * (w + gap) + w / 2},150 ${x0 + w / 2},150 ${x0 + w / 2},${y + h}`} fill="none" stroke={T.faint} strokeWidth={1.3} strokeDasharray="4 5" markerEnd="url(#dg-arrow-faint)" />
      </DiagramFrame>
    );
  },
  "monolith-microservices": () => (
    <DiagramFrame caption="Monolith = one deployable unit, shared DB · Microservices = independent services, each owns its data" w={640} h={230}>
      {DG.lbl("t1", 160, 26, "MONOLITH", { color: T.cyan, fs: 12, weight: 700 })}
      <rect x={70} y={40} width={180} height={150} rx={10} fill="rgba(127,200,255,0.06)" stroke={T.cyan} strokeWidth={1.8} />
      {DG.box("m1", 90, 56, 140, 34, "UI", { fs: 11 })}
      {DG.box("m2", 90, 96, 140, 34, "Business logic", { fs: 11 })}
      {DG.box("m3", 90, 136, 140, 40, "Shared database", { fs: 11, stroke: T.amber })}
      <line x1={320} y1={30} x2={320} y2={200} stroke={T.lineFaint} strokeWidth={1.2} strokeDasharray="4 5" />
      {DG.lbl("t2", 480, 26, "MICROSERVICES", { color: T.green, fs: 12, weight: 700 })}
      {[0, 1, 2].map(i => (
        <g key={i}>
          {DG.box("s" + i, 384 + i * 84, 46, 74, 42, "Service " + (i + 1), { fs: 10, stroke: T.green })}
          {DG.box("d" + i, 384 + i * 84, 130, 74, 34, "DB", { fs: 10, stroke: T.amber })}
          {DG.arr("sd" + i, 384 + i * 84 + 37, 88, 384 + i * 84 + 37, 128, { color: T.faint, head: "dg-arrow-faint" })}
        </g>
      ))}
      {DG.arr("n1", 458, 67, 468, 67, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.arr("n2", 542, 67, 552, 67, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.lbl("net", 480, 190, "↕ network calls (REST / gRPC)", { color: T.faint, fs: 9.5 })}
    </DiagramFrame>
  ),
  "two-phase-commit": () => (
    <DiagramFrame caption="2PC: unanimous YES → commit · any NO → everybody rolls back" w={640} h={210}>
      {DG.box("co", 260, 20, 120, 40, "Coordinator", { stroke: T.amber })}
      {[0, 1, 2].map(i => DG.box("p" + i, 60 + i * 190, 150, 120, 40, "Participant " + (i + 1)))}
      {[0, 1, 2].map(i => DG.arr("q" + i, 300, 60, 100 + i * 190, 148, { color: T.cyan }))}
      {[0, 1, 2].map(i => DG.arr("v" + i, 130 + i * 190, 150, 330, 62, { color: T.green, head: "dg-arrow-green" }))}
      {DG.lbl("l1", 150, 95, "① prepare?", { color: T.cyan, fs: 10 })}
      {DG.lbl("l2", 470, 95, "② vote yes/no", { color: T.green, fs: 10 })}
      {DG.lbl("l3", 320, 128, "③ commit / abort (unanimous)", { color: T.amber, fs: 10 })}
    </DiagramFrame>
  ),
  /* ── L03 ── */
  "layered": () => {
    const L = ["Layer 4", "Layer 3", "Layer 2", "Layer 1"];
    const draw = (ox, open) => (
      <g>
        {L.map((l, i) => DG.box("b" + ox + i, ox, 44 + i * 40, 150, 32, l, { fs: 11 }))}
        {[0, 1, 2].map(i => DG.arr("d" + ox + i, ox + 75, 44 + i * 40 + 32, ox + 75, 44 + (i + 1) * 40, { color: T.cyan }))}
        {open && <path d={`M${ox + 150},${60} C${ox + 210},90 ${ox + 210},150 ${ox + 150},172`} fill="none" stroke={T.amber} strokeWidth={1.5} strokeDasharray="4 4" markerEnd="url(#dg-arrow-amber)" />}
      </g>
    );
    return (
      <DiagramFrame caption="Closed = call only the layer directly below (portable) · Open = skip layers for performance" w={640} h={220}>
        {DG.lbl("t1", 130, 26, "CLOSED", { color: T.cyan, fs: 12, weight: 700 })}
        {draw(55, false)}
        {DG.lbl("t2", 470, 26, "OPEN", { color: T.amber, fs: 12, weight: 700 })}
        {draw(395, true)}
        {DG.lbl("sk", 590, 120, "skip", { color: T.amber, fs: 9, anchor: "start" })}
      </DiagramFrame>
    );
  },
  "mvc": () => (
    <DiagramFrame caption="MVC: user acts on the View → Controller updates the Model → Model refreshes the View" w={560} h={230}>
      {DG.box("m", 200, 20, 160, 48, "MODEL", { sub: "data + business logic", stroke: T.amber })}
      {DG.box("v", 40, 150, 160, 48, "VIEW", { sub: "layout & display", stroke: T.cyan })}
      {DG.box("c", 360, 150, 160, 48, "CONTROLLER", { sub: "routes user input", stroke: T.green })}
      {DG.arr("cm", 400, 148, 300, 70, { color: T.green, head: "dg-arrow-green" })}
      {DG.lbl("l1", 372, 112, "updates", { color: T.green, fs: 9.5, anchor: "start" })}
      {DG.arr("mv", 250, 70, 150, 148, { color: T.amber, head: "dg-arrow-amber" })}
      {DG.lbl("l2", 150, 112, "notifies", { color: T.amber, fs: 9.5, anchor: "end" })}
      {DG.arr("vc", 200, 180, 358, 180, { color: T.cyan })}
      {DG.lbl("l3", 280, 200, "user input", { color: T.cyan, fs: 9.5 })}
    </DiagramFrame>
  ),
  /* ── L04 ── */
  "pipeline": () => (
    <DiagramFrame caption="Latency ADDS across stages (2+5+1 = 8 ms) · Throughput = the slowest stage (the bottleneck)" w={640} h={170}>
      {[["Stage A", "2 ms", T.cyan], ["Stage B", "5 ms", T.red], ["Stage C", "1 ms", T.cyan]].map(([n, t, c], i) => (
        <g key={i}>
          {DG.box("s" + i, 70 + i * 180, 56, 140, 60, n, { sub: t, stroke: c })}
          {i < 2 && DG.arr("a" + i, 70 + i * 180 + 140, 86, 70 + (i + 1) * 180, 86)}
        </g>
      ))}
      {DG.lbl("bn", 320, 138, "▲ bottleneck — parallelize this stage to raise throughput", { color: T.red, fs: 10 })}
      {DG.lbl("lat", 320, 34, "total latency = 8 ms", { color: T.amber, fs: 10.5, weight: 700 })}
    </DiagramFrame>
  ),
  "thread-process": () => (
    <DiagramFrame caption="A process owns the resources; its threads each have their own registers + stack but SHARE those resources" w={560} h={220}>
      <rect x={40} y={30} width={480} height={170} rx={12} fill="rgba(127,200,255,0.05)" stroke={T.cyan} strokeWidth={1.8} />
      {DG.lbl("pt", 60, 50, "PROCESS", { color: T.cyan, fs: 12, weight: 700, anchor: "start" })}
      {DG.box("res", 60, 60, 200, 120, "Shared resources", { sub: "address space · file descriptors", stroke: T.amber, fs: 12 })}
      {[0, 1, 2].map(i => DG.box("th" + i, 300, 66 + i * 42, 200, 34, "Thread " + (i + 1), { sub: null, fs: 11, stroke: T.green }))}
      {DG.lbl("thn", 400, 194, "each: registers (incl. IP) + stack", { color: T.faint, fs: 9 })}
    </DiagramFrame>
  ),
  /* ── L05 ── */
  "cia-triad": () => (
    <DiagramFrame caption="The CIA triad — the three core security properties" w={520} h={230}>
      <polygon points="260,28 470,200 50,200" fill="rgba(127,200,255,0.05)" stroke={T.line} strokeWidth={1.4} />
      {DG.box("c", 190, 12, 140, 40, "Confidentiality", { sub: "restrict READING", stroke: T.cyan, fs: 11.5 })}
      {DG.box("i", 8, 178, 150, 42, "Integrity", { sub: "restrict MODIFYING", stroke: T.amber, fs: 11.5 })}
      {DG.box("a", 362, 178, 150, 42, "Availability", { sub: "stay accessible", stroke: T.green, fs: 11.5 })}
      {DG.lbl("mid", 260, 140, "SECURITY", { color: T.ink, fs: 12, weight: 800, family: T.display })}
    </DiagramFrame>
  ),
  "replication": () => (
    <DiagramFrame caption="Primary-backup replicates STATE (checkpoints) · State-machine replication replicates OPERATIONS (consensus)" w={640} h={240}>
      {DG.lbl("t1", 160, 24, "PRIMARY-BACKUP", { color: T.cyan, fs: 11.5, weight: 700 })}
      {DG.box("pr", 100, 40, 120, 40, "Primary", { stroke: T.amber })}
      {DG.box("ba", 40, 130, 110, 36, "Backup 1", { fs: 10.5 })}
      {DG.box("bb", 170, 130, 110, 36, "Backup 2", { fs: 10.5 })}
      {DG.arr("c1", 140, 80, 100, 128, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.arr("c2", 180, 80, 220, 128, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.lbl("ck", 160, 108, "checkpoint state", { color: T.faint, fs: 9 })}
      <line x1={330} y1={20} x2={330} y2={215} stroke={T.lineFaint} strokeWidth={1.2} strokeDasharray="4 5" />
      {DG.lbl("t2", 490, 24, "STATE MACHINE REPL.", { color: T.green, fs: 11.5, weight: 700 })}
      {DG.box("cons", 430, 40, 120, 36, "Consensus", { sub: "Raft / Paxos", stroke: T.amber, fs: 11 })}
      {[0, 1, 2].map(i => DG.box("r" + i, 372 + i * 66, 130, 58, 40, "R" + (i + 1), { sub: "same ops", fs: 10 }))}
      {[0, 1, 2].map(i => DG.arr("o" + i, 490, 76, 401 + i * 66, 128, { color: T.green, head: "dg-arrow-green" }))}
    </DiagramFrame>
  ),
  /* ── L06 ── */
  "testing-levels": () => {
    const tiers = [["Acceptance", "client · target env", T.amber, 150], ["System", "whole system", T.cyan, 250], ["Integration", "subsystem interfaces", T.cyan, 350], ["Unit", "single component", T.green, 450]];
    return (
      <DiagramFrame caption="The testing pyramid — many small unit tests at the base, few acceptance tests at the top" w={560} h={240}>
        {tiers.map(([n, s, c, w], i) => {
          const x = (560 - w) / 2, y = 30 + i * 48;
          return (
            <g key={i}>
              <rect x={x} y={y} width={w} height={42} rx={6} fill="rgba(151,196,255,0.06)" stroke={c} strokeWidth={1.6} />
              {DG.lbl("n" + i, 280, y + 18, n, { color: T.ink, fs: 12.5, weight: 700, family: T.display })}
              {DG.lbl("s" + i, 280, y + 33, s, { color: T.faint, fs: 9 })}
            </g>
          );
        })}
      </DiagramFrame>
    );
  },
  "test-doubles": () => (
    <DiagramFrame caption="Test doubles, from simplest to most capable" w={640} h={140}>
      {[["Dummy", "fills parameters", T.faint], ["Fake", "working shortcut (in-mem DB)", T.cyan], ["Stub", "canned answers", T.cyan], ["Mock", "verifies call sequence", T.green]].map(([n, s, c], i) => (
        <g key={i}>
          {DG.box("b" + i, 16 + i * 156, 50, 144, 50, n, { sub: s, stroke: c, fs: 12.5 })}
          {i < 3 && DG.arr("a" + i, 16 + i * 156 + 144, 75, 16 + (i + 1) * 156, 75, { color: T.faint, head: "dg-arrow-faint" })}
        </g>
      ))}
      {DG.lbl("cap", 320, 28, "increasing capability →", { color: T.faint, fs: 10 })}
    </DiagramFrame>
  ),
  /* ── L07 ── */
  "fault-chain": () => (
    <DiagramFrame caption="Randell's chain — not every fault reaches the surface as a failure" w={640} h={140}>
      {[["Human error", "mistake", T.faint], ["Fault", "the 'bug' in code", T.red], ["Error", "bad runtime state", T.amber], ["Failure", "visible misbehavior", T.cyan]].map(([n, s, c], i) => (
        <g key={i}>
          {DG.box("b" + i, 16 + i * 156, 50, 144, 52, n, { sub: s, stroke: c, fs: 12.5 })}
          {i < 3 && DG.arr("a" + i, 16 + i * 156 + 144, 76, 16 + (i + 1) * 156, 76)}
        </g>
      ))}
    </DiagramFrame>
  ),
  "memory-layout": () => {
    const seg = [["Stack", "grows ↓ · locals, frames", T.cyan], ["↕ free space", "", T.lineFaint], ["Heap", "grows ↑ · malloc/free", T.green], ["BSS / Data", "globals & statics", T.amber], ["Text", "program code (read-only)", T.faint]];
    return (
      <DiagramFrame caption="A process's virtual address space (high address at the top)" w={420} h={300}>
        {DG.lbl("hi", 30, 40, "high", { color: T.faint, fs: 9, anchor: "start" })}
        {DG.lbl("lo", 30, 270, "low", { color: T.faint, fs: 9, anchor: "start" })}
        {seg.map(([n, s, c], i) => {
          const y = 30 + i * 50;
          return (
            <g key={i}>
              <rect x={80} y={y} width={260} height={44} rx={6} fill="rgba(151,196,255,0.05)" stroke={c} strokeWidth={1.5} strokeDasharray={n.startsWith("↕") ? "4 4" : undefined} />
              {DG.lbl("n" + i, 210, y + (s ? 19 : 27), n, { color: T.ink, fs: 12, weight: 700, family: T.display })}
              {s && DG.lbl("s" + i, 210, y + 34, s, { color: T.faint, fs: 9 })}
            </g>
          );
        })}
      </DiagramFrame>
    );
  },
  /* ── L08 ── */
  "ci-cd": () => (
    <DiagramFrame caption="CI: merge+build+test · Delivery: staging auto, prod after approval · Deployment: prod fully automatic" w={640} h={210}>
      {[["Commit", T.cyan], ["Build", T.cyan], ["Test", T.cyan], ["Staging", T.amber], ["Production", T.green]].map(([n, c], i) => (
        <g key={i}>
          {DG.box("b" + i, 14 + i * 126, 74, 110, 46, n, { stroke: c, fs: 12 })}
          {i < 4 && DG.arr("a" + i, 14 + i * 126 + 110, 97, 14 + (i + 1) * 126, 97)}
        </g>
      ))}
      {DG.lbl("appr", 14 + 3 * 126 - 8, 66, "▲ manual approval (delivery)", { color: T.amber, fs: 9 })}
      <line x1={14} y1={140} x2={14 + 3 * 126 - 16} y2={140} stroke={T.cyan} strokeWidth={2} />
      {DG.lbl("ci", (14 + 14 + 3 * 126 - 16) / 2, 156, "CONTINUOUS INTEGRATION", { color: T.cyan, fs: 9.5, weight: 700 })}
      <line x1={14} y1={170} x2={640 - 14} y2={170} stroke={T.green} strokeWidth={2} />
      {DG.lbl("cd", 320, 186, "CONTINUOUS DELIVERY / DEPLOYMENT", { color: T.green, fs: 9.5, weight: 700 })}
    </DiagramFrame>
  ),
  "git-merge": () => (
    <DiagramFrame caption="A feature branch diverges from main; merging non-linear history creates a merge commit" w={640} h={190}>
      {DG.lbl("m", 20, 70, "main", { color: T.cyan, fs: 10, anchor: "start" })}
      {DG.lbl("f", 20, 140, "feature", { color: T.amber, fs: 10, anchor: "start" })}
      {[100, 190, 460, 560].map((x, i) => <circle key={"m" + i} cx={x} cy={70} r={11} fill="rgba(127,200,255,0.15)" stroke={T.cyan} strokeWidth={1.6} />)}
      <line x1={111} y1={70} x2={179} y2={70} stroke={T.cyan} strokeWidth={1.6} />
      <line x1={201} y1={70} x2={449} y2={70} stroke={T.cyan} strokeWidth={1.6} strokeDasharray="4 4" />
      <line x1={471} y1={70} x2={549} y2={70} stroke={T.cyan} strokeWidth={1.6} />
      {[300, 390].map((x, i) => <circle key={"f" + i} cx={x} cy={135} r={11} fill="rgba(255,197,61,0.15)" stroke={T.amber} strokeWidth={1.6} />)}
      <line x1={196} y1={80} x2={292} y2={128} stroke={T.amber} strokeWidth={1.6} />
      <line x1={311} y1={135} x2={379} y2={135} stroke={T.amber} strokeWidth={1.6} />
      <line x1={398} y1={127} x2={452} y2={80} stroke={T.amber} strokeWidth={1.6} />
      {DG.lbl("mc", 460, 48, "merge commit", { color: T.green, fs: 9.5 })}
      {DG.lbl("br", 196, 100, "branch", { color: T.amber, fs: 9, anchor: "start" })}
    </DiagramFrame>
  ),
  /* ── L09 ── */
  "deployment-models": () => {
    const layers = ["Application", "Runtime", "OS / guest OS", "Virtualization", "Hardware"];
    const models = ["Baremetal", "VM", "Container", "Serverless"];
    const you = { "Baremetal": [1, 1, 1, 1, 1], "VM": [1, 1, 1, 0, 0], "Container": [1, 1, 0, 0, 0], "Serverless": [1, 0, 0, 0, 0] };
    const x0 = 118, cw = 118, gap = 8, y0 = 58, rh = 30, rg = 6;
    return (
      <DiagramFrame caption="Baremetal → VM → Container → Serverless: your responsibility shrinks left to right (green = you)" w={640} h={276}>
        {models.map((m, j) => DG.lbl("h" + j, x0 + j * (cw + gap) + cw / 2, 42, m, { color: T.cyan, fs: 11.5, weight: 700 }))}
        {layers.map((l, i) => DG.lbl("l" + i, 104, y0 + i * (rh + rg) + rh / 2 + 4, l, { anchor: "end", fs: 10.5, color: T.faint }))}
        {models.map((m, j) => layers.map((l, i) => (
          <rect key={m + i} x={x0 + j * (cw + gap)} y={y0 + i * (rh + rg)} width={cw} height={rh} rx={5}
            fill={you[m][i] ? "rgba(92,231,155,0.16)" : "rgba(151,196,255,0.05)"}
            stroke={you[m][i] ? T.green : T.lineFaint} strokeWidth={1.4} />
        )))}
      </DiagramFrame>
    );
  },
  "k8s": () => (
    <DiagramFrame caption="Deployment (manager) keeps N pods running on nodes; the Service (phone number) load-balances to them" w={640} h={260}>
      {DG.box("dep", 20, 30, 130, 50, "Deployment", { sub: "'the manager' · 3 replicas", stroke: T.amber, fs: 12 })}
      {DG.box("svc", 20, 130, 130, 50, "Service", { sub: "'the phone number'", stroke: T.green, fs: 12 })}
      <rect x={200} y={24} width={420} height={210} rx={12} fill="rgba(127,200,255,0.04)" stroke={T.cyan} strokeWidth={1.6} />
      {DG.lbl("nl", 214, 44, "NODE (the computer)", { color: T.cyan, fs: 10.5, weight: 700, anchor: "start" })}
      {[0, 1, 2].map(i => (
        <g key={i}>
          {DG.box("pod" + i, 230 + i * 128, 90, 112, 90, "Pod " + (i + 1), { sub: "1+ containers", fs: 11 })}
          {DG.arr("sp" + i, 150, 155, 228 + i * 128, 130, { color: T.green, head: "dg-arrow-green" })}
        </g>
      ))}
      {DG.arr("dp", 85, 80, 85, 128, { color: T.amber, head: "dg-arrow-amber" })}
      {DG.lbl("mng", 300, 210, "kubectl apply -f deployment.yaml → K8s decides WHERE", { color: T.faint, fs: 9.5 })}
    </DiagramFrame>
  ),
  "monitoring": () => (
    <DiagramFrame caption="Three kinds of observability — pick by the question you are asking" w={620} h={150}>
      {[["Metrics", "WHAT is happening?", "CPU, latency, error rate", T.cyan], ["Logging", "WHICH events occurred?", "chronological records", T.amber], ["Tracing", "WHERE is the problem?", "one request, all services", T.green]].map(([n, q, s, c], i) => (
        <g key={i}>
          <rect x={16 + i * 200} y={36} width={184} height={82} rx={9} fill="rgba(151,196,255,0.05)" stroke={c} strokeWidth={1.6} />
          {DG.lbl("n" + i, 108 + i * 200, 60, n, { color: T.ink, fs: 14, weight: 800, family: T.display })}
          {DG.lbl("q" + i, 108 + i * 200, 80, q, { color: c, fs: 10, weight: 700 })}
          {DG.lbl("s" + i, 108 + i * 200, 100, s, { color: T.faint, fs: 9 })}
        </g>
      ))}
    </DiagramFrame>
  ),
  /* ── L10 ── */
  "pm-org": () => (
    <DiagramFrame caption="Three project organization forms — the matrix creates the 'double-boss' problem" w={640} h={230}>
      {[["Functional", T.cyan], ["Project-based", T.green], ["Matrix", T.amber]].map(([n, c], k) => (
        <g key={k}>
          {DG.lbl("t" + k, 106 + k * 214, 26, n, { color: c, fs: 12, weight: 700 })}
        </g>
      ))}
      {/* functional: boss over 3 depts */}
      {DG.box("fb", 66, 40, 80, 30, "Head", { fs: 10, stroke: T.cyan })}
      {[0, 1, 2].map(i => <g key={i}>{DG.box("fd" + i, 26 + i * 56, 110, 48, 30, ["Anl", "Dev", "Test"][i], { fs: 9.5 })}{DG.arr("fa" + i, 106, 70, 50 + i * 56, 108, { color: T.faint, head: "dg-arrow-faint" })}</g>)}
      {/* project: PM over 3 members */}
      {DG.box("pb", 280, 40, 80, 30, "PM", { fs: 10, stroke: T.green })}
      {[0, 1, 2].map(i => <g key={i}>{DG.box("pd" + i, 240 + i * 56, 110, 48, 30, "P" + (i + 1), { fs: 9.5, stroke: T.green })}{DG.arr("pa" + i, 320, 70, 264 + i * 56, 108, { color: T.green, head: "dg-arrow-green" })}</g>)}
      {/* matrix: grid, two bosses */}
      {DG.box("mfun", 470, 40, 70, 28, "Dept", { fs: 9.5, stroke: T.cyan })}
      {DG.box("mpm", 560, 96, 70, 28, "PM", { fs: 9.5, stroke: T.green })}
      {[0, 1].map(r => [0, 1].map(cc => DG.box("mc" + r + cc, 470 + cc * 62, 96 + r * 40, 54, 30, "•", { fs: 9.5, stroke: T.amber })))}
      {DG.arr("ma1", 505, 68, 505, 94, { color: T.cyan, head: "dg-arrow" })}
      {DG.arr("ma2", 558, 110, 526, 110, { color: T.green, head: "dg-arrow-green" })}
      {DG.lbl("db", 545, 190, "two bosses ↯", { color: T.red, fs: 9.5 })}
    </DiagramFrame>
  ),
  "wbs": () => (
    <DiagramFrame caption="Work breakdown: a project decomposes into functions, activities (→ milestones) and tasks" w={620} h={220}>
      {DG.box("pr", 240, 22, 140, 42, "Project", { stroke: T.amber })}
      {DG.box("fn", 40, 110, 150, 46, "Function", { sub: "spans whole project", fs: 11 })}
      {DG.box("ac", 235, 110, 150, 46, "Activity", { sub: "ends in a milestone", fs: 11, stroke: T.green })}
      {DG.box("tk", 430, 110, 150, 46, "Task", { sub: "< 2–4 working days", fs: 11 })}
      {DG.arr("a1", 300, 64, 130, 108, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.arr("a2", 310, 64, 310, 108, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.arr("a3", 320, 64, 490, 108, { color: T.faint, head: "dg-arrow-faint" })}
      {DG.box("ms", 235, 176, 150, 32, "◆ Milestone", { fs: 10.5, stroke: T.amber })}
      {DG.arr("a4", 310, 156, 310, 174, { color: T.green, head: "dg-arrow-green" })}
    </DiagramFrame>
  ),
};

function Diagram({ name }) {
  const names = Array.isArray(name) ? name : [name];
  return <>{names.map(n => { const d = DIAGRAMS[n]; return d ? <React.Fragment key={n}>{d()}</React.Fragment> : null; })}</>;
}

/* ═══════════════ System map (signature element) ═══════════════ */
const NODE_W = 208, NODE_H = 96, MAP_W = 790, MAP_H = 566;

function topicMastery(subject, progress, t) {
  const p = progress.topics[topicKey(subject.id, t.id)] || {};
  const total = t.quiz.length + t.cards.length + (t.order || []).length + 2; // + match + read
  const done = Object.keys(p.quiz || {}).length + Object.keys(p.cards || {}).length + Object.keys(p.order || {}).length + (p.match ? 1 : 0) + (p.read ? 1 : 0);
  return Math.round((done / total) * 100);
}

function SystemMap({ subject, progress, onOpen }) {
  const centers = {};
  subject.topics.forEach(t => { centers[t.id] = { cx: t.x + NODE_W / 2, cy: t.y + NODE_H / 2 }; });
  return (
    <div style={{ overflowX: "auto", paddingBottom: 8 }} className="bp-scroll">
      <div style={{ position: "relative", width: MAP_W, height: MAP_H, margin: "0 auto" }}>
        <svg width={MAP_W} height={MAP_H} style={{ position: "absolute", inset: 0 }} aria-hidden>
          {subject.edges.map(([a, b], i) => {
            const A = centers[a], B = centers[b];
            if (!A || !B) return null;
            return <line key={i} x1={A.cx} y1={A.cy} x2={B.cx} y2={B.cy} stroke={T.line} strokeWidth={1.4} strokeDasharray="5 6" />;
          })}
          {subject.edges.map(([a, b], i) => {
            const A = centers[a], B = centers[b];
            if (!A || !B) return null;
            return <circle key={"c" + i} cx={(A.cx + B.cx) / 2} cy={(A.cy + B.cy) / 2} r={2.4} fill={T.cyan} opacity={0.7} />;
          })}
        </svg>
        {subject.topics.map((t, idx) => {
          const m = topicMastery(subject, progress, t);
          const full = m >= 100;
          return (
            <button key={t.id} onClick={() => onOpen(t)} className="bp-node"
              style={{
                position: "absolute", left: t.x, top: t.y, width: NODE_W, height: NODE_H,
                background: full ? "rgba(92,231,155,0.10)" : T.panel,
                border: `1.5px solid ${full ? T.green : m > 0 ? T.amber : T.line}`,
                borderRadius: 10, color: T.ink, cursor: "pointer", textAlign: "left",
                padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6,
                backdropFilter: "blur(2px)",
                animationDelay: prefersReducedMotion ? "0s" : `${idx * 0.05}s`,
              }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: T.mono, fontSize: 11, color: full ? T.green : T.cyan, letterSpacing: "0.12em" }}>{t.code} {full && "✓"}</span>
                <span style={{ fontFamily: T.mono, fontSize: 11, color: m > 0 ? T.amber : T.faint }}>{m}%</span>
              </div>
              <div style={{ fontFamily: T.display, fontWeight: 700, fontSize: 14.5, lineHeight: 1.15 }}>{t.title}</div>
              <ProgressRule value={m} color={full ? T.green : T.amber} height={4} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════ Lesson (learn mode) ═══════════════ */
function LessonView({ subject, topic, progress, glossMap, addXP, markRead }) {
  const p = progress.topics[topicKey(subject.id, topic.id)] || {};
  const read = !!p.read;
  return (
    <div>
      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.faint, letterSpacing: "0.12em", marginBottom: 18 }}>
        TECHNICAL BRIEFING · dotted <span style={{ color: T.cyan, borderBottom: `1.5px dotted ${T.cyan}` }}>terms</span> reveal definitions on hover / tap
      </div>
      {topic.lesson.map((sec, si) => (
        <section key={si} style={{ marginBottom: 26 }}>
          <h3 style={{
            fontFamily: T.display, fontWeight: 800, fontSize: 17, margin: "0 0 10px",
            display: "flex", alignItems: "baseline", gap: 10,
          }}>
            <span style={{ fontFamily: T.mono, fontSize: 11, color: T.amber }}>{String(si + 1).padStart(2, "0")}</span>
            {sec.h}
          </h3>
          {sec.body.map((para, pi) => (
            <p key={pi} style={{ fontSize: 14.5, lineHeight: 1.7, color: T.ink, margin: "0 0 10px", opacity: 0.94 }}>
              <Gloss text={para} glossMap={glossMap} />
            </p>
          ))}
          {sec.diagram && <Diagram name={sec.diagram} />}
        </section>
      ))}
      <div style={{ borderTop: `1px dashed ${T.lineFaint}`, paddingTop: 18, textAlign: "center" }}>
        {read ? (
          <Stamp color={T.green}>✓ marked as read</Stamp>
        ) : (
          <button className="bp-btn bp-btn-primary" onClick={() => { addXP(15, "Briefing read!"); markRead(); }}>
            Mark as read (+15 XP)
          </button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════ Quiz mode ═══════════════ */
function Quiz({ subject, topic, progress, addXP, markQuizDone, onExit }) {
  // Questions already mastered in a previous run — captured once (in a ref, a
  // mutable session ledger) so replaying the quiz never re-awards XP for them.
  const masteredRef = useRef(null);
  if (masteredRef.current === null) masteredRef.current = { ...((progress.topics[topicKey(subject.id, topic.id)] || {}).quiz || {}) };
  const mastered = masteredRef.current;
  const [order] = useState(() => shuffle(topic.quiz.map((_, i) => i)));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [awarded, setAwarded] = useState(0); // XP granted for the current question (0 = none)
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const finished = pos >= order.length;
  const qi = finished ? 0 : order[pos];
  const q = topic.quiz[qi];

  const pick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      if (mastered[qi]) {
        setAwarded(0); // already earned before — score & streak still count, but no XP
      } else {
        const bonus = streak >= 2 ? 5 : 0;
        addXP(10 + bonus, bonus ? "Streak bonus!" : null);
        markQuizDone(qi);
        mastered[qi] = true; // lock it so a Retry in the same session won't re-award
        setAwarded(10 + bonus);
      }
    } else {
      setStreak(0);
      setAwarded(0);
    }
  };
  const goNext = () => { setPicked(null); setAwarded(0); setPos(p => p + 1); };

  if (finished) {
    const pct = Math.round((score / order.length) * 100);
    return (
      <div style={{ textAlign: "center", padding: "36px 12px" }}>
        <Confetti show={pct >= 80} />
        <div style={{ fontFamily: T.mono, fontSize: 12, color: T.cyan, letterSpacing: "0.15em" }}>TEST REPORT · {topic.code}</div>
        <div style={{ fontFamily: T.display, fontSize: 52, fontWeight: 800, margin: "10px 0", color: pct >= 80 ? T.green : pct >= 50 ? T.amber : T.red }}>
          {score}/{order.length}
        </div>
        <div style={{ color: T.faint, marginBottom: 8 }}>
          {pct >= 80 ? "Passed with distinction — this module is locked in! 🏆" : pct >= 50 ? "Passed! In the real exam this would be the 4.0 zone — keep building." : "Below 50% — this module deserves a second round (read the briefing first!)."}
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <button className="bp-btn bp-btn-primary" onClick={() => { setPos(0); setPicked(null); setAwarded(0); setScore(0); setStreak(0); }}>Retry (new order)</button>
          <button className="bp-btn" onClick={onExit}>Back to module</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: T.mono, fontSize: 12, color: T.faint }}>Question {pos + 1} / {order.length}</span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {streak >= 2 && <span style={{ fontFamily: T.mono, fontSize: 12, color: T.amber }}>🔥 {streak} streak</span>}
          <Stamp color={T.amber}>{score} correct</Stamp>
        </div>
      </div>
      <ProgressRule value={(pos / order.length) * 100} color={T.cyan} height={4} />

      <div style={{ fontFamily: T.display, fontSize: 18.5, fontWeight: 700, margin: "22px 0 6px", lineHeight: 1.35 }}>{q.q}</div>
      {q.code && (
        <pre style={{
          fontFamily: T.mono, fontSize: 13, background: T.bgDeep, border: `1px solid ${T.lineFaint}`,
          borderRadius: 8, padding: "12px 14px", overflowX: "auto", color: T.cyan, margin: "10px 0 4px",
        }}>{q.code}</pre>
      )}

      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {q.options.map((opt, i) => {
          const isCorrect = picked !== null && i === q.correct;
          const isWrongPick = picked === i && i !== q.correct;
          return (
            <button key={i} onClick={() => pick(i)} className="bp-option"
              style={{
                textAlign: "left", padding: "12px 16px", borderRadius: 8, cursor: picked === null ? "pointer" : "default",
                fontFamily: T.display, fontSize: 15, color: T.ink,
                background: isCorrect ? "rgba(92,231,155,0.14)" : isWrongPick ? "rgba(255,122,133,0.14)" : T.panel,
                border: `1.5px solid ${isCorrect ? T.green : isWrongPick ? T.red : T.lineFaint}`,
                display: "flex", gap: 12, alignItems: "baseline",
                animation: isWrongPick && !prefersReducedMotion ? "bp-shake .35s" : "none",
              }}>
              <span style={{ fontFamily: T.mono, fontSize: 12, color: isCorrect ? T.green : isWrongPick ? T.red : T.cyan, flexShrink: 0 }}>
                {String.fromCharCode(65 + i)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="bp-fadein" style={{
          marginTop: 16, padding: "14px 16px", borderRadius: 8,
          background: picked === q.correct ? "rgba(92,231,155,0.08)" : "rgba(255,197,61,0.08)",
          border: `1px dashed ${picked === q.correct ? T.green : T.amber}`,
        }}>
          <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.14em", color: picked === q.correct ? T.green : T.amber, marginBottom: 6 }}>
            {picked === q.correct
              ? (awarded > 0 ? `✓ CORRECT · +${awarded} XP` : "✓ CORRECT · already mastered — no XP")
              : "✗ NOT QUITE — REMEMBER:"}
          </div>
          <div style={{ fontSize: 14, color: T.ink, lineHeight: 1.55 }}>{q.explain}</div>
          <button className="bp-btn bp-btn-primary" style={{ marginTop: 14 }} onClick={goNext}>
            {pos + 1 >= order.length ? "Show results" : "Next question →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ Flashcards ═══════════════ */
function Flashcards({ subject, topic, progress, addXP, markCardKnown, onExit }) {
  const known = (progress.topics[topicKey(subject.id, topic.id)] || {}).cards || {};
  const [deck, setDeck] = useState(() => shuffle(topic.cards.map((_, i) => i)));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionKnown, setSessionKnown] = useState(0);

  if (pos >= deck.length) {
    return (
      <div style={{ textAlign: "center", padding: "36px 12px" }}>
        <Confetti show={sessionKnown === deck.length} />
        <div style={{ fontFamily: T.display, fontSize: 38, fontWeight: 800, color: T.cyan }}>Deck complete!</div>
        <div style={{ color: T.faint, marginTop: 8 }}>{sessionKnown} of {deck.length} cards landed on the first try.</div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <button className="bp-btn bp-btn-primary" onClick={() => { setDeck(shuffle(topic.cards.map((_, i) => i))); setPos(0); setFlipped(false); setSessionKnown(0); }}>Reshuffle</button>
          <button className="bp-btn" onClick={onExit}>Back to module</button>
        </div>
      </div>
    );
  }

  const ci = deck[pos];
  const card = topic.cards[ci];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ fontFamily: T.mono, fontSize: 12, color: T.faint }}>Card {pos + 1} / {deck.length}</span>
        <Stamp color={known[ci] ? T.green : T.cyan}>{known[ci] ? "already mastered" : "new"}</Stamp>
      </div>

      <div className="bp-cardwrap" onClick={() => setFlipped(f => !f)} role="button" tabIndex={0}
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped(f => !f); } }}
        aria-label={flipped ? "Card shows the answer — click to flip back" : "Card shows the prompt — click to flip"}>
        <div className={`bp-card ${flipped ? "bp-flipped" : ""}`}>
          <div className="bp-face bp-front">
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: "0.16em", color: T.cyan, marginBottom: 14 }}>TERM / PROMPT — TAP TO FLIP</div>
            <div style={{ fontFamily: T.display, fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>{card.front}</div>
          </div>
          <div className="bp-face bp-back">
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: "0.16em", color: T.amber, marginBottom: 14 }}>ANSWER</div>
            <div style={{ fontSize: 14.5, lineHeight: 1.6 }}>{card.back}</div>
          </div>
        </div>
      </div>

      {flipped ? (
        <div className="bp-fadein" style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
          <button className="bp-btn" style={{ borderColor: T.red, color: T.red }}
            onClick={() => { setDeck(d => [...d, ci]); setFlipped(false); setPos(p => p + 1); }}>
            ↻ Review again
          </button>
          <button className="bp-btn" style={{ borderColor: T.green, color: T.green }}
            onClick={() => { if (!known[ci]) { addXP(5); markCardKnown(ci); } setSessionKnown(s => s + 1); setFlipped(false); setPos(p => p + 1); }}>
            ✓ Knew it{!known[ci] && " (+5 XP)"}
          </button>
        </div>
      ) : (
        <div style={{ textAlign: "center", marginTop: 16, color: T.faint, fontFamily: T.mono, fontSize: 12 }}>Tap the card to flip it</div>
      )}
    </div>
  );
}

/* ═══════════════ Match game ═══════════════ */
function MatchGame({ subject, topic, progress, addXP, markMatchDone, onExit }) {
  const pairs = topic.pairs;
  const [lefts] = useState(() => shuffle(pairs.map((_, i) => i)));
  const [rights] = useState(() => shuffle(pairs.map((_, i) => i)));
  const [selL, setSelL] = useState(null);
  const [selR, setSelR] = useState(null);
  const [solved, setSolved] = useState({});
  const [wrongFlash, setWrongFlash] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const doneBefore = (progress.topics[topicKey(subject.id, topic.id)] || {}).match;
  const allSolved = Object.keys(solved).length === pairs.length;

  useEffect(() => {
    if (selL !== null && selR !== null) {
      setAttempts(a => a + 1);
      if (selL === selR) {
        setSolved(s => ({ ...s, [selL]: true }));
        setSelL(null); setSelR(null);
      } else {
        setWrongFlash([selL, selR]);
        const t = setTimeout(() => { setWrongFlash(null); setSelL(null); setSelR(null); }, 550);
        return () => clearTimeout(t);
      }
    }
  }, [selL, selR]);

  useEffect(() => {
    if (allSolved && !doneBefore) { addXP(30, "Match complete!"); markMatchDone(); }
  }, [allSolved]); // eslint-disable-line

  if (allSolved) {
    const perfect = attempts === pairs.length;
    return (
      <div style={{ textAlign: "center", padding: "36px 12px" }}>
        <Confetti show={true} />
        <div style={{ fontFamily: T.display, fontSize: 38, fontWeight: 800, color: T.green }}>All pairs connected!</div>
        <div style={{ color: T.faint, marginTop: 8 }}>
          {perfect ? "Flawless — engineering precision. 📐" : `${attempts} attempts for ${pairs.length} pairs.`}
        </div>
        <button className="bp-btn bp-btn-primary" style={{ marginTop: 22 }} onClick={onExit}>Back to module</button>
      </div>
    );
  }

  const chip = (side, i, label) => {
    const isSel = (side === "l" ? selL : selR) === i;
    const isSolved = solved[i];
    const isWrong = wrongFlash && ((side === "l" && wrongFlash[0] === i) || (side === "r" && wrongFlash[1] === i));
    return (
      <button key={side + i} disabled={isSolved}
        onClick={() => side === "l" ? setSelL(i) : setSelR(i)}
        className="bp-option"
        style={{
          padding: "11px 13px", borderRadius: 8, textAlign: "left", width: "100%",
          fontFamily: T.display, fontSize: 13.5, lineHeight: 1.3,
          color: isSolved ? T.green : T.ink, cursor: isSolved ? "default" : "pointer",
          background: isSolved ? "rgba(92,231,155,0.10)" : isSel ? "rgba(255,197,61,0.14)" : T.panel,
          border: `1.5px solid ${isSolved ? T.green : isWrong ? T.red : isSel ? T.amber : T.lineFaint}`,
          opacity: isSolved ? 0.75 : 1,
          animation: isWrong && !prefersReducedMotion ? "bp-shake .35s" : "none",
        }}>
        {isSolved ? "✓ " : ""}{label}
      </button>
    );
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ fontFamily: T.mono, fontSize: 12, color: T.faint }}>Match term ↔ meaning</span>
        <Stamp color={T.amber}>{Object.keys(solved).length}/{pairs.length} pairs</Stamp>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          {lefts.map(i => chip("l", i, pairs[i].l))}
        </div>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          {rights.map(i => chip("r", i, pairs[i].r))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════ Sequence / Order mode (new game) ═══════════════
   Rebuild a process in the right order — great for pipelines, protocols
   and lifecycles that the exam loves (RE stages, 2PC, gRPC, CI/CD …). */
function OrderGame({ subject, topic, progress, addXP, markOrderDone, onExit }) {
  const challenges = topic.order || [];
  const masteredRef = useRef(null);
  if (masteredRef.current === null) masteredRef.current = { ...((progress.topics[topicKey(subject.id, topic.id)] || {}).order || {}) };
  const mastered = masteredRef.current;
  const [pos, setPos] = useState(0);
  const [placed, setPlaced] = useState([]);       // original step indices, in the order the user tapped
  const [checked, setChecked] = useState(null);   // null | "correct" | "wrong"
  const [awarded, setAwarded] = useState(0);
  const [score, setScore] = useState(0);

  const finished = pos >= challenges.length;
  const ch = finished ? null : challenges[pos];
  const n = ch ? ch.steps.length : 0;
  // Stable shuffle per challenge (reshuffles only when pos changes)
  const shuffledIdx = useMemo(() => (ch ? shuffle(ch.steps.map((_, i) => i)) : []), [pos]); // eslint-disable-line
  const available = shuffledIdx.filter(i => !placed.includes(i));

  const place = (i) => {
    if (checked) return;
    const next = [...placed, i];
    setPlaced(next);
    if (next.length === n) {
      const correct = next.every((idx, k) => idx === k);
      setChecked(correct ? "correct" : "wrong");
      if (correct) {
        setScore(s => s + 1);
        if (!mastered[pos]) { addXP(12, "Sequence solved!"); markOrderDone(pos); mastered[pos] = true; setAwarded(12); }
        else setAwarded(0);
      }
    }
  };
  const removeChip = (i) => { if (!checked) setPlaced(placed.filter(x => x !== i)); };
  const tryAgain = () => { setPlaced([]); setChecked(null); setAwarded(0); };
  const next = () => { setPlaced([]); setChecked(null); setAwarded(0); setPos(p => p + 1); };

  if (finished) {
    const pct = challenges.length ? Math.round((score / challenges.length) * 100) : 0;
    return (
      <div style={{ textAlign: "center", padding: "36px 12px" }}>
        <Confetti show={pct >= 80} />
        <div style={{ fontFamily: T.mono, fontSize: 12, color: T.cyan, letterSpacing: "0.15em" }}>SEQUENCE REPORT · {topic.code}</div>
        <div style={{ fontFamily: T.display, fontSize: 52, fontWeight: 800, margin: "10px 0", color: pct >= 80 ? T.green : pct >= 50 ? T.amber : T.red }}>
          {score}/{challenges.length}
        </div>
        <div style={{ color: T.faint, marginBottom: 8 }}>
          {pct >= 80 ? "You've internalised the order of things. 🔢" : "Replay to lock the sequences into memory."}
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <button className="bp-btn bp-btn-primary" onClick={() => { setPos(0); setScore(0); tryAgain(); }}>Replay</button>
          <button className="bp-btn" onClick={onExit}>Back to module</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: T.mono, fontSize: 12, color: T.faint }}>Sequence {pos + 1} / {challenges.length}</span>
        <Stamp color={T.amber}>{score} solved</Stamp>
      </div>
      <ProgressRule value={(pos / challenges.length) * 100} color={T.cyan} height={4} />

      <div style={{ fontFamily: T.display, fontSize: 17.5, fontWeight: 700, margin: "20px 0 4px", lineHeight: 1.35 }}>{ch.prompt}</div>
      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.faint, marginBottom: 12 }}>Tap the steps in the correct order — tap a placed step to take it back.</div>

      {/* Your sequence */}
      <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
        {placed.map((idx, k) => {
          const ok = checked && idx === k;
          const bad = checked === "wrong" && idx !== k;
          return (
            <button key={idx} onClick={() => removeChip(idx)} className="bp-option" disabled={!!checked}
              style={{
                display: "flex", gap: 12, alignItems: "center", textAlign: "left", padding: "11px 14px", borderRadius: 8,
                cursor: checked ? "default" : "pointer", fontFamily: T.display, fontSize: 14.5, color: T.ink,
                background: ok ? "rgba(92,231,155,0.12)" : bad ? "rgba(255,122,133,0.12)" : "rgba(255,197,61,0.10)",
                border: `1.5px solid ${ok ? T.green : bad ? T.red : T.amber}`,
              }}>
              <span style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 700, color: ok ? T.green : bad ? T.red : T.amber, minWidth: 18 }}>{k + 1}</span>
              <span>{ch.steps[idx]}</span>
              {checked && <span style={{ marginLeft: "auto", fontFamily: T.mono, fontSize: 12, color: ok ? T.green : T.red }}>{ok ? "✓" : "✗"}</span>}
            </button>
          );
        })}
        {Array.from({ length: n - placed.length }, (_, k) => (
          <div key={"slot" + k} style={{ padding: "11px 14px", borderRadius: 8, border: `1.5px dashed ${T.lineFaint}`, color: T.faint, fontFamily: T.mono, fontSize: 12 }}>
            {placed.length + k + 1}. …
          </div>
        ))}
      </div>

      {/* Available steps */}
      {!checked && available.length > 0 && (
        <>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, letterSpacing: "0.12em", color: T.faint, marginBottom: 8 }}>AVAILABLE STEPS</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {available.map(i => (
              <button key={i} onClick={() => place(i)} className="bp-option"
                style={{ padding: "10px 14px", borderRadius: 8, cursor: "pointer", fontFamily: T.display, fontSize: 14, color: T.ink, background: T.panel, border: `1.5px solid ${T.lineFaint}` }}>
                {ch.steps[i]}
              </button>
            ))}
          </div>
        </>
      )}

      {checked && (
        <div className="bp-fadein" style={{
          marginTop: 4, padding: "14px 16px", borderRadius: 8,
          background: checked === "correct" ? "rgba(92,231,155,0.08)" : "rgba(255,197,61,0.08)",
          border: `1px dashed ${checked === "correct" ? T.green : T.amber}`,
        }}>
          <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.14em", color: checked === "correct" ? T.green : T.amber, marginBottom: 6 }}>
            {checked === "correct"
              ? (awarded > 0 ? `✓ PERFECT ORDER · +${awarded} XP` : "✓ PERFECT ORDER · already mastered — no XP")
              : "✗ NOT QUITE — CORRECT ORDER:"}
          </div>
          {checked === "wrong" && (
            <ol style={{ margin: "0 0 8px", paddingLeft: 20, fontSize: 13.5, color: T.ink, lineHeight: 1.7 }}>
              {ch.steps.map((s, k) => <li key={k}>{s}</li>)}
            </ol>
          )}
          {ch.explain && <div style={{ fontSize: 13.5, color: T.ink, lineHeight: 1.55, marginBottom: 4 }}>{ch.explain}</div>}
          <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
            {checked === "wrong" && <button className="bp-btn" onClick={tryAgain}>↻ Try again</button>}
            <button className="bp-btn bp-btn-primary" onClick={next}>
              {pos + 1 >= challenges.length ? "Show results" : "Next sequence →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ Exam Sprint (cross-topic timed quiz) ═══════════════ */
const SPRINT_N = 12, SPRINT_SECONDS = 8 * 60;

function ExamSprint({ subject, progress, addXP, markQuizDoneFor, onExit }) {
  // Snapshot of which questions were already mastered (a mutable session ledger
  // in a ref), so re-running the sprint never re-awards XP for solved questions.
  const masteredRef = useRef(null);
  if (masteredRef.current === null) {
    const m = {};
    subject.topics.forEach(t => { m[t.id] = { ...((progress.topics[topicKey(subject.id, t.id)] || {}).quiz || {}) }; });
    masteredRef.current = m;
  }
  const masteredStart = masteredRef.current;
  const [pool] = useState(() => {
    const all = [];
    subject.topics.forEach(t => t.quiz.forEach((q, qi) => all.push({ topicId: t.id, code: t.code, qi, q })));
    return shuffle(all).slice(0, SPRINT_N);
  });
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_SECONDS);
  const [timeUp, setTimeUp] = useState(false);

  const finished = timeUp || pos >= pool.length;

  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => setSecondsLeft(s => {
      if (s <= 1) { setTimeUp(true); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [finished]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(1, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  if (finished) {
    const answered = timeUp ? pos : pool.length;
    const pct = answered ? Math.round((score / pool.length) * 100) : 0;
    return (
      <div style={{ textAlign: "center", padding: "36px 12px" }}>
        <Confetti show={pct >= 50} />
        <div style={{ fontFamily: T.mono, fontSize: 12, color: T.cyan, letterSpacing: "0.15em" }}>
          EXAM SPRINT REPORT {timeUp && "· ⏱ TIME UP"}
        </div>
        <div style={{ fontFamily: T.display, fontSize: 52, fontWeight: 800, margin: "10px 0", color: pct >= 50 ? T.green : T.red }}>
          {score}/{pool.length}
        </div>
        <div style={{ color: T.faint, maxWidth: 460, margin: "0 auto 8px", lineHeight: 1.5 }}>
          {pct >= 50
            ? "Above the 50% line — in the real exam that's a pass (4.0 or better). 🎯"
            : "Below the 50% pass line — check which modules the misses came from and read their briefings."}
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <button className="bp-btn" onClick={onExit}>Back to system map</button>
        </div>
      </div>
    );
  }

  const { code, topicId, qi, q } = pool[pos];

  const pick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) {
      setScore(s => s + 1);
      if (!(masteredStart[topicId] && masteredStart[topicId][qi])) {
        addXP(8);
        markQuizDoneFor(topicId, qi);
        if (masteredStart[topicId]) masteredStart[topicId][qi] = true;
      }
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: T.mono, fontSize: 12, color: T.faint }}>Q {pos + 1}/{pool.length} · from {code}</span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Stamp color={secondsLeft < 60 ? T.red : T.cyan}>⏱ {mm}:{ss}</Stamp>
          <Stamp color={T.amber}>{score} correct</Stamp>
        </div>
      </div>
      <ProgressRule value={(secondsLeft / SPRINT_SECONDS) * 100} color={secondsLeft < 60 ? T.red : T.cyan} height={4} />

      <div style={{ fontFamily: T.display, fontSize: 18.5, fontWeight: 700, margin: "22px 0 6px", lineHeight: 1.35 }}>{q.q}</div>
      {q.code && (
        <pre style={{
          fontFamily: T.mono, fontSize: 13, background: T.bgDeep, border: `1px solid ${T.lineFaint}`,
          borderRadius: 8, padding: "12px 14px", overflowX: "auto", color: T.cyan, margin: "10px 0 4px",
        }}>{q.code}</pre>
      )}

      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {q.options.map((opt, i) => {
          const isCorrect = picked !== null && i === q.correct;
          const isWrongPick = picked === i && i !== q.correct;
          return (
            <button key={i} onClick={() => pick(i)} className="bp-option"
              style={{
                textAlign: "left", padding: "12px 16px", borderRadius: 8, cursor: picked === null ? "pointer" : "default",
                fontFamily: T.display, fontSize: 15, color: T.ink,
                background: isCorrect ? "rgba(92,231,155,0.14)" : isWrongPick ? "rgba(255,122,133,0.14)" : T.panel,
                border: `1.5px solid ${isCorrect ? T.green : isWrongPick ? T.red : T.lineFaint}`,
                display: "flex", gap: 12, alignItems: "baseline",
                animation: isWrongPick && !prefersReducedMotion ? "bp-shake .35s" : "none",
              }}>
              <span style={{ fontFamily: T.mono, fontSize: 12, color: isCorrect ? T.green : isWrongPick ? T.red : T.cyan, flexShrink: 0 }}>
                {String.fromCharCode(65 + i)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="bp-fadein" style={{
          marginTop: 16, padding: "12px 16px", borderRadius: 8,
          background: picked === q.correct ? "rgba(92,231,155,0.08)" : "rgba(255,197,61,0.08)",
          border: `1px dashed ${picked === q.correct ? T.green : T.amber}`,
        }}>
          <div style={{ fontSize: 13.5, color: T.ink, lineHeight: 1.5 }}>{q.explain}</div>
          <button className="bp-btn bp-btn-primary" style={{ marginTop: 12 }}
            onClick={() => { setPicked(null); setPos(p => p + 1); }}>
            {pos + 1 >= pool.length ? "Show results" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ Glossary screen (searchable database) ═══════════════ */
function GlossaryScreen({ subject }) {
  const [query, setQuery] = useState("");
  const [topicFilter, setTopicFilter] = useState(null);
  const codes = useMemo(() => [...new Set((subject.glossary || []).map(g => g[1]))], [subject]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (subject.glossary || [])
      .filter(([t, topic, d]) =>
        (!topicFilter || topic === topicFilter) &&
        (!q || t.toLowerCase().includes(q) || d.toLowerCase().includes(q)))
      .sort((a, b) => a[0].localeCompare(b[0]));
  }, [subject, query, topicFilter]);

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.2em", color: T.cyan }}>PARTS CATALOGUE</div>
        <h2 style={{ fontFamily: T.display, fontWeight: 900, fontSize: 30, margin: "8px 0 4px" }}>Term database</h2>
        <p style={{ color: T.faint, fontSize: 13.5 }}>{(subject.glossary || []).length} terms from all lectures — searchable by name or definition.</p>
      </div>

      <input
        type="search"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search terms… e.g. 'semaphore', 'saga', 'hermetic'"
        aria-label="Search glossary"
        style={{
          width: "100%", padding: "13px 16px", borderRadius: 10, fontSize: 15,
          fontFamily: T.display, color: T.ink, background: T.bgDeep,
          border: `1.5px solid ${T.line}`, outline: "none", marginBottom: 12, boxSizing: "border-box",
        }}
      />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
        <button className="bp-chip" onClick={() => setTopicFilter(null)}
          style={{ background: !topicFilter ? T.amber : "transparent", color: !topicFilter ? T.bgDeep : T.faint, borderColor: !topicFilter ? T.amber : T.lineFaint }}>
          all
        </button>
        {codes.map(c => (
          <button key={c} className="bp-chip" onClick={() => setTopicFilter(f => f === c ? null : c)}
            style={{ background: topicFilter === c ? T.amber : "transparent", color: topicFilter === c ? T.bgDeep : T.faint, borderColor: topicFilter === c ? T.amber : T.lineFaint }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.faint, marginBottom: 10 }}>{results.length} result{results.length === 1 ? "" : "s"}</div>
      <div style={{ display: "grid", gap: 8 }}>
        {results.map(([t, topic, d]) => (
          <div key={t} style={{
            background: T.panel, border: `1px solid ${T.lineFaint}`, borderRadius: 8,
            padding: "12px 16px", display: "flex", gap: 14, alignItems: "baseline",
          }}>
            <span style={{ fontFamily: T.mono, fontSize: 10, color: T.amber, flexShrink: 0, width: 30 }}>{topic}</span>
            <span>
              <span style={{ fontFamily: T.display, fontWeight: 800, fontSize: 14.5, display: "block", marginBottom: 2 }}>{t}</span>
              <span style={{ fontSize: 13.5, color: T.faint, lineHeight: 1.55 }}>{d}</span>
            </span>
          </div>
        ))}
        {results.length === 0 && (
          <div style={{ textAlign: "center", color: T.faint, padding: 30, fontFamily: T.mono, fontSize: 13 }}>
            No term found — try a shorter search.
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════ Topic hub (4 modes) ═══════════════ */
function TopicView({ subject, topic, progress, setMode }) {
  const p = progress.topics[topicKey(subject.id, topic.id)] || {};
  const quizDone = Object.keys(p.quiz || {}).length;
  const cardsDone = Object.keys(p.cards || {}).length;
  const orderDone = Object.keys(p.order || {}).length;
  const orderTotal = (topic.order || []).length;
  const modes = [
    { id: "learn", icon: "▣", title: "Learn", sub: p.read ? "Briefing read" : `${topic.lesson.length} sections of briefing`, note: "+15 XP for reading", done: !!p.read },
    { id: "quiz", icon: "◈", title: "Quiz", sub: `${quizDone}/${topic.quiz.length} questions mastered`, note: "+10 XP per correct · streak bonus", done: quizDone >= topic.quiz.length },
    { id: "cards", icon: "▤", title: "Flashcards", sub: `${cardsDone}/${topic.cards.length} cards mastered`, note: "+5 XP per known card", done: cardsDone >= topic.cards.length },
    ...(orderTotal > 0 ? [{ id: "order", icon: "⇅", title: "Sequence", sub: `${orderDone}/${orderTotal} sequences solved`, note: "+12 XP per sequence", done: orderDone >= orderTotal }] : []),
    { id: "match", icon: "⇄", title: "Match", sub: p.match ? "Completed" : `${topic.pairs.length} pairs to connect`, note: "+30 XP for solving", done: !!p.match },
  ];
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {modes.map(m => (
        <button key={m.id} onClick={() => setMode(m.id)} className="bp-option"
          style={{
            display: "flex", alignItems: "center", gap: 18, padding: "17px 20px", borderRadius: 10,
            background: T.panel, border: `1.5px solid ${m.done ? T.green : T.lineFaint}`,
            color: T.ink, cursor: "pointer", textAlign: "left",
          }}>
          <span style={{ fontFamily: T.mono, fontSize: 24, color: m.done ? T.green : T.cyan, width: 34, textAlign: "center" }}>{m.done ? "✓" : m.icon}</span>
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", fontFamily: T.display, fontWeight: 800, fontSize: 17 }}>{m.title}</span>
            <span style={{ display: "block", fontSize: 13, color: T.faint, marginTop: 2 }}>{m.sub}</span>
          </span>
          <span className="bp-hide-sm" style={{ fontFamily: T.mono, fontSize: 11, color: T.amber, textAlign: "right" }}>{m.note}</span>
        </button>
      ))}
    </div>
  );
}

/* ═══════════════ Add-subject blueprint modal ═══════════════ */
function AddSubjectModal({ onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(6,16,36,0.8)", zIndex: 70, display: "grid", placeItems: "center", padding: 16 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: 640, width: "100%", background: T.panelSolid, border: `1.5px solid ${T.line}`,
        borderRadius: 12, padding: "26px 28px", color: T.ink, maxHeight: "84vh", overflowY: "auto",
      }}>
        <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.15em", color: T.cyan }}>CONSTRUCTION MANUAL</div>
        <h3 style={{ fontFamily: T.display, fontSize: 24, fontWeight: 800, margin: "8px 0 12px" }}>Add a new subject</h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: T.faint }}>
          This workshop is data-driven: a subject is just one object in the <code style={{ fontFamily: T.mono, color: T.amber }}>SUBJECTS</code> array
          at the top of the code. Copy the EIST object, swap the content — done. The map, lessons, tooltips, glossary, all game modes,
          XP and progress work automatically.
        </p>
        <pre style={{ fontFamily: T.mono, fontSize: 12, background: T.bgDeep, border: `1px solid ${T.lineFaint}`, borderRadius: 8, padding: 14, overflowX: "auto", color: T.cyan, lineHeight: 1.6 }}>
{`{
  id: "analysis", name: "Calculus for CS",
  short: "MA0902", examDate: "2026-08-10",
  topics: [{
    id: "t1", code: "K01", title: "Sequences & Limits",
    x: 60, y: 34,                  // position on the map
    lesson: [{ h: "Heading",
      body: ["Text with [[glossary term]] markers"] }],
    quiz:  [{ q, options[4], correct, explain, code? }],
    cards: [{ front, back }],
    pairs: [{ l, r }],
  }],
  glossary: [["Term", "K01", "Definition…"]],
  edges: [["t1","t2"]],            // dashed map connections
}`}
        </pre>
        <button className="bp-btn bp-btn-primary" style={{ marginTop: 16 }} onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

if (typeof window !== "undefined" && !window.storage) {
  const mem = {};
  window.storage = {
    get: async (k) => (k in mem ? { key: k, value: mem[k] } : null),
    set: async (k, v) => { mem[k] = v; return { key: k, value: v }; },
  };
}

/* ═══════════════ Main app ═══════════════ */
export default function App() {
  const [subjectId, setSubjectId] = useState(SUBJECTS[0].id);
  const subject = SUBJECTS.find(s => s.id === subjectId);
  const glossMap = useMemo(() => buildGlossMap(subject), [subject]);
  const [progress, setProgress] = useState(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [screen, setScreen] = useState("home"); // home | topic | glossary | sprint | cheatsheet
  const [topic, setTopic] = useState(null);
  const [mode, setMode] = useState(null);       // null | learn | quiz | cards | match
  const [toasts, setToasts] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const toastId = useRef(0);

  useEffect(() => {
    let alive = true;
    loadProgress().then(p => { if (alive) { if (p) setProgress(p); setLoaded(true); } });
    return () => { alive = false; };
  }, []);
  useEffect(() => { if (loaded) saveProgress(progress); }, [progress, loaded]);

  const addXP = useCallback((xp, label) => {
    setProgress(p => ({ ...p, xp: p.xp + xp }));
    const id = ++toastId.current;
    setToasts(t => [...t, { id, xp, label }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 1800);
  }, []);

  const updateTopic = useCallback((tid, fn) => setProgress(p => {
    const k = topicKey(subject.id, tid);
    const cur = p.topics[k] || { quiz: {}, cards: {}, order: {}, match: false, read: false };
    return { ...p, topics: { ...p.topics, [k]: fn(cur) } };
  }), [subject.id]);

  const level = Math.floor(progress.xp / 150) + 1;
  const lvlProgress = ((progress.xp % 150) / 150) * 100;
  const levelNames = ["Intern", "Junior Dev", "Dev", "Senior Dev", "Staff Engineer", "Architect", "Distinguished", "CTO material", "Exam Legend"];
  const levelName = levelNames[Math.min(level - 1, levelNames.length - 1)];

  const daysLeft = useMemo(() => Math.ceil((new Date(subject.examDate) - new Date()) / 86400000), [subject]);

  const totalMastery = useMemo(() => {
    let done = 0, total = 0;
    subject.topics.forEach(t => {
      const p = progress.topics[topicKey(subject.id, t.id)] || {};
      total += t.quiz.length + t.cards.length + (t.order || []).length + 2;
      done += Object.keys(p.quiz || {}).length + Object.keys(p.cards || {}).length + Object.keys(p.order || {}).length + (p.match ? 1 : 0) + (p.read ? 1 : 0);
    });
    return total ? Math.round((done / total) * 100) : 0;
  }, [progress, subject]);

  const totalQuestions = useMemo(() => subject.topics.reduce((n, t) => n + t.quiz.length, 0), [subject]);

  const openTopic = (t) => { setTopic(t); setScreen("topic"); setMode(null); };
  const goHome = () => { setScreen("home"); setTopic(null); setMode(null); };

  const navBtn = (id, label) => (
    <button className="bp-btn" onClick={() => { setScreen(id); setTopic(null); setMode(null); }}
      style={screen === id ? { background: "rgba(151,196,255,0.14)" } : undefined}>
      {label}
    </button>
  );

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.ink, fontFamily: T.display }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .bp-grid-bg {
          background-image:
            linear-gradient(rgba(151,196,255,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(151,196,255,0.055) 1px, transparent 1px),
            linear-gradient(rgba(151,196,255,0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(151,196,255,0.028) 1px, transparent 1px);
          background-size: 120px 120px, 120px 120px, 24px 24px, 24px 24px;
        }
        .bp-btn {
          font-family: ${T.mono}; font-size: 13px; letter-spacing: 0.06em;
          background: transparent; color: ${T.cyan}; border: 1.5px solid ${T.line};
          padding: 9px 16px; border-radius: 8px; cursor: pointer;
          transition: transform .12s ease, background .12s ease;
        }
        .bp-btn:hover { background: rgba(151,196,255,0.10); transform: translateY(-1px); }
        .bp-btn-primary { background: ${T.amber}; color: ${T.bgDeep}; border-color: ${T.amber}; font-weight: 700; }
        .bp-btn-primary:hover { background: #ffd35f; }
        .bp-chip {
          font-family: ${T.mono}; font-size: 11px; letter-spacing: 0.08em;
          border: 1px solid; border-radius: 99px; padding: 5px 12px; cursor: pointer; transition: all .12s ease;
        }
        .bp-btn:focus-visible, .bp-option:focus-visible, .bp-node:focus-visible, .bp-cardwrap:focus-visible, .bp-term:focus-visible, .bp-chip:focus-visible {
          outline: 2px solid ${T.amber}; outline-offset: 2px;
        }
        .bp-option { transition: border-color .12s ease, background .12s ease, transform .12s ease; }
        .bp-option:hover:not(:disabled) { transform: translateY(-1px); }
        .bp-node { transition: transform .15s ease, box-shadow .15s ease; opacity: 0; animation: bp-rise .5s cubic-bezier(.22,1,.36,1) forwards; }
        .bp-node:hover { transform: translateY(-3px); box-shadow: 0 10px 26px rgba(0,0,0,.35); }
        @keyframes bp-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .bp-fadein { animation: bp-rise .35s ease forwards; }
        @keyframes bp-shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .bp-toast { animation: bp-toast 1.8s ease forwards; }
        @keyframes bp-toast { 0% { opacity: 0; transform: translateY(-8px); } 12% { opacity: 1; transform: none; } 80% { opacity: 1; } 100% { opacity: 0; transform: translateY(-10px); } }
        .bp-confetti { position: absolute; top: -16px; border-radius: 2px; animation-name: bp-fall; animation-timing-function: linear; animation-fill-mode: forwards; }
        @keyframes bp-fall { to { transform: translateY(110vh) rotate(560deg); opacity: 0.7; } }
        .bp-cardwrap { perspective: 1200px; cursor: pointer; max-width: 640px; margin: 0 auto; }
        .bp-card { position: relative; width: 100%; min-height: 260px; transition: transform .55s cubic-bezier(.4,.1,.2,1); transform-style: preserve-3d; }
        .bp-flipped { transform: rotateY(180deg); }
        .bp-face {
          position: absolute; inset: 0; backface-visibility: hidden; border-radius: 12px;
          padding: 26px 30px; display: flex; flex-direction: column; justify-content: center;
          border: 1.5px solid ${T.line}; overflow-y: auto;
        }
        .bp-front { background: linear-gradient(155deg, #16386E, #102B57); }
        .bp-back { background: linear-gradient(155deg, #1A2F55, #0F2547); transform: rotateY(180deg); border-color: ${T.amber}; }
        @media (prefers-reduced-motion: reduce) {
          .bp-card { transition: none; } .bp-node { animation: none; opacity: 1; }
          .bp-fadein, .bp-toast { animation: none; opacity: 1; }
        }
        .bp-scroll::-webkit-scrollbar { height: 8px; }
        .bp-scroll::-webkit-scrollbar-thumb { background: ${T.line}; border-radius: 99px; }
        @media (max-width: 560px) { .bp-hide-sm { display: none !important; } }
      `}</style>

      <XPToast toasts={toasts} />
      {showAdd && <AddSubjectModal onClose={() => setShowAdd(false)} />}

      {/* Header */}
      <header style={{
        borderBottom: `1.5px solid ${T.lineFaint}`, padding: "12px 20px",
        display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
        position: "sticky", top: 0, background: "rgba(14,42,84,0.92)", backdropFilter: "blur(8px)", zIndex: 40,
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, cursor: "pointer" }} onClick={goHome}>
          <span style={{ fontFamily: T.display, fontWeight: 900, fontSize: 21, letterSpacing: "-0.01em" }}>
            BLAU<span style={{ color: T.amber }}>PAUSE</span>
          </span>
          <span className="bp-hide-sm" style={{ fontFamily: T.mono, fontSize: 10, color: T.faint, letterSpacing: "0.14em" }}>STUDY WORKSHOP</span>
        </div>

        <select value={subjectId} onChange={e => e.target.value === "__add" ? setShowAdd(true) : setSubjectId(e.target.value)}
          aria-label="Choose subject"
          style={{
            fontFamily: T.mono, fontSize: 12, background: T.bgDeep, color: T.cyan,
            border: `1.5px solid ${T.lineFaint}`, borderRadius: 6, padding: "7px 10px", cursor: "pointer", maxWidth: 190,
          }}>
          {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.short} — {s.name}</option>)}
          <option value="__add">＋ Add subject …</option>
        </select>

        {navBtn("glossary", "Glossary")}
        <button className="bp-btn" onClick={() => { setScreen("cheatsheet"); setTopic(null); setMode(null); }}
          style={screen === "cheatsheet"
            ? { background: "rgba(255,197,61,0.16)", borderColor: T.amber, color: T.amber }
            : { borderColor: T.amber, color: T.amber }}>
          ⚑ Exam Cheatsheet
        </button>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          {daysLeft >= 0 && (
            <span style={{ fontFamily: T.mono, fontSize: 12, color: daysLeft <= 3 ? T.red : T.amber }}>
              ⏱ {daysLeft === 0 ? "EXAM TODAY!" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} to the exam`}
            </span>
          )}
          <div style={{ minWidth: 140 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: T.mono, fontSize: 10, color: T.faint, marginBottom: 3 }}>
              <span>LVL {level} · {levelName}</span><span>{progress.xp} XP</span>
            </div>
            <ProgressRule value={lvlProgress} color={T.amber} height={5} />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="bp-grid-bg" style={{ padding: "28px 20px 60px", minHeight: "calc(100vh - 70px)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          {screen === "home" && (
            <>
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.2em", color: T.cyan }}>
                  SYSTEM PLAN No. {subject.short} · REV. {new Date().getFullYear()}
                </div>
                <h1 style={{ fontFamily: T.display, fontWeight: 900, fontSize: "clamp(26px, 5vw, 40px)", margin: "10px 0 6px", lineHeight: 1.1 }}>
                  {subject.name}
                </h1>
                <p style={{ color: T.faint, fontSize: 14, maxWidth: 580, margin: "0 auto" }}>
                  Every module is a component of your exam system. Open a node, read the briefing,
                  master quiz, cards & match — until the whole plan glows green.
                </p>
                <div style={{ maxWidth: 380, margin: "18px auto 0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: T.mono, fontSize: 11, color: T.faint, marginBottom: 4 }}>
                    <span>TOTAL PROGRESS</span><span style={{ color: totalMastery >= 50 ? T.green : T.amber }}>{totalMastery}%{totalMastery >= 50 ? " · 4.0 zone reached 🎯" : ""}</span>
                  </div>
                  <ProgressRule value={totalMastery} color={totalMastery >= 50 ? T.green : T.amber} />
                </div>
              </div>

              {/* Exam sprint card */}
              <button onClick={() => setScreen("sprint")} className="bp-option"
                style={{
                  display: "flex", alignItems: "center", gap: 16, width: "100%", maxWidth: 640, margin: "0 auto 26px",
                  padding: "16px 22px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                  background: "linear-gradient(120deg, rgba(255,197,61,0.14), rgba(127,200,255,0.10))",
                  border: `1.5px solid ${T.amber}`, color: T.ink,
                }}>
                <span style={{ fontSize: 26 }}>⚡</span>
                <span style={{ flex: 1 }}>
                  <span style={{ display: "block", fontFamily: T.display, fontWeight: 800, fontSize: 17 }}>Exam Sprint</span>
                  <span style={{ display: "block", fontSize: 13, color: T.faint, marginTop: 2 }}>
                    {SPRINT_N} random questions from all modules · 8-minute timer · can you beat the 50% pass line?
                  </span>
                </span>
                <span className="bp-hide-sm" style={{ fontFamily: T.mono, fontSize: 11, color: T.amber }}>{totalQuestions} questions in the pool</span>
              </button>

              <SystemMap subject={subject} progress={progress} onOpen={openTopic} />
              <div style={{ textAlign: "center", marginTop: 10, fontFamily: T.mono, fontSize: 11, color: T.faint }}>
                — dashed lines = thematic dependencies from the lectures —
              </div>
            </>
          )}

          {screen === "glossary" && <GlossaryScreen subject={subject} />}

          {screen === "cheatsheet" && <CheatSheet />}

          {screen === "sprint" && (
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
                <button className="bp-btn" onClick={goHome}>← System plan</button>
                <Stamp color={T.amber}>⚡ EXAM SPRINT</Stamp>
              </div>
              <div style={{ background: "rgba(10,31,64,0.6)", border: `1.5px solid ${T.lineFaint}`, borderRadius: 14, padding: "24px 24px 28px" }}>
                <ExamSprint subject={subject} progress={progress} addXP={addXP}
                  markQuizDoneFor={(tid, qi) => updateTopic(tid, c => ({ ...c, quiz: { ...c.quiz, [qi]: true } }))}
                  onExit={goHome} />
              </div>
            </div>
          )}

          {screen === "topic" && topic && (
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
                <button className="bp-btn" onClick={() => mode ? setMode(null) : goHome()}>← {mode ? "Module" : "System plan"}</button>
                <Stamp>{topic.code}</Stamp>
                <h2 style={{ fontFamily: T.display, fontWeight: 800, fontSize: 21, margin: 0 }}>{topic.title}</h2>
                {mode && <Stamp color={T.amber}>{{ learn: "LEARN", quiz: "QUIZ", cards: "CARDS", order: "SEQUENCE", match: "MATCH" }[mode]}</Stamp>}
              </div>

              <div style={{ background: "rgba(10,31,64,0.6)", border: `1.5px solid ${T.lineFaint}`, borderRadius: 14, padding: "24px 24px 28px" }}>
                {!mode && <TopicView subject={subject} topic={topic} progress={progress} setMode={setMode} />}
                {mode === "learn" && (
                  <LessonView subject={subject} topic={topic} progress={progress} glossMap={glossMap} addXP={addXP}
                    markRead={() => updateTopic(topic.id, c => ({ ...c, read: true }))} />
                )}
                {mode === "quiz" && (
                  <Quiz subject={subject} topic={topic} progress={progress} addXP={addXP}
                    markQuizDone={(qi) => updateTopic(topic.id, c => ({ ...c, quiz: { ...c.quiz, [qi]: true } }))}
                    onExit={() => setMode(null)} />
                )}
                {mode === "cards" && (
                  <Flashcards subject={subject} topic={topic} progress={progress} addXP={addXP}
                    markCardKnown={(ci) => updateTopic(topic.id, c => ({ ...c, cards: { ...c.cards, [ci]: true } }))}
                    onExit={() => setMode(null)} />
                )}
                {mode === "order" && (
                  <OrderGame subject={subject} topic={topic} progress={progress} addXP={addXP}
                    markOrderDone={(oi) => updateTopic(topic.id, c => ({ ...c, order: { ...(c.order || {}), [oi]: true } }))}
                    onExit={() => setMode(null)} />
                )}
                {mode === "match" && (
                  <MatchGame subject={subject} topic={topic} progress={progress} addXP={addXP}
                    markMatchDone={() => updateTopic(topic.id, c => ({ ...c, match: true }))}
                    onExit={() => setMode(null)} />
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
