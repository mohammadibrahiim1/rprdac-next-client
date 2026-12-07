'use client';

import { ArrowRight, Clock3 } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { getAdmissionSessionLabel } from '@/constants/admission-session';

export type Language = 'en' | 'bn';

export interface NavbarHeaderProps {
  language?: Language;
  onLanguageChange?: (language: Language) => void;
}

const headerCopy: Record<
  Language,
  {
    announcement: string;
    explore: string;
    languageGroupLabel: string;
    switchToBn: string;
    switchToEn: string;
  }
> = {
  en: {
    announcement: 'The next chapter of your engineering journey starts here.',
    explore: 'Explore admissions',
    languageGroupLabel: 'Choose language',
    switchToBn: 'Switch to Bangla',
    switchToEn: 'Switch to English',
  },
  bn: {
    announcement: 'আপনার প্রকৌশলযাত্রার নতুন অধ্যায় শুরু হোক এখান থেকেই।',
    explore: 'ভর্তির তথ্য দেখুন',
    languageGroupLabel: 'ভাষা নির্বাচন করুন',
    switchToBn: 'বাংলায় পরিবর্তন করুন',
    switchToEn: 'ইংরেজিতে পরিবর্তন করুন',
  },
};

export function NavbarHeader({
  language = 'en',
  onLanguageChange,
}: NavbarHeaderProps): React.JSX.Element {
  const activeLang: Language = language ?? 'en';
  const copy = headerCopy[activeLang] ?? headerCopy.en;

  const admissionText = useMemo(
    () => getAdmissionSessionLabel(activeLang),
    [activeLang],
  );

  const handleSelectLanguage = (nextLang: Language): void => {
    onLanguageChange?.(nextLang);
  };

  return (
    <div className="border-b border-emerald-400/20 bg-[#0f5c4d] text-white">
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-2 px-3 sm:px-8">
        {/* Left: Dynamic Admission Session */}
        <span className="font-ui inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold tracking-[0.11em] text-[#d5f7e6] sm:gap-2 sm:text-[11px]">
          <Clock3
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[#8ff0c3]"
          />
          <span>{admissionText}</span>
        </span>

        {/* Center: Announcement Text */}
        <span className="font-ui hidden flex-1 truncate text-center text-[11px] font-medium text-white/95 md:block">
          {copy.announcement}
        </span>

        {/* Right: Explore Admissions + Responsive Language Switcher */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="font-ui h-6 gap-1 px-1.5 text-[11px] font-semibold text-white hover:bg-white/10 hover:text-[#d5f7e6] sm:gap-1.5"
          >
            <Link href="/admission">
              <span>{copy.explore}</span>
              <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
            </Link>
          </Button>

          {/* Desktop/Tablet EN | বাংলা Switcher */}
          <div
            role="group"
            aria-label={copy.languageGroupLabel}
            className="hidden items-center rounded-md border border-white/25 bg-[#0a4439] p-0.5 sm:flex"
          >
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={activeLang === 'en'}
              onClick={() => handleSelectLanguage('en')}
              className={`font-en h-5 cursor-pointer rounded px-2 py-0 text-[10px] font-bold transition ${
                activeLang === 'en'
                  ? 'bg-white text-[#0b493d] shadow-2xs hover:bg-white hover:text-[#0b493d]'
                  : 'text-[#e3f7ec] hover:bg-white/10 hover:text-white'
              }`}
            >
              EN
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={activeLang === 'bn'}
              onClick={() => handleSelectLanguage('bn')}
              className={`font-ui h-5 cursor-pointer rounded px-2 py-0 text-[10px] font-bold transition ${
                activeLang === 'bn'
                  ? 'bg-white text-[#0b493d] shadow-2xs hover:bg-white hover:text-[#0b493d]'
                  : 'text-[#e3f7ec] hover:bg-white/10 hover:text-white'
              }`}
            >
              বাংলা
            </Button>
          </div>

          {/* Mobile Compact Language Button */}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-label={activeLang === 'en' ? copy.switchToBn : copy.switchToEn}
            aria-pressed={activeLang === 'bn'}
            onClick={() =>
              handleSelectLanguage(activeLang === 'en' ? 'bn' : 'en')
            }
            className="font-ui inline-flex h-5 cursor-pointer items-center justify-center rounded bg-white px-2 py-0 text-[10px] font-bold text-[#0b493d] shadow-2xs transition hover:bg-[#e6f7ee] active:scale-95 sm:hidden"
          >
            {activeLang === 'en' ? 'EN' : 'বাংলা'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NavbarHeader;
