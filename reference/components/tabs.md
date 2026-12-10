# Tabs

A segmented tab control with switchable content panes, built from four parts: `Tabs`, `TabsList`, `TabsTrigger`, and `TabsContent`. State is managed through context internally.

## Import

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'yooo-native';
```

## Usage

```tsx
<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Text>Manage your account settings and preferences.</Text>
  </TabsContent>
  <TabsContent value="password">
    <Text>Change your password and security settings.</Text>
  </TabsContent>
  <TabsContent value="settings">
    <Text>Configure your application preferences.</Text>
  </TabsContent>
</Tabs>
```

## Tabs props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled active tab value. When provided, the active tab is controlled. |
| `defaultValue` | `string` | - | Initial active tab for uncontrolled usage. |
| `onValueChange` | `(value: string) => void` | - | Called with the new active value when a trigger is pressed, in both modes. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the outer container view. |
| `children` | `React.ReactNode` | required | A `TabsList` and one `TabsContent` per tab value. |

With neither `value` nor `defaultValue`, no tab is active and no content is shown until the first press.

## TabsList props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollable` | `boolean` | `false` | When true, the list is wrapped in a horizontal `ScrollView` with no visible indicator. Useful for many tabs. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the list container (or scroll content container when scrollable), applied after the base pill style (`surfaceMuted` background, 10 pt radius, 3 pt padding, 2 pt gap). |
| `children` | `React.ReactNode` | required | `TabsTrigger` elements. |

## TabsTrigger props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Tab value this trigger activates. Must match a `TabsContent` value. |
| `disabled` | `boolean` | `false` | Blocks presses and dims the trigger to 50 percent opacity. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the trigger pill, applied after the active background animation and shadow. |
| `textStyle` | `StyleProp<TextStyle>` | - | Style for the trigger label. Base style is 14 pt, weight 600 and theme `text` color when active, weight 500 and `textMuted` when inactive. |
| `children` | `React.ReactNode` | required | Trigger label. |

## TabsContent props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Tab value this pane belongs to. Rendered only while it is active. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the content view, applied after the base top padding of 12. |
| `children` | `React.ReactNode` | required | Pane content. |

## Behavior notes

- `TabsTrigger` and `TabsContent` must be used inside `Tabs` and throw an error otherwise.
- Active trigger background animates between transparent and the `surface` token over 150 ms, with a small shadow while active.
- Triggers share width equally (`flex: 1`) unless the list is scrollable, where they size to content.
- Only the active `TabsContent` is mounted. Inactive panes render `null`, so scroll positions and local state are lost when switching away.
- Accessibility: triggers expose role `tab` with selected and disabled state.

## Related

- [Accordion](./accordion.md), [Card](./card.md)
