// ============================================================
//  PROGRAMA — datos del plan de entrenamiento (papá, 70 años)
//  Portado 1:1 desde el prototipo entrenamiento-papa.html
// ============================================================

export type DayType = "strength" | "cardio" | "rest";
export type BlockKey = "piernasA" | "superiorA" | "piernasB" | "superiorB";

export interface DayDef {
  key: string;
  label: string;
  name: string;
  type: DayType;
  focus?: string;
  block?: BlockKey;
  machine?: "bici" | "cinta";
}

export interface Exercise {
  id: string;
  name: string;
  group: string;
  sets: number;
  /** rango de reps en el bloque 1 (jul-sep) */
  repB1: [number | string, number];
  /** rango de reps en el bloque 2 (oct-dic) */
  repB2: [number | string, number];
  /** peso inicial sugerido (kg) */
  start: number;
  why: string;
  unilateral?: boolean;
  /** peso corporal (sin carga) */
  bw?: boolean;
  /** isométrico / por tiempo (plancha) */
  iso?: boolean;
  /** ejercicio de potencia (subida explosiva) */
  power?: boolean;
}

export const DAYS: DayDef[] = [
  { key: "lun", label: "Lunes", name: "Piernas 1", type: "strength", focus: "Cuádriceps y glúteo", block: "piernasA" },
  { key: "mar", label: "Martes", name: "Cardio 4×4", type: "cardio", focus: "Bici fija", machine: "bici" },
  { key: "mie", label: "Miércoles", name: "Tren superior 1", type: "strength", focus: "Empuje + tracción", block: "superiorA" },
  { key: "jue", label: "Jueves", name: "Piernas 2", type: "strength", focus: "Cadena posterior", block: "piernasB" },
  { key: "vie", label: "Viernes", name: "Cardio 4×4", type: "cardio", focus: "Cinta (pendiente)", machine: "cinta" },
  { key: "sab", label: "Sábado", name: "Tren superior 2 + potencia", type: "strength", focus: "Hombros + potencia", block: "superiorB" },
  { key: "dom", label: "Domingo", name: "Descanso", type: "rest" },
];

