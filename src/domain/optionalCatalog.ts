import type {
  ChecklistItem,
  OptionalCatalogItem,
  Scenario,
} from '../types/models';

/**
 * Curated optional daily care, pet/plant, home-care, and bag-prep checks.
 * Users can toggle any item ON/OFF in 1 tap per scenario, or add their own custom toggles.
 */
export const BUILT_IN_OPTIONAL_CATALOG: OptionalCatalogItem[] = [
  // 1. Self-care & Health (Kişisel Bakım & Sağlık)
  {
    id: 'opt-brush-teeth',
    category: 'self-care',
    title: 'Dişlerini fırçaladın mı?',
    titleEn: 'Did you brush your teeth?',
    subtitle: 'Ferah bir nefes, taze bir başlangıç.',
    subtitleEn: 'A fresh start to your day.',
    pastLabel: 'Dişler fırçalandı',
    pastLabelEn: 'Teeth brushed',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-drink-water',
    category: 'self-care',
    title: 'Bugün su içtin mi?',
    titleEn: 'Did you drink water today?',
    subtitle: 'Bir bardak su bile enerjini değiştirir.',
    subtitleEn: 'Even one glass boosts your energy.',
    pastLabel: 'Su içildi',
    pastLabelEn: 'Drank water',
    icon: 'water-outline',
    isCritical: false,
  },
  {
    id: 'opt-medications',
    category: 'self-care',
    title: 'İlaçlarını / vitaminlerini aldın mı?',
    titleEn: 'Did you take your meds / vitamins?',
    subtitle: 'Sağlığın aksamasın, "içtim mi?" şüphesi kalmasın.',
    subtitleEn: 'Stay on track and never wonder if you took them.',
    pastLabel: 'İlaçlar / vitaminler alındı',
    pastLabelEn: 'Meds / vitamins taken',
    icon: 'medkit-outline',
    isCritical: true,
  },
  {
    id: 'opt-skincare-spf',
    category: 'self-care',
    title: 'Güneş kremi / cilt bakımını yaptın mı?',
    titleEn: 'Did you apply sunscreen / skincare?',
    subtitle: 'Kendine 30 saniyelik küçük bir özen.',
    subtitleEn: 'Thirty seconds of care for yourself.',
    pastLabel: 'Cilt bakımı yapıldı',
    pastLabelEn: 'Skincare applied',
    icon: 'sunny-outline',
    isCritical: false,
  },
  {
    id: 'opt-breakfast-snack',
    category: 'self-care',
    title: 'Kahvaltı yaptın mı / atıştırmalık aldın mı?',
    titleEn: 'Had breakfast or packed a snack?',
    subtitle: 'Aç karnına günü zorlama.',
    subtitleEn: "Don't start your day running on empty.",
    pastLabel: 'Kahvaltı / atıştırmalık tamam',
    pastLabelEn: 'Breakfast / snack ready',
    icon: 'cafe-outline',
    isCritical: false,
  },

  // 2. Pets & Plants (Evcil Hayvan & Bitkiler)
  {
    id: 'opt-feed-pets',
    category: 'pets-plants',
    title: 'Hayvanlarını besledin mi?',
    titleEn: 'Did you feed your pets today?',
    subtitle: 'Mama ve taze su kaplarını kontrol et.',
    subtitleEn: 'Check their food and fresh water bowls.',
    pastLabel: 'Evcil hayvanlar beslendi',
    pastLabelEn: 'Pets fed & watered',
    icon: 'paw-outline',
    isCritical: true,
  },
  {
    id: 'opt-water-plants',
    category: 'pets-plants',
    title: 'Çiçeklerini suladın mı?',
    titleEn: 'Did you water your plants?',
    subtitle: 'Evindeki yeşiller biraz ilgi ister.',
    subtitleEn: 'Your plants will thank you.',
    pastLabel: 'Çiçekler sulandı',
    pastLabelEn: 'Plants watered',
    icon: 'flower-outline',
    isCritical: false,
  },
  {
    id: 'opt-pet-safety',
    category: 'pets-plants',
    title: 'Pencere / balkon evcil dostun için güvenli mi?',
    titleEn: 'Windows & balcony safe for your pet?',
    subtitle: 'Minik dostun evde tamamen güvende.',
    subtitleEn: 'Make sure your pet is completely safe indoors.',
    pastLabel: 'Evcil dost güvenliği kontrol edildi',
    pastLabelEn: 'Pet safety checked',
    icon: 'heart-outline',
    isCritical: true,
  },

  // 3. Home Care & Calm (Ev Düzeni & Güvenlik)
  {
    id: 'opt-take-trash',
    category: 'home-care',
    title: 'Çöpü dışarı çıkaracak mısın?',
    titleEn: 'Need to take out the trash?',
    subtitle: 'Eve dönünce ferah bir ortam seni karşılasın.',
    subtitleEn: 'Come back home to a fresh space.',
    pastLabel: 'Çöp çıkarıldı',
    pastLabelEn: 'Trash taken out',
    icon: 'trash-outline',
    isCritical: false,
  },
  {
    id: 'opt-unplug-iron',
    category: 'home-care',
    title: 'Ütü / saç düzleştirici / kahve makinesi prizden çekili mi?',
    titleEn: 'Iron / straightener / coffee maker unplugged?',
    subtitle: 'En çok akla takılan o soru artık kapandı.',
    subtitleEn: 'Silence the #1 worry before leaving.',
    pastLabel: 'Küçük ev aletleri prizden çekildi',
    pastLabelEn: 'Small appliances unplugged',
    icon: 'flash-outline',
    isCritical: true,
  },
  {
    id: 'opt-windows-balcony',
    category: 'home-care',
    title: 'Pencereleri ve balkon kapısını kapattın mı?',
    titleEn: 'Did you close the windows & balcony?',
    subtitle: 'Ani yağmur ve rüzgara karşı kafan rahat.',
    subtitleEn: 'Peace of mind against sudden wind or rain.',
    pastLabel: 'Pencereler ve balkon kapatıldı',
    pastLabelEn: 'Windows & balcony closed',
    icon: 'shield-checkmark-outline',
    isCritical: true,
  },
  {
    id: 'opt-appliances-off',
    category: 'home-care',
    title: 'Çamaşır / bulaşık makinesini kontrol ettin mi?',
    titleEn: 'Checked washer / dishwasher?',
    subtitle: 'Evde yokken su veya elektrik sürprizi olmasın.',
    subtitleEn: 'No water or power surprises while you are out.',
    pastLabel: 'Makineler kontrol edildi',
    pastLabelEn: 'Washer / dishwasher checked',
    icon: 'home-outline',
    isCritical: false,
  },

  // 4. Bag & Daily Prep (Çanta & Gün İçi Hazırlık)
  {
    id: 'opt-powerbank-cable',
    category: 'bag-prep',
    title: 'Şarj kablon / powerbank çantada mı?',
    titleEn: 'Charger cable / powerbank packed?',
    subtitle: 'Dışarıda %3 şarj paniği yaşama.',
    subtitleEn: 'Avoid the 3% battery panic outside.',
    pastLabel: 'Şarj / powerbank alındı',
    pastLabelEn: 'Charger / powerbank packed',
    icon: 'battery-charging-outline',
    isCritical: false,
  },
  {
    id: 'opt-headphones',
    category: 'bag-prep',
    title: 'Kulaklığını aldın mı?',
    titleEn: 'Did you grab your headphones?',
    subtitle: 'Yolculuk müzik ve podcast ile daha keyifli.',
    subtitleEn: 'Make your commute sound better.',
    pastLabel: 'Kulaklık alındı',
    pastLabelEn: 'Headphones taken',
    icon: 'headset-outline',
    isCritical: false,
  },
  {
    id: 'opt-glasses-lens',
    category: 'bag-prep',
    title: 'Gözlüğün / güneş gözlüğün yanında mı?',
    titleEn: 'Do you have your glasses / sunglasses?',
    subtitle: 'Günü net ve rahat gör.',
    subtitleEn: 'See the day clearly and comfortably.',
    pastLabel: 'Gözlük alındı',
    pastLabelEn: 'Glasses taken',
    icon: 'glasses-outline',
    isCritical: false,
  },
  {
    id: 'opt-bottle-tote',
    category: 'bag-prep',
    title: 'Mataranı / bez çantanı aldın mı?',
    titleEn: 'Water bottle / tote bag packed?',
    subtitle: 'Hem doğa hem bütçen kazanır.',
    subtitleEn: 'Good for both the planet and your wallet.',
    pastLabel: 'Matara / bez çanta alındı',
    pastLabelEn: 'Bottle / tote packed',
    icon: 'bag-handle-outline',
    isCritical: false,
  },
];

