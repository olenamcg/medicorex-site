// Studio gets its own layout so it renders full-screen without site Navbar/Footer.
// The root layout's html/body still wraps it — that's fine; NextStudio scopes its own styles.
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
