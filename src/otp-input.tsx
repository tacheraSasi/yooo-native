import {
  forwardRef,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  type FC,
} from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ColorValue,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useYoooColors } from './theme';
import { useOtpInput } from './use-otp-input';

/**
 * Style overrides for `OtpInput` cells.
 * Renamed from `Theme` in the original source to avoid a generic export name.
 */
export interface OtpInputTheme {
  containerStyle?: ViewStyle;
  /**
   * @deprecated Use `containerStyle` instead
   */
  inputsContainerStyle?: ViewStyle;
  pinCodeContainerStyle?: ViewStyle;
  filledPinCodeContainerStyle?: ViewStyle;
  pinCodeTextStyle?: TextStyle;
  focusStickStyle?: ViewStyle;
  focusedPinCodeContainerStyle?: ViewStyle;
  disabledPinCodeContainerStyle?: ViewStyle;
  placeholderTextStyle?: TextStyle;
  /** Applied to placeholder cells; wins over `pinCodeContainerStyle` / filled styles. */
  placeholderPinCodeContainerStyle?: ViewStyle;
  /**
   * Applied to all cells while the `error` prop is set.
   * Wins over focused/filled border colors unless it sets its own.
   */
  errorPinCodeContainerStyle?: ViewStyle;
}

export interface OtpInputProps {
  /** Number of digit cells to render (default: `6`). */
  numberOfDigits?: number;
  /** Focus the hidden input on mount (default: `true`). */
  autoFocus?: boolean;
  /**
   * Border / caret-stick color while focused.
   * Defaults to the yooo-native theme `primary` color.
   */
  focusColor?: ColorValue;
  /** Called on every change of the entered code. */
  onTextChange?: (text: string) => void;
  /** Called once all `numberOfDigits` characters are entered. */
  onFilled?: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  /** Blur (dismiss keyboard) once the code is complete. */
  blurOnFilled?: boolean;
  /** Hide the blinking caret stick in the focused cell. */
  hideStick?: boolean;
  /** Blinking duration (ms) of the caret stick (default: `350`). */
  focusStickBlinkingDuration?: number;
  /** Mask entered characters (see `secureCharacter`). */
  secureTextEntry?: boolean;
  /** Character shown per entered digit when `secureTextEntry` is set (default: `'•'`). */
  secureCharacter?: string;
  /**
   * Style overrides for container, cells, text, and caret stick.
   * Precedence (lowest → highest): built-in defaults, `cellWidth` /
   * `cellHeight` / `cellBorderRadius`, `theme.pinCodeContainerStyle`,
   * focused, filled, placeholder, error, disabled styles.
   */
  theme?: OtpInputTheme;
  /** Container style. Applied before `theme.containerStyle`. */
  style?: ViewStyle;
  /** Width of each digit cell (default: `44`). */
  cellWidth?: number;
  /** Height of each digit cell (default: `60`). */
  cellHeight?: number;
  /**
   * Fixed gap between cells. When set, cells are laid out from the
   * start with this gap instead of being spread across the full width.
   */
  cellGap?: number;
  /** Corner radius of each digit cell (default: `12`). */
  cellBorderRadius?: number;
  /**
   * Show the error state: destructive border on all cells
   * (or `theme.errorPinCodeContainerStyle` when provided).
   */
  error?: boolean;
  disabled?: boolean;
  textInputProps?: TextInputProps;
  textProps?: TextProps;
  /** Allowed characters (default: `'numeric'`). */
  type?: 'alpha' | 'numeric' | 'alphanumeric';
  /**
   * Placeholder shown in empty cells. A single character is repeated
   * to fill all cells.
   */
  placeholder?: string;
}

export interface OtpInputRef {
  clear: () => void;
  focus: () => void;
  setValue: (value: string) => void;
  blur: () => void;
}

interface VerticalStickProps {
  focusColor?: ColorValue;
  style?: ViewStyle;
  focusStickBlinkingDuration?: number;
}

