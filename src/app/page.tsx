import type { CSSProperties } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const services = [
  {
    title: "企业业务系统",
    description: "按真实流程定制 CRM、ERP 轻量模块、进销存、审批流、客户管理与内部运营平台。",
  },
  {
    title: "数据看板与报表",
    description: "把分散在表格、数据库和第三方系统里的数据整理成可追踪、可复盘的管理视图。",
  },
  {
    title: "自动化工具",
    description: "减少重复录入、人工对账、消息通知、文件整理等低价值工作，让团队把时间放回业务。",
  },
  {
    title: "网站与线上展示",
    description: "为企业或个人品牌搭建官网、案例展示页、活动页和可持续迭代的内容入口。",
  },
];

const deliverySteps = ["需求梳理", "原型确认", "迭代开发", "上线交付", "维护优化"];

const cases = [
  "销售线索跟进系统",
  "库存与订单管理后台",
  "财务对账辅助工具",
];

export default function Home() {
  return (
    <><main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="一序首页">
          <span className="brand-mark">序</span>
          <span>一序</span>
        </a>
        <nav aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#cases">案例</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">企业定制化软件开发</p>
          <h1>让业务流程，一序运转。</h1>
          <p className="hero-text">
            一序面向中小企业和成长型团队，提供从需求梳理、系统设计到上线维护的一站式开发服务。先解决实际问题，再谈技术方案。
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">预约沟通</a>
            <a className="button secondary" href="#services">查看能力</a>
          </div>
        </div>

        <div className="product-panel" aria-label="企业软件界面示意">
          <div className="panel-top">
            <span />
            <span />
            <span />
            <strong>运营驾驶舱</strong>
          </div>
          <div className="metric-grid">
            <div>
              <p>本月线索</p>
              <strong>286</strong>
            </div>
            <div>
              <p>待处理订单</p>
              <strong>42</strong>
            </div>
            <div>
              <p>自动化任务</p>
              <strong>18</strong>
            </div>
          </div>
          <div className="chart">
            <span style={{ "--bar-height": "42%" } as CSSProperties} data-value="42%" />
            <span style={{ "--bar-height": "68%" } as CSSProperties} data-value="68%" />
            <span style={{ "--bar-height": "54%" } as CSSProperties} data-value="54%" />
            <span style={{ "--bar-height": "82%" } as CSSProperties} data-value="82%" />
            <span style={{ "--bar-height": "76%" } as CSSProperties} data-value="76%" />
            <span style={{ "--bar-height": "91%" } as CSSProperties} data-value="91%" />
          </div>
          <div className="task-list">
            <p><span />客户回访提醒已生成</p>
            <p><span />订单异常数据已标记</p>
            <p><span />本周经营报表可导出</p>
          </div>
        </div>
      </section>

      <section className="section intro">
        <p>
          适合正在从 Excel、微信群、人工统计转向系统化管理的企业。你不需要一开始就做一个庞大的平台，可以先从一个最痛的流程开始，让软件持续长出来。
        </p>
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>可以先从这些场景开始</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Workflow</p>
          <h2>交付方式清楚，沟通成本可控</h2>
        </div>
        <ol className="process-list">
          {deliverySteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="section" id="cases">
        <div className="section-heading">
          <p className="eyebrow">Cases</p>
          <h2>案例展示位</h2>
          <p>
            当前先保留案例入口，后续可以逐步补充项目截图、行业背景、解决方案和交付结果。
          </p>
        </div>
        <div className="case-grid">
          {cases.map((item) => (
            <article className="case-card" key={item}>
              <span>待补充</span>
              <h3>{item}</h3>
              <p>可展示痛点、功能模块、技术方案和客户收益。</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>有业务流程想系统化？可以先聊清楚。</h2>
          <p>
            你可以把目前的表格、流程、截图或想法整理出来，我会帮你判断适合做成什么系统，以及第一版应该做到哪里。
          </p>
        </div>
        <a className="button primary light" href="mailto:hello@example.com">hello@example.com</a>
      </section>
    </main><SpeedInsights /></>
  );
}
