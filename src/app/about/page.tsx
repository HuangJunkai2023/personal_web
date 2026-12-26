"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { siteConfigZh } from "@/data/site.zh";
import { t } from "@/data/translations";
import styles from "./about.module.css";

const experience = [
  {
    period: { en: "Feb 2026 – Present", zh: "2026.02 – 至今" },
    role: { en: "Research Assistant in Embodied AI", zh: "具身智能科研助理" },
    org: {
      en: "Huaxi Jingchuang Medical Technology · SenseTime × West China Hospital Joint Lab",
      zh: "华西精创医疗科技有限公司（商汤科技与华西医院联合实验室）",
    },
    points: {
      en: [
        <>I integrated a mobile base, seven-axis arm, gripper, fisheye RGB and depth cameras, a Jetson controller and an inference server into a robot learning system.</>,
        <>I designed a matching lerobot-Uarm for leader–follower teleoperation, collected demonstrations and trained a Diffusion Policy. On the real robot, the vision-only policy picked up a nut and placed it on a screw in <strong>about half of the trials</strong>.</>,
        <>I built a <strong>3×3 array of force-sensitive resistors</strong> for each gripper finger. I’m testing whether tactile feedback can help the robot detect contact and slip, then correct its motion during assembly.</>,
      ],
      zh: [
        <>独立搭建移动操作机器人学习系统，集成移动底盘、七轴机械臂、夹爪、鱼眼 RGB 与深度相机、Jetson 控制节点和推理服务器。</>,
        <>设计 lerobot-Uarm 同构机械臂示教器，采集主从遥操作数据，训练 Diffusion Policy 并部署到真机上。纯视觉策略抓取螺母并放至螺丝顶端的<strong>成功率约为 50%</strong>。</>,
        <>在夹爪两侧各搭建一组 <strong>3×3 FSR 压力触觉阵列</strong>，目前正在验证如何结合视觉与触觉识别接触和滑移，实时修正装配动作。</>,
      ],
    },
    projects: [
      { slug: "embodied-ai-housework-robot", en: "Mobile manipulation", zh: "具身智能家务机器人" },
    ],
  },
  {
    period: { en: "Jul – Dec 2025", zh: "2025.07 – 2025.12" },
    role: { en: "Researcher in Robot Learning", zh: "视觉语言动作模型实机系统研究员" },
    org: { en: "University research project · Vision-language-action models", zh: "校级科研项目" },
    points: {
      en: [
        <>I built a voice-controlled manipulation system with a Dobot CR5 arm, an AG-95 gripper and two D435 depth cameras.</>,
        <>I collected <strong>100+ demonstrations</strong>, converted them to LeRobot format and fine-tuned the π0 model with LoRA.</>,
        <>The model turns transcribed speech and camera images into joint displacements for six axes and the gripper. I tested the system in Isaac Sim before deploying it over TCP.</>,
      ],
      zh: [
        <>基于 Dobot CR5 机械臂、AG-95 夹爪和两台 D435 深度相机，搭建语音控制的机器人操作系统。</>,
        <>采集 <strong>100 多条示教数据</strong>，制作 LeRobot 格式数据集，用 LoRA 微调 π0 视觉语言动作模型。</>,
        <>模型根据语音转写文本和相机画面，输出机械臂六轴与夹爪的关节增量。在 Isaac Sim 中验证后，通过 TCP 部署到实机。</>,
      ],
    },
    projects: [
      { slug: "pi0-vla-reproduction", en: "π0 on a real robot", zh: "π0 VLA 实机复现" },
    ],
  },
  {
    period: { en: "Sep 2024 – Jun 2025", zh: "2024.09 – 2025.06" },
    role: { en: "Embedded Systems Lead", zh: "步兵与工程机器人嵌入式电控负责人" },
    org: { en: "RoboMaster team · Southwest Jiaotong University", zh: "西南交通大学 RoboMaster 竞赛队" },
    points: {
      en: [
        <>For the swerve-drive infantry robot, I wrote layered C++ firmware (APP, Module and BSP) on STM32H7. My MA600 hollow-shaft encoder held error <strong>below 0.1°</strong> with magnetic field compensation. The gyro-controlled gimbal used MIT control to track a 0.1 rad step in under 100 ms with near-zero steady-state error.</>,
        <>For the engineer robot’s seven-axis arm and mecanum chassis, I used ROS 2, MoveIt 2, IKFast and KDL for motion planning. Inverse kinematics took <strong>4 ms per solve</strong>. I implemented USB CDC with double-buffered DMA and a FreeRTOS CRC task, and built a gravity-compensated teach pendant with absolute encoders.</>,
        <>Our infantry robot placed first in the Southwest and third nationally, earning a national first prize. The team also placed third at the Southwest Alliance Match and earned a national second prize for the engineer robot.</>,
      ],
      zh: [
        <>为舵轮步兵机器人开发 STM32H7 上的 APP、Module、BSP 三层 C++ 固件。自研 MA600 中空编码器，经磁场补偿后<strong>误差小于 0.1°</strong>。陀螺仪闭环云台采用 MIT 控制，在 100 ms 内无超调地完成 0.1 弧度阶跃响应。</>,
        <>工程机器人采用七轴机械臂和麦轮底盘，在上位机上集成 ROS 2、MoveIt 2、IKFast 与 KDL，<strong>逆解耗时 4 ms</strong>。实现 USB CDC 的 DMA 乒乓缓冲和 FreeRTOS CRC 校验任务，自研带重力补偿的绝对编码器示教器。</>,
        <>步兵机器人获西南站第一、全国第三，取得全国一等奖。团队还获高校联盟赛西南站季军、工程机器人全国二等奖。</>,
      ],
    },
    projects: [
      { slug: "robomaster-infantry", en: "Infantry robot", zh: "步兵机器人" },
      { slug: "robomaster-engineer", en: "Engineer robot", zh: "工程机器人" },
    ],
  },
];

