import type { CSSProperties } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const solutionProducts = [
  {
    title: "研发交付管理平台",
    tag: "适合软件团队 / 项目制企业",
    description:
      "把代码提交、构建部署、项目阶段、质量指标和文档流程放到同一个工作台里，让管理者看得到进度，团队少做重复沟通。",
    features: ["流水线与构建记录", "项目阶段与负责人", "质量数据可视化"],
  },
  {
    title: "证书与资产安全巡检",
    tag: "适合有内网资产的企业",
    description:
      "自动发现企业网络中的证书和服务资产，持续跟踪有效期、异常状态和扫描结果，降低遗漏续期和安全暴露风险。",
    features: ["分布式扫描", "任务追踪", "健康检查与告警"],
  },
  {
    title: "教育咨询业务后台",
    tag: "适合培训 / 留学 / 咨询机构",
    description:
      "把学生、课程、订单、顾问跟进和服务进度线上化，帮助业务人员知道每个客户走到哪一步，下一步该由谁处理。",
    features: ["客户与学生档案", "课程订单管理", "服务进度看板"],
  },
  {
    title: "物联网数据运营平台",
    tag: "适合园区 / 设备 / 农牧场景",
    description:
      "接入网关、传感器和设备数据，完成实时入库、状态监控、告警处理和大屏展示，让设备现场从“看不见”变成“可管理”。",
    features: ["设备接入", "实时数据大屏", "告警与历史查询"],
  },
];

const capabilityCards = [
  {
    title: "先把业务讲清楚",
    description:
      "从表格、聊天记录、人工流程和现有系统开始梳理，先画出真实业务链路，再决定第一版产品边界。",
  },
  {
    title: "把复杂流程拆成模块",
    description:
      "把客户、订单、设备、任务、权限、数据报表等内容拆成可维护的模型，后续扩展不会推倒重来。",
  },
  {
    title: "前后端到部署一起交付",
    description:
      "覆盖管理后台、接口服务、数据库、自动化任务、部署环境、监控告警和上线后的稳定性优化。",
  },
  {
    title: "用 AI 提升交付效率",
    description:
      "把 AI 工具用于需求拆解、代码生成、测试补充、问题排查和文档整理，让小团队也能更快迭代。",
  },
];

const scenes = [
  "销售线索和客户跟进长期散落在表格、微信、个人备忘里",
  "老板想看经营数据，但每次都要人工汇总报表",
  "内部审批、订单、库存、售后等流程靠人盯人推进",
  "设备、门店、园区或业务系统的数据没有统一入口",
  "现有软件太重，真正需要的功能反而不好用",
  "已经有系统，但缺少二次开发、性能优化和运维支持",
];

const deliverySteps = [
  {
    title: "诊断",
    text: "梳理业务目标、角色、流程、数据来源和当前痛点。",
  },
  {
    title: "原型",
    text: "先确认页面、字段、权限和关键动作，避免直接进入盲目开发。",
  },
  {
    title: "迭代",
    text: "按最小可用版本推进，先上线核心流程，再逐步补齐报表和自动化。",
  },
  {
    title: "交付",
    text: "完成部署、账号权限、数据初始化、使用说明和后续维护建议。",
  },
];

const stats = [
  ["8年", "全栈开发经验"],
  ["4类", "成熟项目场景"],
  ["端到端", "从需求到上线维护"],
];

