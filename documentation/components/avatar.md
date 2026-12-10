# Avatar

A circular avatar that shows an image when `source` is set, otherwise initials derived from `name`.

## Import

```tsx
import { Avatar } from 'yooo-native';
```

## Usage

```tsx
<Avatar source={{ uri: 'https://example.com/photo.jpg' }} size="large" />
<Avatar source={require('./user.jpg')} />
<Avatar name="John Doe" />
<Avatar name="Jane Smith" backgroundColor="#FF9500" />
```

With no `source`, initials are shown. With neither `source` nor `name`, a `?` is shown.

## Initials rules

- Two or more words: first letter of the first word plus first letter of the last word, uppercased. `John Doe` becomes `JD`, `Mary Ann Smith` becomes `MS`.
- One word: first two characters, uppercased. `Madonna` becomes `MA`.
- Extra spaces are ignored.

## Sizes

| Size | Diameter | Initials font size |
| --- | --- | --- |
| `small` | 32 | 14 |
| `medium` | 40 | 16 |
| `large` | 48 | 20 |
| `xlarge` | 64 | 24 |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `source` | `ImageSourcePropType` | - | Image source. When set, the image fills the circle (`resizeMode="cover"`) and initials are not shown. |
| `name` | `string` | - | Name used for initials when there is no `source`. |
| `size` | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` | Diameter of the circle. See the size table above. |
| `style` | `ViewStyle` | - | Custom container style, applied after the base circle style. |
| `textStyle` | `TextStyle` | - | Custom style for the initials text. |
| `backgroundColor` | `string` | theme `primary` | Circle background when showing initials. Ignored when an image is rendered (the image fills the bounds and the container clips it). |
| `textColor` | `string` | theme `primaryForeground` | Initials text color. |

## Notes

- The container clips content to the circle, so images and custom backgrounds stay round.
- There is no fallback retry if an image fails to load. Pass a `source` you trust, or render `Avatar` with `name` underneath your own image logic.
- Initials use weight 600 unless overridden through `textStyle`.

## Related

- [Badge](./badge.md), [Card](./card.md)
