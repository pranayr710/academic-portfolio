import Reveal from '../components/Reveal';
import Icon from '../components/Icon';

const prs = (repo) => `https://github.com/${repo}/pulls?q=is%3Apr+is%3Amerged+author%3Apranayr710`;

const featuredProjects = [
    {
        title: "Open source: OpenCV, CCExtractor and Jenkins",
        description: "Contributor since September 2026. In OpenCV's core module I fixed functions that returned wrong or negative results on large values because of integer overflow. In CCExtractor, a C tool that extracts subtitles from broadcast video, I fixed memory-safety and cross-platform bugs. In the Jenkins git plugin, commit notifications that failed on jobs whose SCM could not be read.",
        impact: "28 pull requests merged after maintainer review: 12 in OpenCV, 12 in CCExtractor, 4 in Jenkins",
        tags: ["C", "C++", "Java", "Regression Testing", "Code Review", "Cross-platform"],
        link: prs('opencv/opencv'),
        links: [
            ['OpenCV (12)', prs('opencv/opencv')],
            ['CCExtractor (12)', prs('CCExtractor/ccextractor')],
            ['Jenkins git plugin (4)', prs('jenkinsci/git-plugin')],
        ],
        image: "work/opencv-pr.webp",
        imageAlt: "A merged OpenCV pull request fixing cv::sum() overflow",
        highlights: [
            "Fixed cv::sum(), cv::norm(), convertTo() and absdiff() wrapping or going negative on large values",
            "Every OpenCV fix shipped with regression tests and passed CI on Linux, Windows, macOS, Android, iOS and ARM",
            "CCExtractor: fixed large video frames (over 32 KB) being silently dropped, out-of-bounds reads on malformed packets, a crash, a memory leak and a Windows-only timestamp bug",
            "Jenkins git plugin: notifyCommit skips jobs whose SCMs cannot be read instead of failing, with tests"
        ]
    },
    {
        title: "ForgeVision: Inspection for Machined Bolts",
        description: "The inspection software from my internship at Nordic Tech Design, rebuilt as one repository with everyone's history kept: a C++ sub-pixel caliper engine that measures a bolt from a back-lit frame, self-supervised surface-defect detection, and a PASS / REVIEW / REJECT decision with a review band.",
        impact: "Length repeatability 0.004 mm (σ, 10 real frames, part moved ~100 px) · PatchCore 0.927 image AUROC on MVTec screw, CPU",
        tags: ["C++17", "OpenCV", "Eigen", "GoogleTest", "PyTorch", "Python"],
        link: "https://github.com/pranayr710/forgevision",
        highlights: [
            "Caliper windows located on the part from its silhouette: the spread across 10 real frames fell from 0.021 mm to 0.004 mm",
            "ERF edge fit vs parabolic peak, benchmarked on 8-bit synthetic edges: 0.003 px vs 0.011 px RMS noise-free",
            "PaDiM, PatchCore and a 3.7 MB PatchCore-Lite behind one fit / score interface, scored on image AUROC, pixel AUROC and AUPRO",
            "Absolute accuracy is not claimed yet: the mm/px scale still needs a gauge-block check",
            "With Pradhumna Rahatkar (bolt UI, pattern matching) and Himesh Reddy Konda (PatchCore detectors)"
        ]
    },
    {
        title: "ClassGraph: Classroom Engagement Analytics",
        description: "Turns a single fixed classroom camera into per-student engagement analytics: who each student is, what they are doing, where they are facing, and an attention score over 15-second windows, shown live on a web dashboard with an attendance sheet and a report for every session.",
        impact: "Nine-model perception chain · IDF1 / HOTA / MOTA tracking scorer · 785 automated tests",
        tags: ["Python", "FastAPI", "YOLO11", "PyTorch", "ByteTrack", "MediaPipe"],
        link: "https://github.com/pranayr710/cv",
        image: "work/classgraph-architecture.webp",
        imageAlt: "ClassGraph architecture: input, detect, per-person models, derive, attention, output",
        wide: true,
        highlights: [
            "YOLO11m detection with ByteTrack tracking; per-person face, pose, head-pose and expression models",
            "Identity resolver that never merges two people visible in the same frame",
            "Scene-layout reasoning to tell a lecture from group work without assuming where the teacher stands",
            "MOT-format export and an IDF1 / HOTA / MOTA scorer against hand-labelled video",
            "785 automated tests (pytest --co)"
        ]
    },
    {
        title: "SmartStore ERP: a Store That Cannot Oversell",
        description: "Spring Boot backend for store and warehouse operations. The original order code read the stock and wrote it back with no transaction, so 100 simultaneous orders for 10 units accepted 85, 67 and 100 in three runs. A concurrency test reproduces it; after the fix, 20 of 20 runs accept exactly 10.",
        impact: "Four reservation strategies benchmarked on one and two servers · the in-JVM lock oversells with two",
        tags: ["Java 21", "Spring Boot", "Spring Security", "JdbcTemplate", "MariaDB / MySQL", "JUnit 5"],
        link: "https://github.com/pranayr710/SmartStore-ERP",
        highlights: [
            "Atomic conditional UPDATE, SELECT … FOR UPDATE, optimistic versioning and synchronized, behind one interface",
            "Idempotent order creation with an Idempotency-Key header",
            "Role-based authorization with Spring Security, with tests",
            "Payments merged in without holding the stock row lock during the charge",
            "Concurrency tests and the benchmark run in CI"
        ]
    },
    {
        title: "MENTOR: Design-vs-Build Drift for Students",
        description: "An MCP app that compares what a student designed with what they actually built. The student draws their slice of a project in the Lumina canvas; MENTOR derives checkpoints from that plan, checks the code's real import graph against it, and explains the first place the build left the design, without writing the fix.",
        impact: "Deterministic drift detection from static analysis · benchmarked against dependency-cruiser and import-linter",
        tags: ["TypeScript", "MCP", "Tree-sitter", "Next.js", "JSON Schema"],
        link: "https://github.com/pranayr710/mentor",
        highlights: [
            "Every stage hands the next a versioned plain-JSON file: no shared types, no RPC, no database",
            "Structure check from a real import graph, exposed as an MCP tool and a CLI",
            "Lumina, the design canvas, began as Himesh Reddy Konda's project; my part was the component node and the plan export MENTOR reads"
        ]
    }
];

