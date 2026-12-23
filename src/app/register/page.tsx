import DemoLogin from '@/components/demo-login';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/session';
import AuthForm from '@/components/auth-form';
export default async function RegisterPage() {
  if (await currentUser()) redirect('/');
  if (process.env.PORTFOLIO_DEMO === 'true') return <DemoLogin />;
  return <AuthForm mode="register" />;
}
