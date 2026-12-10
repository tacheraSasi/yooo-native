# Switch

An animated toggle switch with controlled and uncontrolled modes.

## Import

```tsx
import { Switch, Label } from 'yooo-native';
```

## Usage

Controlled:

```tsx
const [enabled, setEnabled] = React.useState(false);

<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
  <Switch value={enabled} onValueChange={setEnabled} />
  <Label>{enabled ? 'On' : 'Off'}</Label>
</View>
```

Uncontrolled:

```tsx
<Switch defaultValue onValueChange={(v) => console.log('Now', v)} />
<Switch size="small" />
<Switch disabled value />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `boolean` | - | Controlled on/off state. When provided, the switch is controlled and only changes when this prop changes. |
| `defaultValue` | `boolean` | `false` | Initial state for uncontrolled usage. Ignored when `value` is set. |
| `onValueChange` | `(value: boolean) => void` | - | Called with the next state after a press, in both modes. |
| `disabled` | `boolean` | `false` | Blocks presses and dims the switch to 50 percent opacity. |
| `size` | `'small' \| 'medium'` | `'medium'` | Small is a 36 by 22 track with an 18 thumb. Medium is 44 by 28 with a 24 thumb. Both use 2 pt inner padding. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the outer pressable wrapper. |
| `trackStyle` | `StyleProp<ViewStyle>` | - | Style for the track, applied after the on/off track colors. |
| `thumbStyle` | `StyleProp<ViewStyle>` | - | Style for the thumb, applied before the animated transform. |

## Behavior notes

- The thumb animates over 180 ms with the native driver. Track colors: `primary` fill and border when on, `surfaceMuted` fill with `border` border when off. Thumb is `primaryForeground` when on and `surface` when off.
- Pressing in controlled mode does not flip the switch by itself. It only calls `onValueChange`; your state update flips it.
- Accessibility: the pressable exposes role `switch` and checked/disabled state.

## Related

- [Checkbox](./checkbox.md), [Radio](./radio.md)
