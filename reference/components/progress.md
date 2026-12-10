# Progress

An animated progress bar. The fill animates to the clamped value whenever `value` changes.

## Import

```tsx
import { Progress } from 'yooo-native';
```

## Usage

```tsx
<Progress value={45} />
<Progress value={75} size="small" color="#34C759" />
<Progress value={90} size="large" showLabel />
```

Controlled example with buttons:

```tsx
const [value, setValue] = React.useState(45);

<Progress value={value} showLabel />
<Button size="small" variant="secondary" onPress={() => setValue((v) => Math.max(0, v - 10))}>
  -10
</Button>
<Button size="small" onPress={() => setValue((v) => Math.min(100, v + 10))}>
  +10
</Button>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Progress from 0 to 100. Values are clamped into that range. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Track height: small 4, medium 8, large 12. Corner radius is half the height. |
| `color` | `string` | theme `primary` | Fill color. |
| `showLabel` | `boolean` | `false` | Shows the rounded percentage under the bar, right aligned. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the track. The track background is `surfaceMuted` unless overridden here. |
| `labelStyle` | `StyleProp<TextStyle>` | - | Style for the percentage label. Base style is 12 pt, weight 600, `textMuted`, top margin 4. |

## Behavior notes

- The fill width animates over 300 ms on every `value` change, using `Animated` without the native driver.
- `value` above 100 behaves as 100, below 0 behaves as 0, including in the label (`Math.round` of the clamped value).
- There is no indeterminate mode. For unknown durations, track the real progress or use [Spinner](./spinner.md).

## Related

- [Skeleton](./skeleton.md), [Spinner](./spinner.md)
