// Indicaciones de técnica por ejercicio. Portado del prototipo.
const CUES: Record<string, string[]> = {
  smith_squat: ["Pies al ancho de hombros, punta levemente afuera", "Bajá llevando la cola atrás hasta que el muslo quede paralelo", "Subí empujando con los talones, rodillas alineadas con los pies", "Espalda neutra, mirada al frente"],
  bulgarian: ["Pie de atrás apoyado en el banco", "Bajá recto, la rodilla de adelante sobre el tobillo", "El peso en el talón de adelante", "Pecho erguido"],
  stepup: ["Apoyá todo el pie en el banco", "Subí empujando con esa pierna, sin impulso de la de atrás", "Bajá despacio y controlado", "Banco a la altura de la rodilla"],
  calf: ["Subí lo más alto posible sobre la punta del pie", "Pausá arriba 1 segundo", "Bajá lento sintiendo el estiramiento"],
  plank: ["Codos bajo los hombros, cuerpo en línea recta", "Apretá abdomen y glúteos", "No dejes caer la cadera ni subas la cola", "Respirá normal"],
  bench_smith: ["Acostado, barra a la altura del pecho", "Bajá la barra al esternón, codos a ~45°", "Empujá hasta estirar sin trabar el codo", "Pies firmes en el piso"],
  row_db: ["Una mano y rodilla en el banco, espalda plana", "Tirá la mancuerna hacia la cadera", "Apretá la escápula arriba", "Bajá controlado"],
  shoulder_press: ["Sentado con espalda apoyada", "Mancuernas a la altura de las orejas", "Empujá hacia arriba sin trabar codos", "No arquees la espalda"],
  inv_row: ["Barra del Smith a la altura de la cadera", "Cuerpo recto, tirá el pecho hacia la barra", "Apretá escápulas", "Más vertical = más fácil"],
  curl: ["Codos pegados al cuerpo", "Subí sin balancear", "Bajá lento, estirá abajo"],
  triceps: ["Codo arriba y quieto", "Estirá el brazo hacia el techo", "Bajá controlado detrás de la cabeza"],
  birddog: ["En cuatro patas, espalda neutra", "Estirá brazo y pierna opuestos", "Mantené 2s sin rotar la cadera", "Alterná lados"],
  rdl: ["Mancuernas adelante de los muslos", "Llevá la cola atrás bajando las pesas pegadas a la pierna", "Sentí el estiramiento atrás del muslo", "Subí apretando glúteos. Espalda recta SIEMPRE"],
  hipthrust: ["Espalda alta apoyada en el banco, barra sobre la cadera (usá almohadilla)", "Empujá la cadera al techo", "Apretá fuerte el glúteo arriba 1s", "Mentón hacia el pecho"],
  goblet: ["Sostené una mancuerna contra el pecho", "Bajá entre las piernas, codos por dentro de las rodillas", "Talones en el piso", "Pecho arriba"],
  glute_bridge: ["Boca arriba, una pierna estirada", "Empujá con el talón apoyado", "Subí la cadera apretando el glúteo", "Sin arquear la lumbar"],
  calf_seat: ["Sentado, peso sobre las rodillas", "Subí sobre las puntas", "Pausá y bajá lento"],
  incline_press: ["Banco a ~30°", "Mancuernas a la altura del pecho alto", "Empujá juntando arriba", "Codos a 45°"],
  row_smith: ["Inclinado desde la cadera, espalda recta", "Tirá la barra al ombligo", "Apretá escápulas", "Bajá controlado"],
  lat_raise: ["Codos levemente flexionados", "Subí los brazos a los costados hasta los hombros", "Como si sirvieras agua (meñique arriba)", "Bajá lento"],
  rear_fly: ["Inclinado hacia adelante, espalda recta", "Abrí los brazos a los costados", "Apretá la espalda alta", "Movimiento corto y controlado"],
  hammer: ["Agarre neutro (pulgares arriba)", "Subí sin balancear", "Bajá lento"],
  power_stepup: ["Subí al banco lo más RÁPIDO que puedas con control", "Bajá despacio (3 segundos)", "Descansá bien entre series", "Calidad sobre cantidad"],
  deadbug: ["Boca arriba, brazos al techo, rodillas a 90°", "Bajá brazo y pierna opuestos sin tocar el piso", "Lumbar pegada al piso siempre", "Volvé y alterná"],
};

export function cues(id: string): string[] {
  return CUES[id] ?? ["Movimiento controlado", "Respirá: exhalá al esfuerzo", "Cuidá la técnica antes que el peso"];
}
