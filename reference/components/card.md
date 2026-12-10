# Card

A padded container surface with three visual variants. Colors come from the theme tokens in [Theming](../theming.md).

## Import

```tsx
import { Card } from 'yooo-native';
```

## Usage

```tsx
import { Text } from 'react-native';

<Card>
  <Text>Elevated by default, with shadow and border.</Text>
</Card>

<Card variant="outlined">
  <Text>Border only, theme surface background.</Text>
</Card>

<Card variant="filled">
  <Text>Muted fill with border.</Text>
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | required | Content inside the card. |
| `variant` | `'elevated' \| 'outlined' \| 'filled'` | `'elevated'` | Visual style. See below. |
| `style` | `ViewStyle` | - | Custom container style, applied after the variant style. |

All variants share: 12 pt corner radius with continuous corners, 16 pt padding, theme `surface` background (except `filled`), 1 pt `border` token border.

| Variant | Extra styling |
| --- | --- |
| `elevated` | Shadow (black, opacity 0.1, radius 8, offset 0/2) and Android elevation 4, on top of the border. |
| `outlined` | Border only. No shadow. |
| `filled` | Background switches to `surfaceMuted`. Border kept. No shadow. |

## Notes

- `Card` is a plain `View`. For a tappable card, wrap it in a `Pressable` or place it inside one.
- Use `style` for margin, width, or padding changes. Because it is applied last, it overrides the built-in padding and radius.

## Related

- [Dialog](./dialog.md), [Separator](./separator.md)
