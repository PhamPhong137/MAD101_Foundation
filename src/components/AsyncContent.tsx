import { Component, Suspense } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export function LoadingContent() {
    return (
        <div role="status" aria-live="polite" className="min-h-[40vh] flex items-center justify-center px-4 text-gray-600 dark:text-gray-400">
            Đang tải nội dung…
        </div>
    );
}

class ContentErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div role="alert" className="min-h-[40vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
                    <p className="text-gray-700 dark:text-gray-300">Không tải được nội dung. Hãy kiểm tra kết nối và thử lại.</p>
                    <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
                        Tải lại trang
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export function AsyncContent({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    return (
        <ContentErrorBoundary key={pathname}>
            <Suspense fallback={<LoadingContent />}>{children}</Suspense>
        </ContentErrorBoundary>
    );
}
