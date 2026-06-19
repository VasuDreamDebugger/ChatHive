// How to make animated gradient border 👇
// https://cruip-tutorials.vercel.app/animated-gradient-border/
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full [background:linear-gradient(45deg,rgba(255,248,249,0.75),rgba(255,255,255,0.85)_50%,rgba(255,248,249,0.75))_padding-box,conic-gradient(from_var(--border-angle),rgba(254,226,226,0.3)_80%,_theme(colors.rose.400)_86%,_theme(colors.amber.300)_90%,_theme(colors.rose.400)_94%,rgba(254,226,226,0.3))_border-box] rounded-2xl border border-transparent animate-border flex overflow-hidden shadow-xl shadow-rose-100/30">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;