const research = [
  {
    period: "2025.01 – 2025.08",
    credit: { en: "First author · EI conference paper", zh: "第一作者 · EI 会议论文" },
    title: "Transformer Pruning and Optimization for Embodied AI: An Embedded Implementation on RK3588",
    summary: {
      en: <>I proposed HALSP, a compression method that estimates sublayer sensitivity and redundancy, prunes rows, columns and blocks, then compensates the remaining weights. On RK3588, I measured <strong>under 100 ms</strong> inference latency at <strong>over 80% task accuracy</strong>.</>,
      zh: <>提出 HALSP 结构化压缩方法，评估子层敏感度与冗余度，执行行、列和块级裁剪并补偿剩余权重。在 RK3588 上，推理延迟<strong>低于 100 ms</strong>，任务准确率<strong>超过 80%</strong>。</>,
    },
  },
  {
    period: "2025.03 – 2025.08",
    credit: { en: "Fourth author · MICCAI 2025 CREATE Workshop", zh: "第四作者 · MICCAI 2025 CREATE Workshop 论文" },
    title: "Anti-Forgetting Test-time Adaptation for Robust Medical Image Analysis under Distribution Shift",
    summary: {
      en: <>I prepared, cleaned and split the EyePACS, HyperKvasir and CVC datasets. I generated test data with <strong>11 corruptions across four categories</strong> at five severity levels, keeping images aligned with their labels and masks for reproducible comparisons and ablation studies.</>,
      zh: <>负责 EyePACS、HyperKvasir 及 CVC 系列数据的整理、清洗和划分。以<strong>四类 11 种扰动、五档强度</strong>构建受控分布外测试集，保持图像、标签与分割掩码对齐，支持可复现的测试时自适应对比与消融实验。</>,
    },
  },
  {
    period: "2025.07 – 2025.09",
    credit: { en: "Second inventor · Patent application accepted for processing", zh: "第二发明人 · 发明专利申请已受理" },
    title: "A method, system and device for video anomaly object insertion and automatic mask generation",
    titleZh: "一种视频异常物体插入与掩码自动生成方法、系统及设备",
    summary: {
      en: <>For rail transit anomaly detection, I developed a method that uses sparse keyframe annotations, trajectory smoothing and edge blending to generate video sequences and pixel masks for each frame. It made annotation <strong>about 20 times faster</strong>.</>,
      zh: <>面向轨道交通异常检测，独立设计基于少量关键帧标注的数据生成流程，通过轨迹平滑与边缘融合，生成连续异常视频及逐帧像素级掩码，<strong>标注效率提高约 20 倍</strong>。</>,
    },
  },
];

const awards = [
  {
    title: { en: "RoboMaster 2025", zh: "第二十四届全国大学生机器人大赛 · RoboMaster 2025" },
    items: [
      { en: "Super Combat · Infantry Robot", zh: "超级对抗赛 · 机器人竞技奖步兵组", prize: 1, national: true },
      { en: "Super Combat · Engineer Robot", zh: "超级对抗赛 · 机器人竞技奖工程组", prize: 2, national: true },
      { en: "Super Combat · National Finals", zh: "超级对抗赛 · 全国赛", prize: 3, national: true },
      { en: "Super Combat · Central Regional", zh: "超级对抗赛 · 中部赛区", prize: 2 },
      { en: "Alliance Match 3v3 · Infantry Robot", zh: "高校联盟赛 3V3 · 步兵竞技奖", prize: 2, national: true },
      { en: "Alliance Match · Southwest", zh: "高校联盟赛 · 西南站", prize: 1 },
    ],
  },
  {
    title: { en: "RoboMaster 2024", zh: "第二十三届全国大学生机器人大赛 · RoboMaster 2024" },
    items: [
      { en: "Super Combat · Dart Robot", zh: "超级对抗赛 · 机器人竞技奖飞镖组", prize: 2, national: true },
      { en: "Super Combat · National Finals", zh: "超级对抗赛 · 全国赛", prize: 3, national: true },
      { en: "Super Combat · Southern Regional", zh: "超级对抗赛 · 南部赛区", prize: 2 },
    ],
  },
];

