"use client";
import { useEffect, useRef, useState } from "react";
import type * as T from "three";
import Link from "next/link";
import Image from "next/image";
export default function Showroom3D() {
  const root = useRef<HTMLElement>(null),
    host = useRef<HTMLDivElement>(null),
    progress = useRef(0),
    auto = useRef(true),
    angle = useRef(0),
    paint = useRef("#ec1839");
  const [phase, setPhase] = useState(0),
    [paused, setPaused] = useState(false),
    [color, setColor] = useState("#ec1839"),
    [fallback, setFallback] = useState(false),
    [ready, setReady] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    auto.current = !mq.matches;
    const init = requestAnimationFrame(() => setPaused(mq.matches));
    const sync = () => {
      auto.current = !mq.matches;
      setPaused(mq.matches);
    };
    mq.addEventListener("change", sync);
    const scroll = () => {
      if (!root.current) return;
      const r = root.current.getBoundingClientRect();
      progress.current = Math.max(
        0,
        Math.min(1, -r.top / (r.height - innerHeight)),
      );
      setPhase(Math.min(2, Math.floor(progress.current * 3)));
    };
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      cancelAnimationFrame(init);
      window.removeEventListener("scroll", scroll);
      mq.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    let gone = false,
      frame = 0;
    let renderer: T.WebGLRenderer | undefined,
      scene: T.Scene | undefined,
      resize: ResizeObserver | undefined,
      observer: IntersectionObserver | undefined;
    let visible = true;
    import("three")
      .then((THREE) => {
        if (gone || !host.current) return;
        try {
          const el = host.current;
          scene = new THREE.Scene();
          scene.background = new THREE.Color("#0a0a0c");
          scene.fog = new THREE.FogExp2("#0a0a0c", 0.025);
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false,
            powerPreference: "low-power",
          });
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
          renderer.setSize(el.clientWidth, el.clientHeight);
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.5;
          renderer.domElement.setAttribute(
            "aria-label",
            "Vraie moto photographiée dans un décor de showroom 3D",
          );
          el.appendChild(renderer.domElement);
          const camera = new THREE.PerspectiveCamera(
            36,
            el.clientWidth / el.clientHeight,
            0.1,
            70,
          );
          const bike = new THREE.Group();
          scene.add(bike);
          const photoMaterial = new THREE.MeshBasicMaterial({
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const tex = new THREE.TextureLoader().load(
            "/images/honda-cb300r.webp",
            () => {
              if (!gone) setReady(true);
            },
          );
          tex.colorSpace = THREE.SRGBColorSpace;
          photoMaterial.map = tex;
          const photo = new THREE.Mesh(
            new THREE.PlaneGeometry(5.9, 3.6),
            photoMaterial,
          );
          photo.position.set(0.5, 1.9, 0);
          bike.add(photo);
          function mesh(
            g: T.BufferGeometry,
            m: T.Material,
            parent: T.Object3D = bike,
          ) {
            const n = new THREE.Mesh(g, m);
            parent.add(n);
            return n;
          }
          const platform = mesh(
            new THREE.CylinderGeometry(2.65, 2.75, 0.15, 80),
            new THREE.MeshStandardMaterial({
              color: 0x17171b,
              metalness: 0.5,
              roughness: 0.35,
            }),
            scene,
          );
          platform.position.y = -0.04;
          const ring = mesh(
            new THREE.TorusGeometry(2.68, 0.018, 8, 100),
            new THREE.MeshStandardMaterial({
              color: 0xff1738,
              emissive: 0xee102d,
              emissiveIntensity: 2,
            }),
            scene,
          );
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 0.03;
          const floor = mesh(
            new THREE.PlaneGeometry(90, 90),
            new THREE.MeshStandardMaterial({
              color: 0x080809,
              metalness: 0.45,
              roughness: 0.48,
            }),
            scene,
          );
          floor.rotation.x = -Math.PI / 2;
          floor.position.y = -0.13;
          scene.add(new THREE.HemisphereLight(0xc6d8ff, 0x161019, 3));
          const key = new THREE.DirectionalLight(0xffffff, 5);
          key.position.set(2, 6, 4);
          scene.add(key);
          const rim = new THREE.PointLight(0xff1634, 65, 18);
          rim.position.set(-3, 3, -2);
          scene.add(rim);
          const fill = new THREE.PointLight(0x7baaff, 45, 18);
          fill.position.set(3, 2, 4);
          scene.add(fill);
          for (let i = 0; i < 7; i++) {
            const strip = mesh(
              new THREE.BoxGeometry(0.026, 4.8, 0.026),
              new THREE.MeshBasicMaterial({ color: 0xdd1232 }),
              scene,
            );
            strip.position.set((i - 3) * 1.6, 2, -4);
            strip.rotation.z = -0.3;
          }
          resize = new ResizeObserver(() => {
            if (!renderer) return;
            renderer.setSize(el.clientWidth, el.clientHeight);
            camera.aspect = el.clientWidth / el.clientHeight;
            camera.updateProjectionMatrix();
          });
          resize.observe(el);
          observer = new IntersectionObserver((e) => {
            visible = e[0].isIntersecting;
          });
          observer.observe(el);
          let last = 0,
            time = 0;
          const render = (now: number) => {
            if (gone) return;
            frame = requestAnimationFrame(render);
            if (!visible || document.hidden || now - last < 32) return;
            const dt = Math.min((now - last) / 1000, 0.06);
            last = now;
            if (auto.current) time += dt;
            const p = progress.current;
            const target =
              -0.08 +
              p * 0.16 +
              (auto.current ? Math.sin(time * 0.24) * 0.025 : 0);
            bike.rotation.y += (target - bike.rotation.y) * 0.07;
            (ring.material as T.MeshStandardMaterial).color.set(paint.current);
            (ring.material as T.MeshStandardMaterial).emissive.set(
              paint.current,
            );
            rim.color.set(paint.current);
            const narrow = el.clientWidth < 700;
            camera.position.set(
              0,
              2.45,
              narrow ? 12 + angle.current : 10 - p * 0.5 + angle.current,
            );
            camera.lookAt(narrow ? 0.4 : 0, 1.9, 0);
            renderer!.render(scene!, camera);
          };
          frame = requestAnimationFrame(render);
        } catch {
          setFallback(true);
        }
      })
      .catch(() => setFallback(true));
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize?.disconnect();
      observer?.disconnect();
      scene?.traverse((o) => {
        if ("geometry" in o) (o as T.Mesh).geometry.dispose();
        if ("material" in o) {
          const m = (o as T.Mesh).material;
          (Array.isArray(m) ? m : [m]).forEach((m) => {
            if ("map" in m) (m as T.MeshBasicMaterial).map?.dispose();
            m.dispose();
          });
        }
      });
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);
  const texts = [
    [
      "Le caractère.",
      "Bien réel.",
      "Une vraie moto photographiée, mise en scène dans notre showroom numérique.",
    ],
    [
      "Le détail.",
      "Fait la différence.",
      "Approchez-vous. Changez l’ambiance, sans déformer la moto.",
    ],
    [
      "La liberté.",
      "À votre façon.",
      "Le modèle qui vous correspond se choisit aussi au feeling.",
    ],
  ];
  return (
    <section className="world" ref={root}>
      <div className="world-sticky">
        <div className="world-canvas" ref={host} />
        {!ready && !fallback && (
          <div className="scene-loading">
            <span className="wheel-loader" />
            Préparation du showroom
          </div>
        )}
        {fallback && (
          <div className="scene-fallback">
            <Image
              width={1600}
              height={1000}
              src="/images/honda-cb300r.webp"
              alt="Photographie détourée d’une moto Honda rouge"
            />
            <p>
              La vue 3D n’est pas disponible sur cet appareil.{" "}
              <Link href="/catalogue/">Découvrir les motos en images</Link>
            </p>
          </div>
        )}
        <div className="world-copy">
          <span className="eyebrow">Le showroom immersif</span>
          <h2>
            {texts[phase][0]}
            <br />
            <em>{texts[phase][1]}</em>
          </h2>
          <p>{texts[phase][2]}</p>
        </div>
        <div className="world-ui">
          <div className="paint-switch">
            <span>Ambiance du showroom</span>
            {[
              ["#ec1839", "Rouge"],
              ["#d0d2d6", "Blanc"],
              ["#446dee", "Bleu nuit"],
            ].map(([c, n]) => (
              <button
                key={c}
                aria-label={`Ambiance ${n}`}
                aria-pressed={color === c}
                style={{ background: c }}
                onClick={() => {
                  paint.current = c;
                  setColor(c);
                }}
              />
            ))}
          </div>
          <div className="view-buttons">
            <button
              onClick={() =>
                (angle.current = Math.max(-1.5, angle.current - 0.5))
              }
            >
              Rapprocher
            </button>
            <button
              onClick={() =>
                (angle.current = Math.min(1.5, angle.current + 0.5))
              }
            >
              Éloigner
            </button>
            <button
              aria-pressed={paused}
              onClick={() => {
                auto.current = !auto.current;
                setPaused(!auto.current);
              }}
            >
              {paused ? "Animer" : "Pause"}
            </button>
          </div>
          <small>
            Photo Honda détourée · décor 3D · modèle en stock non confirmé
          </small>
        </div>
        <div className="world-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(phase + 1) / 3})` }} />
        </div>
      </div>
    </section>
  );
}
