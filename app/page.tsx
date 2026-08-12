"use client";

import { useMemo, useState } from "react";

type Project = {
  name: string;
  title: string;
  description: string;
  category: string;
  language: string;
  url: string;
  featured?: boolean;
};

const projects: Project[] = [
  { name: "ai-voice-wall-switch-v01", title: "AI 语音多路灯控开关 V01", description: "独立硬件工程，包含器件清单、机械结构、语音软件、制造资料与验证记录。", category: "硬件与 EDA", language: "Python", url: "https://github.com/3977871701-spec/ai-voice-wall-switch-v01", featured: true },
  { name: "eda-dcdc-buck", title: "EDA DCDC 降压转换器", description: "DDA 对应项目：Codex 辅助 EasyEDA Pro 原理图与 PCB 设计。", category: "硬件与 EDA", language: "EDA", url: "https://github.com/3977871701-spec/eda-dcdc-buck", featured: true },
  { name: "ai-comic-workflow", title: "AI 漫剧生成工作流", description: "面向剧集拆解、动作导演、素材管理、质量门禁和视频生成的协作流程。", category: "内容与设计", language: "Python", url: "https://github.com/3977871701-spec/ai-comic-workflow", featured: true },
  { name: "phoenix-iris-v52", title: "不死鸟 Phoenix Iris V5.2", description: "自动化代理、macOS 安装交付、风险策略、执行器和配套文档。", category: "AI 与代理", language: "Python", url: "https://github.com/3977871701-spec/phoenix-iris-v52" },
  { name: "ai-voice-wall-switch-archive", title: "AI 单火语音开关历史归档", description: "历史方案、工程审计、固件草案及 EDA 自动化工具的独立归档。", category: "硬件与 EDA", language: "JavaScript", url: "https://github.com/3977871701-spec/ai-voice-wall-switch-archive" },
  { name: "codex-eda-bridge", title: "Codex EDA Bridge", description: "连接 Codex 与 EDA 工具的自动化桥接项目。", category: "硬件与 EDA", language: "JavaScript", url: "https://github.com/3977871701-spec/codex-eda-bridge" },
  { name: "kicad-servo-crawler", title: "KiCad 舵机爬虫原理图生成器", description: "用于生成舵机爬虫硬件原理图的 KiCad 工具。", category: "硬件与 EDA", language: "Python", url: "https://github.com/3977871701-spec/kicad-servo-crawler" },
  { name: "cat-litter-box-designs", title: "智能猫砂盆设计", description: "面向越南市场的猫砂盆三维设计与方案资料。", category: "硬件与 EDA", language: "Python", url: "https://github.com/3977871701-spec/cat-litter-box-designs" },
  { name: "agent-mesh", title: "Agent Mesh 多代理框架", description: "多代理任务协调、通信与执行框架。", category: "AI 与代理", language: "Python", url: "https://github.com/3977871701-spec/agent-mesh" },
  { name: "agent-mesh-mac", title: "AgentMesh 原生客户端", description: "面向 macOS 与 iOS 的 AgentMesh 原生应用。", category: "AI 与代理", language: "Swift", url: "https://github.com/3977871701-spec/agent-mesh-mac" },
  { name: "uumit-skill", title: "UUMit 智能体技能", description: "供 Hermes Agent 调用的 UUMit 服务能力封装。", category: "AI 与代理", language: "JavaScript", url: "https://github.com/3977871701-spec/uumit-skill" },
  { name: "gpt", title: "GPT 实验仓库", description: "GPT 相关能力验证与实验项目。", category: "AI 与代理", language: "实验", url: "https://github.com/3977871701-spec/gpt" },
  { name: "ai-tutor", title: "AI Tutor 主项目", description: "包含机器学习模型的 AI 辅导系统主工程。", category: "教育与学习", language: "Python", url: "https://github.com/3977871701-spec/ai-tutor" },
  { name: "ai-tutor-qwen", title: "AI Tutor Qwen 版", description: "基于 Qwen 模型的 AI 辅导工具。", category: "教育与学习", language: "Python", url: "https://github.com/3977871701-spec/ai-tutor-qwen" },
  { name: "ai-tutor-web", title: "AI Tutor 网页版", description: "AI 辅导系统的网页交互版本。", category: "教育与学习", language: "HTML", url: "https://github.com/3977871701-spec/ai-tutor-web" },
  { name: "ai-tutor-crossplatform", title: "AI Tutor 跨平台版", description: "面向多平台运行的 AI 辅导应用。", category: "教育与学习", language: "Python", url: "https://github.com/3977871701-spec/ai-tutor-crossplatform" },
  { name: "ai-tutor-final-package", title: "AI Tutor 最终交付包", description: "AI Tutor 的整理版交付工程。", category: "教育与学习", language: "Python", url: "https://github.com/3977871701-spec/ai-tutor-final-package" },
  { name: "ai-tutor-ppt", title: "AI Tutor PPT 生成器", description: "面向教学内容的演示文稿生成项目。", category: "教育与学习", language: "JavaScript", url: "https://github.com/3977871701-spec/ai-tutor-ppt" },
  { name: "ai-tutor-ppt-advanced", title: "AI Tutor PPT 高级版", description: "更完整的教学演示文稿生成流程。", category: "教育与学习", language: "HTML", url: "https://github.com/3977871701-spec/ai-tutor-ppt-advanced" },
  { name: "changjiang-ykt", title: "长江雨课堂自动化", description: "课程学习与答题流程自动化工具。", category: "教育与学习", language: "Python", url: "https://github.com/3977871701-spec/changjiang-ykt" },
  { name: "zhidao-auto-play", title: "知道自动答题与搜索", description: "面向学习平台的自动播放、答题和搜索工具。", category: "教育与学习", language: "HTML", url: "https://github.com/3977871701-spec/zhidao-auto-play" },
  { name: "xianyu-bot", title: "闲鱼智能体自动化", description: "结合多个智能体的闲鱼业务自动化工具。", category: "业务自动化", language: "TypeScript", url: "https://github.com/3977871701-spec/xianyu-bot" },
  { name: "zhaoxiaozhu-sales-copilot", title: "电销 AI 副驾", description: "成人学历提升场景的本地规则与可选模型辅助销售工具。", category: "业务自动化", language: "JavaScript", url: "https://github.com/3977871701-spec/zhaoxiaozhu-sales-copilot" },
  { name: "worldcup-monitor", title: "世界杯实时监控", description: "基于泊松模拟、赔率与赛程数据的 24/7 预测监控系统。", category: "数据与监控", language: "HTML", url: "https://github.com/3977871701-spec/worldcup-monitor" },
  { name: "cliproxyapi-config", title: "CLIProxy API 配置", description: "命令行代理服务的配置与部署资料。", category: "基础设施", language: "Shell", url: "https://github.com/3977871701-spec/cliproxyapi-config" },
  { name: "code-pipeline-simple", title: "代码流水线·基础", description: "基础难度的软件工程流水线示例。", category: "基础设施", language: "Python", url: "https://github.com/3977871701-spec/code-pipeline-simple" },
  { name: "code-pipeline-standard", title: "代码流水线·标准", description: "标准难度的软件工程流水线示例。", category: "基础设施", language: "Python", url: "https://github.com/3977871701-spec/code-pipeline-standard" },
  { name: "code-pipeline-advanced", title: "代码流水线·高级", description: "高级难度的软件工程流水线示例。", category: "基础设施", language: "Python", url: "https://github.com/3977871701-spec/code-pipeline-advanced" },
  { name: "ppt-project-archive", title: "PPT 项目归档", description: "跨境电商演示文稿的内容、网页排版、PPTX 与生成脚本。", category: "内容与设计", language: "HTML", url: "https://github.com/3977871701-spec/ppt-project-archive" },
  { name: "ppt-project-v2", title: "PPT 生成流水线 V2", description: "演示文稿的自动化生成与交付流程。", category: "内容与设计", language: "HTML", url: "https://github.com/3977871701-spec/ppt-project-v2" },
  { name: "zhan-ai-hardware-resume", title: "AI 硬件交互简历", description: "面向 AI 硬件和 AI 产品岗位的交互式简历项目。", category: "内容与设计", language: "JavaScript", url: "https://github.com/3977871701-spec/zhan-ai-hardware-resume" },
  { name: "-", title: "产品展示源码镜像", description: "已发布产品展示页面的源码镜像仓库。", category: "内容与设计", language: "TypeScript", url: "https://github.com/3977871701-spec/-" },
];

