import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ContentBlock, TableData } from '../types';
import { Info, Lightbulb, BookOpen, CheckCircle, Check, X, Maximize2 } from 'lucide-react';

interface ContentRendererProps {
    content: ContentBlock[];
}

// A string is one item. Mathematical bars denote cardinality or absolute value.
const parseItems = (content: string | string[]): { text: string; isCorrect?: boolean }[] => {
    const rawItems = Array.isArray(content)
        ? content
        : [content];

    return rawItems.map(item => {
        if (item.startsWith('✅') || item.startsWith('✓')) {
            return { text: item.replace(/^[✅✓]\s*/, ''), isCorrect: true };
        } else if (item.startsWith('❌') || item.startsWith('✗')) {
            return { text: item.replace(/^[❌✗]\s*/, ''), isCorrect: false };
        } else if (item.includes('→ True') || item.includes('(True)')) {
            return { text: item, isCorrect: true };
        } else if (item.includes('→ False') || item.includes('(False)') || item.includes('KHÔNG phải')) {
            return { text: item, isCorrect: false };
        }
        return { text: item };
    });
};

const hasExampleMarkers = (content: string | string[]): boolean => {
    if (Array.isArray(content)) {
        return content.some(item =>
            item.includes('✅') || item.includes('❌') ||
            item.includes('KHÔNG phải') || item.includes('→ Mệnh đề') ||
            item.includes('(True)') || item.includes('(False)')
        );
    }
    return content.includes('✅') || content.includes('❌') ||
        content.includes('KHÔNG phải') || content.includes('→ Mệnh đề');
};

const renderPseudocode = (content: string) => {
    const [code, ...paragraphs] = content.split('\n\n');
    return (
        <div className="mt-3 min-w-0">
            <pre className="overflow-x-auto rounded-lg bg-white/60 dark:bg-gray-950/30 p-4 text-sm leading-7 text-gray-800 dark:text-gray-200"><code>{code}</code></pre>
            {paragraphs.map((paragraph, i) => (
                <p key={i} className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{paragraph}</p>
            ))}
        </div>
    );
};

