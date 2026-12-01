/* Diapositivas de clase por curso: título de cada diapositiva y el tema del temario que la desarrolla.
   Las imágenes de las diapositivas NO están en este repositorio (es público): solo se publican junto a la
   versión privada de la plataforma (scripts/construir.mjs --diapositivas). Sin ellas, el visor muestra los títulos. */
window.ECO = window.ECO || { cursos: [] };
(function () {
  var PER = 'Cavidad peritoneal: compartimentos y recesos (clase)', RET = 'Retroperitoneo: fascias y compartimentos (clase)',
    PRO = 'Protocolo de evaluación peritoneal (clase)', VAS = 'Vasos abdominales normales', AO = 'Patología de la aorta (clase)',
    VCI = 'Patología de la vena cava inferior (clase)', MES = 'Patología de las arterias mesentéricas (clase)', INF = 'Modelo de informe ecográfico (clase)',
    PPE = 'Patologías del peritoneo (clase)', APE = 'Apendicitis y enfermedad inflamatoria', PRE = 'Patologías del retroperitoneo (clase)';
  window.ECO.diapositivas = {
    abd3: [
      { id: 'per', titulo: 'Ecografía Abdominal III · Peritoneo', cita: 'Clase Peritoneo', autor: 'Dra. Mildred Ericka Kubatz La Madrid', diap: [
        ['Portada', null],
        ['Peritoneo y cavidad peritoneal', PER], ['Organización de la cavidad peritoneal', PER], ['Anatomía ecográfica del peritoneo por regiones', PER],
        ['Recesos hepatorrenal (Morison) y esplenorrenal', PER], ['Fondo de saco de Douglas y canales paracólicos', PER],
        ['Retroperitoneo', RET], ['Fascias y compartimentos retroperitoneales', RET],
        ['Protocolo práctico: preparación del paciente', PRO], ['Evaluación sistemática por regiones', PRO],
        ['Ecografía de la aorta, la VCI y las arterias mesentéricas', VAS], ['Ubicación y relaciones de los vasos', VAS], ['Valores de referencia en adultos', VAS],
        ['Patologías de la aorta, la VCI y las arterias mesentéricas', AO], ['Patologías de la arteria aorta abdominal', AO], ['Tabla de patologías aórticas', AO],
        ['Aneurisma de la aorta abdominal', AO], ['Aneurisma: infografía', AO], ['Disección aórtica', AO], ['Disección: imágenes', AO], ['Disección: infografía', AO],
        ['Aterosclerosis', AO], ['Aterosclerosis: imágenes', AO], ['Trombosis aórtica', AO], ['Pseudoaneurisma de la aorta abdominal', AO], ['Pseudoaneurisma: infografía', AO],
        ['Patologías de la vena cava inferior', VCI], ['Tabla de patologías de la VCI', VCI], ['Trombosis de la VCI', VCI], ['Trombosis de la VCI: imagen', VCI],
        ['Dilatación de la VCI', VCI], ['Dilatación de la VCI: imagen', VCI], ['Compresión extrínseca de la VCI', VCI], ['Compresión extrínseca: imagen', VCI],
        ['Síndrome de Budd-Chiari', VCI], ['Budd-Chiari: imagen', VCI], ['Invasión tumoral de la VCI', VCI], ['Invasión tumoral: imagen', VCI],
        ['Patologías de las arterias mesentéricas', MES], ['Tabla de patologías mesentéricas', MES], ['Estenosis de la AMS', MES], ['Estenosis de la AMI', MES],
        ['Oclusión trombótica mesentérica', MES], ['Embolia mesentérica', MES], ['Aneurisma de la AMS', MES], ['Isquemia mesentérica', MES],
        ['Resumen: aorta, VCI y arterias mesentéricas', MES], ['Modelo de informe ecográfico', INF]
      ] },
      { id: 'pat', titulo: 'Patologías del peritoneo y del retroperitoneo', cita: 'Clase Patologías', autor: 'Dra. Mildred Ericka Kubatz La Madrid', diap: [
        ['Portada', null], ['Patologías del peritoneo', PPE],
        ['Ascitis', PPE], ['Ascitis: imágenes', PPE], ['Líquido libre periesplénico y hepatorrenal', PPE],
        ['Hemoperitoneo', PPE], ['Hemoperitoneo: imágenes', PPE], ['Hemoperitoneo: imágenes', PPE],
        ['Apendicitis', APE], ['Signos ecográficos de apendicitis', APE], ['Apéndice no compresible y aumentado', APE], ['Signo de la diana o donut', APE],
        ['Signo del apendicolito', APE], ['Hiperemia apendicular', APE], ['Resumen de la apendicitis', APE], ['Signos de complicación', APE],
        ['Peritonitis', PPE], ['Peritonitis: ecografía y TC', PPE], ['Caso: endometrioma infectado y peritonitis difusa', PPE], ['Absceso intraperitoneal', PPE],
        ['Carcinomatosis peritoneal', PPE], ['Carcinomatosis: ecografía y TC', PPE], ['Enfermedad inflamatoria del mesenterio', PPE],
        ['Patologías del retroperitoneo', PRE], ['Hematoma retroperitoneal', PRE], ['Absceso retroperitoneal', PRE], ['Absceso del músculo psoas', PRE],
        ['Absceso del psoas: imágenes', PRE], ['Masas retroperitoneales', PRE], ['Adenopatías retroperitoneales', PRE], ['Cierre', null]
      ] }
    ]
  };
})();
