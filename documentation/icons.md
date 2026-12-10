# Icons

yooo-native ships 13 SVG icons built on `react-native-svg`. Every icon accepts the same props.

## Props

All icons extend `SvgProps` from `react-native-svg`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number` | `24` | Width and height of the icon in pixels. |
| `color` | `ColorValue` (from `SvgProps`) | `'currentColor'` | Icon stroke color. Pass an explicit color, or inherit from a parent `Text` style that sets `color`. |
| any other `SvgProps` | - | - | Forwarded to the underlying `Svg`, for example `strokeWidth`, `opacity`, or `style`. |

Icons are stroke based: `fill="none"`, `strokeWidth={2}`, round line caps and joins by default. Props spread after those defaults, so `strokeWidth` and similar can be overridden per icon.

## Usage

```tsx
import { Bell, Check, CircleCheck, Star } from 'yooo-native';

<Bell size={24} color="#007AFF" />
<Star size={28} color="#FFD700" />
<Check size={20} color="#FFF" />
```

Use icons inside buttons, badges, toasts, and tabs through their `icon` props, for example `Button` `icon`, `Badge` `icon`, or per-toast `icon` option.

## Icon list

| Icon | Typical use |
| --- | --- |
| `CircleCheck` | Success states |
| `CircleX` | Error states |
| `Info` | Informational states |
| `TriangleAlert` | Warning states |
| `AlertCircle` | Alerts and warnings |
| `X` | Close and dismiss buttons |
| `Check` | Confirmation, selected list items |
| `Loader` | Loading states. Rotated by the `Spinner` component. |
| `Bell` | Notifications |
| `Heart` | Favorites and likes |
| `Star` | Ratings and favorites |
| `ChevronRight` | Navigation, disclosure to the right |
| `ChevronDown` | Dropdowns, accordions, expandable sections |

## Notes

- `Spinner` renders `Loader` internally and animates its rotation. Use `Spinner` instead of animating `Loader` yourself.
- Toast variant icons (`success`, `error`, `warning`, `info`, `loading`) can be replaced through the `Toaster` `icons` prop or the `loadingIcon` prop. See [Toaster](./toaster.md).
