import { redirect } from 'next/navigation'

export default function HomePage() {
  // Redirect to siswa dashboard by default
  redirect('/siswa')
}