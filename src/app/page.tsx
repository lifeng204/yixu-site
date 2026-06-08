"use client";

import { useMemo, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  ArrowRight,
  BellRinging,
  CalendarCheck,
  CheckCircle,
  ClipboardText,
  CloudCheck,
  Code,
  Cube,
  Database,
  DeviceMobileCamera,
  FileMagnifyingGlass,
  GraduationCap,
  Graph,
  Headset,
  Kanban,
  MagnifyingGlass,
  ShieldCheck,
  Sparkle,
  TrendUp,
  UsersThree,
  WifiHigh,
} from "@phosphor-icons/react";

const solutionTabs = [
  {
    id: "delivery",
    title: "研发交付管理",
    short: "交付",
    icon: Kanban,
    headline: "让项目交付可视、可控、可追踪",
    description:
      "把需求、迭代、代码提交、构建部署、风险与质量指标放在同一个工作台里，减少会议追问和人工汇总。",
    metrics: [
      ["32", "客户跟进"],
      ["18", "需求评估"],
      ["12", "方案设计"],
      ["8", "开发测试"],
    ],
    modules: ["需求与任务管理", "里程碑与进度跟踪", "风险与质量看板", "效能数据看板"],
    accent: "green",
  },
  {
    id: "security",
    title: "证书与资产安全",
    short: "安全",
    icon: ShieldCheck,
    headline: "持续巡检证书、服务和网络资产",
    description:
      "自动发现证书和服务资产，跟踪有效期、异常状态与扫描结果，把容易遗漏的安全风险提前暴露出来。",
    metrics: [
      ["48", "新增客户"],
      ["438", "证书资产"],
      ["12", "风险项"],
      ["99.6%", "系统可用率"],
    ],
    modules: ["证书自动巡检与预警", "资产台账与生命周期", "漏洞扫描与合规报告", "权限与审计追踪"],
    accent: "blue",
  },
  {
    id: "education",
    title: "教育咨询后台",
    short: "教育",
    icon: GraduationCap,
    headline: "把招生、学员、课程和服务进度线上化",
    description:
      "适合培训、留学、咨询等服务型机构，统一客户档案、课程订单、顾问跟进和财务数据。",
    metrics: [
      ["86", "待跟进"],
      ["24", "服务阶段"],
      ["16", "课程订单"],
      ["98%", "交付满意度"],
    ],
    modules: ["招生线索管理", "学员与课程管理", "教务与班务管理", "财务与数据分析"],
    accent: "amber",
  },
  {
    id: "iot",
    title: "IoT 数据运营平台",
    short: "IoT",
    icon: WifiHigh,
    headline: "让设备现场从看不见变成可管理",
    description:
      "接入网关、传感器和设备数据，完成实时入库、状态监控、告警处理和可视化运营。",
    metrics: [
      ["128", "接入设备"],
      ["9", "告警规则"],
      ["3.2s", "数据延迟"],
      ["80%", "报表自动化"],
    ],
    modules: ["多协议设备接入", "实时数据处理与存储", "告警与规则引擎", "数据可视化大屏"],
    accent: "teal",
  },
];

const workflowSteps = [
  { label: "客户跟进", count: 32, icon: UsersThree },
  { label: "需求评估", count: 18, icon: MagnifyingGlass },
  { label: "方案设计", count: 12, icon: ClipboardText },
  { label: "开发测试", count: 8, icon: Code },
  { label: "交付上线", count: 6, icon: CloudCheck },
  { label: "运维保障", count: 23, icon: Headset },
];

const deliveryProgress = [
  ["企业 CRM 系统", "开发中", 70, "05-28"],
  ["资产巡检平台", "测试中", 45, "05-25"],
  ["IoT 设备平台", "开发中", 60, "06-03"],
  ["教育后台系统", "设计中", 30, "06-10"],
  ["数据运营看板", "开发中", 80, "05-30"],
];

const statusItems = [
  ["证书巡检服务", "正常运行", "2 分钟前"],
  ["设备接入服务", "正常运行", "1 分钟前"],
  ["数据处理任务", "正常运行", "3 分钟前"],
  ["消息通知服务", "正常运行", "1 分钟前"],
];

