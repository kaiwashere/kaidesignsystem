import {useState} from 'react';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Badge} from '@astryxdesign/core/Badge';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Selector} from '@astryxdesign/core/Selector';
import {Slider} from '@astryxdesign/core/Slider';
import {Switch} from '@astryxdesign/core/Switch';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Table} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';

type Row = {id: string; name: string; role: string; status: 'Active' | 'Invited' | 'Paused'};
const ROWS: Row[] = [
  {id: '1', name: 'Ada Lovelace', role: 'Admin', status: 'Active'},
  {id: '2', name: 'Grace Hopper', role: 'Editor', status: 'Invited'},
  {id: '3', name: 'Alan Turing', role: 'Viewer', status: 'Paused'},
];
const STATUS_VARIANT = {Active: 'success', Invited: 'info', Paused: 'warning'} as const;

function Section({title, children}: {title: string; children: React.ReactNode}) {
  return (
    <VStack gap={3}>
      <Text type="label" color="secondary">{title}</Text>
      {children}
    </VStack>
  );
}

export function Preview() {
  const [email, setEmail] = useState('hello@example.com');
  const [bio, setBio] = useState('');
  const [plan, setPlan] = useState('pro');
  const [agree, setAgree] = useState(true);
  const [notify, setNotify] = useState(true);
  const [volume, setVolume] = useState(60);
  const [tab, setTab] = useState('overview');
  const [range, setRange] = useState('week');

  return (
    <VStack gap={8}>
      <VStack gap={2}>
        <Heading level={1}>The quick brown fox</Heading>
        <Text type="large" color="secondary">
          A live preview of common components. Every change on the left shows up here.
        </Text>
      </VStack>

      <Section title="Buttons">
        <HStack gap={2} wrap="wrap">
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" />
          <Button label="Ghost" variant="ghost" />
          <Button label="Delete" variant="destructive" />
          <Button label="Loading" variant="primary" isLoading />
          <Button label="Disabled" isDisabled />
        </HStack>
        <HStack gap={2} wrap="wrap">
          <Button label="Small" size="sm" variant="primary" />
          <Button label="Medium" size="md" variant="primary" />
          <Button label="Large" size="lg" variant="primary" />
          <IconButton label="Search" icon={<Icon icon="search" />} variant="primary" />
          <IconButton label="Copy" icon={<Icon icon="copy" />} />
          <IconButton label="Close" icon={<Icon icon="close" />} variant="ghost" />
        </HStack>
      </Section>

      <Section title="Form controls">
        <Card>
          <VStack gap={4}>
            <TextInput label="Email" type="email" value={email} onChange={setEmail} description="We'll never share it." />
            <TextArea label="Bio" value={bio} onChange={setBio} isOptional />
            <Selector
              label="Plan"
              value={plan}
              onChange={setPlan}
              options={[
                {value: 'free', label: 'Free'},
                {value: 'pro', label: 'Pro'},
                {value: 'team', label: 'Team'},
              ]}
            />
            <Slider label="Volume" value={volume} onChange={(v: number | [number, number]) => setVolume(v as number)} />
            <CheckboxInput label="I agree to the terms" value={agree} onChange={setAgree} />
            <Switch label="Email notifications" description="Weekly digest and mentions." value={notify} onChange={setNotify} />
            <HStack gap={2}>
              <Button label="Save changes" variant="primary" />
              <Button label="Cancel" variant="ghost" />
            </HStack>
          </VStack>
        </Card>
      </Section>

      <Section title="Navigation">
        <TabList value={tab} onChange={setTab}>
          <Tab value="overview" label="Overview" />
          <Tab value="activity" label="Activity" />
          <Tab value="settings" label="Settings" />
        </TabList>
        <SegmentedControl label="Range" value={range} onChange={setRange}>
          <SegmentedControlItem value="day" label="Day" />
          <SegmentedControlItem value="week" label="Week" />
          <SegmentedControlItem value="month" label="Month" />
        </SegmentedControl>
      </Section>

      <Section title="Feedback">
        <HStack gap={2} wrap="wrap">
          <Badge label="Neutral" />
          <Badge label="Info" variant="info" />
          <Badge label="Success" variant="success" />
          <Badge label="Warning" variant="warning" />
          <Badge label="Error" variant="error" />
          <Badge label="Purple" variant="purple" />
          <Badge label="Teal" variant="teal" />
        </HStack>
        <Banner status="info" title="New version available" description="Refresh to get the latest features." />
        <Banner status="success" title="Payment received" />
        <Banner status="warning" title="Your trial ends in 3 days" />
        <Banner status="error" title="Couldn't save" description="Check your connection and try again." />
        <ProgressBar label="Upload" value={64} hasValueLabel />
      </Section>

      <Section title="Cards">
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--spacing-4)'}}>
          <Card elevation="low">
            <VStack gap={3}>
              <HStack gap={3}>
                <Avatar name="Ada Lovelace" />
                <VStack gap={0}>
                  <Text weight="semibold">Ada Lovelace</Text>
                  <Text type="supporting" color="secondary">Analyst</Text>
                </VStack>
              </HStack>
              <Text>First to see that a machine could do more than calculate.</Text>
              <Button label="Follow" variant="primary" size="sm" />
            </VStack>
          </Card>
          <Card variant="muted">
            <VStack gap={2}>
              <Text type="supporting" color="secondary">Monthly revenue</Text>
              <Heading level={2}>$48,210</Heading>
              <Badge label="+12.4%" variant="success" />
            </VStack>
          </Card>
          <Card elevation="med">
            <VStack gap={2}>
              <Heading level={4}>Elevated card</Heading>
              <Text color="secondary">Shadows and corner radius come from the theme.</Text>
            </VStack>
          </Card>
        </div>
      </Section>

      <Section title="Table">
        <Card padding={0}>
          <Table<Row>
            data={ROWS}
            columns={[
              {key: 'name', header: 'Name', renderCell: (r) => <Text weight="medium">{r.name}</Text>},
              {key: 'role', header: 'Role'},
              {key: 'status', header: 'Status', renderCell: (r) => <Badge label={r.status} variant={STATUS_VARIANT[r.status]} />},
            ]}
          />
        </Card>
      </Section>

      <Section title="Typography">
        <VStack gap={2}>
          <Heading level={1}>Heading 1</Heading>
          <Heading level={2}>Heading 2</Heading>
          <Heading level={3}>Heading 3</Heading>
          <Heading level={4}>Heading 4</Heading>
          <Divider />
          <Text type="large">Large text for intros and lead paragraphs.</Text>
          <Text>
            Body text with <Text color="accent">accent color</Text>, <Text weight="semibold">semibold</Text>, and{' '}
            <Text type="code">inline code</Text>.
          </Text>
          <Text type="supporting" color="secondary">Supporting text for captions and hints.</Text>
        </VStack>
      </Section>
    </VStack>
  );
}
