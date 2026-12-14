import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from './colors';
import { pickExpenseObservation } from './data/expenses';
import { deadlines, oilChange, vehicle } from './data/vehicle';
import { ExpensesDrawer } from './ExpensesDrawer';
import { CarIllustration, Icon } from './graphics';

const numberFormat = new Intl.NumberFormat('pl-PL', { useGrouping: 'always' });
const shortDateFormat = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});
const fullDateFormat = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function HomeScreen() {
  const [oilChangeDone, setOilChangeDone] = useState(false);
  const [expenses, setExpenses] = useState<{ open: boolean; observation: string | null }>({
    open: false,
    observation: null,
  });
  const [inspection] = deadlines;
  const upcoming = oilChangeDone ? deadlines.slice(1) : deadlines;
  const inspectionDate = new Date(inspection.date);

  function openExpenses() {
    if (expenses.open) return;
    setExpenses({ open: true, observation: pickExpenseObservation(expenses.observation) });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <Icon name="wheel" color={colors.white} size={19} />
          </View>
          <Text accessibilityLabel="autofixer" style={styles.brandName}>
            autofixer<Text style={styles.brandDot}>.</Text>
          </Text>
        </View>

        <View style={styles.vehicle}>
          <View aria-hidden pointerEvents="none" style={styles.carArt}>
            <CarIllustration />
          </View>
          <Text accessibilityRole="header" style={styles.model}>{vehicle.model}</Text>
          <Text accessibilityLabel={`Rejestracja: ${vehicle.registration}`} style={styles.plate}>
            {vehicle.registration}
          </Text>
          <View style={styles.odometer}>
            <Icon name="gauge" color={colors.accent} size={17} />
            <Text style={styles.odometerValue}>
              {numberFormat.format(vehicle.odometerKm)} km
            </Text>
            <Text style={styles.mutedText}>ostatni przebieg</Text>
          </View>
        </View>

        <View style={styles.priority}>
          <View pointerEvents="none" style={styles.priorityRing} />
          <View style={styles.priorityHeader}>
            <View style={styles.priorityHeading}>
              <Text style={styles.eyebrow}>NAJBLIŻSZA SPRAWA</Text>
              <Text accessibilityRole="header" style={styles.priorityTitle}>
                {oilChangeDone ? inspection.title : oilChange.title}
              </Text>
            </View>
            <View style={styles.priorityIcon}>
              <Icon name={oilChangeDone ? 'calendar' : 'drop'} color={colors.accent} size={23} />
            </View>
          </View>
          {oilChangeDone ? (
            <Text
              accessibilityLabel={fullDateFormat.format(inspectionDate)}
              style={styles.priorityValue}
            >
              {shortDateFormat.format(inspectionDate)}
              <Text style={styles.priorityUnit}> {inspectionDate.getUTCFullYear()}</Text>
            </Text>
          ) : (
            <Text style={styles.priorityValue}>
              {oilChange.remainingKm}<Text style={styles.priorityUnit}> km</Text>
            </Text>
          )}
          {!oilChangeDone && (
            <Pressable
              accessibilityRole="button"
              onPress={() => setOilChangeDone(true)}
              style={({ pressed }) => [styles.completeButton, pressed && styles.pressed]}
            >
              <Text style={styles.completeLabel}>Oznacz jako wykonaną</Text>
            </Pressable>
          )}
        </View>

        {oilChangeDone && (
          <View style={styles.confirmation}>
            <Icon name="check" color={colors.accent} size={16} />
            <Text accessibilityLiveRegion="polite" style={styles.confirmationText}>
              Oznaczono wymianę oleju
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setOilChangeDone(false)}
              style={({ pressed }) => [styles.undoButton, pressed && styles.pressed]}
            >
              <Text style={styles.undoLabel}>Cofnij</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.schedule}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Kolejne terminy</Text>
          <View style={styles.deadlines}>
            {upcoming.map((deadline, index) => (
              <View
                key={deadline.id}
                style={[styles.deadline, index > 0 && styles.deadlineDivider]}
              >
                <View style={styles.rowIcon}>
                  <Icon
                    name={deadline.id === 'inspection' ? 'calendar' : 'shield'}
                    color={colors.accent}
                    size={19}
                  />
                </View>
                <Text style={styles.deadlineLabel}>{deadline.title}</Text>
                <Text style={styles.deadlineDate}>
                  {fullDateFormat.format(new Date(deadline.date))}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Wydatki auta"
          onPress={openExpenses}
          style={({ pressed }) => [styles.expenses, pressed && styles.pressed]}
        >
          <View style={styles.rowIcon}>
            <Icon name="chart" color={colors.accent} size={20} />
          </View>
          <View style={styles.expenseCopy}>
            <Text style={styles.expenseTitle}>Wydatki auta</Text>
            <Text style={styles.mutedText}>Serwis i części</Text>
          </View>
          <Icon name="chevron" color={colors.accent} size={19} />
        </Pressable>
      </ScrollView>

      {expenses.open && expenses.observation && (
        <ExpensesDrawer
          observation={expenses.observation}
          onDismiss={() => setExpenses((current) => ({ ...current, open: false }))}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 24 },
  brandIcon: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: 11,
  },
  brandName: { color: colors.text, fontSize: 23, letterSpacing: -1, fontWeight: '800' },
  brandDot: { color: colors.accent },
  vehicle: {
    backgroundColor: colors.tint,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    overflow: 'hidden',
  },
  carArt: { position: 'absolute', right: 4, bottom: 27, width: '43%', maxWidth: 176, height: 90 },
  eyebrow: { color: colors.accent, fontSize: 11, letterSpacing: 1.3, fontWeight: '800' },
  model: { color: colors.text, fontSize: 29, letterSpacing: -0.8, fontWeight: '800' },
  plate: {
    alignSelf: 'flex-start',
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 7,
  },
  odometer: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 14 },
  odometerValue: { color: colors.text, fontSize: 13, fontWeight: '700' },
  mutedText: { color: colors.muted, fontSize: 13 },
  priority: {
    backgroundColor: colors.ice,
    borderColor: '#CDEAF4',
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    overflow: 'hidden',
  },
  priorityRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    top: -99,
    right: -72,
    borderRadius: 100,
    borderWidth: 24,
    borderColor: '#D6EFF8',
  },
  priorityHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  priorityHeading: { flex: 1 },
  priorityTitle: { color: colors.text, fontSize: 23, letterSpacing: -0.5, fontWeight: '800', marginTop: 4 },
  priorityIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityValue: {
    color: colors.accent,
    fontSize: 56,
    fontWeight: '800',
    letterSpacing: -2.7,
    fontVariant: ['tabular-nums'],
    marginTop: 6,
  },
  priorityUnit: { fontSize: 28, letterSpacing: -0.5 },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: 16,
    padding: 10,
    borderRadius: 13,
    backgroundColor: colors.accent,
  },
  completeLabel: { flexShrink: 1, color: colors.white, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  pressed: { opacity: 0.75 },
  confirmation: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 12, marginTop: 8 },
  confirmationText: { flex: 1, color: colors.text, fontSize: 13 },
  undoButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 12 },
  undoLabel: { color: colors.accent, fontSize: 14, fontWeight: '800' },
  schedule: { marginTop: 22 },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: '800', marginBottom: 10 },
  deadlines: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 18 },
  deadline: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, padding: 10, paddingHorizontal: 12 },
  deadlineDivider: { borderTopWidth: 1, borderTopColor: colors.border },
  rowIcon: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.tint,
  },
  deadlineLabel: { flexGrow: 1, flexShrink: 1, color: colors.text, fontSize: 14, fontWeight: '700' },
  deadlineDate: { color: colors.muted, fontSize: 12 },
  expenses: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    backgroundColor: colors.white,
  },
  expenseCopy: { flex: 1 },
  expenseTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
});
