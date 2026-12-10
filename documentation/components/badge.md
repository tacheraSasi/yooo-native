# Badge

A small pill for status labels and counts. Colors come from the theme tokens in [Theming](../theming.md).

## Import

```tsx
import { Badge } from 'yooo-native';
```

## Usage

```tsx
<Badge>Default</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="error">5</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="info">New</Badge>
```

## Sizes and icon

```tsx
<Badge size="small">Small</Badge>
<Badge size="large">Large</Badge>

import { Bell } from 'yooo-native';
<Badge variant="info" icon={<Bell size={12} color="#FFF" />}>
  3 notifications
</Badge>
```

The icon renders before the text with a 4 pt gap. Icon color is not set by `Badge`, so pass `color` on the icon yourself.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | required | Badge content, usually a short label or count. |
| `variant` | `'default' \| 'success' \| 'error' \| 'warning' \| 'info'` | `'default'` | Visual style. `default` is a bordered `surfaceMuted` pill with `text` color text. The others use the matching token as background: `success`, `destructive`, `warning`, `info`. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Padding: small 2/6, medium 4/8, large 6/10 (vertical/horizontal). Text is 10, 12, or 14 pt at weight 600. Corner radius is 10, 12, or 14. |
| `style` | `ViewStyle` | - | Custom container style, applied after the variant style. |
| `textStyle` | `TextStyle` | - | Custom text style, applied after the variant text style. |
| `icon` | `React.ReactNode` | - | Element rendered before the text. |

## Notes

- `Badge` is not pressable. Wrap it in a `Pressable` yourself if it needs interaction.
- Colored variants pair their background token with a foreground token for text: `primaryForeground` for success and info, `destructiveForeground` for error and warning.

## Related

- [Button](./button.md), [Avatar](./avatar.md), [Icons](../icons.md)
