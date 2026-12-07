'use client';

import { type FC, type ReactNode } from 'react';
import {
  ActivitySquare,
  Award,
  Bell,
  Book,
  BookOpen,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  Home,
  LayoutDashboard,
  Library,
  LogIn,
  LogOut,
  Menu,
  School2,
  ShoppingBag,
  Truck,
  UserCheck,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useNavLogic } from '@/hooks/use-nav-logic';
import NavbarHeader from './nav-header';

// ─── Types ────────────────────────────────────────────────────────────────────
type DesktopNavItemProps = {
  to: string;
  label: string;
  currentPath: string;
};

type DesktopDropdownProps = {
  label: string;
  isActivePath?: boolean;
  align?: 'left' | 'right';
  children: ReactNode;
};

type DropdownLinkProps = {
  to: string;
  label: string;
  icon?: FC<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  onClick?: () => void;
};

type BottomTabProps = {
  to?: string;
  icon: FC<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  label: string;
  isActive: boolean;
  onClick?: () => void;
};

type DrawerLinkProps = {
  to: string;
  label: string;
  icon: FC<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  onClick?: () => void;
};

// ─── Desktop Nav Item ─────────────────────────────────────────────────────────
const DesktopNavItem: FC<DesktopNavItemProps> = ({
  to,
  label,
  currentPath,
}) => {
  const isActive = currentPath === to;

  return (
    <Link
      href={to}
      aria-current={isActive ? 'page' : undefined}
      className={`relative rounded-md px-3 py-2 text-[14px] font-medium tracking-tight transition-colors duration-200 ${
        isActive
          ? 'font-semibold text-[#0f6b4d]'
          : 'text-[#1a3d32]/85 hover:text-[#0f6b4d]'
      }`}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId="desktopNavUnderline"
          className="absolute right-3 -bottom-0.5 left-3 h-0.5 rounded-full bg-[#0f6b4d]"
        />
      )}
    </Link>
  );
};

