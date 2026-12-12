import Image from "next/image";
import styles from "./page.module.css";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AndroidIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  ContrastIcon,
  DatabaseIcon,
  DownloadIcon,
  ListIcon,
  PhoneIcon,
  ServerIcon,
  ShieldIcon,
  TargetIcon,
  TransferIcon,
  WalletIcon,
  type IconProps,
} from "@/components/icons";

const apkHref = "/downloads/fingo.apk";

const features: {
  title: string;
  text: string;
  Icon: (props: IconProps) => React.ReactElement;
}[] = [
  {
    title: "Resumen al instante",
    text: "Tu balance total, los ingresos y gastos del periodo y el gasto de la semana, en una sola pantalla.",
    Icon: WalletIcon,
  },
  {
    title: "Registro en segundos",
    text: "Añade un gasto o un ingreso con monto, categoría, descripción y fecha. Puedes editarlo o eliminarlo después.",
    Icon: TransferIcon,
  },
  {
    title: "Presupuestos por categoría",
    text: "Define un límite y un periodo. FINGO calcula el gasto acumulado, lo que te queda y si ya lo excediste.",
    Icon: TargetIcon,
  },
  {
    title: "Historial con búsqueda",
    text: "Busca por descripción y filtra entre ingresos y gastos. El historial se agrupa por día para leerlo fácil.",
    Icon: ListIcon,
  },
  {
    title: "Claro, oscuro o del sistema",
    text: "Elige cómo se ve la app desde tu perfil. La preferencia se guarda y se restaura la próxima vez que entras.",
    Icon: ContrastIcon,
  },
  {
    title: "Tu cuenta, protegida",
    text: "Contraseñas con hash y sesión con token JWT. Cada usuario solo puede ver sus propios movimientos y presupuestos.",
    Icon: ShieldIcon,
  },
];

const screens = [
  {
    src: "/screens/dashboard.png",
    alt: "Pantalla de inicio de FINGO con el balance total, los gastos de la semana y los movimientos recientes",
    title: "Inicio",
    text: "Balance, semana y últimos movimientos.",
  },
  {
    src: "/screens/budgets.png",
    alt: "Pantalla de presupuestos de FINGO con el total del mes y el avance por categoría",
    title: "Presupuestos",
    text: "Límites, gasto acumulado y saldo disponible.",
  },
  {
    src: "/screens/movements.png",
    alt: "Pantalla de movimientos de FINGO con el historial agrupado por día y filtros",
    title: "Movimientos",
    text: "Historial por día con búsqueda y filtros.",
  },
];

const steps = [
  {
    number: "01",
    title: "Crea tu cuenta",
    text: "Regístrate con tu nombre, correo y fecha de nacimiento. Después inicia sesión con tu contraseña.",
  },
  {
    number: "02",
    title: "Registra tus movimientos",
    text: "Añade cada ingreso o gasto con su categoría, fecha y descripción. Todo queda en tu historial.",
  },
  {
    number: "03",
    title: "Toma el control",
    text: "Revisa tu balance, los gastos de la semana y el avance de cada presupuesto para decidir el siguiente paso.",
  },
];

const architecture = [
  {
    Icon: PhoneIcon,
    title: "App móvil",
    stack: "Flutter · Dart",
    detail: "Interfaz en Android e iOS",
  },
  {
    Icon: ServerIcon,
    title: "API REST",
    stack: "FastAPI · Python",
    detail: "Reglas, validación y seguridad",
  },
  {
    Icon: DatabaseIcon,
    title: "Base de datos",
    stack: "PostgreSQL",
    detail: "Usuarios, movimientos y límites",
  },
];

