function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-primary-fixed/30 shadow-[0_-4px_20px_rgba(0,228,121,0.1)] py-md mt-xl">
      <div className="flex flex-col md:flex-row justify-between items-center px-lg max-w-container-max mx-auto">
        <div className="font-label-caps text-label-caps text-primary-fixed">
          Q_PM_TERMINAL
        </div>
        <div className="font-code-snippet text-code-snippet text-on-surface-variant mt-sm md:mt-0">
          © 2026 QIANDI&apos;S PERSONAL WEBSITE. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-md mt-sm md:mt-0 font-code-snippet text-on-surface-variant">
          <a className="hover:text-primary-fixed transition-colors" href="#">
            GitHub
          </a>
          <a className="hover:text-primary-fixed transition-colors" href="#">
            LinkedIn
          </a>
          <a className="hover:text-primary-fixed transition-colors" href="#">
            WeChat
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
