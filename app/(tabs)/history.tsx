import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PhotoViewerModal } from '../../src/components/PhotoViewerModal';
import {
  formatMissedTitles,
  formatTimeHHMM,
  isSessionComplete,
  getLocalizedPastLabel,
  getLocalizedScenarioName,
  groupSessionsByDay,
} from '../../src/domain/logic';
import { getItemEmoji } from '../../src/domain/wittyCopy';
import { openLocationInMaps } from '../../src/services/parkingLocation';
import { toLocaleUpper } from '../../src/i18n/languages';
import {
  getLocalePack,
  resolveLocalizedScenarioName,
} from '../../src/i18n/localeRegistry';
import { useAppCore } from '../../src/store/AppContext';
import {
  cardShadow,
  FONTS,
  getItemVisualTone,
  RADII,
} from '../../src/theme/tokens';

export default function HistoryScreen() {
  const { palette, t, state } = useAppCore();
  const lang = state.preferences.language;

  const [scenarioFilter, setScenarioFilter] = useState<string>('all');
  const [viewingPhoto, setViewingPhoto] = useState<{
    uri: string;
    caption: string;
    timestampIso: string;
  } | null>(null);

  const filteredSessions = useMemo(() => {
    if (scenarioFilter === 'all') return state.sessions;
    return state.sessions.filter((s) => s.scenarioId === scenarioFilter);
  }, [state.sessions, scenarioFilter]);

  const dayGroups = useMemo(
    () => groupSessionsByDay(filteredSessions, lang),
    [filteredSessions, lang]
  );

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Text
            style={[
              styles.title,
              { color: palette.text, fontFamily: FONTS.display },
            ]}
          >
            {toLocaleUpper(t.history.title, lang)}
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: palette.textSecondary, fontFamily: FONTS.regular },
            ]}
          >
            {t.history.subtitle}
          </Text>

          {state.sessions.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersRow}
            >
              <Pressable
                onPress={() => setScenarioFilter('all')}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor:
                      scenarioFilter === 'all' ? palette.primary : palette.surface,
                    borderColor:
                      scenarioFilter === 'all' ? palette.primary : palette.border,
                    borderWidth: 1.5,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    {
                      color:
                        scenarioFilter === 'all'
                          ? palette.textOnPrimary
                          : palette.textSecondary,
                      fontFamily:
                        scenarioFilter === 'all' ? FONTS.display : FONTS.medium,
                    },
                  ]}
                >
                  {t.history.allScenarios}
                </Text>
              </Pressable>

              {state.scenarios.map((sc) => {
                const active = scenarioFilter === sc.id;
                return (
                  <Pressable
                    key={sc.id}
                    onPress={() => setScenarioFilter(sc.id)}
                    style={[
                      styles.filterChip,
                      {
                        backgroundColor: active ? palette.primary : palette.surface,
                        borderColor: active ? palette.primary : palette.border,
                        borderWidth: 1.5,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        {
                          color: active
                            ? palette.textOnPrimary
                            : palette.textSecondary,
                          fontFamily: active ? FONTS.display : FONTS.medium,
                        },
                      ]}
                    >
                      {getLocalizedScenarioName(sc, lang)}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          ) : null}

          {dayGroups.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                cardShadow(palette),
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  borderWidth: 1.5,
                },
              ]}
            >
              <View
                style={[styles.emptyIcon, { backgroundColor: palette.primarySoft }]}
              >
                <Ionicons name="time-outline" size={32} color={palette.primary} />
              </View>
              <Text
                style={[
                  styles.emptyTitle,
                  { color: palette.text, fontFamily: FONTS.bold },
                ]}
              >
                {t.history.emptyTitle}
              </Text>
              <Text
                style={[
                  styles.emptyBody,
                  { color: palette.textSecondary, fontFamily: FONTS.regular },
                ]}
              >
                {t.history.emptyBody}
              </Text>
              <Text
                style={[
                  styles.quote,
                  { color: palette.textMuted, fontFamily: FONTS.display },
                ]}
              >
                {t.history.quote}
              </Text>
            </View>
          ) : (
            <View style={styles.groupsWrap}>
              {dayGroups.map((group) => {
                const heading =
                  group.relativeKind === 'today'
                    ? t.history.today
                    : group.relativeKind === 'yesterday'
                      ? t.history.yesterday
                      : group.displayDate;

                return (
                  <View key={group.dateKey} style={styles.daySection}>
                    <View style={styles.dayHeader}>
                      <Text
                        style={[
                          styles.dayTitle,
                          { color: palette.text, fontFamily: FONTS.bold },
                        ]}
                      >
                        {heading}
                      </Text>
                      <View
                        style={[
                          styles.countBadge,
                          { backgroundColor: palette.primarySoft },
                        ]}
                      >
                        <Text
                          style={[
                            styles.countBadgeText,
                            { color: palette.primary, fontFamily: FONTS.bold },
                          ]}
                        >
                          {t.history.checksCount(group.totalChecks)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.sessionsStack}>
                      {group.sessions.map((session) => {
                        const scName = resolveLocalizedScenarioName(
                          {
                            id: session.scenarioId,
                            name: session.scenarioName,
                            nameEn: session.scenarioNameEn,
                          },
                          lang
                        );

                        return (
                          <View
                            key={session.id}
                            style={[
                              styles.sessionCard,
                              cardShadow(palette),
                              {
                                backgroundColor: palette.surface,
                                borderColor: palette.border,
                                borderWidth: 1.5,
                              },
                            ]}
                          >
                            <View
                              style={[
                                styles.sessionHeader,
                                { borderBottomColor: palette.border },
                              ]}
                            >
                              <View style={styles.sessionTitleRow}>
                                <Ionicons
                                  name={
                                    isSessionComplete(session)
                                      ? 'checkmark-done-circle'
                                      : 'alert-circle-outline'
                                  }
                                  size={18}
                                  color={
                                    isSessionComplete(session)
                                      ? palette.success
                                      : palette.textMuted
                                  }
                                />
                                <Text
                                  style={[
                                    styles.sessionName,
                                    { color: palette.text, fontFamily: FONTS.bold },
                                  ]}
                                >
                                  {scName}
                                </Text>
                              </View>
                              <Text
                                style={[
                                  styles.sessionTime,
                                  { color: palette.primary, fontFamily: FONTS.bold },
                                ]}
                              >
                                {t.history.completedAt(
                                  formatTimeHHMM(session.completedAt)
                                )}
                              </Text>
                            </View>
                            {session.missed?.length ? (
                              <Text
                                style={{
                                  color: palette.textSecondary,
                                  fontFamily: FONTS.semibold,
                                  fontSize: 12.5,
                                  paddingHorizontal: 14,
                                  paddingVertical: 8,
                                }}
                              >
                                {t.home.missedLabel(formatMissedTitles(session, lang))}
                              </Text>
                            ) : null}

                            <View style={styles.eventsList}>
                              {session.events.map((ev) => {
                                const tone = getItemVisualTone(ev.icon, palette.mode);
                                return (
                                  <View key={ev.id} style={styles.eventRow}>
                                    <View
                                      style={[
                                        styles.eventIconTile,
                                        { backgroundColor: tone.bg },
                                      ]}
                                    >
                                      <Text style={{ fontSize: 13 }}>
                                        {getItemEmoji(ev)}
                                      </Text>
                                    </View>
                                    <Text
                                      style={[
                                        styles.eventText,
                                        {
                                          color: palette.text,
                                          fontFamily: FONTS.medium,
                                        },
                                      ]}
                                      numberOfLines={1}
                                    >
                                      {getLocalizedPastLabel(ev, lang)}
                                    </Text>

                                    {ev.location ? (
                                      <Pressable
                                        onPress={() =>
                                          void openLocationInMaps(ev.location!, lang)
                                        }
                                        style={[
                                          styles.proofPill,
                                          { backgroundColor: palette.primarySoft },
                                        ]}
                                      >
                                        <Ionicons
                                          name="location"
                                          size={12}
                                          color={palette.primary}
                                        />
                                        <Text
                                          style={[
                                            styles.proofPillText,
                                            {
                                              color: palette.primary,
                                              fontFamily: FONTS.bold,
                                            },
                                          ]}
                                        >
                                          {getLocalePack(lang).dynamic.misc.openMap}
                                        </Text>
                                      </Pressable>
                                    ) : null}

                                    {ev.photoUri ? (
                                      <Pressable
                                        onPress={() =>
                                          setViewingPhoto({
                                            uri: ev.photoUri!,
                                            caption: getLocalizedPastLabel(ev, lang),
                                            timestampIso: ev.checkedAt,
                                          })
                                        }
                                        style={[
                                          styles.proofPill,
                                          { backgroundColor: palette.primarySoft },
                                        ]}
                                      >
                                        <Image
                                          source={{ uri: ev.photoUri }}
                                          style={styles.proofMini}
                                        />
                                        <Text
                                          style={[
                                            styles.proofPillText,
                                            {
                                              color: palette.primary,
                                              fontFamily: FONTS.bold,
                                            },
                                          ]}
                                        >
                                          {t.history.proofTag}
                                        </Text>
                                      </Pressable>
                                    ) : null}

                                    <Text
                                      style={[
                                        styles.eventClock,
                                        {
                                          color: palette.success,
                                          fontFamily: FONTS.mono,
                                        },
                                      ]}
                                    >
                                      {formatTimeHHMM(ev.checkedAt)}
                                    </Text>
                                  </View>
                                );
                              })}
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                );
              })}

              <Text
                style={[
                  styles.footerQuote,
                  { color: palette.textMuted, fontFamily: FONTS.display },
                ]}
              >
                {t.history.quote}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <PhotoViewerModal
        visible={Boolean(viewingPhoto)}
        uri={viewingPhoto?.uri ?? null}
        caption={viewingPhoto?.caption}
        timestampIso={viewingPhoto?.timestampIso}
        onClose={() => setViewingPhoto(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  container: {
    width: '100%',
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  title: {
    fontSize: 22,
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
    marginBottom: 14,
  },
  filtersRow: {
    gap: 7,
    paddingBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  filterText: {
    fontSize: 12.5,
  },
  emptyCard: {
    borderRadius: RADII.xl,
    padding: 28,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 17,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 13.5,
    lineHeight: 19,
    textAlign: 'center',
  },
  quote: {
    fontSize: 13,
    marginTop: 6,
  },
  groupsWrap: {
    gap: 18,
  },
  daySection: {
    gap: 10,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  dayTitle: {
    fontSize: 15,
    letterSpacing: -0.3,
  },
  countBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
  },
  countBadgeText: {
    fontSize: 11,
    fontFamily: FONTS.monoBold,
  },
  sessionsStack: {
    gap: 12,
  },
  sessionCard: {
    borderRadius: RADII.xl,
    overflow: 'hidden',
  },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  sessionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sessionName: {
    fontSize: 14.5,
  },
  sessionTime: {
    fontSize: 12.5,
  },
  eventsList: {
    padding: 14,
    gap: 10,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  eventIconTile: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventClock: {
    fontSize: 12.5,
    fontVariant: ['tabular-nums'],
  },
  eventText: {
    flex: 1,
    fontSize: 14,
  },
  proofPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingRight: 8,
    paddingLeft: 3,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  proofMini: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  proofPillText: {
    fontSize: 11,
  },
  footerQuote: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 4,
  },
});
