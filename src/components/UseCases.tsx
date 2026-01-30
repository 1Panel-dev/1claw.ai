import { Briefcase, Server, Lightbulb, Home } from 'lucide-react'

const UseCases = () => {
  const cases = [
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: '做自己的 CEO',
      color: 'from-purple-500 to-pink-500',
      scenarios: [
        '让 1Claw 汇总邮箱、Slack / 钉钉 / Discord 消息，给你一份每天晨报。',
        '让它追踪几个核心指标（来自 DataEase / BI / 内部接口），生成日报 + 风险提示。',
        '让它整理会议录音摘要，输出行动项，并帮你落地到任务系统。',
      ],
    },
    {
      icon: <Server className="w-10 h-10" />,
      title: 'SRE / 运维的"值班搭档"',
      color: 'from-blue-500 to-cyan-500',
      scenarios: [
        '监控 1Panel 上的 CPU、内存、磁盘和容器状态，异常时通过 Telegram / 企业微信推送告警。',
        '根据脚本模板自动执行常规运维脚本（重启服务、切换流量、扩缩容），事后给你一份操作报告。',
        '帮你解析复杂日志，定位问题大致范围，再交由人工确认。',
      ],
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: '产品 / 内容团队的自动流水线',
      color: 'from-orange-500 to-red-500',
      scenarios: [
        '从 RSS / X / 文档中抓取素材，让 1Claw 统一整理、去重、做标签。',
        '帮你生成不同平台的内容版本（公众号、微博、博客、内部知识库），并推送到对应系统。',
        '配合 Halo / Ghost 等建站工具，自动上线内容、更新索引。',
      ],
    },
    {
      icon: <Home className="w-10 h-10" />,
      title: '个人数字生活管家',
      color: 'from-green-500 to-emerald-500',
      scenarios: [
        '帮你管理日历、提醒、旅行行程，甚至和你的邮箱、航旅账户集成。',
        '配合智能家居 API，做一些轻量的自动化场景（如通过 Home Assistant）。',
        '作为你所有"想法"的入口：随手发给它，它会帮你分类、存档、提醒。',
      ],
    },
  ]

  return (
    <section id="use-cases" className="py-20 bg-white">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            1Claw 能为你做什么？
          </h2>
        </div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((useCase, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 overflow-hidden card-hover"
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${useCase.color} p-6 text-white`}>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold flex-1">
                    {index + 1}. {useCase.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <ul className="space-y-4">
                  {useCase.scenarios.map((scenario, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-gray-700 leading-relaxed flex-1">
                        {scenario}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UseCases
