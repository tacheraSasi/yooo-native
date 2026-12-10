# Label

A form label text component. It extends all React Native `Text` props and adds a `muted` variant.

## Import

```tsx
import { Label } from 'yooo-native';
```

## Usage

```tsx
<Label>Email</Label>
<Label muted>Optional</Label>
```

Use it above `Input`, `TextArea`, and `OtpInput` fields, or next to controls such as `Checkbox` and `Switch`.

## Props

`LabelProps` is `TextProps` from React Native plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `muted` | `boolean` | `false` | When true, the text uses the `textMuted` token instead of `text`. |
| `style` | from `TextProps` | - | Custom text style, applied after the base label style. |
| `children` | from `TextProps` | - | Label text. |

All other `Text` props (`numberOfLines`, `onPress`, accessibility props, and so on) are forwarded unchanged.

## Base style

14 pt text, weight 600, theme `text` color (or `textMuted` when muted), unless overridden through `style`.

## Related

- [Input](./input.md), [TextArea](./textarea.md), [Theming](../theming.md)
