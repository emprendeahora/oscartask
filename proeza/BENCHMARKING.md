# Benchmarking y decisiones de diseño: web de Proeza

## 1. Qué es Proeza (según la presentación)

Proeza es una comunidad de latinas feministas. Acelera la participación de mujeres y adolescentes en espacios de liderazgo y toma de decisiones, con formación, mentorías y networking.

- **Programas:** Academia de Liderazgo, conferencias y eventos, podcast, talleres y charlas, investigación y book club.
- **Hitos:**
  - 2020: formación en liderazgo para adolescentes.
  - 2021: Proeza Podcast.
  - 2023: revista Voces Femeninas.
  - 2024: Proeza Academy.
  - 2025: Proeza Latam.
- **Públicos de la web:**
  1. Mujeres jóvenes y adolescentes que quieren sumarse.
  2. Empresas, colegios y organizaciones que contratan conferencias y talleres.
  3. Aliadas y comunidad.

## 2. Webs de referencia

> **Nota sobre el método:** la red de este entorno no permitía abrir los sitios directamente. El análisis se basa en búsquedas web, en las vitrinas de premios de diseño donde aparecen esas webs y en el conocimiento público de cómo están estructuradas. Antes de presentarlo a la junta, conviene revisar cada sitio en vivo, porque estas webs cambian con frecuencia.

| Organización | Por qué es referente | Qué tomamos para Proeza |
|---|---|---|
| **Girl Up** (girlup.org) | Liderazgo de adolescentes, el público más parecido a Proeza. Dirige a dos públicos distintos (chicas y donantes) con llamadas a la acción separadas. | Hero con un mensaje de propósito en una frase y dos acciones: una para las participantes y otra para las organizaciones. |
| **Vital Voices** (vitalvoices.org) | Liderazgo de mujeres a escala global. Fuerte en historias y en programas presentados uno por uno. | Programas como lista navegable con una descripción corta de cada uno, sin páginas largas. |
| **Women Deliver** (womendeliver.org) | Rebranding de la agencia Shape con morados, amarillos y naranjas. Muy cerca de la paleta de Proeza. | Validación de la paleta: violeta, naranja y tonos cálidos funcionan para una causa seria sin perder energía. |
| **Womankind Worldwide** (womankind.org.uk) | Destacado en DesignRush: color vivo e ilustración lúdica para hablar de fuerza y solidaridad. | Elementos gráficos tipo sticker (rayo, destello, estallido) y un tono festivo pero firme. |
| **Laboratoria** (laboratoria.la) | ONG latinoamericana de mujeres jóvenes. Tiene una ruta clara del "quiero sumarme" al formulario. | Bloque final "Súmate" con un formulario corto de tres campos y una sola acción. |
| **Chicas Poderosas** | Comunidad regional latinoamericana de liderazgo femenino. Su identidad es de comunidad y laboratorios. | Lenguaje de comunidad ("súmate", "nosotras") y presencia regional (Latam). |
| **Fondo Semillas** (México) | Fondo feminista con un posicionamiento político explícito. | Una sección propia para explicar cómo entendemos el feminismo, con citas, sin diluir el mensaje. |
| **WomenStrong International** | Ganadora de premios de diseño: sistema visual unificado y optimizado para móvil. | Un sistema de diseño estricto con los tokens del manual y móvil primero. |

### Patrones que se repiten en las webs que funcionan

1. **Propósito en la primera pantalla:** una frase y dos llamadas a la acción, una por público.
2. **Prueba de trayectoria:** línea de tiempo, cifras o historias. Proeza tiene línea de tiempo; faltan cifras (ver pendientes).
3. **Programas fáciles de escanear:** nombre, a quién va dirigido y una frase. El detalle aparece al hacer clic.
4. **Espacio B2B:** un bloque dedicado a empresas y organizaciones, que es la fuente de ingresos (conferencias y talleres).
5. **Voz y postura:** las organizaciones feministas que mejor comunican dicen claramente qué defienden.
6. **Cierre con una sola acción:** formulario corto o newsletter.
7. **Rendimiento y accesibilidad:** imágenes ligeras, buen contraste y lectura cómoda en móvil.

## 3. Cómo se interpretó el manual de marca

