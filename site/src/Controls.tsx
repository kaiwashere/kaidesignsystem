import {useEffect, useState} from 'react';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Selector} from '@astryxdesign/core/Selector';
import {Slider} from '@astryxdesign/core/Slider';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import type {Settings} from './settings';
import {MONO, SANS, SERIF} from './fonts';
import {isHex} from './color';

type Update = <K extends keyof Settings>(key: K, value: Settings[K]) => void;

function Group({title, children}: {title: string; children: React.ReactNode}) {
  return (
    <VStack gap={3}>
      <Text type="label" weight="semibold">{title}</Text>
      {children}
    </VStack>
  );
}

function Segments<T extends string>({label, value, options, onChange}: {
  label: string;
  value: T;
  options: {value: T; label: string}[];
  onChange: (v: T) => void;
}) {
  return (
    <VStack gap={1}>
      <Text type="supporting" color="secondary">{label}</Text>
      <SegmentedControl label={label} value={value} onChange={(v) => onChange(v as T)} layout="fill" size="sm">
        {options.map((o) => (
          <SegmentedControlItem key={o.value} value={o.value} label={o.label} />
        ))}
      </SegmentedControl>
    </VStack>
  );
}

function NumberSlider({label, value, min, max, step, format, onChange}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <VStack gap={1}>
      <HStack gap={2} hAlign="between">
        <Text type="supporting" color="secondary">{label}</Text>
        <Text type="supporting">{format ? format(value) : value}</Text>
      </HStack>
      <Slider
        label={label}
        isLabelHidden
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(v: number | [number, number]) => onChange(Math.round((v as number) * 1000) / 1000)}
      />
    </VStack>
  );
}

/** Native color picker plus a hex field, kept in sync. */
function ColorField({label, value, onChange}: {label: string; value: string; onChange: (v: string) => void}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <label className="color-field">
      <input
        type="color"
        value={isHex(value) && value.length === 7 ? value : '#000000'}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        aria-label={`${label} picker`}
      />
      <span className="color-field-text">
        <Text type="supporting" color="secondary">{label}</Text>
        <input
          className="hex-input"
          value={draft}
          spellCheck={false}
          aria-label={`${label} hex`}
          onChange={(e) => {
            const v = e.target.value.trim();
            setDraft(v);
            const withHash = v.startsWith('#') ? v : `#${v}`;
            if (isHex(withHash)) onChange(withHash.toUpperCase());
          }}
        />
      </span>
    </label>
  );
}

const fontOptions = (families: string[]) => families.map((f) => ({value: f, label: f}));
const ALL_FONTS = [
  {type: 'section' as const, title: 'Sans serif', options: fontOptions(SANS)},
  {type: 'section' as const, title: 'Serif', options: fontOptions(SERIF)},
  {type: 'section' as const, title: 'Monospace', options: fontOptions(MONO)},
];

export function Controls({settings: s, update}: {settings: Settings; update: Update}) {
  const customBody = Boolean(s.bodyLight && s.bodyDark);
  return (
    <VStack gap={5}>
      <TextInput label="Theme name" value={s.name} onChange={(v) => update('name', v)} size="sm" />

      <Divider />
      <Group title="Color">
        <div className="color-grid">
          <ColorField label="Accent (light)" value={s.accentLight} onChange={(v) => update('accentLight', v)} />
          <ColorField label="Accent (dark)" value={s.accentDark} onChange={(v) => update('accentDark', v)} />
        </div>
        <Switch
          label="Tint greys with accent"
          description="Off: pick a warm, neutral or cool grey instead."
          size="sm"
          value={s.tintNeutrals}
          onChange={(v) => update('tintNeutrals', v)}
        />
        {!s.tintNeutrals && (
          <Segments
            label="Grey temperature"
            value={s.greyHue}
            onChange={(v) => update('greyHue', v)}
            options={[
              {value: 'warm', label: 'Warm'},
              {value: 'neutral', label: 'Neutral'},
              {value: 'cool', label: 'Cool'},
            ]}
          />
        )}
        <Segments
          label="Tint strength"
          value={s.neutralStyle}
          onChange={(v) => update('neutralStyle', v)}
          options={[
            {value: 'neutral', label: 'Subtle'},
            {value: 'cool', label: 'Medium'},
            {value: 'warm', label: 'Strong'},
          ]}
        />
        <Segments
          label="Contrast"
          value={s.contrast}
          onChange={(v) => update('contrast', v)}
          options={[
            {value: 'standard', label: 'Standard'},
            {value: 'high', label: 'High'},
          ]}
        />
        <Switch
          label="Custom page background"
          size="sm"
          value={customBody}
          onChange={(on) => {
            update('bodyLight', on ? '#F7F7F8' : '');
            update('bodyDark', on ? '#111112' : '');
          }}
        />
        {customBody && (
          <div className="color-grid">
            <ColorField label="Background (light)" value={s.bodyLight} onChange={(v) => update('bodyLight', v)} />
            <ColorField label="Background (dark)" value={s.bodyDark} onChange={(v) => update('bodyDark', v)} />
          </div>
        )}
      </Group>

      <Divider />
      <Group title="Typography">
        <Selector label="Body font" size="sm" value={s.bodyFont} onChange={(v) => update('bodyFont', v)} options={ALL_FONTS} />
        <Selector label="Heading font" size="sm" value={s.headingFont} onChange={(v) => update('headingFont', v)} options={ALL_FONTS} />
        <Selector label="Code font" size="sm" value={s.codeFont} onChange={(v) => update('codeFont', v)} options={fontOptions(MONO)} />
        <Segments
          label="Heading weight"
          value={s.headingWeight}
          onChange={(v) => update('headingWeight', v)}
          options={[
            {value: 'normal', label: 'Regular'},
            {value: 'medium', label: 'Medium'},
            {value: 'semibold', label: 'Semi'},
            {value: 'bold', label: 'Bold'},
          ]}
        />
        <NumberSlider label="Base size" value={s.typeBase} min={12} max={20} step={1} format={(v) => `${v}px`} onChange={(v) => update('typeBase', v)} />
        <NumberSlider label="Scale ratio" value={s.typeRatio} min={1.05} max={1.5} step={0.025} onChange={(v) => update('typeRatio', v)} />
      </Group>

      <Divider />
      <Group title="Shape">
        <NumberSlider label="Radius base" value={s.radiusBase} min={0} max={12} step={1} format={(v) => `${v}px`} onChange={(v) => update('radiusBase', v)} />
        <NumberSlider label="Roundness" value={s.radiusMultiplier} min={0} max={3} step={0.25} format={(v) => `${v}x`} onChange={(v) => update('radiusMultiplier', v)} />
        <Segments
          label="Button shape"
          value={s.buttonShape}
          onChange={(v) => update('buttonShape', v)}
          options={[
            {value: 'default', label: 'Theme'},
            {value: 'pill', label: 'Pill'},
            {value: 'square', label: 'Square'},
          ]}
        />
      </Group>

      <Divider />
      <Group title="Motion">
        <NumberSlider label="Tempo" value={s.tempo} min={0.75} max={1.5} step={0.05} format={(v) => (v < 1 ? `${v} faster` : v > 1 ? `${v} slower` : '1 default')} onChange={(v) => update('tempo', v)} />
        <Segments
          label="Character"
          value={s.character}
          onChange={(v) => update('character', v)}
          options={[
            {value: 'crisp', label: 'Crisp'},
            {value: 'standard', label: 'Standard'},
            {value: 'expressive', label: 'Expressive'},
          ]}
        />
      </Group>
    </VStack>
  );
}
