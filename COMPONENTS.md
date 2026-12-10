# Components

Full documentation lives in [`documentation/`](./documentation/README.md): one Markdown file per component and per feature, with props, defaults, examples, and behavior notes.

This file is kept as a quick index. It replaces the previous single-file API dump.

## Features

| Feature | Documentation |
| --- | --- |
| Getting started (install and setup) | [documentation/getting-started.md](./documentation/getting-started.md) |
| Theming (`YoooProvider`, hooks, tokens) | [documentation/theming.md](./documentation/theming.md) |
| Toast (`toast()` API) | [documentation/toast.md](./documentation/toast.md) |
| Toaster (root container) | [documentation/toaster.md](./documentation/toaster.md) |
| Alert (`alert()` API) | [documentation/alert.md](./documentation/alert.md) |
| Icons (13 SVGs) | [documentation/icons.md](./documentation/icons.md) |

## Components

| Component | Documentation | Summary |
| --- | --- | --- |
| Accordion | [documentation/components/accordion.md](./documentation/components/accordion.md) | Expandable sections, single or multiple open |
| Avatar | [documentation/components/avatar.md](./documentation/components/avatar.md) | Image avatar with initials fallback |
| Badge | [documentation/components/badge.md](./documentation/components/badge.md) | Status and count pill |
| Button | [documentation/components/button.md](./documentation/components/button.md) | Variants, sizes, icon, loading |
| Card | [documentation/components/card.md](./documentation/components/card.md) | Elevated, outlined, filled surface |
| Checkbox | [documentation/components/checkbox.md](./documentation/components/checkbox.md) | Animated checkbox |
| Dialog | [documentation/components/dialog.md](./documentation/components/dialog.md) | Controlled modal dialog parts |
| Input | [documentation/components/input.md](./documentation/components/input.md) | Themed text input, focus and error states |
| Label | [documentation/components/label.md](./documentation/components/label.md) | Form label text |
| OtpInput | [documentation/components/otp-input.md](./documentation/components/otp-input.md) | One-time-code input with customizable cells |
| Progress | [components/progress.md](./documentation/components/progress.md) | Animated progress bar |
| Radio | [documentation/components/radio.md](./documentation/components/radio.md) | RadioGroup and Radio options |
| Separator | [documentation/components/separator.md](./documentation/components/separator.md) | Divider line |
| Skeleton | [documentation/components/skeleton.md](./documentation/components/skeleton.md) | Pulsing loading placeholder |
| Spinner | [documentation/components/spinner.md](./documentation/components/spinner.md) | Rotating loader |
| Switch | [documentation/components/switch.md](./documentation/components/switch.md) | Toggle switch |
| Tabs | [documentation/components/tabs.md](./documentation/components/tabs.md) | Segmented tabs and panes |
| TextArea | [documentation/components/textarea.md](./documentation/components/textarea.md) | Multi-line themed input |

## Theming

Wrap your app with `YoooProvider` to provide a consistent theme for yooo-native UI components. If `theme` is not specified, the system theme is used.

```tsx
import { YoooProvider, Toaster } from 'yooo-native';

export function App() {
  return (
    <YoooProvider theme="system">
      <Toaster />
    </YoooProvider>
  );
}
```

See [documentation/theming.md](./documentation/theming.md) for tokens and hooks.