// ─── Desktop Dropdown (FIXED hover gap) ───────────────────────────────────────
const DesktopDropdown: FC<DesktopDropdownProps> = ({
  label,
  isActivePath = false,
  align = 'left',
  children,
}) => {
  // We keep local state only for open/close visual – this is fine
  const [isOpen, setIsOpen] = useState(false);
  const active = isOpen || isActivePath;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className={`flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-medium tracking-tight transition-colors duration-200 ${
          active
            ? 'font-semibold text-[#0f6b4d]'
            : 'text-[#1a3d32]/85 hover:text-[#0f6b4d]'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            // KEY FIX: pt-1.5 creates an invisible bridge so mouse never leaves the hover zone
            className={`absolute top-full z-50 pt-1.5 ${
              align === 'right'
                ? 'right-0 origin-top-right'
                : 'left-0 origin-top-left'
            }`}
          >
            <div className="w-56 overflow-hidden rounded-xl border border-[#cfe8db] bg-white p-1.5 shadow-lg shadow-[#0f6b4d]/8">
              <div className="flex flex-col gap-0.5" role="menu">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Need useState import for DesktopDropdown
import { useState } from 'react';

const DropdownLink: FC<DropdownLinkProps> = ({
  to,
  label,
  icon: Icon,
  onClick,
}) => (
  <Link
    href={to}
    role="menuitem"
    onClick={onClick}
    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium text-[#1a3d32] transition-all duration-150 hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
  >
    {Icon && (
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0f6b4d]" />
    )}
    <span>{label}</span>
  </Link>
);

// ─── Mobile Bottom Tab ────────────────────────────────────────────────────────
const BottomTab: FC<BottomTabProps> = ({
  to,
  icon: Icon,
  label,
  isActive,
  onClick,
}) => {
  const content = (
    <>
      <div
        className={`relative rounded-full p-1.5 transition-all duration-300 ${
          isActive ? 'bg-[#e8f5ef]' : 'bg-transparent'
        }`}
      >
        <Icon
          aria-hidden="true"
          className={`h-5 w-5 transition-colors duration-300 ${
            isActive ? 'text-[#0f6b4d]' : 'text-[#5c736a]'
          }`}
        />
      </div>
      <span
        className={`text-[10px] font-medium transition-colors duration-300 ${
          isActive ? 'font-semibold text-[#0f6b4d]' : 'text-[#5c736a]'
        }`}
      >
        {label}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex h-full w-full flex-col items-center justify-center gap-0.5"
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={to || '#'}
      aria-current={isActive ? 'page' : undefined}
      className="flex h-full w-full flex-col items-center justify-center gap-0.5"
    >
      {content}
    </Link>
  );
};

// ─── Mobile Drawer Link ───────────────────────────────────────────────────────
const DrawerLink: FC<DrawerLinkProps> = ({
  to,
  icon: Icon,
  label,
  onClick,
}) => (
  <Link
    href={to}
    onClick={onClick}
    className="flex items-center gap-3 rounded-xl p-3.5 text-[15px] font-medium text-[#1a3d32] transition-colors hover:bg-[#e8f5ef] active:bg-[#e8f5ef]"
  >
    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8db] bg-[#e8f5ef] shadow-sm">
      <Icon aria-hidden="true" className="h-4.5 w-4.5 text-[#0f6b4d]" />
    </div>
    <span>{label}</span>
  </Link>
);

// ─── Main Nav ─────────────────────────────────────────────────────────────────
const Nav: FC = () => {
  const {
    user,
    student,
    cartCount,
    unreadCount,
    userProfilePhoto,
    userDisplayName,
    userPhone,
    userRoleBadge,
    dashboardPath,
    currentPath,
    isStatusActive,
    isAcademicsActive,
    isLoginActive,
    isApplyActive,
    isMenuOpen,
    setIsMenuOpen,
    openAcademics,
    openStatus,
    isMobileProfileOpen,
    setIsMobileProfileOpen,
    lang,
    setLang,
    toggleMenu,
    toggleAcademics,
    toggleStatus,
    toggleMobileProfile,
    handleLogout,
  } = useNavLogic();

  return (
    <>
      {/* ════════════════════════ TOP HEADER ════════════════════════ */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e8eee8] bg-white/95 shadow-[0_4px_24px_rgba(15,107,77,0.04)] backdrop-blur-xl">
        <NavbarHeader />

        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
          <div className="flex h-16 items-center justify-between sm:h-[68px] lg:h-[72px]">
            {/* Brand */}
            <Link
              href="/"
              aria-label="DUET Admission Portal - Home"
              className="group flex shrink-0 items-center gap-2"
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo/rpr-logo.png"
                  alt="RPRDAC Logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-bold tracking-tight text-[#0f6b4d] sm:text-base">
                  RPRDAC
                </span>
                <span className="text-[9px] font-semibold tracking-[0.12em] text-[#5c736a] uppercase sm:text-[10px]">
                  DUET Admission Care
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
              <DesktopDropdown
                label="Check Status"
                isActivePath={isStatusActive}
              >
                <DropdownLink
                  to="/login/status"
                  icon={UserRound}
                  label="User Status"
                />
                <DropdownLink
                  to="/track-student"
                  icon={Users}
                  label="Student Status"
                />
              </DesktopDropdown>

              <DesktopNavItem
                to="/courses"
                label="Courses"
                currentPath={currentPath}
              />
              <DesktopNavItem
                to="/stationary"
                label="Book Library"
                currentPath={currentPath}
              />

              <DesktopDropdown
                label="Academics"
                isActivePath={isAcademicsActive}
              >
                <DropdownLink
                  to="/results"
                  icon={ClipboardList}
                  label="Result Archive"
                />
                <DropdownLink
                  to="/solutions"
                  icon={Award}
                  label="Solution Archive"
                />
              </DesktopDropdown>

              <DesktopNavItem
                to="/track/order"
                label="Track Order"
                currentPath={currentPath}
              />

              {user?.userType === 'admin' && (
                <Link
                  href="/notifications"
                  aria-label={
                    unreadCount > 0
                      ? `Notifications, ${unreadCount} unread`
                      : 'Notifications'
                  }
                  className="relative ml-1 rounded-full p-2 text-[#5c736a] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                >
                  <Bell aria-hidden="true" className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-[#0f6b4d] px-1 text-[10px] font-bold text-white shadow-sm">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              )}

              <Link
                href="/cart"
                aria-label={cartCount > 0 ? `Cart, ${cartCount} items` : 'Cart'}
                className="relative rounded-full p-2 text-[#5c736a] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
              >
                <ShoppingBag aria-hidden="true" className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#0f6b4d] px-1 text-[10px] font-bold text-white shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Link>
            </nav>

            {/* Desktop right cluster */}
            <div className="hidden items-center gap-2 lg:flex xl:gap-3">
              {/* Language switcher */}
              <div
                className="flex items-center rounded-full border border-[#cfe8db] bg-[#e8f5ef]/60 p-0.5 text-[12px] font-semibold"
                role="group"
                aria-label="Language"
              >
                <button
                  type="button"
                  onClick={() => setLang('EN')}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    lang === 'EN'
                      ? 'bg-white text-[#0f6b4d] shadow-sm'
                      : 'text-[#5c736a] hover:text-[#0f6b4d]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('BN')}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    lang === 'BN'
                      ? 'bg-white text-[#0f6b4d] shadow-sm'
                      : 'text-[#5c736a] hover:text-[#0f6b4d]'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              {user || student ? (
                <div className="group relative">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    className="flex items-center gap-2 rounded-full border border-[#cfe8db] bg-[#e8f5ef]/50 p-1 pr-3 transition-all hover:bg-[#e8f5ef]"
                  >
                    <Image
                      src={userProfilePhoto}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full object-cover ring-2 ring-[#0f6b4d]/20"
                    />
                    <span className="max-w-20 truncate text-sm font-semibold text-[#1a3d32] capitalize">
                      {userDisplayName}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 text-[#5c736a] transition-transform duration-300 group-hover:rotate-180"
                    />
                  </button>

                  {/* Profile dropdown – same hover bridge technique */}
                  <div className="invisible absolute top-full right-0 z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="w-56 origin-top-right rounded-xl border border-[#cfe8db] bg-white p-1.5 shadow-xl">
                      <div className="mb-1 rounded-t-lg border-b border-slate-100 bg-[#e8f5ef]/50 px-3 py-2.5">
                        <p className="text-[10px] font-bold tracking-wider text-[#5c736a] uppercase">
                          Signed in as
                        </p>
                        <p className="mt-0.5 truncate text-sm font-bold text-[#1a3d32] capitalize">
                          {userDisplayName}
                        </p>
                        <span className="mt-1.5 inline-block rounded-md border border-[#cfe8db] bg-white px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#0f6b4d] uppercase">
                          {userRoleBadge}
                        </span>
                      </div>
                      <Link
                        href={dashboardPath}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#1a3d32] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg bg-rose-50 px-3 py-2.5 text-left text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <DesktopDropdown label="Login" isActivePath={isLoginActive}>
                  <DropdownLink
                    to="/student-login"
                    icon={UserCheck}
                    label="Student Login"
                  />
                  <DropdownLink to="/login" icon={LogIn} label="User Login" />
                </DesktopDropdown>
              )}

              <DesktopDropdown label="Enroll now" isActivePath={isApplyActive}>
                <DropdownLink
                  to="/admission"
                  icon={Users}
                  label="Enroll in Batch"
                />
                <DropdownLink
                  to="/courses"
                  icon={BookOpen}
                  label="Enroll in Course"
                />
              </DesktopDropdown>
            </div>

            {/* ── Mobile top actions ── */}
            <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
              {user?.userType === 'admin' && (
                <Link
                  href="/notifications"
                  aria-label="Notifications"
                  className="relative rounded-full p-1.5 text-[#5c736a] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                >
                  <Bell
                    aria-hidden="true"
                    className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                  />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full border-[1.5px] border-white bg-[#0f6b4d] px-0.5 text-[9px] font-bold text-white shadow-sm">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              )}

              {user || student ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={toggleMobileProfile}
                    aria-label="Open account menu"
                    aria-expanded={isMobileProfileOpen}
                    className="relative z-50 flex items-center gap-1.5 rounded-full border border-[#cfe8db] bg-[#e8f5ef]/70 p-1 pr-2.5 transition-all active:scale-95"
                  >
                    <Image
                      src={userProfilePhoto}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full border-2 border-white object-cover"
                    />
                    {userDisplayName && (
                      <span className="max-w-[72px] truncate text-xs font-semibold text-[#1a3d32] capitalize">
                        {userDisplayName.split(' ')[0]}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {isMobileProfileOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setIsMobileProfileOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute top-full right-0 z-50 mt-2 w-52 origin-top-right rounded-xl border border-[#cfe8db] bg-white p-1.5 shadow-xl"
                        >
                          <Link
                            href={dashboardPath}
                            onClick={() => setIsMobileProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#1a3d32] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                          >
                            <LayoutDashboard className="h-4 w-4" />
                            Dashboard
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setIsMobileProfileOpen(false);
                              handleLogout();
                            }}
                            className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg bg-rose-50 px-3 py-2.5 text-left text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                          >
                            <LogOut className="h-4 w-4" />
                            Sign Out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="relative">
                  <button
                    type="button"
                    onClick={toggleMobileProfile}
                    aria-label="Open login menu"
                    aria-expanded={isMobileProfileOpen}
                    className="flex items-center gap-1 rounded-full border border-[#cfe8db] bg-[#e8f5ef]/70 px-2.5 py-1.5 text-xs font-semibold text-[#0f6b4d] transition-all active:scale-95"
                  >
                    Login
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isMobileProfileOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isMobileProfileOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setIsMobileProfileOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute top-full right-0 z-50 mt-2 w-48 origin-top-right rounded-xl border border-[#cfe8db] bg-white p-1.5 shadow-xl"
                        >
                          <Link
                            href="/student-login"
                            onClick={() => setIsMobileProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#1a3d32] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                          >
                            <UserCheck className="h-4 w-4 text-[#0f6b4d]" />
                            Student Login
                          </Link>
                          <Link
                            href="/login"
                            onClick={() => setIsMobileProfileOpen(false)}
                            className="mt-0.5 flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#1a3d32] transition-colors hover:bg-[#e8f5ef] hover:text-[#0f6b4d]"
                          >
                            <LogIn className="h-4 w-4 text-[#0f6b4d]" />
                            User Login
                          </Link>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ════════════════════════ MOBILE BOTTOM NAV ════════════════════════ */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-40 flex h-[60px] items-center justify-around border-t border-[#e8eee8] bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_-10px_rgba(15,107,77,0.08)] backdrop-blur-xl sm:h-16 lg:hidden"
        aria-label="Mobile primary"
      >
        <BottomTab
          to="/"
          icon={Home}
          label="Home"
          isActive={currentPath === '/'}
        />
        <BottomTab
          to="/stationary"
          icon={Library}
          label="Library"
          isActive={currentPath === '/stationary'}
        />

        <Link
          href="/cart"
          aria-label={cartCount > 0 ? `Cart, ${cartCount} items` : 'Cart'}
          className="flex h-full w-full flex-col items-center justify-center gap-0.5"
        >
          <div
            className={`relative rounded-full p-1.5 transition-all duration-300 ${
              currentPath === '/cart' ? 'bg-[#e8f5ef]' : ''
            }`}
          >
            <ShoppingBag
              aria-hidden="true"
              className={`h-5 w-5 transition-colors duration-300 ${
                currentPath === '/cart' ? 'text-[#0f6b4d]' : 'text-[#5c736a]'
              }`}
            />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0f6b4d] px-0.5 text-[9px] font-bold text-white shadow-sm ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] font-medium transition-colors duration-300 ${
              currentPath === '/cart'
                ? 'font-semibold text-[#0f6b4d]'
                : 'text-[#5c736a]'
            }`}
          >
            Cart
          </span>
        </Link>

        <BottomTab
          icon={Menu}
          label="Menu"
          isActive={isMenuOpen}
          onClick={toggleMenu}
        />
      </nav>

      {/* ════════════════════════ MOBILE MENU SHEET ════════════════════════ */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              key="menu-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 bottom-0 left-0 z-50 flex max-h-[88vh] flex-col rounded-t-2xl border-t border-[#e8eee8] bg-white shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
            >
              <div className="mx-auto my-3 h-1.5 w-10 shrink-0 rounded-full bg-slate-200" />

              <div className="flex items-center justify-between border-b border-[#e8eee8] px-5 pb-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[#0f6b4d]">
                    <Image
                      src="/images/logo/rpr-logo.png"
                      alt=""
                      width={36}
                      height={36}
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                  <h2 className="text-base font-bold tracking-tight text-[#0f6b4d]">
                    RPR DUET Admission Care
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full bg-[#e8f5ef] p-2 text-[#0f6b4d] transition-colors hover:bg-[#cfe8db] active:scale-95"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              {(user || student) && (
                <div className="border-b border-[#e8eee8] bg-linear-to-r from-[#e8f5ef] to-white px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={userProfilePhoto}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-md"
                    />
                    <div className="flex min-w-0 flex-col">
                      <h3 className="truncate text-[15px] leading-tight font-bold text-[#1a3d32] capitalize">
                        {userDisplayName}
                      </h3>
                      <p className="mt-0.5 text-[12px] font-medium text-[#5c736a]">
                        {userPhone}
                      </p>
                      <span className="mt-1.5 inline-block w-max rounded-md border border-[#cfe8db] bg-white px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#0f6b4d] uppercase">
                        {userRoleBadge}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex-1 space-y-1.5 overflow-y-auto px-4 py-4 pb-10 sm:px-5">
                {/* Language */}
                <div className="mb-2 flex items-center justify-between rounded-xl border border-[#cfe8db] bg-[#e8f5ef]/50 px-3 py-2">
                  <span className="text-sm font-medium text-[#1a3d32]">
                    Language
                  </span>
                  <div className="flex rounded-full border border-[#cfe8db] bg-white p-0.5 text-[12px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setLang('EN')}
                      className={`rounded-full px-2.5 py-1 ${
                        lang === 'EN'
                          ? 'bg-[#0f6b4d] text-white'
                          : 'text-[#5c736a]'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('BN')}
                      className={`rounded-full px-2.5 py-1 ${
                        lang === 'BN'
                          ? 'bg-[#0f6b4d] text-white'
                          : 'text-[#5c736a]'
                      }`}
                    >
                      বাংলা
                    </button>
                  </div>
                </div>

                {/* Check Status accordion */}
                <div className="overflow-hidden rounded-xl border border-[#cfe8db] bg-[#e8f5ef]/40">
                  <button
                    type="button"
                    onClick={toggleStatus}
                    aria-expanded={openStatus}
                    className="flex w-full items-center justify-between p-3.5 text-[15px] font-medium text-[#1a3d32]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8db] bg-white shadow-sm">
                        <ActivitySquare className="h-[18px] w-[18px] text-[#0f6b4d]" />
                      </div>
                      <span>Check Status</span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#5c736a] transition-transform duration-300 ${
                        openStatus ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {openStatus && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-0.5 overflow-hidden px-3.5 pb-3"
                      >
                        <Link
                          href="/login/status"
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg py-2.5 pl-12 text-sm font-medium text-[#1a3d32] transition-colors hover:text-[#0f6b4d]"
                        >
                          <UserRound className="h-4 w-4" />
                          User Status
                        </Link>
                        <Link
                          href="/track-student"
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg py-2.5 pl-12 text-sm font-medium text-[#1a3d32] transition-colors hover:text-[#0f6b4d]"
                        >
                          <Users className="h-4 w-4" />
                          Student Status
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <DrawerLink
                  to="/courses"
                  icon={Book}
                  label="Courses"
                  onClick={() => setIsMenuOpen(false)}
                />
                <DrawerLink
                  to="/stationary"
                  icon={Library}
                  label="Book Library"
                  onClick={() => setIsMenuOpen(false)}
                />
                <DrawerLink
                  to="/admission"
                  icon={School2}
                  label="Admission"
                  onClick={() => setIsMenuOpen(false)}
                />
                <DrawerLink
                  to="/track/order"
                  icon={Truck}
                  label="Track Order"
                  onClick={() => setIsMenuOpen(false)}
                />

                {/* Academics accordion */}
                <div className="mt-1 overflow-hidden rounded-xl border border-[#cfe8db] bg-[#e8f5ef]/40">
                  <button
                    type="button"
                    onClick={toggleAcademics}
                    aria-expanded={openAcademics}
                    className="flex w-full items-center justify-between p-3.5 text-[15px] font-medium text-[#1a3d32]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#cfe8db] bg-white shadow-sm">
                        <GraduationCap className="h-[18px] w-[18px] text-[#0f6b4d]" />
                      </div>
                      <span>Academics</span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#5c736a] transition-transform duration-300 ${
                        openAcademics ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {openAcademics && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-0.5 overflow-hidden px-3.5 pb-3"
                      >
                        <Link
                          href="/results"
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-lg py-2.5 pl-12 text-sm font-medium text-[#1a3d32] transition-colors hover:text-[#0f6b4d]"
                        >
                          Result Archive
                        </Link>
                        <Link
                          href="/solutions"
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-lg py-2.5 pl-12 text-sm font-medium text-[#1a3d32] transition-colors hover:text-[#0f6b4d]"
                        >
                          Solution Archive
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom actions */}
                <div className="mt-3 space-y-3 border-t border-[#e8eee8] pt-5">
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/admission"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-center rounded-xl bg-[#0f6b4d] p-3 text-sm font-bold text-white shadow-md shadow-[#0f6b4d]/20"
                    >
                      Join Batch
                    </Link>
                    <Link
                      href="/courses"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-center rounded-xl border border-[#cfe8db] bg-[#e8f5ef] p-3 text-sm font-bold text-[#0f6b4d]"
                    >
                      Enroll Course
                    </Link>
                  </div>

                  {user || student ? (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-100 bg-rose-50 p-3.5 text-[15px] font-bold text-rose-600 transition-all hover:bg-rose-100 active:scale-[0.98]"
                    >
                      <LogOut className="h-5 w-5" />
                      Secure Sign Out
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href="/student-login"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-center rounded-xl border border-[#cfe8db] bg-[#e8f5ef] p-3 text-sm font-bold text-[#0f6b4d] shadow-sm"
                      >
                        Student Login
                      </Link>
                      <Link
                        href="/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-center rounded-xl bg-[#0f6b4d] p-3 text-sm font-bold text-white shadow-md shadow-[#0f6b4d]/20"
                      >
                        User Login
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
