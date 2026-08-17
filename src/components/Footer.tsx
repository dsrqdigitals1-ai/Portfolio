export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-display font-bold tracking-tighter">
          DSRQ<span className="text-accent-purple">.</span>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>

        <div className="text-sm text-white/20 font-medium">
          © 2024 DSRQ DIGITALS. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
