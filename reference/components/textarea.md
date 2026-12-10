# TextArea

A themed multi-line text input with the same focus and error states as [Input](./input.md), sized by a `rows` prop. It forwards all React Native `TextInput` props (except `multiline`, which is forced on) and exposes a ref to the underlying `TextInput`.

## Import

```tsx
import { TextArea, Label } from 'yooo-native';
```

## Usage

```tsx
<Label>Message</Label>
<TextArea placeholder="Write something..." />

<TextArea rows={3} placeholder="Shorter box" />
<TextArea rows={6} error placeholder="Required field" />
```

## Props

`TextAreaProps` is `Omit<TextInputProps, 'style' | 'multiline'>` plus the props below.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `containerStyle` | `ViewStyle` | - | Style for the wrapper view. Applied after the base container style. |
| `style` | `TextStyle` | - | Style for the text inside. Applied after the base text style (theme `text` color, 16 pt, top aligned). |
| `error` | `boolean` | `false` | When true, the border uses the `destructive` token and wins over the focus color. |
| `rows` | `number` | `4` | Visible lines. Sets the container minimum height to `rows * 22 + 20`. The text grows beyond that as the user types. |
| `editable` | from `TextInputProps` | `true` | When `false`, the container opacity drops to 0.6. |

## Behavior notes

- Border color: `destructive` when `error`, `primary` while focused, otherwise the theme `border` token.
- `multiline` is always on and cannot be turned off through props. Text aligns to the top (`textAlignVertical: 'top'`).
- Placeholder color (`textMuted`) and selection color (`primary`) are defaults you can override by passing `placeholderTextColor` or `selectionColor`.
- Your `onFocus` and `onBlur` still fire after the internal focus state updates.
- Ref type is `TextInput`.

## Related

- [Input](./input.md), [Label](./label.md)
