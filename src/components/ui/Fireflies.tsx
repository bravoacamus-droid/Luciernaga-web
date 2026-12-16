// Partículas de luz (luciérnagas). Posiciones fijas para que servidor y cliente coincidan.
const presets = [
    { l: "8%", t: "72%", dx: "40px", dy: "-60px", tt: "11s", d: "0s" },
    { l: "18%", t: "30%", dx: "-30px", dy: "-40px", tt: "9s", d: "1.2s" },
    { l: "27%", t: "84%", dx: "25px", dy: "-70px", tt: "13s", d: "2.5s" },
    { l: "38%", t: "18%", dx: "50px", dy: "30px", tt: "10s", d: "0.6s" },
    { l: "47%", t: "62%", dx: "-45px", dy: "-35px", tt: "12s", d: "3s" },
    { l: "58%", t: "12%", dx: "30px", dy: "50px", tt: "9.5s", d: "1.8s" },
    { l: "66%", t: "78%", dx: "-20px", dy: "-60px", tt: "14s", d: "0.3s" },
    { l: "74%", t: "40%", dx: "35px", dy: "-25px", tt: "10.5s", d: "2.1s" },
    { l: "86%", t: "22%", dx: "-40px", dy: "40px", tt: "12.5s", d: "4s" },
    { l: "92%", t: "66%", dx: "-30px", dy: "-50px", tt: "11.5s", d: "1s" },
    { l: "52%", t: "90%", dx: "20px", dy: "-80px", tt: "15s", d: "2.8s" },
    { l: "4%", t: "16%", dx: "45px", dy: "35px", tt: "13.5s", d: "3.6s" },
];

export default function Fireflies({ count = presets.length, className = "" }: { count?: number; className?: string }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
            {presets.slice(0, count).map((f, i) => (
                <span
                    key={i}
                    className="firefly"
                    style={{ left: f.l, top: f.t, ["--dx" as string]: f.dx, ["--dy" as string]: f.dy, ["--t" as string]: f.tt, ["--d" as string]: f.d }}
                />
            ))}
        </div>
    );
}
