/* 10 @Autowired: a class can ask for a dependency in its constructor, in a setter or in a field. In the
   container all three receive it; the difference shows when there is no candidate, and when somebody
   creates the class without the container. */
SPRING_LESSON('autowired', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Three places to ask for what a class needs. They look the same until something is missing.', 'Tres lugares para pedir lo que una clase necesita. Parecen iguales hasta que falta algo.'),

  scenes: [
    F(
      B('Three doors for one repository', 'Tres puertas para un repositorio'),
      [
        M('Three classes need a `MemberRepository`, and each one asks for it in a different place: the constructor, a setter and a private field. The container has one candidate, that is, one bean of that type.', 'Tres clases necesitan un `MemberRepository`, y cada una lo pide en un lugar distinto: el constructor, un setter y un campo privado. El contenedor tiene un candidato, es decir, un bean de ese tipo.', { mark: ['ctor:2', 'setter:3', 'field:2', 'repository'], at: 'repository' }),
        M('To create the first one, the container has to call its constructor, and that is when it passes the bean. The object is born with its repository: this is constructor injection.', 'Para crear la primera, el contenedor tiene que llamar a su constructor, y ahí le pasa el bean. El objeto nace con su repositorio: esto es inyección por constructor.', { go: ['memberRepository', 'repository', 'slot-ctor', 'green'], add: [['bean', 'by-ctor', 336, 128, 165, 'constructorService', B('born with it', 'nace con él')], ['inject', 563, 234, 505, 158]], mark: ['ctor:1'], at: 'by-ctor' }),
        M('The second one is created without anything. Then the container sees `@Autowired` on the setter, and calls it with the bean.', 'La segunda se crea sin nada. Después el contenedor ve `@Autowired` en el setter, y lo llama con el bean.', { go: ['memberRepository', 'repository', 'slot-setter', 'green'], add: [['bean', 'by-setter', 336, 216, 165, 'setterService', B('receives it later', 'lo recibe después')], ['inject', 563, 244, 505, 244]], mark: ['setter:1', 'setter:2'], at: 'by-setter' }),
        M('The third one is also created without anything. The container then writes the bean in the field, even though it is `private`.', 'La tercera también se crea sin nada. El contenedor escribe después el bean en el campo, aunque sea `private`.', { go: ['memberRepository', 'repository', 'slot-field', 'green'], add: [['bean', 'by-field', 336, 304, 165, 'fieldService', B('receives it later', 'lo recibe después')], ['inject', 563, 254, 505, 330]], mark: ['field:1', 'field:2'], at: 'by-field' }),
      ],
      B('Once the context has started, all three have the same bean and work the same. But that does not tell you which door is better.', 'Cuando el contexto terminó de arrancar, las tres tienen el mismo bean y funcionan igual. Que funcionen no dice qué puerta conviene.'),
    ),
    F(
      B('When there is no candidate', 'Cuando no hay candidato'),
      [
        M('Now nobody gave this container a repository. `ConstructorService` asks for one, and there is no bean of that type.', 'Ahora nadie le dio un repositorio a este contenedor. `ConstructorService` pide uno, y no hay ningún bean de ese tipo.', { go: ['MemberRepository?', 'need:2', 'missing', 'orange'], mark: ['need:2', 'missing'], at: 'missing' }),
        M('A dependency is required, unless you say otherwise. So the context does not start, and the exception names the type that is missing.', 'Lo que se pide es obligatorio, salvo que digas otra cosa. Entonces el contexto no arranca, y la excepción nombra el tipo que falta.', { add: [['cross', 697, 180, 12], ['card', 35, 197, 290, 40, 'NoSuchBeanDefinitionException', '', 'red']], mark: ['missing'], at: 'broken' }),
        M('In another container the receipts are missing, but `PaymentService` said `required = false`. The container does not call the setter, and the field keeps the value that it had.', 'En otro contenedor faltan los recibos, pero `PaymentService` dijo `required = false`. El contenedor no llama al setter, y el campo se queda con el valor que tenía.', { go: ['required = false', 'pay:2', 'slot-pay', 'orange'], add: [['bean', 'payment', 400, 290, 150, 'paymentService', '"no receipt"']], mark: ['pay:1', 'pay:2'], at: 'payment' }),
        M('`DeskService` says it with the type: `Optional`. Its constructor does run, and it receives an empty `Optional`.', '`DeskService` lo dice con el tipo: `Optional`. Su constructor sí corre, y recibe un `Optional` vacío.', { go: ['Optional.empty', 'none', 'slot-desk', 'green'], add: [['bean', 'desk', 562, 290, 150, 'deskService', 'Optional.empty']], mark: ['desk-code:2'], at: 'desk' }),
      ],
      B('An optional dependency starts without the bean, but it does not warn you: if you forgot to declare it, nothing fails. Use it only when the class can really work without it.', 'Una dependencia opcional arranca sin el bean, pero no te avisa: si te olvidaste de declararlo, nada falla. Usala solo cuando la clase de verdad puede trabajar sin él.'),
    ),
    F(
      B('The same classes, without Spring', 'Las mismas clases, sin Spring'),
      [
        M('A test creates the services with `new`. The constructor of the first one asks for a repository, so the test passes one: `onlyZoe`. Without it, this line does not compile.', 'Un test crea los servicios con `new`. El constructor del primero pide un repositorio, así que el test le pasa uno: `onlyZoe`. Sin él, esta línea no compila.', { go: ['onlyZoe', 'code:1', 'slot-ctor', 'orange'], add: [['object', 'by-ctor', 430, 126, 250, 'ConstructorService', 'repository = onlyZoe']], mark: ['code:1'], at: 'by-ctor' }),
        M('The second one asks for nothing when it is created, and compiles. But nobody reads its `@Autowired` here, and its field stays `null`.', 'El segundo no pide nada al crearse, y compila. Pero acá nadie lee su `@Autowired`, y su campo queda en `null`.', { go: ['new', 'code:4', 'slot-field', 'orange'], add: [['object', 'by-field', 430, 298, 250, 'FieldService', 'repository = null']], mark: ['code:4'], at: 'by-field' }),
        M('The test calls the first one, and it greets Zoe.', 'El test llama al primero, y saluda a Zoe.', { go: ['greet(1)', 'code:2', 'by-ctor', 'purple'], mark: ['by-ctor', 'out:1'], at: 'by-ctor' }),
        M('It calls the second one, and only now does it find out that something was missing.', 'Llama al segundo, y recién ahora se entera de que faltaba algo.', { go: ['greet(1)', 'code:5', 'by-field', 'purple'], add: [['cross', 660, 326, 10]], mark: ['by-field', 'out:2'], at: 'by-field' }),
      ],
      B('That is why the documentation recommends the constructor for what is required, and the setter for what may be missing. The field is not wrong for the container: it is uncomfortable for everybody else.', 'Por eso la documentación recomienda el constructor para lo obligatorio, y el setter para lo que puede faltar. El campo no está mal para el contenedor: es incómodo para todos los demás.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = '@AUTOWIRED';

    if (step === 0) {
      let s = k.heading(title, t('Three places to ask, one bean to receive.', 'Tres lugares para pedir, un bean para recibir.')) + k.moment('start');
      s += k.code('ctor', 35, 112, 260, 'ConstructorService.java', ['ConstructorService(', '  MemberRepository repository) {...}'], { size: 11, info: t('The constructor. It is the only one of the class, so it needs no annotation.', 'El constructor. Es el único de la clase, así que no necesita anotación.') });
      s += k.code('setter', 35, 196, 260, 'SetterService.java', ['@Autowired', 'void setRepository(', '  MemberRepository repository) {...}'], { size: 11, info: t('A setter with @Autowired: the container calls it once the object exists.', 'Un setter con @Autowired: el contenedor lo llama cuando el objeto ya existe.') });
      s += k.code('field', 35, 297, 260, 'FieldService.java', ['@Autowired', 'private MemberRepository repository;'], { size: 11, info: t('A private field with @Autowired: no constructor and no setter mention it.', 'Un campo privado con @Autowired: ningún constructor ni setter lo menciona.') });
      s += k.container('container', 320, 104, 405, 268);
      s += k.line(297, 156, 332, 156, C.orange) + k.line(297, 244, 332, 244, C.orange) + k.line(297, 332, 332, 332, C.orange);
      s += k.bean('slot-ctor', 336, 128, 165, t('constructor', 'constructor'), '', { state: 'ghost', info: t('The place of the bean that asks in its constructor.', 'El lugar del bean que pide en su constructor.') });
      s += k.bean('slot-setter', 336, 216, 165, 'setter', '', { state: 'ghost', info: t('The place of the bean that asks in a setter.', 'El lugar del bean que pide en un setter.') });
      s += k.bean('slot-field', 336, 304, 165, t('field', 'campo'), '', { state: 'ghost', info: t('The place of the bean that asks in a field.', 'El lugar del bean que pide en un campo.') });
      s += k.bean('repository', 566, 216, 147, 'memberRepository', 'MemberRepository', { info: t('The only bean of the type that the three ask for: the candidate.', 'El único bean del tipo que piden las tres: el candidato.') });
      return s;
    }

    if (step === 1) {
      const have = k.value('have', 'no') === 'yes', touched = k.state.have !== undefined;
      let s = k.heading(title, have ? t('With the candidate, all three receive it.', 'Con el candidato, los tres lo reciben.') : t('Required: it fails. Optional: it starts.', 'Obligatoria: falla. Opcional: arranca.')) + k.moment('start');
      s += k.code('need', 35, 120, 290, 'ConstructorService.java', ['ConstructorService(', '  MemberRepository repository) {...}'], { size: 11, info: t('It asks for a repository, and does not say that it can do without it: it is required.', 'Pide un repositorio, y no dice que pueda arreglarse sin él: es obligatorio.') });
      s += k.container('broken', 385, 124, 340, 100, 'ApplicationContext', have ? { info: t('The same container, with the repository in its list of classes.', 'El mismo contenedor, con el repositorio en su lista de clases.') } : { state: 'off', info: t('A container without a repository in its list of classes: it does not get to start.', 'Un contenedor sin un repositorio en su lista de clases: no llega a arrancar.') });
      s += k.code('pay', 35, 254, 290, 'PaymentService.java', ['Receipts receipts = m -> "no receipt";', '@Autowired(required = false)', 'void setReceipts(Receipts receipts) {...}'], { size: 11, info: t('Its field has a value from the start. The setter changes it, if somebody calls it.', 'Su campo tiene un valor desde el principio. El setter lo cambia, si alguien lo llama.') });
      s += k.code('desk-code', 35, 353, 290, 'DeskService.java', ['DeskService(', '  Optional<Receipts> receipts) {...}'], { size: 11, info: t('The type of the parameter says that the bean may be missing.', 'El tipo del parámetro dice que el bean puede faltar.') });
      s += k.container('works', 385, 266, 340, 170, 'ApplicationContext', { info: t('Another container. What is missing here is optional, so it starts.', 'Otro contenedor. Lo que falta acá es opcional, así que arranca.') });
      s += k.line(327, 154, 381, 154, C.orange) + k.line(327, 296, 381, 296, C.orange) + k.line(327, 387, 381, 387, C.orange);
      if (have) {
        s += k.bean('missing', 392, 152, 142, 'memberRepository', '', { info: t('The candidate is there.', 'El candidato está.') });
        s += k.bean('one', 560, 152, 158, 'constructorService', 'ConstructorService', { info: t('It received the repository, and the context started.', 'Recibió el repositorio, y el contexto arrancó.') });
        s += k.inject(535, 180, 556, 180);
        s += k.bean('none', 481, 370, 150, 'mailReceipts', 'MailReceipts', { info: t('The only bean of the type Receipts.', 'El único bean del tipo Receipts.') });
        s += k.bean('payment', 400, 290, 150, 'paymentService', t('by its setter', 'por su setter'), { info: t('The container called its setter with the bean.', 'El contenedor llamó a su setter con el bean.') });
        s += k.bean('desk', 562, 290, 150, 'deskService', t('full Optional', 'Optional lleno'), { info: t('Its Optional brings the bean inside.', 'Su Optional trae el bean adentro.') });
        s += k.inject(520, 368, 500, 350) + k.inject(592, 368, 612, 350);
      } else {
        s += k.bean('missing', 440, 152, 230, 'MemberRepository?', '', { state: 'ghost', info: t('There is no bean of this type.', 'No hay ningún bean de este tipo.') });
        s += touched
          ? k.bean('payment', 400, 290, 150, 'paymentService', '"no receipt"', { info: t('Nobody called its setter: it keeps its value.', 'Nadie llamó a su setter: conserva su valor.') }) + k.bean('desk', 562, 290, 150, 'deskService', 'Optional.empty', { info: t('It received an empty Optional.', 'Recibió un Optional vacío.') })
          : k.bean('slot-pay', 400, 290, 150, 'setter', '', { state: 'ghost', info: t('The place of the bean of PaymentService.', 'El lugar del bean de PaymentService.') }) + k.bean('slot-desk', 562, 290, 150, 'Optional', '', { state: 'ghost', info: t('The place of the bean of DeskService.', 'El lugar del bean de DeskService.') });
        s += k.bean('none', 481, 370, 150, 'Receipts?', '', { state: 'ghost', info: t('There is no bean of this type either.', 'Tampoco hay un bean de este tipo.') });
        if (touched) s += k.cross(697, 180, 12) + k.box(35, 197, 290, 40, 'NoSuchBeanDefinitionException', '', C.red);
      }
      k.toggle('have', 'Candidate', 'Candidato', [['no', 'Missing', 'Falta'], ['yes', 'Present', 'Está']], have ? 'yes' : 'no');
      return s;
    }

    const who = k.value('who', 'test'), touched = k.state.who !== undefined, spring = who === 'spring';
    let s = k.heading(title, spring ? t('In the container, nobody sees the difference.', 'En el contenedor, nadie ve la diferencia.') : t('With new, only one says what it needs.', 'Con new, solo uno dice lo que necesita.')) + k.moment('call');
    s += k.code('code', 35, 112, 325, 'AutowiredTest.java', spring
      ? ['context.getBean(ConstructorService.class)', '    .greet(1);', '', 'context.getBean(FieldService.class)', '    .greet(1);']
      : ['new ConstructorService(onlyZoe)', '    .greet(1);', '', 'new FieldService()', '    .greet(1);'], {
      info: spring ? t('The test asks the container for both services.', 'El test le pide los dos servicios al contenedor.') : t('The test, shortened: it creates both services itself.', 'El test, abreviado: crea él mismo los dos servicios.'),
      lines: spring ? {} : { 1: t('Without an argument this line does not compile.', 'Sin un argumento, esta línea no compila.'), 4: t('It compiles, although a repository is missing.', 'Compila, aunque falta un repositorio.') },
    });
    s += k.output('out', 35, 250, 325, 'TERMINAL', spring ? ['Constructor: Hello, Ana', 'Field: Hello, Ana'] : ['Constructor: Hello, Zoe', 'Field: NullPointerException'], { info: t('What the test prints.', 'Lo que imprime el test.') });
    if (spring) {
      s += k.container('container', 395, 104, 330, 270);
      s += k.bean('by-ctor', 430, 126, 250, 'constructorService', 'ConstructorService', { info: t('It received the repository when it was created.', 'Recibió el repositorio al crearse.') });
      s += k.bean('repository', 430, 212, 250, 'memberRepository', 'InMemoryMemberRepository', { info: t('The bean that both received.', 'El bean que recibieron los dos.') });
      s += k.bean('by-field', 430, 298, 250, 'fieldService', 'FieldService', { info: t('The container wrote the repository in its field.', 'El contenedor escribió el repositorio en su campo.') });
      s += k.inject(555, 210, 555, 188) + k.inject(555, 270, 555, 292);
    } else {
      s += k.zone(395, 92, 330, 282, t('NO CONTAINER HERE', 'ACÁ NO HAY CONTENEDOR'));
      if (touched) {
        s += k.object('by-ctor', 430, 126, 250, 'ConstructorService', 'repository = onlyZoe', { info: t('Complete since it was created.', 'Completo desde que se creó.') });
        s += k.object('by-field', 430, 298, 250, 'FieldService', 'repository = null', { info: t('It was created without its repository, and nobody noticed.', 'Se creó sin su repositorio, y nadie se enteró.') });
        s += k.cross(660, 326, 10);
      } else {
        s += k.object('slot-ctor', 430, 126, 250, t('by constructor', 'por constructor'), '', { state: 'ghost', tag: '', info: t('The place of the first service.', 'El lugar del primer servicio.') });
        s += k.object('slot-field', 430, 298, 250, t('by field', 'por campo'), '', { state: 'ghost', tag: '', info: t('The place of the second service.', 'El lugar del segundo servicio.') });
      }
    }
    k.toggle('who', 'Who creates the services', 'Quién crea los servicios', [['test', 'The test, with new', 'El test, con new'], ['spring', 'The container', 'El contenedor']], who);
    return s;
  },

  experiment: B('In the second scene, add the candidate and see who receives it. In the third one, let the container create the services: can you still tell the two doors apart?', 'En la segunda escena, agregá el candidato y mirá quién lo recibe. En la tercera, hacé que los servicios los cree el contenedor: ¿todavía se distinguen las dos puertas?'),

  lab: [
    {
      title: B('The same bean through three doors', 'El mismo bean por tres puertas'),
      text: B('Open the three services and look for where each one asks for its repository. The experiment gives the container the list of classes that it has to turn into beans, with no scanning. In your IDE, put a breakpoint on the first `println`, run it with Debug and open the field `repository` of the three services.', 'Abrí los tres servicios y buscá dónde pide cada uno su repositorio. El experimento le da al contenedor la lista de clases que tiene que convertir en beans, sin component scanning. En tu IDE, poné un breakpoint en el primer `println`, correlo con Debug y abrí el campo `repository` de los tres servicios.'),
      open: ['ConstructorService.java', 'SetterService.java', 'FieldService.java'],
      predict: B('The field of `FieldService` is `private` and has no setter. Will its greeting work?', 'El campo de `FieldService` es `private` y no tiene setter. ¿Va a funcionar su saludo?'),
      scene: 0,
      run: 'threeDoors',
      see: [
        T('All three greet Ana.', 'Los tres saludan a Ana.', 'Constructor: Hello, Ana', 'Setter: Hello, Ana', 'Field: Hello, Ana'),
        I('The three fields have the same object: your debugger shows the same identity number.', 'Los tres campos tienen el mismo objeto: tu debugger muestra el mismo número de identidad.'),
      ],
      why: B('In the three cases the container looks for a bean by the type that is asked for. The door changes how it delivers it, not which one it delivers.', 'En los tres casos el contenedor busca un bean por el tipo que se pide. La puerta cambia cómo lo entrega, no cuál entrega.'),
      limit: B('Here there is only one bean of that type, so there is nothing to choose.', 'Acá hay un solo bean de ese tipo, así que no hay nada que elegir.'),
      change: {
        text: B('In `SetterService`, delete the line `@Autowired` over the setter and run it again.', 'En `SetterService`, borrá la línea `@Autowired` de arriba del setter y volvé a correr.'),
        result: B('The context starts and the first one greets, but then it ends with `FAILED`, because `this.repository` is `null`: without the annotation, the container does not call the setter. Put the line back.', 'El contexto arranca y el primero saluda, pero después termina con `FAILED`, porque `this.repository` es `null`: sin la anotación, el contenedor no llama al setter. Volvé a poner la línea.'),
        covered: 'forgottenAnnotation',
      },
    },
    {
      title: B('A constructor without the annotation', 'Un constructor sin la anotación'),
      text: B('`ConstructorService` does not say `@Autowired` anywhere. The experiment counts its constructors, checks whether one has the annotation, and asks for a greeting.', '`ConstructorService` no dice `@Autowired` en ningún lado. El experimento cuenta sus constructores, mira si alguno tiene la anotación, y le pide un saludo.'),
      open: ['ConstructorService.java', 'AutowiredTest.java'],
      predict: B('The container does not call a setter without the annotation. Why would it call this constructor?', 'A un setter sin la anotación el contenedor no lo llama. ¿Por qué llamaría a este constructor?'),
      scene: 0,
      run: 'oneConstructor',
      see: [T('One constructor, no annotation, and the greeting works.', 'Un constructor, ninguna anotación, y el saludo sale.', 'Constructors: 1', 'With @Autowired? false', 'Hello, Ana')],
      why: B('To create an object you have to call a constructor. If there is only one, the container has no other way, so it looks for what that one asks for. A setter, on the other hand, can be left uncalled.', 'Para crear un objeto hay que llamar a un constructor. Si hay uno solo, el contenedor no tiene otro camino, así que busca lo que ese pide. A un setter, en cambio, se puede no llamarlo.'),
      limit: B('It holds while there is only one. The next experiment adds another.', 'Vale mientras haya uno solo. El próximo experimento agrega otro.'),
    },
    {
      title: B('Two constructors', 'Dos constructores'),
      text: B('At the end of the test class there are two services with the same two constructors. `UnmarkedService` marks neither, and `MarkedService` has `@Autowired` on one.', 'Al final de la clase de test hay dos servicios con los mismos dos constructores. `UnmarkedService` no marca ninguno, y `MarkedService` tiene `@Autowired` en uno.'),
      open: ['AutowiredTest.java'],
      predict: B('With neither one marked, will the container choose the one that it can fill?', 'Sin ninguno marcado, ¿el contenedor va a elegir el que puede completar?'),
      scene: 0,
      run: 'twoConstructors',
      see: [T('Without the mark it does not start. With it, it greets.', 'Sin la marca no arranca. Con ella, saluda.', 'Without @Autowired: BeanCreationException', 'Does it miss a default constructor? true', 'With @Autowired: Hello, Ana')],
      why: B('With several constructors and no mark, the container does not guess: it goes for the default constructor, the one without parameters. This class does not have one. `@Autowired` says which one to use.', 'Con varios constructores y ninguna marca, el contenedor no adivina: va al constructor por defecto, el que no tiene parámetros. Esta clase no lo tiene. `@Autowired` dice cuál usar.'),
      limit: B('If the class had a constructor without parameters, it would start with that one, and with no repository.', 'Si la clase tuviera un constructor sin parámetros, arrancaría con ese, y sin repositorio.'),
    },
    {
      title: B('Take the candidate away', 'Sacá el candidato'),
      text: B('Now the experiment starts three containers, one for each service, and does not put the repository in the list.', 'Ahora el experimento arranca tres contenedores, uno por servicio, y no pone el repositorio en la lista.'),
      open: ['AutowiredTest.java'],
      predict: B('Which of the three doors lets the context start?', '¿Cuál de las tres puertas deja arrancar el contexto?'),
      scene: 1,
      run: 'noCandidate',
      see: [T('None. All three fail for the same reason.', 'Ninguna. Las tres fallan por la misma razón.', 'ConstructorService: NoSuchBeanDefinitionException', 'SetterService: NoSuchBeanDefinitionException', 'FieldService: NoSuchBeanDefinitionException')],
      why: B('`@Autowired` has an attribute, `required`, which is `true` unless you change it. And the parameters of a constructor are required too. The exception that comes out is `UnsatisfiedDependencyException`; the one printed is its cause.', '`@Autowired` tiene un atributo, `required`, que vale `true` si no lo cambiás. Y los parámetros de un constructor también son obligatorios. La excepción que sale es `UnsatisfiedDependencyException`; la que se imprime es su causa.'),
      limit: B('It fails at startup because these beans are created at startup. A bean that is created later fails later.', 'Falla al arrancar porque estos beans se crean al arrancar. Un bean que se crea más tarde falla más tarde.'),
    },
    {
      title: B('A setter that can be left uncalled', 'Un setter que puede quedar sin llamar'),
      text: B('In `PaymentService`, the field `receipts` has a value from the start, and the setter says `@Autowired(required = false)`. The experiment starts one container without `MailReceipts` and another one with it.', 'En `PaymentService`, el campo `receipts` tiene un valor desde el principio, y el setter dice `@Autowired(required = false)`. El experimento arranca un contenedor sin `MailReceipts` y otro con él.'),
      open: ['PaymentService.java', 'MailReceipts.java'],
      predict: B('Without the bean, does the setter receive a `null`, or does it not run?', 'Sin el bean, ¿el setter recibe un `null`, o no corre?'),
      scene: 1,
      run: 'optionalSetter',
      see: [T('The setter runs only once, in the second container.', 'El setter corre una sola vez, en el segundo contenedor.', 'Ana paid: no receipt', 'setReceipts() runs', 'Ana paid: receipt by mail')],
      why: B('When the candidate of a setter with `required = false` is missing, the container does not call it. That is why the value of the field survives.', 'Cuando falta el candidato de un setter con `required = false`, el contenedor no lo llama. Por eso sobrevive el valor del campo.'),
      limit: B('The class works because its field had a value. Without one, the field would be `null`, and the problem would come out on the first payment.', 'La clase funciona porque su campo tenía un valor. Sin él, el campo sería `null`, y el problema aparecería en el primer pago.'),
      change: {
        text: B('In `PaymentService`, leave the annotation as `@Autowired`, without the parentheses, and run it again.', 'En `PaymentService`, dejá la anotación en `@Autowired`, sin los paréntesis, y volvé a correr.'),
        result: B('It ends with `FAILED` before printing anything: the first container does not start, because now the receipts are required.', 'Termina con `FAILED` antes de imprimir nada: el primer contenedor no arranca, porque ahora los recibos son obligatorios.'),
        covered: 'noCandidate',
      },
    },
    {
      title: B('An empty box instead of nothing', 'Una caja vacía en lugar de nada'),
      text: B('`DeskService` asks in its constructor for an `Optional<Receipts>`. `Optional` is a Java class: a box that has one object inside, or none.', '`DeskService` pide en su constructor un `Optional<Receipts>`. `Optional` es una clase de Java: una caja que tiene un objeto adentro, o ninguno.'),
      open: ['DeskService.java'],
      predict: B('Nobody declared a bean of the type `Optional`. Will the container start?', 'Nadie declaró un bean del tipo `Optional`. ¿Va a arrancar el contenedor?'),
      scene: 1,
      run: 'optionalParameter',
      see: [T('It starts in both cases, and the box says which one it is.', 'Arranca en los dos casos, y la caja dice cuál es.', 'Without the bean, is it present? false', 'With the bean, is it present? true')],
      why: B('The container knows `Optional`: it looks for a bean of the type inside, `Receipts`, and builds the box with what it finds. This way the constructor always runs, and the type tells whoever reads it that the bean may be missing.', 'El contenedor conoce `Optional`: busca un bean del tipo de adentro, `Receipts`, y arma la caja con lo que encuentra. Así el constructor corre siempre, y el tipo le dice a quien lo lee que el bean puede faltar.'),
      limit: B('The class has to look inside the box every time. If what is missing has a reasonable default, the setter of the previous step is simpler.', 'La clase tiene que mirar adentro de la caja cada vez. Si lo que falta tiene un valor razonable por defecto, el setter del paso anterior es más simple.'),
    },
    {
      title: B('Without Spring', 'Sin Spring'),
      text: B('This experiment starts no container: it creates `ConstructorService` and `FieldService` with `new` and asks each one for a greeting.', 'Este experimento no arranca ningún contenedor: crea `ConstructorService` y `FieldService` con `new` y le pide un saludo a cada uno.'),
      open: ['AutowiredTest.java', 'FieldService.java'],
      predict: B('One of them is missing its repository. Who will warn you: the compiler, the `new` or the greeting?', 'A uno le falta su repositorio. ¿Quién te avisa: el compilador, el `new` o el saludo?'),
      scene: 2,
      run: 'withoutSpring',
      see: [T('The first one greets Zoe. The second one was created without a complaint, and fails on the call.', 'El primero saluda a Zoe. El segundo se creó sin quejarse, y falla en la llamada.', 'Constructor: Hello, Zoe', 'Field: NullPointerException')],
      why: B('The constructor does not let you create the object without its repository. The field only asks with an annotation, and without the container nobody reads it.', 'El constructor no te deja crear el objeto sin su repositorio. El campo lo pide solo con una anotación, y sin el contenedor no la lee nadie.'),
      limit: B('A constructor makes you pass something, not something good: `new ConstructorService(null)` compiles too.', 'Un constructor te obliga a pasar algo, no algo bueno: `new ConstructorService(null)` también compila.'),
    },
    {
      title: B('What the private field costs', 'Lo que cuesta el campo privado'),
      text: B('It can be done: with reflection, the part of Java that looks at an object from outside and touches its fields by name. Look at the three lines of the experiment.', 'Se puede: con reflection, la parte de Java que mira un objeto desde afuera y toca sus campos por el nombre. Mirá las tres líneas del experimento.'),
      open: ['AutowiredTest.java'],
      predict: B('If tomorrow somebody renames the field, will the compiler warn about this test?', 'Si mañana alguien le cambia el nombre al campo, ¿el compilador va a avisar por este test?'),
      scene: 2,
      run: 'fieldByHand',
      see: [T('It greets Zoe, after three lines that the other service did not need.', 'Saluda a Zoe, después de tres líneas que el otro servicio no necesitó.', 'Field: Hello, Zoe')],
      why: B('The name of the field is a text, `"repository"`, so the compiler does not check it. If the field is renamed, the test fails when it runs.', 'El nombre del campo es un texto, `"repository"`, así que el compilador no lo revisa. Si el campo cambia de nombre, el test falla al correr.'),
      limit: B('The cost is in whoever creates the class without a container, almost always a test. In the container, the first step showed that the field works like the others.', 'El costo lo paga quien crea la clase sin un contenedor, casi siempre un test. En el contenedor, el primer paso mostró que el campo funciona como los otros.'),
    },
  ],

  takeaway: B(
    'A class can ask for a dependency in its constructor, in a setter or in a field with `@Autowired`. If there is no candidate, the context does not start, unless you say that it is optional. Use the constructor for what is required: it needs no annotation when it is the only one, and it also works without Spring.',
    'Una clase puede pedir una dependencia en su constructor, en un setter o en un campo con `@Autowired`. Si no hay candidato, el contexto no arranca, salvo que digas que es opcional. Usá el constructor para lo obligatorio: si es el único no necesita anotación, y también sirve sin Spring.',
  ),

  source: ['Spring Framework 5.3 · Using @Autowired', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-autowired-annotation'],

  terms: [
    {
      id: 'autowired',
      short: B('The annotation that asks the container for a dependency, on a constructor, a setter or a field. The container looks for a bean of that type.', 'La anotación que le pide una dependencia al contenedor, en un constructor, un setter o un campo. El contenedor busca un bean de ese tipo.'),
      more: B('If there is none, the bean cannot be created; if it is a singleton, the context does not start. With `required = false`, the container does not call the setter, or leaves the field as it was.', 'Si no hay ninguno, el bean no se puede crear; si es un singleton, el contexto no arranca. Con `required = false`, el contenedor no llama al setter, o deja el campo como estaba.'),
      match: { en: ['@Autowired'], es: ['@Autowired'] },
      see: ['constructor-injection', 'setter-injection', 'field-injection'],
      scene: 0,
    },
    {
      id: 'constructor-injection',
      short: B('The class asks for what it needs in its constructor, and receives it when it is created.', 'La clase pide lo que necesita en su constructor, y lo recibe al crearse.'),
      more: B('It is the one that the documentation of Spring recommends for what is required. The field can be `final`, and if the class has only one constructor, it does not need `@Autowired`.', 'Es la que recomienda la documentación de Spring para lo obligatorio. El campo puede ser `final`, y si la clase tiene un solo constructor, no necesita `@Autowired`.'),
      match: { en: ['constructor injection'], es: ['inyección por constructor'] },
      see: ['autowired', 'dependency-injection'],
      scene: 0,
    },
    {
      id: 'setter-injection',
      term: B('Setter injection', 'Inyección por setter'),
      short: B('The container creates the object and then calls a setter with `@Autowired`, passing it the bean.', 'El contenedor crea el objeto y después llama a un setter con `@Autowired`, pasándole el bean.'),
      more: B('It fits what may be missing, when the class has a reasonable default value.', 'Sirve para lo que puede faltar, cuando la clase tiene un valor razonable por defecto.'),
      match: { en: ['setter injection'], es: ['inyección por setter'] },
      see: ['autowired', 'constructor-injection'],
      scene: 1,
    },
    {
      id: 'field-injection',
      term: B('Field injection', 'Inyección por campo'),
      short: B('The container creates the object and then writes the bean in a field with `@Autowired`, even if it is private.', 'El contenedor crea el objeto y después escribe el bean en un campo con `@Autowired`, aunque sea privado.'),
      more: B('It is the shortest to write. The cost comes when creating the class without a container: nothing says that something is missing, and to fill the field you need reflection.', 'Es la más corta de escribir. El costo aparece al crear la clase sin un contenedor: nada dice que falta algo, y para completar el campo hace falta reflection.'),
      match: { en: ['field injection'], es: ['inyección por campo'] },
      see: ['autowired', 'constructor-injection'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('One service asks for its repository in the constructor, and another one in a private field with `@Autowired`. Both work in the container. What is the difference?', 'Un servicio pide su repositorio en el constructor, y otro en un campo privado con `@Autowired`. Los dos funcionan en el contenedor. ¿Cuál es la diferencia?'),
      [
        B('The service with the field receives its own repository, not the shared bean', 'El del campo recibe un repositorio propio, no el bean compartido'),
        B('The service with the constructor cannot be created with `new` unless you pass it one', 'El del constructor no se puede crear con `new` sin pasarle uno'),
        B('The service with the field lets the context start without any repository', 'El del campo deja arrancar el contexto cuando no hay un repositorio'),
      ],
      1,
      B('The constructor states what the class needs to anybody who creates it, with Spring or without it. The field asks with an annotation that only the container reads.', 'El constructor le dice lo que necesita la clase a cualquiera que la cree, con Spring o sin él. El campo lo pide con una anotación que solo lee el contenedor.'),
      [
        B('The experiment `threeDoors` compared the three repositories with the bean of the container: they are the same object.', 'El experimento `threeDoors` comparó los tres repositorios con el bean del contenedor: son el mismo objeto.'),
        null,
        B('In `noCandidate` the three doors failed at startup. For it to start you have to write `required = false`.', 'En `noCandidate` las tres puertas fallaron al arrancar. Para que arranque hay que escribir `required = false`.'),
      ],
      tip(
        2,
        at('Two torches for the court. Torch A does not close until you put its battery in. Torch B comes closed, with a note inside: the shop puts in the battery.', 'Dos linternas para la cancha. La linterna A no cierra hasta que le ponés la pila. La B viene cerrada, con una nota adentro: la pila la pone el negocio.', { a: P.B(50, 50, 210, 80, ['Torch A', 'Linterna A']), a1: P.R(105, 138, ['battery here', 'acá va la pila'], 'gold', 100), b: P.B(380, 50, 210, 80, ['Torch B', 'Linterna B'], 'hot'), b1: P.R(435, 138, ['closed', 'cerrada'], 'dim', 100) }),
        at('In the shop, both leave with their battery. One day you receive the two straight from the factory, without going through the shop.', 'En el negocio, las dos salen con su pila. Un día recibís las dos directo de la fábrica, sin pasar por el negocio.', { b1: P.R(435, 138, '?', 'dim', 100), ...P.Q(['Which one shows you that something is missing?', '¿Cuál te muestra que falta algo?'], 'hot', 205) }),
        at('A does not close: you know before the match. B looks ready, and leaves you in the dark when you turn it on. The shop is the container, A is the constructor and B is the private field.', 'La A no cierra: lo sabés antes del partido. La B parece lista, y te deja a oscuras cuando la prendés. El negocio es el contenedor, la A es el constructor y la B es el campo privado.', { a: P.B(50, 50, 210, 80, ['Torch A', 'Linterna A'], 'ok'), b: P.B(380, 50, 210, 80, ['Torch B', 'Linterna B'], 'bad'), b1: P.R(435, 138, 'null', 'bad', 100), ...P.Q(['A tells you in time; B, when you use it', 'la A avisa a tiempo; la B, cuando la usás'], 'ok', 205) }),
      ),
    ),
    Q(
      B('A setter has `@Autowired(required = false)`, and the container has no bean of the type that it asks for. What happens at startup?', 'Un setter tiene `@Autowired(required = false)`, y el contenedor no tiene ningún bean del tipo que pide. ¿Qué pasa al arrancar?'),
      [
        B('The container calls the setter with `null`, and the field is left empty', 'El contenedor llama al setter con `null`, y el campo queda vacío'),
        B('The container creates an object of that type and passes it to the setter', 'El contenedor crea un objeto de ese tipo y se lo pasa al setter'),
        B('The container skips the setter, and the field keeps what it had', 'El contenedor saltea el setter, y el campo conserva lo que tenía'),
      ],
      2,
      B('A setter that is not required does not run if its candidate is missing. That is why it goes well with a field that already has a default value.', 'Un setter que no es obligatorio no corre si falta su candidato. Por eso va bien con un campo que ya tiene un valor por defecto.'),
      [
        B('In `optionalSetter`, the first payment printed `no receipt`: a `null` would have erased that value.', 'En `optionalSetter`, el primer pago imprimió `no receipt`: un `null` habría borrado ese valor.'),
        B('The container only creates what your configuration declares. Without a declared bean, it has nothing to create.', 'El contenedor solo crea lo que declara tu configuración. Sin un bean declarado, no tiene qué crear.'),
        null,
      ],
      tip(
        2,
        at('In the bar of the club the radio is always on. The rule of the day: if a guitarist comes, take them to the stage, and they play instead of the radio.', 'En la cantina del club siempre suena la radio. La regla del día: si viene un guitarrista, llevalo al escenario, y toca en lugar de la radio.', { door: P.B(40, 70, 150, 60, ['the door', 'la puerta']), a: P.A(196, 100, 372, 100), stage: P.B(380, 70, 210, 60, ['the stage', 'el escenario'], 'hot'), now: P.R(435, 138, ['radio', 'radio'], 'gold', 100) }),
        at('Tonight no guitarist came.', 'Esta noche no vino ningún guitarrista.', { door: P.B(40, 70, 150, 60, ['nobody', 'nadie'], 'dim'), a: P.A(196, 100, 372, 100, 'dim'), now: P.R(435, 138, '?', 'dim', 100), ...P.Q(['What is heard in the bar?', '¿Qué se escucha en la cantina?'], 'hot', 205) }),
        at('The radio. Nobody goes up in silence to take its place: the rule simply was not used. The guitarist is the bean, the rule is the setter and the radio is the value of the field.', 'La radio. Nadie sube en silencio a ocupar su lugar: la regla simplemente no se usó. El guitarrista es el bean, la regla es el setter y la radio es el valor del campo.', { a: null, now: P.R(435, 138, ['radio', 'radio'], 'ok', 100), ...P.Q(['the rule was not used', 'la regla no se usó'], 'ok', 205) }),
      ),
    ),
    Q(
      B('A class with `@Service` has a single constructor, which receives a `MemberRepository`, and nowhere does it say `@Autowired`. The container has one repository. What happens?', 'Una clase con `@Service` tiene un solo constructor, que recibe un `MemberRepository`, y no dice `@Autowired` en ningún lado. El contenedor tiene un repositorio. ¿Qué pasa?'),
      [
        B('The context does not start, because the constructor is not marked', 'El contexto no arranca, porque el constructor no está marcado'),
        B('The bean is created, but its repository is left as `null`', 'El bean se crea, pero su repositorio queda en `null`'),
        B('The bean is created, and it receives the repository', 'El bean se crea, y recibe el repositorio'),
      ],
      2,
      B('With only one constructor, the container has no other way to create the object, so it uses that one and looks for what it asks for. The mark is needed when there are several.', 'Con un solo constructor, el contenedor no tiene otra manera de crear el objeto, así que usa ese y busca lo que pide. La marca hace falta cuando hay varios.'),
      [
        B('That happened to `UnmarkedService`, which had two constructors and none of them without parameters.', 'Eso le pasó a `UnmarkedService`, que tenía dos constructores y ninguno sin parámetros.'),
        B('That is what happens to a setter without the annotation. A constructor cannot be skipped: without it there is no object.', 'Eso le pasa a un setter sin la anotación. A un constructor no se lo puede saltear: sin él no hay objeto.'),
        null,
      ],
      tip(
        2,
        at('The clubhouse has two doors on the street. A sign over one says: deliveries here.', 'La sede del club tiene dos puertas a la calle. Un cartel sobre una dice: entregas acá.', { house: P.L(40, 60, 240, 100), hn: P.X(160, 48, ['the clubhouse', 'la sede'], 'dim'), d1: P.B(60, 100, 90, 56, ['door 1', 'puerta 1'], 'ok'), d2: P.B(170, 100, 90, 56, ['door 2', 'puerta 2']), sign: P.R(55, 68, ['deliveries', 'entregas'], 'gold', 100) }),
        at('The boathouse has a single door, and no sign. A delivery arrives.', 'El galpón de los botes tiene una sola puerta, y ningún cartel. Llega una entrega.', { boat: P.L(360, 60, 240, 100), bn: P.X(480, 48, ['the boathouse', 'el galpón'], 'dim'), d3: P.B(435, 100, 90, 56, ['door', 'puerta'], 'hot'), ...P.Q(['Does whoever brings it need the sign?', '¿Quien la trae necesita el cartel?'], 'hot', 200) }),
        at('No: it goes in through the only door. The sign was for choosing, and here there is nothing to choose. The doors are the constructors, and the sign is @Autowired.', 'No: entra por la única puerta. El cartel era para elegir, y acá no hay nada que elegir. Las puertas son los constructores, y el cartel es @Autowired.', { d3: P.B(435, 100, 90, 56, ['door', 'puerta'], 'ok'), ...P.Q(['one door, nothing to choose', 'una puerta, nada que elegir'], 'ok', 200) }),
      ),
    ),
  ],
}));
