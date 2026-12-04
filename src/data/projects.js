export const siteUrl = "https://jordi-lopez.dev";
export const siteTitle = "Jordi Lopez | Firmware, Wearables & Edge AI";
const siteDescription =
  "Jordi Lopez builds embedded firmware and wearable prototypes. Explore INT8 fault-injection research, Owell’s scheduled valve controller, and PhysioRecovery for Garmin.";
export const headline =
  "I write ESP32 firmware and test how embedded ML fails.";
export const subline =
  "Firmware and applied algorithms for wearables and field devices. I build irrigation controls, model recovery from wearable data, and study how bit flips affect small neural networks.";

const github = "https://github.com/jangel19";

export const directLinks = [
  ["Resume", "/Jordi_Lopez_Resume.pdf"],
  ["GitHub", github],
  ["LinkedIn", "https://linkedin.com/in/jordi-lopez-cs"],
];

export const contactEmail = "jordi.lopez.eng@gmail.com";

export const faultResearch = {
  id: "fault-injection",
  title: "Fault-injection research",
  type: "Research",
  dates: "August 2026 – Present",
  roleLabel: "Undergraduate Researcher",
  summary:
    "Where do single-bit weight faults do the most damage in a tiny neural network?",
  approach:
    "All 44,000 single-bit weight-fault trials completed. I sampled all eight bit positions across 55 INT8 weight tensors, spanning the stem, all 18 inverted-residual blocks, and the classifier. I captured activations at 19 boundaries and classified how errors changed from their first affected boundary to the last one captured.",
  role: "Designed the injection pipeline and set the propagation thresholds before aggregation, under faculty supervision at the UMass Lowell HPC and embedded AI lab.",
  limitations:
    "The campaign tested one model (INT8 MCUNet) on 50 images, with 32 correct clean predictions.",
  takeaway:
    "On memory-constrained edge devices, these results suggest testing selective protection of early-layer sign bits first. Measure the impact on the target model and hardware before choosing what to protect.",
  tech: ["MCUNet", "INT8 quantization", "Fault injection"],
  github: `${github}/mcunet-fault-sensitivity`,
};

export const owell = {
  id: "owell",
  title: "Owell",
  status: "Prototype",
  statusTone: "active",
  roleLabel: "Co-founder",
  type: "Irrigation automation startup",
  dates: "June 2026 – Present",
  summary:
    "Four-valve irrigation controller with weekly programs that run locally on an ESP32-S3.",
  role: "I wrote the ESP32-S3 firmware, Go backend, and SwiftUI app. I own hardware testing. My co-founder designed the hardware.",
  architecture: [
    "SwiftUI client for sign-in, manual valve commands, program editing, and valve on/off status.",
    "Go backend relays valve commands, weekly programs, and valve status between the app and device over MQTT.",
    "ESP32-S3 switches four valve outputs, runs stored weekly programs, and reports valve on/off state.",
  ],
  details: [
    [
      "Offline scheduling",
      "The controller executes previously received weekly programs locally, including when the network is unavailable.",
    ],
    [
      "Validation",
      "All 60 registered firmware tests passed. The backend suite was run with Go’s race detector. End-to-end hardware validation is pending.",
    ],
    ["Source access", "Owell’s product code is kept in a private repository."],
  ],
  tech: ["ESP32-S3", "Go", "Postgres", "MQTT", "SwiftUI"],
};

const physioRecovery = {
  id: "physiorecovery",
  title: "PhysioRecovery",
  status: "Original design stopped · Later prototype in progress",
  statusTone: "active",
  image: {
    src: "/recovery.webp",
    alt: "Garmin Connect IQ simulator showing a recovery score of 75",
    width: 800,
    height: 986,
  },
  summary:
    "Garmin Connect IQ prototype with a recovery score weighted 50% HRV, 25% Body Battery, and 25% resting heart-rate deviation.",
  roleLabel: "Score design and Monkey C implementation",
  details: [
    [
      "What I validated",
      "I ran the scoring and app flow in the Connect IQ simulator against recorded test inputs, including days with missing data. The logic ran end to end in simulation. On-watch sensor quality and how closely the score tracks recovery remain unverified.",
    ],
    [
      "Why the design changed",
      "I stopped the original design because it needed Garmin’s overnight HRV Status, which the public SDK does not expose. A later prototype computes morning RMSSD from live beat intervals. It measures a different signal and still needs validation.",
    ],
  ],
  references: [
    [
      "Connect IQ SensorHistory documentation",
      "https://developer.garmin.com/connect-iq/api-docs/Toybox/SensorHistory.html",
    ],
    [
      "Garmin Health API access",
      "https://developer.garmin.com/gc-developer-program/enterprise/health-api/",
    ],
  ],
  tech: ["Monkey C", "Connect IQ", "Baseline normalization"],
  github: `${github}/recoveryMaxxing`,
};

export const featuredProjects = [faultResearch, owell, physioRecovery];

