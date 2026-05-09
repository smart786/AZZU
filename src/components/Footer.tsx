import Link from "next/link";
import { SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";

export default function Footer() {
  const instagramUrl = "https://www.instagram.com/clicks.by.azzu?igsh=MXVrZ3BvdjZ4cWN6Zw==";

  return (
    <footer className="py-32 md:py-60 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-16 text-center">
        <Link href="#home" className="flex flex-col items-center mb-24">
          <span className="text-5xl md:text-8xl font-bebas tracking-tighter text-white">MD. AZZARUDDIN</span>
          <span className="text-[10px] md:text-xs font-poppins tracking-[0.8em] text-accent font-bold uppercase">TINKU DIGITALS</span>
        </Link>
        
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-32">
          {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
            <Link 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="text-[10px] md:text-xs font-poppins font-bold tracking-[0.4em] uppercase text-white/20 hover:text-accent transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex justify-center gap-12 mb-32">
          <a href={instagramUrl} target="_blank" className="text-3xl text-white/10 hover:text-accent transition-all"><SiInstagram /></a>
          <a href="#" className="text-3xl text-white/10 hover:text-accent transition-all"><SiYoutube /></a>
          <a href="https://wa.me/917013260056" target="_blank" className="text-3xl text-white/10 hover:text-accent transition-all"><SiWhatsapp /></a>
        </div>

        <div className="pt-24 border-t border-white/5">
          <p className="text-[9px] font-poppins tracking-[0.5em] text-white/10 uppercase mb-4">
            © {new Date().getFullYear()} TINKU DIGITALS. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[9px] font-poppins tracking-[0.5em] text-white/5 uppercase">
            CRAFTED BY ANTIGRAVITY AI
          </p>
        </div>
      </div>
    </footer>
  );
}