export default function Home() {
  return (
    <>
      <main>
        <header className="site-header">
          <a className="brand" href="#top" aria-label="一序首页">
            <span className="brand-mark">序</span>
            <span>一序</span>
          </a>
          <nav aria-label="主导航">
            <a href="#products">方案</a>
            <a href="#capability">能力</a>
            <a href="#delivery">交付</a>
            <a href="#contact">联系</a>
          </nav>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">李峰 · 企业软件产品化顾问 / 全栈工程师</p>
            <h1>把企业里的复杂流程，做成真正好用的软件。</h1>
            <p className="hero-text">
              一序面向中小企业、项目型团队和垂直行业场景，提供从业务梳理、产品设计、系统开发到上线维护的一站式交付。客户不需要懂技术，只需要把真实问题讲清楚。
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                预约沟通
              </a>
              <a className="button secondary" href="#products">
                查看方案
              </a>
            </div>
            <div className="stat-row" aria-label="经验概览">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="product-panel" aria-label="业务运营系统界面示意">
            <div className="panel-top">
              <span />
              <span />
              <span />
              <strong>企业运营工作台</strong>
            </div>
            <div className="metric-grid">
              <div>
                <p>待跟进客户</p>
                <strong>86</strong>
              </div>
              <div>
                <p>进行中项目</p>
                <strong>12</strong>
              </div>
              <div>
                <p>自动化任务</p>
                <strong>31</strong>
              </div>
            </div>
            <div className="chart">
              <span style={{ "--bar-height": "44%" } as CSSProperties} data-value="客户" />
              <span style={{ "--bar-height": "72%" } as CSSProperties} data-value="订单" />
              <span style={{ "--bar-height": "58%" } as CSSProperties} data-value="交付" />
              <span style={{ "--bar-height": "84%" } as CSSProperties} data-value="设备" />
              <span style={{ "--bar-height": "66%" } as CSSProperties} data-value="告警" />
              <span style={{ "--bar-height": "91%" } as CSSProperties} data-value="报表" />
            </div>
            <div className="task-list">
              <p>
                <span />客户回访提醒已生成
              </p>
              <p>
                <span />证书到期风险已标记
              </p>
              <p>
                <span />本周经营报表可导出
              </p>
            </div>
          </div>
        </section>

        <section className="section intro">
          <p>
            我更适合做“懂业务的工程交付”：站在产品经理角度帮你收敛需求，站在工程师角度把系统做稳、做清楚、可持续迭代。
          </p>
        </section>

        <section className="section" id="products">
          <div className="section-heading">
            <p className="eyebrow">Productized Solutions</p>
            <h2>可以先展示和落地的产品方向</h2>
            <p>
              这些不是抽象技术能力，而是从过往项目经验中提炼出来的企业软件场景。后续可以逐个补充截图、演示、行业案例和报价方式。
            </p>
          </div>
          <div className="product-grid">
            {solutionProducts.map((product) => (
              <article className="product-card" key={product.title}>
                <span>{product.tag}</span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section band" id="capability">
          <div className="section-heading">
            <p className="eyebrow">Capability</p>
            <h2>你得到的不只是开发人力</h2>
          </div>
          <div className="capability-grid">
            {capabilityCards.map((item) => (
              <article className="capability-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section scene-section">
          <div>
            <p className="eyebrow">Business Scenes</p>
            <h2>这些情况，都可以先聊一版小系统</h2>
          </div>
          <div className="scene-list">
            {scenes.map((scene) => (
              <p key={scene}>{scene}</p>
            ))}
          </div>
        </section>

        <section className="section split" id="delivery">
          <div>
            <p className="eyebrow">Delivery</p>
            <h2>从想法到上线，按阶段推进</h2>
            <p>
              不建议一开始就做“大而全”的平台。更好的方式是先找一个最痛、最能产生收益的流程，做成可用版本，再围绕真实反馈迭代。
            </p>
          </div>
          <ol className="process-list">
            {deliverySteps.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="cta" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>先把你的业务流程讲给我听。</h2>
            <p>
              可以从一个表格、一段现有流程、一张后台截图或者一个“现在太麻烦了”的问题开始。我会帮你判断适合做成什么系统，以及第一版应该做到哪里。
            </p>
          </div>
          <div className="contact-card" aria-label="联系方式">
            <a href="tel:18262636901">18262636901</a>
            <a href="mailto:lifeng6886@gmail.com">lifeng6886@gmail.com</a>
          </div>
        </section>
      </main>
      <SpeedInsights />
    </>
  );
}
