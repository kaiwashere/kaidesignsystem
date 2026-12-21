import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Code2, Eye, Link2, ShieldCheck, Sparkles} from 'lucide-react';

const DISMISSED_KEY = 'ui-kaileow:welcome-dismissed';

/** Show the welcome on every load unless the visitor opted out. */
export function shouldShowWelcome(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) !== '1';
  } catch {
    return true;
  }
}

const FEATURES = [
  {
    icon: Eye,
    title: 'See it on real components',
    body: 'Buttons, forms, tabs, cards, tables and more restyle live as you edit, in light and dark mode.',
  },
  {
    icon: Link2,
    title: 'Your theme is the link',
    body: 'Every setting is saved in the URL. Bookmark it, send it to a teammate, reopen it later. No account needed.',
  },
  {
    icon: Code2,
    title: 'Export ready-to-use code',
    body: 'Copy a theme file for Astryx, the open-source design system with 150+ components from Meta.',
  },
  {
    icon: ShieldCheck,
    title: 'Readable by default',
    body: 'Text and surface colors are generated to keep WCAG AA contrast in both color modes.',
  },
];

export function Welcome({
  isOpen,
  isSharedLink,
  onClose,
}: {
  isOpen: boolean;
  isSharedLink: boolean;
  onClose: () => void;
}) {
  const [dontShow, setDontShow] = useState(false);

  const close = () => {
    try {
      if (dontShow) localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Private mode: nothing to remember.
    }
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => !open && close()} width={560} maxHeight="90dvh">
      <DialogHeader
        title={isSharedLink ? 'Someone shared a theme with you' : 'Design your site’s look in minutes'}
        subtitle="ui.kaileow.com · Theme customizer"
        onOpenChange={(open) => !open && close()}
      />
      <VStack gap={5} padding={5} paddingBlockStart={2}>
        <Text>
          {isSharedLink
            ? 'This link holds a complete theme. Look around, tweak anything, and share your own version back.'
            : 'Pick your colors, fonts, corners and motion once, preview them on a full set of UI components, and reuse the same look on every site you build.'}
        </Text>

        <VStack gap={4}>
          {FEATURES.map((f) => (
            <HStack key={f.title} gap={3} vAlign="start">
              <Icon icon={f.icon} color="accent" />
              <VStack gap={0.5}>
                <Text weight="semibold">{f.title}</Text>
                <Text color="secondary">{f.body}</Text>
              </VStack>
            </HStack>
          ))}
        </VStack>

        <HStack gap={3} vAlign="start">
          <Icon icon={Sparkles} color="accent" />
          <VStack gap={0.5}>
            <Text weight="semibold">Why use it</Text>
            <Text color="secondary">
              A consistent brand across all your sites, decided visually instead of in code. Hand the link to a
              developer or an AI coding agent and they get the exact theme.
            </Text>
          </VStack>
        </HStack>

        <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
          <CheckboxInput label="Don’t show this again" value={dontShow} onChange={setDontShow} />
          <Button label={isSharedLink ? 'View the theme' : 'Start customizing'} variant="primary" onClick={close} />
        </HStack>
      </VStack>
    </Dialog>
  );
}
