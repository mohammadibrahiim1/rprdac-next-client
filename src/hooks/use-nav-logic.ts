'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useNotifications } from '@/features/notifications/hooks/use-notifications';
import {
  useCurrentStudent,
  useStudentAuthMutations,
} from '@/features/student-auth/hooks/use-student-auth';
import { apiRequest } from '@/lib/api/api-client';
import { BACKEND_API_URL } from '@/lib/api/api-config';
import { AUTH_ENDPOINTS } from '@/lib/api/endpoints';
import { toast } from 'sonner';
import {
  useAuthMutations,
  useCurrentUser,
} from '@/features/auth/hooks/useAuth';
import { requestForToken } from '@/firebase/firebase';

export interface UseNavLogicOptions {
  cartCount?: number;
}

const resolveMediaUrl = (path?: string): string => {
  if (!path) return '/default-avatar.png';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BACKEND_API_URL}${normalized}`;
};

export const useNavLogic = ({ cartCount = 0 }: UseNavLogicOptions = {}) => {
  const router = useRouter();
  const pathname = usePathname();

  // ── Menu states ──────────────────────────────────────────────────────────
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openAcademics, setOpenAcademics] = useState(false);
  const [openStatus, setOpenStatus] = useState(false);
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');

  const mobileUserMenuRef = useRef<HTMLDivElement | null>(null);

  // ── Auth ─────────────────────────────────────────────────────────────────
  const { data: user = null } = useCurrentUser(true);
  const { data: student = null } = useCurrentStudent(!user);

  const { logoutMutation } = useAuthMutations();
  const { studentLogoutMutation } = useStudentAuthMutations();

  const isLoggedIn = Boolean(user || student);

  // ── Notifications ────────────────────────────────────────────────────────
  const { data: notificationsRes } = useNotifications(
    { status: 'all', page: 1, limit: 10 },
    isLoggedIn,
  );

  const notifications = notificationsRes?.data ?? [];

  // Fixed: properly typed reduce (no more unknown)
  const unreadCount = (notifications as { read?: boolean }[]).reduce(
    (count: number, n) => (!n.read ? count + 1 : count),
    0,
  );

  // ── Derived values ───────────────────────────────────────────────────────
  const userProfilePhoto = user?.profilePicture
    ? resolveMediaUrl(user.profilePicture)
    : student?.photo
      ? resolveMediaUrl(student.photo)
      : '/default-avatar.png';

  const userDisplayName = user?.userName || student?.name || '';
  const userPhone = user?.phone || student?.phone || 'No Phone Info';

  const userRoleBadge = student
    ? 'Student'
    : user?.userType === 'admin'
      ? 'Admin'
      : user?.userType === 'teacher'
        ? 'Teacher'
        : user?.userType || 'User';

  const dashboardPath = student?._id
    ? `/student/dashboard/${student._id}`
    : user?.userType === 'admin'
      ? '/dashboard/admin'
      : user?.userType
        ? `/dashboard/user/${user.userType}`
        : '/login';

  // ── Active path helpers ──────────────────────────────────────────────────
  const currentPath = pathname || '/';
  const isStatusActive =
    currentPath === '/login/status' || currentPath === '/track-student';
  const isAcademicsActive =
    currentPath === '/results' || currentPath === '/solutions';
  const isLoginActive =
    currentPath === '/login' || currentPath === '/student-login';
  const isApplyActive =
    currentPath === '/courses' || currentPath === '/admission';

  // ── Body scroll lock (safe – only touches external system) ───────────────
  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const closeMenus = () => {
    setIsMenuOpen(false);
    setOpenAcademics(false);
    setOpenStatus(false);
    setIsMobileProfileOpen(false);
  };

  const handleLogout = async () => {
    try {
      if (!student && user) {
        const fcmToken = await requestForToken();
        if (fcmToken) {
          await apiRequest(AUTH_ENDPOINTS.removeFcmToken, {
            method: 'POST',
            body: {
              phone: user.phone,
              fcmToken,
            },
          });
        }
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message ? error.message : undefined;
      if (message) toast.error(message);
    } finally {
      closeMenus();
      if (student) {
        await studentLogoutMutation.mutateAsync().catch(() => undefined);
        router.push('/student-login');
      } else {
        await logoutMutation.mutateAsync().catch(() => undefined);
        router.push('/login');
      }
    }
  };

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const toggleAcademics = () => setOpenAcademics((prev) => !prev);
  const toggleStatus = () => setOpenStatus((prev) => !prev);
  const toggleMobileProfile = () => setIsMobileProfileOpen((prev) => !prev);

  return {
    // auth
    user,
    student,
    isLoggedIn,

    // counts
    cartCount,
    unreadCount,

    // profile
    userProfilePhoto,
    userDisplayName,
    userPhone,
    userRoleBadge,
    dashboardPath,

    // path helpers
    currentPath,
    isStatusActive,
    isAcademicsActive,
    isLoginActive,
    isApplyActive,

    // menu states
    isMenuOpen,
    setIsMenuOpen,
    openAcademics,
    openStatus,
    isMobileProfileOpen,
    setIsMobileProfileOpen,
    lang,
    setLang,

    // actions
    closeMenus,
    toggleMenu,
    toggleAcademics,
    toggleStatus,
    toggleMobileProfile,
    handleLogout,

    // refs
    mobileUserMenuRef,
    router,
  };
};
