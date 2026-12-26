import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  ProgressBar,
  SectionHeader,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';

export const LearningView: React.FC = () => {
  const {
    data,
    addStudySession,
    deleteStudySession,
    addReadingItem,
    updateReadingItem,
    deleteReadingItem,
    addKnowledgeNote,
    deleteKnowledgeNote,
  } = useEvolve();

  const [tab, setTab] = useState<'study' | 'reading' | 'notes'>('study');

  // Study form
  const [subject, setSubject] = useState('');
  const [duration, setDuration] = useState(45);
  const [studyNotes, setStudyNotes] = useState('');

  // Reading form
  const [bookTitle, setBookTitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [totalPages, setTotalPages] = useState(250);

  // Note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteTag, setNoteTag] = useState('Concept');
  const [noteContent, setNoteContent] = useState('');

  const totalStudyMinutes = data.studySessions.reduce((s, x) => s + x.durationMinutes, 0);

  const handleAddStudy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    addStudySession({
      subject: subject.trim(),
      durationMinutes: Math.max(5, duration),
      notes: studyNotes.trim(),
      date: getTodayDateString(),
    });
    setSubject('');
    setStudyNotes('');
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    addReadingItem({
      title: bookTitle.trim(),
      author: bookAuthor.trim() || 'Unknown',
      totalPages: Math.max(1, totalPages),
      currentPage: 0,
      status: 'reading',
      notes: '',
    });
    setBookTitle('');
    setBookAuthor('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    addKnowledgeNote({
      title: noteTitle.trim(),
      tag: noteTag.trim() || 'General',
      content: noteContent.trim(),
    });
    setNoteTitle('');
    setNoteContent('');
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Intelligence & Learning"
        subtitle={`${Math.round(totalStudyMinutes / 60)}h ${totalStudyMinutes % 60}m total study logged`}
      />

      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#292929] bg-[#0A0A0A] p-1">
        {(
          [
            { id: 'study', label: 'Study' },
            { id: 'reading', label: 'Reading' },
            { id: 'notes', label: 'Notes' },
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

      {tab === 'study' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddStudy} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                Log Study Session
              </p>
              <div className="grid grid-cols-3 gap-2">
                <Input
                  className="col-span-2"
                  placeholder="Subject or topic"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
                <Input
                  type="number"
                  min={5}
                  placeholder="Mins"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                />
              </div>
              <Textarea
                rows={2}
                placeholder="Key takeaways or focus notes..."
                value={studyNotes}
                onChange={(e) => setStudyNotes(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Log Study (+XP)
              </Button>
            </form>
          </Card>

          {data.studySessions.length === 0 ? (
            <EmptyState
              title="No study sessions logged"
              description="Track deep study blocks to build Intelligence and Knowledge."
            />
          ) : (
            <div className="space-y-2">
              {data.studySessions.map((s) => (
                <Card key={s.id} className="p-3.5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{s.subject}</p>
                      <Badge>{s.durationMinutes}m</Badge>
                    </div>
                    {s.notes && <p className="text-xs text-[#A3A3A3] mt-1">{s.notes}</p>}
                    <p className="text-[11px] text-[#666666] mt-1 tabular-nums">{s.date}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete study session"
                    onClick={() => deleteStudySession(s.id)}
                    className="p-1.5 text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'reading' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddBook} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                Add Book / Resource
              </p>
              <Input
                placeholder="Book title"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Author"
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                />
                <Input
                  type="number"
                  min={1}
                  placeholder="Total pages"
                  value={totalPages}
                  onChange={(e) => setTotalPages(Number(e.target.value))}
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Add to Reading List
              </Button>
            </form>
          </Card>

          {data.readingItems.length === 0 ? (
            <EmptyState
              title="Reading list is empty"
              description="Track books, papers, and technical manuals."
            />
          ) : (
            <div className="space-y-2.5">
              {data.readingItems.map((book) => {
                const pct = Math.min(100, Math.round((book.currentPage / book.totalPages) * 100));
                return (
                  <Card key={book.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-white">{book.title}</p>
                        <p className="text-xs text-[#A3A3A3]">{book.author}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Badge variant={book.status === 'completed' ? 'solid' : 'default'}>
                          {book.status}
                        </Badge>
                        <button
                          type="button"
                          aria-label="Delete book"
                          onClick={() => deleteReadingItem(book.id)}
                          className="p-1 text-[#666666] hover:text-white"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                    <ProgressBar value={pct} />
                    <div className="flex items-center justify-between gap-2 text-xs text-[#A3A3A3] tabular-nums">
                      <span>
                        {book.currentPage} / {book.totalPages} pages ({pct}%)
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            const next = Math.min(book.totalPages, book.currentPage + 15);
                            updateReadingItem(book.id, {
                              currentPage: next,
                              status: next >= book.totalPages ? 'completed' : 'reading',
                            });
                          }}
                        >
                          +15p
                        </Button>
                        {book.status !== 'completed' && (
                          <Button
                            size="sm"
                            onClick={() =>
                              updateReadingItem(book.id, {
                                currentPage: book.totalPages,
                                status: 'completed',
                              })
                            }
                          >
                            Finish (+80 XP)
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddNote} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                Knowledge Note
              </p>
              <div className="grid grid-cols-3 gap-2">
                <Input
                  className="col-span-2"
                  placeholder="Note title"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  required
                />
                <Input
                  placeholder="Tag"
                  value={noteTag}
                  onChange={(e) => setNoteTag(e.target.value)}
                />
              </div>
              <Textarea
                rows={3}
                placeholder="Distill insights in your own words..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                required
              />
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Save Note (+15 XP)
              </Button>
            </form>
          </Card>

          {data.knowledgeNotes.length === 0 ? (
            <EmptyState
              title="No knowledge notes yet"
              description="Capture mental models, summaries, and principles."
            />
          ) : (
            <div className="space-y-2.5">
              {data.knowledgeNotes.map((note) => (
                <Card key={note.id} className="p-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{note.title}</p>
                      <Badge>{note.tag}</Badge>
                    </div>
                    <button
                      type="button"
                      aria-label="Delete note"
                      onClick={() => deleteKnowledgeNote(note.id)}
                      className="p-1 text-[#666666] hover:text-white"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <p className="text-xs text-[#A3A3A3] whitespace-pre-wrap">{note.content}</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
