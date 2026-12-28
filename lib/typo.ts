/** Espaces insécables du français : évite un « ? » ou un « € » seul en début de ligne. */
export const t = (s: string) =>
  s.replace(/ ([:;?!»€%])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3})/g, "$1\u00a0");
