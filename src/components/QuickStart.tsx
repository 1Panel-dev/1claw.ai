import { CheckCircle2, ArrowRight } from 'lucide-react'

const QuickStart = () => {
  const steps = [
    {
      number: '1',
      title: '准备一台装有 1Panel 的 Linux 服务器',
      description:
        '支持 CentOS、Ubuntu、Debian 以及主流国产发行版，架构支持 x86_64 / arm 等。',
    },
    {
      number: '2',
      title: '在 1Panel 应用商店安装 1Claw',
      description:
        '打开 1Panel 后台 → 应用商店 → 搜索 "1Claw" / "OpenClaw / Moltbot" → 一键安装。安装完成后在应用详情页完成基础配置（模型 API Key、聊天通道、权限范围等）。',
    },
    {
      number: '3',
      title: '在聊天软件里和你的 1Claw 说声 Hi',
      description:
        '用 WhatsApp / Telegram / Discord 扫码绑定，发送第一句 "你可以帮我做什么？"，让它自己告诉你接下来能做些什么。',
    },
  ]

  return (
    <section id="quick-start" className="py-20 bg-white">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            3 步快速开始使用 1Claw
          </h2>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-8 mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex items-start gap-6 bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 card-hover"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-lg">
                  {step.number}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="flex-shrink-0 hidden md:block">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Command Line Example */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-gray-400 text-sm">终端</span>
            </div>
            <div className="font-mono text-sm md:text-base">
              <div className="text-green-400">
                <span className="text-gray-500">$</span> curl -sSL https://1claw.io/install.sh | bash
              </div>
              <div className="text-gray-400 mt-2">
                # 或者通过 1Panel 应用商店一键安装
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl card-hover"
          >
            开始使用 1Claw
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default QuickStart