export function isCatalogItemEnabledInScenario(
  scenario: Scenario,
  catalogItemId: string
): boolean {
  const found = scenario.items.find((it) => it.id === catalogItemId);
  return Boolean(found && found.enabled);
}

/**
 * Pure toggle helper: turns an optional catalog item ON or OFF in a target scenario.
 * - Turning ON enables an existing disabled copy, or appends a fresh ChecklistItem.
 * - Turning OFF sets `enabled: false` (keeping item state clean & re-toggleable in 1 tap).
 */
export function toggleCatalogItemInScenario(
  scenario: Scenario,
  catalogItem: OptionalCatalogItem,
  nextEnabled: boolean
): Scenario {
  const existingIdx = scenario.items.findIndex((it) => it.id === catalogItem.id);

  if (existingIdx >= 0) {
    return {
      ...scenario,
      items: scenario.items.map((it) =>
        it.id === catalogItem.id ? { ...it, enabled: nextEnabled } : it
      ),
    };
  }

  if (!nextEnabled) return scenario;

  const newChecklistItem: ChecklistItem = {
    id: catalogItem.id,
    title: catalogItem.title,
    titleEn: catalogItem.titleEn,
    subtitle: catalogItem.subtitle,
    subtitleEn: catalogItem.subtitleEn,
    pastLabel: catalogItem.pastLabel,
    pastLabelEn: catalogItem.pastLabelEn,
    icon: catalogItem.icon,
    isCritical: catalogItem.isCritical,
    enabled: true,
  };

  return {
    ...scenario,
    items: [...scenario.items, newChecklistItem],
  };
}
