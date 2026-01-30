import { Download, Activity, Link2, Database } from 'lucide-react'

const PanelIntegration = () => {
  const capabilities = [
    {
      icon: <Download className="w-8 h-8" />,
      title: '一键安装 / 一键升级',
      description:
        '在 1Panel 应用商店搜索 "1Claw" 或 "OpenClaw / Moltbot"，几次点击即可完成安装与升级，无需手动配置复杂依赖。',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: '容器化 + 监控 + 日志一站式',
      description:
        '借助 1Panel 的 Docker 管理、系统监控和日志查看，你可以像运维任何生产应用一样管理 1Claw——限资源、看指标、查问题。',
    },
    {
      icon: <Link2 className="w-8 h-8" />,
      title: '与其他应用协同',
      description:
        '1Claw 可以和 1Panel 上的其他应用协同：比如 MaxKB、DataEase、JumpServer、Halo、GitLab 等，变成自动化运营和开发的入口。',
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: '备份与恢复',
      description:
        '使用 1Panel 的一键备份能力，对 1Claw 的配置、记忆和技能进行定期备份，出问题时可以快速回滚到某个时间点。',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-50">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            用 1Panel 的方式，管理你的 AI 助手
          </h2>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-primary-100 text-primary-600 p-3 rounded-xl">
                  {capability.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {capability.description}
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

export default PanelIntegration
