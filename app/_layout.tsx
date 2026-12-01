import { TrueSheetProvider } from '@lodev09/react-native-true-sheet';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { SearchTransitionContext } from '../repro-state';

export default function RootLayout() {
  const [searchTransitionPending, setSearchTransitionPending] = useState(false);

  return (
    <SearchTransitionContext.Provider value={searchTransitionPending}>
      <TrueSheetProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'ios_from_right' }}>
          <Stack.Screen
            name="(tabs)"
            listeners={{
              transitionEnd: ({ data }) => {
                if (!data.closing) setSearchTransitionPending(false);
              },
            }}
          />
          <Stack.Screen
            name="search"
            listeners={{ focus: () => setSearchTransitionPending(true) }}
          />
        </Stack>
      </TrueSheetProvider>
    </SearchTransitionContext.Provider>
  );
}
