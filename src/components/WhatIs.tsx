import { Server, Shield, Zap } from 'lucide-react'

const WhatIs = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: '你的助手，你的服务器，你的数据',
      description:
        '所有上下文、技能和 API 密钥都运行在你自己的 1Panel 服务器上，而不是某个 SaaS 黑盒。',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: '从聊天工具直接控制一切',
      description:
        '通过 WhatsApp、Telegram、Discord 等入口和 1Claw 对话，它可以帮你查日志、发邮件、写文档、跑脚本、触发工作流。',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: '为"1Panel 粉丝"量身打造',
      description:
        '如果你已经用 1Panel 管理网站、数据库、容器，现在只需要多开一个应用，就能把它变成 AI 驱动的"个人（或团队）操作系统"。',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section id="what-is" className="relative py-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 -z-10" />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-40 right-20 w-64 h-64 bg-gradient-to-r from-blue-300 to-purple-300 rounded-full filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-indigo-300 to-cyan-300 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

      <div className="section-container relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            什么是 1Claw？
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              <strong className="text-gray-900">1Claw</strong> = 1Panel + OpenClaw, 是一个运行在 1Panel 上的开源 AI 智能体平台。
            </p>
            <p>
              你只需要一台 Linux 服务器和 1Panel，<strong className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">几分钟就能拥有属于自己的 24/7 AI 助手</strong>。
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 shadow-lg card-hover"
            >
              <div className={`bg-gradient-to-br ${feature.gradient} text-white p-4 rounded-xl inline-block mb-4 shadow-md group-hover:shadow-xl transition-shadow`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatIs
