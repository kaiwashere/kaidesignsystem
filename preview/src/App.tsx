import {useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Badge} from '@astryxdesign/core/Badge';
import {Banner} from '@astryxdesign/core/Banner';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Switch} from '@astryxdesign/core/Switch';
import {VStack} from '@astryxdesign/core/VStack';
import {HStack} from '@astryxdesign/core/HStack';
// Live source, so edits to src/brand.ts hot-reload here.
import {kaiTheme} from '../../src';

function Sample({mode}: {mode: 'light' | 'dark'}) {
  const [email, setEmail] = useState('');
  const [on, setOn] = useState(true);
  return (
    <Theme theme={kaiTheme} mode={mode}>
      <div style={{background: 'var(--color-background-body)', padding: 32, minHeight: '100%'}}>
        <VStack gap={6}>
          <VStack gap={2}>
            <Text type="supporting">{mode} mode</Text>
            <Heading level={1}>Kai design system</Heading>
            <Text type="large" color="secondary">
              One theme, every site. Edit src/brand.ts and this page updates.
            </Text>
          </VStack>

          <HStack gap={2}>
            <Button label="Primary" variant="primary" />
            <Button label="Secondary" />
            <Button label="Ghost" variant="ghost" />
            <Button label="Delete" variant="destructive" />
          </HStack>

          <HStack gap={2}>
            <Badge label="Neutral" />
            <Badge label="Info" variant="info" />
            <Badge label="Success" variant="success" />
            <Badge label="Warning" variant="warning" />
            <Badge label="Error" variant="error" />
          </HStack>

          <Card elevation="low">
            <VStack gap={4}>
              <Heading level={3}>Sign up</Heading>
              <TextInput label="Email" type="email" value={email} onChange={setEmail} />
              <Switch label="Send me updates" value={on} onChange={setOn} />
              <HStack gap={2}>
                <Button label="Create account" variant="primary" />
                <Button label="Cancel" variant="ghost" />
              </HStack>
            </VStack>
          </Card>

          <Banner status="info" title="Heads up" description="Banners pick up status colors from the theme." />

          <VStack gap={1}>
            <Heading level={2}>Heading two</Heading>
            <Heading level={3}>Heading three</Heading>
            <Text>
              Body copy in the body font. <Text color="accent">Accent text</Text> and{' '}
              <Text type="code">inline code</Text>.
            </Text>
          </VStack>
        </VStack>
      </div>
    </Theme>
  );
}

export function App() {
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', minHeight: '100vh'}}>
      <Sample mode="light" />
      <Sample mode="dark" />
    </div>
  );
}
