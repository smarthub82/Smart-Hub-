import { Facebook, Instagram, Github, Mail, Phone } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/smarthub_ecom?igsh=bDg3cnh5ZWk2ZzE2', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: 'mailto:info@smarthub.com', label: 'Email' },
  { icon: Phone, href: 'https://wa.me/message/WQAO2ZDXQ2MWO1', label: 'WhatsApp' },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="mb-6 text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          SMART HUB
        </h2>
        <div className="mb-6 flex justify-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-accent-foreground"
            >
              <social.icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground/60">
          © {new Date().getFullYear()} SMART HUB. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
