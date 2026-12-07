import Footer from '@/components/layout/footer';
import Nav from '@/components/layout/nav';
import { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <Nav />
      <div className="pt-25 sm:pt-27">{children}</div>
      <Footer />
    </>
  );
}
