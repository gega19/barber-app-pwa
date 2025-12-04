import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to main app or login based on auth state
  redirect('/home');
}

