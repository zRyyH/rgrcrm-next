"use client";

import { Building2, Home, KeyRound, TrendingUp, Shield, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPageWrapper({ children }) {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 dark:from-blue-950 dark:via-blue-900 dark:to-slate-900 animate-fadeSlideIn">
            <div className="grid min-h-screen lg:grid-cols-2">
                {/* Left side - Branding */}
                <div className="relative hidden flex-col items-center justify-center p-12 lg:flex">
                    <div className="absolute top-12 left-12 z-20">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 shadow-lg">
                                <Building2 className="h-7 w-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-blue-900 dark:text-white">
                                    RGR CRM
                                </h1>
                                <p className="text-sm text-blue-700 dark:text-blue-300">
                                    Gestão Profissional de Imóveis
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-20 w-full max-w-xl space-y-8">
                        <div>
                            <h2 className="mb-4 text-4xl font-bold leading-tight text-blue-900 dark:text-white">
                                Gerencie seu negócio imobiliário com confiança
                            </h2>
                            <p className="text-lg text-blue-700 dark:text-blue-300">
                                Plataforma completa para gestão de imóveis, relacionamento com clientes e acompanhamento de vendas.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Card className="border-blue-200 bg-white/80 backdrop-blur dark:border-blue-800 dark:bg-blue-900/30">
                                <CardContent className="flex items-start gap-4 p-6">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800">
                                        <Home className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                    </div>
                                    <div>
                                        <h3 className="mb-1 font-semibold text-blue-900 dark:text-white">
                                            Portfólio de Imóveis
                                        </h3>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            Gerencie imóveis ilimitados com análises detalhadas e insights
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-blue-200 bg-white/80 backdrop-blur dark:border-blue-800 dark:bg-blue-900/30">
                                <CardContent className="flex items-start gap-4 p-6">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800">
                                        <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                    </div>
                                    <div>
                                        <h3 className="mb-1 font-semibold text-blue-900 dark:text-white">
                                            Análise de Vendas
                                        </h3>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            Acompanhe o desempenho e identifique oportunidades em tempo real
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-blue-200 bg-white/80 backdrop-blur dark:border-blue-800 dark:bg-blue-900/30">
                                <CardContent className="flex items-start gap-4 p-6">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800">
                                        <KeyRound className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                    </div>
                                    <div>
                                        <h3 className="mb-1 font-semibold text-blue-900 dark:text-white">
                                            Acesso Seguro
                                        </h3>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            Segurança de nível empresarial com permissões baseadas em funções
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-blue-200 bg-white/80 backdrop-blur dark:border-blue-800 dark:bg-blue-900/30">
                                <CardContent className="flex items-start gap-4 p-6">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800">
                                        <Users className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                    </div>
                                    <div>
                                        <h3 className="mb-1 font-semibold text-blue-900 dark:text-white">
                                            Gestão de Clientes
                                        </h3>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            Centralize informações e histórico completo de todos os seus clientes
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    <div className="absolute bottom-12 left-12 z-20 flex items-center gap-6 text-sm text-blue-700 dark:text-blue-400">
                        <a href="#" className="hover:text-blue-900 dark:hover:text-blue-200">
                            Política de Privacidade
                        </a>
                        <a href="#" className="hover:text-blue-900 dark:hover:text-blue-200">
                            Termos de Serviço
                        </a>
                        <a href="#" className="hover:text-blue-900 dark:hover:text-blue-200">
                            Suporte
                        </a>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
                    <div className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                </div>

                {/* Right side - Login form */}
                <div className="flex items-center justify-center p-8">
                    <div className="w-full max-w-md">
                        <div className="mb-8 text-center lg:hidden">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-xl">
                                <Building2 className="h-9 w-9 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold text-blue-900 dark:text-white">
                                RealEstate CRM
                            </h1>
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                                Gestão Profissional de Imóveis
                            </p>
                        </div>

                        <Card className="border-blue-200 bg-white/90 shadow-2xl backdrop-blur dark:border-blue-800 dark:bg-blue-950/50">
                            <CardContent className="p-8">{children}</CardContent>
                        </Card>

                        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-blue-700 dark:text-blue-400">
                            <Shield className="h-4 w-4" />
                            <span>Seus dados são protegidos com criptografia de ponta a ponta</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}