const faqs = [
  {
    question: "¿Cómo instalo el APK?",
    answer:
      "Descarga el archivo, ábrelo desde tus descargas y acepta la instalación. Si Android lo pide, habilita temporalmente «Instalar apps desconocidas» para el navegador o el explorador de archivos. FINGO no está publicado en Google Play.",
  },
  {
    question: "¿Necesito crear una cuenta?",
    answer:
      "Sí. El registro pide nombre, correo, fecha de nacimiento y una contraseña de al menos 8 caracteres. Cuando termines, inicia sesión con ese correo y contraseña.",
  },
  {
    question: "¿Tiene algún costo?",
    answer:
      "No. FINGO es un proyecto gratuito y no incluye anuncios ni suscripciones.",
  },
  {
    question: "¿Dónde se guardan mis datos?",
    answer:
      "En la API y la base de datos PostgreSQL de FINGO. La app envía el token JWT en cada petición y solo recibe los datos de la cuenta autenticada. En el teléfono, el token se guarda con el almacenamiento seguro del sistema.",
  },
  {
    question: "¿Funciona en iPhone?",
    answer:
      "Por ahora solo publicamos el APK para Android. El proyecto está hecho en Flutter y su código contempla otras plataformas, pero no hay una versión de iOS distribuida.",
  },
  {
    question: "¿Puedo usarla sin internet?",
    answer:
      "No. FINGO necesita conexión para autenticarse y para leer o guardar movimientos y presupuestos en el servidor.",
  },
];