const VerticalStick: FC<VerticalStickProps> = memo(
  ({ focusColor, style, focusStickBlinkingDuration = 350 }) => {
    const opacityAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(opacityAnim, {
            toValue: 0,
            useNativeDriver: true,
            duration: focusStickBlinkingDuration,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            useNativeDriver: true,
            duration: focusStickBlinkingDuration,
          }),
        ]),
        {
          iterations: -1,
        }
      );
      animation.start();
      return () => animation.stop();
    }, [opacityAnim, focusStickBlinkingDuration]);

    return (
      <Animated.View style={{ opacity: opacityAnim }}>
        <View
          style={[
            styles.stick,
            focusColor ? { backgroundColor: focusColor } : {},
            style,
          ]}
          testID="otp-input-stick"
        />
      </Animated.View>
    );
  }
);

/**
 * One-time-code (OTP) input: a row of digit cells backed by a single
 * hidden `TextInput`, with a blinking caret stick, placeholder cells,
 * and an imperative ref (`clear` / `focus` / `setValue` / `blur`).
 *
 * Copied from expo-starter-kit `components/OtpInput`, adapted to
 * yooo-native conventions: flat `src/otp-input.tsx`, theme colors from
 * `useYoooColors()` instead of hardcoded values, and `focusColor`
 * defaulting to the theme `primary` color.
 *
 * @example
 * ```tsx
 * const ref = useRef<OtpInputRef>(null);
 * <OtpInput
 *   ref={ref}
 *   numberOfDigits={6}
 *   placeholder="•"
 *   onFilled={(code) => verify(code)}
 * />
 * ```
 *
 * @example Customized look
 * ```tsx
 * <OtpInput
 *   numberOfDigits={4}
 *   cellWidth={56}
 *   cellHeight={64}
 *   cellGap={12}
 *   cellBorderRadius={16}
 *   error={hasError}
 *   theme={{
 *     pinCodeContainerStyle: { backgroundColor: '#F2F2F7' },
 *     focusedPinCodeContainerStyle: { borderWidth: 2 },
 *     pinCodeTextStyle: { fontSize: 22, fontWeight: '700' },
 *   }}
 * />
 * ```
 */
