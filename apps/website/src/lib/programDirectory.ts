import catalog from '../../public/program-catalog.json';

export function programDirectory(): string {
  const fees: Record<string, number> = {
    deposit: catalog.deposit, fellowship: catalog.fellowship,
    accelerate: catalog.accelerate, launchpad: catalog.launchpad, jobs: 0,
  };
  const rows = catalog.offers.map(offer =>
    `- [${offer.name}](${offer.url}) · ₹${fees[offer.id].toLocaleString('en-IN')}. ${offer.fit}`
  );
  return ['## DBERT admissions and external jobs', ...rows, '', catalog.refund,
    catalog.delivery, 'Reviewed ' + catalog.version, catalog.guides].join('\n');
}
