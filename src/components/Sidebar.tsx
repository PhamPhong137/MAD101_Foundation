import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Menu,
    X,
    BookOpen,
    Home,
    Info,
    FileText,
    Brain,
    ClipboardList,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    Sun,
    Moon
} from 'lucide-react';
import { useTheme } from '../context/useTheme';

const desktopQuery = '(min-width: 1024px)';
const subscribeDesktop = (onChange: () => void) => {
    const media = window.matchMedia(desktopQuery);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
};
const getDesktopSnapshot = () => window.matchMedia(desktopQuery).matches;
const getDesktopServerSnapshot = () => false;

interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
}

const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getDesktopServerSnapshot);
    const compact = isCollapsed && (isDesktop || !isMobileOpen);
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();
    const sidebarRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isMobileOpen || isDesktop) return;
        const sidebar = sidebarRef.current;
        if (!sidebar) return;
        const previousOverflow = document.body.style.overflow;
        const menuButton = menuButtonRef.current;
        const focusable = () => Array.from(sidebar.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]'))
            .filter(element => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0);
        const focusFirst = () => focusable()[0]?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setIsMobileOpen(false);
            } else if (event.key === 'Tab') {
                const elements = focusable();
                const first = elements[0];
                const last = elements[elements.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault(); last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault(); first?.focus();
                }
            }
        };
        const onFocusIn = (event: FocusEvent) => {
            if (event.target instanceof Node && !sidebar.contains(event.target)) focusFirst();
        };
        document.body.style.overflow = 'hidden';
        focusFirst();
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('focusin', onFocusIn);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('focusin', onFocusIn);
            document.body.style.overflow = previousOverflow;
            if (menuButton?.getClientRects().length) menuButton.focus();
        };
    }, [isMobileOpen, isDesktop]);


    const navItems = [
        { path: '/', label: 'Trang chủ', icon: Home },
        { path: '/chapters', label: 'Các chương', icon: BookOpen },
        { path: '/formulas', label: 'Công thức', icon: FileText },
        { path: '/exercises', label: 'Bài tập kiến thức', icon: ClipboardList },
        { path: '/quiz', label: 'Luyện tập', icon: Brain },
        { path: '/about', label: 'Giới thiệu', icon: Info },
    ];

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-white/90 dark:bg-dark-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-4 transition-colors duration-300">
                <Link to="/" className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">M</span>
                    </div>
                    <span className="text-xl font-bold gradient-text font-display">MAD101</span>
                </Link>
                <div className="flex items-center space-x-2">
                    {/* Theme Toggle - Mobile */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <button
                        ref={menuButtonRef}
                        aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'}
                        aria-expanded={isMobileOpen}
                        aria-controls="main-sidebar"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
                    >
                        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-40"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                ref={sidebarRef}
                id="main-sidebar"
                role={!isDesktop && isMobileOpen ? 'dialog' : undefined}
                aria-modal={!isDesktop && isMobileOpen ? true : undefined}
                aria-label="Điều hướng chính"
                inert={!isDesktop && !isMobileOpen}
                className={`
          fixed top-0 left-0 z-50 h-dvh flex flex-col bg-white/95 dark:bg-dark-900/95 backdrop-blur-xl border-r border-gray-200 dark:border-white/5
          transition-all duration-300 ease-in-out
          lg:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${compact ? 'w-20' : 'w-72'}
        `}
            >
                <button type="button" aria-label="Đóng menu" onClick={() => setIsMobileOpen(false)} className="lg:hidden absolute top-5 right-3 p-2 rounded-lg bg-gray-100 dark:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"><X className="w-5 h-5" /></button>
                {/* Sidebar Header */}
                <div className={`h-20 shrink-0 flex items-center border-b border-gray-200 dark:border-white/5 ${compact ? 'justify-center px-2' : 'justify-between px-6'}`}>
                    <Link to="/" className="flex items-center space-x-3" onClick={() => setIsMobileOpen(false)}>
                        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <span className="text-white font-bold text-lg">M</span>
                        </div>
                        {!compact && (
                            <div className="overflow-hidden">
                                <span className="text-xl font-bold gradient-text font-display whitespace-nowrap">MAD101</span>
                                <p className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap">Discrete Mathematics</p>
                            </div>
                        )}
                    </Link>
                </div>

                {/* Collapse Button - Desktop only */}
                <button
                    onClick={onToggle}
                    aria-label={isCollapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
                    aria-expanded={!isCollapsed}
                    className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 rounded-full bg-white dark:bg-dark-800 border border-gray-200 dark:border-white/10 items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-700 transition-all shadow-sm"
                >
                    {compact ? (
                        <ChevronRight className="w-4 h-4" />
                    ) : (
                        <ChevronLeft className="w-4 h-4" />
                    )}
                </button>

                <div className="min-h-0 flex-1 overflow-y-auto flex flex-col">
                {/* Navigation */}
                <nav className="p-4 space-y-2">
                    {!compact && (
                        <div className="px-3 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                            Menu
                        </div>
                    )}

                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path === '/chapters' && location.pathname.startsWith('/chapter/'));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMobileOpen(false)}
                                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group
                  ${isActive
                                        ? 'bg-primary-500/10 text-primary-700 dark:text-white border border-primary-200 dark:border-primary-500/30'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                                    }
                  ${compact ? 'justify-center' : ''}
                `}
                                aria-current={isActive ? 'page' : undefined}
                                title={compact ? item.label : undefined}
                            >
                                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'group-hover:text-primary-600 dark:group-hover:text-primary-400'} transition-colors`} />
                                {!compact && (
                                    <span className="font-medium">{item.label}</span>
                                )}
                                {isActive && !compact && (
                                    <Sparkles className="w-4 h-4 ml-auto text-primary-500 dark:text-primary-400" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Theme Toggle - Desktop */}
                <div className={`px-4 py-3 ${compact ? 'flex justify-center' : ''}`}>
                    <button
                        onClick={toggleTheme}
                        className={`
              flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300
              bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 
              hover:bg-gray-200 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white
              ${compact ? 'w-auto' : 'w-full'}
            `}
                        title={compact ? (theme === 'dark' ? 'Light Mode' : 'Dark Mode') : undefined}
                    >
                        {theme === 'dark' ? (
                            <Sun className="w-5 h-5 text-yellow-500" />
                        ) : (
                            <Moon className="w-5 h-5 text-primary-600" />
                        )}
                        {!compact && (
                            <span className="font-medium">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                        )}
                    </button>
                </div>

                {/* Bottom Section */}
                {!compact && (
                    <div className="mt-auto p-4 border-t border-gray-200 dark:border-white/5">
                        <div className="glass-card p-4 text-center">
                            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary-500/15 flex items-center justify-center">
                                <Brain className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                            </div>
                            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Luyện tập ngay!</h4>
                            <p className="text-xs text-gray-500 mb-3">Kiểm tra kiến thức của bạn</p>
                            <Link
                                to="/quiz"
                                onClick={() => setIsMobileOpen(false)}
                                className="block w-full py-2 text-sm font-medium bg-primary-600 text-white rounded-lg hover:bg-primary-500 active:scale-95 transition-all"
                            >
                                Bắt đầu Quiz
                            </Link>
                        </div>
                    </div>
                )}
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
