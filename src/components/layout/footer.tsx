import { Facebook, Instagram, Github, Mail, Phone } from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
  { icon: Phone, href: '#', label: 'WhatsApp' },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="mb-6 text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Muhammad Suleiman
        </h2>
        <div className="mb-6 flex justify-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="text-muted-foreground transition-colors hover:text-accent-foreground"
            >
              <social.icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground/60">
          © {new Date().getFullYear()} Muhammad Suleiman. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
