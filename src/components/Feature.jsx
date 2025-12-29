const Feature = ({ icon, text }) => (
  <div className="flex items-center gap-3">
    <div className="text-white/90">{icon}</div>
    <div className="text-[10px] md:text-xs font-black uppercase tracking-widest leading-tight">{text}</div>
  </div>
);
export default Feature