const tech = [
  "Flutter",
  "Dart",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "JWT",
  "Swagger",
  "Render",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <div className={styles.nav}>
          <a className={styles.brand} href="#inicio" aria-label="FINGO, inicio">
            <Image
              src="/brand/fingo-symbol.png"
              alt=""
              width={26}
              height={29}
              priority
            />
            <span>FINGO</span>
          </a>

          <nav className={styles.navLinks} aria-label="Navegación principal">
            <a href="#funciones">Funciones</a>
            <a href="#pantallas">Pantallas</a>
            <a href="#proyecto">Proyecto</a>
            <a href="#preguntas">Preguntas</a>
          </nav>

          <div className={styles.navActions}>
            <ThemeToggle className={styles.themeButton} />
            <a className={styles.navCta} href={apkHref} download>
              <AndroidIcon />
              <span>Descargar</span>
            </a>
          </div>
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className={styles.hero}>
          <div className={styles.heroBackdrop} aria-hidden="true" />
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <span className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                Android · Flutter · v1.0.0
              </span>

              <h1>
                Tus finanzas,
                <br />
                <em>bajo control.</em>
              </h1>

              <p className={styles.lead}>
                Registra cada movimiento, define límites por categoría y entiende
                en qué se va tu dinero. Todo desde una app simple, rápida y hecha
                para tus números.
              </p>

              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href={apkHref} download>
                  <AndroidIcon />
                  <span>Descargar APK</span>
                  <span className={styles.buttonMeta}>51 MB</span>
                </a>
                <a className={styles.ghostButton} href="#como-funciona">
                  Ver cómo funciona
                  <ArrowDownIcon />
                </a>
              </div>

              <ul className={styles.heroFacts}>
                <li>
                  <CheckIcon /> Gratis y sin anuncios
                </li>
                <li>
                  <CheckIcon /> Android 7.0 o superior
                </li>
                <li>
                  <CheckIcon /> Tema claro y oscuro
                </li>
              </ul>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.phone}>
                <div className={styles.phoneScreen}>
                  <Image
                    src="/screens/dashboard.png"
                    alt="App FINGO mostrando el balance total, el registro de ingresos y gastos y los movimientos recientes"
                    width={1463}
                    height={3165}
                    priority
                    sizes="(max-width: 900px) 78vw, 300px"
                  />
                </div>
              </div>

              <div className={`${styles.floatCard} ${styles.floatBudget}`}>
                <span className={styles.floatLabel}>Presupuesto del mes</span>
                <strong>$800.000</strong>
                <div className={styles.progress} aria-hidden="true">
                  <span style={{ width: "68%" }} />
                </div>
                <span className={styles.floatMeta}>
                  <span>68 % usado</span>
                  <span>$256.000 libres</span>
                </span>
              </div>

              <div className={`${styles.floatCard} ${styles.floatIncome}`}>
                <span className={styles.floatIcon}>
                  <ArrowUpRightIcon />
                </span>
                <span>
                  <strong>Ingreso registrado</strong>
                  <small>Salario · Nómina</small>
                </span>
                <b className={styles.positive}>+$1.200.000</b>
              </div>
            </div>
          </div>
        </section>

        <section id="funciones" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Funciones</span>
              <h2>Todo lo que necesitas, sin lo que no.</h2>
              <p>
                FINGO reúne lo esencial para entender tu mes: movimientos,
                categorías y presupuestos. Nada más que te distraiga.
              </p>
            </div>

            <div className={styles.featureGrid}>
              {features.map((feature) => {
                const Icon = feature.Icon;
                return (
                  <article key={feature.title} className={styles.featureCard}>
                    <span className={styles.featureIcon}>
                      <Icon />
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pantallas" className={styles.screensSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Pantallas</span>
              <h2>Así se ve por dentro.</h2>
              <p>
                Una interfaz limpia, cifras grandes y una acción principal por
                pantalla. Lo importante siempre a la vista.
              </p>
            </div>

            <div className={styles.screensGrid}>
              {screens.map((screen) => (
                <figure key={screen.title} className={styles.screenCard}>
                  <div className={styles.phoneMini}>
                    <div className={styles.phoneMiniScreen}>
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={1463}
                        height={3165}
                        sizes="(max-width: 860px) 220px, 240px"
                      />
                    </div>
                  </div>
                  <figcaption>
                    <b>{screen.title}</b>
                    <span>{screen.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className={styles.section}>
          <div className={`${styles.container} ${styles.howGrid}`}>
            <div className={styles.howCopy}>
              <span className={styles.eyebrow}>Cómo funciona</span>
              <h2>Empieza en menos de dos minutos.</h2>
              <p className={styles.sectionText}>
                No hay hojas de cálculo ni configuraciones eternas. Crea tu
                cuenta, registra el primer movimiento y deja que la app haga las
                cuentas.
              </p>

              <ol className={styles.steps}>
                {steps.map((step) => (
                  <li key={step.number} className={styles.step}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <a className={styles.textLink} href={apkHref} download>
                Descargar FINGO
                <ArrowRightIcon />
              </a>
            </div>

            <div className={styles.howVisual}>
              <div className={styles.howGlow} aria-hidden="true" />
              <div className={`${styles.phone} ${styles.phoneForm}`}>
                <div className={styles.phoneScreen}>
                  <Image
                    src="/screens/form.png"
                    alt="Formulario de FINGO para registrar un nuevo gasto con categoría, descripción y fecha"
                    width={1463}
                    height={3165}
                    sizes="(max-width: 900px) 70vw, 286px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="descarga" className={styles.downloadSection}>
          <div className={styles.container}>
            <div className={styles.downloadPanel}>
              <div className={styles.downloadRings} aria-hidden="true" />

              <div className={styles.downloadCopy}>
                <span className={styles.downloadEyebrow}>Descarga FINGO</span>
                <h2>Lleva tus finanzas en el bolsillo.</h2>
                <p>
                  Descarga el APK, instálalo en tu Android y empieza a registrar
                  lo que entra y lo que sale. Tus datos quedan en tu cuenta, no
                  en una hoja suelta.
                </p>

                <div className={styles.downloadActions}>
                  <a className={styles.downloadButton} href={apkHref} download>
                    <span className={styles.downloadIcon}>
                      <AndroidIcon />
                    </span>
                    <span className={styles.downloadButtonText}>
                      <b>Descargar APK</b>
                      <small>Versión 1.0.0 · 51 MB</small>
                    </span>
                    <DownloadIcon />
                  </a>
                </div>

                <div className={styles.downloadMeta}>
                  <span>Android 7.0+</span>
                  <span>Instalación directa</span>
                  <span>Gratis</span>
                </div>
              </div>

              <div className={styles.downloadAside}>
                <div className={styles.downloadStep}>
                  <b>1</b>
                  <span>
                    <strong>Descarga el archivo</strong>
                    <small>fingo.apk · 51 MB</small>
                  </span>
                </div>
                <div className={styles.downloadStep}>
                  <b>2</b>
                  <span>
                    <strong>Ábrelo en tu Android</strong>
                    <small>Permite la instalación si el sistema lo pide</small>
                  </span>
                </div>
                <div className={styles.downloadStep}>
                  <b>3</b>
                  <span>
                    <strong>Crea tu cuenta</strong>
                    <small>Inicia sesión y registra tu primer movimiento</small>
                  </span>
                </div>
                <p className={styles.downloadNote}>
                  Al instalar, habilita «Instalar apps desconocidas» para tu
                  navegador o explorador de archivos. Puedes desactivarlo después.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="proyecto" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>El proyecto</span>
              <h2>Una app Flutter, una API FastAPI.</h2>
              <p>
                La app nunca habla directamente con la base de datos. Envía
                peticiones HTTPS a la API, la API valida tu sesión y consulta solo
                los datos de tu usuario. Las contraseñas se guardan con hash y el
                token de acceso dura 30 minutos.
              </p>
            </div>

            <div className={styles.archPanel}>
              <div className={styles.archFlow}>
                {architecture.map((node, index) => {
                  const Icon = node.Icon;
                  return (
                    <div key={node.title} className={styles.archRow}>
                      <div className={styles.archNode}>
                        <span className={styles.archIcon}>
                          <Icon />
                        </span>
                        <strong>{node.title}</strong>
                        <span className={styles.archStack}>{node.stack}</span>
                        <small>{node.detail}</small>
                      </div>

                      {index < architecture.length - 1 && (
                        <div className={styles.archLink} aria-hidden="true">
                          <span>{index === 0 ? "HTTPS · JWT" : "SQL"}</span>
                          <ArrowRightIcon />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className={styles.techRow} aria-label="Tecnologías del proyecto">
                {tech.map((item) => (
                  <span key={item} className={styles.techChip}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.archNotes}>
              <div>
                <ShieldIcon />
                <b>Seguridad</b>
                <span>Token JWT de 30 minutos y contraseñas con hash.</span>
              </div>
              <div>
                <CodeIcon />
                <b>Datos</b>
                <span>Consultas SQL parametrizadas y datos por usuario.</span>
              </div>
              <div>
                <ServerIcon />
                <b>API</b>
                <span>Documentación interactiva disponible con Swagger.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="preguntas" className={styles.section}>
          <div className={`${styles.container} ${styles.faqGrid}`}>
            <div className={styles.faqIntro}>
              <span className={styles.eyebrow}>Preguntas frecuentes</span>
              <h2>Lo que suele preguntarse antes de instalar.</h2>
              <p className={styles.sectionText}>
                Si algo no queda claro, revisa estas respuestas. La descarga está
                más arriba, en la sección de instalación.
              </p>
              <a className={styles.textLink} href="#descarga">
                Ir a la descarga
                <ArrowRightIcon />
              </a>
            </div>

            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details key={faq.question} className={styles.faqItem}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <a href="#inicio" className={styles.brand} aria-label="FINGO, inicio">
              <Image
                src="/brand/fingo-symbol.png"
                alt=""
                width={22}
                height={25}
              />
              <span>FINGO</span>
            </a>
            <p>Tus finanzas, bajo control.</p>
          </div>

          <div className={styles.footerLinks}>
            <a href="#funciones">Funciones</a>
            <a href="#proyecto">Proyecto</a>
            <a href="#preguntas">Preguntas</a>
            <a href={apkHref} download>
              Descargar APK
            </a>
          </div>

          <div className={styles.footerMeta}>
            <span>Hecho con Flutter + FastAPI</span>
            <span>© 2026 FINGO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
