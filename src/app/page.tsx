"use client";
import emailjs from '@emailjs/browser';
import React, { useState, useEffect } from 'react';
import { Camera, Video, Edit, Scissors, Play, Mail, Phone, Instagram, Send, CheckCircle, Menu, X } from 'lucide-react';

export default function VideoEditingLanding() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    tipoServico: '',
    prazo: '',
    detalhes: '',
    minutagem: '',
    pessoas: '',
    estilo: '',
    musical: false,
    logos: '',
    legenda: '',
    observacoes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Inicializar EmailJS com seu User ID
  useEffect(() => {
    emailjs.init('_fi0R9BsF0Mi4uz_3'); // Seu User ID real
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const serviceId = 'service_imkt49r';
      const templateId = 'template_e8vxh8h';
      
      // Parâmetros do template com ajuste para destinatário
      const templateParams = {
        nome: formData.nome,
        empresa: formData.empresa || 'Não informado',
        email: formData.email, // Email do cliente
        telefone: formData.telefone || 'Não informado',
        tipoServico: formData.tipoServico,
        prazo: formData.prazo,
        detalhes: formData.detalhes,
        minutagem: formData.minutagem || 'Não especificado',
        pessoas: formData.pessoas || 'Não especificado',
        estilo: formData.estilo || 'Não especificado',
        musical: formData.musical ? 'Sim' : 'Não',
        logos: formData.logos || 'Não especificado',
        legenda: formData.legenda || 'Não especificado',
        observacoes: formData.observacoes || 'Nenhuma observação adicional',
        dataEnvio: new Date().toLocaleString('pt-BR'),
        // Adicionando seu email como destinatário fixo
        to_email: 'ewertonfreelancerdrive@gmail.com' // SEU EMAIL AQUI
      };

      // Enviando email com parâmetros ajustados
      const response = await emailjs.send(serviceId, templateId, templateParams);

      if (response.status === 200) {
        console.log('Email enviado com sucesso!', response);
        setIsSubmitted(true);

        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            nome: '',
            empresa: '',
            email: '',
            telefone: '',
            tipoServico: '',
            prazo: '',
            detalhes: '',
            minutagem: '',
            pessoas: '',
            estilo: '',
            musical: false,
            logos: '',
            legenda: '',
            observacoes: ''
          });
        }, 5000);
      } else {
        throw new Error('Falha ao enviar email');
      }
    } catch (err) {
      console.error('Erro ao enviar email:', err);
      setError('Erro ao enviar solicitação. Tente novamente ou entre em contato diretamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0908] relative overflow-hidden">
      {/* Background com padrão geométrico */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34h11v11H36zm0-14h11V9H36zM9 34h11v11H9zm0-14h11V9H9z' fill='%2389c2d9'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}
        />
      </div>

      {/* Elementos decorativos flutuantes */}
      <div className="absolute top-1/4 left-1/4 w-40 h-40 md:w-64 md:h-64 rounded-full bg-[#a9d6e5] opacity-5 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 md:w-64 md:h-64 rounded-full bg-[#2c7da0] opacity-5 blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-3/4 left-1/2 w-32 h-32 md:w-48 md:h-48 rounded-full bg-[#a9d6e5] opacity-3 blur-2xl animate-pulse-slow"></div>

      {/* Header */}
      <header className="bg-[#252422] shadow-2xl border-b border-[#403d39] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="/edicaologo.png"
                alt="Edição Profissional"
                className="h-10 w-10 md:h-15 md:w-15 object-contain relative z-10"
              />
              <h1 className="text-xl md:text-2xl font-bold text-white">Edição Profissional</h1>
            </div>
            
            {/* Menu para desktop */}
            <nav className="hidden md:flex space-x-6 lg:space-x-8">
              <a href="#sobre" className="text-white hover:text-[#a9d6e5] transition-colors font-medium text-sm lg:text-base">Sobre</a>
              <a href="#servicos" className="text-white hover:text-[#a9d6e5] transition-colors font-medium text-sm lg:text-base">Serviços</a>
              <a href="#formulario" className="text-white hover:text-[#a9d6e5] transition-colors font-medium text-sm lg:text-base">Orçamento</a>
            </nav>
            
            {/* Botão do menu mobile */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
          
          {/* Menu mobile */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-3">
                <a href="#sobre" className="text-white hover:text-[#a9d6e5] transition-colors font-medium">Sobre</a>
                <a href="#servicos" className="text-white hover:text-[#a9d6e5] transition-colors font-medium">Serviços</a>
                <a href="#formulario" className="text-white hover:text-[#a9d6e5] transition-colors font-medium">Orçamento</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-white">
            Transformo suas ideias em <span className="bg-gradient-to-r from-[#a9d6e5] to-[#2c7da0] bg-clip-text text-transparent">vídeos incríveis</span>
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-gray-300">
            Edição profissional de reels, TikToks e vídeos institucionais
          </p>
          <a 
            href="#formulario" 
            className="inline-block bg-gradient-to-r from-[#a9d6e5] to-[#2c7da0] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg text-base md:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            Solicitar Orçamento
          </a>
        </div>
      </section>

      {/* Sobre Mim */}
      <section id="sobre" className="py-16 md:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#252422] rounded-2xl p-6 md:p-8 lg:p-12 shadow-2xl border border-[#403d39]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Sobre Mim</h3>
                <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 leading-relaxed">
                  Sou ewerton Pinheiro especialista em edição de vídeos com anos de experiência em criar conteúdos 
                  dinâmicos e magnéticos que engajam e convertem para os clientes. Domino as principais ferramentas do mercado,
                  incluindo Adobe Premiere, After Effects e CapCut Pro, entrego resultados profissionais de alta qualidade.
                  Além disso, sou um exímio designer no Photoshop, produzindo criações visuais impactantes e alinhadas às necessidades do cliente.
                </p>
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div className="flex items-center space-x-3">
                    <img
                      src="/premier.png"
                      alt="premier"
                      className="h-14 w-14 md:h-14 md:w-14"
                    />
                    <span className="font-medium md:font-semibold text-white text-sm md:text-base">Premiere Pro</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <img
                      src="/after.png"
                      alt="after"
                      className="h-14 w-14 md:h-14 md:w-14"
                    />
                    <span className="font-medium md:font-semibold text-white text-sm md:text-base">After Effects</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <img
                      src="/photoshop.png"
                      alt="after"
                      className="h-14 w-14 md:h-14 md:w-14"
                    />
                    <span className="font-medium md:font-semibold text-white text-sm md:text-base">Photoshop</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <img
                      src="/capcut.png"
                      alt="after"
                      className="h-14 w-14 md:h-14 md:w-14"
                    />
                    <span className="font-medium md:font-semibold text-white text-sm md:text-base">Cap Cut Pro - PC</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center mt-8 lg:mt-0">
                <div className="w-56 h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-r from-[#a9d6e5] to-[#2c7da0] rounded-full flex items-center justify-center p-2">
                  <div className="w-full h-full bg-[#403d39] rounded-full flex items-center justify-center relative">
                    <img
                      src="/perfil.png"
                      alt="Perfil"
                      className="h-52 w-52 md:h-60 md:w-60 lg:h-76 lg:w-76 object-contain rounded-full relative z-10"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-16 md:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Meus Serviços</h3>
            <p className="text-base md:text-lg text-gray-300">Soluções completas para todas as suas necessidades de vídeo</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#252422] p-5 md:p-6 rounded-xl shadow-2xl border border-[#403d39] hover:border-[#a9d6e5]/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/tiktok.png"
                alt="after"
                className="h-14 w-14 md:h-14 md:w-14"
              />
              <h4 className="text-lg md:text-xl font-semibold text-white mb-2">Reels & TikToks</h4>
              <p className="text-gray-400 text-sm md:text-base">Edição dinâmica e envolvente para redes sociais</p>
            </div>

            <div className="bg-[#252422] p-5 md:p-6 rounded-xl shadow-2xl border border-[#403d39] hover:border-[#a9d6e5]/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/youtube.png"
                alt="after"
                className="h-14 w-14 md:h-14 md:w-14"
              />
              <h4 className="text-lg md:text-xl font-semibold text-white mb-2">Cortes de Lives</h4>
              <p className="text-gray-400 text-sm md:text-base">Transformo suas lives em conteúdos de destaque</p>
            </div>

            <div className="bg-[#252422] p-5 md:p-6 rounded-xl shadow-2xl border border-[#403d39] hover:border-[#a9d6e5]/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/empresa.png"
                alt="after"
                className="h-14 w-14 md:h-14 md:w-14"
              />
              <h4 className="text-lg md:text-xl font-semibold text-white mb-2">Vídeos Institucionais</h4>
              <p className="text-gray-400 text-sm md:text-base">Conteúdo profissional para empresas</p>
            </div>

            <div className="bg-[#252422] p-5 md:p-6 rounded-xl shadow-2xl border border-[#403d39] hover:border-[#a9d6e5]/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/edicao.png"
                alt="after"
                className="h-14 w-14 md:h-14 md:w-14"
              />
              <h4 className="text-lg md:text-xl font-semibold text-white mb-2">Edição Personalizada</h4>
              <p className="text-gray-400 text-sm md:text-base">Baseada nas suas ideias e necessidades específicas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section id="formulario" className="py-16 md:py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Solicite seu Orçamento</h3>
            <p className="text-base md:text-lg text-gray-300">Conte-me sobre seu projeto e receba uma proposta personalizada</p>
          </div>

          <div className="bg-[#252422] rounded-2xl shadow-2xl border border-[#403d39] overflow-hidden">
            {isSubmitted ? (
              <div className="p-8 md:p-12 text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 md:h-10 md:w-10 text-white" />
                </div>
                <h4 className="text-xl md:text-2xl font-semibold text-white mb-4">Solicitação Enviada!</h4>
                <p className="text-gray-300 text-base md:text-lg">Sua solicitação foi enviada com sucesso para meu email. Retornarei em breve com o orçamento personalizado.</p>
              </div>
            ) : (
              <div className="p-6 md:p-8">
                {error && (
                  <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
                    <p className="text-red-400 text-sm flex items-center">
                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {error}
                    </p>
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Nome Completo *</label>
                      <input
                        type="text"
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Empresa/Organização</label>
                      <input
                        type="text"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Telefone</label>
                      <input
                        type="tel"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Tipo de Serviço *</label>
                      <select
                        name="tipoServico"
                        value={formData.tipoServico}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      >
                        <option value="">Selecione o tipo de serviço</option>
                        <option value="reels">Edição de Reels</option>
                        <option value="tiktok">Vídeos para TikTok</option>
                        <option value="lives">Cortes de Lives</option>
                        <option value="institucional">Vídeo Institucional</option>
                        <option value="personalizado">Edição Personalizada</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Prazo Desejado *</label>
                      <input
                        type="date"
                        name="prazo"
                        value={formData.prazo}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-white mb-2">Descrição do Projeto *</label>
                    <textarea
                      name="detalhes"
                      value={formData.detalhes}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      placeholder="Descreva sua ideia, objetivos do vídeo, público-alvo, estilo desejado..."
                      className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                    ></textarea>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-white mb-2">Minutagens ou Trechos Específicos</label>
                    <textarea
                      name="minutagem"
                      value={formData.minutagem}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Ex: 00:15-00:30, 02:45-03:15, focar na fala do diretor..."
                      className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                    ></textarea>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-white mb-2">Pessoas em Destaque</label>
                    <textarea
                      name="pessoas"
                      value={formData.pessoas}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Liste as pessoas que devem aparecer mais, seus cargos e qualquer informação relevante..."
                      className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Estilo/Essência Desejada</label>
                      <input
                        type="text"
                        name="estilo"
                        value={formData.estilo}
                        onChange={handleInputChange}
                        placeholder="Ex: parceria, acolhimento, profissional..."
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Logos Necessárias</label>
                      <input
                        type="text"
                        name="logos"
                        value={formData.logos}
                        onChange={handleInputChange}
                        placeholder="Ex: Logo da empresa, parceiros..."
                        className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-white mb-2">Legenda/Título</label>
                    <input
                      type="text"
                      name="legenda"
                      value={formData.legenda}
                      onChange={handleInputChange}
                      placeholder='Ex: "Uma jornada de transformação"'
                      className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                    />
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        name="musical"
                        id="musical"
                        checked={formData.musical}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-[#468faf] focus:ring-[#89c2d9] border-gray-600 bg-[#403d39] rounded"
                      />
                      <label htmlFor="musical" className="ml-3 block text-sm text-white">
                        Precisa de trilha sonora/música de fundo
                      </label>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-medium text-white mb-2">Observações Adicionais</label>
                    <textarea
                      name="observacoes"
                      value={formData.observacoes}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Qualquer informação adicional, referências, arquivos que enviará por email..."
                      className="w-full px-4 py-3 bg-[#403d39] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#468faf] focus:border-transparent transition-all border border-transparent hover:border-[#89c2d9]/30 placeholder-gray-500"
                    ></textarea>
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={isLoading || !formData.nome || !formData.email || !formData.tipoServico || !formData.prazo || !formData.detalhes}
                      className="bg-gradient-to-r from-[#89c2d9] to-[#468faf] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg text-base md:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center mx-auto disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 mr-2" />
                          Enviar Solicitação
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#252422] text-white py-10 md:py-12 mt-16 md:mt-20 border-t border-[#403d39]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-[#89c2d9] to-[#468faf] rounded-lg flex items-center justify-center">
                  <Video className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Editor Pro</h3>
              </div>
              <p className="text-gray-400 text-sm md:text-base">Transformando suas ideias em vídeos profissionais que engajam e convertem.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#89c2d9]">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-[#89c2d9]" />
                  <span className="text-gray-400 text-sm md:text-base">ewertonfreelancerdrive@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-[#89c2d9]" />
                  <span className="text-gray-400 text-sm md:text-base">(92) 98129-9699</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#89c2d9]">Serviços</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>Edição de Reels</li>
                <li>Vídeos para TikTok</li>
                <li>Cortes de Lives</li>
                <li>Vídeos Institucionais</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#403d39] mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Ewerton Pinheiro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}