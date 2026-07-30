import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-9 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple font-display font-bold text-sm text-white">
            RM
          </span>
          <div>
            <p className="font-display font-semibold text-[14.5px]">Renato Malebo</p>
            <p className="text-muted text-[12.5px]">Full Stack Developer</p>
          </div>
        </div>

        <p className="text-muted text-[13px] text-center">
          © {year} Renato Malebo · Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/renatoalebo"
            aria-label="GitHub"
            className="grid place-items-center size-9 rounded-lg border border-white/10 text-[12px] font-semibold hover:border-accent-blue/50 transition-colors"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href="https://linkedin.com/in/renatoalebo"
            aria-label="LinkedIn"
            className="grid place-items-center size-9 rounded-lg border border-white/10 text-[12px] font-semibold hover:border-accent-blue/50 transition-colors"
          >
            <LinkedinIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