const ContentRenderer = ({ content }: ContentRendererProps) => {
    const contentId = useId();
    const [expandedImage, setExpandedImage] = useState<string | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!expandedImage) return;
        const dialog = dialogRef.current;
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        dialog?.showModal();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog?.close();
            document.body.style.overflow = previousOverflow;
            if (previousFocus instanceof HTMLElement) previousFocus.focus();
        };
    }, [expandedImage]);


    const renderSimpleList = (content: string | string[]) => {
        const items = Array.isArray(content)
            ? content
            : [content];

        return (
            <div className="space-y-4 mt-3">
                {items.map((item, i) => {
                    if (item.startsWith('Procedure ')) return <div key={i}>{renderPseudocode(item)}</div>;
                    const [prompt, ...steps] = item.replace(/^•\s*/, '').split('\n');
                    return (
                        <div key={i} className="flex items-start gap-2">
                            <span className="text-primary-500 leading-6">•</span>
                            <div className="min-w-0 flex-1 text-sm leading-6">
                                <div className="text-gray-700 dark:text-gray-300 font-medium">{prompt}</div>
                                {steps.length > 0 && (
                                    <div className="mt-1 border-l-2 border-green-200 dark:border-green-800 pl-3 space-y-1 text-gray-600 dark:text-gray-400">
                                        {steps.map((step, stepIndex) => (
                                            <div key={stepIndex} className="whitespace-pre-wrap">{step}</div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderExampleItems = (content: string | string[]) => {
        const items = parseItems(content);
        return (
            <div className="space-y-1.5 mt-2">
                {items.map((item, i) => (
                    <div key={i} className="flex items-start text-sm leading-6">
                        {item.isCorrect === true && (
                            <Check className="w-4 h-4 text-green-600 dark:text-green-400 mr-2 flex-shrink-0" />
                        )}
                        {item.isCorrect === false && (
                            <X className="w-4 h-4 text-red-500 dark:text-red-400 mr-2 flex-shrink-0" />
                        )}
                        {item.isCorrect === undefined && (
                            <span className="w-4 h-4 mr-2 flex-shrink-0 flex items-center justify-center">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                            </span>
                        )}
                        <span className={
                            item.isCorrect === true
                                ? 'text-green-700 dark:text-green-400'
                                : item.isCorrect === false
                                    ? 'text-red-600 dark:text-red-400'
                                    : 'text-gray-700 dark:text-gray-300'
                        }>
                            {item.text}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    const renderBlock = (block: ContentBlock, index: number) => {
        switch (block.type) {
            case 'text':
                return (
                    <div key={index} className="mb-4">
                        {block.title && (
                            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                {block.title}
                            </h4>
                        )}
                        {Array.isArray(block.content) ? (
                            block.content.map((paragraph, i) => (
                                <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                                    {paragraph}
                                </p>
                            ))
                        ) : (
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                {block.content as string}
                            </p>
                        )}
                    </div>
                );

            case 'formula': {
                const formulaItems = Array.isArray(block.content)
                    ? block.content
                    : [block.content as string];

                return (
                    <div key={index} className="formula-box mb-4">
                        {block.title && <h4 className="mb-3 font-semibold text-primary-700 dark:text-primary-300">{block.title}</h4>}
                        {formulaItems.length > 1 ? (
                            <div className="space-y-1">
                                {formulaItems.map((item, i) => (
                                    <div key={i} className="text-primary-700 dark:text-primary-300 text-center font-mono text-sm">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-primary-700 dark:text-primary-300 text-center">
                                {block.content as string}
                            </div>
                        )}
                    </div>
                );

            }

            case 'theorem': {
                const theoremItems = Array.isArray(block.content)
                    ? block.content
                    : [block.content as string];

                return (
                    <div key={index} className="theorem-box mb-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                            <BookOpen className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                                {block.title && (
                                    <h4 className="text-primary-700 dark:text-primary-300 font-semibold mb-2">{block.title}</h4>
                                )}
                                {theoremItems.length > 1 ? (
                                    <ul className="space-y-2.5 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                        {theoremItems.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                                <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                                                <div className="min-w-0 flex-1 whitespace-pre-wrap break-words">{item.startsWith('Procedure ') ? renderPseudocode(item) : item.replace(/^•\s*/, '')}</div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{block.content as string}</p>
                                )}
                            </div>
                        </div>
                    </div>
                );

            }

            case 'note': {
                const noteItems = Array.isArray(block.content)
                    ? block.content
                    : [block.content as string];

                return (
                    <div key={index} className="note-box mb-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                            <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                                {block.title && (
                                    <h4 className="text-amber-700 dark:text-amber-300 font-semibold mb-2">{block.title}</h4>
                                )}
                                {noteItems.length > 1 ? (
                                    <div className="max-w-3xl space-y-2 text-sm leading-6">
                                        {noteItems.map((item, i) => {
                                            const [heading, ...details] = item.replace(/^•\s*/, '').split('\n');
                                            return (
                                                <div key={i}>
                                                    <div className={details.length > 0 ? 'font-semibold text-gray-800 dark:text-gray-200' : 'text-gray-700 dark:text-gray-300'}>{heading}</div>
                                                    {details.length > 0 && (
                                                        <div className="mt-1.5 space-y-1 pl-3 border-l-2 border-amber-200 dark:border-amber-800 text-gray-600 dark:text-gray-400">
                                                            {details.map((detail, j) => <div key={j} className="whitespace-pre-wrap break-words">{detail}</div>)}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{block.content as string}</p>
                                )}
                            </div>
                        </div>
                    </div>
                );

            }

            case 'example': {
                const exampleContent = block.content as string | string[];

                return (
                    <div key={index} className="example-box mb-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                                {block.title && (
                                    <h4 className="text-green-700 dark:text-green-300 font-semibold mb-1">{block.title}</h4>
                                )}
                                {typeof exampleContent === 'string' && exampleContent.startsWith('Procedure ') ? (
                                    renderPseudocode(exampleContent)
                                ) : hasExampleMarkers(exampleContent) ? (
                                    renderExampleItems(exampleContent)
                                ) : Array.isArray(exampleContent) ? (
                                    renderSimpleList(exampleContent)
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-line">{exampleContent}</p>
                                )}
                            </div>
                        </div>
                    </div>
                );

            }

            case 'list':
                return (
                    <ul key={index} className="space-y-1.5 mb-4 pl-4">
                        {(block.content as string[]).map((item, i) => (
                            <li key={i} className="text-gray-700 dark:text-gray-300 flex items-start text-sm">
                                <span className="w-1.5 h-1.5 bg-primary-500 dark:bg-primary-400 rounded-full mt-1.5 mr-3 flex-shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                );

            case 'table': {
                const tableData = block.content as TableData;
                return (
                    <div key={index} className="mb-4 overflow-x-auto">
                        {block.title && (
                            <div id={`${contentId}-table-${index}`} className="mb-3">
                                <div className="text-gray-700 dark:text-gray-300 font-semibold flex items-start text-sm">
                                    <Info aria-hidden="true" className="w-4 h-4 mr-2 mt-0.5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                                    <div className="space-y-2 leading-6">
                                        {block.title.split('\n').map((line, i) => (
                                            <div key={i} className={i === 0 ? 'font-semibold' : 'font-normal text-gray-600 dark:text-gray-400'}>{line}</div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                        <table aria-labelledby={block.title ? `${contentId}-table-${index}` : undefined} aria-label={block.title ? undefined : `Bảng: ${tableData.headers.join(', ')}`} className={`truth-table ${block.title?.startsWith('Bảng chân trị') ? 'logic-truth-table' : ''} ${tableData.headers.includes('Ký hiệu') ? 'notation-table' : ''} ${tableData.headers.some(header => ['Formula', 'Công thức'].includes(header)) ? 'formula-reference-table' : ''}`}>
                            <thead>
                                <tr>
                                    {tableData.headers.map((header, i) => (
                                        <th key={i} scope="col">{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.rows.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {row.map((cell, cellIndex) => (
                                            <td
                                                key={cellIndex}
                                                className={
                                                    cell === 'T'
                                                        ? 'text-green-600 dark:text-green-400 font-semibold'
                                                        : cell === 'F'
                                                            ? 'text-red-600 dark:text-red-400 font-semibold'
                                                            : 'text-gray-700 dark:text-gray-300'
                                                }
                                            >
                                                {cell.includes('\n') ? (
                                                    <div className="space-y-1">
                                                        {cell.split('\n').map((line, lineIndex) => (
                                                            <div key={lineIndex} className="text-sm leading-6">
                                                                {line}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className={['Formula', 'Công thức', 'Identity', 'Ký hiệu'].includes(tableData.headers[cellIndex]) ? 'font-mono text-sm' : 'text-sm leading-6'}>
                                                        {cell}
                                                    </span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            }

            case 'image':
                return (
                    <div key={index} className="mb-6 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
                        <div className="flex flex-col">
                            <div className="w-full flex-shrink-0 bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 relative group">
                                <img
                                    src={block.imageSrc}
                                    alt={typeof block.content === 'string' ? block.content : block.title || 'Hình minh họa'}
                                    loading="lazy"
                                    className="w-full max-w-[900px] max-h-[560px] h-auto object-contain rounded-lg"
                                />
                                <button
                                    onClick={() => setExpandedImage(block.imageSrc || null)}
                                    className="absolute top-2 right-2 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-md transition-colors hover:bg-primary-100 dark:hover:bg-primary-900"
                                    title="Phóng to ảnh"
                                >
                                    <Maximize2 className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                                </button>
                            </div>
                            <div className="w-full p-4 flex flex-col justify-center">
                                {block.title && (
                                    <h4 className="text-primary-700 dark:text-primary-400 font-bold text-base mb-2">
                                        {block.title}
                                    </h4>
                                )}
                                {block.content && typeof block.content === 'string' && (
                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                        {block.content}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            <div className="space-y-2">
                {content.map((block, index) => renderBlock(block, index))}
            </div>

            {/* Image Modal - Full Screen (rendered to body via portal) */}
            {expandedImage && createPortal(
                <dialog
                    ref={dialogRef}
                    aria-label="Xem hình minh họa phóng to"
                    onCancel={(event) => { event.preventDefault(); setExpandedImage(null); }}
                    onClick={(event) => { if (event.target === event.currentTarget) setExpandedImage(null); }}
                    className="fixed inset-0 m-auto w-[95vw] max-w-none h-[92dvh] max-h-none rounded-xl border-0 bg-slate-950 p-3 sm:p-6 backdrop:bg-black/80"
                >
                    <img
                        src={expandedImage}
                        alt={content.find(block => block.imageSrc === expandedImage)?.title || 'Hình minh họa phóng to'}
                        className="w-full h-full object-contain pb-8"
                    />
                    <button
                        autoFocus
                        aria-label="Đóng hình phóng to"
                        onClick={() => setExpandedImage(null)}
                        className="absolute top-3 right-3 p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <p className="absolute bottom-3 inset-x-4 text-center text-white/70 text-sm">Nhấn Escape hoặc nút đóng để quay lại bài học.</p>
                </dialog>,
                document.body
            )}
        </>
    );
};

export default ContentRenderer;