export const OtpInput = forwardRef<OtpInputRef, OtpInputProps>((props, ref) => {
  const colors = useYoooColors();
  const {
    models: { text, inputRef, focusedInputIndex, isFocused, placeholder },
    actions: {
      clear,
      handlePress,
      handleTextChange,
      focus,
      handleFocus,
      handleBlur,
      blur,
    },
    forms: { setTextWithRef },
  } = useOtpInput(props);
  const {
    disabled,
    numberOfDigits = 6,
    autoFocus = true,
    hideStick,
    focusStickBlinkingDuration,
    secureTextEntry = false,
    secureCharacter = '•',
    theme = {},
    style,
    cellWidth = 44,
    cellHeight = 60,
    cellGap,
    cellBorderRadius = 12,
    error = false,
    textInputProps,
    textProps,
    type = 'numeric',
  } = props;
  const focusColor = props.focusColor ?? colors.primary;
  const {
    containerStyle,
    inputsContainerStyle,
    pinCodeContainerStyle,
    pinCodeTextStyle,
    focusStickStyle,
    focusedPinCodeContainerStyle,
    filledPinCodeContainerStyle,
    disabledPinCodeContainerStyle,
    placeholderTextStyle,
    placeholderPinCodeContainerStyle,
    errorPinCodeContainerStyle,
  } = theme;

  useImperativeHandle(ref, () => ({
    clear,
    focus,
    setValue: setTextWithRef,
    blur,
  }));

  const generatePinCodeContainerStyle = (
    isFocusedContainer: boolean,
    char: string | undefined,
    isPlaceholderCell: boolean
  ) => {
    const stylesArray: (ViewStyle | undefined)[] = [
      {
        ...styles.codeContainer,
        height: cellHeight,
        width: cellWidth,
        borderRadius: cellBorderRadius,
        borderColor: colors.border,
        backgroundColor: colors.surface,
      },
      pinCodeContainerStyle,
    ];
    if (focusColor && isFocusedContainer) {
      stylesArray.push({ borderColor: focusColor });
    }

    if (focusedPinCodeContainerStyle && isFocusedContainer) {
      stylesArray.push(focusedPinCodeContainerStyle);
    }

    if (filledPinCodeContainerStyle && Boolean(char)) {
      stylesArray.push(filledPinCodeContainerStyle);
    }

    if (placeholderPinCodeContainerStyle && isPlaceholderCell) {
      stylesArray.push(placeholderPinCodeContainerStyle);
    }

    if (error) {
      stylesArray.push({ borderColor: colors.destructive });
      if (errorPinCodeContainerStyle) {
        stylesArray.push(errorPinCodeContainerStyle);
      }
    }

    if (disabledPinCodeContainerStyle && disabled) {
      stylesArray.push(disabledPinCodeContainerStyle);
    }

    return stylesArray;
  };

  const placeholderStyle: TextStyle = {
    opacity: placeholder ? 0.5 : pinCodeTextStyle?.opacity || 1,
    ...(placeholder ? placeholderTextStyle : undefined),
  };

  return (
    <View
      style={[
        styles.container,
        cellGap !== undefined
          ? { justifyContent: 'flex-start', gap: cellGap }
          : undefined,
        style,
        containerStyle,
        inputsContainerStyle,
      ]}
    >
      {Array(numberOfDigits)
        .fill(0)
        .map((_, index) => {
          const isPlaceholderCell = !!placeholder && !text?.[index];
          const char = isPlaceholderCell
            ? placeholder?.[index] || ' '
            : text[index];
          const isFocusedInput =
            index === focusedInputIndex && !disabled && Boolean(isFocused);
          const isFilledLastInput =
            text.length === numberOfDigits && index === text.length - 1;
          const isFocusedContainer =
            isFocusedInput || (isFilledLastInput && Boolean(isFocused));

          return (
            <Pressable
              key={`${char}-${index}`}
              disabled={disabled}
              onPress={handlePress}
              style={generatePinCodeContainerStyle(
                isFocusedContainer,
                char,
                isPlaceholderCell
              )}
              testID="otp-input"
            >
              {isFocusedInput && !hideStick ? (
                <VerticalStick
                  focusColor={focusColor}
                  style={focusStickStyle}
                  focusStickBlinkingDuration={focusStickBlinkingDuration}
                />
              ) : (
                <Text
                  {...textProps}
                  testID={
                    textProps?.testID
                      ? `${textProps.testID}-${index}`
                      : undefined
                  }
                  style={[
                    styles.codeText,
                    { color: colors.text },
                    pinCodeTextStyle,
                    isPlaceholderCell ? placeholderStyle : {},
                    textProps?.style,
                  ]}
                >
                  {char && secureTextEntry ? secureCharacter : char}
                </Text>
              )}
            </Pressable>
          );
        })}
      <TextInput
        value={text}
        onChangeText={handleTextChange}
        maxLength={numberOfDigits}
        inputMode={type === 'numeric' ? type : 'text'}
        textContentType="oneTimeCode"
        ref={inputRef}
        autoFocus={autoFocus}
        secureTextEntry={secureTextEntry}
        autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
        aria-disabled={disabled}
        editable={!disabled}
        testID="otp-input-hidden"
        onFocus={handleFocus}
        onBlur={handleBlur}
        caretHidden={Platform.OS === 'ios'}
        {...textInputProps}
        style={[
          StyleSheet.absoluteFill,
          styles.hiddenInput,
          textInputProps?.style,
        ]}
      />
    </View>
  );
});

OtpInput.displayName = 'OtpInput';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeContainer: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#DFDFDE',
    height: 60,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  codeText: {
    fontSize: 28,
  },
  hiddenInput: {
    ...Platform.select({
      ios: {
        opacity: 0.02,
        color: 'transparent',
      },
      default: {
        opacity: 0,
      },
    }),
  },
  stick: {
    width: 2,
    height: 30,
    backgroundColor: 'green',
  },
});
