import {useCallback, useEffect, useMemo, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import {Controls} from './Controls';
import {Preview} from './Preview';
import {buildTheme} from './buildTheme';
import {exportThemeCode} from './exportCode';
import {loadFonts} from './fonts';
import {DEFAULTS, decodeSettings, encodeSettings, type Settings} from './settings';

type View = 'light' | 'dark' | 'split';

/** Short stable id for a settings code, used to name the generated theme. */
function hashKey(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function useCopy(): [string | null, (id: string, text: string) => void] {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback((id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
  }, []);
  return [copied, copy];
}

export function App() {
  const [settings, setSettings] = useState<Settings>(() => decodeSettings(location.hash));
  const [view, setView] = useState<View>('split');
  const [showCode, setShowCode] = useState(false);
  const [copied, copy] = useCopy();

  const code = useMemo(() => encodeSettings(settings), [settings]);
  const theme = useMemo(() => buildTheme(settings, hashKey(code || 'default')), [settings, code]);

  // Settings -> URL (replace, so dragging a slider doesn't flood history).
  useEffect(() => {
    const next = code ? `#${code}` : location.pathname + location.search;
    if (location.hash.slice(1) !== code) history.replaceState(null, '', code ? next : next);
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

  const update = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((s) => ({...s, [key]: value}));
  }, []);

  const modes: ('light' | 'dark')[] = view === 'split' ? ['light', 'dark'] : [view];

  return (
    <Theme theme={neutralTheme} mode="system">
      <div className="app">
        <header className="topbar">
          <HStack gap={3} vAlign="center">
            <Text weight="bold">ui.kaileow.com</Text>
            <Text type="supporting" color="secondary">Theme customizer</Text>
          </HStack>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <SegmentedControl label="Preview mode" value={view} onChange={(v) => setView(v as View)} size="sm">
              <SegmentedControlItem value="light" label="Light" />
              <SegmentedControlItem value="dark" label="Dark" />
              <SegmentedControlItem value="split" label="Both" />
            </SegmentedControl>
            <Button label="Reset" size="sm" variant="ghost" onClick={() => setSettings({...DEFAULTS})} />
            <Button label={showCode ? 'Hide code' : 'Export code'} size="sm" onClick={() => setShowCode((v) => !v)} />
            <Button
              label={copied === 'link' ? 'Link copied' : 'Copy link'}
              size="sm"
              variant="primary"
              onClick={() => copy('link', location.href)}
            />
          </HStack>
        </header>

        <aside className="panel">
          <Controls settings={settings} update={update} />
        </aside>

        <main className="stage">
          {showCode && (
            <div className="code-panel">
              <HStack gap={2} hAlign="between" vAlign="center">
                <Text type="label" weight="semibold">Astryx theme file</Text>
                <Button
                  label={copied === 'code' ? 'Copied' : 'Copy code'}
                  size="sm"
                  onClick={() => copy('code', exportThemeCode(settings))}
                />
              </HStack>
              <pre>{exportThemeCode(settings)}</pre>
            </div>
          )}
          <div className={`previews previews-${modes.length}`}>
            {modes.map((mode) => (
              <Theme key={mode} theme={theme} mode={mode}>
                <section className="preview" aria-label={`${mode} mode preview`}>
                  <Preview />
                </section>
              </Theme>
            ))}
          </div>
        </main>
      </div>
    </Theme>
  );
}
