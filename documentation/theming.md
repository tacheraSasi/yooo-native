# Theming

All UI components in yooo-native read colors from a shared theme. Wrap your app (or a subtree) with `YoooProvider` to control light and dark mode.

## YoooProvider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` | `'light' \| 'dark' \| 'system'` | `'system'` | Theme preference. `'system'` follows the device color scheme. |
| `children` | `React.ReactNode` | required | Content rendered inside the provider. |

```tsx
import { YoooProvider } from 'yooo-native';

<YoooProvider theme="dark">{/* app */}</YoooProvider>
```

Without a provider, components fall back to the system color scheme, so the provider is optional but recommended.

## useYoooTheme

Returns the current theme preference, the resolved color scheme, the color tokens, and an `isDark` flag. Works with or without `YoooProvider`.

```tsx
import { useYoooTheme } from 'yooo-native';

const { theme, scheme, colors, isDark } = useYoooTheme();
// theme: 'light' | 'dark' | 'system' (the preference)
// scheme: 'light' | 'dark' (resolved)
// colors: YoooColors tokens
// isDark: boolean
```

## useYoooColors

Returns just the color tokens. This is what the built-in components use internally, and what you can use to style your own views consistently.

```tsx
import { useYoooColors } from 'yooo-native';

const colors = useYoooColors();
return <View style={{ backgroundColor: colors.surface }} />;
```

## Color tokens

`YoooColors` has 13 tokens. Built-in values:

| Token | Light | Dark | Typical use |
| --- | --- | --- | --- |
| `background` | `#FFFFFF` | `#0D0B0B` | App background |
| `surface` | `#FFFFFF` | `#181313` | Cards, inputs, sheets |
| `surfaceMuted` | `#F2F2F7` | `#232020` | Muted fills, tracks, secondary buttons |
| `text` | `#232020` | `#FFFFFF` | Primary text |
| `textMuted` | `#4F4A4A` | `#C0BEBE` | Secondary text, labels |
| `border` | `#E6E3E3` | `#302B2B` | Borders, separators |
| `primary` | `#007AFF` | `#5AA7FF` | Brand color, focus, selected states |
| `primaryForeground` | `#FFFFFF` | `#0D0B0B` | Text on top of `primary` |
| `destructive` | `#FF3B30` | `#FF6B63` | Errors, destructive actions |
| `destructiveForeground` | `#FFFFFF` | `#0D0B0B` | Text on top of `destructive` |
| `success` | `#34C759` | `#59F3A6` | Success states |
| `warning` | `#FF9500` | `#FFD089` | Warning states |
| `info` | `#007AFF` | `#B3CDFF` | Informational states |

## Toast theme

`Toaster` accepts its own `theme` prop (`'light' | 'dark' | 'system'`). When it is not set, the Toaster falls back to the `YoooProvider` theme, and then to `'system'`. See [Toaster](./toaster.md).

## Notes

- There is no custom token override API. To restyle a component beyond the tokens, use its style props (for example `style`, `containerStyle`, `textStyle`, or for `OtpInput` the `theme` prop).
- Toasts have their own internal light and dark palettes. The `invert` option flips a toast between light and dark styling.
