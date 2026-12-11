</span>
                </div>
              </div>

              <div className="w-full lg:w-auto flex flex-col items-center gap-3 shrink-0">
                <a
                  href={ARSMATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-w-[250px] inline-flex items-center justify-center gap-2.5 bg-[#C5A059] hover:brightness-110 text-black font-bold px-8 py-4 rounded-2xl shadow-[0_6px_35px_rgba(212,175,55,0.45)] transition-all duration-300 hover:brightness-110 active:scale-95 text-xs sm:text-sm uppercase tracking-widest"
                >
                  <SparkleIcon className="w-4 h-4 text-black" />
                  <span>Ir a Arsmate • Fernanda</span>
                </a>
                <span className="text-[11px] text-zinc-400 tracking-wide">
                  @Fershiiss en Arsmate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFORMACIÓN DE UBICACIÓN Y POLÍTICAS */}
      <section id="informacion" className="py-16 px-4 relative z-20 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border border-[#C5A059]/40 rounded-2xl p-8 sm:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="text-center mb-8 space-y-2">
              <span className="text-[#C5A059] text-[11px] font-medium tracking-[0.3em] uppercase">Información Importante</span>
              <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#F3EFE0]">Ubicación & Políticas de Reserva</h2>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-3"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-zinc-200 text-sm">
              <div className="space-y-4 bg-zinc-900/80 p-6 rounded-2xl border border-zinc-800 flex items-center">
                <div className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <h4 className="font-semibold text-[#F3EFE0] uppercase tracking-wider text-xs mb-1">Ubicación</h4>
                    <p className="font-light text-zinc-200">Metro Tobalaba / Providencia</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-zinc-900/80 p-6 rounded-2xl border border-zinc-800">
                <div className="flex items-start gap-3">
                  <span className="text-xl">💳</span>
                  <div>
                    <h4 className="font-semibold text-[#F3EFE0] uppercase tracking-wider text-xs mb-1">Reserva de Hora</h4>
                    <p className="font-light text-zinc-200">
                      Reservas únicamente con abono de <strong className="text-[#D4AF37] font-semibold">$10.000</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-zinc-800">
                  <span className="text-xl">⚠️</span>
                  <div>
                    <h4 className="font-semibold text-[#F3EFE0] uppercase tracking-wider text-xs mb-1">Puntualidad y Cancelación</h4>
                    <ul className="space-y-1 font-light text-zinc-200 text-xs sm:text-sm list-disc list-inside">
                      <li>Abono <strong className="text-red-400 font-normal">no reembolsable</strong> si no asistes.</li>
                      <li>No se permiten atrasos (el tiempo de atraso se descuenta de tu servicio).</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a
                href={`${BASE_WHATSAPP_URL}${encodeURIComponent('Hola, leí las políticas y me gustaría consultar disponibilidad para agendar.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C5A059] hover:brightness-110 text-black font-semibold px-8 py-3.5 rounded-xl shadow-lg transition-all duration-300 hover:brightness-110 active:scale-95 text-xs uppercase tracking-widest"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Entendido, Agendar Reserva</span>
              </a>
            </div>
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
