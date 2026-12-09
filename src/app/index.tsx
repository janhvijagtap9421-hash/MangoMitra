import { Redirect } from 'expo-router';
import { useApp } from '@/context/AppContext';

/** Entry: first launch → language selection, afterwards → Home */
export default function Index() {
  const { language } = useApp();
  return <Redirect href={language ? '/home' : '/onboarding'} />;
}
