# Separator

A one-pixel divider line that stretches to fill its parent in the cross axis. Color is the theme `border` token.

## Import

```tsx
import { Separator } from 'yooo-native';
```

## Usage

```tsx
<View>
  <Text>Above</Text>
  <Separator />
  <Text>Below</Text>
</View>
```

Vertical divider inside a row:

```tsx
<View style={{ flexDirection: 'row', alignItems: 'center', height: 24, gap: 12 }}>
  <Text>Left</Text>
  <Separator orientation="vertical" />
  <Text>Right</Text>
</View>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Horizontal draws a line with `height: thickness`. Vertical draws one with `width: thickness`. Both stretch (`alignSelf: 'stretch'`) in the parent layout. |
| `thickness` | `number` | `1` | Line thickness in pixels along the divider axis. |
| `style` | `StyleProp<ViewStyle>` | - | Custom style applied last, after the orientation base and the border-token background. Use it to override the color, for example `style={{ backgroundColor: '#E5E7EB' }}`. |

## Notes

- For a vertical separator to be visible, the parent row needs a constrained height (for example an explicit `height`, or stretched children). With `alignSelf: 'stretch'` a horizontal row whose height comes only from its content will still size correctly because the text siblings define the height.
- There is no built-in spacing or label support. Add margins through `style` or wrap it in a padded `View`.

## Related

- [Card](./card.md), [Label](./label.md)
