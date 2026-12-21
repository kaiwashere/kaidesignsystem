import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import type {Settings} from '../../src/settings';
import {exportThemeCode} from './exportCode';

export function ExportDialog({
  isOpen,
  onClose,
  settings,
  onRename,
}: {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onRename: (name: string) => void;
}) {
  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => !open && onClose()} width={760} maxHeight="90dvh">
      <DialogHeader title="Export code" subtitle="An Astryx theme file for these settings" onOpenChange={(open) => !open && onClose()} />
      <VStack gap={3} padding={5} paddingBlockStart={2}>
        <TextInput label="Theme name" value={settings.name} onChange={onRename} />
        <Text color="secondary">
          Save it as theme.ts, wrap your app in {'<Theme theme={…}>'}, and load the fonts named at the top.
        </Text>
        <CodeBlock code={exportThemeCode(settings)} language="typescript" title="theme.ts" maxHeight="60dvh" />
      </VStack>
    </Dialog>
  );
}