const leads = [
  ["上海信达科技有限公司", "需求评估", "10:30"],
  ["杭州智造工场", "方案设计", "14:20"],
  ["苏州优联教育", "开发测试", "16:45"],
  ["南京安信资产", "需求评估", "17:10"],
];

const deviceAlerts = [
  ["工业网关 IGW-3001", "温度过高", "10:21", "critical"],
  ["传感器 ST-2002", "电量低", "10:18", "warning"],
  ["摄像头 CAM-112", "离线", "10:05", "critical"],
  ["PLC 控制器 PLC-07", "通信异常", "09:58", "critical"],
];

const updates = [
  ["10:21", "资产巡检平台完成接口联调"],
  ["09:47", "IoT 平台新增设备接入 12 台"],
  ["昨天", "教育后台服务通过测试验收"],
  ["05-19", "数据看板优化报表性能"],
];

const productCards = solutionTabs.map((item) => ({
  title: item.title,
  icon: item.icon,
  description:
    item.id === "delivery"
      ? "让项目交付可视、可控、可追踪。"
      : item.id === "security"
        ? "自动化巡检与台账管理，降低风险。"
        : item.id === "education"
          ? "招生、学员、课程一体化管理。"
          : "设备接入、数据处理与可视化运营。",
  points: item.modules,
  accent: item.accent,
}));

const deliverySteps = [
  {
    title: "业务诊断",
    text: "梳理流程与痛点，明确目标与优先级。",
    icon: FileMagnifyingGlass,
  },
  {
    title: "原型确认",
    text: "产品原型设计，确认方案与范围。",
    icon: ClipboardText,
  },
  {
    title: "开发上线",
    text: "全栈开发与测试，部署上线与验收。",
    icon: Code,
  },
  {
    title: "持续维护",
    text: "系统运维与优化，持续迭代与支持。",
    icon: ShieldCheck,
  },
];

