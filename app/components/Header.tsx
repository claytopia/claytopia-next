import Link from 'next/link';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';
import { navItems } from '../config/navigation';
import { AuthButton } from './AuthButton';
import { createClient } from '@/lib/supabase/server';

export async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const isLoggedIn = !!user

  let isAdmin = false
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()
    isAdmin = profile?.role === 'admin'
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-10">
          {/* Logo */}
          <Link href="/" className="md:order-last shrink-0 font-serif text-2xl tracking-tight text-foreground hover:text-primary transition-colors">
            Claytopia
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
            {isLoggedIn && (
              <Link href="/members"
                className="text-[15px] font-medium text-foreground hover:text-primary transition-colors">
                Members
              </Link>
            )}
            {isAdmin && (
              <>
                <Link href="/admin/sessions"
                  className="text-[15px] font-medium text-foreground hover:text-primary transition-colors">
                  Sessions verwalten
                </Link>
                <Link href="/admin/members"
                  className="text-[15px] font-medium text-foreground hover:text-primary transition-colors">
                  Mitglieder verwalten
                </Link>
              </>
            )}
            <AuthButton isLoggedIn={isLoggedIn} />
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <MobileMenu isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
          </div>
        </div>
      </Container>
    </header>
  );
}
