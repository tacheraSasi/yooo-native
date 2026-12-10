/**
 * @packageDocumentation
 * yooo-native - An opinionated toast and alert component for React Native
 *
 * This library provides toast notifications and alert dialogs with:
 * - Multiple variants (success, error, warning, info, loading)
 * - Promise-based toasts
 * - Swipe-to-dismiss gestures
 * - Customizable styling and theming
 * - Additional UI components (Button, Badge, Avatar, Card, Spinner)
 *
 * @example
 * ```tsx
 * import { Toaster, toast, alert } from 'yooo-native';
 *
 * // Add Toaster to your app root
 * <Toaster position="top-center" />
 *
 * // Show toasts
 * toast.success('Success!');
 * toast.error('Error occurred');
 *
 * // Show alerts
 * alert.confirm('Delete?', {
 *   onConfirm: () => deleteItem()
 * });
 * ```
 */

export { Toaster } from './toaster';
export { toast } from './toast-fns';
export { alert } from './alert-fns';

// Provider
export { YoooProvider, useYoooTheme, useYoooColors } from './theme';
export type { YoooProviderProps, YoooColorScheme, YoooColors } from './theme';

// Components
export {
  Button,
  type ButtonProps,
  type ButtonVariant,
  type ButtonSize,
} from './button';
export { Spinner, type SpinnerProps, type SpinnerSize } from './spinner';
export {
  Badge,
  type BadgeProps,
  type BadgeVariant,
  type BadgeSize,
} from './badge';
export { Avatar, type AvatarProps, type AvatarSize } from './avatar';
export { Card, type CardProps, type CardVariant } from './card';
export { Switch, type SwitchProps, type SwitchSize } from './switch';
export { Input, type InputProps } from './input';
export {
  OtpInput,
  type OtpInputProps,
  type OtpInputRef,
  type OtpInputTheme,
} from './otp-input';
export { Label, type LabelProps } from './label';
export { Separator, type SeparatorProps } from './separator';
export { Checkbox, type CheckboxProps, type CheckboxSize } from './checkbox';
export {
  RadioGroup,
  Radio,
  type RadioGroupProps,
  type RadioProps,
  type RadioSize,
} from './radio';
export { TextArea, type TextAreaProps } from './textarea';
export { Skeleton, type SkeletonProps, type SkeletonVariant } from './skeleton';
export { Progress, type ProgressProps, type ProgressSize } from './progress';
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  type AccordionProps,
  type AccordionItemProps,
  type AccordionTriggerProps,
  type AccordionContentProps,
} from './accordion';
export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsProps,
  type TabsListProps,
  type TabsTriggerProps,
  type TabsContentProps,
} from './tabs';
export {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  type DialogProps,
  type DialogContentProps,
  type DialogHeaderProps,
  type DialogTitleProps,
  type DialogDescriptionProps,
  type DialogFooterProps,
} from './dialog';

// Icons
export {
  CircleCheck,
  CircleX,
  Info,
  TriangleAlert,
  X,
  Loader,
  Bell,
  Heart,
  Star,
  Check,
  AlertCircle,
  ChevronRight,
  ChevronDown,
} from './icons';