export const ROUTINES: Record<BlockKey, Exercise[]> = {
  piernasA: [
    { id: "smith_squat", name: "Sentadilla en Smith", group: "Cuádriceps/Glúteo", sets: 4, repB1: [8, 12], repB2: [6, 10], start: 30, why: "El ejercicio rey para el tren inferior: frena la sarcopenia y mantiene fuerza para subir escaleras y levantarse de la silla." },
    { id: "bulgarian", name: "Sentadilla búlgara (mancuernas)", group: "Cuádriceps/Glúteo (1 pierna)", sets: 3, repB1: [8, 10], repB2: [8, 10], start: 8, unilateral: true, why: "Trabaja una pierna por vez: corrige asimetrías y desafía el equilibrio, clave para prevenir caídas." },
    { id: "stepup", name: "Subida al banco (mancuernas)", group: "Pierna + equilibrio", sets: 3, repB1: [10, 10], repB2: [10, 10], start: 6, unilateral: true, why: "Patrón funcional directo: es subir una escalera con carga. Mejora potencia y estabilidad." },
    { id: "calf", name: "Elevación de gemelos", group: "Pantorrilla", sets: 3, repB1: [12, 15], repB2: [12, 15], start: 20, why: "Los gemelos son la 'segunda bomba' del corazón y dan estabilidad al tobillo al caminar." },
    { id: "plank", name: "Plancha frontal", group: "Core", sets: 3, repB1: ["seg", 30], repB2: ["seg", 45], start: 0, iso: true, why: "Core fuerte = espalda protegida y mejor postura. Sostené la posición sin que caiga la cadera." },
  ],
  superiorA: [
    { id: "bench_smith", name: "Press de banca en Smith", group: "Pecho", sets: 3, repB1: [8, 12], repB2: [6, 10], start: 25, why: "Fuerza de empuje para tareas cotidianas (empujar una puerta pesada) y salud del hombro." },
    { id: "row_db", name: "Remo con mancuerna (1 brazo)", group: "Espalda", sets: 3, repB1: [8, 12], repB2: [8, 12], start: 10, unilateral: true, why: "Equilibra el empuje, fortalece la espalda alta y mejora la postura encorvada." },
    { id: "shoulder_press", name: "Press de hombros (mancuernas)", group: "Hombros", sets: 3, repB1: [8, 12], repB2: [8, 12], start: 7, why: "Mantiene la fuerza para levantar objetos por encima de la cabeza (un estante alto)." },
    { id: "inv_row", name: "Remo invertido en Smith", group: "Espalda/Bíceps", sets: 3, repB1: [8, 12], repB2: [8, 12], start: 0, bw: true, why: "Tracción con el propio peso: muy seguro y escalable cambiando la inclinación de la barra." },
    { id: "curl", name: "Curl de bíceps (mancuernas)", group: "Bíceps", sets: 2, repB1: [10, 12], repB2: [10, 12], start: 6, why: "Brazos fuertes para cargar las compras y los nietos." },
    { id: "triceps", name: "Extensión de tríceps (mancuerna)", group: "Tríceps", sets: 2, repB1: [10, 12], repB2: [10, 12], start: 6, why: "Completa el brazo y estabiliza el codo en los empujes." },
    { id: "birddog", name: "Bird-dog", group: "Core/Equilibrio", sets: 2, repB1: [10, 10], repB2: [10, 10], start: 0, bw: true, unilateral: true, why: "Estabiliza la columna y entrena el equilibrio cruzado, protege la zona lumbar." },
  ],
  piernasB: [
    { id: "rdl", name: "Peso muerto rumano (mancuernas)", group: "Isquios/Glúteo", sets: 4, repB1: [8, 12], repB2: [6, 10], start: 12, why: "Fortalece la cadena posterior (glúteos e isquios), motor para caminar y mantener la postura erguida." },
    { id: "hipthrust", name: "Empuje de cadera en Smith", group: "Glúteo", sets: 3, repB1: [10, 12], repB2: [8, 12], start: 30, why: "El mejor ejercicio aislado de glúteo: cadera fuerte = menos dolor de espalda y mejor marcha." },
    { id: "goblet", name: "Sentadilla goblet", group: "Cuádriceps/Glúteo", sets: 3, repB1: [10, 12], repB2: [10, 12], start: 14, why: "Sentadilla amigable con la espalda: enseña a bajar profundo y seguro." },
    { id: "glute_bridge", name: "Puente de glúteo (1 pierna)", group: "Glúteo/Isquios", sets: 3, repB1: [8, 10], repB2: [8, 10], start: 0, bw: true, unilateral: true, why: "Activa el glúteo de forma unilateral, corrige desequilibrios de cadera." },
    { id: "calf_seat", name: "Elevación de gemelos sentado", group: "Pantorrilla (sóleo)", sets: 3, repB1: [12, 15], repB2: [12, 15], start: 15, why: "Apunta al sóleo, importante para la circulación y la marcha." },
  ],
  superiorB: [
    { id: "incline_press", name: "Press inclinado (mancuernas)", group: "Pecho alto/Hombro", sets: 3, repB1: [8, 12], repB2: [8, 12], start: 9, why: "Variante de empuje que cuida el hombro y trabaja el pecho alto." },
    { id: "row_smith", name: "Remo en Smith", group: "Espalda", sets: 3, repB1: [8, 12], repB2: [8, 12], start: 25, why: "Remo con barra guiada: seguro para la espalda y permite cargar bien." },
    { id: "lat_raise", name: "Elevaciones laterales (mancuernas)", group: "Deltoide medio", sets: 3, repB1: [12, 15], repB2: [12, 15], start: 4, why: "Hombros redondeados y fuertes, mejora la estabilidad del manguito rotador." },
    { id: "rear_fly", name: "Pájaros / aperturas posteriores", group: "Deltoide posterior", sets: 3, repB1: [12, 15], repB2: [12, 15], start: 4, why: "Salud del hombro y postura: compensa tantas horas hacia adelante." },
    { id: "hammer", name: "Curl martillo (mancuernas)", group: "Bíceps/Antebrazo", sets: 2, repB1: [10, 12], repB2: [10, 12], start: 7, why: "Fortalece antebrazo y agarre, que predicen longevidad y autonomía." },
    { id: "power_stepup", name: "Subida explosiva al banco", group: "Potencia de pierna", sets: 3, repB1: [6, 6], repB2: [6, 6], start: 0, bw: true, power: true, unilateral: true, why: "POTENCIA: subí rápido, bajá lento. La potencia se pierde más rápido que la fuerza y predice mejor levantarse y no caerse." },
    { id: "deadbug", name: "Dead bug", group: "Core profundo", sets: 2, repB1: [10, 10], repB2: [10, 10], start: 0, bw: true, why: "Core profundo sin forzar la espalda: estabiliza la columna en movimiento." },
  ],
};

export const CARDIO = { warm: 600, hard: 240, easy: 180, intervals: 4, cool: 300 };

// 1 julio 2026 (lunes de arranque del plan)
export const START = new Date(2026, 6, 1);
export const TOTAL_WEEKS = 26;
export const DELOAD_WEEKS = [4, 8, 12, 17, 21, 25];
export const BLOCK2_START = 14;

/** todos los ejercicios con carga (para los gráficos de progreso) */
export function allWeightedExercises(): Exercise[] {
  const a: Exercise[] = [];
  (Object.keys(ROUTINES) as BlockKey[]).forEach((k) =>
    ROUTINES[k].forEach((e) => {
      if (!e.bw && !e.iso) a.push(e);
    })
  );
  return a;
}

/** busca un ejercicio por id en todas las rutinas */
export function findExercise(id: string): Exercise | undefined {
  for (const k of Object.keys(ROUTINES) as BlockKey[]) {
    const e = ROUTINES[k].find((x) => x.id === id);
    if (e) return e;
  }
  return undefined;
}
