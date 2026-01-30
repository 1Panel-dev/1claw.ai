import { Github, BookOpen, MessageCircle } from 'lucide-react'

const OpenSource = () => {
  const links = [
    {
      icon: <Github className="w-6 h-6" />,
      title: 'GitHub 仓库',
      description: '查看源代码、提交 Issue、参与贡献',
      href: '#',
      color: 'from-gray-900 to-gray-700',
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: '使用文档',
      description: '完整的安装指南、配置说明和最佳实践',
      href: '#',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: '社区交流',
      description: '加入 Discord / Telegram 群，与其他用户交流',
      href: '#',
      color: 'from-green-600 to-green-800',
    },
  ]

  return (
    <section id="open-source" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            建立在强大开源社区之上
          </h2>
          <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-600 leading-relaxed">
            <p>
              <strong className="text-gray-900">1Claw</strong> 站在两个开源生态的肩膀上：
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="text-primary-600 font-bold text-xl mb-2">
                  现代化 Linux 运维面板
                </div>
                <div className="text-2xl font-bold">1Panel</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="text-primary-600 font-bold text-xl mb-2">
                  新一代个人 / 团队 AI 助手
                </div>
                <div className="text-2xl font-bold">OpenClaw / Moltbot</div>
              </div>
            </div>
            <p className="mt-6">
              你既可以享受"开箱即用"的一键部署，也可以在此基础上，继续用代码和配置把它打造成只属于你的数字伙伴。
            </p>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden card-hover shadow-md hover:shadow-xl"
            >
              <div className={`bg-gradient-to-br ${link.color} p-6 text-white`}>
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl inline-block mb-3">
                  {link.icon}
                </div>
                <h3 className="text-xl font-bold">{link.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed">
                  {link.description}
                </p>
                <div className="mt-4 text-primary-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  了解更多
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OpenSource
