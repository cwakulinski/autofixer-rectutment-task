import * as Haptics from 'expo-haptics';
import { useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { colors } from './colors';
import { annualExpenses, formatExpense, totalExpenses } from './data/expenses';
import { vehicle } from './data/vehicle';
import { Icon, WrenchIllustration } from './graphics';

const chartHeight = 120;
const peakExpense = Math.max(...annualExpenses.map(({ amount }) => amount));
const barColors = ['#A4D7E9', '#58A9C6', colors.accent];
const useNativeDriver = Platform.OS !== 'web';
const android14ApiLevel = 34;

function playDrawerHaptic() {
  const feedback = Platform.OS === 'android'
    ? Haptics.performAndroidHapticsAsync(
        Platform.Version >= android14ApiLevel
          ? Haptics.AndroidHaptics.Segment_Tick
          : Haptics.AndroidHaptics.Clock_Tick,
      )
    : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);

  // Feedback may be unavailable on this device; the drawer still works.
  void feedback.catch(() => {});
}

type Props = {
  observation: string;
  onDismiss: () => void;
};

export function ExpensesDrawer({ observation, onDismiss }: Props) {
  const { height } = useWindowDimensions();
  const [translateY] = useState(() => new Animated.Value(height));
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const sheetHeight = useRef(height);
  const dragStartY = useRef(0);
  const phase = useRef<'waiting' | 'opening' | 'open' | 'closing'>('waiting');

  function openOnLayout(event: LayoutChangeEvent) {
    const measuredHeight = event.nativeEvent.layout.height;
    if (measuredHeight <= 0) return;
    sheetHeight.current = measuredHeight;
    if (phase.current !== 'waiting') return;

    phase.current = 'opening';
    translateY.setValue(measuredHeight);
    playDrawerHaptic();
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver,
      }),
      Animated.timing(backdropOpacity, { toValue: 1, duration: 230, useNativeDriver }),
    ]).start(({ finished }) => {
      if (finished && phase.current === 'opening') phase.current = 'open';
    });
  }

  function close() {
    if (phase.current === 'closing') return;
    if (phase.current === 'waiting') {
      phase.current = 'closing';
      onDismiss();
      return;
    }

    phase.current = 'closing';
    translateY.stopAnimation();
    backdropOpacity.stopAnimation();
    playDrawerHaptic();
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: sheetHeight.current,
        duration: 220,
        easing: Easing.in(Easing.quad),
        useNativeDriver,
      }),
      Animated.timing(backdropOpacity, { toValue: 0, duration: 220, useNativeDriver }),
    ]).start(({ finished }) => {
      if (finished) onDismiss();
    });
  }

  function restorePosition() {
    if (phase.current !== 'open') return;
    Animated.parallel([
      Animated.timing(translateY, { toValue: 0, duration: 180, useNativeDriver }),
      Animated.timing(backdropOpacity, { toValue: 1, duration: 180, useNativeDriver }),
    ]).start();
  }

  function moveSheet(event: GestureResponderEvent) {
    if (phase.current !== 'open') return;
    const distance = Math.min(sheetHeight.current, Math.max(0, event.nativeEvent.pageY - dragStartY.current));
    translateY.setValue(distance);
    backdropOpacity.setValue(1 - distance / sheetHeight.current);
  }

  function releaseSheet(event: GestureResponderEvent) {
    if (event.nativeEvent.pageY - dragStartY.current >= 80) {
      close();
    } else {
      restorePosition();
    }
  }

  return (
    <Modal transparent statusBarTranslucent onRequestClose={close}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.overlay}>
          <Animated.View
            aria-hidden
            pointerEvents="none"
            style={[styles.backdrop, { opacity: backdropOpacity }]}
          />
          <Animated.View
            accessibilityViewIsModal
            onLayout={openOnLayout}
            testID="expenses-sheet"
            style={[styles.sheet, { transform: [{ translateY }] }]}
          >
            <View
              testID="expenses-drag-header"
              onStartShouldSetResponder={() => phase.current === 'open'}
              onResponderGrant={(event) => { dragStartY.current = event.nativeEvent.pageY; }}
              onResponderMove={moveSheet}
              onResponderRelease={releaseSheet}
              onResponderTerminationRequest={() => true}
              onResponderTerminate={restorePosition}
              style={styles.header}
            >
              <View aria-hidden style={styles.handle} />
              <View style={styles.headerRow}>
                <View style={styles.headerCopy}>
                  <Text accessibilityRole="header" style={styles.title}>Wydatki</Text>
                  <Text style={styles.vehicle}>{vehicle.model} - {vehicle.registration}</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Zamknij wydatki"
                  onPress={close}
                  style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
                >
                  <Icon name="close" color={colors.accent} size={21} />
                </Pressable>
              </View>
            </View>

            <ScrollView style={styles.body} contentContainerStyle={styles.content}>
              <View style={styles.totalCard}>
                <View style={styles.totalCopy}>
                  <Text style={styles.totalLabel}>Łącznie za serwis i części</Text>
                  <Text style={styles.totalAmount}>{formatExpense(totalExpenses)}</Text>
                </View>
                <WrenchIllustration />
              </View>

              <View style={styles.chart}>
                <View aria-hidden style={styles.grid}>
                  <View style={styles.gridLine} />
                  <View style={styles.gridLine} />
                  <View style={styles.gridLine} />
                </View>
                {annualExpenses.map(({ year, amount }, index) => (
                  <View
                    key={year}
                    accessible
                    accessibilityLabel={`${year}: ${formatExpense(amount)}`}
                    style={styles.column}
                  >
                    <View style={styles.barSlot}>
                      <Text style={styles.barAmount}>{formatExpense(amount)}</Text>
                      <View
                        style={[
                          styles.bar,
                          { height: chartHeight * amount / peakExpense, backgroundColor: barColors[index] },
                        ]}
                      />
                    </View>
                    <Text style={styles.year}>{year}</Text>
                  </View>
                ))}
              </View>

              <Text testID="expense-observation" style={styles.observation}>{observation}</Text>
            </ScrollView>
          </Animated.View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingTop: 12 },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(23, 40, 49, 0.5)' },
  sheet: {
    width: '100%',
    maxWidth: 520,
    flexShrink: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    ...Platform.select({ web: { touchAction: 'none', userSelect: 'none' } }),
  },
  handle: {
    width: 40,
    height: 4,
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: '#B0C7D2',
    marginBottom: 14,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerCopy: { flex: 1 },
  title: { color: colors.text, fontSize: 30, letterSpacing: -1, fontWeight: '800' },
  vehicle: { color: colors.muted, fontSize: 13, marginTop: 3 },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tint,
  },
  pressed: { opacity: 0.7 },
  body: { flexGrow: 0, flexShrink: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 22 },
  totalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.ice,
  },
  totalCopy: { flex: 1 },
  totalLabel: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  totalAmount: {
    color: colors.accent,
    fontSize: 37,
    fontWeight: '800',
    letterSpacing: -1.5,
    fontVariant: ['tabular-nums'],
  },
  chart: { flexDirection: 'row', gap: 8, marginTop: 20 },
  grid: {
    position: 'absolute',
    top: 28,
    left: 0,
    right: 0,
    height: chartHeight,
    justifyContent: 'space-between',
  },
  gridLine: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
  column: { flex: 1 },
  barSlot: { height: chartHeight + 28, gap: 5, justifyContent: 'flex-end', alignItems: 'center' },
  barAmount: { color: colors.text, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  bar: { width: '72%', maxWidth: 64, borderTopLeftRadius: 9, borderTopRightRadius: 9 },
  year: { color: colors.muted, fontSize: 13, fontWeight: '600', textAlign: 'center', marginTop: 7 },
  observation: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 18 },
});
