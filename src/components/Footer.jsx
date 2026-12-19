import { memo, useEffect, useRef } from 'react';

const Footer = memo(function Footer() {
  const timeRef = useRef(null);

  useEffect(() => {
    const updateTime = () => {
      if (!timeRef.current) return;
      timeRef.current.textContent = new Date().toLocaleTimeString('id-ID', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Jakarta',
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact-section" className="bg-[#0A0A0A] text-white w-full">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12">
        <div className="py-5 md:py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <div className="font-mono text-[10px] md:text-xs text-white/40 uppercase tracking-[0.14em] md:tracking-[0.2em]">
            STATUS.SISTEM: <span className="text-cyan-400">ONLINE</span>
          </div>
          <div ref={timeRef} className="font-mono text-[10px] md:text-xs text-white/30 tabular-nums">
            00:00:00 WIB
          </div>
          <div className="font-mono text-[10px] md:text-xs text-white/40 uppercase tracking-[0.14em] md:tracking-[0.2em] text-center md:text-right">
            &copy; {new Date().getFullYear()} MUHAMMAD HABIBURRAHMAN AL-ARIF |{' '}
            <a href="mailto:habibmas2007@gmail.com" className="hover:text-cyan-400 transition-colors">
              habibmas2007@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