const stats = [
  ["10+", "年开发与交付经验"],
  ["50+", "企业客户选择"],
  ["98%", "交付满意度"],
  ["99.6%", "系统可用率"],
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(solutionTabs[0].id);

  const activeSolution = useMemo(
    () => solutionTabs.find((item) => item.id === activeTab) ?? solutionTabs[0],
    [activeTab],
  );
  const ActiveIcon = activeSolution.icon;

  return (
    <>
      <main className="workspace-site">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="一序首页">
            <span className="brand-mark">一序</span>
          </a>
          <nav aria-label="主导航">
            <a href="#solutions">解决方案</a>
            <a href="#delivery">交付流程</a>
            <a href="#results">案例成果</a>
            <a href="#about">关于我</a>
            <a href="#contact">联系</a>
          </nav>
          <a className="nav-cta" href="#contact">
            预约沟通
          </a>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">一序 / 李峰</p>
            <p className="role">企业软件产品化顾问 · 全栈工程师</p>
            <h1>把企业里的复杂流程，做成真正好用的软件</h1>
            <div className="promise-list" aria-label="服务承诺">
              <p>
                <CheckCircle size={19} weight="fill" />
                业务诊断与产品设计，找准核心问题
              </p>
              <p>
                <CheckCircle size={19} weight="fill" />
                全栈开发与系统集成，快速落地
              </p>
              <p>
                <CheckCircle size={19} weight="fill" />
                部署上线与运维保障，稳定可持续
              </p>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                <CalendarCheck size={19} weight="bold" />
                预约沟通
              </a>
              <a className="button secondary" href="#solutions">
                查看方案
                <ArrowRight size={18} weight="bold" />
              </a>
            </div>
            <div className="mini-proof" aria-label="经验概览">
              <span>
                <TrendUp size={18} weight="bold" />
                10+ 年经验
              </span>
              <span>
                <Cube size={18} weight="bold" />
                50+ 企业服务
              </span>
              <span>
                <ShieldCheck size={18} weight="bold" />
                98% 交付满意度
              </span>
            </div>
          </div>

          <div className="workspace-panel" aria-label="企业运营工作台">
            <div className="tab-strip" role="tablist" aria-label="产品场景">
              {solutionTabs.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    aria-selected={item.id === activeTab}
                    className={item.id === activeTab ? "active" : ""}
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    role="tab"
                    type="button"
                  >
                    <Icon size={17} weight="bold" />
                    {item.title}
                  </button>
                );
              })}
            </div>

            <section className={`overview-card accent-${activeSolution.accent}`}>
              <div className="overview-copy">
                <span className="solution-icon">
                  <ActiveIcon size={24} weight="bold" />
                </span>
                <div>
                  <p className="panel-label">当前方案</p>
                  <h2>{activeSolution.headline}</h2>
                  <p>{activeSolution.description}</p>
                </div>
              </div>
              <div className="metric-grid">
                {activeSolution.metrics.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="flow-card" aria-label="流程总览">
              <div className="panel-heading">
                <div>
                  <p className="panel-label">流程总览</p>
                  <h3>从需求到交付，全部状态可追踪</h3>
                </div>
                <span>本月</span>
              </div>
              <div className="workflow-line">
                {workflowSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div className="workflow-step" key={step.label}>
                      <span>
                        <Icon size={20} weight="bold" />
                      </span>
                      <strong>{step.count}</strong>
                      <small>{step.label}</small>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="dashboard-grid">
              <section className="data-card kpi-card">
                <p className="panel-label">关键指标</p>
                <div className="kpi-grid">
                  <div>
                    <span>新增客户</span>
                    <strong>48</strong>
                    <small>较上月 +20%</small>
                  </div>
                  <div>
                    <span>项目交付</span>
                    <strong>12</strong>
                    <small>较上月 +33%</small>
                  </div>
                  <div>
                    <span>系统可用率</span>
                    <strong>99.6%</strong>
                    <small>较上月 +0.3%</small>
                  </div>
                  <div>
                    <span>客户满意度</span>
                    <strong>98%</strong>
                    <small>较上月 +4%</small>
                  </div>
                </div>
              </section>

              <section className="data-card progress-card">
                <p className="panel-label">交付进度</p>
                <div className="progress-list">
                  {deliveryProgress.map(([name, status, progress, date]) => (
                    <div className="progress-row" key={name}>
                      <span>{name}</span>
                      <em>{status}</em>
                      <div className="progress-track">
                        <i style={{ width: `${progress}%` }} />
                      </div>
                      <strong>{progress}%</strong>
                      <time>{date}</time>
                    </div>
                  ))}
                </div>
                <a href="#delivery">
                  查看全部项目
                  <ArrowRight size={15} weight="bold" />
                </a>
              </section>

              <section className="data-card status-card">
                <p className="panel-label">系统运行状态</p>
                {statusItems.map(([name, status, time]) => (
                  <div className="status-row" key={name}>
                    <CheckCircle size={18} weight="fill" />
                    <div>
                      <strong>{name}</strong>
                      <span>{status}</span>
                    </div>
                    <time>{time}</time>
                  </div>
                ))}
              </section>
            </div>

            <div className="activity-grid">
              <section className="data-card compact-card">
                <p className="panel-label">客户跟进</p>
                {leads.map(([name, stage, time]) => (
                  <p className="table-row" key={name}>
                    <span>{name}</span>
                    <strong>{stage}</strong>
                    <time>{time}</time>
                  </p>
                ))}
                <a href="#contact">
                  查看全部
                  <ArrowRight size={15} weight="bold" />
                </a>
              </section>
              <section className="data-card compact-card">
                <p className="panel-label">设备告警</p>
                {deviceAlerts.map(([name, status, time, level]) => (
                  <p className={`table-row alert-${level}`} key={name}>
                    <BellRinging size={17} weight="fill" />
                    <span>{name}</span>
                    <strong>{status}</strong>
                    <time>{time}</time>
                  </p>
                ))}
                <a href="#solutions">
                  查看全部告警
                  <ArrowRight size={15} weight="bold" />
                </a>
              </section>
              <section className="data-card compact-card">
                <p className="panel-label">近期动态</p>
                {updates.map(([time, text]) => (
                  <p className="timeline-row" key={text}>
                    <time>{time}</time>
                    <span>{text}</span>
                  </p>
                ))}
                <a href="#results">
                  查看全部动态
                  <ArrowRight size={15} weight="bold" />
                </a>
              </section>
            </div>
          </div>
        </section>

        <section className="section solutions-section" id="solutions">
          <div className="section-heading center">
            <p className="eyebrow">四类成熟产品场景</p>
            <h2>覆盖企业核心业务场景，提供可复用、可扩展的系统解决方案</h2>
          </div>
          <div className="solution-grid">
            {productCards.map((item) => {
              const Icon = item.icon;

              return (
                <article className={`solution-card accent-${item.accent}`} key={item.title}>
                  <span className="solution-badge">
                    <Icon size={28} weight="bold" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a href="#contact">
                    查看方案
                    <ArrowRight size={16} weight="bold" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section delivery-section" id="delivery">
          <div className="section-heading center">
            <p className="eyebrow">标准化交付流程</p>
            <h2>从诊断到上线，确保项目成功落地</h2>
          </div>
          <div className="delivery-lane">
            {deliverySteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article className="delivery-step" key={step.title}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="delivery-icon">
                    <Icon size={30} weight="bold" />
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="results-band" id="results">
          <div>
            <p className="eyebrow">稳定交付，长期合作</p>
            <h2>用工程和产品能力，帮助企业持续创造价值</h2>
            <div className="stats-grid">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="client-wall" aria-label="部分合作客户">
            {["信达科技", "智造工场", "优联教育", "安信资产", "华域物联", "众合咨询"].map(
              (name, index) => (
                <span key={name}>
                  {index % 3 === 0 ? (
                    <Graph size={20} weight="bold" />
                  ) : index % 3 === 1 ? (
                    <Database size={20} weight="bold" />
                  ) : (
                    <DeviceMobileCamera size={20} weight="bold" />
                  )}
                  {name}
                </span>
              ),
            )}
            <span className="muted-client">更多客户持续合作中...</span>
          </div>
        </section>

        <section className="about-contact" id="about">
          <article className="about-card">
            <div className="avatar-block">
              <span>峰</span>
            </div>
            <div>
              <p className="eyebrow">一序 / 李峰</p>
              <h2>企业软件产品化顾问 · 全栈工程师</h2>
              <p>
                专注企业软件定制与产品化落地，擅长将复杂业务流程转化为清晰、可扩展的系统，陪伴企业从 0 到 1，再到持续优化。
              </p>
              <div className="tag-row">
                <span>产品思维</span>
                <span>工程能力</span>
                <span>结果导向</span>
              </div>
            </div>
          </article>

          <article className="contact-panel" id="contact">
            <div>
              <p className="eyebrow">先聊聊你的业务挑战</p>
              <h2>看看能如何帮到你</h2>
              <p>预约一次 30 分钟的免费沟通，梳理问题与思路。</p>
              <ul>
                <li>
                  <CheckCircle size={18} weight="fill" />
                  了解你的业务现状与目标
                </li>
                <li>
                  <CheckCircle size={18} weight="fill" />
                  给出初步的解决思路与建议
                </li>
                <li>
                  <CheckCircle size={18} weight="fill" />
                  评估项目可行性与实施路径
                </li>
              </ul>
            </div>
            <div className="contact-actions">
              <a className="button primary" href="tel:18262636901">
                <Headset size={19} weight="bold" />
                18262636901
              </a>
              <a className="button secondary" href="mailto:lifeng6886@gmail.com">
                <Sparkle size={18} weight="bold" />
                lifeng6886@gmail.com
              </a>
              <small>或添加微信：yixu_lee（备注：官网沟通）</small>
            </div>
          </article>
        </section>

        <footer className="site-footer">
          <span>© 2026 一序 / 李峰</span>
          <div>
            <a href="#top">返回顶部</a>
            <a href="#solutions">解决方案</a>
            <a href="#contact">联系</a>
          </div>
        </footer>
      </main>
      <SpeedInsights />
    </>
  );
}
