import type { ThemePalette } from './tokens';
import type { RewardPack } from '../domain/rewardPacks';

// The first and third swatches also tint the neutral surfaces of each new
// theme. Keep contrast-critical action and text colours separate from the art.
export const swatches = {
  lagoon: ['#04555D', '#09A89E', '#95E2CB', '#FFDC88'],
  sunset: ['#76203D', '#D85230', '#FF965C', '#FFDC8B'],
  aurora: ['#211C59', '#7258D9', '#A8A0FD', '#73E4CB'],
  blossom: ['#461D39', '#CF4573', '#FFA9C4', '#FFE2D7'],
  forest: ['#103725', '#23864E', '#87DDA3', '#F7CE74'],
  harbor: ['#10214F', '#285AC2', '#98C7FF', '#FFB769'],
  dunes: ['#452A11', '#BC7423', '#FFCC70', '#FFF0BE'],
  neon: ['#241048', '#B919C5', '#FF8CEA', '#3EE5FC'],
  lavender: ['#362051', '#8654B6', '#D6ADFF', '#FFD2A8'],
  reef: ['#163748', '#E04F51', '#FF9995', '#46D5CE'],
  alpine: ['#10344B', '#047FA1', '#86DBF7', '#EAFDFF'],
  cappadocia: ['#4B192D', '#C6373A', '#FF9775', '#FFCA67'],
} as const satisfies Record<RewardPack, readonly [string, string, string, string]>;

function tint(from: string, to: string, amount: number) {
  return '#' + [1, 3, 5].map((i) => {
    const start = parseInt(from.slice(i, i + 2), 16);
    const end = parseInt(to.slice(i, i + 2), 16);
    return Math.round(start + (end - start) * amount).toString(16).padStart(2, '0');
  }).join('');
}

function themedSurfaces([ink, , highlight]: readonly string[], primary: string) {
  const paper = (amount: number) => tint('#FFFFFF', highlight, amount);
  const shade = (amount: number) => tint('#090C18', ink, amount);
  const night = (amount: number) => tint(shade(0.38), highlight, amount);
  const neutral = (amount: number) => tint('#FFFFFF', ink, amount);
  return {
    light: {
      background: paper(0.13), backgroundSoft: paper(0.23), outerBackdrop: paper(0.38),
      surfaceMuted: paper(0.17), primary, primaryDark: tint(primary, ink, 0.35),
      primarySoft: paper(0.26), primarySoftStrong: paper(0.48),
      text: ink, textSecondary: neutral(0.81), textMuted: neutral(0.70),
      border: neutral(0.12), borderStrong: neutral(0.23), tabBarBorder: neutral(0.14),
    },
    dark: {
      background: shade(0.23), backgroundSoft: night(0.09), outerBackdrop: shade(0.08),
      surface: shade(0.4), surfaceElevated: night(0.07), surfaceMuted: night(0.10),
      primary: highlight, primaryDark: primary, primarySoft: night(0.16), primarySoftStrong: night(0.23),
      text: paper(0.12), textSecondary: tint(ink, paper(0.42), 0.86), textMuted: tint(ink, paper(0.42), 0.70),
      border: night(0.18), borderStrong: night(0.32), tabBar: shade(0.4), tabBarBorder: night(0.18),
    },
  };
}

const palettes = {
  lagoon: {
    light: {
      background: '#EFF8F5', backgroundSoft: '#E1F2ED', outerBackdrop: '#CCE9E5',
      primary: '#006B62', primaryDark: '#005952', primarySoft: '#DCF6ED', primarySoftStrong: '#AFE4D8',
      text: '#0C3435', textSecondary: '#365F60', textMuted: '#496969',
      border: '#D0E7E1', borderStrong: '#A5CDC9', tabBarBorder: '#C5DFDA', surfaceMuted: '#E6F4F1',
    },
    dark: {
      background: '#061B20', backgroundSoft: '#113038', outerBackdrop: '#031116',
      surface: '#0C252B', surfaceElevated: '#123237', surfaceMuted: '#153537',
      primary: '#66E2CB', primaryDark: '#006B62', primarySoft: '#0F3E40', primarySoftStrong: '#135452',
      text: '#E8FFF9', textSecondary: '#B7D8D6', textMuted: '#95B9B9',
      border: '#21454A', borderStrong: '#386263', tabBar: '#0C252B', tabBarBorder: '#21454A',
    },
  },
  sunset: {
    light: {
      background: '#FFF5ED', backgroundSoft: '#FBEBDD', outerBackdrop: '#F5DCCB',
      primary: '#AC4024', primaryDark: '#933521', primarySoft: '#FFE9D7', primarySoftStrong: '#F9C7A2',
      text: '#42201D', textSecondary: '#744B3A', textMuted: '#815C4C',
      border: '#F0DCCE', borderStrong: '#DCBCA4', tabBarBorder: '#F2D6C5', surfaceMuted: '#FAEBDD',
    },
    dark: {
      background: '#211517', backgroundSoft: '#382123', outerBackdrop: '#150F11',
      surface: '#2D1D20', surfaceElevated: '#40282A', surfaceMuted: '#442929',
      primary: '#FFB284', primaryDark: '#A53D24', primarySoft: '#542F29', primarySoftStrong: '#683A2C',
      text: '#FFF6EE', textSecondary: '#E6CABA', textMuted: '#D0A898',
      border: '#533433', borderStrong: '#7C514A', tabBar: '#2D1D20', tabBarBorder: '#533433',
    },
  },
  aurora: {
    light: {
      background: '#F5F3FD', backgroundSoft: '#EBE7F8', outerBackdrop: '#DFDAF2',
      primary: '#6942BA', primaryDark: '#513499', primarySoft: '#F0EAFE', primarySoftStrong: '#DCD0F8',
      text: '#231B42', textSecondary: '#53496E', textMuted: '#645D81',
      border: '#E2DEF1', borderStrong: '#CDC3E5', tabBarBorder: '#DFDAF1', surfaceMuted: '#EDE8F9',
    },
    dark: {
      background: '#121127', backgroundSoft: '#221F3D', outerBackdrop: '#0E0B1C',
      surface: '#1C1833', surfaceElevated: '#282345', surfaceMuted: '#2A2647',
      primary: '#C7ACFF', primaryDark: '#6741B0', primarySoft: '#332359', primarySoftStrong: '#493479',
      text: '#F6F1FF', textSecondary: '#D8CEF1', textMuted: '#ACA5C9',
      border: '#373053', borderStrong: '#554E71', tabBar: '#1C1833', tabBarBorder: '#373053',
    },
  },
  blossom: themedSurfaces(swatches.blossom, '#A42557'),
  forest: themedSurfaces(swatches.forest, '#17643D'),
  harbor: themedSurfaces(swatches.harbor, '#244EAB'),
  dunes: themedSurfaces(swatches.dunes, '#814A0D'),
  neon: themedSurfaces(swatches.neon, '#94239E'),
  lavender: themedSurfaces(swatches.lavender, '#764095'),
  reef: themedSurfaces(swatches.reef, '#AE3441'),
  alpine: themedSurfaces(swatches.alpine, '#006184'),
  cappadocia: themedSurfaces(swatches.cappadocia, '#A32F2A'),
} satisfies Record<RewardPack, Record<ThemePalette['mode'], Partial<ThemePalette>>>;

export function themeFor(base: ThemePalette, pack?: RewardPack): ThemePalette {
  return pack ? { ...base, ...palettes[pack][base.mode] } : base;
}