const vitaProject = {
  id: "vita-health",
  title: "VITA Health",
  status: "Prototype",
  roleLabel: "Firmware",
  summary:
    "Team-built ESP32 wearable prototype for step estimates and heart-rate readings over Bluetooth Low Energy.",
  approach:
    "On the ESP32, Arduino-based firmware sampled a pulse sensor for heart rate and used accelerometer data to estimate steps. The firmware packaged readings for Bluetooth Low Energy transmission.",
  role: "I wrote the firmware for sensor sampling and BLE transmission.",
  result:
    "The team demonstrated step estimation and heart-rate readings on the prototype.",
  tech: ["ESP32", "BLE", "C (Arduino)", "Accelerometer", "Pulse sensor"],
  github: `${github}/VITA`,
};

export const imuProject = {
  id: "imu-testbed",
  title: "BNO055 IMU board integration",
  dates: "Spring 2026",
  type: "Research",
  program: "CACT / RAMP · UMass Lowell · Team of three",
  roleLabel: "Undergraduate Research Assistant",
  summary:
    "I wired the board, wrote the I²C and TCP streaming code, and ran calibration for live yaw, pitch, and roll plots.",
  approach:
    "The BNO055 ran in its built-in NDOF sensor-fusion mode. The Radxa Zero 3 read yaw, pitch, and roll over I²C, subtracted each angle’s 200-sample rolling mean once the window filled, and streamed the corrected readings over TCP for live plots.",
  role: "I wired the board, wrote the I²C and TCP streaming code, and ran calibration. Two teammates performed the testing under faculty mentors.",
  result:
    "The calibration comparison used an iPhone running Sensor Logger as the reference. The poster’s separate heading-drift trace stays flat at the plotted resolution for about 37 seconds. Its motion trial also shows abrupt heading jumps and roll and pitch offsets, so the flat drift trace should not be generalized to motion.",
  tech: ["BNO055", "Radxa Zero 3", "I²C", "TCP", "Python"],
  github: `${github}/BNO055-IMU-Sensor-w-Radxa-Zero-3w-Integration-Guide`,
};

export const projectPath = (project) =>
  project.id === imuProject.id
    ? "/research/imu-testbed/"
    : `/projects/${project.id}/`;

export const selectedProjects = [
  imuProject,
  vitaProject,
  {
    id: "sleepmaxxing",
    title: "Sleepmaxxing",
    roleLabel: "Recovery scoring and ML pipeline",
    summary:
      "A local C++ tool that scores recovery and forecasts weekly changes in heart-rate variability (HRV) from wearable data.",
    role: "I built the local C++ pipeline that reads daily wearable CSVs, computes a 0–100 recovery score, and explains which inputs drove it. I also implemented the weekly HRV prediction pipeline.",
    approach:
      "I used Armadillo to prepare and standardize feature vectors, then trained an mlpack ridge regression model to predict the change in median HRV over the next seven days.",
    tech: ["C++", "mlpack", "Armadillo", "Ridge regression"],
    github: `${github}/sleepmaxxing`,
  },
  {
    id: "coal2core",
    title: "Coal2Core",
    roleLabel: "Site-suitability modeling",
    summary:
      "Ranking retiring U.S. coal plants as potential sites for small modular reactors.",
    role: "I built the site-suitability model and compared it with Elastic Net and polynomial Lasso. My teammates led the uncertainty analysis and map visualization.",
    approach:
      "I used support vector regression with a radial basis function kernel to score sites using factors such as seismic risk, population density, and proximity to cooling water. Nested cross-validation kept model tuning separate from evaluation.",
    result: "Our team earned Most Innovative Idea at the Tufts Datathon.",
    tech: [
      "Python",
      "scikit-learn",
      "pandas",
      "Support vector regression",
      "Nested cross-validation",
    ],
    github: `${github}/coal2core-ml-pipeline`,
  },
  {
    id: "securedrop",
    title: "SecureDrop",
    roleLabel: "Authentication and file transfer",
    summary:
      "A computer security course project for transferring files between clients over TCP.",
    role: "I implemented registration and login in Python, then rebuilt the file transfer layer in C++ with OpenSSL and integrated it into the team’s command-line interface.",
    approach:
      "The C++ client and server used TCP sockets and a custom binary protocol. I tested repeated transfers across Docker containers.",
    tech: ["C++", "Python", "OpenSSL", "TCP sockets", "Docker"],
    github: `${github}/SecureDrop`,
  },
  {
    id: "beforeyougo",
    title: "BeforeYouGo",
    roleLabel: "iOS development and HealthKit integration",
    summary:
      "An iOS app for reviewing Apple Health data and preparing for appointments.",
    role: "I built the SwiftUI app structure and navigation, integrated Apple Health through HealthKit, and worked on syncing data to our team’s backend.",
    approach:
      "The iOS client requested HealthKit permissions, read metrics such as heart rate, steps, and sleep, and showed them in the app.",
    result: "Our team placed third at Vital Hacks 2026.",
    tech: ["Swift", "SwiftUI", "HealthKit", "URLSession"],
    github: `${github}/beforeyougo`,
  },
];

