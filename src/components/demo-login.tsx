import { cookies } from 'next/headers';
import { joinDemo } from '@/app/auth-actions';
export default async function DemoLogin() {
  const uk = (await cookies()).get('locale')?.value === 'uk';
  return (
    <form action={joinDemo} style={{ margin: '3rem auto', maxWidth: 420 }}>
      <h1>{uk ? 'Спробувати форум' : 'Explore the forum'}</h1>
      <p>
        {uk
          ? 'Тимчасовий гостьовий профіль. Електронна пошта й пароль не потрібні.'
          : 'Use a temporary guest profile. No email or password required.'}
      </p>
      <button className="btn btn-primary" type="submit">
        {uk ? 'Увійти як гість' : 'Continue as guest'}
      </button>
    </form>
  );
}
