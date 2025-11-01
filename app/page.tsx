import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0D090A] font-sans text-white">
      {/* Barra de Navegação Flutuante */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-black/80 backdrop-blur-md border border-white/20 rounded-2xl px-10 py-3 shadow-2xl">
          <div className="flex items-center gap-15">
            {/* Logo */}
            <span className="font-bold text-lg">Gotiko</span>

            {/* Links de Navegação */}
            <div className="flex items-center gap-6">
              <Link 
                href="/" 
                className="hover:text-[#7A2A3D] transition-colors duration-200 font-medium"
              >
                Início
              </Link>
              <Link 
                href="/sobre" 
                className="hover:text-[#7A2A3D] transition-colors duration-200 font-medium"
              >
                Sobre
              </Link> 
            </div>

            {/* Botão de Ação */}
            <button className="bg-[#912F56] hover:bg-[#7A2A3D] px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
              Começar
            </button>
          </div>
        </div>
      </nav>

      <main className="text-center w-full px-4">
        <div className="border border-white/20 rounded-2xl px-16 py-12 max-w-6xl w-full mx-auto backdrop-blur-sm bg-black/10 min-h-[70vh] max-h-[75vh] overflow-y-auto">
          
          {/* Conteúdo Exemplo Preenchido */}
          <div className="space-y-8">
            {/* Título Principal */}
            <h1 className="text-4xl font-bold text-white mb-4">
              Bem-vindo ao <span className="text-[#912F56]">Gotiko</span>
            </h1>
            
            {/* Subtítulo */}
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Somos uma empresa especializada em criar soluções digitais inovadoras 
              e personalizadas para transformar seu negócio.
            </p>

            {/* Seção de Serviços */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-black/30 border border-white/10 rounded-xl p-6 hover:border-[#912F56] transition-all duration-300">
                <div className="w-12 h-12 bg-[#912F56] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-white font-bold">W</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Web Design</h3>
                <p className="text-gray-400 text-sm">
                  Criamos designs modernos e responsivos que encantam seus usuários.
                </p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-xl p-6 hover:border-[#912F56] transition-all duration-300">
                <div className="w-12 h-12 bg-[#912F56] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-white font-bold">D</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Desenvolvimento</h3>
                <p className="text-gray-400 text-sm">
                  Sites e aplicações web de alta performance e qualidade.
                </p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-xl p-6 hover:border-[#912F56] transition-all duration-300">
                <div className="w-12 h-12 bg-[#912F56] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-white font-bold">S</span>
                </div>
                <h3 className="text-lg font-bold mb-2">SEO</h3>
                <p className="text-gray-400 text-sm">
                  Otimização para mecanismos de busca e visibilidade online.
                </p>
              </div>
            </div>

            {/* Seção Sobre */}
            <div className="bg-black/20 border border-white/10 rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-4 text-[#912F56]">Sobre Nós</h2>
              <p className="text-gray-300 mb-4">
                Com mais de 3 anos de experiência no mercado, a Gotiko se destaca 
                pela qualidade e comprometimento com cada projeto.
              </p>
              <p className="text-gray-300">
                Nossa missão é entregar soluções que não apenas atendam, mas superem 
                as expectativas dos nossos clientes.
              </p>
            </div>

            {/* Estatísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#912F56]">50+</div>
                <div className="text-gray-400 text-sm">Projetos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#912F56]">30+</div>
                <div className="text-gray-400 text-sm">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#912F56]">3+</div>
                <div className="text-gray-400 text-sm">Anos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#912F56]">100%</div>
                <div className="text-gray-400 text-sm">Satisfação</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center pt-4">
              <button className="bg-[#912F56] hover:bg-[#7A2A3D] text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
                Começar Projeto
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}