# Getting started

## Installation

```sh
npm install yooo-native
# or
yarn add yooo-native
```

## Peer dependencies

yooo-native needs these packages installed in your app:

```sh
npm install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/docs/)
- [React Native Safe Area Context](https://docs.expo.dev/versions/latest/sdk/safe-area-context/)
- [React Native SVG](https://github.com/software-mansion/react-native-svg)

Versions used by this library are listed in the `peerDependencies` field of `package.json`.

## Setup

Wrap your app with `YoooProvider` and render a `Toaster` at the root. The `Toaster` must be inside `SafeAreaProvider` and `GestureHandlerRootView` when you use those in your app.

```tsx
import { Toaster, YoooProvider } from 'yooo-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView>
        <YoooProvider theme="system">
          <NavigationContainer>{/* your screens */}</NavigationContainer>
          <Toaster />
        </YoooProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
```

Notes:

- `YoooProvider` is optional for UI components: without it they fall back to the system color scheme. It is recommended so light and dark mode stay consistent across the app. See [Theming](./theming.md).
- `Toaster` is required before calling `toast()` or `alert()`. Both functions can be called from anywhere, including outside React components, as long as a `Toaster` is mounted.

## First toast

```tsx
import { toast } from 'yooo-native';

toast('Hello World');
toast.success('Saved!');
toast.error('Something went wrong');
```

See [Toast](./toast.md) and [Toaster](./toaster.md) for the full API.

## First alert

```tsx
import { alert } from 'yooo-native';

alert.confirm('Delete this item?', {
  onConfirm: () => deleteItem(),
});
```

See [Alert](./alert.md) for the full API.

## UI components

```tsx
import { Button, Input, Label } from 'yooo-native';

<Label>Email</Label>
<Input placeholder="you@example.com" autoCapitalize="none" />
<Button onPress={save}>Save</Button>
```

Browse the [documentation index](./README.md) for every component.

## Web support

yooo-native targets native platforms. If your app also runs on web, keep a platform split so web uses a web toast library and native uses yooo-native:

```ts
// yooo.ts (native)
export * from 'yooo-native';
```

```ts
// yooo.web.ts (web)
export * from 'sonner';
```
