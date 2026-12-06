import { useEffect, useRef, useState } from 'react';
import './KnowledgeExercises.css';
import { useSearchParams } from 'react-router-dom';
import { ClipboardList, Check, ChevronDown, Lightbulb } from 'lucide-react';
import { chapters } from '../data/chapters';
import { knowledgeExercises } from '../data/knowledgeExercises';
import type { KnowledgeExercise } from '../data/knowledgeExercises';

function Exercise({ exercise }: { exercise: KnowledgeExercise }) {
    const [selected, setSelected] = useState<string>();
    const [revealed, setRevealed] = useState(false);
    const firstOptionRef = useRef<HTMLInputElement>(null);
    const shouldRestoreFocus = useRef(false);
    useEffect(() => {
        if (shouldRestoreFocus.current && selected === undefined && !revealed) {
            shouldRestoreFocus.current = false;
            firstOptionRef.current?.focus();
        }
    }, [selected, revealed]);


    return (
        <article className="glass-card exercise-card">
            <p className="text-sm font-medium text-primary-700 dark:text-primary-400 mb-2">Câu {exercise.id} · {exercise.title}</p>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white leading-relaxed whitespace-pre-wrap break-words">{exercise.prompt}</h2>
            <fieldset className="exercise-options">
                <legend className="sr-only">Chọn đáp án cho câu {exercise.id}</legend>
                {exercise.options.map((option, index) => {
                    const letter = String.fromCharCode(65 + index);
                    const checked = selected !== undefined || revealed;
                    const correct = checked && letter === exercise.answer;
                    const wrong = checked && selected === letter && !correct;
                    return (
                        <label key={letter} className={`exercise-option ${correct ? 'is-correct' : wrong ? 'is-wrong' : selected === letter ? 'is-selected' : ''} ${checked ? 'is-revealed' : ''}`}>
                            <input ref={index === 0 ? firstOptionRef : undefined} type="radio" name={`exercise-${exercise.id}`} value={letter} checked={selected === letter} disabled={selected !== undefined || revealed} onChange={() => setSelected(letter)} />
                            <span className="exercise-letter">{correct ? <><Check size={16} aria-hidden="true" /><span className="exercise-visually-hidden">{letter}</span></> : letter}</span>
                            <span className="exercise-option-text">{option}</span>
                            {correct && <span className="exercise-correct-label">Đáp án đúng</span>}
                        </label>
                    );
                })}
            </fieldset>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <button type="button" aria-expanded={revealed} aria-controls={`solution-${exercise.id}`} onClick={() => setRevealed(!revealed)} className="exercise-solution-toggle">
                    {revealed ? 'Ẩn lời giải' : 'Xem đáp án và lời giải'}
                    <ChevronDown size={16} aria-hidden="true" />
                </button>
                {(selected !== undefined || revealed) && (
                    <button type="button" onClick={() => { shouldRestoreFocus.current = true; setSelected(undefined); setRevealed(false); }} className="exercise-solution-toggle">Làm lại câu này</button>
                )}
            </div>
            {revealed && (
                <section id={`solution-${exercise.id}`} className="exercise-solution" aria-label="Đáp án và lời giải">
                    <div className="exercise-solution-heading">
                        <span className="exercise-solution-title"><Lightbulb size={18} aria-hidden="true" />Giải thích</span>
                        <span className="exercise-answer-badge">Đáp án {exercise.answer}</span>
                    </div>
                    <div className="exercise-solution-body">
                        {exercise.explanation.map((block, index) => block.type === 'table' && block.rows ? (
                            <div key={index} className="overflow-x-auto rounded-lg border border-gray-200 dark:border-white/10">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-100 dark:bg-white/5"><tr>{block.rows[0].map((cell, i) => <th key={i} scope="col" className="px-4 py-3 whitespace-nowrap">{cell}</th>)}</tr></thead>
                                    <tbody>{block.rows.slice(1).map((row, i) => <tr key={i} className="border-t border-gray-200 dark:border-white/10">{row.map((cell, j) => <td key={j} className="px-4 py-2 whitespace-nowrap">{cell}</td>)}</tr>)}</tbody>
                                </table>
                            </div>
                        ) : <p key={index} className="whitespace-pre-wrap break-words">{block.text}</p>)}
                    </div>
                </section>
            )}
        </article>
    );
}

export default function KnowledgeExercises() {
    const [params, setParams] = useSearchParams();
    const chapterId = Number(params.get('chapter') || 1);
    const chapter = chapters.find(item => item.number === chapterId);
    const chapterExercises = knowledgeExercises.filter(item => item.chapterId === chapterId);
    const availableChapters = chapters.filter(item => knowledgeExercises.some(exercise => exercise.chapterId === item.number)).map(item => item.number).join(', ');


    return (
        <div className="knowledge-exercises min-h-screen py-10 sm:py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="exercise-page-header">
                    <div className="exercise-page-badge">
                        <ClipboardList aria-hidden="true" />
                        <span>Bài tập theo chương</span>
                    </div>
                    <h1 className="section-title">Bài tập kiến thức MAD101</h1>
                </header>
                <nav aria-label="Chọn chương bài tập" className="flex flex-wrap gap-2 mb-6">
                    {chapters.map(item => {
                        const count = knowledgeExercises.filter(exercise => exercise.chapterId === item.number).length;
                        return <button type="button" key={item.id} aria-pressed={chapterId === item.number} onClick={() => { setParams({ chapter: String(item.number) }); }} className={`px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${chapterId === item.number ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 hover:border-primary-400'}`}>Chương {item.number} · {count ? `${count} câu` : 'Sắp bổ sung'}</button>;
                    })}
                </nav>
                <section className="mb-8" aria-label="Thông tin chương">
                    <h2 className="text-xl font-bold mb-3">{chapter ? `Chương ${chapter.number}: ${chapter.titleVi}` : 'Không tìm thấy chương'}</h2>
                    {chapterExercises.length > 0 && <>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{chapterId === 1 ? 'Quy ước: 1 = T (đúng), 0 = F (sai). Độ ưu tiên: ¬, ∧, ∨, ⊕, →, ↔.' : chapterId === 2 ? 'Ký hiệu ⊂ là tập con thực sự. Với f: A → B, A là tập nguồn và B là tập đích; phân biệt ảnh ngược của tập với hàm ngược.' : 'Đếm: xác định thứ tự có quan trọng và có được lặp không. Với f: A → B, |A| = m, |B| = n: hàm bất kỳ có nᵐ cách; đơn ánh cần m ≤ n, toàn ánh cần m ≥ n, song ánh cần m = n.'}</p>
                    </>}
                </section>
                <div className="exercise-list">
                    {chapterExercises.map(exercise => <Exercise key={exercise.id} exercise={exercise} />)}
                    {chapterExercises.length === 0 && (
                        <div className="glass-card p-8 text-center">
                            <h3 className="text-lg font-semibold mb-2">{chapter ? 'Bài tập sẽ được bổ sung' : 'Không tìm thấy chương'}</h3>
                            <p className="text-gray-600 dark:text-gray-400">Hiện có bài tập chương {availableChapters}. Chọn một chương phía trên để bắt đầu.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