export default function AboutPage() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const ui = t[lang].about;
  const site = zh ? siteConfigZh : siteConfig;
  const labels = {
    experience: zh ? "项目经历" : "Experience",
    research: zh ? "论文与专利申请" : "Papers & Patent Application",
    awards: ui.awardsTitle,
    education: ui.eduTitle,
    skills: ui.stackTitle,
  };
  const prizes = zh ? ["一等奖", "二等奖", "三等奖"] : ["1st Prize", "2nd Prize", "3rd Prize"];

  return (
    <main className={`wrap ${styles.about}`}>
      <header className={styles.profile}>
        <div>
          <p className={styles.eyebrow}>{ui.title}</p>
          <h1>{site.name}<span>.</span></h1>
          <p className={styles.lead}>
            {zh
              ? "我是西南交通大学电子信息工程专业本科生、校机器人协会会长，也是 RoboMaster 竞赛队嵌入式电控负责人。"
              : "I study Electronic Information Engineering at Southwest Jiaotong University. I’m president of the robotics association and lead embedded development for our RoboMaster team."}
          </p>
        </div>
        <div className={styles.portrait}>
          <Image src="/avatar.jpg" width={196} height={196} alt={site.name} />
        </div>
      </header>
      <nav className={styles.index} aria-label={zh ? "关于我页内导航" : "About sections"}>
        {Object.entries(labels).map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label} <Icon name="down" size={14} /></a>
        ))}
      </nav>

      <section className={styles.section} id="experience">
        <h2>{labels.experience}</h2>
        <ol className={styles.timeline}>
          {experience.map(item => (
            <li key={item.role.en}>
              <p className={styles.date}>{item.period[lang]}</p>
              <h3>{item.role[lang]}</h3>
              <p className={styles.org}>{item.org[lang]}</p>
              <ul className={styles.points}>
                {item.points[lang].map((point, i) => <li key={i}>{point}</li>)}
              </ul>
              <div className={styles.links}>
                {item.projects.map(project => (
                  <Link href={`/projects/${project.slug}`} key={project.slug}>
                    {project[lang]} <Icon name="diagonal" size={14} />
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} id="research">
        <h2>{labels.research}</h2>
        <div className={styles.research}>
          {research.map(item => (
            <article key={item.title}>
              <div className={styles.byline}>
                <span>{item.credit[lang]}</span>
                <span className={styles.date}>{item.period}</span>
              </div>
              <h3 lang={zh && item.titleZh ? "zh" : "en"}>{zh && item.titleZh ? item.titleZh : item.title}</h3>
              <p>{item.summary[lang]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} id="awards">
        <h2>{labels.awards}</h2>
        <div>
          {awards.map(year => (
            <div key={year.title.en} className={styles.awards}>
              <h3>{year.title[lang]}</h3>
              <dl>
                {year.items.map(item => (
                  <div key={item.en}>
                    <dt>{item[lang]}</dt>
                    <dd className={item.prize === 1 && item.national ? styles.highlight : undefined}>
                      {item.national && (zh ? "全国" : "National ")}{prizes[item.prize - 1]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="education">
        <h2>{labels.education}</h2>
        <div>
          <p className={styles.date}>2023.09 – 2027.06</p>
          <h3>{zh ? "西南交通大学（211）" : "Southwest Jiaotong University (211)"}</h3>
          <p>{zh ? "电子信息工程本科在读" : "B.Eng. Electronic Information Engineering"}</p>
          <p className={styles.grades}>
            <strong>GPA 3.78 / 4.0</strong> (92.02) · {zh ? "排名" : "Rank"} 12 / 80 · CET-4 582 · CET-6 547 · {zh ? "雅思" : "IELTS"} 6.5
          </p>
          <p>{zh
            ? "主修课程包括工程数学（94）、电路分析与设计（96）、电力电子（97）、通信原理（98）和嵌入式系统（97）。"
            : "My coursework includes Engineering Mathematics (94), Circuit Analysis & Design (96), Power Electronics (97), Communication Principles (98) and Embedded Systems (97)."}</p>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <h2>{labels.skills}</h2>
        <dl className={styles.skills}>
          {site.techStack.map(group => (
            <div key={group.category}>
              <dt>{group.category}</dt>
              <dd>{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <h2>{ui.whyTitle}</h2>
        <div className={styles.story}>
          <p>{ui.why1}</p>
          <p>{ui.why2}</p>
          <p>{zh
            ? "我设计 PCB，写 STM32 固件，做电机控制，也负责从示教数据采集、仿真到实机迁移，再到 RK3588 边缘部署的工作。目前我在研究触觉如何帮助扩散策略完成精细装配，同时继续迭代 RoboMaster 平台和遥操作数据采集流程。"
            : "I design PCBs, write STM32 firmware and build motor controllers. My work on robot learning spans demonstration collection, sim-to-real transfer and edge deployment on RK3588. Right now I’m studying how touch can guide diffusion policies during assembly. I also continue to develop our RoboMaster platform and improve the way we collect teleoperation data."}</p>
          <p>{zh ? "ISTJ-T，注重细节，习惯系统地思考，对半途而废过敏。" : "ISTJ-T, systematic, detail-oriented and allergic to half-finished work."}</p>
        </div>
      </section>
    </main>
  );
}
