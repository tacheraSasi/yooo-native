# OtpInput

A one-time-code input: a row of digit cells backed by a single hidden `TextInput`. Supports numeric, alphabetic, and alphanumeric codes, placeholder cells, a blinking caret stick, secure (masked) entry, SMS autofill attributes, and full style customization with sensible defaults when nothing is customized.

When no styling props are passed, the component uses its defaults: 6 cells of 44 by 60 with 12 pt radius, spread across the full width, theme border, surface, and text colors, and the theme `primary` color for the focused cell and caret.

## Import

```tsx
import { OtpInput, type OtpInputRef } from 'yooo-native';
```

## Usage

```tsx
const ref = React.useRef<OtpInputRef>(null);

<OtpInput
  ref={ref}
  numberOfDigits={6}
  placeholder="•"
  blurOnFilled
  onFilled={(code) => verify(code)}
/>
```

Clear or prefill the code through the ref:

```tsx
ref.current?.clear();
ref.current?.setValue('123456');
ref.current?.focus();
ref.current?.blur();
```

## Secure entry

```tsx
<OtpInput numberOfDigits={4} secureTextEntry secureCharacter="*" />
```

Entered characters render as `secureCharacter` (default `•`). The real value still reaches `onTextChange` and `onFilled`.

## Error state

```tsx
const [hasError, setHasError] = React.useState(false);

<OtpInput
  error={hasError}
  onFilled={(code) => {
    if (!checkCode(code)) setHasError(true);
  }}
/>
```

With `error`, every cell border switches to the theme `destructive` token, unless `theme.errorPinCodeContainerStyle` provides its own styling.

## Custom styling

Convenience props for size and layout, plus a `theme` object for per-state styles. Unset props keep their defaults.

```tsx
<OtpInput
  numberOfDigits={4}
  cellWidth={56}
  cellHeight={64}
  cellGap={12}
  cellBorderRadius={16}
  error={hasError}
  theme={{
    pinCodeContainerStyle: { backgroundColor: '#F2F2F7' },
    focusedPinCodeContainerStyle: { borderWidth: 2 },
    pinCodeTextStyle: { fontSize: 22, fontWeight: '700' },
  }}
/>
```

Style precedence, lowest to highest: built-in defaults, `cellWidth` / `cellHeight` / `cellBorderRadius`, `theme.pinCodeContainerStyle`, focused cell style, filled cell style, placeholder cell style, error style, disabled style. Text styles follow the same idea: base text, theme text color, `theme.pinCodeTextStyle`, placeholder text style for placeholder cells, then `textProps.style` from the caller.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `numberOfDigits` | `number` | `6` | Number of cells rendered and the length that triggers `onFilled`. |
| `autoFocus` | `boolean` | `true` | Focuses the hidden input on mount. |
| `focusColor` | `ColorValue` | theme `primary` | Border color of the focused cell and caret stick color. |
| `onTextChange` | `(text: string) => void` | - | Called on every accepted change. |
| `onFilled` | `(text: string) => void` | - | Called once when the entered length reaches `numberOfDigits`. Fires again after shortening and refilling. |
| `onFocus` | `() => void` | - | Called when the hidden input gains focus. |
| `onBlur` | `() => void` | - | Called when the hidden input loses focus. |
| `blurOnFilled` | `boolean` | `false` | Blurs (dismisses the keyboard) as soon as the code is complete. |
| `hideStick` | `boolean` | `false` | Hides the blinking caret stick. The focused cell then shows its (empty) character instead. |
| `focusStickBlinkingDuration` | `number` | `350` | Half-period of the caret blink, in milliseconds. |
| `secureTextEntry` | `boolean` | `false` | Masks entered characters on screen. |
| `secureCharacter` | `string` | `'•'` | Mask character used per entered digit when `secureTextEntry` is set. |
| `theme` | `OtpInputTheme` | `{}` | Per-part style overrides. See the theme table below. |
| `style` | `ViewStyle` | - | Container style. Applied before `theme.containerStyle`. |
| `cellWidth` | `number` | `44` | Width of each cell. Can be overridden by `theme.pinCodeContainerStyle.width`. |
| `cellHeight` | `number` | `60` | Height of each cell. Can be overridden by `theme.pinCodeContainerStyle.height`. |
| `cellGap` | `number` | - | Fixed gap between cells. When set, cells lay out from the start with this gap instead of spreading across the full width. |
| `cellBorderRadius` | `number` | `12` | Corner radius of each cell. Can be overridden by `theme.pinCodeContainerStyle.borderRadius`. |
| `error` | `boolean` | `false` | Shows the error state on all cells. |
| `disabled` | `boolean` | `false` | Blocks presses and editing, and sets `aria-disabled` on the hidden input. |
| `textInputProps` | `TextInputProps` | - | Extra props forwarded to the hidden input. Its `style` is applied last on the hidden input. |
| `textProps` | `TextProps` | - | Extra props forwarded to each cell `Text`. A `testID` here is suffixed per cell index. |
| `type` | `'numeric' \| 'alpha' \| 'alphanumeric'` | `'numeric'` | Allowed characters. Input containing other characters is rejected wholesale (the change is ignored). Also sets the keyboard input mode. |
| `placeholder` | `string` | - | Character shown in empty cells. A single character repeats across all cells. Longer strings are used per index as-is. |

