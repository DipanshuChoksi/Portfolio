import { socialsArr } from "@/consts";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/60 py-10">
      <div className="site-container px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-label text-muted-foreground">
        <p>© {currentYear} Dipanshu Choksi</p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {socialsArr.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand transition-colors nav-link-underline"
            >
              {social.name}
            </a>
          ))}
          <a
            href="mailto:dipanshuchoksi@gmail.com"
            className="hover:text-brand transition-colors nav-link-underline"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
