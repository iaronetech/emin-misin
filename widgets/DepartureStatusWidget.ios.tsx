import { HStack, Image, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  padding,
  widgetURL,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { WidgetSnapshotPayload } from '../src/types/models';

// NSUserDefaults (iOS) cannot store null values; drop them before handing props to native.
function withoutNulls<T extends object>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== null && v !== undefined)
  ) as T;
}

export const DEFAULT_WIDGET_SNAPSHOT: WidgetSnapshotPayload = {
  status: 'pending',
  appName: 'Emin misin?',
  scenarioName: 'Günlük Çıkış',
  checkedCount: 0,
  totalCount: 6,
  completedTime: null,
  headline: 'Çıkmadan emin ol',
  subline: '6 kontrol seni bekliyor',
  lockScreenCompact: '0/6 • Emin misin?',
  lockScreenDetail: 'Çıkmadan önce 6 hızlı kontrol',
  weatherHint: null,
  updatedAt: new Date(0).toISOString(),
  language: 'tr',
  darkTheme: false,
};

function DepartureStatusIosWidget(
  props: WidgetSnapshotPayload,
  env: WidgetEnvironment
) {
  'widget';

  const family = env.widgetFamily ?? 'systemMedium';
  const isChecked = props.status === 'checked';
  const isDark = env.colorScheme === 'dark' || props.darkTheme;

  const bgColor = isChecked
    ? isDark
      ? '#0B1F1A'
      : '#ECFDF5'
    : isDark
      ? '#0B0F17'
      : '#F2F5F9';
  const primaryColor = isChecked
    ? isDark
      ? '#10B981'
      : '#059669'
    : isDark
      ? '#3B82F6'
      : '#1D4ED8';
  const textColor = isDark ? '#F8FAFC' : '#0F172A';
  const mutedColor = isDark ? '#94A3B8' : '#475569';
  const symbolName = isChecked ? 'checkmark.seal.fill' : 'door.left.hand.closed';

  // Lock Screen: Inline above clock ("✓ 08:42 • 6/6")
  if (family === 'accessoryInline') {
    return (
      <Text modifiers={[widgetURL('eminmisin://')]}>
        {props.lockScreenCompact}
      </Text>
    );
  }

  // Lock Screen: Circular gauge-like summary
  if (family === 'accessoryCircular') {
    return (
      <VStack
        alignment="center"
        spacing={2}
        modifiers={[widgetURL('eminmisin://')]}
      >
        <Image systemName={symbolName} size={18} />
        <Text modifiers={[font({ size: 13, weight: 'bold' })]}>
          {`${props.checkedCount}/${props.totalCount}`}
        </Text>
        {props.completedTime ? (
          <Text modifiers={[font({ size: 9, weight: 'semibold' })]}>
            {props.completedTime}
          </Text>
        ) : null}
      </VStack>
    );
  }

  // Lock Screen: Rectangular ("✓ 08:42'de 6/6 kontrol edildi")
  if (family === 'accessoryRectangular') {
    return (
      <VStack
        alignment="leading"
        spacing={2}
        modifiers={[widgetURL('eminmisin://')]}
      >
        <HStack spacing={4}>
          <Image systemName={symbolName} size={12} />
          <Text modifiers={[font({ size: 12, weight: 'bold' })]}>
            {props.appName}
          </Text>
        </HStack>
        <Text modifiers={[font({ size: 13, weight: 'semibold' })]}>
          {props.lockScreenDetail}
        </Text>
        {props.weatherHint ? (
          <Text modifiers={[font({ size: 11 })]}>{props.weatherHint}</Text>
        ) : (
          <Text modifiers={[font({ size: 11 })]}>{props.scenarioName}</Text>
        )}
      </VStack>
    );
  }

  // Home Screen: Small (2x2)
  if (family === 'systemSmall') {
    return (
      <VStack
        alignment="leading"
        spacing={6}
        modifiers={[
          padding({ all: 12 }),
          containerBackground(bgColor, 'widget'),
          widgetURL('eminmisin://'),
        ]}
      >
        <HStack spacing={6}>
          <Image systemName={symbolName} size={16} color={primaryColor} />
          <Text
            modifiers={[
              font({ size: 12, weight: 'bold' }),
              foregroundStyle(primaryColor),
            ]}
          >
            {props.appName}
          </Text>
        </HStack>

        <Spacer />

        <Text
          modifiers={[
            font({ size: 22, weight: 'bold' }),
            foregroundStyle(textColor),
          ]}
        >
          {isChecked && props.completedTime
            ? `✓ ${props.completedTime}`
            : `${props.checkedCount}/${props.totalCount}`}
        </Text>

        <Text
          modifiers={[
            font({ size: 12, weight: 'semibold' }),
            foregroundStyle(mutedColor),
          ]}
        >
          {props.subline}
        </Text>

        {props.weatherHint ? (
          <Text
            modifiers={[
              font({ size: 10.5, weight: 'medium' }),
              foregroundStyle(primaryColor),
            ]}
          >
            {props.weatherHint}
          </Text>
        ) : null}
      </VStack>
    );
  }

  // Home Screen: Medium (4x2)
  return (
    <VStack
      alignment="leading"
      spacing={8}
      modifiers={[
        padding({ all: 14 }),
        containerBackground(bgColor, 'widget'),
        widgetURL('eminmisin://'),
      ]}
    >
      <HStack spacing={8}>
        <Image systemName={symbolName} size={18} color={primaryColor} />
        <Text
          modifiers={[
            font({ size: 14, weight: 'bold' }),
            foregroundStyle(primaryColor),
          ]}
        >
          {props.appName}
        </Text>
        <Spacer />
        <Text
          modifiers={[
            font({ size: 12, weight: 'semibold' }),
            foregroundStyle(mutedColor),
          ]}
        >
          {props.scenarioName}
        </Text>
      </HStack>

      <Text
        modifiers={[
          font({ size: 20, weight: 'bold' }),
          foregroundStyle(textColor),
        ]}
      >
        {props.headline}
      </Text>

      <Text
        modifiers={[
          font({ size: 13.5, weight: 'semibold' }),
          foregroundStyle(mutedColor),
        ]}
      >
        {props.subline}
      </Text>

      <Spacer />

      {props.weatherHint ? (
        <Text
          modifiers={[
            font({ size: 12, weight: 'semibold' }),
            foregroundStyle(primaryColor),
          ]}
        >
          {props.weatherHint}
        </Text>
      ) : null}
    </VStack>
  );
}

export const departureStatusIosWidget = createWidget<WidgetSnapshotPayload>(
  'DepartureStatusWidget',
  DepartureStatusIosWidget,
  withoutNulls(DEFAULT_WIDGET_SNAPSHOT)
);

export default departureStatusIosWidget;
