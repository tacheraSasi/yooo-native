# Accordion

An expandable sections list with animated chevron rotation, built from four parts: `Accordion`, `AccordionItem`, `AccordionTrigger`, and `AccordionContent`. State is managed through context internally, so items toggle themselves.

## Import

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'yooo-native';
```

## Usage

```tsx
<Accordion>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      <Text>Yes. Native pressables expose expanded state to screen readers.</Text>
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Can I open multiple items?</AccordionTrigger>
    <AccordionContent>
      <Text>Yes. Set the multiple prop on the Accordion component to allow multiple items to be expanded at once.</Text>
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

## Accordion props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | When false, opening one item closes the others. When true, items toggle independently. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the outer container view. |
| `children` | `React.ReactNode` | required | `AccordionItem` elements. |

## AccordionItem props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Unique identifier used to track open state. Values must be unique within one `Accordion`. |
| `disabled` | `boolean` | `false` | Blocks toggling and dims the trigger to 50 percent opacity. |
| `style` | `StyleProp<ViewStyle>` | - | Style for the item view, applied after the bottom border style (`border` token). |
| `children` | `React.ReactNode` | required | One `AccordionTrigger` and one `AccordionContent`. |

## AccordionTrigger props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<ViewStyle>` | - | Style for the pressable trigger row, applied after the base row style. |
| `textStyle` | `StyleProp<TextStyle>` | - | Style for the trigger label. Base style is 16 pt, weight 600, theme `text` color. |
| `children` | `React.ReactNode` | required | Trigger label text. |

## AccordionContent props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `StyleProp<ViewStyle>` | - | Style for the content view, applied after the base bottom padding. |
| `children` | `React.ReactNode` | required | Content shown while the item is expanded. |

## Behavior notes

- All items start collapsed. There is no `defaultValue` prop, so initial open state cannot be set through props.
- `AccordionItem` outside `Accordion` throws. `AccordionTrigger` and `AccordionContent` must be inside an `AccordionItem` and throw otherwise.
- `AccordionContent` renders `null` while collapsed, so content (including images or lists) mounts only after the first expansion.
- Opening and closing runs `LayoutAnimation` with the ease-in-ease-out preset, and the chevron rotates 180 degrees over 200 ms. LayoutAnimation is enabled experimentally on Android by this module at import time.
- No item has a top border. Each item draws a bottom border with the `border` token, including the last item.
- Accessibility: the trigger is a button role pressable with expanded state exposed.

## Related

- [Tabs](./tabs.md), [Card](./card.md), [Separator](./separator.md)
