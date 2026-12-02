import { blogPostPath, productPath } from '../utils/path';

export interface ProductHubCompareSection {
  id: string;
  heading: string;
  /** HTML with internal links */
  html: string;
}

export const productHubIntroHtml = `Everything for Tom Clancy’s Rainbow Six Siege on Windows 10 and 11 is here. Lite and Pro are the combat tiers: ESP and radar first, then aim help on Pro. <a href="${productPath('hwid-spoofer')}">HWID Spoofer</a>, <a href="${productPath('ugc')}">ban appeals</a>, <a href="${productPath('unlock-all')}">skin preview</a>, and <a href="${productPath('cloud-dma')}">Cloud DMA</a> are separate when you need hardware, appeals, skins, or DMA instead of a tier upgrade.`;

export const productHubCompareSections: ProductHubCompareSection[] = [
  {
    id: 'lite-walkthrough',
    heading: 'ESP and radar: Lite tier walkthrough',
    html: `<a href="${productPath('lite')}">Tom Clancy’s Rainbow Six Siege Lite</a> is the awareness package: player ESP, gadget and utility tags, round timer callouts, and a 2D radar for attack and defense. No aim automation, so you still play your own game. Plans, loader status, and setup notes are on the Lite page before you checkout.`,
  },
  {
    id: 'pro-walkthrough',
    heading: 'Combat: Pro tier walkthrough',
    html: `<a href="${productPath('pro')}">Tom Clancy’s Rainbow Six Siege Pro</a> is Lite plus fight tools: soft aim, target priority, FOV caps, and recoil profiles when you want help winning trades, not just seeing them. The Pro page walks through presets and what patch days usually look like.`,
  },
  {
    id: 'lite-vs-pro',
    heading: 'Lite vs Pro: which tier fits your queues?',
    html: `Pick Lite if you mostly need callouts and map rotation reads. Pick Pro if you see duels coming but still lose trades. A lot of teams run Lite daily; solo players who fight every site often move to Pro. Both checkout through <a href="/go/r6/">combat access</a>. Still torn? The <a href="${blogPostPath('lite-vs-pro')}">Lite vs Pro guide</a> lists modules side by side.`,
  },
];