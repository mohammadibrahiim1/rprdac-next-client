'use client';

import type { Variants } from 'framer-motion';
import { motion } from 'framer-motion';
import {
  Clock,
  Facebook,
  Mail,
  MapPin,
  Phone,
  Users,
  Youtube,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { visitorService } from '@/features/visitor/services/visitor.service';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1822.1731739831218!2d90.41617556094813!3d24.018848730973097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755dbe96a8b80a7%3A0x80d52bb4e3c1cb0d!2sMA%20Samad%20villa!5e0!3m2!1sen!2sbd!4v1733416021943!5m2!1sen!2sbd';

const QUICK_LINKS = [
  { label: 'আমাদের সম্পর্কে', href: '/about' },
  { label: 'ভর্তি কার্যক্রম', href: '/admissions' },
  { label: 'পরীক্ষা ও ফলাফল', href: '/results' },
  { label: 'ব্যবহারের শর্তাবলী', href: '/terms' },
  { label: 'প্রাইভেসি পলিসি', href: '/privacy' },
] as const;

const SOCIAL_LINKS = [
  {
    icon: Facebook,
    url: 'https://www.facebook.com/rprgroup2013',
    label: 'Facebook',
    hoverClass:
      'hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700',
  },
  {
    icon: Youtube,
    url: 'https://www.youtube.com/@RPRGroup',
    label: 'YouTube',
    hoverClass: 'hover:border-amber-600 hover:bg-amber-50 hover:text-amber-700',
  },
] as const;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
};

const staggerVariants: Variants = {
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

function getOrCreateVisitorSessionId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    let sessionId = window.localStorage.getItem('visitorSessionId');
    if (!sessionId) {
      sessionId =
        typeof window.crypto?.randomUUID === 'function'
          ? window.crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
      window.localStorage.setItem('visitorSessionId', sessionId);
    }
    return sessionId;
  } catch {
    return null;
  }
}

