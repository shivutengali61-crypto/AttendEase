import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AttendEase – Smart Student Attendance Management System',
  description:
    'A university-grade student attendance management dashboard with subject and attendance CRUD, automatic 75% eligibility calculation, multi-period reports with CSV export, interactive calendar, and persistent Local Storage.',
  openGraph: {
    title: 'AttendEase – Smart Student Attendance Management System',
    description:
      'Manage university class attendance, track subject-wise percentages, calculate classes needed for 75% eligibility, and export attendance reports.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AttendEase – Smart Student Attendance Management System',
    description:
      'Manage university class attendance, track subject-wise percentages, calculate classes needed for 75% eligibility, and export attendance reports.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100"
      >
        {children}
      </body>
    </html>
  );
}
