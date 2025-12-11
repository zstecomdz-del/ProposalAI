import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-tight">
              Proposal<span className="text-accent">AI</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/pricing"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm"
            >
              Pricing
            </Link>
            <a
              href="#"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-text-secondary hover:text-white transition-colors duration-300 text-sm"
            >
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} ProposalAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
