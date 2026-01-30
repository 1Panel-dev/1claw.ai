import { ArrowRight, Github, BookOpen } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 -z-10" />

      {/* Mesh Gradient Overlay */}
      <div className="absolute inset-0 opacity-30 -z-10">
        <div className="absolute inset-0 bg-gradient-mesh" />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }} />

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            让你的服务器，长出一只
            <br />
            <span className="text-gradient">24/7 的 AI 爪子</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up">
            1Claw 基于 1Panel 一键部署 OpenClaw / Moltbot，把 WhatsApp、Telegram、Discord
            等聊天工具变成你的运维面板、团队助手和个人操作系统。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-slide-up">
            <a
              href="#quick-start"
              className="group bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg flex items-center card-hover"
            >
              一键在 1Panel 安装 1Claw
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/90 backdrop-blur-sm text-gray-700 px-6 py-4 rounded-xl hover:bg-white transition-all duration-300 font-semibold border border-gray-200 flex items-center shadow-lg hover:shadow-xl card-hover"
              >
                <BookOpen className="mr-2" size={20} />
                查看文档
              </a>
              <a
                href="#"
                className="bg-gray-900 text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 font-semibold flex items-center shadow-lg hover:shadow-xl card-hover"
              >
                <Github className="mr-2" size={20} />
                GitHub
              </a>
            </div>
          </div>

          {/* Bottom Tags */}
          <div className="flex flex-wrap gap-3 justify-center items-center text-sm text-gray-700 animate-fade-in">
            <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-200 font-medium shadow-sm">
              🔒 自托管
            </span>
            <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-indigo-200 font-medium shadow-sm">
              🌟 开源
            </span>
            <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-200 font-medium shadow-sm">
              🚀 基于 1Panel
            </span>
            <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-200 font-medium shadow-sm">
              🤖 支持 OpenClaw / Moltbot
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
