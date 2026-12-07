import { Column, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  fillMaxSize,
  paddingAll,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { WidgetSnapshotPayload } from '../src/types/models';

// NSUserDefaults (iOS) cannot store null values; drop them before handing props to native.
function withoutNulls<T extends object>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== null && v !== undefined)
  ) as T;
}

export const DEFAULT_ANDROID_WIDGET_SNAPSHOT: WidgetSnapshotPayload = {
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

function DepartureStatusAndroidWidget(
  props: WidgetSnapshotPayload,
  env: WidgetEnvironment
) {
  'widget';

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

  return (
    <Column
      modifiers={[fillMaxSize(), background(bgColor), paddingAll(14)]}
      verticalArrangement={{ spacedBy: 6 }}
    >
      <Row horizontalArrangement="spaceBetween">
        <Text style={{ fontSize: 13, fontWeight: 'bold' }} color={primaryColor}>
          {props.appName}
        </Text>
        <Text style={{ fontSize: 12, fontWeight: '600' }} color={mutedColor}>
          {props.scenarioName}
        </Text>
      </Row>

      <Text style={{ fontSize: 18, fontWeight: 'bold' }} color={textColor}>
        {props.headline}
      </Text>

      <Text style={{ fontSize: 13, fontWeight: '600' }} color={mutedColor}>
        {props.subline}
      </Text>

      <Spacer />

      {props.weatherHint ? (
        <Text style={{ fontSize: 12, fontWeight: '600' }} color={primaryColor}>
          {props.weatherHint}
        </Text>
      ) : null}
    </Column>
  );
}

export const departureStatusAndroidWidget = createWidget<WidgetSnapshotPayload>(
  'DepartureStatusWidget',
  DepartureStatusAndroidWidget,
  withoutNulls(DEFAULT_ANDROID_WIDGET_SNAPSHOT)
);

export default departureStatusAndroidWidget;
