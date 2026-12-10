# Skeleton

A pulsing placeholder block shown while content loads. It uses the React Native `Animated` API (not Reanimated) and stops its animation on unmount.

## Import

```tsx
import { Skeleton } from 'yooo-native';
```

## Usage

```tsx
<Skeleton height={120} borderRadius={12} />

<View style={{ flexDirection: 'row', gap: 12 }}>
  <Skeleton variant="circular" height={48} />
  <View style={{ flex: 1, gap: 6 }}>
    <Skeleton variant="text" height={14} width="60%" />
    <Skeleton variant="text" height={14} width="40%" />
  </View>
</View>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number \| string` | `'100%'` | Width of the block. Ignored for `variant="circular"`, where width follows `height`. |
| `height` | `number` | `20` | Height of the block in pixels. Also sets the width for `circular`. |
| `variant` | `'rectangular' \| 'circular' \| 'text'` | `'rectangular'` | Shape. `circular` makes a circle, `text` uses a small 4 pt radius for text lines, `rectangular` uses 8 pt radius. |
| `borderRadius` | `number` | per variant | Overrides the variant corner radius. |
| `style` | `StyleProp<ViewStyle>` | - | Custom style applied after the base style. |

## Behavior notes

- Pulse animation: opacity eases between 0.3 and 1.0, 800 ms each direction, looping. The inner fill uses the theme `border` token over a `surfaceMuted` base.
- Corner radius resolution: explicit `borderRadius` wins. Otherwise `circular` uses `height / 2`, `text` uses 4, and `rectangular` uses 8.
- For `circular`, width is forced to `height`, so it stays a perfect circle even if `width` is passed.

## Related

- [Spinner](./spinner.md), [Card](./card.md), [Progress](./progress.md)