## OtpInputTheme props

| Prop | Type | Description |
| --- | --- | --- |
| `containerStyle` | `ViewStyle` | Container style, applied after the top-level `style` prop. |
| `inputsContainerStyle` | `ViewStyle` | Deprecated alias for `containerStyle`. Applied after it when both are set. |
| `pinCodeContainerStyle` | `ViewStyle` | Base style for every cell. Overrides `cellWidth`, `cellHeight`, and `cellBorderRadius` when it sets those fields. |
| `filledPinCodeContainerStyle` | `ViewStyle` | Added to cells with a character, including placeholder cells (placeholder characters count as filled). |
| `pinCodeTextStyle` | `TextStyle` | Cell text style. Color defaults to the theme `text` token unless set here. |
| `focusStickStyle` | `ViewStyle` | Caret stick style, applied after the stick base and `focusColor` background. |
| `focusedPinCodeContainerStyle` | `ViewStyle` | Added to the focused cell (and to the last cell when the code is complete and still focused). |
| `disabledPinCodeContainerStyle` | `ViewStyle` | Added to every cell while `disabled`. Applied last. |
| `placeholderTextStyle` | `TextStyle` | Text style for placeholder cells, after `pinCodeTextStyle`. Placeholder text also gets 50 percent opacity unless this style sets `opacity`. |
| `placeholderPinCodeContainerStyle` | `ViewStyle` | Cell style for placeholder cells, applied after the filled style. |
| `errorPinCodeContainerStyle` | `ViewStyle` | Cell style while `error` is set, applied after the destructive border default. |

## Ref (OtpInputRef)

| Method | Description |
| --- | --- |
| `clear()` | Empties the code without calling `onTextChange`. |
| `focus()` | Focuses the hidden input. |
| `setValue(value)` | Sets the code programmatically, truncated to `numberOfDigits`. Runs the same validation and callbacks as typing. |
| `blur()` | Blurs the hidden input. |

## Behavior notes

- The input is uncontrolled internally: the entered text lives in the component and is reported through `onTextChange` and `onFilled`. There is no `value` prop; use the ref `setValue` and `clear` to control it.
- Tapping any cell focuses the hidden input that covers the whole row. The visual cells are presentational.
- Autofill: `textContentType="oneTimeCode"` on iOS and `autoComplete="sms-otp"` on Android (one-time-code on iOS). The hidden input is transparent (`caretHidden` on iOS) so only cells and the stick are visible.
- Test IDs: cells are `otp-input`, the hidden input is `otp-input-hidden`, and the caret stick is `otp-input-stick`.
- Copying `OtpInput` from expo-starter-kit: this component originated there and was adapted to the yooo-native theme tokens. `focusColor` defaults to theme `primary` instead of the source hardcoded color.

## Related

- [Input](./input.md), [Label](./label.md), [Theming](../theming.md)
