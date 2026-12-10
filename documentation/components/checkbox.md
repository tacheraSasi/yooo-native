# Checkbox

An animated checkbox with a checkmark that scales in when checked. Supports controlled and uncontrolled modes.

## Import

```tsx
import { Checkbox, Label } from 'yooo-native';
```

## Usage

Controlled:

```tsx
const [checked, setChecked] = React.useState(false);

<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
  <Checkbox value={checked} onValueChange={setChecked} />
  <Label>Accept terms</Label>
</View>
```

Uncontrolled:

```tsx
<Checkbox defaultValue />
<Checkbox size="small" />
<Checkbox size="large" disabled defaultValue />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `boolean` | - | Controlled checked state. When provided, the checkbox is controlled. |
| `defaultValue` | `boolean` | `false` | Initial state for uncontrolled usage. |
| `onValueChange` | `(checked: boolean) => void` | - | Called with the next checked state after a press, in both modes. |
| `disabled` | `boolean` | `false` | Blocks presses and dims the box to 50 percent opacity. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Box size: small 18, medium 22, large 28. Corner radius 4, 6, 8. Checkmark icon 12, 14, 18. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the outer pressable wrapper. |
| `boxStyle` | `StyleProp<ViewStyle>` | - | Style for the box, applied after the on/off box colors. |

## Behavior notes

- Unchecked: transparent fill, `border` token border. Checked: `primary` fill and border, `primaryForeground` checkmark.
- The checkmark animates scale and opacity over 150 ms when the state changes.
- Pressing in controlled mode only calls `onValueChange`. Update `value` yourself to reflect the new state.
- Accessibility: role `checkbox` with checked and disabled state exposed.

## Related

- [Switch](./switch.md), [Radio](./radio.md)
