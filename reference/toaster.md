# Toaster

`Toaster` is the root component that renders all toasts and alerts. Mount exactly one `Toaster` at the root of your app, after your navigation container, so toasts appear on every screen. See [Getting started](./getting-started.md).

## Usage

```tsx
import { Toaster } from 'yooo-native';

<Toaster position="top-center" />
```

Inside `SafeAreaProvider` and `GestureHandlerRootView` when your app uses them. See [Getting started](./getting-started.md) for the full setup example.

## Props

Defaults below come from `toastDefaultValues` in `src/constants.ts`. Explicit props win, then `toastOptions`, then these defaults.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `4000` | Default auto-close time in milliseconds for toasts. |
| `theme` | `'light' \| 'dark' \| 'system'` | from `YoooProvider`, else `'system'` | Toast color theme. Independent from component theming when set here. |
| `visibleToasts` | `number` | `3` | Maximum number of toasts kept in the stack. Older toasts are removed when the limit is exceeded. |
| `position` | `'top-center' \| 'bottom-center' \| 'center'` | `'top-center'` | Default toast position. `'center'` is used by alerts. |
| `offset` | `number` | `0` | Offset from the top or bottom edge. |
| `closeButton` | `boolean` | `false` | Show a close button on all toasts by default. |
| `invert` | `boolean` | `false` | Dark toasts in light mode and vice versa, for all toasts. |
| `gap` | `number` | `14` | Gap between stacked toasts. |
| `swipeToDismissDirection` | `'left' \| 'up'` | `'up'` | Swipe direction that dismisses a toast. |
| `autoWiggleOnUpdate` | `'never' \| 'toast-change' \| 'always'` | `'never'` | When `toast()` updates an existing toast by id, `'always'` wiggles it on every update and `'toast-change'` only when the content changed. |
| `richColors` | `boolean` | `false` | More colorful success and error styling for all toasts. |
| `pauseWhenPageIsHidden` | `boolean` | `false` | Pauses toast timers when the app goes to the background. |
| `icons` | `{ success?, error?, warning?, info?, loading? }` | built-in icons | Replaces the default variant icons. Each value is a React node. |
| `loadingIcon` | `React.ReactNode` | `Loader` icon | Replaces the loading spinner icon. |
| `toastOptions` | object | `{}` | Default options applied to every toast. See below. |
| `ToasterOverlayWrapper` | `React.ComponentType<{ children }>` | none | Wraps the whole toaster layer. Use with overlay libraries such as `react-native-z-view`. |
| `ToastWrapper` | `React.ComponentType<{ toastId, children }>` | none | Wraps each toast. Receives `toastId` so the wrapper can dismiss that toast, for example tap to dismiss. |

## toastOptions

`toastOptions` sets defaults for every toast. Individual `toast()` calls override these values.

| Option | Type | Description |
| --- | --- | --- |
| `style` | `ViewStyle` | Default container style for all toasts. |
| `toastContainerStyle` | `ViewStyle` | Style for the outer toast container. |
| `toastContentStyle` | `ViewStyle` | Style for the content row inside a toast. |
| `titleStyle` | `TextStyle` | Style for toast titles. |
| `descriptionStyle` | `TextStyle` | Style for toast descriptions. |
| `buttonsStyle` | `ViewStyle` | Style for the action button row. |
| `closeButtonStyle` | `ViewStyle` | Style for the close button. |
| `closeButtonIconStyle` | `ViewStyle` | Style for the close button icon. |
| `actionButtonStyle` | `ViewStyle` | Style for action buttons. |
| `actionButtonTextStyle` | `TextStyle` | Style for action button labels. |
| `cancelButtonStyle` | `ViewStyle` | Style for cancel buttons. |
| `cancelButtonTextStyle` | `TextStyle` | Style for cancel button labels. |
| `unstyled` | `boolean` | Removes default toast styling for all toasts. |

```tsx
<Toaster
  position="bottom-center"
  visibleToasts={5}
  toastOptions={{
    style: { backgroundColor: '#111827' },
    titleStyle: { color: '#FFFFFF' },
    descriptionStyle: { color: '#D1D5DB' },
  }}
/>
```

## Positions

- `top-center`: stacked from the top. Newest toast appears first.
- `bottom-center`: stacked from the bottom. Newest toast appears last.
- `center`: centered on screen. Used by `alert()` calls. Per-toast `position` can differ from the Toaster default, and each position gets its own layer.

## Overlay wrapper example

```tsx
import { ZView } from 'react-native-z-view';

<Toaster ToasterOverlayWrapper={ZView} />
```

## Per-toast wrapper example

Tap anywhere on a toast to dismiss it:

```tsx
import { Pressable } from 'react-native';
import { toast } from 'yooo-native';

function TapToDismiss({ toastId, children }) {
  return (
    <Pressable onPress={() => toast.dismiss(toastId)}>{children}</Pressable>
  );
}

<Toaster ToastWrapper={TapToDismiss} />
```

## Notes

- Only one `Toaster` should be mounted. Calling `toast()` or `alert()` with no `Toaster` mounted throws `ToastContext is not initialized`.
- The props table for individual toast options is in [Toast](./toast.md). Alert behavior is in [Alert](./alert.md).
