# Button

A pressable button with variants, sizes, an optional icon, and a loading state. Colors come from the theme tokens in [Theming](../theming.md).

## Import

```tsx
import { Button } from 'yooo-native';
```

## Usage

```tsx
<Button onPress={save}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="destructive" size="large">Delete</Button>
<Button variant="ghost">Learn more</Button>
```

## Sizes and loading

```tsx
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

<Button loading>Saving...</Button>
<Button disabled>Disabled</Button>
```

While `loading` is set, the label is replaced by a spinner and presses are ignored. `disabled` also ignores presses. Both states render at reduced opacity when disabled.

## Icon

```tsx
import { Check } from 'yooo-native';

<Button icon={<Check size={20} color="#FFF" />} iconPosition="left">
  Confirm
</Button>
<Button icon={<Check size={20} color="#FFF" />} iconPosition="right">
  Next
</Button>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | required | Button label content. |
| `onPress` | `() => void` | - | Called when the button is pressed. |
| `variant` | `'primary' \| 'secondary' \| 'destructive' \| 'ghost'` | `'primary'` | Visual style. `primary` uses the `primary` token, `secondary` uses `surfaceMuted` with a border, `destructive` uses the `destructive` token, `ghost` is transparent until pressed. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Padding: small 6/12, medium 10/16, large 14/20 (vertical/horizontal). Text is 14, 16, or 18 pt. |
| `disabled` | `boolean` | `false` | Disables presses and dims the button to 50 percent opacity. |
| `loading` | `boolean` | `false` | Shows a spinner instead of the label and icon, and disables presses. |
| `style` | `ViewStyle` | - | Custom container style. Applied last, so it overrides variant and size styles. |
| `textStyle` | `TextStyle` | - | Custom label style, applied after the variant text style. |
| `icon` | `React.ReactNode` | - | Icon element rendered beside the label. Hidden while `loading`. |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Which side of the label the icon appears on. |

## Notes

- Pressed state lowers opacity to 0.85. For `ghost`, pressing also fills the background with `surfaceMuted`.
- Base shape: 12 pt corner radius, continuous corners, 8 pt gap between icon and label.
- Spinner color is `primaryForeground` on `primary` and `destructive`, and `primary` on `secondary` and `ghost`.

## Related

- [Badge](./badge.md), [Spinner](./spinner.md), [Theming](../theming.md)
