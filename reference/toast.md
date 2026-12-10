# toast()

`toast()` shows toast notifications. It works outside React components, so you can call it from event handlers, async code, stores, or navigation callbacks. A `Toaster` must be mounted. See [Getting started](./getting-started.md) and [Toaster](./toaster.md).

Every method returns the toast id (`string | number`). Keep the id to update or dismiss that toast later.

## Basic toast

```tsx
import { toast } from 'yooo-native';

toast('Hello World');
```

The plain `toast()` call uses the `info` variant. Pass a title and an optional options object.

## Variants

```tsx
toast.success('Saved!');
toast.error('Something went wrong');
toast.warning('Check your input');
toast.info('FYI');
```

Each variant renders its default icon: check for success, X for error, triangle alert for warning, info for info.

## Description

```tsx
toast.success('Operation successful!', {
  description: 'Everything worked as expected.',
  duration: 6000,
});
```

## Action and cancel buttons

Pass an `action` object with a `label` and an `onClick` callback. Clicking it closes the toast after the callback runs. A `cancel` object works the same way.

```tsx
toast('Message sent', {
  action: {
    label: 'Undo',
    onClick: () => undoSend(),
  },
  cancel: {
    label: 'Dismiss',
    onClick: () => console.log('Dismissed'),
  },
});
```

`action` and `cancel` also accept a custom React element instead of an object.

Style the buttons with `actionButtonStyle`, `actionButtonTextStyle`, `cancelButtonStyle`, and `cancelButtonTextStyle`.

## Promise toast

Tracks a promise: shows the loading message first, then swaps to the success or error message when the promise settles. `success` and `error` can be a string or a function of the settled value.

```tsx
const id = toast.promise(fetchData(), {
  loading: 'Loading data...',
  success: (data) => `Data loaded: ${data}`,
  error: 'Error fetching data',
});

toast.promise(saveItem(), {
  loading: 'Saving...',
  success: 'Saved!',
  error: (err) => `Failed: ${String(err)}`,
});
```

## Loading toast

```tsx
toast.loading('Loading...');
```

A loading toast stays until you dismiss it or update it. Update it in place by passing its id:

```tsx
const id = toast.loading('Uploading...');
upload().then(() => {
  toast.success('Upload complete', { id });
});
```

## Custom toast

Render arbitrary JSX instead of the title and description layout.

```tsx
import { toast } from 'yooo-native';
import { Button, Text, View } from 'react-native';

toast.custom(
  <View>
    <Text>Custom toast content</Text>
    <Button title="Close" onPress={() => toast.dismiss()} />
  </View>
);
```

## Updating a toast

Pass the id returned by an earlier call in the options. The existing toast is updated in place instead of creating a new one.

```tsx
const id = toast('Hello');
toast.success('Updated!', { id });
```

Wiggle animation on update is controlled by the Toaster `autoWiggleOnUpdate` prop. See [Toaster](./toaster.md).

## Dismissing

```tsx
const id = toast('Hello');
toast.dismiss(id); // dismiss one toast
toast.dismiss(); // dismiss all toasts
```

## Wiggle

Trigger the wiggle animation on a specific toast:

```tsx
const id = toast('Hello');
toast.wiggle(id);
```

## Callbacks

| Option | Description |
| --- | --- |
| `onDismiss(id)` | Called when the toast is dismissed manually (close button, swipe, action button, or `toast.dismiss`). |
| `onAutoClose(id)` | Called when the toast disappears automatically after its `duration`. |

```tsx
toast('Hello', {
  onAutoClose: () => console.log('Auto-closed'),
  onDismiss: () => console.log('Manually dismissed'),
});
```

## Infinite toast

Set `duration` to `Infinity` to keep a toast on screen until it is dismissed.

```tsx
toast('Stays until dismissed', { duration: Infinity });
```

## Options

Options passed to a toast call override the matching `Toaster` and `toastOptions` defaults.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string \| number` | auto generated | Custom id. Reusing an id updates that toast. |
| `description` | `string` | - | Text rendered under the title. |
| `duration` | `number` | `4000` | Milliseconds before auto-close. Use `Infinity` to disable auto-close. |
| `position` | `'top-center' \| 'bottom-center' \| 'center'` | from `Toaster` | Where this toast appears. |
| `dismissible` | `boolean` | `true` | When `false`, the user cannot swipe or tap dismiss it. |
| `invert` | `boolean` | `false` | Dark toast in light mode and vice versa. |
| `important` | `boolean` | `false` | Raises accessibility priority for screen readers. |
| `richColors` | `boolean` | `false` | More colorful success and error styling. |
| `closeButton` | `boolean` | `false` | Shows a close button on this toast. |
| `close` | `React.ReactNode` | - | Custom close element. |
| `icon` | `React.ReactNode` | variant default | Icon rendered before the text. |
| `action` | `{ label, onClick } \| React.ReactNode` | - | Primary action button, or a custom element. |
| `cancel` | `{ label, onClick } \| React.ReactNode` | - | Cancel button, or a custom element. |
| `actionButtonStyle` | `ViewStyle` | - | Style for the action button container. |
| `actionButtonTextStyle` | `TextStyle` | - | Style for the action button label. |
| `cancelButtonStyle` | `ViewStyle` | - | Style for the cancel button container. |
| `cancelButtonTextStyle` | `TextStyle` | - | Style for the cancel button label. |
| `style` | `ViewStyle` | - | Custom container style for this toast. |
| `styles` | object | - | Sub-component styles: `toastContainer`, `toast`, `toastContent`, `title`, `description`, `buttons`, `closeButton`, `closeButtonIcon`. |
| `unstyled` | `boolean` | `false` | Removes default toast styling for full custom control. |
| `onDismiss` | `(id) => void` | - | Called on manual dismiss. |
| `onAutoClose` | `(id) => void` | - | Called on auto-close. |
| `onPress` | `() => void` | - | Called when the toast is pressed. |

## Methods summary

| Method | Signature | Description |
| --- | --- | --- |
| `toast(title, options?)` | `(string, ExternalToast?) => id` | Info toast. |
| `toast.success(title, options?)` | same | Success variant. |
| `toast.error(title, options?)` | same | Error variant. |
| `toast.warning(title, options?)` | same | Warning variant. |
| `toast.info(title, options?)` | same | Info variant. |
| `toast.loading(title, options?)` | same | Loading variant with spinner. |
| `toast.promise(promise, options)` | `(Promise, { loading, success, error }) => id` | Loading, then success or error on settle. |
| `toast.custom(jsx, options?)` | `(ReactElement, ExternalToast?) => id` | Custom JSX content. |
| `toast.dismiss(id?)` | `(string \| number?) => id \| undefined` | Dismiss one toast, or all when omitted. |
| `toast.wiggle(id)` | `(string \| number) => void` | Play the wiggle animation on a toast. |

## Notes

- Calling any method before a `Toaster` is mounted throws `ToastContext is not initialized`.
- Alerts built with `alert()` share the same rendering pipeline and `Toaster`. See [Alert](./alert.md).
