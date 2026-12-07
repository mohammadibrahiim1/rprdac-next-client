// import { GraduationCap } from 'lucide-react';
// import {
//   FORGOT_STEPS,
//   getActiveStepIndex,
//   STAGE_CONTENT,
//   type AuthStage,
// } from './auth-stages';
// import { PhoneMockup } from './phone-mockup';
// import { cn } from '@/lib/utils';

// type AuthShowcaseProps = {
//   stage: AuthStage;
// };

// export function AuthShowcase({ stage }: AuthShowcaseProps) {
//   const content = STAGE_CONTENT[stage];
//   const showProgress = stage !== 'login';

//   return (
//     <aside className="bg-primary text-primary-foreground flex flex-col gap-8 px-6 py-8 sm:px-10 lg:justify-between lg:gap-10 lg:px-14 lg:py-16">
//       <div className="flex items-center gap-3">
//         <span className="flex size-10 items-center justify-center rounded-xl bg-white/15">
//           <GraduationCap aria-hidden="true" className="size-5" />
//         </span>
//         <span className="text-lg font-semibold tracking-tight">RPDAC</span>
//       </div>

//       <div
//         key={stage}
//         className="animate-in fade-in-0 slide-in-from-left-4 max-w-md space-y-3 duration-500 motion-reduce:animate-none lg:space-y-4"
//       >
//         <p className="text-mint text-sm font-semibold">{content.eyebrow}</p>
//         <h2 className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
//           {content.title}
//         </h2>
//         <p className="text-primary-foreground/85 text-sm leading-6 text-pretty sm:text-base sm:leading-7">
//           {content.description}
//         </p>
//       </div>

//       {showProgress && (
//         <ForgotProgress activeStep={getActiveStepIndex(stage)} />
//       )}

//       <div className="hidden md:block">
//         <PhoneMockup stage={stage} />
//       </div>
//     </aside>
//   );
// }

// type ForgotProgressProps = {
//   activeStep: number;
// };

// function ForgotProgress({ activeStep }: ForgotProgressProps) {
//   return (
//     <ol aria-label="পাসওয়ার্ড পরিবর্তনের ধাপ" className="grid grid-cols-3 gap-3">
//       {FORGOT_STEPS?.map((step, index) => {
//         const isDone = index < activeStep;
//         const isCurrent = index === activeStep;

//         return (
//           <li
//             key={step.stage}
//             aria-current={isCurrent ? 'step' : undefined}
//             className="space-y-2"
//           >
//             <span
//               className={cn(
//                 'block h-1.5 rounded-full transition-colors duration-500',
//                 isDone || isCurrent ? 'bg-mint' : 'bg-white/20',
//               )}
//             />
//             <span
//               className={cn(
//                 'text-sm',
//                 isCurrent
//                   ? 'text-primary-foreground font-semibold'
//                   : 'text-primary-foreground/70',
//               )}
//             >
//               {step.label}
//             </span>
//           </li>
//         );
//       })}
//     </ol>
//   );
// }

'use client';

import type { AuthStage } from './auth-stages';
import { AuthStageAnimation } from './auth-stage-animation';

type AuthShowcaseProps = {
  stage: AuthStage;
};

export function AuthShowcase({ stage }: AuthShowcaseProps) {
  return (
    <aside className="border-border/60 bg-muted/30 flex items-center justify-center border-b px-5 py-8 sm:px-8 lg:border-r lg:border-b-0 lg:px-10 lg:py-12">
      <AuthStageAnimation stage={stage} />
    </aside>
  );
}
