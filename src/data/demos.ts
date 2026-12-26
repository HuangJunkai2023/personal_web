// The reel contains four equal cuts. Keep these in playback order.
export const chapterSeconds = 6;
export const chapters = [
  {
    slug: "robomaster-infantry",
    en: { name: "Swerve drive", caption: "The infantry robot’s view during a RoboMaster match." },
    zh: { name: "舵轮步兵", caption: "RoboMaster 赛场上的步兵机器人第一视角。" },
  },
  {
    slug: "robomaster-engineer",
    en: { name: "7-axis arm", caption: "The engineer robot moves an ore block with its seven-axis arm." },
    zh: { name: "七轴机械臂", caption: "工程机器人用七轴机械臂搬运矿石道具。" },
  },
  {
    slug: "pi0-vla-reproduction",
    en: { name: "π₀ on hardware", caption: "The π₀-controlled arm places a banana on a plate. Footage at 8× speed." },
    zh: { name: "π₀ 实机部署", caption: "机械臂执行 π₀ 策略，将香蕉放在盘中。画面为 8 倍速。" },
  },
  {
    slug: "embodied-ai-housework-robot",
    en: { name: "Robot learning", caption: "Teleoperation and pick-and-place on the mobile manipulation platform." },
    zh: { name: "机器人学习", caption: "在移动操作平台上进行遥操作示教和抓取放置实验。" },
  },
];

export type Chapter = (typeof chapters)[number];

// Simulation clips are independent of the physical robotics reel.
export const previews: Chapter[] = [
  ...chapters,
  {
    slug: "ego2skill",
    en: { name: "Ego2Skill · Simulation", caption: "The hand lifts a carton onto the dry mat in a simulated living room. RUABench layout 06, shown at simulation speed." },
    zh: { name: "Ego2Skill · 仿真演示", caption: "五指灵巧手将纸箱搬到干燥的垫子上。RUABench 客厅布局 06，按仿真原速播放。" },
  },
];

export function timecode(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