| Manual | Aplicación en la web |
|---|---|
| Paleta: `#ff6722` `#fe9e1c` `#ffe2c5` `#8c61e0` `#bb98f6` `#dcbbff` `#fda6ff` `#ffffff` | Son las variables CSS de la web. Cada sección usa un color de fondo de la paleta. |
| Azul eléctrico en los títulos y lima en los stickers (aparecen en las piezas del manual aunque no figuran en la paleta) | Azul `#0A2EE6` para títulos y botones. Lima `#E4FFA8` para stickers y acentos. |
| Títulos en Cy Grotesk Grand Negrita | Cy Grotesk Grand es una fuente de Canva y no tiene licencia web libre. Se usa **Archivo Expanded 800/900**, la alternativa abierta más parecida. Si consiguen la licencia web de Cy Grotesk Grand, basta con cargarla: ya es la primera opción en el CSS. |
| Subtítulos en Poppins Semi Negrita y cuerpo en Poppins Normal | Se aplica tal cual. |
| Párrafos largos en Normal; negrita o cursiva para resaltar | Las palabras clave de los principios y de los pilares van en negrita. |
| Logo nuevo en construcción: usar temporalmente @proeza.feminista y no usar el logo anterior | La "pastilla" @proeza.feminista es el logo en la cabecera y el pie. El logo anterior no aparece en ninguna parte. |
| Degradados para fondos (lila → lavanda, durazno → rosa) | Fondo del hero (lila → lavanda) y de la sección Súmate (durazno → rosa). |
| Elementos gráficos: nube, rayo, destello, estallido, papel rasgado y marco de flor (manual y presentación) | Stickers en SVG animados, bordes de papel rasgado entre secciones, nube como fondo del formulario y foto con marco de flor. |

## 4. Animaciones (pocas y con intención)

Librerías: **GSAP 3.15 + ScrollTrigger** y **Lenis 1.3** (scroll suave), cargadas desde jsDelivr con versión fija.

1. **Entrada:** las letras de "Proeza" suben una a una, la foto del grupo se "pega" como un sticker y los stickers aparecen girando.
2. **Línea de tiempo:** la línea rosa se dibuja al hacer scroll y cada hito entra a su lado.
3. **Corazones:** los corazones de los principios, que en la presentación están a medio llenar, se completan al aparecer. Representa el liderazgo que se construye.
4. **"Lo personal es político":** se endereza con el scroll. La cinta naranja acelera según la velocidad del scroll.
5. **Interacciones:** acordeón de programas con el color de cada programa, menú móvil que se abre en círculo y botones que se inclinan como un sticker.
6. **Accesibilidad:** si el dispositivo tiene activado "reducir movimiento", se desactivan las animaciones y el scroll suave, y todo el contenido queda visible.

## 5. Sección del podcast

- **Fuentes:**
  - Feed RSS del programa (`anchor.fm/s/3e8eb474/podcast/rss`): títulos, temporadas y descripciones.
  - Apple Podcasts: enlaces por episodio.
  - Canal de YouTube @proezapodcast: videos y miniaturas.
  - Spotify: enlace al programa y al último episodio.
- **Organización:** 3 pestañas (Temporada 3, 2 y 1) con 31 episodios en total. Cada tarjeta tiene botón de reproducir y enlaces a YouTube, Spotify y Apple.
- **Llamadas a la acción:**
  - "Suscríbete en YouTube" abre directamente el aviso de suscripción (`?sub_confirmation=1`).
  - "Síguenos en Spotify" lleva al programa.
  - Al final de la sección hay una franja de suscripción.
- **Reproducción:** en la web publicada, los videos se reproducen dentro de la página y el reproductor de Spotify aparece integrado. En la vista previa de claude.ai, que no permite reproductores externos, los botones abren YouTube en otra pestaña.
- **Episodios nuevos:** no aparecen solos. La lista está en `assets/js/episodios.js` y hay que actualizarla, igual que las miniaturas en `assets/img/podcast/`.
- **Pendiente:**
  - El episodio T1.E13 ("La Proeza del Amor Propio") no está en YouTube.
  - En el feed, el episodio de neurociencia figura como T2.EP4 y en YouTube como T2.EP3. Conviene unificarlo.

## 6. Datos, fundadora y redes

**«La brecha también se mide» (`#datos`).** Son seis cajas agrupadas en poder político, local, económico y de cuidados. Cada cifra lleva su fuente visible, como hacen Women Deliver y ONU Mujeres. Las barras muestran una línea de paridad al 50 %, para que la distancia se lea sin explicación. Las cifras cuentan desde cero al entrar en pantalla; si la persona pidió menos movimiento, aparecen ya completas.

