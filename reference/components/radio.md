# Radio

A radio group: `RadioGroup` manages the selected value through context, and each `Radio` is one option. Options pair naturally with a [Label](./label.md) sibling.

## Import

```tsx
import { RadioGroup, Radio, Label } from 'yooo-native';
```

## Usage

Controlled:

```tsx
const [value, setValue] = React.useState('option1');

<RadioGroup value={value} onValueChange={setValue}>
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
    <Radio value="option1" />
    <Label>Option 1</Label>
  </View>
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
    <Radio value="option2" />
    <Label>Option 2</Label>
  </View>
</RadioGroup>
```

Uncontrolled, horizontal, with a disabled option:

```tsx
<RadioGroup defaultValue="a" direction="horizontal" size="small">
  <Radio value="a" />
  <Radio value="b" />
  <Radio value="c" disabled />
</RadioGroup>
```

## RadioGroup props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled selected value. When provided, the group is controlled. |
| `defaultValue` | `string` | - | Initial selected value for uncontrolled usage. |
| `onValueChange` | `(value: string) => void` | - | Called with the newly selected value on every press, in both modes. |
| `disabled` | `boolean` | `false` | Disables every radio in the group. Individual `Radio` elements can also disable themselves. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size of all radios: outer diameter 18, 22, or 28. Inner dot 8, 10, or 14. |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout direction. Gap is 10 vertical, 16 horizontal. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the group container, applied after the direction style. |
| `children` | `React.ReactNode` | required | `Radio` elements, usually wrapped in rows with labels. |

## Radio props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | The value this option represents. Must match a group value to show as selected. |
| `disabled` | `boolean` | `false` | Disables this option only, on top of the group `disabled`. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the outer pressable wrapper. |
| `circleStyle` | `StyleProp<ViewStyle>` | - | Style for the outer circle, applied after the selected/disabled colors. |

## Behavior notes

- `Radio` must be used inside `RadioGroup`. Rendering one outside throws `Radio must be used within a RadioGroup`.
- Selected state shows a `primary` border and an inner dot that scales in over 150 ms. Unselected uses the theme `border` token. Disabled options dim to 50 percent opacity.
- Pressing the already selected option calls `onValueChange` again with the same value.
- Accessibility: role `radio` with selected and disabled state exposed.
- There is no built-in label prop. Compose rows yourself, as in the examples above.

## Related

- [Checkbox](./checkbox.md), [Switch](./switch.md), [Label](./label.md)
