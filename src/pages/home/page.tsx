import { useState, useEffect } from 'react';
import { Logo } from '../../components/feature/Logo';

import { useState, useEffect } from 'react';

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    therapy: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formBody = new URLSearchParams();
    formBody.append('name', formData.name);
    formBody.append('email', formData.email);
    formBody.append('phone', formData.phone);
    formBody.append('therapy', formData.therapy);
    formBody.append('message', formData.message);

    try {
      const response = await fetch('https://readdy.ai/api/form/d67lbama728k8ctu1uj0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', therapy: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      // Optional: display user‑friendly error message
    } finally {
      setIsSubmitting(false);
    }
  };

  const therapies = [
    {
      title: 'Reiki',
      description: 'Técnica de canalização de energia universal para promover equilíbrio físico, mental e emocional.',
      icon: 'ri-hand-heart-line',
      image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Cinesiologia Aplicada',
      description: 'Método que utiliza testes musculares para identificar desequilíbrios e promover a autocura.',
      icon: 'ri-body-scan-line',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Barras de Access',
      description: '32 pontos na cabeça que, quando tocados, liberam limitações e crenças armazenadas.',
      icon: 'ri-mental-health-line',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Aconselhamento Transpessoal',
      description: 'Abordagem terapêutica que integra aspectos psicológicos e espirituais do ser.',
      icon: 'ri-heart-pulse-line',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Fitoenergética',
      description: 'Uso de essências florais e plantas para harmonização energética e emocional.',
      icon: 'ri-leaf-line',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Terapias Integrativas',
      description: 'Combinação de técnicas holísticas personalizadas para cada necessidade individual.',
      icon: 'ri-sparkling-line',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const benefits = [
    { title: 'Redução do Estresse', description: 'Técnicas que promovem relaxamento profundo e paz interior', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80' },
    { title: 'Equilíbrio Emocional', description: 'Harmonização das emoções e sentimentos', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=300&q=80' },
    { title: 'Autoconhecimento', description: 'Jornada de descoberta e conexão consigo mesmo', image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=300&q=80' },
    { title: 'Bem-estar Integral', description: 'Cuidado do corpo, mente e espírito', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=300&q=80' }
  ];

  const faqs = [
    {
      question: 'O que são terapias holísticas?',
      answer: 'Terapias holísticas são práticas que consideram o ser humano de forma integral - corpo, mente e espírito. Elas buscam tratar a causa dos desequilíbrios, não apenas os sintomas, promovendo saúde e bem-estar de forma natural e complementar.'
    },
    {
      question: 'Preciso de indicação médica para fazer as terapias?',
      answer: 'Não é necessário indicação médica. As terapias holísticas são complementares e podem ser realizadas por qualquer pessoa que busque equilíbrio e bem-estar. No entanto, elas não substituem tratamentos médicos convencionais.'
    },
    {
      question: 'Quantas sessões são necessárias?',
      answer: 'O número de sessões varia de acordo com cada pessoa e suas necessidades. Algumas pessoas sentem benefícios já na primeira sessão, enquanto outras podem precisar de um acompanhamento mais prolongado. Na primeira consulta, avaliamos juntos o melhor caminho.'
    },
    {
      question: 'As sessões podem ser online?',
      answer: 'Sim! Algumas terapias podem ser realizadas de forma online, como o Aconselhamento Transpessoal e sessões de Barras de Access à distância. Entre em contato para saber mais sobre as opções disponíveis.'
    },
    {
      question: 'Como funciona o agendamento?',
      answer: 'Você pode agendar sua sessão através do formulário de contato neste site, pelo WhatsApp ou por e-mail. Responderei o mais breve possível para confirmarmos o melhor horário para você.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://readdy.ai/api/search-image?query=serene%20holistic%20therapy%20room%20with%20soft%20natural%20lighting%20candles%20crystals%20plants%20peaceful%20meditation%20space%20warm%20earth%20tones%20wooden%20elements%20zen%20atmosphere%20professional%20wellness%20center%20calming%20environment&width=1920&height=1080&seq=hero001&orientation=landscape"
            alt="Ambiente terapêutico"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 via-teal-800/60 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm mb-6">
              <i className="ri-sparkling-2-fill text-amber-300"></i>
              Terapias Holísticas e Integrativas
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-white leading-tight mb-6">
              Reconecte-se com seu <span className="text-amber-200 italic">Equilíbrio Interior</span>
            </h1>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Psicóloga e terapeuta holística, ofereço um espaço acolhedor para sua jornada de autoconhecimento e cura. Através de técnicas como Reiki, Barras de Access, Cinesiologia e Fitoenergética, ajudo você a encontrar harmonia e bem-estar.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contato" 
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-medium transition-all whitespace-nowrap cursor-pointer"
              >
                <i className="ri-calendar-check-line"></i>
                Agendar Sessão
              </a>
              <a 
                href="#terapias" 
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium transition-all whitespace-nowrap cursor-pointer"
              >
                Conhecer Terapias
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#terapias" className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer">
            <i className="ri-arrow-down-line text-2xl"></i>
          </a>
        </div>
      </section>

      {/* Therapies Section */}
      <section id="terapias" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
              <i className="ri-leaf-line"></i>
              TERAPIAS OFERECIDAS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">
              Caminhos para o seu <span className="text-teal-600">Bem-estar</span>
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Cada terapia é uma ferramenta poderosa de transformação. Conheça as técnicas que utilizo para ajudar você a encontrar equilíbrio e harmonia.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapies.map((therapy, index) => (
              <div 
                key={index}
                className="group bg-stone-50 hover:bg-teal-50 rounded-2xl p-8 transition-all duration-300 hover:shadow-lg cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md mb-6 border-2 border-teal-200">
                  <img src={therapy.image} alt={therapy.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl text-stone-800 mb-3">{therapy.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{therapy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-6/480297457_1175359161258854_2369706400588239404_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=102&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=D1U28vE3ZjMQ7kNvwHZMa5g&_nc_oc=AdmBr2LveBlYw6kCRToHMndzZ54IvxTUaOw73bJF_c-wOW5hHINWu01QySeeiDnlrBY&_nc_zt=23&_nc_ht=scontent-syd2-1.xx&_nc_gid=RFL97Oqn9OZAKdo7yf2rPQ&oh=00_AfvH8APtS3KCAHz-JZR4wUq826662Tc_MZBXkYBoscXHyQ&oe=69953C08"
                  alt="Franciele Trindade"
                  className="w-full h-[500px] object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-teal-200 rounded-full -z-0"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-200 rounded-full -z-0"></div>
            </div>
            <div>
              <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <i className="ri-user-heart-line"></i>
                SOBRE MIM
              </span>
              <h2 className="font-serif text-4xl text-stone-800 mb-6">
                Franciele Trindade
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Sou <strong className="text-stone-800">Franciele Trindade, psicóloga há 16 anos</strong>, especialista em Gestão de Pessoas e Mestre em Gestão e Avaliação da Educação Pública. Minha jornada me levou a descobrir o poder transformador das <strong className="text-stone-800">terapias holísticas e integrativas</strong>.
                </p>
                <p>
                  Ao longo dos anos, me aprofundei em diversas técnicas energéticas como <strong className="text-stone-800">Cinesiologia Aplicada, Aconselhamento Transpessoal, Fitoenergética e Barras de Access</strong>, sempre buscando oferecer o melhor cuidado para cada pessoa que me procura.
                </p>
                <p>
                  Acredito que cada ser humano possui dentro de si a capacidade de se curar e se transformar. Meu papel é ser uma facilitadora nesse processo, oferecendo ferramentas e um espaço seguro para que você possa reconectar-se com sua essência.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl">
                  <i className="ri-award-line text-teal-600 text-xl"></i>
                  <span className="text-sm text-stone-700">Psicóloga CRP</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl">
                  <i className="ri-graduation-cap-line text-teal-600 text-xl"></i>
                  <span className="text-sm text-stone-700">Mestre em Educação</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl">
                  <i className="ri-heart-pulse-line text-teal-600 text-xl"></i>
                  <span className="text-sm text-stone-700">Terapeuta Holística</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
              <i className="ri-youtube-line"></i>
              CONTEÚDOS GRATUITOS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">
              Meditações e <span className="text-teal-600">Relaxamentos</span>
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Acesse gratuitamente meditações guiadas, técnicas de relaxamento e conteúdos sobre bem-estar no meu canal do YouTube. Pratique em casa e transforme sua rotina.
            </p>
          </div>

          {/* Featured Video */}
          <div className="mb-12">
            <div className="bg-stone-100 rounded-3xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.youtube.com/embed/a_z1d2N9aoc"
                    title="Apresentação do Canal - Franciele Trindade"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div>
                  <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-medium mb-4">
                    <i className="ri-star-fill"></i>
                    APRESENTAÇÃO DO CANAL
                  </span>
                  <h3 className="font-serif text-2xl text-stone-800 mb-4">
                    Conheça meu trabalho e minha missão
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-6">
                    Sou Franciele Trindade, psicóloga há 16 anos, e criei este canal para compartilhar técnicas de meditação, relaxamento e autoconhecimento. Aqui você encontra ferramentas práticas para cuidar da sua saúde mental e emocional, promovendo equilíbrio e bem-estar no seu dia a dia.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1 text-sm text-stone-500">
                      <i className="ri-time-line"></i>
                      Vídeos semanais
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-stone-500">
                      <i className="ri-heart-line"></i>
                      Conteúdo gratuito
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                id: 'meditando-cores',
                embedId: 'VIDEO_ID_1',
                title: 'Meditando com Cores',
                description: 'Uma meditação guiada utilizando a visualização de cores para promover relaxamento profundo e equilíbrio dos chakras. Ideal para momentos de estresse.',
                duration: '10 min',
                category: 'Meditação',
                thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80'
              },
              {
                id: 'relaxamento-jacobson',
                embedId: 'VIDEO_ID_2',
                title: 'Relaxamento Progressivo de Jacobson',
                description: 'Técnica cientificamente comprovada de relaxamento muscular progressivo. Perfeita para aliviar tensões físicas e mentais acumuladas.',
                duration: '7 min',
                category: 'Relaxamento',
                thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80'
              },
              {
                id: 'meditando-mandalas',
                embedId: 'VIDEO_ID_3',
                title: 'Meditando com Mandalas',
                description: 'Meditação contemplativa com mandalas para acalmar a mente, desenvolver foco e despertar a criatividade interior.',
                duration: '9 min',
                category: 'Meditação',
                thumbnail: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80'
              },
              {
                id: 'luz-leveza',
                embedId: 'VIDEO_ID_4',
                title: 'Luz e Leveza',
                description: 'Meditação para conectar-se com a luz interior, liberando peso emocional e cultivando sensação de leveza e paz.',
                duration: '8 min',
                category: 'Meditação',
                thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80'
              },
              {
                id: 'eu-outros',
                embedId: 'VIDEO_ID_5',
                title: 'Eu e os Outros',
                description: 'Reflexão guiada sobre relacionamentos interpessoais, limites saudáveis e a importância do autoconhecimento nas relações.',
                duration: '17 min',
                category: 'Reflexão',
                thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80'
              },
              {
                id: 'balanceamento',
                embedId: 'VIDEO_ID_6',
                title: 'Balanceamento Muscular',
                description: 'Técnica de cinesiologia para equilibrar a energia do corpo através de movimentos conscientes e respiração.',
                duration: '12 min',
                category: 'Técnica',
                thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
              }
            ].map((video, index) => (
              <div 
                key={index}
                className="group bg-stone-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative aspect-video bg-stone-200 overflow-hidden">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <a 
                    href="https://www.youtube.com/@francieletrindade303" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <div className="w-16 h-16 flex items-center justify-center bg-white/90 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <i className="ri-play-fill text-2xl text-teal-600"></i>
                    </div>
                  </a>
                </div>
                <div className="p-6">
                  <span className="inline-flex items-center gap-1 bg-teal-100 text-teal-700 px-2 py-1 rounded-full text-xs font-medium mb-3">
                    {video.category}
                  </span>
                  <h3 className="font-serif text-lg text-stone-800 mb-2 group-hover:text-teal-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA to YouTube */}
          <div className="text-center">
            <a 
              href="https://www.youtube.com/@francieletrindade303" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap"
            >
              <i className="ri-youtube-fill text-xl"></i>
              Acessar Canal no YouTube
              <i className="ri-external-link-line"></i>
            </a>
            <p className="text-stone-500 text-sm mt-4">
              Inscreva-se e ative as notificações para não perder nenhum conteúdo!
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial/Quote Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <i className="ri-double-quotes-l text-6xl text-teal-200 mb-6"></i>
          <blockquote className="font-serif text-2xl md:text-3xl text-stone-700 leading-relaxed mb-8">
            "A cura começa quando nos permitimos olhar para dentro. Cada pessoa carrega em si a sabedoria necessária para sua própria transformação. Meu papel é apenas iluminar o caminho."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-1/277766964_395746065886838_474032283719765456_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=244524&_nc_ohc=PIrw0n-lcT4Q7kNvwEcepWk&_nc_oc=AdlRSrbGoJFNFbGPW3uyvP7p2YAIVGdQOgoVjg1812jDWfLFEYXf_kykkb7Y7K_78WA&_nc_zt=24&_nc_ht=scontent-syd2-1.xx&_nc_gid=FXGAz8JDdxuFcDHnMYK5sg&oh=00_AfuXIBH10HEYUKgjFfzS6UyVE-UFJ_C9a1CofZi_fauykg&oe=699528C5" 
              alt="Franciele Trindade" 
              className="w-14 h-14 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="font-medium text-stone-800">Franciele Trindade</p>
              <p className="text-sm text-stone-500">Psicóloga e Terapeuta Holística</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefícios" className="py-24 bg-teal-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-teal-200 text-sm font-medium mb-4">
              <i className="ri-sparkling-line"></i>
              BENEFÍCIOS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Transforme sua Vida
            </h2>
            <p className="text-teal-100 max-w-2xl mx-auto">
              As terapias holísticas proporcionam benefícios profundos e duradouros para sua saúde física, mental e emocional.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-teal-700/50 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-teal-700 transition-all duration-300"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400 mx-auto mb-6 shadow-md">
                  <img src={benefit.image} alt={benefit.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl text-white mb-3">{benefit.title}</h3>
                <p className="text-teal-100 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
              <i className="ri-route-line"></i>
              COMO FUNCIONA
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">
              Sua Jornada de Cura
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Contato Inicial', description: 'Entre em contato para conversarmos sobre suas necessidades', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80' },
              { step: '02', title: 'Avaliação', description: 'Na primeira sessão, fazemos uma avaliação completa', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
              { step: '03', title: 'Tratamento', description: 'Aplicamos as terapias mais adequadas para você', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=300&q=80' },
              { step: '04', title: 'Transformação', description: 'Acompanhamos sua evolução e ajustamos o tratamento', image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=300&q=80' }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-serif text-teal-100 mb-4">{item.step}</div>
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md mb-4 border-2 border-teal-200">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl text-stone-800 mb-2">{item.title}</h3>
                <p className="text-stone-600 text-sm">{item.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 right-0 w-1/2 border-t-2 border-dashed border-teal-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-stone-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
              <i className="ri-question-answer-line"></i>
              DÚVIDAS FREQUENTES
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">
              Perguntas e Respostas
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                >
                  <span className="font-medium text-stone-800 pr-4">{faq.question}</span>
                  <i className={`ri-arrow-down-s-line text-xl text-teal-600 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === index ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="px-6 pb-6 text-stone-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <i className="ri-mail-send-line"></i>
                ENTRE EM CONTATO
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-6">
                Agende sua Sessão
              </h2>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Dê o primeiro passo em direção ao seu bem-estar. Preencha o formulário ou entre em contato diretamente pelos canais abaixo.
              </p>
              <div className="space-y-6">
                <a href="https://wa.me/5577999615402" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl hover:bg-teal-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 flex items-center justify-center bg-green-500 rounded-xl">
                    <i className="ri-whatsapp-line text-xl text-white"></i>
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">WhatsApp</p>
                    <p className="font-medium text-stone-800">(77) 99961-5402</p>
                  </div>
                </a>
                <a href="mailto:Franciele.trindade.terapias@gmail.com" className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl hover:bg-teal-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 flex items-center justify-center bg-teal-600 rounded-xl">
                    <i className="ri-mail-line text-xl text-white"></i>
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">E-mail</p>
                    <p className="font-medium text-stone-800">Franciele.trindade.terapias@gmail.com</p>
                  </div>
                </a>
                <a href="https://youtube.com/channel/UCcJb7D_gjjgKKggu89Fj9sQ" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl hover:bg-teal-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 flex items-center justify-center bg-red-500 rounded-xl">
                    <i className="ri-youtube-line text-xl text-white"></i>
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">YouTube</p>
                    <p className="font-medium text-stone-800">Canal Franciele Trindade</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="bg-stone-50 rounded-3xl p-8">
              {submitSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mb-6">
                    <i className="ri-check-line text-4xl text-green-600"></i>
                  </div>
                  <h3 className="font-serif text-2xl text-stone-800 mb-3">Mensagem Enviada!</h3>
                  <p className="text-stone-600 mb-6">Obrigada pelo contato. Retornarei em breve para agendar sua sessão.</p>
                  <button 
                    onClick={() => setSubmitSuccess(false)}
                    className="text-teal-600 font-medium hover:text-teal-700 cursor-pointer"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form id="contact-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Nome completo</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">E-mail</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Telefone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Terapia de interesse</label>
                    <select
                      name="therapy"
                      required
                      value={formData.therapy}
                      onChange={(e) => setFormData({ ...formData, therapy: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm cursor-pointer"
                    >
                      <option value="">Selecione uma opção</option>
                      <option value="Reiki">Reiki</option>
                      <option value="Cinesiologia Aplicada">Cinesiologia Aplicada</option>
                      <option value="Barras de Access">Barras de Access</option>
                      <option value="Aconselhamento Transpessoal">Aconselhamento Transpessoal</option>
                      <option value="Fitoenergética">Fitoenergética</option>
                      <option value="Terapias Integrativas">Terapias Integrativas</option>
                      <option value="Não sei ainda">Não sei ainda</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Mensagem</label>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm resize-none"
                      placeholder="Conte um pouco sobre o que você busca..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <i className="ri-send-plane-line"></i>
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img 
                  src="https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-1/277766964_395746065886838_474032283719765456_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=244524&_nc_ohc=PIrw0n-lcT4Q7kNvwEcepWk&_nc_oc=AdlRSrbGoJFNFbGPW3uyvP7p2YAIVGdQOgoVjg1812jDWfLFEYXf_kykkb7Y7K_78WA&_nc_zt=24&_nc_ht=scontent-syd2-1.xx&_nc_gid=FXGAz8JDdxuFcDHnMYK5sg&oh=00_AfuXIBH10HEYUKgjFfzS6UyVE-UFJ_C9a1CofZi_fauykg&oe=699528C5" 
                  alt="Franciele Trindade Terapias" 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <span className="font-serif text-xl">Franciele Terapias</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed mb-6">
                Terapias holísticas e integrativas para seu equilíbrio físico, mental e emocional. Reconecte-se com sua essência.
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/francieleterapias" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-teal-600 rounded-full transition-colors cursor-pointer">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="https://wa.me/5577999615402" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-green-600 rounded-full transition-colors cursor-pointer">
                  <i className="ri-whatsapp-line"></i>
                </a>
                <a href="https://youtube.com/channel/UCcJb7D_gjjgKKggu89Fj9sQ" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-red-600 rounded-full transition-colors cursor-pointer">
                  <i className="ri-youtube-line"></i>
                </a>
                <a href="mailto:Franciele.trindade.terapias@gmail.com" className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-teal-600 rounded-full transition-colors cursor-pointer">
                  <i className="ri-mail-line"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-6">Terapias</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li><a href="#terapias" className="hover:text-white transition-colors cursor-pointer">Reiki</a></li>
                <li><a href="#terapias" className="hover:text-white transition-colors cursor-pointer">Cinesiologia Aplicada</a></li>
                <li><a href="#terapias" className="hover:text-white transition-colors cursor-pointer">Barras de Access</a></li>
                <li><a href="#terapias" className="hover:text-white transition-colors cursor-pointer">Aconselhamento Transpessoal</a></li>
                <li><a href="#terapias" className="hover:text-white transition-colors cursor-pointer">Fitoenergética</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-6">Contato</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li className="flex items-center gap-2">
                  <i className="ri-phone-line text-teal-400"></i>
                  (77) 99961-5402
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-mail-line text-teal-400"></i>
                  Franciele.trindade.terapias@gmail.com
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm">
              © 2024 Franciele Trindade Terapias. Todos os direitos reservados.
            </p>
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-white text-sm transition-colors cursor-pointer">
              Powered by Readdy
            </a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a 
        href="https://wa.me/5577999615402" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-50 cursor-pointer"
      >
        <i className="ri-whatsapp-line text-2xl"></i>
      </a>
    </div>
  );
};

export default HomePage;
