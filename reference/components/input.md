# Input

A themed single-line text input with focus and error border states. It forwards all React Native `TextInput` props and exposes a ref to the underlying `TextInput`.

## Import

```tsx
import { Input, Label } from 'yooo-native';
```

## Usage

```tsx
<Label>Email</Label>
<Input placeholder="you@example.com" autoCapitalize="none" keyboardType="email-address" />

<Label>Password</Label>
<Input placeholder="Enter password" secureTextEntry />

<Input placeholder="Invalid input" error />
```

## Props

`InputProps` is `Omit<TextInputProps, 'style'>` plus the three props below. Any other `TextInput` prop (`value`, `onChangeText`, `keyboardType`, `autoCapitalize`, `maxLength`, and so on) works as usual.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `containerStyle` | `ViewStyle` | - | Style for the wrapper view that draws the border and background. Applied after the base container style. |
| `style` | `TextStyle` | - | Style for the text inside the input. Applied after the base text style (theme `text` color, 16 pt, no padding). |
| `error` | `boolean` | `false` | When true, the border uses the `destructive` token. Error wins over the focus color. |
| `editable` | from `TextInputProps` | `true` | When `false`, the container opacity drops to 0.6 in addition to the native non-editable behavior. |

## Behavior notes

- Border color: `destructive` when `error`, `primary` while focused, otherwise the theme `border` token.
- The container has a 12 pt continuous corner radius, `surface` background, 12 pt horizontal and 10 pt vertical padding.
- Placeholder text uses the `textMuted` token and the selection (caret) color is `primary`. Both are set before your props spread, so passing `placeholderTextColor` or `selectionColor` yourself overrides them.
- Your `onFocus` and `onBlur` still fire: the component updates its internal focus state first, then calls yours.
- Ref type is `TextInput`, for example `ref={inputRef}` with `inputRef.current?.focus()`.

## Examples

Controlled input with error passed from validation state:

```tsx
const [email, setEmail] = React.useState('');
const emailError = email.length > 0 && !email.includes('@');

<Input
  value={email}
  onChangeText={setEmail}
  error={emailError}
  placeholder="you@example.com"
  autoCapitalize="none"
  keyboardType="email-address"
/>
```

## Related

- [TextArea](./textarea.md), [Label](./label.md), [OtpInput](./otp-input.md)
