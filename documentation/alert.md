# Alert

`alert()` shows centered alert dialogs through the same pipeline as toasts. Unlike toasts, alerts do not auto-dismiss and cannot be swiped away by default: they wait for an explicit button press. A `Toaster` must be mounted. See [Getting started](./getting-started.md).

Every method returns the alert id (`string | number`) and accepts the same toast options as `toast()` in most cases.

## Variants

```tsx
import { alert } from 'yooo-native';

alert('Heads up!');
alert.success('Operation completed');
alert.error('Something went wrong');
alert.warning('Double-check this');
alert.info('For your information');
```

Defaults for these calls: `duration: Infinity`, `dismissible: false`, `position: 'center'`. Passing your own `duration`, `dismissible`, or `position` in options overrides them.

Options used most often: `description`, `icon`, `action`, `cancel`, `closeButton`, `onDismiss`, `onAutoClose`, `onPress`, `id`, `style`. The full option list is in [Toast](./toast.md).

## Confirm

Shows Confirm and Cancel buttons. Pressing a button runs its callback and then dismisses the alert.

```tsx
alert.confirm('Delete this item?', {
  onConfirm: () => deleteItem(),
  onCancel: () => console.log('Cancelled'),
});
```

| Option | Description |
| --- | --- |
| `onConfirm` | Called when Confirm is pressed. |
| `onCancel` | Called when Cancel is pressed. |

If `onConfirm` is omitted, no Confirm button is rendered. A Cancel button is always rendered: with `onCancel` when provided, otherwise it only dismisses.

Other toast options can be passed alongside `onConfirm` and `onCancel`, for example `description` or `duration`.

## Dialog

`alert.dialog()` mirrors the React Native `Alert.alert()` API, which makes migration from the built-in alert straightforward.

```tsx
alert.dialog('Delete Item', 'This cannot be undone.', [
  { text: 'Cancel', style: 'cancel' },
  { text: 'Delete', style: 'destructive', onPress: () => deleteItem() },
]);
```

Signature: `alert.dialog(title, message?, buttons?, options?)`

| Parameter | Type | Description |
| --- | --- | --- |
| `title` | `string` | Alert title. |
| `message` | `string` | Rendered as the description under the title. |
| `buttons` | `Array<{ text, style?, onPress? }>` | Buttons to render. `style` is `'default'`, `'cancel'`, or `'destructive'`. `onPress` may return a promise. |
| `options` | toast options | Extra toast options. |

Button mapping rules:

- With no buttons, a single `OK` button is rendered.
- The cancel button is the first button with `style: 'cancel'`, or the first button when none is marked cancel.
- The primary action is the last button that is not cancel.
- When the primary button has `style: 'destructive'`, the alert uses the error variant and the action button is styled red with bold white text.
- `onPress` is awaited, errors are logged with `console.error`, and the alert is dismissed in all cases.

## Custom alert

Render arbitrary JSX in a centered, non-dismissible alert.

```tsx
alert.custom(<YourCustomComponent />);
```

## Dismissing

```tsx
const id = alert('Heads up!');
alert.dismiss(id); // dismiss one alert
alert.dismiss(); // dismiss all alerts and toasts
```

Note: `alert.dismiss()` goes through the shared toast context, so calling it without an id dismisses every visible toast and alert.

## Notes

- Alerts render at `position: 'center'` in their own layer, independent from the default toast position on `Toaster`.
- For the lightweight, auto-dismissing version, use `toast()` instead. See [Toast](./toast.md).
