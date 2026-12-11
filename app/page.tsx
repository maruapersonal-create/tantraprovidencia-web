                Contenido exclusivo
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-light text-[#F3EFE0]">
                Fernanda en Arsmate
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-300 font-light">
                Visita su perfil oficial.
              </p>

              <a
                href={ARSMATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full sm:w-auto min-w-[250px] inline-flex items-center justify-center gap-2 bg-[#C5A059] hover:brightness-110 text-black font-semibold px-7 py-4 rounded-xl shadow-lg transition-all active:scale-95 text-xs sm:text-sm uppercase tracking-widest"
              >
                <SparkleIcon className="w-4 h-4" />
                <span>Ver perfil de Fernanda</span>
              </a>
              <p className="mt-3 text-xs text-zinc-400 tracking-wide">@Fershiiss</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFORMACIÓN DE UBICACIÓN Y POLÍTICAS */}
      <section id="informacion" className="py-12 sm:py-16 px-4 relative z-20 border-t border-zinc-900 scroll-mt-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-7 sm:mb-8 space-y-2">
            <span className="text-[#C5A059] text-[11px] font-medium tracking-[0.3em] uppercase">Información importante</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#F3EFE0]">Ubicación y políticas</h2>
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6 flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl border border-[#C5A059]/40 bg-black/40 flex items-center justify-center text-xl">📍</span>
              <div>
                <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Ubicación</h3>
                <p className="mt-1 text-sm text-zinc-200">Metro Tobalaba · Providencia</p>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6 flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl border border-[#C5A059]/40 bg-black/40 flex items-center justify-center text-xl">🚗</span>
              <div>
                <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Estacionamiento</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                  $3.000. Solo autos; las camionetas no caben. Se paga junto con el servicio.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6 flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl border border-[#C5A059]/40 bg-black/40 flex items-center justify-center text-xl">💳</span>
              <div>
                <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Reserva</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                  Abono de $10.000, descontado del valor total del servicio.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6 flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl border border-[#C5A059]/40 bg-black/40 flex items-center justify-center text-xl">⏱️</span>
              <div>
                <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">Puntualidad y cancelación</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                  Si no asistes, el abono no se reembolsa. Los atrasos se descuentan del tiempo del servicio.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href={`${BASE_WHATSAPP_URL}${encodeURIComponent('Hola, leí la información de ubicación y políticas. Me gustaría consultar disponibilidad.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C5A059] hover:brightness-110 text-black font-semibold px-7 py-3.5 rounded-xl shadow-lg transition-all active:scale-95 text-xs uppercase tracking-widest"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. BANNER INSTAGRAM */}
      <section className="py-12 px-4 relative z-20 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-950 p-8 rounded-2xl border border-zinc-800">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-serif text-[#F3EFE0]">Síguenos en Instagram</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light">
              Descubre contenido exclusivo y actualizaciones diarias de nuestro staff.
            </p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:brightness-110 text-white font-medium px-6 py-3.5 rounded-xl shadow-lg transition-all duration-300 hover:brightness-110 active:scale-95 text-xs uppercase tracking-widest"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Ver @massage_fernanda</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 border-t border-zinc-900 text-center text-xs text-zinc-400 font-light relative z-20">
        <p>© {currentYear} Massage Providencia. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}