# Components

Full documentation lives in [`reference/`](./reference/README.md): one Markdown file per component and per feature, with props, defaults, examples, and behavior notes.

This file is kept as a quick index. It replaces the previous single-file API dump.

## Features

| Feature | Documentation |
| --- | --- |
| Getting started (install and setup) | [reference/getting-started.md](./reference/getting-started.md) |
| Theming (`YoooProvider`, hooks, tokens) | [reference/theming.md](./reference/theming.md) |
| Toast (`toast()` API) | [reference/toast.md](./reference/toast.md) |
| Toaster (root container) | [reference/toaster.md](./reference/toaster.md) |
| Alert (`alert()` API) | [reference/alert.md](./reference/alert.md) |
| Icons (13 SVGs) | [reference/icons.md](./reference/icons.md) |

## Components

| Component | Documentation | Summary |
| --- | --- | --- |
| Accordion | [reference/components/accordion.md](./reference/components/accordion.md) | Expandable sections, single or multiple open |
| Avatar | [reference/components/avatar.md](./reference/components/avatar.md) | Image avatar with initials fallback |
| Badge | [reference/components/badge.md](./reference/components/badge.md) | Status and count pill |
| Button | [reference/components/button.md](./reference/components/button.md) | Variants, sizes, icon, loading |
| Card | [reference/components/card.md](./reference/components/card.md) | Elevated, outlined, filled surface |
| Checkbox | [reference/components/checkbox.md](./reference/components/checkbox.md) | Animated checkbox |
| Dialog | [reference/components/dialog.md](./reference/components/dialog.md) | Controlled modal dialog parts |
| Input | [reference/components/input.md](./reference/components/input.md) | Themed text input, focus and error states |
| Label | [reference/components/label.md](./reference/components/label.md) | Form label text |
| OtpInput | [reference/components/otp-input.md](./reference/components/otp-input.md) | One-time-code input with customizable cells |
| Progress | [components/progress.md](./reference/components/progress.md) | Animated progress bar |
| Radio | [reference/components/radio.md](./reference/components/radio.md) | RadioGroup and Radio options |
| Separator | [reference/components/separator.md](./reference/components/separator.md) | Divider line |
| Skeleton | [reference/components/skeleton.md](./reference/components/skeleton.md) | Pulsing loading placeholder |
| Spinner | [reference/components/spinner.md](./reference/components/spinner.md) | Rotating loader |
| Switch | [reference/components/switch.md](./reference/components/switch.md) | Toggle switch |
| Tabs | [reference/components/tabs.md](./reference/components/tabs.md) | Segmented tabs and panes |
| TextArea | [reference/components/textarea.md](./reference/components/textarea.md) | Multi-line themed input |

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

See [reference/theming.md](./reference/theming.md) for tokens and hooks.
