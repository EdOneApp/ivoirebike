import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden text-center">
      <div className="absolute inset-0 bg-[url(/media/gen/speed-tunnel.jpg)] bg-cover bg-center opacity-40" />
      <div className="relative">
        <p className="font-display text-[30vw] font-black leading-none text-outline md:text-[18rem]">404</p>
        <p className="mb-8 text-xl text-white/70">Sortie de route ! Cette page n&apos;existe pas.</p>
        <Button href="/">Retour à l&apos;accueil</Button>
      </div>
    </section>
  );
}