| Cifra | Fuente |
|---|---|
| 35,8 % de escaños parlamentarios; 18 países con leyes de cuotas o paridad | [ONU Mujeres ALC](https://lac.unwomen.org/es/que-hacemos/liderazgo-y-participacion-politica) |
| 28,7 % de ministras (la mitad en carteras sociales y culturales) | [CEPAL, Observatorio de Igualdad de Género](https://oig.cepal.org/es/indicadores/poder-ejecutivo-porcentaje-mujeres-gabinetes-ministeriales), 2022 |
| 15,4 % de alcaldesas | CEPAL, Observatorio de Igualdad de Género, 2023 |
| 1 de cada 10 empresas con gerenta general; 15 % de cargos gerenciales | BID, 2021 |
| 52,1 % frente a 74,3 % de participación laboral | OIT, Panorama Laboral 2024 |
| Casi el triple de tiempo en trabajo de cuidados no remunerado | CEPAL y OIT, 2024 |

Conviene revisar las cifras una vez al año. El OIG de CEPAL actualiza sus indicadores con regularidad.

**«Quién está detrás» (`#fundadora`).** El texto se armó solo con datos publicados:

- [La Estrella de Panamá, «Claireth Cantillo: cada reconocimiento es una forma de decir sí se puede»](https://www.laestrella.com.pa/vida-y-cultura/claireth-cantillo-cada-reconocimiento-es-una-forma-de-decir-si-se-puede-KD22301218), 2026.
- [Forbes Centroamérica, Mujeres Poderosas 2025](https://forbescentroamerica.com/2025/07/02/conoce-el-listado-de-mujeres-poderosas-de-forbes-centroamerica-2025-el-poder-es-de-ellas/).

Las citas son textuales de la entrevista. La sección sigue el patrón de Vital Voices y Girl Up: historia personal, después trayectoria y al final reconocimientos, porque una persona real con nombre genera más confianza que un párrafo institucional.

**Redes:** Instagram, TikTok, LinkedIn, YouTube y Spotify están en el pie de página, como pastillas con ícono.

## 7. Ronda de ajustes (diciembre 2026)

- Se quitó el tema de violencia de género de talleres, investigación, citas y temas para organizaciones. Solo queda el nombre oficial de la maestría de Claireth en York.
- **Teléfono con código de país** (22 países; Colombia por defecto) en Súmate y en la nueva sección «Conversemos».
- **«Conversemos»:** solicitud de llamada de 30 minutos con motivo, días, horario y zona horaria. Por ahora abre el correo de proeza.feminista@gmail.com con todo listo. Para guardar en una base de datos basta con cambiar `enviarSolicitud()` en `assets/js/main.js`.
- **Bio de Claireth:** reescrita en prosa a partir de la bio que envió Proeza.
- **Blog «Voces de Proeza»:** los 3 artículos publicados en LinkedIn (Sofía Tejada, Isabela Higuera y Katherine Leal), con sus portadas.
- **Fotos reales:** Instagram pide iniciar sesión, así que no se pudieron descargar fotos de ahí.
  - La foto de Claireth viene de la entrevista de La Estrella de Panamá, con crédito.
  - Las del Proyecto ADA vienen de un post de LinkedIn.

## 8. Pendientes para Proeza

- [ ] **Fotos propias** del equipo, talleres y eventos (6–10) para el hero, Nosotras y una galería. Lo ideal es la carpeta original de Instagram.
- [ ] **Foto de Claireth** propia o con permiso de La Estrella de Panamá.
- [ ] **Agenda:** enlace de Google Calendar (Agenda de citas) o una base de datos para las solicitudes de llamada.
- [ ] Nuevos artículos del blog: se agregan copiando una tarjeta `.articulo` en `#blog`.
- [ ] **Logo nuevo:** se reemplaza solo la pastilla `.logo` cuando esté listo.
- [ ] Enlace o PDF de la revista Voces Femeninas.
- [ ] Testimonios de participantes y logos de aliadas u organizaciones clientas.

## Fuentes consultadas

- [DesignRush: Womankind Worldwide](https://www.designrush.com/best-designs/websites/womankind-worldwide-website-design)
- [DesignRush: WomenStrong International](https://www.designrush.com/best-designs/websites/womenstrong-international-website-design)
- [Creative Pool: identidad de Women Deliver por Shape](https://creativepool.com/shape-history/news/shape-deliver-a-bold-new-identity-to-a-controversial-ngo-behindthebrand.30871)
- [Humaan: proyecto web de Vital Voices](https://www.humaan.com/work/vital-voices)
- [Girls Inc: nueva identidad](https://girlsinc.org/news/a-strong-smart-and-bold-new-look)
- [Laboratoria: quiénes somos](https://laboratoria.la/en/quienes-somos/sobre-laboratoria)
- [IJNet: New Ventures Lab de Chicas Poderosas](https://ijnet.org/es/story/el-new-ventures-lab-de-chicas-poderosas-apoya-medios-liderados-por-mujeres-en-am%C3%A9rica-latina)
- [Global Fund for Women: liderazgo feminista interseccional](https://globalfundforwomen.org/latest/article/intersectional-feminist-leadership-and-collective-work-across-borders)
