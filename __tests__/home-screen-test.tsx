import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { HomeScreen } from '../src/HomeScreen';

jest.mock('expo-haptics', () => ({
  AndroidHaptics: { Clock_Tick: 'clock-tick', Segment_Tick: 'segment-tick' },
  ImpactFeedbackStyle: { Soft: 'soft' },
  performAndroidHapticsAsync: jest.fn().mockResolvedValue(undefined),
  impactAsync: jest.fn().mockResolvedValue(undefined),
}));

async function renderHome() {
  await render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 24, left: 0, right: 0, bottom: 0 },
      }}
    >
      <HomeScreen />
    </SafeAreaProvider>,
  );
}

test('pokazuje auto, najbliższą sprawę i oba terminy', async () => {
  await renderHome();

  expect(screen.getByRole('header', { name: 'Honda Accord' })).toBeVisible();
  expect(screen.queryByText('MÓJ SAMOCHÓD')).toBeNull();
  expect(screen.getByLabelText('Rejestracja: WX 4821K')).toBeVisible();
  expect(screen.getByText('148 420 km')).toBeVisible();
  expect(screen.getByText('580 km')).toBeVisible();
  expect(screen.queryByText('do wymiany oleju')).toBeNull();
  expect(screen.getByText('18 stycznia 2027')).toBeVisible();
  expect(screen.getByText('9 lutego 2027')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Wydatki auta' })).toBeEnabled();
});

test.each([
  { os: 'ios', version: '17.0', effect: Haptics.ImpactFeedbackStyle.Soft },
  { os: 'android', version: 31, effect: Haptics.AndroidHaptics.Clock_Tick },
  { os: 'android', version: 33, effect: Haptics.AndroidHaptics.Clock_Tick },
  { os: 'android', version: 34, effect: Haptics.AndroidHaptics.Segment_Tick },
] as const)('panel na $os ($version) pokazuje stałe kwoty, zmienia obserwację i wywołuje haptykę raz na otwarcie i zamknięcie', async ({ os, version, effect }) => {
  jest.clearAllMocks();
  jest.useFakeTimers();
  const platform = jest.replaceProperty(Platform, 'OS', os);
  const platformVersion = jest.spyOn(Platform, 'Version', 'get').mockReturnValue(version);
  const random = jest.spyOn(Math, 'random').mockReturnValue(0);
  const layoutEvent = { nativeEvent: { layout: { x: 0, y: 380, width: 390, height: 464 } } };
  const touchAt = (pageY: number) => ({ nativeEvent: { pageY } });
  const haptic = os === 'android' ? Haptics.performAndroidHapticsAsync : Haptics.impactAsync;
  const otherHaptic = os === 'android' ? Haptics.impactAsync : Haptics.performAndroidHapticsAsync;

  function expectHapticCalls(count: number) {
    expect(haptic).toHaveBeenCalledTimes(count);
    expect(haptic).toHaveBeenLastCalledWith(effect);
    expect(otherHaptic).not.toHaveBeenCalled();
  }

  try {
    await renderHome();

    await fireEvent.press(screen.getByRole('button', { name: 'Wydatki auta' }));
    await fireEvent(screen.getByTestId('expenses-sheet'), 'layout', layoutEvent);
    await fireEvent(screen.getByTestId('expenses-sheet'), 'layout', layoutEvent);

    expect(screen.getByRole('header', { name: 'Wydatki' })).toBeVisible();
    expect(screen.getByText('Honda Accord - WX 4821K')).toBeVisible();
    expect(screen.getByText('3 440 zł')).toBeVisible();
    expect(screen.getByText('840 zł')).toBeVisible();
    expect(screen.getByText('1 120 zł')).toBeVisible();
    expect(screen.getByText('1 480 zł')).toBeVisible();
    expect(screen.queryByText('Wydatki według lat')).toBeNull();
    expect(screen.queryByText(/2023[–-]2025/)).toBeNull();
    expect(screen.queryByText('OBSERWACJA')).toBeNull();
    expect(screen.getByTestId('expense-observation')).toHaveTextContent('Najmniej wydano w 2023 r. - 840 zł.');
    const firstObservation = screen.getByTestId('expense-observation').props.children;
    expectHapticCalls(1);

    const closeButton = screen.getByRole('button', { name: 'Zamknij wydatki' });
    await fireEvent.press(closeButton);
    if (screen.queryByRole('button', { name: 'Zamknij wydatki' })) {
      await fireEvent.press(closeButton);
    }
    await waitFor(() => expect(screen.queryByRole('header', { name: 'Wydatki' })).toBeNull());
    expectHapticCalls(2);

    await fireEvent.press(screen.getByRole('button', { name: 'Wydatki auta' }));
    await fireEvent(screen.getByTestId('expenses-sheet'), 'layout', layoutEvent);
    await act(async () => { jest.advanceTimersByTime(350); });

    expect(screen.getByTestId('expense-observation')).not.toHaveTextContent(firstObservation);
    for (const [year, value] of [['2023', '840 zł'], ['2024', '1 120 zł'], ['2025', '1 480 zł']]) {
      expect(screen.getByLabelText(`${year}: ${value}`)).toBeVisible();
    }
    expectHapticCalls(3);

    const header = screen.getByTestId('expenses-drag-header');
    await fireEvent(header, 'responderGrant', touchAt(400));
    await fireEvent(header, 'responderMove', touchAt(430));
    await fireEvent(header, 'responderRelease', touchAt(430));
    expect(screen.getByRole('header', { name: 'Wydatki' })).toBeVisible();
    expectHapticCalls(3);

    await fireEvent(header, 'responderGrant', touchAt(400));
    await fireEvent(header, 'responderMove', touchAt(520));
    await fireEvent(header, 'responderRelease', touchAt(520));
    await waitFor(() => expect(screen.queryByRole('header', { name: 'Wydatki' })).toBeNull());
    expectHapticCalls(4);
  } finally {
    random.mockRestore();
    platformVersion.mockRestore();
    platform.restore();
    jest.useRealTimers();
  }
});

test('po wykonaniu pokazuje badanie na głównej karcie, a cofnięcie przywraca wymianę', async () => {
  await renderHome();

  await fireEvent.press(screen.getByRole('button', { name: 'Oznacz jako wykonaną' }));

  expect(screen.queryByText('Wymiana oleju')).toBeNull();
  expect(screen.getByRole('header', { name: 'Badanie techniczne' })).toBeVisible();
  expect(screen.getByText('18 sty 2027')).toBeVisible();
  expect(screen.queryByText(/Termin badania/)).toBeNull();
  expect(screen.getAllByText('Badanie techniczne')).toHaveLength(1);
  expect(screen.getByText('Odnowienie OC')).toBeVisible();

  await fireEvent.press(screen.getByRole('button', { name: 'Cofnij' }));

  expect(screen.getByRole('header', { name: 'Wymiana oleju' })).toBeVisible();
  expect(screen.getByText('580 km')).toBeVisible();
  expect(screen.getByText('18 stycznia 2027')).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Cofnij' })).toBeNull();
});
