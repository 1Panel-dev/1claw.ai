import { ArrowRight, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 -z-10" />

      {/* Mesh Gradient Overlay */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-40 -z-10" />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full filter blur-3xl opacity-20 animate-glow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full filter blur-3xl opacity-20 animate-glow" style={{ animationDelay: '1s' }} />

      {/* Final CTA Section */}
      <div className="border-b border-white/10">
        <div className="section-container py-20 relative z-10 text-white">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-gray-300 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              立即让你的闲置服务器<span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">"活起来"</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed mb-8">
              <p>
                过去的十年，我们用 1Panel 这类工具学会了"更优雅地管理服务器"。
              </p>
              <p>
                接下来的十年，是让服务器反过来管理我们的时间、任务和业务。
              </p>
              <p className="text-xl font-semibold text-white">
                从 1Claw 开始，让你的第一台"会自己干活的服务器"上线。
              </p>
            </div>
            <a
              href="#quick-start"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg shadow-lg card-hover"
            >
              立即开始使用 1Claw
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="section-container py-12 text-white relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">1C</span>
              </div>
              <span className="text-xl font-bold">1Claw</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              让你的服务器，长出一只 24/7 的 AI 爪子
            </p>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="font-semibold mb-4">产品</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#what-is" className="hover:text-purple-400 transition-colors">
                  什么是 1Claw
                </a>
              </li>
              <li>
                <a href="#why-need" className="hover:text-purple-400 transition-colors">
                  为什么选择
                </a>
              </li>
              <li>
                <a href="#use-cases" className="hover:text-purple-400 transition-colors">
                  使用场景
                </a>
              </li>
              <li>
                <a href="#quick-start" className="hover:text-purple-400 transition-colors">
                  快速开始
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-semibold mb-4">资源</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  使用文档
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  API 文档
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  示例项目
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  更新日志
                </a>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div>
            <h4 className="font-semibold mb-4">社区</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Telegram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  问题反馈
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> by 1Claw Team
            </div>
            <div>
              © {currentYear} 1Claw. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-purple-400 transition-colors">
                隐私政策
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                使用条款
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
