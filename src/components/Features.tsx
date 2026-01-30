import { MessageSquare, Cpu, Workflow, Brain, Shield, Eye } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: '多通道入口',
      description:
        '支持 WhatsApp、Telegram、Discord、Slack 等聊天入口，随时随地召唤你的 1Claw。',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: '多模型支持',
      description:
        '支持接入 Claude、GPT、DeepSeek、Kimi 等模型，也可接本地 LLM（Ollama 等）。',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: '可编排技能',
      description:
        '基于 OpenClaw / Moltbot 丰富技能生态，支持自定义脚本和工作流。',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: '持久记忆',
      description:
        '对话、任务和上下文长期存储在你的服务器上，形成真正意义上的"第二大脑"。',
      gradient: 'from-cyan-500 to-teal-500',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: '安全可控',
      description:
        '通过 1Panel 的容器隔离、端口管理、防火墙策略等手段，构建你的专属安全边界。',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: '可观测性',
      description:
        '内置日志记录和审计能力，配合 1Panel 的监控和告警，帮助你看清 1Claw 在做什么。',
      gradient: 'from-violet-500 to-purple-500',
    },
  ]

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 -z-10" />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-purple-300 to-blue-300 rounded-full filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-cyan-300 to-indigo-300 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }} />

      <div className="section-container relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            1Claw 的能力一览
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50 card-hover"
            >
              <div className={`bg-gradient-to-br ${feature.gradient} text-white p-4 rounded-xl inline-block mb-4 shadow-md group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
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

export default Features
