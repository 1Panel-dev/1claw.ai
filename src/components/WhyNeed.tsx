import { Bot, Lock, Cpu, Link } from 'lucide-react'

const WhyNeed = () => {
  const reasons = [
    {
      icon: <Bot className="w-10 h-10" />,
      title: '不是一个聊天机器人，而是一名"有手有脚"的同事',
      description:
        '它可以在后台自己查资料、开浏览器、跑任务、写代码、改配置，而不是等你一问一答。',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Lock className="w-10 h-10" />,
      title: '不再被平台锁死：模型、技能、集成都在你手里',
      description:
        '你可以用 Claude、GPT、DeepSeek、Kimi，甚至本地大模型；可以接入你自己的内部系统、私有 API，而不怕数据流出。',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Cpu className="w-10 h-10" />,
      title: '真正落地的"个人 OS / 团队 OS"',
      description:
        '日常例会纪要、发布流程、报警处理、内容流水线，都可以抽象成技能，让 1Claw 持续在后台跑。',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: <Link className="w-10 h-10" />,
      title: '和 1Panel 天然适配：从运维到业务的一体化中控台',
      description:
        '服务器状态、容器、数据库、站点、日志，全部可以通过 1Panel 提供的监控和管理能力暴露给 1Claw 去"动手"。',
      gradient: 'from-cyan-500 to-teal-500',
    },
  ]

  return (
    <section id="why-need" className="relative py-20 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 -z-10" />

      {/* Mesh Gradient Overlay */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-50 -z-10" />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }} />

      <div className="section-container relative z-10 text-white">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            为什么需要 1Claw，
            <br className="md:hidden" />
            而不是再装一个 SaaS 助手？
          </h2>
        </div>

        {/* Reasons List */}
        <div className="max-w-4xl mx-auto space-y-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 card-hover"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className={`bg-gradient-to-br ${reason.gradient} p-4 rounded-xl text-white shadow-lg group-hover:shadow-2xl transition-shadow`}>
                    {reason.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <span className={`text-4xl font-bold bg-gradient-to-r ${reason.gradient} bg-clip-text text-transparent`}>
                      {index + 1}.
                    </span>
                    <h3 className="text-gray-600 text-xl md:text-2xl font-bold pt-1">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed pl-14">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyNeed
