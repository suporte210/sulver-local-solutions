import logoFull from "@/assets/sulver-logo-full.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center", className)}>
      <img
        src={logoFull.url}
        alt="Sulver Design"
        width={833}
        height={183}
        className="h-8 w-auto object-contain sm:h-9"
      />
    </span>
  );
}

/** Large glassmorphism logo panel for the hero. */
export function HeroLogo() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* rotating hex ring */}
      <div className="absolute -inset-6 rounded-[2.5rem] border border-dashed border-primary-glow/30 animate-spin-slow" />
      <div className="absolute -inset-10 rounded-full bg-primary/25 blur-3xl" />
      <div className="glass-strong relative flex items-center justify-center rounded-[2rem] px-8 py-14 sm:py-16">
        <img
          src={logoFull.url}
          alt="Logo Sulver Design — esfera de hexágonos"
          width={833}
          height={183}
          className="w-full max-w-xs object-contain drop-shadow-2xl animate-float-slow"
        />
      </div>
    </div>
  );
}
