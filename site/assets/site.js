/* The Prumathe home page: one bilingual document rendered from the data below. The course links
   are relative to data-courses-base on <body>: "../" when this folder sits beside the courses in
   the repository, "" when scripts/build.mjs assembles the published site with the courses inside. */
(() => {
  const B = (en, es) => ({ en, es });
  const base = document.body.dataset.coursesBase ?? '../';
  const repo = 'https://github.com/andresdiegolanda/prumathe';
  const contact = 'prumathe01@gmail.com';

  const site = {
    eyebrow: B('Courses for learning complex technologies', 'Cursos para aprender tecnologías complejas'),
    title: B(
      ['See the mechanism.', 'Test it by hand.', 'Name the limit.'],
      ['Se ve el mecanismo.', 'Se prueba con las manos.', 'Se nombra el límite.'],
    ),
    lead: B(
      'Prumathe makes the technologies that run everyday systems learnable for developers and architects: the ones official documentation explains to people who already understand them. Between that documentation and the person who has to build something with it there is a distance that usually gets covered the hard way, in production. These courses cover it first.',
      'Prumathe vuelve aprendibles las tecnologías que sostienen los sistemas de todos los días, las que la documentación oficial explica para quien ya las entiende. Entre esa documentación y la persona que tiene que construir algo con ellas hay una distancia que suele cubrirse a golpes, en producción. Estos cursos la cubren antes.',
    ),
    facts: [
      B('Open in a browser, no account', 'Se abre en un navegador, sin cuenta'),
      B('Languages indicated in each course', 'Idiomas indicados en cada curso'),
      B('Labs on your own machine', 'Laboratorios en tu propia máquina'),
      B('MIT license', 'Licencia MIT'),
    ],
    coursesTitle: B('The courses', 'Los cursos'),
    coursesIntro: B(
      'Each course is a folder: open it, follow the lessons in order, run the labs. The first lesson of each one explains what the course proves and what your machine needs.',
      'Cada curso es una carpeta: abrila, seguí las lecciones en orden, ejecutá los laboratorios. La lección 00 de cada uno explica qué prueba el curso y qué necesita tu máquina.',
    ),
    courses: [
      {
        slug: 'entra-from-scratch',
        tech: 'Microsoft Entra ID',
        title: B('Microsoft Entra from scratch', 'Microsoft Entra desde cero'),
        text: B(
          'Follow authentication and authorization through an Angular client, a Spring API and PostgreSQL: Windows sign-in and its Primary Refresh Token, PKCE, tokens, scopes, roles, ownership, row security and transaction boundaries.',
          'Seguí la autenticación y la autorización en una app Angular, una API Spring y PostgreSQL: el inicio de sesión de Windows con su Primary Refresh Token, PKCE, tokens, scopes, roles, propiedad de filas, RLS y transacciones.',
        ),
        stats: [B('25 lessons', '25 lecciones'), B('50 local assertions', '50 aserciones locales'), B('Angular and Spring', 'Angular y Spring')],
        needs: B('Node.js 24 and Docker with Compose v2. An Entra practice tenant for the separate online workbook.', 'Node.js 24 y Docker con Compose v2. Un tenant de práctica de Entra para el recorrido en línea separado.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-entra-is.html', B('What it does', 'Qué hace'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'kafka-from-scratch',
        tech: 'Apache Kafka',
        title: B('Kafka from scratch', 'Kafka desde cero'),
        text: B(
          'The log, partitions, replication, consumer groups, exactly once and its boundary, Connect, Streams, security and share groups, on a three-node KRaft cluster that runs in Docker on your computer.',
          'El log, las particiones, la replicación, los grupos de consumidores, exactly once y su frontera, Connect, Streams, seguridad y share groups, sobre un clúster KRaft de tres nodos que corre en Docker en tu computadora.',
        ),
        stats: [B('36 lessons', '36 lecciones'), B('175 lab steps', '175 pasos de lab'), B('Java and Spring Boot', 'Java y Spring Boot')],
        needs: B('Docker Desktop or Docker Engine with Compose v2.', 'Docker Desktop o Docker Engine con Compose v2.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-kafka-is.html', B('What it is', 'Qué es'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'docker-kubernetes-from-scratch',
        tech: 'Docker + Kubernetes',
        title: B('Docker & Kubernetes from scratch', 'Docker y Kubernetes desde cero'),
        text: B(
          'One small HTTP application followed from a process to a Kubernetes deployment: images, volumes, networks, Compose, Pods, Deployments, Services, storage, probes, resources, rollouts and RBAC, on a kind cluster.',
          'Una aplicación HTTP pequeña seguida desde su proceso hasta un despliegue en Kubernetes: imágenes, volúmenes, redes, Compose, Pods, Deployments, Services, almacenamiento, sondas, recursos, rollouts y RBAC, sobre un clúster kind.',
        ),
        stats: [B('25 lessons', '25 lecciones'), B('102 lab steps', '102 pasos de lab'), B('Compose and kind', 'Compose y kind')],
        needs: B('Docker with Linux containers; kind and kubectl for the second half.', 'Docker con contenedores Linux; kind y kubectl para la segunda mitad.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-docker-and-kubernetes-are.html', B('What they are', 'Qué son'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'github-from-scratch',
        tech: 'Git + GitHub',
        title: B('GitHub from scratch', 'GitHub desde cero'),
        text: B(
          'What changes, where and for whom: snapshots, the index, branches, merge and conflicts, remotes, forks, pull requests, reviews, integration strategies, Actions, rules, releases and exposed secrets, with real Git experiments and activities on GitHub.',
          'Qué cambia, dónde y para quién: instantáneas, el index, ramas, merge y conflictos, remotos, forks, pull requests, revisiones, estrategias de integración, Actions, reglas, releases y secretos expuestos, con experimentos reales de Git y actividades en GitHub.',
        ),
        stats: [B('20 lessons', '20 lecciones'), B('14 Git experiments', '14 experimentos Git'), B('6 GitHub activities', '6 actividades en GitHub')],
        needs: B('Git and Node.js; a GitHub account for the service activities, with an account-free alternative.', 'Git y Node.js; una cuenta de GitHub para las actividades del servicio, con alternativa sin cuenta.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-git-and-github-are.html', B('What they are', 'Qué son'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'llm-rag-mcp-from-scratch',
        tech: 'LLM + RAG + MCP',
        title: B('LLMs, RAG & MCP from scratch', 'LLMs, RAG y MCP desde cero'),
        text: B(
          'What a language model does, token by token, and then retrieval with sources, evaluation, prompt injection and MCP tools with consent, on a small open model that runs on your CPU.',
          'Qué hace un modelo de lenguaje, token a token, y después recuperación con fuentes, evaluación, prompt injection y tools MCP con consentimiento, sobre un modelo abierto chico que corre en tu CPU.',
        ),
        stats: [B('26 lessons', '26 lecciones'), B('129 lab steps', '129 pasos de lab'), B('Java and Spring AI', 'Java y Spring AI')],
        needs: B('Docker with Compose v2, about 6 GB of free memory and 9 GB of disk; no API key.', 'Docker con Compose v2, unos 6 GB de memoria libre y 9 GB de disco; sin clave de API.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-llms-rag-and-mcp-are.html', B('What they are', 'Qué son'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'cloudflare-from-scratch',
        tech: 'Cloudflare',
        title: B('Cloudflare from scratch', 'Cloudflare desde cero'),
        text: B(
          'One request followed from DNS to your origin: proxied DNS, TLS, tunnels, Workers, cache, WAF, rate limiting and Access, and state at the edge with KV, D1, R2, Durable Objects, Queues and Workflows, simulated on your machine.',
          'Un pedido seguido desde el DNS hasta tu origen: DNS con proxy, TLS, túneles, Workers, cache, WAF, rate limiting y Access, y estado en el borde con KV, D1, R2, Durable Objects, Queues y Workflows, simulados en tu máquina.',
        ),
        stats: [B('26 lessons', '26 lecciones'), B('129 lab steps', '129 pasos de lab'), B('Workers and Spring Boot', 'Workers y Spring Boot')],
        needs: B('Docker with Compose v2, about 1 GB of free memory and 3 GB of disk; a free Cloudflare account only for the optional steps.', 'Docker con Compose v2, alrededor de 1 GB de memoria libre y 3 GB de disco; una cuenta gratuita de Cloudflare solo para los pasos opcionales.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-cloudflare-is.html', B('What it is', 'Qué es'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'java-developer-certification',
        tech: 'Java',
        title: B('Java SE 21 Developer', 'Java SE 21 Developer'),
        text: B(
          'Preparation for the Oracle exam 1Z0-830, for people who write Java every day and never saw what is underneath. Every concept is one drawing of the code, the stack, the heap and the console, made from a recording of the code running on a pinned JDK. The 53 lessons are all here, from memory to modules, and so is the exam layer: a bank of 428 questions, traps with a name, rounds, and two whole practice exams against the clock.',
          'Preparación del examen 1Z0-830 de Oracle, para quien escribe Java todos los días y nunca vio lo que hay debajo. Cada concepto es un mismo dibujo del código, la pila, el montón y la consola, hecho con una grabación del código corriendo en un JDK fijado. Las 53 lecciones están todas, de la memoria a los módulos, y también la capa de examen: un banco de 428 preguntas, trampas con nombre, rondas y dos exámenes de práctica enteros contra el reloj.',
        ),
        stats: [B('53 of 53 lessons', '53 de 53 lecciones'), B('450 lab steps', '450 pasos de lab'), B('Exam 1Z0-830', 'Examen 1Z0-830')],
        needs: B('Docker with Compose v2 and about 1 GB of disk. No JDK on your machine: the kit brings its own.', 'Docker con Compose v2 y alrededor de 1 GB de disco. Ningún JDK en tu máquina: el kit trae el suyo.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['the-exam.html', B('The exam', 'El examen'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
      {
        slug: 'spring-from-scratch',
        tech: 'Spring',
        title: B('Spring from scratch', 'Spring desde cero'),
        text: B(
          'What the container does with your classes, and what each piece adds on top: beans and their life cycle, proxies and AOP, tests, JDBC and transactions, Spring Boot, JPA, REST, security and Actuator. Every experiment is a JUnit test that you run and change. The kit pins Spring Boot 2.5, a line without open source support, and the lessons say what changed later.',
          'Qué hace el contenedor con tus clases, y qué suma cada pieza encima: los beans y su ciclo de vida, los proxies y AOP, las pruebas, JDBC y las transacciones, Spring Boot, JPA, REST, la seguridad y Actuator. Cada experimento es un test de JUnit que corrés y cambiás. El kit fija Spring Boot 2.5, una línea sin soporte open source, y las lecciones dicen qué cambió después.',
        ),
        stats: [B('58 lessons', '58 lecciones'), B('379 lab steps', '379 pasos de lab'), B('Spring Boot and JUnit 5', 'Spring Boot y JUnit 5')],
        needs: B('Docker with Compose v2, or a JDK 17. An IDE that opens Maven projects, for the steps that use the debugger.', 'Docker con Compose v2, o un JDK 17. Un IDE que abra proyectos Maven, para los pasos que usan el debugger.'),
        links: [
          ['index.html', B('Open the course', 'Abrir el curso'), true],
          ['what-spring-is.html', B('What it is', 'Qué es'), false],
          ['big-picture.html', B('Big picture', 'Panorama'), false],
        ],
      },
    ],
    startLesson: B('Start with lesson 00', 'Empezar por la lección 00'),
    methodTitle: B('Always the same way', 'Siempre de la misma manera'),
    methodIntro: B(
      'A Prumathe course takes a base technology and makes it learnable for developers and architects who work on event-driven systems, Java and Spring, and enterprise integration.',
      'Un curso de Prumathe toma una tecnología de base y la vuelve aprendible para desarrolladores y arquitectos que trabajan en sistemas orientados a eventos, Java y Spring e integración empresarial.',
    ),
    method: [
      {
        title: B('The mechanism is visible', 'Se ve el mecanismo'),
        text: B(
          'Every idea has a visual model you can manipulate: move a pointer, take a broker down, change a key. Intuition first, then the name.',
          'Cada idea tiene un modelo visual que se puede manipular: mover un puntero, hacer caer un broker, cambiar una clave. Primero la intuición, después el nombre.',
        ),
      },
      {
        title: B('You test it by hand', 'Se prueba con las manos'),
        text: B(
          'Every lesson has a real activity on your own machine, with the expected result written before you run it. Local experiments assert real states; a diagram explains a mechanism, it does not prove it ran.',
          'Cada lección tiene una actividad real en tu propia máquina, con el resultado esperado escrito antes de ejecutar. Los experimentos locales verifican estados reales; un diagrama explica un mecanismo, no prueba que se ejecutó.',
        ),
      },
      {
        title: B('The guarantee and its limit are named', 'Se nombra la garantía y su límite'),
        text: B(
          'Every claim says inside which boundary it holds, because what breaks in production is not what the technology does but what it was assumed to do.',
          'Cada afirmación dice dentro de qué frontera vale, porque lo que da problemas en producción no es lo que la tecnología hace, sino lo que se supuso que hacía.',
        ),
      },
      {
        title: B('Two languages, the same content', 'En dos idiomas, el mismo contenido'),
        text: B(
          'Every course is in English and Rioplatense Spanish, with technical terms as they appear in the tools.',
          'Todos los cursos están en inglés y en español rioplatense, con los términos técnicos tal como aparecen en las herramientas.',
        ),
      },
      {
        title: B('Verified and dated', 'Verificado y fechado'),
        text: B(
          'Every statement about a product is checked against its official documentation, versions are pinned, and what was not executed is said.',
          'Cada afirmación sobre un producto se contrasta con su documentación oficial, las versiones se fijan y lo que no se ejecutó se dice.',
        ),
      },
      {
        title: B('Open and portable', 'Abierto y portable'),
        text: B(
          'A course is a folder that opens in a browser, with no account, no server and nothing to install. Each kit declares its tools. MIT license.',
          'Un curso es una carpeta que se abre en un navegador, sin cuenta, sin servidor, sin instalar nada. Cada kit declara sus herramientas. Licencia MIT.',
        ),
      },
    ],
    lessonTitle: B('What a lesson looks like', 'Cómo es una lección'),
    lesson: [
      B('Three scenes explain one idea, each with a rule to take with you.', 'Tres escenas explican una idea, cada una con una regla para llevarse.'),
      B('An interactive model lets you change one variable and predict what happens.', 'Un modelo interactivo te deja cambiar una variable y predecir qué pasa.'),
      B('A lab runs the real thing on your machine, with the expected observation written first.', 'Un laboratorio ejecuta lo real en tu máquina, con la observación esperada escrita antes.'),
      B('A checkpoint with three questions and plausible wrong answers tests the distinction, not the syntax.', 'Un control de tres preguntas con distractores plausibles evalúa la distinción, no la sintaxis.'),
    ],
    lessonNote: B(
      'Progress stays in your browser. Classic, Dark, Reading and Projector appearances. Downloadable notes for reading without a browser.',
      'El avance queda en tu navegador. Apariencias Clásico, Oscuro, Lectura y Proyector. Apuntes descargables para leer sin navegador.',
    ),
    nameTitle: B('The name', 'El nombre'),
    nameText: B(
      'Prumathe is what the Etruscans called Prometheus, who brought people fire and, with fire, the crafts. Here the fire is the technologies that move everyday systems, and bringing it closer means that anyone willing can open them, touch them and understand them.',
      'Prumathe es como los etruscos llamaban a Prometeo, el que le acercó a la gente el fuego y, con el fuego, los oficios. Acá el fuego son las tecnologías que mueven los sistemas de todos los días, y acercarlo quiere decir que cualquiera con ganas pueda abrirlas, tocarlas y entenderlas.',
    ),
    footer: B('Built to understand. Designed to experiment.', 'Hecho para entender. Diseñado para experimentar.'),
    repoLabel: B('Source and courses on GitHub', 'Código y cursos en GitHub'),
    published: B('Published', 'Publicado'),
    contactLabel: B('Contact', 'Contacto'),
    license: B('MIT license', 'Licencia MIT'),
    languageLabel: B('Language', 'Idioma'),
    themeLabel: B('Appearance', 'Apariencia'),
    themeNames: { light: B('Light', 'Claro'), dark: B('Dark', 'Oscuro') },
    skip: B('Skip to content', 'Ir al contenido'),
  };
  // scripts/build.mjs reads this data to write the page as static text, for readers and tools
  // that do not run JavaScript; in a browser the flag is absent and the page renders as usual.
  if (window.PRUMATHE_SITE_DATA) {
    window.PRUMATHE_SITE_DATA.site = site;
    return;
  }

  const mark =
    '<svg viewBox="99 21 142 298" aria-hidden="true"><path d="M131 313V133C176 133 217 159 217 199" fill="none" stroke="var(--green)" stroke-width="36" stroke-linecap="butt" stroke-linejoin="round"/><path d="M131 27C103 59 105 91 131 117C157 91 159 59 131 27Z" fill="var(--orange)"/></svg>';

  let lang = 'en';
  try {
    const asked = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('prumathe-site-language');
    const browser = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
    lang = ['en', 'es'].includes(asked) ? asked : ['en', 'es'].includes(saved) ? saved : browser;
  } catch {}
  let theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

  const L = (v) => v[lang];
  const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const courseLink = (slug, page) => `${base}${slug}/${page}?lang=${lang}`;

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
    document.title = lang === 'en' ? 'Prumathe. Courses for learning complex technologies' : 'Prumathe. Cursos para aprender tecnologías complejas';
    const other = theme === 'light' ? 'dark' : 'light';
    const header = `<header class="top"><a class="brand" href="index.html?lang=${lang}">${mark}<span><strong>Prumathe</strong><small>${e(L(site.eyebrow))}</small></span></a><div class="controls"><div class="switch" role="group" aria-label="${e(L(site.languageLabel))}"><button type="button" data-lang="en" class="${lang === 'en' ? 'on' : ''}" aria-pressed="${lang === 'en'}">EN</button><button type="button" data-lang="es" class="${lang === 'es' ? 'on' : ''}" aria-pressed="${lang === 'es'}">ES</button></div><button type="button" class="ghost" data-theme-toggle aria-label="${e(L(site.themeLabel))}: ${e(L(site.themeNames[other]))}">${e(L(site.themeNames[other]))}</button></div></header>`;
    const hero = `<section class="hero"><span class="eyebrow">${e(L(site.eyebrow))}</span><h1>${L(site.title)
      .map((line, i) => `<span class="${i === 2 ? 'accent' : ''}">${e(line)}</span>`)
      .join('')}</h1><p class="lead">${e(L(site.lead))}</p><ul class="facts">${site.facts.map((f) => `<li>${e(L(f))}</li>`).join('')}</ul></section>`;
    const courses = `<section class="courses" id="courses"><div class="section-head"><span class="eyebrow">${e(L(site.coursesTitle))}</span><p>${e(L(site.coursesIntro))}</p></div><div class="cards">${site.courses
      .map(
        (c) => `<article class="card"><span class="tech">${e(c.tech)}</span><h2>${e(L(c.title))}</h2><p>${e(L(c.text))}</p><ul class="stats">${c.stats.map((s) => `<li>${e(L(s))}</li>`).join('')}</ul><p class="needs">${e(L(c.needs))}</p><div class="actions">${c.links
          .map(([page, label, primary]) => `<a class="btn ${primary ? 'primary' : ''}" href="${courseLink(c.slug, page)}">${e(L(label))}${primary ? ' <span aria-hidden="true">→</span>' : ''}</a>`)
          .join('')}<a class="link" href="${courseLink(c.slug, 'lessons/before-you-start.html')}">${e(L(site.startLesson))}</a></div></article>`,
      )
      .join('')}</div></section>`;
    const method = `<section class="method"><div class="section-head"><span class="eyebrow">${e(L(site.methodTitle))}</span><p>${e(L(site.methodIntro))}</p></div><div class="grid">${site.method
      .map((m, i) => `<article><span class="num">0${i + 1}</span><h3>${e(L(m.title))}</h3><p>${e(L(m.text))}</p></article>`)
      .join('')}</div></section>`;
    const lesson = `<section class="lesson"><div class="section-head"><span class="eyebrow">${e(L(site.lessonTitle))}</span></div><ol class="steps">${site.lesson.map((s) => `<li>${e(L(s))}</li>`).join('')}</ol><p class="note">${e(L(site.lessonNote))}</p></section>`;
    const name = `<section class="name"><div class="section-head"><span class="eyebrow">${e(L(site.nameTitle))}</span></div><div class="name-body">${mark}<p>${e(L(site.nameText))}</p></div></section>`;
    // The published version, when scripts/build.mjs wrote it into the page.
    const at = document.querySelector('meta[name="prumathe-published-at"]')?.content;
    const commit = document.querySelector('meta[name="prumathe-published-commit"]')?.content;
    const published = at ? `<span>${e(L(site.published))} ${e(at)}${commit ? ` · commit <a href="${repo}/commit/${e(commit)}" target="_blank" rel="noopener noreferrer">${e(commit.slice(0, 7))}</a>` : ''}</span>` : '';
    const footer = `<footer class="bottom"><span>${e(L(site.footer))}</span><span><a href="mailto:${contact}">${e(L(site.contactLabel))}: ${contact}</a> · <a href="${repo}" target="_blank" rel="noopener noreferrer">${e(L(site.repoLabel))} ↗</a> · ${e(L(site.license))}</span>${published}</footer>`;
    document.getElementById('app').innerHTML = `<a class="skip-link" href="#courses">${e(L(site.skip))}</a><div class="page">${header}<main id="main">${hero}${courses}<section class="account" data-account hidden></section>${method}${lesson}${name}</main>${footer}</div>`;
    for (const b of document.querySelectorAll('[data-lang]')) {
      b.addEventListener('click', () => {
        lang = b.dataset.lang;
        try {
          localStorage.setItem('prumathe-site-language', lang);
        } catch {}
        history.replaceState(null, '', `?lang=${lang}${theme ? `&theme=${theme}` : ''}`);
        render();
      });
    }
    document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('prumathe-site-theme', theme);
      } catch {}
      history.replaceState(null, '', `?lang=${lang}&theme=${theme}`);
      render();
    });
  }
  render();
})();