export function Footer(): React.JSX.Element {
  const currentYear = new Date().getFullYear();

  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [visitorError, setVisitorError] = useState<string | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapObserverRef = useRef<IntersectionObserver | null>(null);
  const visitorRequestRef = useRef(false);

  useEffect(() => {
    if (visitorRequestRef.current) return;
    visitorRequestRef.current = true;

    let active = true;

    const syncVisitorCount = async (): Promise<void> => {
      try {
        const sessionId = getOrCreateVisitorSessionId();
        if (sessionId) {
          const incRes = await visitorService.incrementVisitCount(sessionId);
          if (active && typeof incRes?.count === 'number') {
            setVisitorCount(incRes.count);
          }
        }

        const countRes = await visitorService.getVisitCount();
        if (active && typeof countRes?.count === 'number') {
          setVisitorCount(countRes.count);
          setVisitorError(null);
        }
      } catch (err: unknown) {
        if (!active) return;
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'ভিজিটর সংখ্যা আপডেট করা যায়নি।';
        setVisitorError(message);
        visitorRequestRef.current = false;
      }
    };

    void syncVisitorCount();

    return () => {
      active = false;
    };
  }, []);

  const setMapContainerRef = (node: HTMLDivElement | null) => {
    if (mapObserverRef.current) {
      mapObserverRef.current.disconnect();
      mapObserverRef.current = null;
    }

    if (!node || shouldLoadMap) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
          mapObserverRef.current = null;
        }
      },
      {
        root: null,
        rootMargin: '300px',
        threshold: 0,
      },
    );

    observer.observe(node);
    mapObserverRef.current = observer;
  };

  useEffect(() => {
    return () => {
      mapObserverRef.current?.disconnect();
    };
  }, []);

  const formattedVisitorCount =
    typeof visitorCount === 'number'
      ? visitorCount.toLocaleString('en-US')
      : '12,345';

  return (
    <footer className="w-full border-t border-emerald-200/80 bg-linear-to-b from-slate-50/60 via-white to-emerald-50/35 text-slate-800">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, amount: 'some' }}
        className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-14"
      >
        <motion.div
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
        >
          {/* Column 1: Brand, Tagline, Social & Visitor Counter */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 sm:col-span-2 lg:col-span-4"
          >
            <div className="flex items-center gap-1.5">
              <div className="flex shrink-0 items-center justify-center bg-white">
                <Image
                  src="/images/logo/rpr-logo.png"
                  alt="RPR DUET Admission Care Logo"
                  width={54}
                  height={54}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="font-en truncate text-base font-bold tracking-tight text-slate-950 sm:text-lg">
                  RPR DUET Admission Care
                </p>
                <p className="text-sm font-semibold text-emerald-700">
                  গড়ছি আগামীর দক্ষ প্রকৌশলী
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              সুশৃঙ্খল একাডেমিক দিকনির্দেশনা, নিয়মিত পরীক্ষা এবং নির্ভরযোগ্য DUET ভর্তি
              সহায়তার মাধ্যমে আগামীর দক্ষ প্রকৌশলী গড়ে তোলাই আমাদের মূল লক্ষ্য।
            </p>

            {/* Social + Visitor Counter Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.div
                      key={social.label}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Button
                        asChild
                        variant="outline"
                        size="icon"
                        className={`h-9 w-9 rounded-full border-slate-300/90 bg-white text-slate-700 shadow-2xs transition-colors ${social.hoverClass}`}
                      >
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                        >
                          <IconComponent className="h-4 w-4" />
                        </a>
                      </Button>
                    </motion.div>
                  );
                })}
              </div>

              <Card className="w-fit border-amber-300/80 bg-linear-to-r from-emerald-50 via-white to-amber-50/90 py-0 shadow-2xs">
                <CardContent className="flex items-center gap-2.5 px-3.5 py-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-en text-[11px] font-semibold tracking-wide text-slate-600 uppercase">
                      Total Visitors
                    </p>
                    <p className="font-en text-sm font-extrabold text-amber-800 tabular-nums sm:text-base">
                      {formattedVisitorCount}
                    </p>
                    {visitorError ? (
                      <p className="sr-only">{visitorError}</p>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:col-span-2"
          >
            <div>
              <h3 className="text-base font-bold text-slate-950">লিংক</h3>
              <span className="mt-1.5 block h-1 w-7 rounded-full bg-emerald-600" />
            </div>

            <ul className="space-y-2.5 text-sm font-medium sm:text-[15px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-slate-700 transition-colors hover:text-emerald-700 hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Campus & Office Info */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:col-span-3"
          >
            <div>
              <h3 className="text-base font-bold text-slate-950">
                ক্যাম্পাস ও অফিস তথ্য
              </h3>
              <span className="mt-1.5 block h-1 w-7 rounded-full bg-amber-500" />
            </div>

            <div className="space-y-3.5 text-sm text-slate-700 sm:text-[15px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <p className="leading-relaxed font-medium text-slate-800">
                  এম. এ. সামাদ ভিলা, ডুয়েট ক্যাম্পাসের সামনে, গাজীপুর, বাংলাদেশ।
                </p>
              </div>

              <Card className="border-emerald-200/80 bg-emerald-50/60 py-0 shadow-none">
                <CardContent className="space-y-2 p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                    <Clock className="h-4 w-4 shrink-0 text-amber-700" />
                    <span>অফিস সময়সূচি</span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-en font-medium text-slate-800 tabular-nums">
                      <span className="font-semibold text-emerald-800">
                        রবি – বৃহস্পতি:
                      </span>{' '}
                      9:00 AM – 12:30 PM | 2:00 PM – 10:30 PM
                    </p>
                    <p className="font-en font-medium text-slate-800 tabular-nums">
                      <span className="font-semibold text-emerald-800">
                        শুক্রবার:
                      </span>{' '}
                      8:45 AM – 12:00 PM | 2:00 PM – 10:30 PM
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Column 4: Contact & Lazy Map */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:col-span-3"
          >
            <div>
              <h3 className="text-base font-bold text-slate-950">যোগাযোগ</h3>
              <span className="mt-1.5 block h-1 w-7 rounded-full bg-emerald-600" />
            </div>

            <div className="space-y-2.5 text-sm text-slate-700 sm:text-[15px]">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <div className="font-en flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-slate-800 tabular-nums">
                  <a
                    href="tel:+8801742590128"
                    className="transition-colors hover:text-emerald-700 hover:underline"
                  >
                    +880 1742-590128
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href="tel:+8801901852989"
                    className="transition-colors hover:text-amber-700 hover:underline"
                  >
                    +880 1901-852989
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-700" />
                <a
                  href="mailto:rpr.group2013@gmail.com"
                  className="font-en font-medium break-all text-slate-800 transition-colors hover:text-emerald-700 hover:underline"
                >
                  rpr.group2013@gmail.com
                </a>
              </div>

              <div
                ref={setMapContainerRef}
                className="mt-3 h-40 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100/80 shadow-2xs transition-colors hover:border-emerald-400 sm:h-44"
              >
                {shouldLoadMap ? (
                  <iframe
                    src={MAP_EMBED_URL}
                    title="RPRDAC Campus Location Map"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-emerald-50/40 px-3 text-center">
                    <MapPin className="h-4 w-4 text-emerald-700" />
                    <span className="font-en text-xs font-medium text-slate-600">
                      Loading campus map...
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <Separator className="mt-10 bg-slate-200/80" />
        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-center text-xs text-slate-600 sm:flex-row sm:text-sm">
          <p className="font-en font-medium">
            © <span className="tabular-nums">{currentYear}</span> RPR DUET
            Admission Care. All rights reserved.
          </p>
          <p className="font-en text-slate-500">
            Gazipur Campus • DUET Engineering Admission Support
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;
