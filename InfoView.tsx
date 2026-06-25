export function InfoView() {
  return (
    <>
      <div className="section-title">Por qué este plan (con evidencia)</div>
      <div className="info-card">
        <h3>🎯 El objetivo: vivir más y mejor</h3>
        <p>
          Después de los 70, perdemos hasta <b>10-15% de masa muscular por década</b> (sarcopenia). Eso es lo que nos
          quita fuerza, equilibrio e independencia. La buena noticia: el entrenamiento de fuerza <b>lo revierte a
          cualquier edad</b>.
        </p>
        <p className="ev">Sarcopenia y mortalidad: revisiones en PMC, 2014-2025.</p>
      </div>
      <div className="info-card">
        <h3>🦵 Por qué tanto foco en las piernas</h3>
        <p>
          El tren inferior es el primero en debilitarse y el más ligado a la autonomía: levantarse de una silla, subir
          escaleras, no caerse. Por eso entrenamos <b>piernas 2 veces por semana</b>.
        </p>
        <p>
          Agregamos un ejercicio de <b>potencia</b> (rápido al subir): la potencia se pierde más rápido que la fuerza y
          predice mejor la función diaria.
        </p>
        <p className="ev">López et al., Eur Rev Aging Phys Act, 2022 · NSCA Position Statement (Fragala et al., 2019).</p>
      </div>
      <div className="info-card">
        <h3>📊 Series, repeticiones y progresión</h3>
        <p>
          Trabajamos en <b>8-12 repeticiones</b> con un esfuerzo donde te quedan <b>1-3 reps en reserva</b> (no hace
          falta llegar al fallo). Subimos peso con <b>doble progresión</b>: primero más reps, después más kilos (~2,5%).
        </p>
        <p>
          Cada 4 semanas hay una <b>semana de descarga</b>: menos volumen para recuperar. A los 70, recuperar es parte
          del entrenamiento.
        </p>
        <p className="ev">ACSM Position Stand (Ratamess et al., 2009) · NSCA, 2019.</p>
      </div>
      <div className="info-card">
        <h3>❤️ Cardio 4×4: el "gold standard" del VO₂max</h3>
        <p>
          Tu <b>VO₂max</b> (capacidad aeróbica) es uno de los predictores más fuertes de longevidad: a mayor capacidad,
          <b> mucho menor riesgo de mortalidad</b>, sin techo de beneficio.
        </p>
        <p>
          El protocolo 4×4 (4 intervalos de 4 min fuertes + 3 de recuperación) lo mejora más que el cardio suave
          continuo. Lo hacemos 2 veces por semana.
        </p>
        <p className="ev">
          Mandsager et al., JAMA Netw Open 2018 · Helgerud et al., 2007 · Tjønna et al., Circulation 2008 · divulgado por
          Dr. Rhonda Patrick (FoundMyFitness).
        </p>
      </div>
      <div className="info-card">
        <h3>🍳 Proteína: el combustible del músculo</h3>
        <p>
          Apuntá a <b>1,2-1,5 g de proteína por kg de peso por día</b>, repartida en las comidas (<b>25-30 g por
          comida</b>). El músculo mayor necesita más estímulo proteico para crecer.
        </p>
        <p>Ejemplo para 80 kg: ~100-120 g/día. Fuentes: carne, pollo, pescado, huevos, lácteos, legumbres.</p>
        <p className="ev">PROT-AGE (Bauer et al., 2013) · ESPEN (Deutz et al., 2014).</p>
      </div>
      <div className="info-card">
        <h3>📅 La semana de un vistazo</h3>
        <p>
          <b>Lun:</b> Piernas 1 · <b>Mar:</b> Cardio 4×4 (bici) · <b>Mié:</b> Tren superior 1 · <b>Jue:</b> Piernas 2 ·{" "}
          <b>Vie:</b> Cardio 4×4 (cinta) · <b>Sáb:</b> Tren superior 2 + potencia · <b>Dom:</b> Descanso.
        </p>
      </div>
      <div className="info-card" style={{ border: "2px solid #fde68a", background: "#fffbeb" }}>
        <h3>⚠️ Seguridad primero</h3>
        <p>
          Tenés apto médico reciente, perfecto. Aun así: <b>frená y consultá</b> ante dolor o presión en el pecho,
          mareo, desmayo, falta de aire desproporcionada o palpitaciones.
        </p>
        <p>
          La <b>técnica va antes que el peso</b>. Si dudás de un movimiento, hacelo más liviano. Esta app es una guía, no
          reemplaza a tu médico ni a un profesor que te corrija la técnica.
        </p>
      </div>
    </>
  );
}
