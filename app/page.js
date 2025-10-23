"use client";

import {
  Building2,
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  FileText,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Star,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from 'next/navigation';


export default function RealEstateLanding() {
  const router = useRouter();

  function onGetStarted() {
    router.push("/login");
  }

  function onScheduleDemo() {
    window.location.href = "https://api.whatsapp.com/send?phone=5588981632737";
  }

  function onContactSales() {
    window.location.href = "https://api.whatsapp.com/send?phone=5588981632737";
  }

  const features = [
    {
      icon: Building2,
      title: "Gestão de Imóveis",
      description: "Controle completo do seu portfólio imobiliário"
    },
    {
      icon: Users,
      title: "Acompanhamento de Clientes",
      description: "Gerencie leads e relacionamentos com eficiência"
    },
    {
      icon: Calendar,
      title: "Agendamento Inteligente",
      description: "Gestão automatizada de visitas e compromissos"
    },
    {
      icon: BarChart3,
      title: "Análises",
      description: "Insights em tempo real e métricas de desempenho"
    },
    {
      icon: TrendingUp,
      title: "Pipeline de Vendas",
      description: "Visualize e otimize seu processo de vendas"
    },
    {
      icon: FileText,
      title: "Gestão de Documentos",
      description: "Contratos e documentação centralizados"
    }
  ];

  const benefits = [
    "Feche negócios 40% mais rápido",
    "Aumente a produtividade em 60%",
    "Reduza tarefas administrativas",
    "Melhore a satisfação do cliente"
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <style jsx>{`
        @keyframes gradient-flow {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(0, 102, 204, 0.1);
          }
          50% {
            box-shadow: 0 0 40px rgba(0, 102, 204, 0.3);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes rotate-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .gradient-flow {
          background: linear-gradient(
            90deg,
            #0066CC,
            #0080FF,
            #00AAFF,
            #0080FF,
            #0066CC
          );
          background-size: 200% auto;
          animation: gradient-flow 4s ease-in-out infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        .pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        
        .shimmer {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0, 102, 204, 0.1),
            transparent
          );
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        
        .slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        
        .scale-in {
          animation: scale-in 0.6s ease-out forwards;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 102, 204, 0.15);
        }
        
        .bg-pattern {
          background-image: radial-gradient(circle at 1px 1px, rgba(0, 102, 204, 0.05) 1px, transparent 0);
          background-size: 40px 40px;
        }
        
        .rotate-slow {
          animation: rotate-slow 20s linear infinite;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-pattern pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0066CC]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0080FF]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-24 pb-32 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          {/* Floating Badge */}
          <div className="float-animation">
            <Badge variant="outline" className="gap-2 border-[#0066CC]/30 text-[#0066CC] scale-in px-4 py-2">
              <Sparkles className="size-3 animate-pulse" />
              CRM Imobiliário Premium
              <Star className="size-3 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </Badge>
          </div>

          {/* Animated Title */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="slide-up block" style={{ animationDelay: '0.1s' }}>
              Transforme Seu
            </span>
            <span className="gradient-flow block mt-2 text-6xl md:text-8xl" style={{ animationDelay: '0.3s' }}>
              Negócio Imobiliário
            </span>
          </h1>

          {/* Animated Description */}
          <p className="text-xl text-muted-foreground max-w-2xl slide-up" style={{ animationDelay: '0.5s' }}>
            A plataforma CRM mais sofisticada projetada exclusivamente para profissionais do setor imobiliário.
            Simplifique operações, feche mais negócios e escale sem esforço.
          </p>

          {/* Animated Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 slide-up" style={{ animationDelay: '0.7s' }}>
            <Button
              size="lg"
              onClick={onGetStarted}
              className="gap-2 bg-[#0066CC] hover:bg-[#0052A3] text-white pulse-glow group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Começar Agora
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 shimmer" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onScheduleDemo}
              className="border-[#0066CC]/30 text-[#0066CC] hover:bg-[#0066CC]/5 group"
            >
              <Zap className="size-4 mr-2 transition-transform group-hover:rotate-12" />
              Agendar Demo
            </Button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 slide-up" style={{ animationDelay: '0.9s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0066CC] gradient-flow">10K+</div>
              <div className="text-sm text-muted-foreground mt-1">Usuários</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0066CC] gradient-flow">98%</div>
              <div className="text-sm text-muted-foreground mt-1">Satisfação</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0066CC] gradient-flow">R$ 8B+</div>
              <div className="text-sm text-muted-foreground mt-1">Gerenciados</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 slide-up">
            Tudo Que Você Precisa
          </h2>
          <p className="text-muted-foreground text-lg slide-up" style={{ animationDelay: '0.2s' }}>
            Ferramentas poderosas para profissionais imobiliários modernos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="border-border/50 hover:border-[#0066CC]/50 card-hover relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0066CC]/0 to-[#0066CC]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="pt-6 relative z-10">
                  <div className="flex flex-col gap-4">
                    <div className="size-12 rounded-lg bg-[#0066CC]/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                      <feature.icon className="size-6 text-[#0066CC]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-[#0066CC] transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-6 py-24 relative z-10">
        <Card className="border-[#0066CC]/20 bg-gradient-to-br from-[#0066CC]/5 to-transparent relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0066CC]/10 rounded-full blur-3xl rotate-slow" />
          <CardContent className="p-12 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 slide-up">
                  Acelere Seu <span className="gradient-flow">Sucesso</span>
                </h2>
                <p className="text-muted-foreground text-lg mb-8 slide-up" style={{ animationDelay: '0.2s' }}>
                  Junte-se a milhares de profissionais imobiliários de alto desempenho que confiam em nossa plataforma.
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 slide-up group"
                      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                    >
                      <div className="size-8 rounded-full bg-[#0066CC]/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0066CC]/20 transition-all duration-300">
                        <CheckCircle2 className="size-5 text-[#0066CC]" />
                      </div>
                      <span className="text-lg group-hover:text-[#0066CC] transition-colors">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                {[
                  { label: "Usuários Ativos", value: "10K+", delay: "0s" },
                  { label: "Imóveis Gerenciados", value: "R$ 8B+", delay: "0.2s" },
                  { label: "Satisfação do Cliente", value: "98%", delay: "0.4s" }
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="card-hover pulse-glow scale-in"
                    style={{ animationDelay: stat.delay }}
                  >
                    <CardContent className="p-6 relative overflow-hidden">
                      <div className="absolute inset-0 shimmer" />
                      <div className="relative z-10">
                        <div className="text-4xl font-bold mb-2 gradient-flow">
                          {stat.value}
                        </div>
                        <p className="text-muted-foreground">{stat.label}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-24 relative z-10">
        <Card className="border-2 border-[#0066CC]/20 bg-gradient-to-br from-background to-[#0066CC]/5 relative overflow-hidden pulse-glow">
          <div className="absolute inset-0 shimmer" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0066CC]/10 rounded-full blur-3xl rotate-slow" />
          <CardContent className="p-12 text-center relative z-10">
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="float-animation">
                <Sparkles className="size-12 text-[#0066CC] mx-auto animate-pulse" />
              </div>

              <h2 className="text-3xl md:text-5xl font-bold slide-up">
                Pronto Para <span className="gradient-flow">Transformar</span> Seu Negócio?
              </h2>

              <p className="text-muted-foreground text-lg max-w-2xl mx-auto slide-up" style={{ animationDelay: '0.2s' }}>
                Comece seu teste gratuito de 14 dias. Sem cartão de crédito. Cancele quando quiser.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center slide-up" style={{ animationDelay: '0.4s' }}>
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  className="gap-2 bg-[#0066CC] hover:bg-[#0052A3] text-white pulse-glow group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Iniciar Teste Grátis
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 shimmer" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={onContactSales}
                  className="border-[#0066CC]/30 text-[#0066CC] hover:bg-[#0066CC]/5 group"
                >
                  <Building2 className="size-4 mr-2 transition-transform group-hover:scale-110" />
                  Falar com Vendas
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-8 pt-8 flex-wrap scale-in" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#0066CC]" />
                  <span className="text-sm">Sem cartão de crédito</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#0066CC]" />
                  <span className="text-sm">14 dias grátis</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#0066CC]" />
                  <span className="text-sm">Cancele a qualquer momento</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}