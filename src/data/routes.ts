const tashkent = ['tashkent-hazrati-imam', 'tashkent-kukeldash'];
const registan = ['samarkand-registan', 'samarkand-bibi-khanym'];
const afrasiab = ['samarkand-afrasiab', 'samarkand-ulughbeg-observatory'];
const shakhrisabz = ['shakhrisabz-historic-centre', 'shakhrisabz-ak-saray'];
const bukhara = ['bukhara-historic-centre', 'bukhara-kalyan-minaret'];
const samanid = ['bukhara-samanid-mausoleum'];

/** Editorial suggestions only: no travel times, bookings or transport are implied. */
export const routeTemplates: Record<number, string[][]> = {
  4: [tashkent, registan, afrasiab, [...bukhara, ...samanid]],
  6: [[...tashkent, 'tashkent-ming-urik'], registan, afrasiab, shakhrisabz, bukhara, samanid],
  8: [tashkent, registan, afrasiab, shakhrisabz, bukhara, samanid, ['khiva-itchan-kala'], ['khiva-kalta-minor']],
};
