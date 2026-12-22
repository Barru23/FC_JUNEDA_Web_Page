/**
 * Import en euros a la manera catalana: "25,00 €", "1.234,50 €".
 *
 * Es fa a ma, no amb Intl, perque el servidor i el navegador han de produir
 * exactament el mateix text (Intl pot variar d'un motor a l'altre i trencaria
 * la hidratacio de React).
 */
export function formatEur(value: number, decimals = 2): string {
  const [enters, decimal] = Math.abs(value).toFixed(decimals).split(".");
  const ambPunts = enters.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const signe = value < 0 && Number(Math.abs(value).toFixed(decimals)) !== 0 ? "-" : "";
  return `${signe}${ambPunts}${decimal ? `,${decimal}` : ""} €`;
}
