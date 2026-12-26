import React, { useMemo, useState } from 'react';
import { PlusIcon, TrashIcon } from '../components/Icons';
import {
  Button,
  Card,
  EmptyState,
  Input,
  ProgressBar,
  SectionHeader,
  Select,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';
import type { BusinessIdea } from '../types/evolve';

export const FinanceView: React.FC = () => {
  const {
    data,
    addFinanceEntry,
    deleteFinanceEntry,
    addSavingsGoal,
    updateSavingsGoalAmount,
    deleteSavingsGoal,
    addBusinessIdea,
    updateBusinessIdeaStatus,
    deleteBusinessIdea,
  } = useEvolve();

  const [tab, setTab] = useState<'ledger' | 'savings' | 'business'>('ledger');
  const cur = data.preferences.currencySymbol || '$';

  // Ledger form
  const [entryType, setEntryType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Living');
  const [note, setNote] = useState('');

  // Savings form
  const [savTitle, setSavTitle] = useState('');
  const [savTarget, setSavTarget] = useState('');
  const [savDeadline, setSavDeadline] = useState(getTodayDateString());

  // Business form
  const [bizTitle, setBizTitle] = useState('');
  const [bizProblem, setBizProblem] = useState('');
  const [bizSolution, setBizSolution] = useState('');

  const totals = useMemo(() => {
    const income = data.financeEntries
      .filter((e) => e.type === 'income')
      .reduce((s, e) => s + e.amount, 0);
    const expense = data.financeEntries
      .filter((e) => e.type === 'expense')
      .reduce((s, e) => s + e.amount, 0);
    return { income, expense, net: income - expense };
  }, [data.financeEntries]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (!val || val <= 0) return;
    addFinanceEntry({
      type: entryType,
      amount: val,
      category: category.trim() || 'General',
      note: note.trim(),
      date: getTodayDateString(),
    });
    setAmount('');
    setNote('');
  };

  const handleAddSavings = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(savTarget);
    if (!savTitle.trim() || !target || target <= 0) return;
    addSavingsGoal({
      title: savTitle.trim(),
      targetAmount: target,
      currentAmount: 0,
      deadline: savDeadline,
    });
    setSavTitle('');
    setSavTarget('');
  };

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizTitle.trim()) return;
    addBusinessIdea({
      title: bizTitle.trim(),
      problem: bizProblem.trim(),
      solution: bizSolution.trim(),
      status: 'concept',
      notes: '',
    });
    setBizTitle('');
    setBizProblem('');
    setBizSolution('');
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Business & Finance"
        subtitle="Cashflow clarity, savings discipline, and venture ideas."
      />

      {/* Net Summary */}
      <Card elevated className="p-4 grid grid-cols-3 gap-2">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Income</p>
          <p className="text-base font-semibold tabular-nums text-white mt-0.5">
            {cur}{totals.income.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Expenses</p>
          <p className="text-base font-semibold tabular-nums text-[#A3A3A3] mt-0.5">
            {cur}{totals.expense.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Net</p>
          <p className="text-base font-semibold tabular-nums text-white mt-0.5">
            {cur}{totals.net.toLocaleString()}
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#292929] bg-[#0A0A0A] p-1">
        {(
          [
            { id: 'ledger', label: 'Cashflow' },
            { id: 'savings', label: 'Savings' },
            { id: 'business', label: 'Ideas' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[36px] rounded-lg text-xs font-medium transition-colors ${
              tab === t.id ? 'bg-white text-black' : 'text-[#A3A3A3] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'ledger' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddEntry} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Select
                  value={entryType}
                  onChange={(e) => setEntryType(e.target.value as 'income' | 'expense')}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </Select>
                <Input
                  type="number"
                  step="0.01"
                  placeholder={`Amount (${cur})`}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
                <Input
                  placeholder="Note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Log Entry (+10 XP)
              </Button>
            </form>
          </Card>

          {data.financeEntries.length === 0 ? (
            <EmptyState
              title="No cashflow entries"
              description="Track income and expenses locally to sharpen financial awareness."
            />
          ) : (
            <Card className="divide-y divide-[#292929]">
              {data.financeEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {entry.category} {entry.note ? `· ${entry.note}` : ''}
                    </p>
                    <p className="text-[11px] text-[#666666] tabular-nums">{entry.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold tabular-nums ${
                        entry.type === 'income' ? 'text-white' : 'text-[#A3A3A3]'
                      }`}
                    >
                      {entry.type === 'income' ? '+' : '-'}
                      {cur}
                      {entry.amount.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      aria-label="Delete entry"
                      onClick={() => deleteFinanceEntry(entry.id)}
                      className="p-1 text-[#666666] hover:text-white"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      )}

      {tab === 'savings' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddSavings} className="space-y-3">
              <Input
                placeholder="Savings goal title (e.g., Emergency Reserve)"
                value={savTitle}
                onChange={(e) => setSavTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder={`Target (${cur})`}
                  value={savTarget}
                  onChange={(e) => setSavTarget(e.target.value)}
                  required
                />
                <Input
                  type="date"
                  value={savDeadline}
                  onChange={(e) => setSavDeadline(e.target.value)}
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Create Savings Goal
              </Button>
            </form>
          </Card>

          {data.savingsGoals.length === 0 ? (
            <EmptyState
              title="No savings goals"
              description="Define concrete reserve or investment targets."
            />
          ) : (
            <div className="space-y-2.5">
              {data.savingsGoals.map((g) => {
                const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <Card key={g.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">{g.title}</p>
                        <p className="text-xs text-[#A3A3A3] tabular-nums">
                          {cur}{g.currentAmount.toLocaleString()} / {cur}{g.targetAmount.toLocaleString()} ({pct}%)
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Delete savings goal"
                        onClick={() => deleteSavingsGoal(g.id)}
                        className="p-1 text-[#666666] hover:text-white"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                    <ProgressBar value={pct} />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateSavingsGoalAmount(g.id, g.currentAmount + 100)}
                      >
                        +{cur}100
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateSavingsGoalAmount(g.id, g.currentAmount + 500)}
                      >
                        +{cur}500
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'business' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddIdea} className="space-y-3">
              <Input
                placeholder="Business / product idea title"
                value={bizTitle}
                onChange={(e) => setBizTitle(e.target.value)}
                required
              />
              <Textarea
                rows={2}
                placeholder="Problem it solves..."
                value={bizProblem}
                onChange={(e) => setBizProblem(e.target.value)}
              />
              <Textarea
                rows={2}
                placeholder="Proposed solution & monetization..."
                value={bizSolution}
                onChange={(e) => setBizSolution(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Save Business Idea (+20 XP)
              </Button>
            </form>
          </Card>

          {data.businessIdeas.length === 0 ? (
            <EmptyState
              title="No business ideas recorded"
              description="Capture problems, solutions, and entrepreneurship notes."
            />
          ) : (
            <div className="space-y-2.5">
              {data.businessIdeas.map((idea) => (
                <Card key={idea.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-white">{idea.title}</p>
                    <div className="flex items-center gap-1.5">
                      <Select
                        className="!min-h-[30px] !w-auto text-[11px]"
                        value={idea.status}
                        onChange={(e) =>
                          updateBusinessIdeaStatus(idea.id, e.target.value as BusinessIdea['status'])
                        }
                      >
                        <option value="concept">Concept</option>
                        <option value="validating">Validating</option>
                        <option value="building">Building</option>
                        <option value="launched">Launched</option>
                      </Select>
                      <button
                        type="button"
                        aria-label="Delete idea"
                        onClick={() => deleteBusinessIdea(idea.id)}
                        className="p-1 text-[#666666] hover:text-white"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                  {idea.problem && (
                    <p className="text-xs text-[#A3A3A3]">
                      <strong className="text-white">Problem:</strong> {idea.problem}
                    </p>
                  )}
                  {idea.solution && (
                    <p className="text-xs text-[#A3A3A3]">
                      <strong className="text-white">Solution:</strong> {idea.solution}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
