import { ego2Skill } from "./ego2skill";
export interface Project {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image?: string;
  images?: string[];
  video?: string;
  videos?: string[];
  featured?: {
    order: number;
    category: string;
    title?: string;
    image?: string;
    description?: string;
  };
  spotlight?: boolean;
  period?: string;
  details: {
    background: string;
    work: string;
    challenges: string;
    takeaways: string;
  };
}

export const categories = [
  "All",
  "Embedded Systems",
  "Competitions",
  "Robotics & Embodied AI",
  "Hardware / Electronics",
  "Web Development",
] as const;

export const projects: Project[] = [
  ego2Skill("en"),
  {
    slug: "robomaster-infantry",
    title: "RoboMaster Swerve-Drive Infantry",
    description:
      "I led embedded development for our infantry robot. My custom encoder measured angles with less than 0.1° of error.",
    category: "Competitions",
    tags: ["STM32H7", "FreeRTOS", "CAN Bus", "PID", "FOC", "C++"],
    image: "/projects/robomaster_infantry/1780125561523.jpg",
    images: [
      "/projects/robomaster_infantry/IMG_20250312_135819.jpg",
      "/projects/robomaster_infantry/20250316-145007.jpg",
      "/projects/robomaster_infantry/IMG_8531.jpg",
      "/projects/robomaster_infantry/IMG_20250524_175125.jpg",
      "/projects/robomaster_infantry/Image_1721886525170.jpg",
      "/projects/robomaster_infantry/Screenshot_2025-05-24-18-23-44-250_com.microsoft..jpg",
      "/projects/robomaster_infantry/1742830148818.jpg",
      "/projects/robomaster_infantry/1780125491872.jpg",
      "/projects/robomaster_infantry/1780125491881.jpg",
      "/projects/robomaster_infantry/1780125561452.jpg",
      "/projects/robomaster_infantry/1780125561523.jpg",
      "/projects/robomaster_infantry/1780125561557.jpg",
      "/projects/robomaster_infantry/1780125617774.jpg",
      "/projects/robomaster_infantry/1780125617783.jpg",
      "/projects/robomaster_infantry/1780125617792.jpg",
      "/projects/robomaster_infantry/1780125617804.jpg",
      "/projects/robomaster_infantry/1780125617812.jpg",
      "/projects/robomaster_infantry/1780125617821.jpg",
      "/projects/robomaster_infantry/1780125617827.jpg",
      "/projects/robomaster_infantry/1780125692766.jpg",
    ],
    video: "/projects/robomaster_infantry/Screenrecorder-2025-05-24-18-17-56-313.mp4",
    featured: {
      order: 3,
      category: "Robot control · Competition",
      title: "RoboMaster Infantry",
      image: "/projects/robomaster_infantry/1780125491872.jpg",
    },
    period: "2024.09 – 2025.06",
    details: {
      background:
        "RoboMaster is a full-contact robot combat competition where teams design, build, and program robots from scratch. I was the embedded lead for our swerve-drive infantry — the most mechanically complex unit on the field, requiring precise omnidirectional movement and a stabilized gimbal that can track targets regardless of chassis orientation.",
      work: "Designed a layered firmware architecture (APP / Module / BSP) in C++ with full decoupling between application logic, motor/sensor drivers, and peripheral HAL. Built a self-developed hollow-shaft magnetic encoder using the MPS MA600 chip with a field compensation algorithm, achieving <0.1° error. Implemented swerve chassis kinematics with vector decomposition, 1st-order low-pass filtering for smooth high-agility movement, and PID-based current allocation to minimize wheel slip. Developed a gyroscope-closed-loop gimbal with MIT control (position + velocity + feedforward torque in parallel) and variable-speed integration, achieving <100 ms step response to 0.1 rad with near-zero steady-state error on a 2 kg gimbal driven by a 1 Nm direct-drive motor.",
      challenges:
        "Wireless debugging was critical for fast iteration on the field. Integrated Ozone + J-Link over LAN via an onboard Linux SBC, enabling non-intrusive parameter tuning without touching the robot. Encoder field compensation required careful characterization of magnetic interference from nearby motors.",
      takeaways:
        "Our infantry robot won a National First Prize in the 2025 RoboMaster Super Combat infantry category, placing third nationally and first in the Southwest. We also earned a National Second Prize for infantry in the 3v3 Alliance Match.",
    },
  },
  {
    slug: "robomaster-engineer",
    title: "RoboMaster Engineer · 7-Axis Arm",
    description:
      "I linked ROS 2 motion planning to real-time STM32 control. IKFast solved the arm’s inverse kinematics in 4 ms.",
    category: "Competitions",
    tags: ["STM32", "ROS2", "MoveIt2", "IKFast", "FreeRTOS", "USB CDC"],
    image: "/projects/robomaster_engineer/IMG_8522.jpg",
    images: [
      "/projects/robomaster_engineer/IMG_20250416_000508.jpg",
      "/projects/robomaster_engineer/IMG_8522.jpg",
      "/projects/robomaster_engineer/1776154243202.png",
      "/projects/robomaster_engineer/1780125491901.jpg",
      "/projects/robomaster_engineer/1780125561493.jpg",
    ],
    video: "/projects/robomaster_engineer/VID_20250423_233416.mp4",
    videos: [
      "/projects/robomaster_engineer/VID_20250428_200106.mp4",
    ],
    period: "2024.09 – 2025.06",
    details: {
      background:
        "The engineer robot must autonomously pick up ore and exchange resources — tasks requiring precise 7-DoF arm control and reliable communication between a high-level planner and a real-time embedded controller.",
      work: "Implemented USB virtual serial port communication between the STM32 lower computer and the ROS2 upper computer, using ring buffers and DMA double-buffering (ping-pong) for reliable high-throughput data transfer with CRC validation in a dedicated FreeRTOS task. On the upper computer, built a ROS2 + MoveIt2 + KDL arm control module with full simulation in NVIDIA Isaac Sim. Used IKFast (URDF-generated) for inverse kinematics at 4 ms per solve, and KDL for forward kinematics to handle non-Pieper configurations. Built a custom gravity-compensated teach pendant using absolute encoders to map controller positions to arm joint targets for high-precision teleoperation and data collection.",
      challenges:
        "Coordinating a 7-DoF arm with a moving mecanum chassis required careful frame transforms and latency management. The IKFast solver needed a clean URDF with accurate joint limits to avoid degenerate solutions near singularities.",
      takeaways:
        "2025 RoboMaster Super Combat — National 2nd Prize.",
    },
  },
  {
    slug: "embodied-ai-housework-robot",
    title: "Embodied AI Housework Robot",
    description:
      "I built a mobile robot and fitted both gripper fingers with 3×3 pressure sensor arrays to study slipping during assembly.",
    category: "Robotics & Embodied AI",
    tags: ["Diffusion Policy", "TeleOp", "FSR Tactile Arrays", "Jetson", "RealSense", "Python"],
    image: "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA.jpg",
    images: [
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E5%AE%9E%E9%AA%8C%E5%9C%BA%E6%99%AF.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/1780125255175.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/MVIMG_20260428_172105.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/MVIMG_20260502_134613.jpg",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/MVIMG_20260502_154854.jpg",
    ],
    video: "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BAdemo.mp4",
    videos: [
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/VID_20260430_143533.mp4",
      "/projects/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E5%AE%B6%E5%8A%A1%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E5%8D%8E%E8%A5%BF%E7%B2%BE%E5%88%9B%E5%8C%BB%E7%96%97%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%EF%BC%88%E5%95%86%E6%B1%A4%E7%A7%91%E6%8A%80-%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4%EF%BC%89/%E8%9E%BA%E6%AF%8D.mp4",
    ],
    period: "2026.02 – Present",
    details: {
      background:
        "Research assistant at Huaxi Jingchuang Medical Technology (SenseTime–West China Hospital Joint Lab), building a mobile manipulation system from demonstration collection through policy training and real-robot execution, with a focus on visual–tactile feedback for fine assembly.",
      work: "Independently integrated a mobile base, 7-DoF arm, gripper, RGB fisheye and depth cameras, Jetson control node, and inference server. Designed a lerobot-Uarm arm with matching kinematics for leader–follower TeleOp data collection, then completed Diffusion Policy training, inference, and real-robot deployment. Achieved approximately 50% success with a vision-only policy on picking up a nut and placing it on top of a screw. Built bilateral 3×3 FSR tactile arrays to record contact pressure during grasping.",
      challenges:
        "The vision-only policy could locate the target but could not reliably detect nut slippage, unstable grasping, or small offsets after contact. Missing contact feedback became the main bottleneck for more stable fine assembly.",
      takeaways:
        "Completed the vision-only Diffusion Policy nut pick-and-place experiments. Research into tactile contact and slip detection and action correction is ongoing; the effects of adding tactile feedback are still being evaluated.",
    },
  },
  {
    slug: "electronic-design-contest",
    title: "National Electronic Design Contest",
    description:
      "Built a complete electronic system from scratch in 4 days for the National Electronic Design Contest. Competed at the provincial level.",
    category: "Competitions",
    tags: ["STM32", "Analog Design", "PCB", "Signal Processing"],
    image: "/projects/%E7%94%B5%E8%B5%9B/IMG_20250802_105951.jpg",
    images: [
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250727_215616.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250802_105951.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250805_114733.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/Image_1722657520890.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/1780125408288.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/1780125408303.jpg",
    ],
    video: "/projects/%E7%94%B5%E8%B5%9B/1775487820166_COMPRESSED.mp4",
    period: "2025.07 – 2025.08",
    details: {
      background:
        "The National Electronic Design Contest (全国大学生电子设计竞赛) gives teams four days to design, build, and test a complete electronic system from scratch. It's one of the most demanding undergraduate engineering competitions in China.",
      work: "Designed and implemented the full system including schematic, PCB layout, firmware, and testing within the competition window. Focused on signal integrity, analog front-end design, and real-time STM32 control.",
      challenges:
        "Four days is extremely tight for a complete hardware + firmware system. Prioritizing what to build vs. what to simplify under time pressure is the core skill the competition tests.",
      takeaways:
        "Learned to make fast, pragmatic engineering decisions under a hard deadline. The competition sharpened both my hardware intuition and my ability to debug under pressure.",
    },
  },
  {
    slug: "diy-rc-controller",
    title: "Open-Source Custom RC Controller",
    description:
      "Designed and open-sourced a custom RC transmitter — custom PCB, STM32 firmware, and ergonomic 3D-printed housing.",
    category: "Hardware / Electronics",
    tags: ["STM32", "KiCad", "3D Printing", "RF", "Open Source"],
    image: "/projects/opensource/%E8%87%AA%E5%B7%B1%E8%AE%BE%E8%AE%A1%E5%BC%80%E6%BA%90%E7%9A%84%E9%81%A5%E6%8E%A7%E5%99%A8.jpg",
    images: [
      "/projects/opensource/%E8%87%AA%E5%B7%B1%E8%AE%BE%E8%AE%A1%E5%BC%80%E6%BA%90%E7%9A%84%E9%81%A5%E6%8E%A7%E5%99%A8.jpg",
    ],
    details: {
      background:
        "Off-the-shelf RC controllers are either too expensive, too limited, or both. I wanted a transmitter I could fully customize — hardware, firmware, and form factor — and share with others.",
      work: "Designed the PCB in KiCad around an STM32F103C8T6 with hall-effect gimbals, custom switch layout, and a 2.4G RF module. Board size 10×15cm, free to order at JLCPCB. Charging module supports 18W fast charge. Firmware and hardware open-sourced on GitHub (442827947/diy_rc). Hardware reference: oshwhub.com/bgbdm/yao-kong-qi.",
      challenges:
        "RF noise from the STM32 clock harmonics required careful PCB layout and shielding around the RF module. Getting the gimbal feel right took several iterations of spring tension and mechanical travel adjustment.",
      takeaways:
        "Open-sourced the full design. A good exercise in making something polished enough that others can actually use it.",
    },
  },
  {
    slug: "pi0-vla-reproduction",
    title: "π₀ on a Real Robot Arm",
    description:
      "I collected over 100 demonstrations, fine-tuned π₀ with LoRA and deployed the policy on a Dobot CR5 arm.",
    category: "Robotics & Embodied AI",
    tags: ["π0", "VLA", "LoRA", "LeRobot", "ROS", "Isaac Sim"],
    image: "/projects/pi0%E5%A4%8D%E7%8E%B0/1775658319626.jpg",
    images: [
      "/projects/pi0%E5%A4%8D%E7%8E%B0/1775658319626.jpg",
      "/projects/pi0%E5%A4%8D%E7%8E%B0/1775658319639.jpg",
      "/projects/pi0%E5%A4%8D%E7%8E%B0/796591234f2b8c8f4dd20f9dbb803c14.png",
      "/projects/pi0%E5%A4%8D%E7%8E%B0/Image_1765782191320.png",
      "/projects/pi0%E5%A4%8D%E7%8E%B0/1780125408278.jpg",
    ],
    video: "/projects/pi0%E5%A4%8D%E7%8E%B0/Video_1763047404965.mp4",
    featured: {
      order: 2,
      category: "Robot learning · Hardware",
      title: "π₀ on a Real Robot",
      image: "/playback/pi0-grasp.webp",
    },
    period: "2025.07 – 2025.12",
    details: {
      background:
        "π0 is a state-of-the-art vision-language-action model for robotic manipulation. I wanted to reproduce it on real hardware — not just run inference on a pre-trained checkpoint, but go through the full pipeline from hardware assembly to deployment.",
      work: "Built the robot arm and gripper setup from scratch, designed the scene, and collected 100+ teleoperation demonstrations. Built a LeRobot-format dataset, LoRA fine-tuned the π0 model, and deployed via TCP connection after Isaac Sim validation. Voice-to-text + camera input → ΔJoint output (6-axis + gripper).",
      challenges:
        "Learning VLA from zero while simultaneously building hardware in 3 months was the main challenge. Sim-to-real gap and data quality were the biggest technical hurdles — small errors in demonstration data compound quickly during policy rollout.",
      takeaways:
        "Proved that a single person can go from zero to a working VLA system in 3 months. The full pipeline — hardware, data, training, deployment — is now something I can iterate on quickly.",
    },
  },
  {
    slug: "personal-website",
    title: "Personal Portfolio Website",
    description:
      "Designed and built this personal portfolio site from scratch with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Features bilingual (EN/ZH) content, dark mode, framer-motion animations, and project detail pages with image galleries and video embeds.",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/%E7%BD%91%E9%A1%B5/Snipaste_2026-06-08_20-59-00.png",
    images: [
      "/projects/%E7%BD%91%E9%A1%B5/Snipaste_2026-06-08_20-59-00.png",
      "/projects/%E7%BD%91%E9%A1%B5/Snipaste_2026-06-08_21-00-13.png",
      "/projects/%E7%BD%91%E9%A1%B5/Snipaste_2026-06-08_21-00-21.png",
    ],
    period: "2026.05",
    details: {
      background:
        "I wanted a single place to showcase my projects, hobbies, and background — something cleaner and more flexible than a static resume. Building it myself also gave me a chance to get hands-on with the modern React/Next.js stack outside of my usual embedded and robotics work.",
      work: "Built the site on Next.js 16 (App Router) with React 19 and TypeScript. Styled with Tailwind CSS v4 and added page transitions with framer-motion. Implemented a language context for full EN/ZH bilingual support — every section (projects, life, about, contact) renders from typed data sources in both languages. Added a dynamic project detail route with image galleries and video playback, a category filter on the projects page, and a responsive dark-mode-aware layout.",
      challenges:
        "Keeping the EN and ZH data structures in sync without duplicating type definitions — solved by sharing the Project type across both files. Handling URL-encoded asset paths for Chinese folder names in /public required some care to keep next/image happy.",
      takeaways:
        "Shipping a small but real Next.js project end-to-end was a useful counterbalance to my usual firmware work. The site is easy to extend — adding a new project is just one entry in two data files.",
    },
  },
  {
    slug: "diy-electronics-3dprint",
    title: "DIY Electronics & 3D Printing Projects",
    description:
      "A collection of personal hardware builds — custom PCBs, 3D-printed enclosures, embedded gadgets, and various electronics projects built for fun and practical use.",
    category: "Hardware / Electronics",
    tags: ["STM32", "ESP32", "KiCad", "3D Printing", "Fusion 360", "DIY"],
    image: "/projects/diy/IMG_20240410_232605.jpg",
    images: [
      "/projects/diy/IMG_20240410_232605.jpg",
      "/projects/diy/IMG_20240412_193340.jpg",
      "/projects/diy/IMG_20240917_141415.jpg",
      "/projects/diy/IMG_20250226_160547.jpg",
      "/projects/diy/IMG_20250311_191008.jpg",
      "/projects/diy/IMG_20250322_145230.jpg",
      "/projects/diy/IMG_20250416_155716.jpg",
      "/projects/diy/IMG_20250604_201232.jpg",
      "/projects/diy/IMG_20250615_143209.jpg",
      "/projects/diy/IMG_20250618_110445.jpg",
      "/projects/diy/IMG_20250618_133552.jpg",
      "/projects/diy/IMG_20240426_214155.jpg",
      "/projects/diy/IMG_20240508_000002.jpg",
      "/projects/diy/1780125692676.jpg",
      "/projects/diy/1780125692774.jpg",
    ],
    video: "/projects/diy/1775659923185_COMPRESSED.mp4",
    videos: [
      "/projects/diy/VID_20260426_185456.mp4",
    ],
    details: {
      background:
        "Not every project needs to be a competition entry or research paper. Some of the best learning happens when you're building something just because you want to — a custom gadget, a 3D-printed fixture, a PCB for a specific problem.",
      work: "A mix of embedded hardware projects: custom PCBs designed in KiCad, STM32 and ESP32-based gadgets, 3D-printed enclosures and mechanical parts modeled in Fusion 360. Each project starts with a problem or curiosity and ends with something physical on the desk.",
      challenges:
        "DIY projects have a unique challenge: no spec, no deadline, no team. Deciding when something is 'done enough' and moving on is harder than it sounds.",
      takeaways:
        "These projects are where I experiment freely — trying new components, testing ideas, and building intuition that feeds back into more serious work.",
    },
  },
];
