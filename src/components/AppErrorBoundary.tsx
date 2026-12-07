import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, LIGHT_PALETTE, RADII } from '../theme/tokens';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Root crash boundary: catches unexpected rendering failures and offers
 * a calm, one-tap recovery UI instead of a blank screen.
 */
export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  constructor(props: AppErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Beklenmeyen bir hata oluştu.',
    };
  }

  componentDidCatch(error: Error) {
    if (__DEV__) {
      console.error('[AppErrorBoundary]', error);
    }
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: LIGHT_PALETTE.background }]}
      >
        <View style={styles.wrap}>
          <View
            style={[
              styles.card,
              {
                backgroundColor: LIGHT_PALETTE.surface,
                borderColor: LIGHT_PALETTE.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                { backgroundColor: LIGHT_PALETTE.dangerSoft },
              ]}
            >
              <Ionicons
                name="shield-outline"
                size={28}
                color={LIGHT_PALETTE.danger}
              />
            </View>
            <Text style={[styles.title, { color: LIGHT_PALETTE.text }]}>
              Küçük bir aksaklık oldu
            </Text>
            <Text style={[styles.body, { color: LIGHT_PALETTE.textSecondary }]}>
              Verilerin cihazında güvende. Aşağıdaki düğmeyle ekranı hemen
              yenileyebilirsin.
            </Text>
            {this.state.errorMessage ? (
              <Text
                style={[
                  styles.code,
                  {
                    color: LIGHT_PALETTE.textMuted,
                    backgroundColor: LIGHT_PALETTE.backgroundSoft,
                  },
                ]}
                numberOfLines={3}
              >
                {this.state.errorMessage}
              </Text>
            ) : null}
            <Pressable
              onPress={this.handleRecover}
              accessibilityRole="button"
              accessibilityLabel="Uygulamayı yenile"
              style={({ pressed }) => [
                styles.btn,
                {
                  backgroundColor: LIGHT_PALETTE.primary,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <Ionicons name="refresh-outline" size={16} color="#FFFFFF" />
              <Text style={styles.btnText}>Yeniden Dene</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 18,
    textAlign: 'center',
  },
  body: {
    fontFamily: FONTS.regular,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
  code: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADII.sm,
    alignSelf: 'stretch',
    textAlign: 'center',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 44,
    paddingHorizontal: 20,
    borderRadius: RADII.pill,
    marginTop: 6,
  },
  btnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 14,
    color: '#FFFFFF',
  },
});
