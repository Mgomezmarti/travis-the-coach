// ============================================================
//  TRAVIS THE COACH · Configuración de rutinas
//  Este es el ÚNICO archivo que necesitas tocar para cambiar
//  tus entrenos. Campos de cada ejercicio:
//    nombre        (obligatorio)
//    grupo         (obligatorio) grupo muscular principal
//    series        (opcional)    ej. "4×8-10"
//    peso          (opcional)    peso de referencia, ej. "60-80 kg"
//    indicaciones  (opcional)    tips de técnica
//    imagenes      (opcional)    fotos de inicio y final, ej. ["img/ejercicios/x-0.jpg", "img/ejercicios/x-1.jpg"]
//
//  "base" es un bloque fijo (abdominales) que se hace siempre,
//  elijas el entreno que elijas. Mismos campos que un entreno.
// ============================================================

window.RUTINAS = [
  {
    id: "rutina-1",
    nombre: "Rutina 1 · Empuje / Pierna / Tirón",
    fechaInicio: "2026-09-12", // fecha de la primera sesión (AAAA-MM-DD)
    base: {
      id: "abdominales",
      nombre: "Abdominales",
      foco: "Base fija · se hace con cualquier entreno",
      ejercicios: [
        {
          nombre: "Dead bug lento",
          imagenes: ["img/ejercicios/dead-bug-0.jpg", "img/ejercicios/dead-bug-1.jpg"],
          grupo: "Core profundo",
          series: "3×6-8 por lado",
          peso: "Peso corporal",
          indicaciones: "Exhala largo y mantén la lumbar pegada al suelo."
        },
        {
          nombre: "Crunch inverso en banco",
          imagenes: ["img/ejercicios/crunch-inverso-banco-0.jpg", "img/ejercicios/crunch-inverso-banco-1.jpg"],
          grupo: "Abdomen bajo",
          series: "3×10-12",
          peso: "Peso corporal",
          indicaciones: "Rodillas al pecho y despega la pelvis: esa es la parte que cuenta."
        },
        {
          nombre: "Crunch en polea alta de rodillas",
          imagenes: ["img/ejercicios/crunch-polea-rodillas-0.jpg", "img/ejercicios/crunch-polea-rodillas-1.jpg"],
          grupo: "Recto abdominal",
          series: "3×10-12",
          peso: "15-25 kg",
          indicaciones: "Versión con carga progresiva del crunch con disco."
        },
        {
          nombre: "Pallof press en polea",
          imagenes: ["img/ejercicios/pallof-press-0.jpg", "img/ejercicios/pallof-press-1.jpg"],
          grupo: "Oblicuos · antirrotación",
          series: "3×8-10 por lado",
          peso: "7,5-12,5 kg",
          indicaciones: "Pausa de 2 s con los brazos estirados. Resiste la rotación."
        },
        {
          nombre: "Bear hold",
          grupo: "Core y estabilidad",
          series: "3×20-30 s",
          peso: "Peso corporal",
          indicaciones: "En cuadrupedia, rodillas a 2 cm del suelo. Mantén."
        }
      ]
    },
    entrenos: [
      {
        id: "empuje",
        nombre: "Empuje",
        foco: "Pecho, Hombro y Tríceps",
        ejercicios: [
          {
            nombre: "Press inclinado en máquina Technogym",
            imagenes: ["img/ejercicios/press-inclinado-maquina-0.jpg", "img/ejercicios/press-inclinado-maquina-1.jpg"],
            grupo: "Pecho superior y hombro",
            indicaciones: "Hombros a 45° del cuerpo."
          },
          {
            nombre: "Press de banca plano con mancuernas",
            imagenes: ["img/ejercicios/press-banca-mancuernas-0.jpg", "img/ejercicios/press-banca-mancuernas-1.jpg"],
            grupo: "Pecho"
          },
          {
            nombre: "Press militar con mancuernas sentado",
            imagenes: ["img/ejercicios/press-militar-sentado-0.jpg", "img/ejercicios/press-militar-sentado-1.jpg"],
            grupo: "Hombro anterior"
          },
          {
            nombre: "Elevaciones laterales en polea o con mancuernas",
            imagenes: ["img/ejercicios/elevaciones-laterales-0.jpg", "img/ejercicios/elevaciones-laterales-1.jpg"],
            grupo: "Hombro medio"
          },
          {
            nombre: "Extensión de tríceps en polea alta con cuerda",
            imagenes: ["img/ejercicios/triceps-polea-cuerda-0.jpg", "img/ejercicios/triceps-polea-cuerda-1.jpg"],
            grupo: "Tríceps"
          }
        ]
      },
      {
        id: "pierna",
        nombre: "Pierna y Core",
        foco: "Pierna completa y Core",
        ejercicios: [
          {
            nombre: "Leg Press Technogym",
            imagenes: ["img/ejercicios/leg-press-0.jpg", "img/ejercicios/leg-press-1.jpg"],
            grupo: "Cuádriceps y glúteo",
            series: "4×8-10",
            peso: "60-80 kg",
            indicaciones: "Dominante de rodilla. Pesado."
          },
          {
            nombre: "Hip Thrust con barra",
            imagenes: ["img/ejercicios/hip-thrust-0.jpg", "img/ejercicios/hip-thrust-1.jpg"],
            grupo: "Glúteo",
            series: "4×8-10",
            peso: "40-50 kg",
            indicaciones: "Dominante de cadera. Pesado."
          },
          {
            nombre: "Peso muerto rumano con mancuernas",
            imagenes: ["img/ejercicios/peso-muerto-rumano-0.jpg", "img/ejercicios/peso-muerto-rumano-1.jpg"],
            grupo: "Isquios y glúteo",
            series: "3×10-12",
            peso: "30-40 kg"
          },
          {
            nombre: "Sentadilla búlgara unilateral",
            imagenes: ["img/ejercicios/sentadilla-bulgara-0.jpg", "img/ejercicios/sentadilla-bulgara-1.jpg"],
            grupo: "Cuádriceps y glúteo",
            series: "3×10-12 por pierna",
            peso: "8-12 kg por mano"
          },
          {
            nombre: "Extensión de piernas",
            imagenes: ["img/ejercicios/extension-piernas-0.jpg", "img/ejercicios/extension-piernas-1.jpg"],
            grupo: "Cuádriceps",
            series: "3×12-15",
            indicaciones: "Superserie con el curl femoral."
          },
          {
            nombre: "Curl femoral prone",
            imagenes: ["img/ejercicios/curl-femoral-0.jpg", "img/ejercicios/curl-femoral-1.jpg"],
            grupo: "Isquios",
            series: "3×12-15",
            indicaciones: "Superserie con la extensión de piernas."
          },
          {
            nombre: "Press Pallof en polea o Plancha",
            imagenes: ["img/ejercicios/pallof-press-0.jpg", "img/ejercicios/pallof-press-1.jpg"],
            grupo: "Core",
            series: "3×30-45 seg"
          },
          {
            nombre: "Abductor",
            imagenes: ["img/ejercicios/abductor-0.jpg", "img/ejercicios/abductor-1.jpg"],
            grupo: "Glúteo medio"
          }
        ]
      },
      {
        id: "tiron",
        nombre: "Tirón",
        foco: "Espalda, Deltoides posterior y Bíceps",
        ejercicios: [
          {
            nombre: "Jalón al pecho / Lat Pulldown Technogym",
            imagenes: ["img/ejercicios/jalon-pecho-0.jpg", "img/ejercicios/jalon-pecho-1.jpg"],
            grupo: "Dorsal y espalda alta"
          },
          {
            nombre: "Remo sentado en polea baja, agarre estrecho",
            imagenes: ["img/ejercicios/remo-polea-baja-0.jpg", "img/ejercicios/remo-polea-baja-1.jpg"],
            grupo: "Espalda media",
            indicaciones: "No levantar los codos."
          },
          {
            nombre: "Remo unilateral con mancuerna",
            imagenes: ["img/ejercicios/remo-unilateral-0.jpg", "img/ejercicios/remo-unilateral-1.jpg"],
            grupo: "Dorsal"
          },
          {
            nombre: "Pájaros / Reverse Fly en máquina o poleas",
            imagenes: ["img/ejercicios/pajaros-maquina-0.jpg", "img/ejercicios/pajaros-maquina-1.jpg"],
            grupo: "Hombro posterior"
          },
          {
            nombre: "Curl de bíceps con mancuernas o polea baja",
            imagenes: ["img/ejercicios/curl-biceps-0.jpg", "img/ejercicios/curl-biceps-1.jpg"],
            grupo: "Bíceps"
          },
          {
            nombre: "Face pull",
            imagenes: ["img/ejercicios/face-pull-0.jpg", "img/ejercicios/face-pull-1.jpg"],
            grupo: "Hombro posterior"
          }
        ]
      }
    ]
  }
];
