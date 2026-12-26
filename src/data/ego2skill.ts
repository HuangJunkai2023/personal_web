import type { Project } from "./projects";
import type { Lang } from "./translations";

export const demoSite = "https://huangjunkai2023.github.io/Ego2Skill-Demos/";
export const demoRepo = "https://github.com/HuangJunkai2023/Ego2Skill-Demos";

export function ego2Skill(lang: Lang): Project {
  const zh = lang === "zh";
  return {
    slug: "ego2skill",
    title: "Ego2Skill",
    category: zh ? "机器人与具身智能" : "Robotics & Embodied AI",
    description: zh
      ? "我把第一视角的人手示范转化为五指灵巧手的操作技能，在仿真中测试它如何应对目标移位、抓空和落点被占。"
      : "I turned first-person human demonstrations into skills for a simulated five-finger hand, then tested how it responds to moved objects, missed grasps and blocked targets.",
    tags: zh ? ["灵巧操作", "抓取恢复", "HOT3D", "RUABench"] : ["Dexterous manipulation", "Grasp recovery", "HOT3D", "RUABench"],
    image: "/playback/ego2skill.webp",
    video: "/demos/ego2skill.mp4",
    videos: ["/demos/ego2skill-move.mp4", "/demos/ego2skill-miss.mp4", "/demos/ego2skill-block.mp4"],
    featured: {
      order: 1,
      category: zh ? "灵巧操作 · 仿真" : "Dexterity · Simulation",
      description: zh
        ? "从第一视角示范中提取五指抓取动作。在同一组仿真测试中，稳定放置由 26/96 提升至 80/96。"
        : "I adapted human grasps for a five-finger hand. Stable placements rose from 26 to 80 in 96 simulation trials.",
    },
    spotlight: true,
    details: zh ? {
      background: "如果方块在机械手伸向它之前移动了几厘米，原来的抓取位置就会落空。这个项目研究机械手如何根据场景变化调整动作，以及什么时候应该停下来。",
      work: "我从 HOT3D 的第一视角示范中提取抓取、保持、搬运和释放动作。通过自然语言指令指定物体顺序、保持时间和目的地，再用仿真回放检查每一步。",
      challenges: "在抓空测试中，我故意让手指第一次无法闭合。机械手撤回，重新定位后再抓取，全程没有重置场景。当目标位置被障碍物占用时，它会在放置前停下。安全停止和任务完成分开计分。",
      takeaways: "在另一组本地 RUABench 漏水场景实验中，90 次试验有 48 次完成关阀和纸箱投递。完整任务还要求投递浅色扁包，这一步未尝试，完整任务完成数为 0/90。",
    } : {
      background: "A cube can move a few centimeters between planning a grasp and reaching it. I wanted to learn when the hand could adjust its motion and when it should stop.",
      work: "I extracted grasp, hold, carry and release motions from first-person HOT3D demonstrations. Natural-language instructions specify the order, hold time and destination. I reviewed simulation replays to check each step.",
      challenges: "I deliberately prevented the fingers from closing on the first attempt. The hand withdrew, located the object again and retried without a reset. When the destination was occupied, it stopped before placement. I scored safe stops separately from completed tasks.",
      takeaways: "In a separate local RUABench leak-response study, the robot shut off the tap and delivered the carton in 48 of 90 trials. The full task also required delivering a second parcel. That step was never attempted, so full completion was 0/90.",
    },
  };
}
