/* The magnifiers of the big picture: a piece opened to show how it works inside, step by step. A
   magnifier sits on its piece, and a stop of a journey can open it on one of its steps (lupa: [id,
   step] in assets/big-picture-data.js); it tells what that journey tells, further inside. Each step
   is a drawing and a caption in both languages, drawn with the helpers of assets/figures.js and the
   colors of assets/big-picture-spring.css: orange is what you write, green what the container keeps,
   purple who calls, blue what Spring adds and decides, red what fails. */
window.SPRING_LUPAS = (() => {
  const { B, svg, box, label, arrow, fig } = window.SPRING_FIGURES;
  const W = 'sp-write', K = 'sp-keep', C = 'sp-call', A = 'sp-add', F = 'sp-fail', OFF = 'gl-dim';
  const s9 = (x) => [x, 'gl-s'], m = (x) => [x, 'gl-m'], sm = (x) => [x, 'gl-s gl-m'], b = (x) => [x, 'gl-b'];
  const on = (cls, now) => cls + (now ? ' sp-now' : '');
  const say = (t, y, en, es, cls = '') => label(12, y, t(en, es), 'gl-s' + (cls ? ' ' + cls : ''));

  /* The life cycle of feeService: nine stations on one line. s.k has the stations that are lit; the
     ones after it are still empty. */
  const life = (s, en, es) => fig((t) => {
    const stations = [
      [t('definitions', 'definiciones'), W], [t('they are changed', 'se cambian'), A], [t('constructor', 'constructor'), K], [t('injection', 'inyección'), K],
      [t('before', 'antes'), A], [t('initialize', 'inicializar'), K], [t('after', 'después'), A], [t('in use', 'en uso'), C], [t('destroy', 'destruir'), K],
    ];
    const at = [[12, 26], [112, 26], [12, 92], [94, 92], [176, 92], [258, 92], [340, 92], [12, 158], [94, 158]];
    let out = label(12, 18, t('once, for all of them', 'una vez, para todas'), 'gl-s') + label(12, 84, t('for each bean: here, feeService', 'por cada bean: acá, feeService'), 'gl-s') + label(12, 150, t('the context is ready', 'el contexto está listo'), 'gl-s');
    stations.forEach(([name, cls], i) => {
      const [x, y] = at[i], w = i < 2 ? 92 : 74, lit = s.k.includes(i), done = i < Math.min(...s.k);
      out += box(x, y, w, 32, [s9(name)], lit ? on(cls, true) : done ? cls : 'gl-next');
      if (![1, 6, 8].includes(i)) out += arrow(x + w, y + 16, at[i + 1][0], at[i + 1][1] + 16, 'gl-plain');
    });
    out += box(222, 14, 186, 56, s.side(t), s.cls || 'gl-frame');
    out += box(186, 148, 222, 42, s.note(t), 'gl-frame');
    return svg(420, 198, out);
  }, B(en, es));

  /* The proxy, a ring around the object. s.call draws the way of the call. */
  const ring = (s, en, es) => fig((t) => {
    let out = box(12, 58, 82, 40, [t('a test', 'un test'), sm(s.asks)], C);
    out += box(140, 26, 268, 116, [], 'sp-ring') + label(150, 42, s.cls, 'gl-s gl-m sp-t-add');
    out += box(262, 58, 132, 60, [m(s.object), s9(t('your object', 'tu objeto'))], K);
    out += arrow(94, 78, 138, 78, 'sp-a-call');
    if (s.extra) out += box(152, 58, 92, 40, s.extra(t), A);
    if (s.go) out += arrow(244, 78, 260, 78, 'sp-a-call');
    if (s.self) out += '<g class="gl-arrow sp-a-fail"><path d="M300 118V132H350V123"/><path class="gl-head" d="M350 118L346 125L354 125Z"/></g>' + label(292, 134, 'this.pay', 'gl-s gl-m sp-t-fail', 'end');
    s.notes(t).forEach((x, i) => { out += label(12, 160 + i * 14, x, 'gl-s'); });
    return svg(420, 182, out);
  }, B(en, es));

  /* A pointcut expression over four methods of the club. */
  const METHODS = ['FeeService.pay(String)', 'FeeService.pay(String, int)', 'FeeService.debtOf(String)', 'BookingService.cancel(int)'];
  const cut = (s, en, es) => fig((t) => {
    let out = box(12, 10, 396, 26, [m(s.expression)], W);
    METHODS.forEach((name, i) => { out += box(12, 50 + i * 28, 236, 22, [sm(name)], s.hits.includes(i) ? on(K, true) : OFF) + label(258, 65 + i * 28, s.why[i](t), 'gl-s' + (s.hits.includes(i) ? ' gl-t-ok' : '')); });
    return svg(420, 164, out);
  }, B(en, es));

  /* The transaction of the charge of Bruno: the proxy, your method, the manager, and two bands, each
     one with its row. A band: open, waiting, commit, rollback, or not there yet. */
  const tx = (s, en, es) => fig((t) => {
    const states = { open: [t('open', 'abierta'), A], waiting: [t('waiting', 'en espera'), OFF], commit: ['commit', K], rollback: ['rollback', F] };
    let out = box(12, 12, 82, 38, [m('charge'), s9('Bruno')], C) + arrow(94, 31, 112, 31, 'sp-a-call');
    out += box(114, 12, 116, 38, [t('interceptor', 'interceptor'), s9(t('inside the proxy', 'adentro del proxy'))], on(A, s.now === 'proxy'));
    out += box(262, 12, 146, 38, [t('your method', 'tu método'), s9(s.method(t))], s.fail ? F : on(K, s.now === 'method'));
    out += s.fail ? arrow(260, 31, 232, 31, 'sp-a-fail') : s.now === 'proxy' ? '' : arrow(230, 31, 260, 31, 'sp-a-call');
    out += box(114, 66, 116, 30, [t('transaction manager', 'transaction manager')].map(s9), on(A, s.now === 'manager')) + arrow(172, 50, 172, 64);
    [['charge', s.first, t('payment', 'pago')], ['record', s.second, t('audit row', 'auditoría')]].forEach(([name, state, row], i) => {
      const y = 108 + i * 34;
      if (!state) return;
      const [word, cls] = states[state[0]];
      out += box(12, y, 396, 28, [], cls) + label(22, y + 18, name, 'gl-s gl-m gl-b') + label(90, y + 18, word, 'gl-s');
      if (state[1]) out += box(262, y + 4, 130, 20, [s9(row)], state[0] === 'rollback' ? 'gl-gone' : state[0] === 'commit' ? K : 'gl-frame');
    });
    out += say(t, 190, ...s.note);
    return svg(420, 198, out);
  }, B(en, es));

  /* The pile of the Environment, from the top, with the values that fee.amount has in each source. */
  const pile = (s, en, es) => fig((t) => {
    const names = [t('command line', 'línea de comandos'), t('system properties', 'properties del sistema'), t('environment variables', 'variables de entorno'), 'application-summer.properties', 'application.properties'];
    let out = label(12, 16, 'fee.amount', 'gl-m gl-b');
    names.forEach((name, i) => {
      const v = s.values[i], there = v !== null, hit = i === s.hit, y = 24 + i * 28;
      out += box(12, y, 236, 24, [], !there ? 'gl-next' : hit ? on(i > 2 ? W : A, true) : OFF) + label(20, y + 16, name, 'gl-s' + (i > 2 ? ' gl-m' : '')) + label(238, y + 16, there ? v || t('it is not here', 'no está') : t('no profile', 'sin profile'), 'gl-s gl-m', 'end');
      const next = s.values.findIndex((x, k) => k > i && x !== null);
      if (there && i < s.hit) out += arrow(262, y + 8, 262, 24 + next * 28 + 6, 'gl-plain');
    });
    out += box(296, 24 + s.hit * 28 - (s.hit === 4 ? 14 : 0), 112, 38, s.bean ? [m('feeService'), sm(`amount = ${s.values[s.hit]}`)] : [t('answer', 'respuesta'), m(s.values[s.hit])], s.bean ? on(K, true) : A);
    out += arrow(250, 36 + s.hit * 28, 294, 36 + s.hit * 28);
    out += say(t, 178, ...s.note);
    return svg(420, 186, out);
  }, B(en, es));

  /* Three decisions of Boot: what each one asks for and what it declares. */
  const conditions = (s, en, es) => fig((t) => {
    let out = box(12, 10, 188, 30, [s9(s.pom(t))], W) + box(212, 10, 196, 30, [s9(s.yours(t))], s.own ? on(W, true) : 'gl-next');
    out += label(12, 56, t('decision', 'decisión'), 'gl-s') + label(124, 56, t('what its condition asks for', 'qué pide su condición'), 'gl-s') + label(302, 56, t('what it declares', 'qué declara'), 'gl-s');
    s.rows.forEach(([name, ask, yes, bean], i) => {
      const y = 62 + i * 32;
      out += box(12, y, 104, 26, [s9(name)], A) + box(122, y, 160, 26, [s9(ask(t))], yes ? K : OFF) + arrow(282, y + 13, 298, y + 13, yes ? '' : 'gl-plain gl-dash') + box(300, y, 108, 26, [sm(bean)], yes ? on(K, true) : 'gl-next');
    });
    out += say(t, 172, ...s.note);
    return svg(420, 180, out);
  }, B(en, es));
  const DS = ['DataSource', (t) => t('a database, and no DataSource', 'una base, y ningún DataSource'), true, 'dataSource'];
  const TPL = ['JdbcTemplate', (t) => t('a DataSource', 'un DataSource'), true, 'jdbcTemplate'];
  const TXM = ['Transaction manager', (t) => t('a DataSource', 'un DataSource'), true, 'transactionManager'];
  const no = (row) => [row[0], row[1], false, row[3]];

  /* The DispatcherServlet and the four pieces that it asks, in the order in which it does. */
  const servlet = (s, en, es) => fig((t) => {
    const helpers = [['HandlerMapping', t('who answers?', '¿quién contesta?')], ['HandlerAdapter', t('calls the method', 'llama al método')], ['HttpMessageConverter', t('writes the body', 'escribe el cuerpo')]];
    let out = box(12, 66, 92, 44, [t('request', 'request'), sm('/members/1')], s.k === 0 ? on(C, true) : C) + arrow(104, 88, 122, 88, 'sp-a-call');
    out += box(124, 56, 116, 64, ['DispatcherServlet', s9(s.inside(t))], on(A, s.k === 0));
    helpers.forEach(([name, what], i) => {
      const y = 10 + i * 52, lit = s.k === i + 1;
      out += box(276, y, 132, 42, [name, s9(what)], lit ? on(A, true) : i + 1 < s.k ? A : 'gl-next');
      if (i + 1 <= s.k) out += arrow(240, 72 + i * 16, 274, y + 21, lit ? '' : 'gl-plain');
    });
    out += box(12, 170, 396, 26, [sm(s.shows)], 'gl-frame');
    return svg(420, 204, out);
  }, B(en, es));

  /* The filter chain: the bridge, the chain, and the note with who is calling. */
  const chain = (s, en, es) => fig((t) => {
    const filters = [['BasicAuthenticationFilter', t('who are you?', '¿quién sos?')], ['ExceptionTranslationFilter', t('turns a no into a 401 or a 403', 'convierte un no en 401 o 403')], ['FilterSecurityInterceptor', t('may you?', '¿podés?')]];
    let out = box(12, 10, 126, 32, ['DelegatingFilterProxy', s9(t('the one Tomcat calls', 'el que llama Tomcat'))], on(A, s.k === 0)) + arrow(138, 26, 156, 26);
    out += box(158, 10, 116, 32, ['FilterChainProxy', s9(t('a bean', 'un bean'))], on(A, s.k === 0 || s.k === 4));
    out += box(12, 54, 262, 112, [], 'gl-frame') + label(20, 68, 'SecurityFilterChain', 'gl-s gl-m gl-b') + arrow(216, 42, 216, 53);
    filters.forEach(([name, what], i) => { out += box(20, 74 + i * 30, 246, 26, [], s.lit.includes(i) ? on(A, true) : 'gl-g') + label(26, 91 + i * 30, name, 'gl-s gl-m') + label(260, 91 + i * 30, what.length > 20 ? t('401 or 403', '401 o 403') : what, 'gl-s', 'end'); });
    out += box(290, 10, 118, 58, [s9('SecurityContextHolder'), ...s.holder(t)], s.full ? on(K, true) : 'gl-next');
    out += box(290, 82, 118, 84, s.side(t), 'gl-frame');
    out += say(t, 184, ...s.note);
    return svg(420, 192, out);
  }, B(en, es));

  /* A repository of Spring Data: your interface, the proxy, what is behind it, and the way out. */
  const data = (s, en, es) => fig((t) => {
    let out = box(12, 10, 176, 56, [m('interface FeeRepository'), sm('findByMemberId(long)'), s9(t('+ what it inherits', '+ lo que hereda'))], on(W, s.k < 2));
    out += box(12, 92, 176, 74, [], 'sp-ring') + label(20, 106, t('proxy: the bean feeRepository', 'proxy: el bean feeRepository'), 'gl-s sp-t-add') + arrow(100, 66, 100, 90, 'gl-plain');
    out += box(20, 112, 76, 46, [s9('findByMemberId'), s9(s.k > 0 ? t('a query', 'una consulta') : '...')], s.k === 1 || s.k === 3 ? on(A, true) : s.k > 0 ? A : 'gl-next');
    out += box(102, 112, 78, 46, [['SimpleJpa', 'gl-s gl-m'], ['Repository', 'gl-s gl-m']], s.k === 2 ? on(A, true) : A);
    out += box(228, 10, 180, 56, s.side(t), 'gl-frame');
    out += box(228, 104, 84, 44, ['EntityManager'].map(s9), s.k > 1 ? on(A, true) : 'gl-next') + box(338, 104, 70, 44, [t('table', 'tabla'), sm('FEE')], s.k > 1 ? 'gl-hot' : 'gl-next');
    if (s.k > 1) out += arrow(188, 126, 226, 126, 'sp-a-call') + arrow(312, 126, 336, 126) + label(228, 98, s.sql, 'gl-s gl-m');
    out += say(t, 184, ...s.note);
    return svg(420, 192, out);
  }, B(en, es));

  /* The cache of contexts: three tests, the keys, and the contexts that started. */
  const cache = (s, en, es) => fig((t) => {
    let out = label(12, 16, t('who asks', 'quién pide'), 'gl-s gl-b') + label(150, 16, t('key: the configuration', 'clave: la configuración'), 'gl-s gl-b') + label(296, 16, t('context', 'contexto'), 'gl-s gl-b');
    s.tests.forEach(([name, i, lit]) => { const y = 24 + i * 38; out += box(12, y, 106, 30, [s9(t(...name))], lit ? on(C, true) : C); });
    out += box(142, 24, 122, 106, [], 'gl-frame');
    s.keys.forEach(([name, cls], i) => { const y = 32 + i * 46; out += box(150, y, 106, 34, [sm(name)], cls === 'gone' ? 'gl-gone' : cls) + arrow(256, y + 17, 294, y + 17, cls === 'gone' ? 'sp-a-fail gl-dash' : ''); });
    s.contexts.forEach(([name, cls, y]) => { out += box(296, y, 112, 34, [s9(t(...name))], cls); });
    for (const [i, k, cls] of s.asks) out += arrow(118, 39 + i * 38, 148, 49 + k * 46, cls || 'sp-a-call');
    out += say(t, 150, ...s.note);
    return svg(420, 158, out);
  }, B(en, es));

  return {
    'life-cycle': {
      node: 'beans', title: B('The life cycle of a bean', 'El ciclo de vida de un bean'),
      steps: [
        life({ k: [0], side: (t) => [t('definition of feeService', 'definición de feeService'), s9(t('there is still no object', 'todavía no hay ningún objeto'))], cls: W, note: (t) => [s9(t('A definition says how to make the bean.', 'Una definición dice cómo hacer el bean.'))] },
          'First, only definitions: what method creates feeService, its scope, what initializes it.', 'Primero, solo definiciones: qué método crea feeService, su scope, qué lo inicializa.'),
        life({ k: [1], side: (t) => [m('amount = 15'), s9(t('written in the definition', 'escrito en la definición'))], cls: W, note: (t) => [s9('BeanFactoryPostProcessor')] },
          'Each BeanFactoryPostProcessor can change the definitions. These two stations happen once in each startup.', 'Cada BeanFactoryPostProcessor puede cambiar las definiciones. Estas dos estaciones pasan una vez en cada arranque.'),
        life({ k: [2, 3], side: (t) => [m('feeService'), s9(t('it exists, and has its repository', 'existe, y tiene su repositorio'))], cls: K, note: (t) => [s9(t('What goes in through a setter or a field', 'Lo que entra por un setter o por un campo')), s9(t('arrives after the constructor.', 'llega después del constructor.'))] },
          'The constructor runs, and the object exists. Then it receives what it asked for through setters and fields.', 'Corre el constructor, y el objeto existe. Después recibe lo que pidió por setters y campos.'),
        life({ k: [4, 5, 6], side: (t) => [m('feeService'), s9(t('initialized, and perhaps wrapped', 'inicializado, y quizás envuelto'))], cls: K, note: (t) => [s9(t('Initialize: @PostConstruct, then', 'Inicializar: @PostConstruct, después')), sm('afterPropertiesSet, initMethod')] },
          'Before and after the initialization it goes through each BeanPostProcessor. What the second pass returns is what the container keeps.', 'Antes y después de la inicialización pasa por cada BeanPostProcessor. Lo que devuelve la segunda pasada es lo que guarda el contenedor.'),
        life({ k: [7], side: (t) => [m('feeService'), s9(t('the same object in each call', 'el mismo objeto en cada llamada'))], cls: K, note: (t) => [s9(t('The longest stretch: the initialization', 'El tramo más largo: la inicialización')), s9(t('does not happen again.', 'no se repite.'))] },
          'The bean is ready. From here on there are only calls, to the same object, as many as you want.', 'El bean está listo. De acá en más hay solo llamadas, al mismo objeto, las que quieras.'),
        life({ k: [8], side: (t) => [m('feeService'), s9(t('its last notice', 'su último aviso'))], cls: K, note: (t) => [s9(t('Destroy: @PreDestroy, then', 'Destruir: @PreDestroy, después')), sm('destroy, destroyMethod')] },
          'When the context closes, the container calls the destroy method of each singleton before it lets it go. If nobody closes it, there is no notice.', 'Cuando el contexto se cierra, el contenedor llama al método de destrucción de cada singleton antes de soltarlo. Si nadie lo cierra, no hay aviso.'),
      ],
    },
    proxy: {
      node: 'proxy', title: B('A proxy inside, of the two kinds', 'Un proxy por dentro, de las dos clases'),
      steps: [
        ring({ asks: 'FeeService', cls: 'JDK dynamic proxy', object: 'ClubFeeService', notes: (t) => [t('ClubFeeService has an interface, FeeService: the proxy implements the same one.', 'ClubFeeService tiene una interfaz, FeeService: el proxy implementa la misma.'), t('It is a FeeService, and it is not a ClubFeeService.', 'Es un FeeService, y no es un ClubFeeService.')] },
          'If the class has an interface, the proxy implements it: it is a JDK dynamic proxy. Whoever asks for the class does not find it. With Boot, by default, it is a subclass also here.', 'Si la clase tiene una interfaz, el proxy la implementa: es un JDK dynamic proxy. Quien pide la clase no la encuentra. Con Boot, por defecto, es una subclase también acá.'),
        ring({ asks: 'BookingDesk', cls: 'CGLIB proxy', object: 'BookingDesk', notes: (t) => [t('BookingDesk has no interface: the proxy is a subclass, generated at startup.', 'BookingDesk no tiene interfaz: el proxy es una subclase, generada al arrancar.'), t('It cannot redefine a final method: it never sees the calls to that one.', 'No puede redefinir un método final: nunca ve las llamadas a ese.')] },
          'If it has none, the proxy is a subclass: a CGLIB proxy. That is why the class cannot be final.', 'Si no tiene, el proxy es una subclase: un CGLIB proxy. Por eso la clase no puede ser final.'),
        ring({ asks: 'pay', cls: 'proxy', object: 'ClubFeeService', go: true, extra: (t) => [t('what it adds', 'lo que agrega'), s9(t('one line', 'una línea'))], notes: (t) => [t('The test called a FeeService, and the class has not one line about the proxy.', 'El test llamó a un FeeService, y la clase no tiene ni una línea sobre el proxy.')] },
          'A call to pay reaches the proxy, which runs what it adds and then hands it to your object. It works the same with the two kinds.', 'Una llamada a pay llega al proxy, que corre lo que agrega y después se la pasa a tu objeto. Con las dos clases funciona igual.'),
        ring({ asks: 'payBoth', cls: 'proxy', object: 'ClubFeeService', go: true, self: true, extra: (t) => [t('it adds once', 'agrega una vez'), sm('payBoth')], notes: (t) => [t('If each pay has to go through the proxy, another bean has to call it.', 'Si cada pay tiene que pasar por el proxy, lo tiene que llamar otro bean.')] },
          'payBoth went through the proxy. Inside, this is your object: its two calls to this.pay go straight to it, and the proxy does not see them.', 'payBoth pasó por el proxy. Adentro, this es tu objeto: sus dos llamadas a this.pay van directo a él, y el proxy no las ve.'),
      ],
    },
    pointcut: {
      node: 'aspect', title: B('A pointcut expression, part by part', 'Una pointcut expression, parte por parte'),
      steps: [
        cut({ expression: 'execution(* pay(..))', hits: [0, 1], why: [(t) => t('called pay', 'se llama pay'), (t) => t('called pay', 'se llama pay'), (t) => t('another name', 'otro nombre'), (t) => t('another name', 'otro nombre')] },
          'It describes a signature. The * accepts any return type, pay is the name, and (..) accepts any parameters. It does not say the class, so any one counts.', 'Describe una firma. El * acepta cualquier tipo de retorno, pay es el nombre, y (..) acepta cualquier parámetro. No dice la clase, así que vale cualquiera.'),
        cut({ expression: 'execution(* *(*))', hits: [0, 2, 3], why: [(t) => t('one parameter', 'un parámetro'), (t) => t('two parameters', 'dos parámetros'), (t) => t('one parameter', 'un parámetro'), (t) => t('one parameter', 'un parámetro')] },
          'Each * stands for one thing: one name, one type, one parameter. Between the parentheses it asks for exactly one, and the pay with two is left out.', 'Cada * vale por una cosa: un nombre, un tipo, un parámetro. Entre los paréntesis pide exactamente uno, y el pay de dos queda afuera.'),
        cut({ expression: '@annotation(club.Audited)', hits: [1, 3], why: [(t) => t('without the annotation', 'sin la anotación'), () => '@Audited', (t) => t('without the annotation', 'sin la anotación'), () => '@Audited'] },
          'Not everything is chosen by the signature: @annotation looks at whether the method has an annotation, in any class. With && and || you combine expressions.', 'No todo se elige por la firma: @annotation mira si el método tiene una anotación, en cualquier clase. Con && y || combinás expresiones.'),
      ],
    },
    transaction: {
      node: 'txmanager', title: B('The transaction interceptor', 'El interceptor de transacciones'),
      steps: [
        tx({ now: 'proxy', method: (t) => t('still waiting', 'todavía espera'), note: ['In your method there is no line that opens or confirms.', 'En tu método no hay ninguna línea que abra ni confirme.'] },
          'Inside the proxy goes an interceptor. It received the call to charge and read its annotation, @Transactional. Your method has not started yet.', 'Adentro del proxy va un interceptor. Recibió la llamada a charge y leyó su anotación, @Transactional. Tu método todavía no empezó.'),
        tx({ now: 'manager', first: ['open'], method: (t) => t('now it runs', 'ahora corre'), note: ['The manager keeps the connection of this transaction for the thread.', 'El manager guarda la conexión de esta transacción para el hilo.'] },
          'It asks the transaction manager to open a transaction, and only then lets the call go on. What your method writes goes inside.', 'Le pide al transaction manager que abra una transacción, y recién entonces deja seguir la llamada. Lo que escriba tu método va adentro.'),
        tx({ now: 'manager', first: ['waiting', true], second: ['open', true], method: (t) => t('calls record', 'llama a record'), note: ['Two transactions, two connections in use.', 'Dos transacciones, dos conexiones en uso.'] },
          'record asks for REQUIRES_NEW: its own proxy puts the first transaction on hold and opens a second one. It ends with a commit when record ends.', 'record pide REQUIRES_NEW: su propio proxy deja en espera la primera transacción y abre una segunda. Termina con un commit cuando termina record.'),
        tx({ now: 'proxy', fail: true, first: ['open', true], second: ['commit', true], method: (t) => t('an exception comes out', 'sale una excepción'), note: ['Unchecked: rollback. Checked: commit, unless rollbackFor names it.', 'Sin chequear: rollback. Chequeada: commit, salvo que la nombre rollbackFor.'] },
          'The card is declined and the exception reaches the interceptor, which decides by its type. This one is unchecked: it extends RuntimeException.', 'Rechazan la tarjeta y la excepción llega al interceptor, que decide por su tipo. Esta es sin chequear: extiende RuntimeException.'),
        tx({ now: 'manager', fail: true, first: ['rollback', true], second: ['commit', true], method: (t) => t('it already ended', 'ya terminó'), note: ['The exception goes on to whoever called.', 'La excepción sigue hasta quien llamó.'] },
          'It asks the manager for a rollback: the payment is undone. The second transaction had already ended, and its row stays.', 'Le pide un rollback al manager: el pago se deshace. La segunda transacción ya había terminado, y su fila queda.'),
      ],
    },
    environment: {
      node: 'env', title: B('The Environment and the order of its sources', 'El Environment y el orden de sus fuentes'),
      steps: [
        pile({ values: ['', '', '', null, '20'], hit: 4, note: ['Each source answers whether it has the key.', 'Cada fuente contesta si tiene la clave.'] },
          'Somebody asks for fee.amount. The search starts at the top and goes down. Only the file has it: 20.', 'Alguien pide fee.amount. La búsqueda empieza por arriba y baja. Solo la tiene el archivo: 20.'),
        pile({ values: ['', '', '', '15', '20'], hit: 3, note: ['The file of the profile does not replace the other: both are in the pile.', 'El archivo del profile no reemplaza al otro: los dos están en la pila.'] },
          'With the profile summer there is one more file, above the first one. The search finds the key there, 15, and does not go on.', 'Con el profile summer hay un archivo más, arriba del primero. La búsqueda encuentra ahí la clave, 15, y no sigue.'),
        pile({ values: ['35', '', '30', '15', '20'], hit: 0, note: ['The place in the pile decides, not how important a file seems.', 'Decide el lugar en la pila, no lo importante que parezca un archivo.'] },
          'Now the program starts with --fee.amount=35, and the machine has a variable with 30. The highest one answers: 35.', 'Ahora el programa arranca con --fee.amount=35, y la máquina tiene una variable con 30. Contesta la de más arriba: 35.'),
        pile({ values: ['35', '', '30', '15', '20'], hit: 0, bean: true, note: ['@Value and @ConfigurationProperties ask the same pile.', '@Value y @ConfigurationProperties le preguntan a la misma pila.'] },
          'The bean receives the value when it is created, and keeps it. The ones below are still written: nobody read them.', 'El bean recibe el valor cuando se crea, y se queda con él. Los de abajo siguen escritos: nadie los leyó.'),
      ],
    },
    'auto-configuration': {
      node: 'autoconf', title: B('An auto-configuration and its conditions', 'Una auto-configuration y sus condiciones'),
      steps: [
        conditions({ pom: (t) => t('pom.xml: spring-jdbc, no database', 'pom.xml: spring-jdbc, sin base'), yours: (t) => t('your configuration: no DataSource', 'tu configuración: sin DataSource'), rows: [no(DS), no(TPL), no(TXM)], note: ['There is no connection pool here: with the JDBC starter, this startup fails.', 'Acá no hay un pool de conexiones: con el starter de JDBC, este arranque falla.'] },
          'Three decisions of Boot. Without a database among the libraries, nobody declares the DataSource, and the other two need one. It is not an error: Boot says nothing.', 'Tres decisiones de Boot. Sin una base entre las bibliotecas, nadie declara el DataSource, y las otras dos necesitan uno. No es un error: Boot no dice nada.'),
        conditions({ pom: (t) => t('pom.xml: spring-jdbc and H2', 'pom.xml: spring-jdbc y H2'), yours: (t) => t('your configuration: no DataSource', 'tu configuración: sin DataSource'), rows: [DS, TPL, TXM], note: ['You wrote one dependency, and no @Bean method.', 'Escribiste una dependencia, y ningún método @Bean.'] },
          'With H2, the first condition is met, and Boot declares the DataSource. The other two are evaluated after it, and now they are met too.', 'Con H2 se cumple la primera condición, y Boot declara el DataSource. Las otras dos se evalúan después de esa, y ahora también se cumplen.'),
        conditions({ own: true, pom: (t) => t('pom.xml: spring-jdbc and H2', 'pom.xml: spring-jdbc y H2'), yours: (t) => t('your configuration: a DataSource', 'tu configuración: un DataSource'), rows: [no(DS), TPL, TXM], note: ['It looks at the type, not at the name of the bean.', 'Mira el tipo, no el nombre del bean.'] },
          'If you declare a DataSource, yours is already there when Boot looks: its condition asks for none, and it withdraws from that one. The other two use yours.', 'Si declarás un DataSource, el tuyo ya está cuando Boot mira: su condición pide que no haya ninguno, y se retira de ese. Las otras dos usan el tuyo.'),
      ],
    },
    dispatcher: {
      node: 'dispatcher', title: B('The DispatcherServlet, inside', 'El DispatcherServlet por dentro'),
      steps: [
        servlet({ k: 0, inside: (t) => t('receives them all', 'los recibe a todos'), shows: 'GET /members/1   Accept: application/json' },
          'It is the only servlet, and Tomcat hands it the requests for every address. It has nothing about members: it distributes the work.', 'Es el único servlet, y Tomcat le pasa los requests de cualquier dirección. No tiene nada sobre socios: reparte el trabajo.'),
        servlet({ k: 1, inside: (t) => t('asks', 'pregunta'), shows: 'GET /members/{id}  ->  MemberController.byId(int)' },
          'First it asks the HandlerMapping, which has the list of addresses and methods. If the address is of no controller, no method of the club runs: it ends in a 404.', 'Primero le pregunta al HandlerMapping, que tiene la lista de direcciones y métodos. Si la dirección no es de ningún controller, no corre ningún método del club: termina en un 404.'),
        servlet({ k: 2, inside: (t) => t('hands over the call', 'encarga la llamada'), shows: '"1"  ->  int id = 1  ->  byId(1)' },
          'Then it hands the work to the HandlerAdapter, which completes the parameters and calls your method. If "1" could not be an int, the response would be a 400.', 'Después le pasa el trabajo al HandlerAdapter, que completa los parámetros y llama a tu método. Si "1" no pudiera ser un int, la response sería un 400.'),
        servlet({ k: 3, inside: (t) => t('sends the response', 'manda la response'), shows: 'Member  ->  {"id":1,"name":"Ana"}' },
          'The method returned a Member. A message converter that knows how to write it in the format of the Accept makes the JSON. If there is none, the response is a 406.', 'El método devolvió un Member. Un message converter que lo sabe escribir en el formato del Accept hace el JSON. Si no hay ninguno, la response es un 406.'),
      ],
    },
    filters: {
      node: 'filters', title: B('The filter chain, inside', 'La cadena de filtros por dentro'),
      steps: [
        chain({ k: 0, lit: [], holder: (t) => [s9(t('empty', 'vacío'))], side: (t) => [b('Bruno'), sm('GET /members'), s9(t('user and password', 'usuario y contraseña'))], note: ['The server only knows its filters: the bridge takes the request to a bean.', 'El servidor solo conoce sus filtros: el puente lleva el request a un bean.'] },
          'Tomcat calls the DelegatingFilterProxy, a filter like any other. It looks for a bean, the FilterChainProxy, and hands it the request.', 'Tomcat llama al DelegatingFilterProxy, un filtro como cualquier otro. Este busca un bean, el FilterChainProxy, y le pasa el request.'),
        chain({ k: 1, lit: [0, 1, 2], holder: (t) => [s9(t('empty', 'vacío'))], side: (t) => [t('in order', 'en orden'), s9(t('three of the 15', 'tres de los 15')), s9(t('that the chain has', 'que tiene la cadena')), s9(t('in the lab', 'en el laboratorio'))], note: ['The order is fixed: to decide, it has to be known who is calling.', 'El orden es fijo: para decidir, hay que saber quién llama.'] },
          'The FilterChainProxy goes over its SecurityFilterChain. Each filter does its part and lets the request go on, or answers it and it ends there.', 'El FilterChainProxy recorre su SecurityFilterChain. Cada filtro hace su parte y deja seguir el request, o lo contesta y ahí termina.'),
        chain({ k: 2, lit: [0], full: true, holder: (t) => [b('Bruno'), sm('ROLE_TREASURER')], side: (t) => [s9('UserDetailsService'), s9(t('looks for the user', 'busca al usuario')), s9('PasswordEncoder'), s9(t('compares the hash', 'compara el hash'))], note: ['With a wrong password it ends here: 401.', 'Con la contraseña mal, termina acá: 401.'] },
          'BasicAuthenticationFilter takes the user and the password and has them checked. They match: it leaves the Authentication in the holder. That is authentication.', 'BasicAuthenticationFilter toma el usuario y la contraseña y los hace comprobar. Coinciden: deja el Authentication en el holder. Eso es la autenticación.'),
        chain({ k: 3, lit: [2], full: true, holder: (t) => [b('Bruno'), sm('ROLE_TREASURER')], side: (t) => [sm('/members/**'), s9(t('TREASURER or ADMIN', 'TREASURER o ADMIN')), s9(t('the first rule', 'la primera regla')), s9(t('that matches', 'que coincide'))], note: ['If it says no: 401 if nobody signed in, 403 if it is known who it is.', 'Si dice que no: 401 si no se autenticó nadie, 403 si se sabe quién es.'] },
          'FilterSecurityInterceptor, the last one, reads the rules and decides with the first one that matches. Bruno has the role, and the request goes on to the DispatcherServlet.', 'FilterSecurityInterceptor, el último, lee las reglas y decide con la primera que coincide. Bruno tiene el rol, y el request sigue hasta el DispatcherServlet.'),
        chain({ k: 4, lit: [], holder: (t) => [s9(t('empty again', 'otra vez vacío'))], side: (t) => [t('the response', 'la response'), s9(t('goes back through', 'vuelve por')), s9(t('the same door', 'la misma puerta'))], note: ['The holder is per thread: the next request can use this same one.', 'El holder es por hilo: el próximo request puede usar este mismo.'] },
          'When the request ends, the FilterChainProxy empties the holder: the next request of that thread does not find Bruno.', 'Cuando el request termina, el FilterChainProxy vacía el holder: el próximo request de ese hilo no encuentra a Bruno.'),
      ],
    },
    repository: {
      node: 'repo', title: B('A Spring Data repository, inside', 'Un repositorio de Spring Data por dentro'),
      steps: [
        data({ k: 0, side: (t) => [t('when starting', 'al arrancar'), s9(t('no class of yours implements it', 'ninguna clase tuya la implementa'))], note: ['The one that implements your interface is the proxy, a JDK dynamic proxy.', 'El que implementa tu interfaz es el proxy, un JDK dynamic proxy.'] },
          'You wrote only the interface. At startup, Spring Data creates a proxy that implements it, with an object of its own behind: SimpleJpaRepository.', 'Escribiste solo la interfaz. Al arrancar, Spring Data crea un proxy que la implementa, con un objeto propio detrás: SimpleJpaRepository.'),
        data({ k: 1, side: (t) => [m('find By MemberId'), s9(t('search · condition: memberId = ?', 'buscar · condición: memberId = ?'))], note: ['It checks that the field exists, not that it is what you wanted to ask.', 'Comprueba que el campo exista, no que sea lo que querías preguntar.'] },
          'A method that is not inherited has its name taken apart: findBy is a search, and MemberId, a field of Fee. The query is ready before anybody calls it.', 'A un método que no se hereda le parte el nombre: findBy es una búsqueda, y MemberId, un campo de Fee. La consulta queda lista antes de que alguien la llame.'),
        data({ k: 2, sql: 'INSERT', side: (t) => [m('save(fee)'), s9(t('inherited from JpaRepository', 'heredado de JpaRepository'))], note: ['The number that the database gives goes back to the id of your object.', 'El número que da la base vuelve al id de tu objeto.'] },
          'A call to save reaches the proxy, which hands it to SimpleJpaRepository. It works with the EntityManager, which writes the INSERT.', 'Una llamada a save llega al proxy, que se la pasa a SimpleJpaRepository. Este trabaja con el EntityManager, que escribe el INSERT.'),
        data({ k: 3, sql: 'SELECT ... where member_id = ?', side: (t) => [m('findByMemberId(1)'), s9(t('comes back: a list of Fee', 'vuelve: una lista de Fee'))], note: ['With @Query, the one that runs is the query that you wrote.', 'Con @Query, la que corre es la consulta que escribiste.'] },
          'A call to findByMemberId does not go to that object: the proxy already has its query, and gives it to the EntityManager.', 'Una llamada a findByMemberId no va a ese objeto: el proxy ya tiene su consulta, y se la da al EntityManager.'),
      ],
    },
    'context-cache': {
      node: 'cache', title: B('The context cache, inside', 'El caché de contextos por dentro'),
      steps: [
        cache({ tests: [[['class 1', 'clase 1'], 0, true]], keys: [['ClubConfig', on(A, true)]], contexts: [[['context 1 starts', 'arranca el contexto 1'], on(K, true), 32]], asks: [[0, 0]], note: ['It is in the memory of one JVM: each run starts with it empty.', 'Está en la memoria de una JVM: cada corrida empieza con él vacío.'] },
          'The first class asks for ClubConfig. The cache is empty, so a context starts, and it is kept with that configuration as its key.', 'La primera clase pide ClubConfig. El caché está vacío, así que arranca un contexto, y queda guardado con esa configuración como clave.'),
        cache({ tests: [[['class 1', 'clase 1'], 0], [['class 2', 'clase 2'], 1, true]], keys: [['ClubConfig', on(A, true)]], contexts: [[['context 1', 'contexto 1'], K, 32]], asks: [[1, 0]], note: ['What counts is what they ask for, not how it is written.', 'Cuenta lo que piden, no cómo está escrito.'] },
          'The second one is written in another way and asks for the same thing. The key is there: it receives context 1, and nothing starts.', 'La segunda está escrita de otra manera y pide lo mismo. La clave está: recibe el contexto 1, y no arranca nada.'),
        cache({ tests: [[['class 1', 'clase 1'], 0], [['class 2', 'clase 2'], 1], [['class 3', 'clase 3'], 2, true]], keys: [['ClubConfig', A], ['ZoeConfig', on(A, true)]], contexts: [[['context 1', 'contexto 1'], K, 32], [['context 2 starts', 'arranca el contexto 2'], on(K, true), 78]], asks: [[2, 1]], note: ['Another configuration is another key.', 'Otra configuración es otra clave.'] },
          'The third one asks for another configuration. That key is not there, so a second context starts, with its own beans. The first one stays.', 'La tercera pide otra configuración. Esa clave no está, así que arranca un segundo contexto, con sus propios beans. El primero se queda.'),
        cache({ tests: [[['class 1', 'clase 1'], 0], [['with @DirtiesContext', 'con @DirtiesContext'], 1, true], [['class 3', 'clase 3'], 2]], keys: [['ClubConfig', 'gone'], ['ZoeConfig', A]], contexts: [[['context 1, closed', 'contexto 1, cerrado'], F, 32], [['context 2', 'contexto 2'], K, 78]], asks: [[1, 0, 'sp-a-fail']], note: ['It cleans nothing: it throws the context away.', 'No limpia nada: tira el contexto.'] },
          'A test that leaves a singleton changed says it with @DirtiesContext. When it ends, Spring takes its context out of the cache and closes it. Whoever asks for ClubConfig again pays for another startup.', 'Un test que deja cambiado un singleton lo avisa con @DirtiesContext. Cuando termina, Spring saca su contexto del caché y lo cierra. Quien vuelva a pedir ClubConfig paga otro arranque.'),
      ],
    },
  };
})();
