import React, { useRef, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  SectionHeader,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';

export const ProfileView: React.FC = () => {
  const {
    data,
    levelInfo,
    totalXp,
    achievements,
    updatePreferences,
    exportSnapshotJson,
    importSnapshotJson,
    resetAllData,
  } = useEvolve();

  const [displayName, setDisplayName] = useState(data.preferences.displayName);
  const [motto, setMotto] = useState(data.preferences.motto);
  const [dailyXpTarget, setDailyXpTarget] = useState(data.preferences.dailyXpTarget);
  const [currencySymbol, setCurrencySymbol] = useState(data.preferences.currencySymbol);
  const [statusMessage, setStatusMessage] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      displayName: displayName.trim() || 'Operator',
      motto: motto.trim() || 'Build yourself. Track your progress. Evolve every day.',
      dailyXpTarget: Math.max(25, dailyXpTarget),
      currencySymbol: currencySymbol.trim() || '$',
    });
    setStatusMessage('Preferences saved locally.');
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleExport = () => {
    const json = exportSnapshotJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evolve-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Backup exported to JSON.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importSnapshotJson(text);
      setStatusMessage('Backup restored successfully.');
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Failed to import backup.');
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = async () => {
    await resetAllData();
    setConfirmResetOpen(false);
    setDisplayName('Operator');
    setMotto('Build yourself. Track your progress. Evolve every day.');
    setDailyXpTarget(150);
    setCurrencySymbol('$');
    setStatusMessage('All local data has been reset.');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Profile & Data"
        subtitle="100% local IndexedDB storage. Zero cloud, zero tracking."
      />

      {statusMessage && (
        <Card elevated className="px-4 py-2.5 text-xs text-white">
          {statusMessage}
        </Card>
      )}

      {/* Character Summary */}
      <Card elevated className="p-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[#A3A3A3]">
            Level {levelInfo.level} · {levelInfo.rankTitle}
          </p>
          <p className="text-lg font-semibold text-white mt-0.5">{data.preferences.displayName}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#666666]">Total XP</p>
          <p className="text-lg font-semibold tabular-nums text-white">{totalXp.toLocaleString()}</p>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-4">
        <form onSubmit={handleSavePrefs} className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Personal Settings
          </p>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Name</label>
            <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Personal Motto</label>
            <Input value={motto} onChange={(e) => setMotto(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Daily XP Target</label>
              <Input
                type="number"
                min={25}
                value={dailyXpTarget}
                onChange={(e) => setDailyXpTarget(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Currency Symbol</label>
              <Input
                value={currencySymbol}
                maxLength={4}
                onChange={(e) => setCurrencySymbol(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" size="sm" className="w-full">
            Save Preferences
          </Button>
        </form>
      </Card>

      {/* Achievements */}
      <section className="space-y-2.5">
        <SectionHeader
          title="Achievements"
          subtitle={`${achievements.filter((a) => a.unlocked).length} / ${achievements.length} unlocked`}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {achievements.map((ach) => (
            <Card
              key={ach.id}
              className={`p-3 flex items-start justify-between gap-2 ${
                ach.unlocked ? 'border-white/40' : 'opacity-50'
              }`}
            >
              <div>
                <p className="text-xs font-semibold text-white">{ach.title}</p>
                <p className="text-[11px] text-[#A3A3A3] mt-0.5">{ach.description}</p>
              </div>
              <Badge variant={ach.unlocked ? 'solid' : 'muted'}>
                {ach.unlocked ? 'Unlocked' : 'Locked'}
              </Badge>
            </Card>
          ))}
        </div>
      </section>

      {/* XP History */}
      <section className="space-y-2.5">
        <SectionHeader title="XP History" subtitle="Recent verified rewards" />
        {data.xpEvents.length === 0 ? (
          <Card className="p-4 text-xs text-[#666666]">
            No XP earned yet. Complete a habit, mission, workout, or study session.
          </Card>
        ) : (
          <Card className="divide-y divide-[#292929] max-h-64 overflow-y-auto">
            {data.xpEvents.slice(0, 25).map((ev) => (
              <div key={ev.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <div className="min-w-0">
                  <p className="text-xs text-white truncate">{ev.reason}</p>
                  <p className="text-[10px] text-[#666666] uppercase">
                    {ev.sourceType} · {ev.timestamp.slice(0, 10)}
                  </p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-white shrink-0">
                  +{ev.amount} XP
                </span>
              </div>
            ))}
          </Card>
        )}
      </section>

      {/* Backup & Restore */}
      <section className="space-y-2.5">
        <SectionHeader title="Backup & Restore" subtitle="Portable JSON export & import" />
        <Card className="p-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" size="sm" onClick={handleExport}>
              Export JSON
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Import JSON
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
          <Button
            variant="danger"
            size="sm"
            className="w-full"
            onClick={() => setConfirmResetOpen(true)}
          >
            Reset All Application Data
          </Button>
        </Card>
      </section>

      <Modal
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Confirm Data Reset"
      >
        <div className="space-y-4">
          <p className="text-xs text-[#A3A3A3]">
            This will permanently erase all habits, goals, missions, XP history, attributes, and
            module logs from this device. Export a JSON backup first if you want to keep a copy.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={() => setConfirmResetOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Confirm Reset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