const otherProjects = [
    {
        title: "STM32 Robotic Arm: Gesture & Voice Control",
        description: "A 4-joint servo arm on an STM32, programmed in C at register level: a 1 kHz non-blocking control loop, interrupt-driven UART, an ultrasonic emergency stop and a link-loss failsafe. A host app adds hand-following, gesture and voice control, and can write a message on paper from eye-blink Morse code.",
        tags: ["Embedded C", "STM32", "PWM", "UART", "MediaPipe"],
        link: "https://github.com/pranayr710/robo_arm"
    },
    {
        title: "CloudShield: Network Attack Detection",
        description: "Machine-learning capstone (team of three): classifies network flows as normal or one of nine attacks, tested on machines held out from training. The tuned bagging model reached 92.2% accuracy and ROC-AUC 0.989 on 11,088 unseen flows.",
        tags: ["Python", "scikit-learn", "Pandas"],
        link: "https://github.com/pranayr710/CloudShield"
    },
    {
        title: "DamBurst: Dam-Break Flood Modelling",
        description: "Smart India Hackathon 2026 (NTRO problem 26161), team project: simulates a dam-break, routes the flood wave with an SPH near-field model and a 2D hydrodynamic far-field model on live open geodata, and exports hazard maps. I wrote 16 of the 18 commits.",
        tags: ["Python", "Hydrodynamics", "Geospatial", "SPH"],
        link: "https://github.com/GVR2007/SIH"
    },
    {
        title: "DayForge: Local-First Day Planner",
        description: "A React PWA merged with a Python focus daemon and a Chrome extension: browser and OS signals are classified locally and fed to the planner over an authenticated local WebSocket. Built with Sujith; private by default.",
        tags: ["React", "Python", "asyncio", "WebSockets", "Chrome Extension"],
        link: "https://github.com/pranayr710/dayforge"
    },
    {
        title: "C2PA Provenance + AI-Image Detection",
        description: "Research project: validates real C2PA manifests with the official library (who signed it, whether it was altered, whether it declares AI generation) next to a 4-CNN ensemble. Detection accuracy will be published once it is reproduced on a fixed test split.",
        tags: ["Python", "PyTorch", "C2PA"],
        link: "https://github.com/pranayr710/c2pa-ai-detector"
    }
];

const BASE = import.meta.env.BASE_URL;

const EngineeringProjects = () => (
    <div className="container">
        <Reveal className="px-head">
            <span className="kicker">Projects</span>
            <h1 className="section-title" style={{ marginTop: '10px' }}>Engineering projects</h1>
            <p className="section-subtitle">
                Open source, computer vision, backends and firmware. Every number here links to the code or the script that produced it.
            </p>
        </Reveal>

        <div className="px-grid">
            {featuredProjects.map((project, index) => (
                <Reveal key={project.title} className={`px-card${project.wide ? ' wide' : ''}`} delay={(index % 2) * 60}>
                    {project.image && (
                        <div className={`px-media${project.wide ? ' contain' : ''}`}>
                            <img src={`${BASE}${project.image}`} alt={project.imageAlt} loading="lazy" />
                        </div>
                    )}
                    <div className="px-body">
                        <div className="px-top">
                            <h2>{project.title}</h2>
                            <a href={project.link} target="_blank" rel="noopener noreferrer"
                                className="hx-icon-btn" style={{ width: '40px', height: '40px', fontSize: '1.05rem', flexShrink: 0 }}
                                aria-label={`${project.title} on GitHub`}>
                                <Icon name="github" />
                            </a>
                        </div>
                        <p>{project.description}</p>
                        <div className="px-impact">{project.impact}</div>
                        {project.links && (
                            <p className="px-links">
                                {project.links.map(([label, href], i) => (
                                    <span key={href}>{i > 0 && ' · '}<a href={href} target="_blank" rel="noopener noreferrer">{label}</a></span>
                                ))}
                            </p>
                        )}
                        <ul className="px-list">
                            {project.highlights.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                        <div className="px-tags">
                            {project.tags.map((tag) => <span key={tag} className="hx-tag">{tag}</span>)}
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>

        <Reveal className="hx-section-head" style={{ marginTop: '80px' }}>
            <div>
                <span className="kicker">More builds</span>
                <h2>Other projects</h2>
            </div>
        </Reveal>

        <div className="px-other" style={{ marginBottom: '80px' }}>
            {otherProjects.map((project, index) => (
                <Reveal key={project.title} className="px-mini" delay={index * 50}>
                    <div className="px-top">
                        <h3>{project.title}</h3>
                        <a href={project.link} target="_blank" rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`} style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>
                            <Icon name="github" />
                        </a>
                    </div>
                    <p>{project.description}</p>
                    <div className="px-tags">
                        {project.tags.map((tag) => <span key={tag} className="hx-tag">{tag}</span>)}
                    </div>
                </Reveal>
            ))}
        </div>
    </div>
);

export default EngineeringProjects;
