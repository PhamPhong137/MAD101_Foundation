import { useEffect, useRef, useState } from 'react';
import './KnowledgeExercises.css';
import { useSearchParams } from 'react-router-dom';
import { ClipboardList, Check, ChevronDown, Lightbulb } from 'lucide-react';
import { chapterSummaries as chapters } from '../data/chapterCatalog';
import { knowledgeExercises } from '../data/knowledgeExercises';
import type { KnowledgeExercise } from '../data/knowledgeExercises';

const chapterNotes: Record<number, string> = {
    1: 'Quy ước: 1 = T (đúng), 0 = F (sai). Độ ưu tiên: ¬, ∧, ∨, ⊕, →, ↔.',
    2: 'Ký hiệu ⊂ là tập con thực sự. Với f: A → B, A là tập nguồn và B là tập đích; phân biệt ảnh ngược của tập với hàm ngược.',
    3: 'Thuật toán: đếm phép toán theo cách trình bày trong câu hỏi; Big-O mô tả tốc độ tăng khi n lớn. Số nguyên: dùng thương và số dư với 0 ≤ r < |b|.',
    4: 'Quy nạp cần bước cơ sở và bước quy nạp; với quy nạp mạnh, giả sử các mệnh đề trước đều đúng.',
    5: 'Quy tắc cộng dùng cho các lựa chọn rời nhau; quy tắc nhân dùng khi kết hợp các bước lựa chọn. Hãy kiểm tra thứ tự và khả năng lặp.',
    7: 'Quan hệ truy hồi biểu diễn số hạng từ các số hạng trước; chia để trị xét số lượng, kích thước bài toán con và chi phí ghép.',
    9: 'Đồ thị gồm đỉnh và cạnh. Euler xét bậc đỉnh; Hamilton xét việc thăm mỗi đỉnh đúng một lần.',
    10: 'Cây là đồ thị liên thông không có chu trình; cây có n đỉnh thì có n−1 cạnh. Các chủ đề chính gồm cây con, độ cao, số lá và cách duyệt.',
};

function splitExplanationText(text: string) {
    return text.split(/(?<=[.!?])\s+/u).map(part => part.trim()).filter(Boolean);
}

function WeightedGraphDiagram() {
    const nodes = [
        { label: 'A', x: 70, y: 150 }, { label: 'B', x: 210, y: 55 },
        { label: 'C', x: 210, y: 245 }, { label: 'D', x: 400, y: 55 },
        { label: 'E', x: 400, y: 245 }, { label: 'Z', x: 560, y: 150 },
    ];
    const edges = [
        { from: 'A', to: 'B', weight: '4', x: 132, y: 91 },
        { from: 'A', to: 'C', weight: '2', x: 132, y: 209 },
        { from: 'B', to: 'C', weight: '1', x: 224, y: 150 },
        { from: 'B', to: 'D', weight: '5', x: 305, y: 42 },
        { from: 'C', to: 'D', weight: '8', x: 305, y: 145 },
        { from: 'C', to: 'E', weight: '10', x: 305, y: 258 },
        { from: 'D', to: 'E', weight: '2', x: 414, y: 150 },
        { from: 'D', to: 'Z', weight: '6', x: 482, y: 92 },
        { from: 'E', to: 'Z', weight: '3', x: 482, y: 208 },
    ];
    const nodeByLabel = Object.fromEntries(nodes.map(node => [node.label, node]));

    return (
        <div className="exercise-diagram" role="group" aria-label="Đồ thị có trọng số dùng trong câu hỏi">
            <svg viewBox="0 0 630 300" role="img" aria-label="Các cạnh có trọng số: AB 4, AC 2, BC 1, BD 5, CD 8, CE 10, DE 2, DZ 6, EZ 3">
                {edges.map(edge => {
                    const from = nodeByLabel[edge.from];
                    const to = nodeByLabel[edge.to];
                    return <line key={`${edge.from}-${edge.to}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="exercise-diagram-edge" />;
                })}
                {edges.map(edge => (
                    <g key={`weight-${edge.from}-${edge.to}`}>
                        <rect x={edge.x - (edge.weight.length > 1 ? 15 : 12)} y={edge.y - 14} width={edge.weight.length > 1 ? 30 : 24} height="28" rx="8" className="exercise-diagram-weight-bg" />
                        <text x={edge.x} y={edge.y + 5} textAnchor="middle" className="exercise-diagram-weight">{edge.weight}</text>
                    </g>
                ))}
                {nodes.map(node => (
                    <g key={node.label}>
                        <circle cx={node.x} cy={node.y} r="22" className="exercise-diagram-node" />
                        <text x={node.x} y={node.y + 6} textAnchor="middle" className="exercise-diagram-node-label">{node.label}</text>
                    </g>
                ))}
            </svg>
        </div>
    );
}

function Exercise({ exercise, displayNumber }: { exercise: KnowledgeExercise; displayNumber: number }) {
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
            <p className="text-sm font-medium text-primary-700 dark:text-primary-400 mb-2">
                Câu {displayNumber}{exercise.title ? ` · ${exercise.title}` : ''}
            </p>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white leading-relaxed whitespace-pre-wrap break-words">{exercise.prompt}</h2>
            {exercise.diagram === 'weighted-graph' && <WeightedGraphDiagram />}
            <fieldset className="exercise-options">
                <legend className="sr-only">Chọn đáp án cho câu {exercise.id}</legend>
                {exercise.options.map((option, index) => {
                    const letter = String.fromCharCode(65 + index);
                    const checked = selected !== undefined || revealed;
                    const correct = checked && letter === exercise.answer;
                    const wrong = checked && selected === letter && !correct;
                    return (
                        <label key={letter} className={`exercise-option ${correct ? 'is-correct' : wrong ? 'is-wrong' : selected === letter ? 'is-selected' : ''} ${checked ? 'is-revealed' : ''}`}>
                            <input
                                ref={index === 0 ? firstOptionRef : undefined}
                                type="radio"
                                name={`exercise-${exercise.id}`}
                                value={letter}
                                checked={selected === letter}
                                disabled={selected !== undefined || revealed}
                                onChange={() => {
                                    setSelected(letter);
                                    if (letter !== exercise.answer) setRevealed(true);
                                }}
                            />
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
                        ) : (
                            <div key={index} className="exercise-explanation-parts">
                                {splitExplanationText(block.text || '').map((part, partIndex) => (
                                    <p key={partIndex} className="whitespace-pre-wrap break-words">{part}</p>
                                ))}
                            </div>
                        ))}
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
    const chapterExercises = knowledgeExercises
        .filter(item => item.chapterId === chapterId)
        .sort((a, b) => Number(b.id >= 93) - Number(a.id >= 93) || a.id - b.id);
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
                    {chapterExercises.length > 0 && chapterNotes[chapterId] && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{chapterNotes[chapterId]}</p>
                    )}
                </section>
                <div className="exercise-list">
                    {chapterExercises.map((exercise, index) => <Exercise key={exercise.id} exercise={exercise} displayNumber={index + 1} />)}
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
