# Spinner

A rotating loader icon, animated with Reanimated. It renders the `Loader` icon from [Icons](../icons.md) spinning continuously.

## Import

```tsx
import { Spinner } from 'yooo-native';
```

## Usage

```tsx
<Spinner />
<Spinner size="small" />
<Spinner size="large" color="#FF3B30" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Icon size in pixels: small 16, medium 24, large 32. |
| `color` | `string` | theme `primary` | Stroke color of the loader icon. |
| `style` | `ViewStyle` | - | Style for the outer wrapper view, which is sized to the icon. |

## Behavior notes

- Rotation loops linearly: one full 360 degree turn every 1000 ms, using Reanimated shared values.
- `Button` has its own built-in loading indicator. Use `Spinner` for standalone loading states such as screens, lists, and inline placeholders.

## Related

- [Icons](../icons.md), [Skeleton](./skeleton.md), [Button](./button.md)
