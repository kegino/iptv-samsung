export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Preciso comprar TV Box ou aparelho externo para usar IPTV na Smart TV Samsung?",
    a: "Não. Nossa lista IPTV Samsung foi otimizada para rodar diretamente nos players oficiais da loja Samsung Apps no sistema Tizen OS (modelos Crystal UHD, QLED, Neo QLED, OLED e séries 2018 a 2026). Você instala o aplicativo pelo controle remoto e assiste sem cabos extras.",
  },
  {
    q: "Quais aplicativos funcionam melhor na loja Samsung Apps (Tizen OS)?",
    a: "Nossa infraestrutura é 100% compatível com os players mais estáveis da Samsung Store, como SmartOne IPTV, Bob Player, IBO Player, DuplexPlay, IPTV Smarters e players com suporte a Xtream Codes e URL M3U. No teste grátis, nossa equipe indica o melhor app para o ano e modelo exato da sua TV.",
  },
  {
    q: "O IPTV Samsung roda em 4K e HDR sem travamentos nas TVs QLED e Crystal UHD?",
    a: "Sim. Utilizamos codificação H265 (HEVC) combinada com servidores CDN distribuídos no Brasil, entregando imagem 4K UHD real com baixa latência. Mesmo em finais de futebol e transmissões esportivas de pico, a reprodução se mantém fluida a partir de 25 Mbps.",
  },
  {
    q: "Como funciona o teste grátis na minha Smart TV Samsung?",
    a: "Basta clicar no botão de WhatsApp e informar o modelo da sua TV Samsung. Em poucos minutos enviamos as credenciais completas com mais de 35.000 canais, filmes, séries e esportes, além do guia visual por foto para você validar a estabilidade na sua própria tela antes de assinar.",
  },
  {
    q: "Qual a velocidade de internet ideal para IPTV Samsung sem travar?",
    a: "Para canais em HD e Full HD, 15 Mbps estáveis já atendem perfeitamente. Para canais e filmes em 4K H265, recomendamos 25 a 30 Mbps. Sempre que possível, usar cabo de rede Ethernet ou Wi-Fi 5 GHz garante resposta instantânea na troca de canais.",
  },
  {
    q: "Se eu tiver uma Smart TV Samsung mais antiga, ainda consigo usar?",
    a: "Sim. Atendemos desde Smart TVs Samsung das linhas J, K, M e N até os painéis Neo QLED e OLED mais recentes. Para TVs com versões antigas do Tizen ou Orsay, nossa equipe técnica orienta o player alternativo correto ou a melhor configuração para rodar liso.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O que está incluído em todos os planos do IPTV Samsung?",
    a: "Todos os planos — Mensal (R$35), Trimestral (R$100), Semestral (R$170) e Anual (R$300) — liberam o mesmo catálogo completo: 35.000+ canais ao vivo em 4K/Full HD/HD/SD, biblioteca de filmes e séries dublados e legendados, futebol, esportes, desenhos, adulto (+18) opcional com senha e protocolos M3U, MAG, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso usar a mesma assinatura no celular quando estiver fora de casa?",
    a: "Sim. Embora nossa configuração seja especialista em Smart TV Samsung Tizen OS, sua credencial funciona também em Android, iPhone, tablet, computador, Fire Stick e TV Box — respeitando o limite de telas simultâneas contratadas no plano.",
  },
  {
    q: "Os canais têm guia de programação (EPG) e opção de legenda/áudio?",
    a: "Sim. O EPG (Guia Eletrônico de Programação) é atualizado automaticamente para exibir o nome do programa atual e o próximo na grade da sua TV Samsung, além de faixas de áudio dubladas, originais e legendas em português.",
  },
  {
    q: "Como faço para pagar e renovar minha assinatura com segurança?",
    a: "A assinatura pode ser ativada pelo checkout oficial com Pix instantâneo, cartão de crédito ou boleto bancário, sem fidelidade nem renovação automática indesejada. Quando o ciclo estiver perto de terminar, basta chamar no WhatsApp para renovar mantendo seus favoritos intactos.",
  },
];