export const pages = [
  { path: "/", title: siteTitle, description: siteDescription },
  ...[...featuredProjects, ...selectedProjects].map((project) => ({
    path: projectPath(project),
    title: `${project.title} | Jordi Lopez`,
    description: project.status
      ? `${project.status}. ${project.summary}`
      : project.summary,
    project,
  })),
  {
    path: "/404.html",
    title: "Page not found | Jordi Lopez",
    description: "Return to the Jordi Lopez portfolio.",
  },
];

export const about =
  "I’m a UMass Lowell student double majoring in Computer Science and Applied Mathematics and Statistics (B.S.). I expect to graduate in Fall 2028. My work spans wearable signals, embedded firmware, and reliability in quantized neural networks.";

export const skills = [
  ["Firmware", "C / C++", "ESP32", "Embedded Linux", "I2C / BLE"],
  [
    "Sensing & algorithms",
    "Ridge regression",
    "Baseline normalization",
    "IMU calibration",
    "Wearable biosignals",
  ],
  [
    "Edge ML",
    "INT8 quantization",
    "MCUNet",
    "Fault characterization",
    "Python",
  ],
  [
    "System integration",
    "Garmin Connect IQ / Monkey C",
    "iOS apps",
    "Backend services",
    "Hardware testing",
  ],
];

export const experiences = [
  {
    organization: "UMass Lowell",
    role: "Undergraduate Researcher",
    detail: `HPC and embedded AI lab · ${faultResearch.dates}`,
    link: [projectPath(faultResearch), "Read the fault-injection research"],
  },
  {
    organization: "Teradyne",
    role: "Hardware Engineering Co-op, Continuous Hardware Engineering",
    detail: "North Reading, MA · July 2026 – Present",
    summary:
      "Sustaining engineering for semiconductor test instruments: test-software debugging, test-limit analysis, component qualification, and internal tool development.",
    points: [
      "Replaced hand-tuned limits in a production verification test with a formula-based approach, eliminating false failures with no regressions in back-testing against production records.",
      "Qualified alternate-source components and suppliers by building Python pipelines to analyze large volumes of production test data, including process-capability analysis across hundreds of tests.",
      "Co-developed a C# debug instrumentation library with a senior engineer to capture and plot waveform data for investigating a recurring yield issue.",
      "Isolated a long-running intermittent test failure to a single channel by analyzing hundreds of thousands of datalog rows, and documented defects in legacy test code in a technical report.",
      "Built the C#/ASP.NET Core and SQLite backend (30+ API endpoints) and PowerShell telemetry agents for an internal equipment-reservation and monitoring app that the team uses daily.",
      "Turned a proof-of-concept script into a tested Python/Qt power-cycling application using AI coding agents, with 185 automated tests, a safety command allow-list, and clean runs on live hardware.",
    ],
  },
  {
    organization: "Owell",
    role: "Co-founder",
    detail: owell.dates,
    link: [projectPath(owell), "See Owell"],
  },
  {
    organization: "Kennedy College of Sciences, UMass Lowell",
    role: "App Developer",
    detail: "Internship · May 2026 – July 2026",
    points: [
      "Built risk modeling and cohort anomaly detection for a graduate advising platform.",
      "Built authentication and role-based access so students and staff saw the appropriate views.",
      "Worked with college leadership on tools for advising workflows.",
    ],
  },
  {
    organization: "A.I.M.",
    organizationUrl: "https://aimsociety.org/",
    link: [`${github}/aim-flow`, "AIM Flow on GitHub"],
    role: "VP & Co-founder",
    detail:
      "Artificial Intelligence Multidisciplinary Society, UMass Lowell · March 2026 – Present",
    summary:
      "Co-founded a cross-disciplinary AI organization. In early December 2026 led a portfolio workshop that helped 75+ students (engineering, finance, and business majors) build their own portfolios.",
    points: [
      "Lead technical workshops on AI applications in wearable health technology and organize talks with industry professionals.",
      "Coordinate development of an AI-powered course advisor for UMass Lowell students.",
      "Built AIM Flow so students could use a free alternative to Wispr Flow for voice dictation.",
    ],
  },
  {
    organization: "CACT / RAMP, UMass Lowell",
    role: "Undergraduate Research Assistant",
    detail: imuProject.dates,
    link: [projectPath(imuProject), "Read the IMU study"],
  },
  {
    organization: "X Agency",
    role: "Cloud Software Engineering & AI Automation Intern",
    detail: "Marketing agency · Internship · August 2025 – November 2025",
    points: [
      "Diagnosed and resolved a production race condition in a Python service that caused approximately 5% data loss across live client workflows.",
      "Added structured logging and validation to expose the failure and verify the fix under concurrent load.",
    ],
  },
];
