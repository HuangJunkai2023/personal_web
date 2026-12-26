import { ego2Skill } from "./ego2skill";
import type { Project } from "./projects";

export const categoriesZh = ["全部", "嵌入式系统", "竞赛", "机器人与具身智能", "硬件 / 电子", "Web 开发"] as const;

export const projectsZh: Project[] = [
  ego2Skill("zh"),
  {
    slug: "robomaster-infantry",
    title: "RoboMaster 舵轮底盘步兵机器人",
    description:
      "负责步兵机器人的嵌入式电控，开发舵轮底盘和稳定云台。自研中空编码器经磁场补偿后，角度误差小于 0.1°。",
    category: "竞赛",
    tags: ["STM32H7", "FreeRTOS", "CAN总线", "PID", "FOC", "C++"],
    image: "/projects/robomaster_infantry/1780125561523.jpg",
    images: [
      "/projects/robomaster_infantry/IMG_8531.jpg",
      "/projects/robomaster_infantry/IMG_20250312_135819.jpg",
      "/projects/robomaster_infantry/20250316-145007.jpg",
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
      category: "嵌入式电控 · 竞赛",
      title: "RoboMaster 舵轮步兵",
      image: "/projects/robomaster_infantry/1780125491872.jpg",
    },
    period: "2024.09 – 2025.06",
    details: {
      background:
        "RoboMaster 是一项全接触机器人对抗竞赛，队伍需要从零设计、制造并编程机器人。我负责舵轮底盘步兵机器人的嵌入式开发——这是场上机械结构最复杂的单位，需要精准的全向移动和不受底盘姿态影响的稳定云台。",
      work: "采用 C++ 面向对象设计 APP/Module/BSP 三层解耦固件架构。使用 MPS MA600 芯片自研高精中空编码器，配合磁场补偿算法实现小于 0.1° 的误差。实现舵轮底盘向量运动解算，配合一阶低通滤波平滑高机动移动，以及 PID 误差占比电流分配技术减少打滑。开发陀螺仪闭环云台，融合变速积分与 MIT 控制（角度环、角速度环、前馈力矩并联），在约 2kg 直驱云台上实现 100ms 内无超调达到 0.1 弧度阶跃响应。",
      challenges:
        "无线调试对快速迭代至关重要。通过车载 Linux 上位机配合 Ozone + J-Link 局域网调试，实现无侵入式调参。编码器磁场补偿需要对周边电机磁场干扰进行精细标定。",
      takeaways:
        "获 2025 年 RoboMaster 超级对抗赛步兵组机器人竞技奖全国一等奖（全国第三、西南站第一），并获高校联盟赛 3V3 步兵竞技奖全国二等奖。",
    },
  },
  {
    slug: "robomaster-engineer",
    title: "RoboMaster 七轴机械臂工程机器人",
    description:
      "负责七轴机械臂的运动规划和实时控制，将 ROS 2 与 STM32 连接起来。使用 IKFast 将单次逆运动学求解耗时控制在 4 ms。",
    category: "竞赛",
    tags: ["STM32", "ROS2", "MoveIt2", "IKFast", "FreeRTOS", "USB CDC"],
    image: "/projects/robomaster_engineer/IMG_8522.jpg",
    images: [
      "/projects/robomaster_engineer/IMG_8522.jpg",
      "/projects/robomaster_engineer/IMG_20250416_000508.jpg",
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
        "工程机器人需要自主拾取矿石并完成资源兑换——这要求精准的7自由度机械臂控制，以及高层规划器与实时嵌入式控制器之间的可靠通信。",
      work: "实现 STM32 下位机与 ROS2 上位机之间的 USB 虚拟串口通信，采用环形缓冲区与 DMA 乒乓缓冲区保障高吞吐量数据传输，在独立 FreeRTOS 任务中完成 CRC 校验。上位机基于 ROS2 + MoveIt2 + KDL 开发机械臂控制模块，在 NVIDIA Isaac Sim 完成仿真验证。使用 IKFast（URDF 自动生成）进行逆运动学求解，单次解算仅需 4ms；正运动学采用 KDL 库处理不满足 Pieper 准则的构型。自研重力补偿机械臂示教器，通过绝对编码器位置映射机械臂关节闭环位置，实现高精度示教与数据采集。",
      challenges:
        "在运动底盘上协调7自由度机械臂需要精细的坐标系变换和延时管理。IKFast 求解器需要关节限位准确的 URDF 文件，以避免奇异点附近的退化解。",
      takeaways:
        "2025 RoboMaster 超级对抗赛全国二等奖。",
    },
  },
  {
    slug: "embodied-ai-housework-robot",
    title: "具身智能家务机器人",
    description:
      "搭建移动操作机器人，在夹爪两侧各安装一组 3×3 压力传感器阵列，研究如何在装配过程中识别物体滑移。",
    category: "机器人与具身智能",
    tags: ["Diffusion Policy", "TeleOp", "FSR 触觉阵列", "Jetson", "RealSense", "Python"],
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
    period: "2026.02 – 至今",
    details: {
      background:
        "在华西精创医疗科技有限公司（商汤科技-华西医院联合实验室）担任科研助理，构建从示教数据采集到策略训练与真机执行的移动操作系统，并研究精细装配中的视觉与触觉融合。",
      work: "独立集成移动底盘、七轴机械臂、夹爪、鱼眼 RGB 相机、深度相机、Jetson 控制节点与推理服务器。设计 lerobot-Uarm 同构机械臂示教器，实现主从 TeleOp 数据采集，完成 Diffusion Policy 训练、推理与真机部署闭环。实现螺母抓取并放置至螺丝顶端的任务，纯视觉策略成功率约 50%。进一步设计并搭建双侧 3×3 FSR 压力触觉阵列，采集夹持过程中的接触压力变化。",
      challenges:
        "纯视觉策略能够定位目标，却难以在接触后感知螺母滑动、夹持不稳和微小偏位。这些缺失的接触反馈是提升精细装配稳定性的主要瓶颈。",
      takeaways:
        "已完成纯视觉 Diffusion Policy 的螺母抓取与放置实验。正在研究如何利用触觉判断接触与滑移状态、辅助动作修正；融合触觉后的效果仍在实验验证中。",
    },
  },
  {
    slug: "electronic-design-contest",
    title: "全国大学生电子设计竞赛",
    description:
      "在4天竞赛窗口内从零设计并制作完整电子系统，参加全国大学生电子设计竞赛，获省级奖项。",
    category: "竞赛",
    tags: ["STM32", "模拟电路设计", "PCB", "信号处理"],
    image: "/projects/%E7%94%B5%E8%B5%9B/IMG_20250802_105951.jpg",
    images: [
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250802_105951.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250727_215616.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/IMG_20250805_114733.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/Image_1722657520890.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/1780125408288.jpg",
      "/projects/%E7%94%B5%E8%B5%9B/1780125408303.jpg",
    ],
    video: "/projects/%E7%94%B5%E8%B5%9B/1775487820166_COMPRESSED.mp4",
    period: "2025.07 – 2025.08",
    details: {
      background:
        "全国大学生电子设计竞赛要求队伍在四天内从零完成一套完整电子系统的设计、制作与测试，是国内最具挑战性的本科工程类竞赛之一。",
      work: "在竞赛窗口内完成原理图设计、PCB 布局、STM32 固件开发与系统测试的全流程。重点关注信号完整性、模拟前端设计与实时控制。",
      challenges:
        "四天时间对于完整的硬件+固件系统极为紧张。在时间压力下判断哪些功能必须实现、哪些可以简化，是竞赛考察的核心能力。",
      takeaways:
        "在硬性截止时间下快速做出务实的工程决策。竞赛磨练了硬件直觉和高压调试能力。",
    },
  },
  {
    slug: "diy-rc-controller",
    title: "开源自研遥控器",
    description:
      "从零设计并开源了一款自定义 RC 发射器——自制 PCB、STM32 固件与人体工学 3D 打印外壳。",
    category: "硬件 / 电子",
    tags: ["STM32", "KiCad", "3D打印", "RF", "开源"],
    image: "/projects/opensource/%E8%87%AA%E5%B7%B1%E8%AE%BE%E8%AE%A1%E5%BC%80%E6%BA%90%E7%9A%84%E9%81%A5%E6%8E%A7%E5%99%A8.jpg",
    images: [
      "/projects/opensource/%E8%87%AA%E5%B7%B1%E8%AE%BE%E8%AE%A1%E5%BC%80%E6%BA%90%E7%9A%84%E9%81%A5%E6%8E%A7%E5%99%A8.jpg",
    ],
    details: {
      background:
        "市售遥控器要么太贵，要么功能受限，要么两者兼有。我想要一款可以完全自定义的发射器——硬件、固件、外形都由自己掌控，并分享给其他人。",
      work: "在 KiCad 中围绕 STM32F103C8T6 设计 PCB，配备霍尔效应摇杆、自定义开关布局和 2.4G RF 模块。板子尺寸 10×15cm，可在捷配免费打样。充电模块支持 18W 快充。固件和硬件已在 GitHub 开源（442827947/diy_rc）。硬件参考：oshwhub.com/bgbdm/yao-kong-qi。",
      challenges:
        "STM32 时钟谐波产生的 RF 噪声需要精细的 PCB 布局和 RF 模块周围的屏蔽处理。摇杆手感调整经历了多次弹簧张力和机械行程的迭代。",
      takeaways:
        "已完整开源设计。这是一次让作品足够完善到他人可以实际使用的好练习。",
    },
  },
  {
    slug: "pi0-vla-reproduction",
    title: "π₀ 视觉语言动作模型实机复现",
    description:
      "采集 100 多条遥操作示教数据，用 LoRA 微调 π₀ 模型，并将策略部署到 Dobot CR5 机械臂。",
    category: "机器人与具身智能",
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
      category: "机器人学习 · 实机",
      title: "π₀ 机械臂实机复现",
      image: "/playback/pi0-grasp.webp",
    },
    period: "2025.07 – 2025.12",
    details: {
      background:
        "π0 是目前最先进的机器人操作视觉-语言-动作模型之一。我想在真实硬件上完整复现它——不只是跑预训练权重的推理，而是走完从硬件搭建到部署的全流程。",
      work: "从零搭建机械臂和夹爪，设计实验场景，采集 100+ 条示教数据。制作 LeRobot 格式数据集，对 π0 模型进行 LoRA 微调，在 Isaac Sim 仿真验证后通过 TCP 连接实机部署。语音转文字 + 相机输入 → ΔJoint 输出（六轴+夹爪）。",
      challenges:
        "三个月内同时从零学习 VLA 并搭建硬件是最大的挑战。Sim-to-Real 差距和数据质量是最核心的技术难点——示教数据中的小误差在策略执行时会快速放大。",
      takeaways:
        "验证了一个人可以在三个月内从零搭建出可运行的 VLA 系统。整个流程——硬件、数据、训练、部署——现在都可以快速迭代。",
    },
  },
  {
    slug: "personal-website",
    title: "个人作品集网站",
    description:
      "使用 Next.js 16、React 19、TypeScript 与 Tailwind CSS v4 从零设计并搭建的个人作品集网站。支持中英双语、暗色模式、framer-motion 页面动效，以及带有图片画廊和视频展示的项目详情页。",
    category: "Web 开发",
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
        "我希望有一个地方能集中展示自己的项目、生活和背景——比静态简历更干净、更灵活。自己动手做也是一次机会，让我在嵌入式与机器人之外，亲身体验一下现代 React/Next.js 技术栈。",
      work: "基于 Next.js 16（App Router）、React 19 和 TypeScript 构建。样式使用 Tailwind CSS v4，配合 framer-motion 实现页面切换动效。通过语言 Context 实现完整的中英双语支持——所有板块（项目、生活、关于、联系）都从带类型的数据源中分别渲染两种语言。实现了带图片画廊和视频播放的动态项目详情路由、项目页的分类筛选，以及响应式暗色模式布局。",
      challenges:
        "在不重复类型定义的前提下保持中英数据结构一致——通过共用 Project 类型解决。处理 /public 目录下中文文件夹的 URL 编码路径，让 next/image 正确加载，需要一些细节处理。",
      takeaways:
        "完整地把一个小而真实的 Next.js 项目从零做到上线，是我日常固件工作之外的一次有益尝试。这个网站现在很容易扩展——新增一个项目只需要在两个数据文件中各加一条。",
    },
  },
  {
    slug: "diy-electronics-3dprint",
    title: "DIY 嵌入式与 3D 打印项目",
    description:
      "个人硬件作品集——自制 PCB、3D 打印外壳、嵌入式小玩意，以及各种出于兴趣或实际需求做的电子项目。",
    category: "硬件 / 电子",
    tags: ["STM32", "ESP32", "KiCad", "3D打印", "Fusion 360", "DIY"],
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
        "不是每个项目都需要参加竞赛或发论文。很多最好的学习发生在你只是因为想做而去做的时候——一个自定义小工具、一个 3D 打印固定件、一块解决特定问题的 PCB。",
      work: "一系列嵌入式硬件项目的合集：用 KiCad 设计的自制 PCB、基于 STM32 和 ESP32 的各种小设备、用 Fusion 360 建模并 3D 打印的外壳和机械零件。每个项目都从一个问题或好奇心出发，最终变成桌上的一个实物。",
      challenges:
        "DIY 项目有一种独特的挑战：没有规格书、没有截止日期、没有团队。决定什么时候'够好了'然后继续下一个，比听起来要难。",
      takeaways:
        "这些项目是我自由实验的地方——尝试新元件、验证想法、积累直觉，这些都会反哺到更正式的工作中。",
    },
  },
];
