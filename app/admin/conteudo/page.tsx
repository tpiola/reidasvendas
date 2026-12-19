import type { Metadata } from 'next';
import AdminConteudo from '@/components/content/AdminConteudo';
import '@/styles/conteudo.css';

export const metadata: Metadata = {
  title: 'Admin · Conteúdo e distribuição',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function Page() {
  const devSemAuth =
    process.env.NODE_ENV !== 'production' &&
    !(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD);
  return <AdminConteudo devSemAuth={devSemAuth} />;
}
