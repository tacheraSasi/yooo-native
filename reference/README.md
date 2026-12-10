# yooo-native documentation

Plain Markdown docs kept in this repository. No docs website is involved: each component and each feature has its own file below.

Start with [Getting started](./getting-started.md) for installation and app setup, and [Theming](./theming.md) for `YoooProvider` and color tokens. Every component page documents props, defaults, examples, and behavior notes based on the source in `src/`.

## Features

| Feature | File | What it covers |
| --- | --- | --- |
| Getting started | [getting-started.md](./getting-started.md) | Install, peer dependencies, `YoooProvider` and `Toaster` setup, first toast and alert |
| Theming | [theming.md](./theming.md) | `YoooProvider`, `useYoooTheme`, `useYoooColors`, all 13 color tokens in light and dark |
| Toast | [toast.md](./toast.md) | `toast()` and variants, promise and loading toasts, custom JSX, options table, dismiss and wiggle |
| Toaster | [toaster.md](./toaster.md) | `Toaster` props and defaults, `toastOptions`, positions, overlay and per-toast wrappers |
| Alert | [alert.md](./alert.md) | `alert()` variants, `confirm`, `dialog` (Alert.alert style API), custom alerts, dismiss |
| Icons | [icons.md](./icons.md) | All 13 SVG icons, `size` and `color` props, usage guidance |

## Components

| Component | File | Summary |
| --- | --- | --- |
| Accordion | [components/accordion.md](./components/accordion.md) | Expandable sections with single or multiple open items |
| Avatar | [components/avatar.md](./components/avatar.md) | Circular image avatar with initials fallback |
| Badge | [components/badge.md](./components/badge.md) | Status pill and count label in five variants |
| Button | [components/button.md](./components/button.md) | Variants, sizes, icon, and loading state |
| Card | [components/card.md](./components/card.md) | Elevated, outlined, and filled content surface |
| Checkbox | [components/checkbox.md](./components/checkbox.md) | Animated checkbox, controlled and uncontrolled |
| Dialog | [components/dialog.md](./components/dialog.md) | Controlled centered modal with header, title, description, and footer parts |
| Input | [components/input.md](./components/input.md) | Themed text input with focus and error states |
| Label | [components/label.md](./components/label.md) | Form label text with muted variant |
| OtpInput | [components/otp-input.md](./components/otp-input.md) | One-time-code cells with placeholder, secure entry, error state, ref methods, and full styling customization |
| Progress | [components/progress.md](./components/progress.md) | Animated progress bar with optional percentage label |
| Radio | [components/radio.md](./components/radio.md) | `RadioGroup` and `Radio` options with context-managed selection |
| Separator | [components/separator.md](./components/separator.md) | Horizontal or vertical divider line |
| Skeleton | [components/skeleton.md](./components/skeleton.md) | Pulsing loading placeholders: rectangular, circular, text |
| Spinner | [components/spinner.md](./components/spinner.md) | Rotating loader icon |
| Switch | [components/switch.md](./components/switch.md) | Animated toggle, controlled and uncontrolled |
| Tabs | [components/tabs.md](./components/tabs.md) | Segmented tabs with switchable content panes |
| TextArea | [components/textarea.md](./components/textarea.md) | Multi-line themed text input sized by rows |

## Conventions used in these docs

- Props tables list the type, the default value from source, and a short description. A dash in the Default column means the prop has no default and is optional unless marked required.
- Examples assume `YoooProvider` and `Toaster` are already mounted as shown in [Getting started](./getting-started.md).
- Defaults are only applied when the prop is omitted. Passing a value always wins over defaults and theme styles, following the precedence noted on each page.
- The older Docusaurus site under `docs/` is legacy and is not updated by this documentation set.
