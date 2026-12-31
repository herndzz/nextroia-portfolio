export type TipCategory = "Hardware" | "Segurança" | "Redes";

export type TipIconName =
  | "laptop"
  | "thermometer"
  | "hard-drive"
  | "shield-alert"
  | "wifi"
  | "key-round";

export type TipItem = {
  id: string;
  category: TipCategory;
  title: string;
  description: string;
  icon: TipIconName;
};

export const tipCategories: readonly ("Todos" | TipCategory)[] = [
  "Todos",
  "Hardware",
  "Segurança",
  "Redes",
];

export const tips: TipItem[] = [
  {
    id: "limpeza-segura-notebooks",
    category: "Hardware",
    title: "Limpeza segura de notebooks e teclados",
    description:
      "Desligue totalmente o equipamento e tire da tomada antes de limpar. Use pano de microfibra levemente umedecido em álcool isopropílico — nunca borrife líquido direto no aparelho nem use álcool comum/70%.",
    icon: "laptop",
  },
  {
    id: "sinais-antes-de-parar",
    category: "Hardware",
    title: "Sinais antes do computador parar de vez",
    description:
      "Ventoinha acelerada o tempo todo, aquecimento excessivo e travamentos súbitos indicam poeira acumulada, pasta térmica ressecada ou gargalo de disco. Manutenção preventiva custa menos que parada inesperada.",
    icon: "thermometer",
  },
  {
    id: "backup-simples",
    category: "Segurança",
    title: "Backup simples que evita dor de cabeça",
    description:
      "HDs e SSDs podem falhar sem aviso. Mantenha arquivos importantes em pelo menos dois lugares (por exemplo, no computador e sincronizados na nuvem ou em mídia externa) e teste se consegue restaurá-los.",
    icon: "hard-drive",
  },
  {
    id: "checagens-emails-boletos",
    category: "Segurança",
    title: "3 checagens antes de clicar em e-mails ou boletos",
    description:
      "Confira sempre o endereço real do remetente, passe o mouse sobre links antes de clicar e desconfie de mensagens urgentes pedindo senha, código ou pagamento imediato.",
    icon: "shield-alert",
  },
  {
    id: "evitar-quedas-wifi",
    category: "Redes",
    title: "Como evitar quedas de Wi-Fi no escritório",
    description:
      "Evite esconder o roteador embaixo de mesas, dentro de armários ou atrás de monitores. Equipamentos fixos de trabalho rendem muito melhor no cabo de rede organizado e identificado.",
    icon: "wifi",
  },
  {
    id: "contas-protegidas-bitlocker",
    category: "Segurança",
    title: "Contas protegidas e chave do BitLocker",
    description:
      "Ative a verificação em duas etapas (2FA) no e-mail e nos sistemas da empresa. Em notebooks com Windows 11, confirme se a chave de recuperação do BitLocker está salva na sua conta Microsoft antes de atualizações grandes.",
    icon: "key-round",
  },
];
