/* The terminal line of a lab step, and what each part of it does. A step names an experiment, or the
   application of its lab, with one piece of data; line() writes it for the runner that the reader
   chose, Docker or a JDK, and explain() reads that line part by part, with a drawing of what it
   connects. The texts follow labs/compose.yaml, labs/Dockerfile and labs/Lab.java, and the
   reference of Docker Compose; the drawings use assets/figures.js. */
window.SPRING_COMMANDS = (() => {
  const B = (en, es) => ({ en, es });
  const F = window.SPRING_FIGURES;
  const RUNNERS = ['docker', 'jdk'];

  // What the launcher does besides running experiments and the application: each word goes in the
  // place of the name of the experiment.
  const TOOLS = ['deps', 'package', 'runjar'];
  /* The line of a step. step.run is the name of an experiment, and step.case the one that checks a
     case; step.all runs every one of the lab, step.app starts its application, step.tool is one of
     TOOLS, and step.terminal is a line of its own: a text, or one for each runner. A step that happens
     only in the IDE has no line. */
  function line(step, lab, runner) {
    if (step.terminal) return typeof step.terminal === 'string' ? step.terminal : step.terminal[runner];
    const name = step.app ? 'run' : step.tool || step.run || step.case;
    if (!name && !step.all) return '';
    const what = name ? `${lab} ${name}` : `${lab}`;
    return runner === 'jdk' ? `java Lab.java ${what}` : `docker compose run --rm ${name === 'run' || name === 'runjar' ? '--service-ports ' : ''}lab ${what}`;
  }

  const PARTS = {
    'docker compose': B(
      'Docker Compose. It reads compose.yaml, in this folder, which declares one service, lab: a container with a JDK 17 and Maven, and nothing else.',
      'Docker Compose. Lee compose.yaml, en esta carpeta, que declara un servicio, lab: un contenedor con un JDK 17 y Maven, y nada más.',
    ),
    run: B('Starts a new container of the service for one task; the container ends when the task ends.', 'Arranca un contenedor nuevo del servicio para una tarea; el contenedor termina cuando termina la tarea.'),
    '--rm': B('Removes that container when it ends. What Maven downloaded stays in a volume, for the next run.', 'Borra ese contenedor cuando termina. Lo que descargó Maven queda en un volumen, para la próxima vez.'),
    '--service-ports': B('Publishes the port of the service, 18100, only on 127.0.0.1: your browser reaches the application, and nobody else on the network does.', 'Publica el puerto del servicio, 18100, solo en 127.0.0.1: tu navegador llega a la aplicación, y nadie más de la red.'),
    lab: B('The service. It sees this folder, labs, read only: a change that you save in your editor is there in the next run.', 'El servicio. Ve esta carpeta, labs, solo para leer: un cambio que guardás en tu editor está ahí en la próxima corrida.'),
    java: B('The JDK of your machine. Given a source file, it compiles it in memory and runs it: there is nothing to build first.', 'El JDK de tu máquina. Si le das un archivo fuente, lo compila en memoria y lo corre: no hay nada que construir antes.'),
    'Lab.java': B('The launcher of the kit. It finds the test class that has the experiment, runs it with Maven and shows only what it prints, plus one line with the result.', 'El lanzador del kit. Busca la clase de test que tiene el experimento, la corre con Maven y muestra solo lo que imprime, más una línea con el resultado.'),
  };
  // The launcher, when it does not run an experiment.
  const LAUNCHER = B('The launcher of the kit. It asks Maven for what the last word says, and shows only the result.', 'El lanzador del kit. Le pide a Maven lo que dice la última palabra, y muestra solo el resultado.');
  const labPart = (n) => B(`The number of the lab, the same as the lesson: its code is in the folder lab${n.padStart(2, '0')}.`, `El número del laboratorio, el mismo que el de la lección: su código está en la carpeta lab${n.padStart(2, '0')}.`);
  const TOOL_PARTS = {
    deps: B('Instead of an experiment, shows the dependency tree of the lab: what its pom.xml names and, below each one, what it brought.', 'En lugar de un experimento, muestra el árbol de dependencias del laboratorio: lo que nombra su pom.xml y, debajo de cada una, lo que trajo.'),
    package: B('Instead of an experiment, builds the jar or the war of the lab, whichever its pom.xml says, and shows what is inside.', 'En lugar de un experimento, arma el jar o el war del laboratorio, el que diga su pom.xml, y muestra qué tiene adentro.'),
    runjar: B('Instead of an experiment, builds the jar or the war of the lab and starts it with java -jar on http://127.0.0.1:18100, until you stop it with Ctrl+C.', 'En lugar de un experimento, arma el jar o el war del laboratorio y lo arranca con java -jar en http://127.0.0.1:18100, hasta que lo frenás con Ctrl+C.'),
  };
  const namePart = (name) =>
    TOOL_PARTS[name] ? TOOL_PARTS[name] : name === 'run'
      ? B('Instead of an experiment, starts the application of the lab on http://127.0.0.1:18100, until you stop it with Ctrl+C.', 'En lugar de un experimento, arranca la aplicación del laboratorio en http://127.0.0.1:18100, hasta que la frenás con Ctrl+C.')
      : B('The name of the experiment: the test method that runs. Without it, every experiment of the lab runs.', 'El nombre del experimento: el método de test que se corre. Sin él, corren todos los del laboratorio.');
  // The other lines that a lesson gives, whole.
  const LINES = {
    'cd labs': B('Goes into the labs folder of the kit that you extracted. Every line of the course runs from there, beside compose.yaml and Lab.java.', 'Entra a la carpeta labs del kit que descomprimiste. Todas las líneas del curso se corren desde ahí, al lado de compose.yaml y Lab.java.'),
    'docker compose version': B('Asks Compose for its version. An answer means that Docker is installed; it starts nothing.', 'Le pregunta a Compose su versión. Si contesta, Docker está instalado; no arranca nada.'),
    'java -version': B('Asks the JDK of your machine for its version. It has to say 17.', 'Le pregunta su versión al JDK de tu máquina. Tiene que decir 17.'),
  };

  function explain(text) {
    const parts = [];
    let kind = 'other';
    if (LINES[text]) parts.push({ text, about: LINES[text] });
    else {
      const words = text.split(' ');
      if (words[0] === 'docker' && words[1] === 'compose' && words.includes('lab')) {
        kind = 'docker';
        parts.push({ text: 'docker compose', about: PARTS['docker compose'] });
        words.splice(0, 2);
        while (words.length && words[0] !== 'lab') {
          const w = words.shift();
          if (!PARTS[w]) return null;
          parts.push({ text: w, about: PARTS[w] });
        }
        parts.push({ text: words.shift(), about: PARTS.lab });
      } else if (words[0] === 'java' && words[1] === 'Lab.java') {
        kind = 'jdk';
        parts.push({ text: 'java', about: PARTS.java }, { text: 'Lab.java', about: TOOL_PARTS[words[3]] ? LAUNCHER : PARTS['Lab.java'] });
        words.splice(0, 2);
      } else return null;
      if (!/^\d{1,2}$/.test(words[0] || '')) return null;
      parts.push({ text: words[0], about: labPart(words[0]) });
      if (words[1]) parts.push({ text: words[1], about: namePart(words[1]) });
      if (words[1] === 'run' || words[1] === 'runjar') kind += '-app';
      else if (TOOL_PARTS[words[1]]) kind += '-tool';
    }
    return { line: text, kind, parts, figure: figure(kind, parts) };
  }

  // Left to right: your terminal, what it starts, and the method that runs or what comes out. 480 wide, the width of
  // the column of the lab, so the text is drawn at its own size.
  function figure(kind, parts) {
    if (kind === 'other') return null;
    const app = kind.endsWith('-app'), docker = kind.startsWith('docker'), tool = kind.endsWith('-tool');
    const short = (s, max) => (s.length > max ? s.slice(0, max - 1) + '…' : s);
    const name = parts.at(-1).text, lab = parts.find((p) => /^\d+$/.test(p.text)).text.padStart(2, '0');
    const draw = (t) => {
      const s = [F.box(6, 36, 74, 44, [t('Your', 'Tu'), t('terminal', 'terminal')]), F.arrow(80, 58, 98, 58)];
      let x = 98;
      if (docker) {
        s.push(F.box(98, 36, 86, 44, ['Docker', 'Compose']), F.arrow(184, 58, 202, 58));
        s.push(F.box(202, 8, 272, 100, [], 'gl-frame'), F.label(212, 22, t('new container, JDK 17', 'contenedor nuevo, JDK 17'), 'gl-s'));
        x = 212;
      }
      s.push(F.box(x, 36, 84, 44, [['Lab.java', 'gl-m'], [t('and Maven', 'y Maven'), 'gl-s']]), F.arrow(x + 84, 58, x + 106, 58));
      const w = docker ? 148 : 240;
      s.push(F.box(x + 106, 30, w, 56, app
        ? [[name === 'runjar' ? t('its jar, running', 'su jar, corriendo') : t('the application', 'la aplicación'), 'gl-b'], ['127.0.0.1:18100', 'gl-m gl-s']]
        : tool ? [[name === 'deps' ? t('its libraries', 'sus bibliotecas') : t('its jar, inside', 'su jar, por dentro'), 'gl-b'], [`lab${lab}`, 'gl-s gl-m']]
        : [[t('test method', 'método de test'), 'gl-s'], [short(/^\d+$/.test(name) ? t('all of them', 'todos') : name, docker ? 21 : 32), 'gl-b gl-m'], [`lab${lab}`, 'gl-s gl-m']], 'gl-hot'));
      return F.svg(480, 116, s.join(''));
    };
    return { en: draw((en) => en), es: draw((en, es) => es) };
  }

  return { RUNNERS, TOOLS, line, explain, explainAll: (text) => text.split('\n').map(explain) };
})();
