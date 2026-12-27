import { useLang } from "@/context/LangContext";
import { demoSite } from "@/data/ego2skill";
import Icon from "./Icon";

export default function EgoResults() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const studies = [
    {
      title: zh ? "稳定放置" : "Stable placements",
      note: zh ? "3 个已知物体，每个物体测试 32 个新布局。保持 50 秒，期间施加两次外力，放置误差须在 15 mm 内。" :
        "Three familiar objects in 32 new layouts each. The hand had to withstand two pushes over 50 seconds, then place within 15 mm of the target.",
      labels: zh ? ["初版", "改进版"] : ["Original", "Revised"], counts: [26, 80], total: 96,
    },
    {
      title: zh ? "目标移位后完成分拣" : "Sorting after a shift",
      note: zh ? "40 组配对测试预先指定操作顺序。第一件物体放好后，第二件沿同一直线移动 18–26 mm。" :
        "In 40 paired trials with preset orders, the second object moved 18–26 mm along one axis after the first placement.",
      labels: zh ? ["固定流程", "开启恢复"] : ["Fixed sequence", "With recovery"], counts: [0, 40], total: 40,
    },
  ];
  return (
    <section className="mt-12 border-y border-[var(--line)] py-10">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <h2 className="text-2xl tracking-tight font-semibold">{zh ? "仿真对照实验" : "Simulation results"}</h2>
        <a className="flex items-center gap-2 text-sm text-[var(--accent)] hover:underline"
          href={`${demoSite}?lang=${lang}#results`} target="_blank" rel="noopener noreferrer">
          {zh ? "实验记录与局限" : "Results and limitations"} <Icon name="diagonal" size={14} />
        </a>
      </div>
      <div className="grid sm:grid-cols-2 gap-10 mt-8">
        {studies.map(study => (
          <div key={study.title}>
            <h3 className="text-lg font-medium">{study.title}</h3>
            {study.counts.map((count, i) => (
              <div className="mt-4" key={study.labels[i]}>
                <p className="flex justify-between text-sm text-[var(--strong)]">
                  {study.labels[i]} <span className="font-mono">{count} / {study.total}</span>
                </p>
                <div aria-hidden="true" className="h-1.5 mt-2 bg-neutral-200 dark:bg-neutral-800 rounded-full">
                  <div className={`h-full rounded-full ${i ? "bg-[var(--accent)]" : "bg-slate-500 dark:bg-neutral-400"}`}
                    style={{ width: `${count / study.total * 100}%` }} />
                </div>
              </div>
            ))}
            <p className="text-sm text-[var(--soft)] leading-relaxed mt-5">{study.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
