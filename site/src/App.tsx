import {useCallback, useEffect, useMemo, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutPanel, StackItem} from '@astryxdesign/core/Layout';
import {MoreMenu} from '@astryxdesign/core/MoreMenu';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Controls, TABS, type TabId} from './Controls';
import {ExportDialog} from './ExportDialog';
import {Preview} from './Preview';
import {Welcome, shouldShowWelcome} from './Welcome';
import {buildTheme} from './buildTheme';
import {loadFonts} from './fonts';
import {DEFAULTS, decodeSettings, encodeSettings, type Settings} from '../../src/settings';

type View = 'light' | 'dark' | 'split';

const MOBILE_QUERY = '(max-width: 899px)';

/** Short stable id for a settings code, used to name the generated theme. */
function hashKey(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export function App() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [settings, setSettings] = useState<Settings>(() => decodeSettings(location.hash));
  const [tab, setTab] = useState<TabId>('color');
  const [view, setView] = useState<View>(() => (matchMedia(MOBILE_QUERY).matches ? 'light' : 'split'));
  const [isSharedLink] = useState(() => location.hash.length > 1);
  const [welcomeOpen, setWelcomeOpen] = useState(shouldShowWelcome);
  const [exportOpen, setExportOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const code = useMemo(() => encodeSettings(settings), [settings]);
  const theme = useMemo(() => buildTheme(settings, hashKey(code || 'default')), [settings, code]);

  // Settings -> URL (replace, so dragging a slider doesn't flood history).
  useEffect(() => {
    if (location.hash.slice(1) !== code) {
      history.replaceState(null, '', code ? `#${code}` : location.pathname + location.search);
    }
  }, [code]);

  // URL -> settings, when someone pastes a link or edits the hash by hand.
  useEffect(() => {
    const onHash = () => setSettings(decodeSettings(location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    loadFonts([settings.bodyFont, settings.headingFont, settings.codeFont]);
  }, [settings.bodyFont, settings.headingFont, settings.codeFont]);

  useEffect(() => {
    document.title = `${settings.name} · ui.kaileow.com`;
  }, [settings.name]);

  // "Both" doesn't fit a phone: fall back to one mode.
  useEffect(() => {
    if (isMobile && view === 'split') setView('light');
  }, [isMobile, view]);

  const update = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((s) => ({...s, [key]: value}));
  }, []);

  const copyLink = () => {
    void navigator.clipboard?.writeText(location.href);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 1500);
  };
  const reset = () => setSettings({...DEFAULTS});

  const modes: ('light' | 'dark')[] = view === 'split' ? ['light', 'dark'] : [view];

  const viewSwitch = (
    <SegmentedControl label="Preview mode" value={view} onChange={(v) => setView(v as View)} size="sm">
      <SegmentedControlItem value="light" label="Light" />
      <SegmentedControlItem value="dark" label="Dark" />
      {!isMobile && <SegmentedControlItem value="split" label="Both" />}
    </SegmentedControl>
  );

  const copyButton = (
    <Button label={linkCopied ? 'Link copied' : 'Copy link'} size="sm" variant="primary" onClick={copyLink} />
  );

  const header = (
    <LayoutHeader hasDivider padding={3}>
      <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
        <HStack gap={3} vAlign="center">
          <Text weight="bold">ui.kaileow.com</Text>
          {!isMobile && <Text type="supporting" color="secondary">Theme customizer</Text>}
        </HStack>
        {isMobile ? (
          <HStack gap={2} vAlign="center">
            {viewSwitch}
            {copyButton}
            <MoreMenu
              size="sm"
              items={[
                {label: 'About this site', onClick: () => setWelcomeOpen(true)},
                {label: 'Export code', onClick: () => setExportOpen(true)},
                {type: 'divider'},
                {label: 'Reset to defaults', onClick: reset},
              ]}
            />
          </HStack>
        ) : (
          <HStack gap={2} vAlign="center">
            {viewSwitch}
            <Button label="About" size="sm" variant="ghost" onClick={() => setWelcomeOpen(true)} />
            <Button label="Reset" size="sm" variant="ghost" onClick={reset} />
            <Button label="Export code" size="sm" onClick={() => setExportOpen(true)} />
            {copyButton}
          </HStack>
        )}
      </HStack>
    </LayoutHeader>
  );

  const tabs = (
    <TabList value={tab} onChange={(v) => setTab(v as TabId)} layout="fill" hasDivider>
      {TABS.map((t) => (
        <Tab key={t.id} value={t.id} label={t.label} icon={<Icon icon={t.icon} />} />
      ))}
    </TabList>
  );

  const controls = <Controls tab={tab} settings={settings} update={update} />;

  const previews = (
    <Grid columns={modes.length === 2 ? {minWidth: 420, max: 2} : 1} gap={0}>
      {modes.map((mode) => (
        <Theme key={mode} theme={theme} mode={mode}>
          <section className="preview" aria-label={`${mode} mode preview`}>
            <Preview />
          </section>
        </Theme>
      ))}
    </Grid>
  );

  return (
    <Theme theme={neutralTheme} mode="system">
      {isMobile ? (
        <Layout
          header={header}
          content={<LayoutContent padding={0} label="Preview">{previews}</LayoutContent>}
          footer={
            <LayoutFooter hasDivider padding={0} label="Theme controls">
              <VStack gap={0}>
                {tabs}
                <VStack isScrollable height="40dvh" padding={4}>
                  {controls}
                </VStack>
              </VStack>
            </LayoutFooter>
          }
        />
      ) : (
        <Layout
          header={header}
          start={
            <LayoutPanel width={360} hasDivider isScrollable={false} padding={0} label="Theme controls">
              <VStack gap={0} height="100%">
                {tabs}
                <StackItem size="fill">
                  <VStack isScrollable height="100%" padding={5}>
                    {controls}
                  </VStack>
                </StackItem>
              </VStack>
            </LayoutPanel>
          }
          content={<LayoutContent padding={0} label="Preview">{previews}</LayoutContent>}
        />
      )}

      <Welcome isOpen={welcomeOpen} isSharedLink={isSharedLink} onClose={() => setWelcomeOpen(false)} />
      <ExportDialog
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        settings={settings}
        onRename={(name) => update('name', name)}
      />
    </Theme>
  );
}
