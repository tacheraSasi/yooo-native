# Dialog

A centered modal dialog built from six parts: `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, and `DialogFooter`. Visibility is controlled: you own the `open` state and close it through `onOpenChange`.

For imperative, non-modal alerts, see [Alert](../alert.md).

## Import

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from 'yooo-native';
```

## Usage

```tsx
const [open, setOpen] = React.useState(false);

<Button onPress={() => setOpen(true)}>Open Dialog</Button>

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    <Label>Name</Label>
    <Input placeholder="Your name" />
    <DialogFooter>
      <Button variant="secondary" onPress={() => setOpen(false)}>Cancel</Button>
      <Button onPress={() => setOpen(false)}>Save Changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Dialog props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | required | Whether the dialog is visible. |
| `onOpenChange` | `(open: boolean) => void` | required | Called with `false` after the closing animation when the backdrop is tapped or the Android back button dismisses the dialog. Also call it yourself from footer buttons. |
| `children` | `React.ReactNode` | required | A `DialogContent` subtree. The dialog itself renders no UI until `DialogContent` mounts its `Modal`. |

## DialogContent props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<ViewStyle>` | - | Style for the card, applied after the base card style and the scale animation. |
| `children` | `React.ReactNode` | required | Header, body fields, and footer. |

## DialogHeader props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<ViewStyle>` | - | Style for the header wrapper, applied after the base bottom margin of 12. |
| `children` | `React.ReactNode` | required | Usually `DialogTitle` and `DialogDescription`. Plain layout view: it does not read dialog context. |

## DialogTitle props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<TextStyle>` | - | Style for the title text, applied after the base style (18 pt, weight 600, theme `text`). |
| `children` | `React.ReactNode` | required | Title text. Rendered with header accessibility role. |

## DialogDescription props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<TextStyle>` | - | Style for the description text, applied after the base style (14 pt, theme `textMuted`, line height 20, top margin 4). |
| `children` | `React.ReactNode` | required | Description text. |

## DialogFooter props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<ViewStyle>` | - | Style for the footer row, applied after the base row style. |
| `children` | `React.ReactNode` | required | Action buttons, right aligned with an 8 pt gap and 20 pt top margin. Plain layout view: it does not read dialog context. |

## Behavior notes

- `DialogContent`, `DialogTitle`, and `DialogDescription` read dialog context and throw `Dialog subcomponents must be used within Dialog` when rendered outside `Dialog`. `DialogHeader` and `DialogFooter` are plain layout components.
- Backdrop: a semi-transparent black layer (`rgba(0,0,0,0.5)`) covers the screen. Tapping it, or pressing Android back (`onRequestClose`), plays the exit animation and then calls `onOpenChange(false)`.
- Animations: fade and scale from 0.9 to 1 over 200 ms on open, reverse over 150 ms on close. The underlying `Modal` is transparent, `animationType="none"`, and status-bar translucent.
- Card: full width up to 400 pt max, 16 pt radius, 24 pt padding, theme `surface` background, shadow and elevation 8, centered with 24 pt horizontal screen padding.
- There is no built-in cancel-on-outside-click toggle and no size prop. Use `style` on `DialogContent` for width or padding changes.
- Focus trapping and keyboard avoidance are not handled. Inputs inside the dialog rely on platform defaults.

## Related

- [Alert](../alert.md), [Card](./card.md), [Button](./button.md)
