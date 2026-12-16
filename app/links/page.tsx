'use client';

import Image from 'next/image';

export default function FernandaMassageLinksPage() {
  const whatsappUrl =
    'https://wa.me/56944127664?text=Hola%20Fernanda%2C%20me%20gustar%C3%ADa%20consultar%20por%20los%20servicios%20y%20la%20disponibilidad.';

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 py-6 text-white sm:py-12">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 12%, rgba(110, 27, 10, 0.82), transparent 58%), linear-gradient(180deg, #300800 0%, #160300 42%, #000000 82%)',
        }}
      />

      <section className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-6 text-left font-serif text-sm leading-tight tracking-widest text-[#D5AE69] sm:mb-10">
          FERNANDA
          <br />
          MASSAGE
        </div>

        <Image
          src="/IMAGES/ferbelen.jpeg"
          alt="Fernanda"
          width={160}
          height={160}
          priority
          draggable={false}
          onContextMenu={(event) => event.preventDefault()}
          onDragStart={(event) => event.preventDefault()}
          className="mb-6 h-40 w-40 select-none rounded-full border border-[#C5A059]/50 object-cover object-center"
        />

        <p className="mt-6 font-serif text-2xl text-[#E8D5C5] sm:mt-10">
          Bienestar y Relajación
        </p>
        <p className="mt-2 font-serif text-xs tracking-widest text-[#C5A059]">
          EXPERIENCIA PERSONALIZADA
        </p>

        <nav
          aria-label="Enlaces de Fernanda Massage"
          className="mt-8 flex w-full flex-col gap-4 sm:mt-16"
        >
          <a
            href="/#servicios"
            className="flex min-h-[76px] w-full items-center justify-center rounded-full bg-[#202020] px-6 font-serif text-xl tracking-widest text-white transition hover:bg-[#2C2C2C]"
          >
            SERVICIOS
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[76px] w-full items-center justify-center rounded-full bg-[#754000] px-6 font-serif text-xl tracking-widest text-white transition hover:bg-[#89500A]"
          >
            CONTACTO
          </a>
        </nav>
      </section>
    </main>
  );
}