const categories = ["全部", ...Array.from(new Set(projects.map((project) => project.category)))];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");

  const visibleProjects = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase("zh-CN");
    return projects.filter((project) => {
      const categoryMatches = category === "全部" || project.category === category;
      const text = `${project.title} ${project.name} ${project.description} ${project.language}`.toLocaleLowerCase("zh-CN");
      return categoryMatches && (!keyword || text.includes(keyword));
    });
  }, [category, query]);

  const featured = projects.filter((project) => project.featured);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark">XY</span>
          <span>小易项目库</span>
        </a>
        <nav aria-label="主导航">
          <a href="#featured">重点项目</a>
          <a href="#projects">全部项目</a>
          <a href="https://github.com/3977871701-spec" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> 公开项目总入口 · 2026</p>
          <h1>把每一次探索，<br /><em>沉淀成项目。</em></h1>
          <p className="hero-lead">硬件、智能体、教育工具、业务自动化与内容创作——这里汇集电脑中已审计并公开发布的项目。</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">浏览全部项目</a>
            <a className="text-link" href="https://xiaoyilei77-design.github.io/-/#showcase" target="_blank" rel="noreferrer">查看 V01 产品展示 ↗</a>
          </div>
        </div>
        <div className="hero-panel" aria-label="项目统计">
          <div className="stat-main"><strong>{projects.length}</strong><span>个公开项目</span></div>
          <div className="stat-grid">
            <div><strong>{categories.length - 1}</strong><span>个项目领域</span></div>
            <div><strong>100%</strong><span>公开可查阅</span></div>
          </div>
          <p>代码、设计资料与工程记录均可从 GitHub 仓库继续查看。</p>
        </div>
      </section>

      <section className="featured-section" id="featured">
        <div className="section-heading">
          <p className="eyebrow"><span /> 本次重点发布</p>
          <h2>从硬件到内容，三条主线</h2>
        </div>
        <div className="featured-grid">
          {featured.map((project, index) => (
            <a className="featured-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
              <span className="card-index">0{index + 1}</span>
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </div>
              <b>打开仓库 ↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow"><span /> 完整项目索引</p>
            <h2>查找你感兴趣的项目</h2>
          </div>
          <label className="search-box">
            <span>搜索</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="输入项目名、技术或关键词" aria-label="搜索项目" />
          </label>
        </div>

        <div className="filters" role="group" aria-label="按项目领域筛选">
          {categories.map((item) => (
            <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>
          ))}
        </div>

        <p className="results-count">当前显示 {visibleProjects.length} 个项目</p>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
              <div className="project-meta"><span>{project.category}</span><b>{project.language}</b></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-footer"><code>{project.name}</code><span>↗</span></div>
            </a>
          ))}
        </div>
        {visibleProjects.length === 0 && <div className="empty-state"><strong>没有找到匹配项目</strong><span>换一个关键词或选择“全部”试试。</span></div>}
      </section>

      <footer>
        <div><span className="brand-mark">XY</span><strong>小易项目库</strong></div>
        <p>持续把想法做成可以被看见、复用和验证的项目。</p>
        <a href="https://github.com/3977871701-spec" target="_blank" rel="noreferrer">github.com/3977871701-spec ↗</a>
      </footer>
    </main>
  );
}
