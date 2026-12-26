import React, { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  ProgressBar,
  SectionHeader,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { ATTRIBUTE_DEFINITIONS, getAttributeLevelInfo } from '../engine/progression';
import type { AttributeKey } from '../types/evolve';

export const AttributesView: React.FC = () => {
  const { data, adjustAttributeManually } = useEvolve();
  const [selectedKey, setSelectedKey] = useState<AttributeKey | null>(null);
  const [delta, setDelta] = useState(10);
  const [reason, setReason] = useState('');

  const selectedDef = useMemo(
    () => ATTRIBUTE_DEFINITIONS.find((d) => d.key === selectedKey) ?? null,
    [selectedKey]
  );

  const selectedHistory = useMemo(
    () =>
      selectedKey
        ? data.attributeHistory.filter((h) => h.attributeKey === selectedKey).slice(0, 15)
        : [],
    [data.attributeHistory, selectedKey]
  );

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKey || !reason.trim() || delta === 0) return;
    adjustAttributeManually(selectedKey, delta, reason);
    setReason('');
    setDelta(10);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Character Attributes"
        subtitle="10 core dimensions of personal evolution."
      />

      <div className="space-y-2.5">
        {ATTRIBUTE_DEFINITIONS.map((def) => {
          const state = data.attributes.find((a) => a.key === def.key) ?? {
            key: def.key,
            score: 0,
            updatedAt: '',
          };
          const info = getAttributeLevelInfo(state.score);
          const recentCount = data.attributeHistory.filter((h) => h.attributeKey === def.key).length;

          return (
            <Card
              key={def.key}
              className="p-4 space-y-2.5"
              onClick={() => setSelectedKey(def.key)}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                      {def.shortName}
                    </span>
                    <h3 className="text-sm font-semibold text-white">{def.name}</h3>
                  </div>
                  <p className="text-xs text-[#A3A3A3] mt-0.5">{def.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="solid">LVL {info.level}</Badge>
                  <p className="text-[11px] tabular-nums text-[#666666] mt-1">{info.score} pts</p>
                </div>
              </div>

              <div className="space-y-1">
                <ProgressBar value={info.progressPercent} />
                <div className="flex justify-between text-[11px] text-[#666666] tabular-nums">
                  <span>{recentCount} logged activities</span>
                  <span>
                    {info.intoLevel} / {info.needed} to L{info.level + 1}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={Boolean(selectedDef)}
        onClose={() => setSelectedKey(null)}
        title={selectedDef ? `${selectedDef.name} (${selectedDef.shortName})` : 'Attribute'}
      >
        {selectedDef && (
          <div className="space-y-5">
            <p className="text-xs text-[#A3A3A3]">{selectedDef.description}</p>

            {/* Manual adjustment form */}
            <form onSubmit={handleAdjust} className="space-y-3 rounded-xl border border-[#292929] bg-[#0A0A0A] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                Manual Adjustment
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1">
                  <label className="block text-[11px] text-[#666666] mb-1">Points (+/-)</label>
                  <Input
                    type="number"
                    value={delta}
                    onChange={(e) => setDelta(Number(e.target.value))}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-[#666666] mb-1">Reason (Required)</label>
                  <Input
                    placeholder="Real-world milestone or reflection..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" size="sm" className="w-full">
                Apply Adjustment
              </Button>
            </form>

            {/* History */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                Historical Progress
              </p>
              {selectedHistory.length === 0 ? (
                <p className="text-xs text-[#666666]">
                  No activity recorded for this attribute yet. Complete habits, missions, or log a manual adjustment.
                </p>
              ) : (
                <div className="divide-y divide-[#292929] rounded-xl border border-[#292929] bg-[#0A0A0A]">
                  {selectedHistory.map((h) => (
                    <div key={h.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                      <div className="min-w-0">
                        <p className="text-xs text-white truncate">{h.reason}</p>
                        <p className="text-[10px] text-[#666666] uppercase">
                          {h.source} · {h.timestamp.slice(0, 10)}
                        </p>
                      </div>
                      <span className="text-xs font-medium tabular-nums text-white shrink-0">
                        {h.delta > 0 ? `+${h.delta}` : h.delta}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
