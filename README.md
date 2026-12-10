# yooo-native

A React Native UI library with toasts, alerts, and ready-to-use components. Built on Reanimated 3 for smooth 60 FPS animations.

<!-- ![yooo-native](https://github.com/user-attachments/assets/0baf95df-9c99-4db6-877e-1edcc0eca0d4) -->

## Features

- **Toasts**: success, error, warning, info, loading, promise, and custom variants
- **Alert dialogs**: centered alerts plus `alert.dialog()`, a drop-in replacement for `Alert.alert()`
- **18 UI components**: Accordion, Avatar, Badge, Button, Card, Checkbox, Dialog, Input, Label, OtpInput, Progress, Radio, Separator, Skeleton, Spinner, Switch, Tabs, TextArea
- **13 SVG icons**: CircleCheck, CircleX, Info, TriangleAlert, X, Loader, Bell, Heart, Star, Check, AlertCircle, ChevronRight, ChevronDown
- **Theming**: built-in dark mode with `YoooProvider`, plus `useYoooTheme` and `useYoooColors` hooks
- **Performant**: Reanimated 3 animations at 60 FPS
- **Expo and NativeWind compatible**
- **Works outside React components**: call `toast()` or `alert()` from anywhere once a `Toaster` is mounted

## Showcase

<img width="416" alt="Toast demo" src="https://github.com/user-attachments/assets/fb986f0f-6f5a-4716-9633-6dfe492a9e9c">
<img width="388" alt="Alert demo" src="https://github.com/user-attachments/assets/8fa438c4-3c65-4f8f-ad15-52cc24e1faf5">
<img width="392" alt="Components demo" src="https://github.com/user-attachments/assets/fe43bc29-5d25-4e32-a88c-bba6e58a6eda">
<img width="388" alt="Dark mode demo" src="https://github.com/user-attachments/assets/ead85100-b52e-433a-b8b8-9416cfb79b63">
<img width="406" alt="Full demo" src="https://github.com/user-attachments/assets/bbc20957-160f-43c1-b317-b64512ec7cef">

## Installation

```sh
npm install yooo-native
# or
yarn add yooo-native
```

### Peer Dependencies

```sh
npm install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/docs/)
- [React Native Safe Area Context](https://docs.expo.dev/versions/latest/sdk/safe-area-context/)
- [React Native SVG](https://github.com/software-mansion/react-native-svg)

See [Getting started](documentation/getting-started.md) for the full setup, including `SafeAreaProvider` and `GestureHandlerRootView` placement.

## Quick Start

Wrap your app with `YoooProvider` and add the `Toaster`:

```tsx
import { Toaster, YoooProvider } from 'yooo-native';

export default function App() {
  return (
    <YoooProvider theme="system">
      <NavigationContainer>{/* your screens */}</NavigationContainer>
      <Toaster />
    </YoooProvider>
  );
}
```

## Toasts

```tsx
import { toast } from 'yooo-native';

toast('Hello World');
toast.success('Saved!');
toast.error('Something went wrong');
toast.warning('Check your input');
toast.info('FYI');

// Promise toast with loading state
toast.promise(fetchData(), {
  loading: 'Loading...',
  success: 'Done!',
  error: 'Failed',
});
```

Full API, options table, update/dismiss/wiggle, and custom toasts: [Toast documentation](documentation/toast.md) and [Toaster documentation](documentation/toaster.md).

## Alert Dialogs

```tsx
import { alert } from 'yooo-native';

alert.info('Heads up!');
alert.success('Operation completed');
alert.error('Something went wrong');

// Confirmation
alert.confirm('Are you sure?', {
  onConfirm: () => deleteItem(),
  onCancel: () => console.log('Cancelled'),
});

// Drop-in replacement for Alert.alert()
alert.dialog('Delete Item', 'This cannot be undone.', [
  { text: 'Cancel', style: 'cancel' },
  { text: 'Delete', style: 'destructive', onPress: () => deleteItem() },
]);

// Custom JSX
alert.custom(<YourCustomComponent />);
```

Full API and button mapping rules: [Alert documentation](documentation/alert.md).

## Components

All components are theme-aware via `YoooProvider`. Each component has its own detailed page in [`documentation/components/`](documentation/README.md) with props, defaults, examples, and behavior notes.

```tsx
import { Button, Check } from 'yooo-native';

<Button variant="primary" onPress={save}>Save</Button>
<Button variant="destructive" icon={<Check size={20} color="#FFF" />}>Delete</Button>
<Button variant="ghost" loading>Loading...</Button>
```

```tsx
import { Input, Label, OtpInput } from 'yooo-native';

<Label>Email</Label>
<Input placeholder="you@example.com" autoCapitalize="none" />
<Input error placeholder="Required field" />

<Label>Verification code</Label>
<OtpInput numberOfDigits={6} placeholder="•" onFilled={(code) => verify(code)} />
```

```tsx
import { Switch, Badge, Bell, Avatar, Card, Spinner, Separator } from 'yooo-native';

<Switch value={enabled} onValueChange={setEnabled} />
<Badge variant="success">Active</Badge>
<Badge variant="info" icon={<Bell size={12} color="#FFF" />}>3 notifications</Badge>
<Avatar name="John Doe" size="medium" backgroundColor="#FF0000" />
<Card variant="elevated"><Text>Elevated card with shadow</Text></Card>
<Spinner size="medium" color="#007AFF" />
<Separator orientation="vertical" />
```

Component list with a link to each detailed page:

- [Accordion](documentation/components/accordion.md), [Avatar](documentation/components/avatar.md), [Badge](documentation/components/badge.md), [Button](documentation/components/button.md), [Card](documentation/components/card.md), [Checkbox](documentation/components/checkbox.md)
- [Dialog](documentation/components/dialog.md), [Input](documentation/components/input.md), [Label](documentation/components/label.md), [OtpInput](documentation/components/otp-input.md), [Progress](documentation/components/progress.md), [Radio](documentation/components/radio.md)
- [Separator](documentation/components/separator.md), [Skeleton](documentation/components/skeleton.md), [Spinner](documentation/components/spinner.md), [Switch](documentation/components/switch.md), [Tabs](documentation/components/tabs.md), [TextArea](documentation/components/textarea.md)

## Icons

13 SVG icons included. Every icon takes `size` (default 24), `color`, and any other `react-native-svg` props.

```tsx
import { CircleCheck, Bell, Heart, Star, Check, Info, X, Loader,
         CircleX, TriangleAlert, AlertCircle, ChevronRight, ChevronDown } from 'yooo-native';

<Bell size={24} color="#007AFF" />
<Heart size={20} color="#FF69B4" />
<Star size={28} color="#FFD700" />
```

See [Icons documentation](documentation/icons.md) for the full list and guidance.

## Documentation

- [Documentation index](documentation/README.md): every feature and component page
- [Getting started](documentation/getting-started.md): install and setup
- [Theming](documentation/theming.md): `YoooProvider`, hooks, and color tokens
- [COMPONENTS.md](COMPONENTS.md): quick index linking to each detailed page

<!-- ## Recording

https://github.com/user-attachments/assets/ccc428ca-37c3-4589-9e8c-f414c40d764c -->

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT
