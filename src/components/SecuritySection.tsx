import React from 'react';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  FileCheck2,
  DatabaseZap,
  CheckCircle2,
} from 'lucide-react';

const METRICS = [
  { value: '40', label: 'Controles de segurança', detail: 'Proteção, LGPD & Operação' },
  { value: 'AES-256', label: 'Criptografia GCM', detail: 'Proteção de dados sensíveis' },
  { value: 'LGPD', label: 'Conformidade total', detail: 'Lei nº 13.709/2018' },
  { value: '100%', label: 'Controle dos dados', detail: 'Portabilidade e exclusão' },
];

const PILLARS = [
  {
    icon: KeyRound,
    title: 'Autenticação & Anti-Força Bruta',
    points: [
      'Senhas protegidas com hash criptográfico irreversível e política de senha forte',
      'Integração nativa com o Gerenciador de Senhas do Google (Android Credential Manager & Web)',
      'Sessões autenticadas com encerramento remoto de todos os dispositivos conectados',
      'Bloqueio atômico contra força bruta e recuperação segura por código OTP de 6 dígitos',
    ],
  },
  {
    icon: Lock,
    title: 'Privacidade & Proteção de Dados',
    points: [
      'Isolamento estrito dos seus dados financeiros — só você acessa sua conta',
      'Assistente Financeiro 100% local no dispositivo, sem envio de mensagens para IA externa',
      'Criptografia AES-256-GCM para informações sensíveis de perfil e anotações',
      'Limpeza completa do cache local e do histórico do Assistente ao sair da sua conta',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Conformidade LGPD Completa',
    points: [
      'Transparência total com páginas dedicadas de Privacidade, Cookies e Termos',
      'Central granular de cookies com consentimento explícito (opt-in)',
      'Exportação completa de portabilidade dos seus dados em JSON a qualquer momento',
      'Exclusão definitiva da conta e de todo o histórico financeiro em 1 clique',
    ],
  },
  {
    icon: DatabaseZap,
    title: 'Confiabilidade & Disponibilidade',
    points: [
      'Reconexão automática, retry por domínio e recuperação inteligente contra oscilações de rede',
      'Anexos otimizados com visualização segura e exportação protegida de planilhas',
      'Logs estruturados sem exposição de dados pessoais identificáveis (PII)',
      'Rotinas automatizadas de backup, CI de segurança e auditoria contínua (0 vulnerabilidades)',
    ],
  },
];

export const SecuritySection: React.FC = () => {
  return (
    <section id="seguranca" className="py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="velora-dark-feature p-7 sm:p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            {/* Header */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/18 text-emerald-200 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Segurança &amp; Privacidade por Padrão
              </span>
              <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                Seus dados financeiros protegidos em{' '}
                <span className="font-editorial italic font-normal text-emerald-200">
                  nível bancário
                </span>
                .
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/78 leading-relaxed">
                O Finance OS adota 40 controles de segurança e privacidade alinhados à LGPD
                (Lei nº 13.709/2018), garantindo que suas informações pertençam exclusivamente a
                você — com modo privacidade em 1 clique para esconder valores na tela.
              </p>
            </div>

            {/* Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="velora-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <span className="text-2xl sm:text-3xl font-semibold font-mono-numbers text-emerald-300">
                    {m.value}
                  </span>
                  <div className="mt-2">
                    <span className="block text-sm font-semibold text-white">{m.label}</span>
                    <span className="block text-xs text-white/65 mt-0.5">{m.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 4 Security Pillars */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white/[0.06] border border-white/12 p-5 sm:p-6 hover:bg-white/[0.09] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-white/12 border border-white/18 flex items-center justify-center text-teal-200 shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
