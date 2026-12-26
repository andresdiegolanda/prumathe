/* 04 Several configuration classes: the recipes are split into classes and joined with @Import, which
   brings the beans of the other class to the same container. What connects two beans is the
   parameter of the @Bean method, which asks by type, whatever class declares it. */
SPRING_LESSON('import-configuration', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Split the configuration into classes, and join them again. Then take away the line that joins them, and look at what is missing.', 'Partí la configuración en clases, y volvé a unirlas. Después sacá la línea que las une, y mirá qué falta.'),

  scenes: [
    F(
      B('Two classes, one container', 'Dos clases, un contenedor'),
      [
        M('The recipes of the club are now in two classes. `StorageConfig` says where the members are kept; `ClubConfig`, what the club does with them.', 'Las recetas del club ahora están en dos clases. `StorageConfig` dice dónde se guardan los socios; `ClubConfig`, qué hace el club con ellos.', { mark: ['config:3', 'storage:2'], at: 'storage' }),
        M('To start the container you give it one class only, `ClubConfig`.', 'Para arrancar el contenedor le das una sola clase, `ClubConfig`.', { go: ['ClubConfig', 'config:3', 'container', 'orange'], add: [['arrow', 369, 160, 396, 160, 'orange']], mark: ['config:3'], at: 'container' }),
        M('When reading it, the container finds `@Import(StorageConfig.class)`. That line sends it to read the other class too.', 'Al leerla, el contenedor encuentra `@Import(StorageConfig.class)`. Esa línea lo manda a leer también la otra clase.', { go: ['@Import', 'config:2', 'storage:2', 'blue'], add: [['arrow', 200, 251, 200, 288, 'blue'], ['text', 212, 274, '@Import', 11.5, 'blue', 'start']], mark: ['config:2'], at: 'storage' }),
        M('It ends up with the beans of both, as if everything were written in the same place.', 'Termina con los beans de las dos, como si todo estuviera escrito en el mismo lugar.', { go: ['memberRepository', 'storage:4', 'slot-repository', 'green'], add: [['bean', 'repository', 440, 128, 245, 'memberRepository', 'InMemoryMemberRepository'], ['bean', 'service', 440, 236, 245, 'memberService', 'MemberService']], mark: ['storage:4', 'config:5'], at: 'service' }),
      ],
      B('`@Import` says which other class has to be read, and nothing else. It does not create a second container, and it does not say which bean goes with which.', '`@Import` dice qué otra clase hay que leer, y nada más. No crea un segundo contenedor, ni dice qué bean va con cuál.'),
    ),
    F(
      B('A bean from the other class', 'Un bean de la otra clase'),
      [
        M('Go back to the moment when the service was created. Its method needs a repository, and says so in a parameter. It does not name `StorageConfig`.', 'Volvé al momento en que se creó el servicio. Su método necesita un repositorio, y lo dice en un parámetro. No nombra a `StorageConfig`.', { mark: ['config:5', 'config:6'], at: 'config' }),
        M('The container looks among all its beans for one of the type `MemberRepository`. It finds the one that the other class declared.', 'El contenedor busca entre todos sus beans uno del tipo `MemberRepository`. Encuentra el que declaró la otra clase.', { go: ['MemberRepository', 'config:6', 'repository', 'blue'], mark: ['repository', 'storage:4'], at: 'repository' }),
        M('It calls the method with that bean, and the service is created with its repository inside. The bean comes from one class, and the service that uses it, from the other.', 'Llama al método con ese bean, y el servicio se crea con su repositorio adentro. El bean sale de una clase, y el servicio que lo usa, de la otra.', { go: ['memberRepository', 'repository', 'slot-service', 'green'], add: [['bean', 'service', 440, 236, 245, 'memberService', 'MemberService'], ['inject', 562, 186, 562, 233, B('injection', 'inyección')]], mark: ['config:6'], at: 'service' }),
      ],
      B('The parameter asks by type, not by class of origin. If tomorrow the repository is declared in another imported class, this method stays the same.', 'El parámetro pide por tipo, no por la clase de origen. Si mañana el repositorio se declara en otra clase importada, este método queda igual.'),
    ),
    F(
      B('Without the line that joins them', 'Sin la línea que las une'),
      [
        M('Now somebody deletes the `@Import`. `StorageConfig` is still in the project and still compiles, but nothing leads to it.', 'Ahora alguien borra el `@Import`. `StorageConfig` sigue en el proyecto y sigue compilando, pero nada lleva hasta ella.', { mark: ['config:2'], at: 'storage' }),
        M('The container reads only `ClubConfig`. To create the service it looks for a `MemberRepository`, and nobody declared one.', 'El contenedor lee solo `ClubConfig`. Para crear el servicio busca un `MemberRepository`, y nadie declaró uno.', { go: ['MemberRepository', 'config:6', 'slot-repository', 'red'], add: [['cross', 662, 156, 11]], mark: ['config:6'], at: 'slot-repository' }),
        M('The arrow has no origin, so there is no service, and the whole context does not start. The message says the type that is missing.', 'La flecha no tiene origen, así que no hay servicio, y el contexto entero no arranca. El mensaje dice el tipo que falta.', {
          // The container goes off: a panel over the green one, with what it did not get to have.
          add: [
            ['panel', 398, 106, 329, 204],
            ['pill', 418, 92, 210, B('the context did not start', 'el contexto no arrancó'), 'fail'],
            ['text', 562, 160, B('no repository', 'sin repositorio'), 13, 'muted'],
            ['cross', 662, 156, 11],
            ['arrow', 562, 184, 562, 234, 'red', true],
            ['text', 562, 268, B('no service', 'sin servicio'), 13, 'muted'],
            ['cross', 662, 264, 11],
            ['card', 400, 384, 325, 56, 'No qualifying bean of type', "'club.lab04.MemberRepository' available", 'red'],
          ],
          at: [562, 380],
        }),
      ],
      B('What is missing is the bean, not the `@Import`. If you give both classes to the container when you start it, it works without that line.', 'Lo que falta es el bean, no el `@Import`. Si al arrancar el contenedor le das las dos clases, funciona sin esa línea.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('SEVERAL CONFIGURATION CLASSES', 'VARIAS CLASES DE CONFIGURACIÓN');
    const ask = {
      2: t('The class that has to be read too. It can be a list of classes.', 'La clase que hay que leer también. Puede ser una lista de clases.'),
      6: t('What the method asks for: a bean of this type, wherever it is declared.', 'Lo que pide el método: un bean de este tipo, esté declarado donde esté.'),
    };
    const byParameter = ['@Configuration', '@Import(StorageConfig.class)', 'class ClubConfig {', '  @Bean', '  MemberService memberService(', '      MemberRepository repository) {...}', '}'];
    const storage = (options = {}) => k.code('storage', 35, 292, 330, 'StorageConfig.java', ['@Configuration', 'class StorageConfig {', '  @Bean', '  MemberRepository memberRepository() {...}', '}'], {
      info: t('The infrastructure: where the members are kept. It does not know who will use them.', 'La infraestructura: dónde se guardan los socios. No sabe quién los va a usar.'),
      ...options,
    });
    const joined = () => k.line(200, 251, 200, 288, C.blue) + k.txt(212, 274, '@Import', 11.5, C.blue, 'start', 'font-weight="600"');

    if (step === 0) {
      let s = k.heading(title, t('You give one class, and two are read.', 'Das una clase, y se leen dos.')) + k.moment('start');
      s += k.container('container', 400, 108, 325, 303);
      s += k.code('config', 35, 96, 330, 'ClubConfig.java', byParameter, { info: t('The application: what the club does with its members.', 'La aplicación: qué hace el club con sus socios.'), lines: ask });
      s += storage();
      s += k.bean('slot-repository', 440, 128, 245, t('from one class', 'de una clase'), '', { state: 'ghost', info: t('The place of the bean that StorageConfig declares.', 'El lugar del bean que declara StorageConfig.') });
      s += k.bean('slot-service', 440, 236, 245, t('from the other one', 'de la otra'), '', { state: 'ghost', info: t('The place of the bean that ClubConfig declares.', 'El lugar del bean que declara ClubConfig.') });
      return s;
    }

    if (step === 1) {
      const how = k.value('how', 'parameter'), touched = k.state.how !== undefined, field = how === 'field';
      let s = k.heading(title, field ? t('The class asks, in a field.', 'Pide la clase, en un campo.') : t('The method asks, in a parameter.', 'Pide el método, en un parámetro.')) + k.moment('start');
      s += k.container('container', 400, 108, 325, 303);
      s += k.code('config', 35, 96, 330, field ? 'FieldConfig' : 'ClubConfig.java', field ? ['@Configuration', '@Import(StorageConfig.class)', 'class FieldConfig {', '  @Autowired MemberRepository repository;', '  @Bean', '  MemberService memberService() {...}', '}'] : byParameter, {
        mark: touched ? [field ? 4 : 6] : [],
        info: t('The class that asks for a bean of the other one.', 'La clase que pide un bean de la otra.'),
        lines: field ? { 4: t('The container fills in this field before calling the method.', 'El contenedor completa este campo antes de llamar al método.') } : ask,
      });
      s += joined() + storage();
      s += k.bean('repository', 440, 128, 245, 'memberRepository', 'InMemoryMemberRepository', { info: t('StorageConfig declared it.', 'Lo declaró StorageConfig.') });
      if (touched) s += k.bean('service', 440, 236, 245, 'memberService', 'MemberService', { info: t('It has the repository of the other class inside.', 'Tiene adentro el repositorio de la otra clase.') }) + k.inject(562, 186, 562, 233, { label: t('injection', 'inyección') });
      else s += k.bean('slot-service', 440, 236, 245, t('the service', 'el servicio'), '', { state: 'ghost', info: t('The place of the service that is about to be created.', 'El lugar del servicio que está por crearse.') });
      k.toggle('how', 'Where it asks', 'Dónde lo pide', [['parameter', 'In a parameter', 'En un parámetro'], ['field', 'In a field, @Autowired', 'En un campo, @Autowired']], how);
      return s;
    }

    const given = k.value('given', 'none'), touched = k.state.given !== undefined, starts = given !== 'none', both = given === 'both';
    let s = k.heading(title, both ? t('Both classes given: no import is needed.', 'Dadas las dos clases, no hace falta el import.') : starts ? t('With the import, the arrow has its origin.', 'Con el import, la flecha tiene su origen.') : t('Without the import, the arrow has no origin.', 'Sin el import, la flecha no tiene origen.')) + k.moment('start');
    s += k.container('container', 400, 108, 325, 200, 'ApplicationContext', touched && !starts ? { state: 'off', info: t('The context did not start.', 'El contexto no arrancó.') } : {});
    s += k.code('config', 35, 96, 330, 'ClubConfig.java', byParameter, { off: given === 'import' ? [] : [2], info: t('The class with which the container starts.', 'La clase con la que arranca el contenedor.'), lines: ask });
    s += k.line(369, 160, 396, 160, C.orange);
    s += storage(starts ? {} : { color: C.muted, info: t('It is written, and nobody reads it.', 'Está escrita, y nadie la lee.') });
    if (given === 'import') s += joined();
    if (both) s += k.route([[369, 330], [383, 330], [383, 288], [396, 288]], C.orange);
    if (starts) {
      s += k.bean('repository', 440, 128, 245, 'memberRepository', 'InMemoryMemberRepository', { info: t('StorageConfig was read, so there is a repository.', 'Se leyó StorageConfig, así que hay un repositorio.') });
      s += k.bean('service', 440, 236, 245, 'memberService', 'MemberService', { info: t('It received the repository of the other class.', 'Recibió el repositorio de la otra clase.') });
      s += k.inject(562, 186, 562, 233, { label: t('injection', 'inyección') });
    } else {
      s += k.bean('slot-repository', 440, 128, 245, touched ? '' : t('a repository?', '¿un repositorio?'), '', { state: 'ghost', info: t('No class that was read declares a MemberRepository.', 'Ninguna clase leída declara un MemberRepository.') });
      s += k.bean('slot-service', 440, 236, 245, touched ? '' : t('the service', 'el servicio'), '', { state: 'ghost', info: t('It cannot be created without its repository.', 'No se puede crear sin su repositorio.') });
      s += k.inject(562, 186, 562, 233, { dash: true, color: C.red });
      if (touched) s += k.cross(662, 156, 11) + k.cross(662, 264, 11);
    }
    if (touched) s += k.output('out', 400, 384, 325, 'TERMINAL', starts ? ['Hello, Ana'] : ['No qualifying bean of type', "'club.lab04.MemberRepository' available"], { info: starts ? t('What the service answers.', 'Lo que contesta el servicio.') : t('Part of the message with which the startup fails.', 'Parte del mensaje con el que falla el arranque.') });
    k.toggle('given', 'Which classes are read', 'Qué clases se leen', [['none', 'No @Import', 'Sin @Import'], ['import', 'With @Import', 'Con @Import'], ['both', 'No @Import, both given', 'Sin @Import, le das las dos']], given);
    return s;
  },

  experiment: B('In the second scene, ask for the repository in a field. In the third one, make the arrow appear in two different ways.', 'En la segunda escena, pedí el repositorio en un campo. En la tercera, hacé aparecer la flecha de dos maneras distintas.'),

  lab: [
    {
      title: B('One class goes in, two are read', 'Entra una clase, se leen dos'),
      text: B('Open `ClubConfig` and `StorageConfig`: each one declares one bean. The experiment starts a container with `ClubConfig` only, and lists the names of its beans.', 'Abrí `ClubConfig` y `StorageConfig`: cada una declara un bean. El experimento arranca un contenedor solo con `ClubConfig`, y lista los nombres de sus beans.'),
      open: ['ClubConfig.java', 'StorageConfig.java'],
      predict: B('How many names will there be, and which one do you not expect?', '¿Cuántos nombres va a haber, y cuál no te esperás?'),
      scene: 0,
      run: 'oneEntry',
      see: [T('The two configuration classes, and one bean of each. The imported class has its full name, with the package.', 'Las dos clases de configuración, y un bean de cada una. La clase importada lleva su nombre completo, con el paquete.', 'memberRepository() runs', 'clubConfig', 'club.lab04.StorageConfig', 'memberRepository', 'memberService')],
      why: B('The container read `ClubConfig`, found the `@Import` and read `StorageConfig` too. Each configuration class is also a bean, and that is why they are on the list.', 'El contenedor leyó `ClubConfig`, encontró el `@Import` y leyó también `StorageConfig`. Cada clase de configuración también es un bean, y por eso están en la lista.'),
      limit: B('The list says what there is in the container, not who uses whom. As in other lists of names, the beans that Spring adds for its own work are left out.', 'La lista dice qué hay en el contenedor, no quién usa a quién. Los beans que Spring agrega para su propio trabajo quedan afuera de la lista.'),
    },
    {
      title: B('Ask for it in a parameter', 'Pedirlo en un parámetro'),
      text: B('Look at the method `memberService` of `ClubConfig`: it has a parameter, and calls nobody. In your IDE, put a breakpoint on its `return`, run the experiment with Debug and look at the variable `repository`.', 'Mirá el método `memberService` de `ClubConfig`: tiene un parámetro, y no llama a nadie. En tu IDE, poné un breakpoint en su `return`, corré el experimento con Debug y mirá la variable `repository`.'),
      open: ['ClubConfig.java', 'ImportTest.java'],
      predict: B('Your code never calls that method. Where does its argument come from?', 'Tu código nunca llama a ese método. ¿De dónde sale su argumento?'),
      scene: 1,
      run: 'byParameter',
      see: [
        T('The service greets, and its repository is the bean of the other class.', 'El servicio saluda, y su repositorio es el bean de la otra clase.', 'memberRepository() runs', 'Hello, Ana', 'Is its repository the bean? true'),
        I('When it stops, `repository` already has an `InMemoryMemberRepository`, although `ClubConfig` does not name that class.', 'Cuando se detiene, `repository` ya tiene un `InMemoryMemberRepository`, aunque `ClubConfig` no nombra esa clase.'),
      ],
      why: B('The container calls the method. Before that, it looks for a bean of the type of each parameter, and does not care which class declared it.', 'Al método lo llama el contenedor. Antes busca un bean del tipo de cada parámetro, y no le importa qué clase lo declaró.'),
      limit: B('It worked because there is one repository. If two of the classes that are read declared one, the type would not be enough to choose.', 'Funcionó porque hay un repositorio. Si dos de las clases que se leen declararan uno, el tipo no alcanzaría para elegir.'),
    },
    {
      title: B('Ask for it in a field', 'Pedirlo en un campo'),
      text: B('`FieldConfig`, at the end of the test class, has a field with `@Autowired`: an annotation that asks the container to fill it in with a bean of that type. Its method has no parameters.', '`FieldConfig`, al final de la clase de test, tiene un campo con `@Autowired`: una anotación que le pide al contenedor que lo complete con un bean de ese tipo. Su método no tiene parámetros.'),
      open: ['ImportTest.java'],
      predict: B('Will the service receive the same bean as before, or will the field be empty when the method runs?', '¿El servicio va a recibir el mismo bean que antes, o el campo va a estar vacío cuando corra el método?'),
      scene: 1,
      run: 'byField',
      see: [T('The same as with the parameter.', 'Lo mismo que con el parámetro.', 'memberRepository() runs', 'Hello, Ana', 'Is its repository the bean? true')],
      why: B('The configuration class is a bean, so it can receive others like any bean. The container filled in the field first, and then called the method.', 'La clase de configuración es un bean, así que puede recibir a otros como cualquier bean. El contenedor completó primero el campo, y después llamó al método.'),
      limit: B('The result is the same, but the documentation recommends the parameter: configuration classes are created very early, and what they ask for in a field can be created before its time.', 'El resultado es el mismo, pero la documentación recomienda el parámetro: las clases de configuración se crean muy temprano, y lo que piden en un campo se puede crear antes de tiempo.'),
    },
    {
      title: B('Take away the import', 'Sacar el import'),
      text: B('`NoImportConfig`, at the end of the test class, has the same method as `ClubConfig` and no `@Import`. The experiment tries to start a container with it, and prints the most useful parts of the exception.', '`NoImportConfig`, al final de la clase de test, tiene el mismo método que `ClubConfig` y ningún `@Import`. El experimento intenta arrancar un contenedor con ella, e imprime lo más útil de la excepción.'),
      open: ['ImportTest.java'],
      predict: B('`StorageConfig` is in the same package. Will the container find it by itself?', '`StorageConfig` está en el mismo paquete. ¿El contenedor la va a encontrar solo?'),
      scene: 2,
      run: 'withoutImport',
      see: [T('It does not start. The exception says which bean could not be created, and what type it needed.', 'No arranca. La excepción dice qué bean no se pudo crear, y qué tipo necesitaba.', 'UnsatisfiedDependencyException', 'Bean that could not be created: memberService', 'Type that is missing: MemberRepository')],
      why: B('This container only reads the classes that it is given and the ones that they import. Without a repository it cannot call `memberService`, and it stops at startup. The cause that this exception carries inside is a `NoSuchBeanDefinitionException`: nobody declared that type.', 'Este contenedor solo lee las clases que le dan y las que ellas importan. Sin un repositorio no puede llamar a `memberService`, y se detiene al arrancar. La causa que esta excepción lleva adentro es una `NoSuchBeanDefinitionException`: nadie declaró ese tipo.'),
      limit: B('The message names the missing type, `MemberRepository`, and never `StorageConfig`: Spring does not know that you had that class in mind.', 'El mensaje nombra el tipo que falta, `MemberRepository`, y nunca a `StorageConfig`: Spring no sabe que vos pensabas en esa clase.'),
      change: {
        text: B('Now in the class of the club: in `ClubConfig`, delete the line `@Import(StorageConfig.class)`, and run the first experiment, `oneEntry`.', 'Ahora en la clase del club: en `ClubConfig`, borrá la línea `@Import(StorageConfig.class)`, y corré el primer experimento, `oneEntry`.'),
        result: B('No name comes out. It ends with `FAILED` and a long message, which says that there is no bean of the type `MemberRepository`. Put the line back before going on.', 'No sale ningún nombre. Termina con `FAILED` y un mensaje largo, que dice que no hay un bean del tipo `MemberRepository`. Volvé a poner la línea antes de seguir.'),
        covered: 'withoutImport',
      },
    },
    {
      title: B('The other way to join them', 'La otra manera de unirlas'),
      text: B('The same `NoImportConfig`, still without `@Import`. This time the experiment gives two classes to the container: that one and `StorageConfig`.', 'La misma `NoImportConfig`, todavía sin `@Import`. Esta vez el experimento le da dos clases al contenedor: esa y `StorageConfig`.'),
      open: ['ImportTest.java'],
      predict: B('Neither class names the other one. Will the service have its repository?', 'Ninguna de las dos clases nombra a la otra. ¿El servicio va a tener su repositorio?'),
      scene: 2,
      run: 'bothGiven',
      see: [T('It starts and greets.', 'Arranca y saluda.', 'memberRepository() runs', 'Hello, Ana')],
      why: B('The container read the two classes, so it has the two beans, and the parameter found the one that it asked for. It makes no difference how each class arrived. The third state of the drawing shows it.', 'El contenedor leyó las dos clases, así que tiene los dos beans, y el parámetro encontró el que pedía. Da lo mismo cómo llegó cada clase. Lo muestra el tercer estado del dibujo.'),
      limit: B('Here whoever starts the container has to remember both. With `@Import`, that is written in the class that needs it, and the one who starts gives only one.', 'Acá quien arranca el contenedor se tiene que acordar de las dos. Con `@Import`, eso queda escrito en la clase que la necesita, y quien arranca da una sola.'),
    },
    {
      title: B('Imported twice', 'Importada dos veces'),
      text: B('`WholeClubConfig` imports a list of two classes, `ClubConfig` and `BookingConfig`. Each of them imports `StorageConfig`. The experiment starts with `WholeClubConfig` and counts the repositories.', '`WholeClubConfig` importa una lista de dos clases, `ClubConfig` y `BookingConfig`. Cada una de ellas importa `StorageConfig`. El experimento arranca con `WholeClubConfig` y cuenta los repositorios.'),
      open: ['WholeClubConfig.java', 'BookingConfig.java'],
      predict: B('`StorageConfig` is reached by two paths. One repository, two, or an error?', 'A `StorageConfig` se llega por dos caminos. ¿Un repositorio, dos, o un error?'),
      scene: 1,
      run: 'importedTwice',
      see: [T('The method ran once, and both services share the repository.', 'El método corrió una vez, y los dos servicios comparten el repositorio.', 'memberRepository() runs', 'Repositories: 1', 'Same repository? true')],
      why: B('Importing a class does not copy it: it says that it is part of the configuration. The container registers it once, however many classes ask for it.', 'Importar una clase no la copia: dice que es parte de la configuración. El contenedor la registra una sola vez, la pidan las clases que la pidan.'),
      limit: B('This is about the same class reached twice. Two different classes that declare a repository each are another case, and there would be more than one candidate.', 'Esto vale para una misma clase a la que se llega dos veces. Dos clases distintas que declaran un repositorio cada una son otro caso, y ahí habría más de un candidato.'),
    },
  ],

  takeaway: B(
    '`@Import` makes the container read another configuration class, so you start it with only one. All the beans live in the same container. What connects them is the parameter of the `@Bean` method, which asks by type, whatever class declares the bean.',
    '`@Import` hace que el contenedor lea otra clase de configuración, así lo arrancás con una sola. Todos los beans viven en el mismo contenedor. Lo que los conecta es el parámetro del método `@Bean`, que pide por tipo, sea cual sea la clase que declara el bean.',
  ),

  source: ['Spring Framework 5.3 · Composing Java-based Configurations', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-java-composing-configuration-classes'],

  terms: [
    {
      id: 'import',
      short: B('The annotation of a configuration class that tells the container to read other classes too.', 'La anotación de una clase de configuración que le dice al contenedor que lea también otras clases.'),
      more: B('It accepts a list, `@Import({ClubConfig.class, BookingConfig.class})`, and the imported classes can import others. It is not the `import` of Java, which only shortens the name of a class.', 'Acepta una lista, `@Import({ClubConfig.class, BookingConfig.class})`, y las clases importadas pueden importar otras. No es el `import` de Java, que solo acorta el nombre de una clase.'),
      match: { en: ['@Import'], es: ['@Import'] },
      see: ['configuration-class', 'bean-method'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('`ClubConfig` has `@Import(StorageConfig.class)`, and its method is `memberService(MemberRepository repository)`. What does each part do?', '`ClubConfig` tiene `@Import(StorageConfig.class)`, y su método es `memberService(MemberRepository repository)`. ¿Qué hace cada parte?'),
      [
        B('The import passes the repository to the method, and the parameter only gives it a name', 'El import le pasa el repositorio al método, y el parámetro solo le pone un nombre'),
        B('The import opens another container, and the parameter goes there to look for the repository', 'El import abre otro contenedor, y el parámetro va ahí a buscar el repositorio'),
        B('The import adds the beans of the other class, and the parameter asks for one by its type', 'El import suma los beans de la otra clase, y el parámetro pide uno por su tipo'),
      ],
      2,
      B('They are two separate jobs: `@Import` decides which classes are read, and the parameter decides what the service receives. The container joins them when it calls the method.', 'Son dos trabajos separados: `@Import` decide qué clases se leen, y el parámetro decide qué recibe el servicio. El contenedor los junta cuando llama al método.'),
      [
        B('In `bothGiven` there was no import and the method received its repository all the same.', 'En `bothGiven` no había ningún import y el método recibió igual su repositorio.'),
        B('In `oneEntry`, one container listed the beans of the two classes.', 'En `oneEntry`, un solo contenedor listó los beans de las dos clases.'),
        null,
      ],
      tip(
        2,
        at('The bar of the club has its cupboard. One day the cupboard of the kitchen is also moved into that room.', 'La cantina del club tiene su armario. Un día traen a esa sala también el armario de la cocina.', { room: P.L(40, 40, 560, 100), bar: P.B(70, 62, 160, 56, ['Cupboard of the bar', 'Armario de la cantina'], '', ['glasses', 'vasos']), kitchen: P.B(410, 62, 170, 56, ['Of the kitchen', 'De la cocina'], 'hot', ['pans, plates', 'ollas, platos']), move: P.A(630, 90, 588, 90, 'hot') }),
        at('The cook leaves a note: "I need a pan". It does not say from which cupboard.', 'Quien cocina deja una nota: "necesito una olla". No dice de qué armario.', { move: null, kitchen: P.B(410, 62, 170, 56, ['Of the kitchen', 'De la cocina'], '', ['pans, plates', 'ollas, platos']), note: P.B(250, 62, 140, 56, ['a pan', 'una olla'], 'hot', ['the note', 'la nota']), ...P.Q(['What did moving the cupboard do, and what does the note do?', '¿Qué hizo mudar el armario, y qué hace la nota?'], 'hot', 190) }),
        at('Moving it put everything within reach, and gave nothing to anybody. The note got one thing. The move is the import, and the note is the parameter.', 'Mudarlo puso todo al alcance, y no le dio nada a nadie. La nota consiguió una cosa. La mudanza es el import, y la nota es el parámetro.', { note: P.B(250, 62, 140, 56, ['a pan', 'una olla'], 'ok', ['the note', 'la nota']), ...P.Q(['one brings within reach; the other asks', 'una pone al alcance; la otra pide'], 'ok', 190) }),
      ),
    ),
    Q(
      B('Somebody deletes `@Import(StorageConfig.class)` from `ClubConfig`, the only class given to the container. What happens?', 'Alguien borra `@Import(StorageConfig.class)` de `ClubConfig`, la única clase que se le da al contenedor. ¿Qué pasa?'),
      [
        B('It starts, and `memberService` has a `null` repository inside', 'Arranca, y `memberService` tiene adentro un repositorio `null`'),
        B('It does not start: a bean of the type `MemberRepository` is missing', 'No arranca: falta un bean del tipo `MemberRepository`'),
        B('It starts as before, because both classes are in the same package', 'Arranca como antes, porque las dos clases están en el mismo paquete'),
      ],
      1,
      B('The container cannot call `memberService` without its argument. It throws `UnsatisfiedDependencyException` at startup, with the name of the bean and the type that it needed.', 'El contenedor no puede llamar a `memberService` sin su argumento. Lanza `UnsatisfiedDependencyException` al arrancar, con el nombre del bean y el tipo que necesitaba.'),
      [
        B('Spring does not fill in with `null` what a parameter asks for. The experiment `withoutImport` never had a service.', 'Spring no completa con `null` lo que pide un parámetro. El experimento `withoutImport` nunca llegó a tener un servicio.'),
        null,
        B('They were in the same package in `withoutImport` too. This container only reads what it is given and what that imports.', 'En `withoutImport` también estaban en el mismo paquete. Este contenedor solo lee lo que le dan y lo que eso importa.'),
      ],
      tip(
        2,
        at('On Saturday there is a dinner at the club. The order of the dinner says: twenty chairs. The list of who lends chairs got lost.', 'El sábado hay una cena en el club. El pedido de la cena dice: veinte sillas. La lista de quién presta sillas se perdió.', { order: P.B(40, 60, 200, 60, ['Dinner', 'Cena'], '', ['asks for 20 chairs', 'pide 20 sillas']), list: P.B(400, 60, 200, 60, ['Who lends chairs', 'Quién presta sillas'], 'off') }),
        at('The club has a rule: on Friday, before opening, it checks that somebody covers each order.', 'El club tiene una regla: el viernes, antes de abrir, revisa que alguien cubra cada pedido.', { check: P.R(255, 77, ['Friday: check', 'viernes: revisar'], 'gold', 130), order: P.B(40, 60, 200, 60, ['Dinner', 'Cena'], 'hot', ['asks for 20 chairs', 'pide 20 sillas']), ...P.Q(['When does the club find out, and what does it do?', '¿Cuándo se entera el club, y qué hace?'], 'hot', 180) }),
        at('On Friday, and it does not open the doors. Nobody arrives to eat standing. The order is the parameter, the list is the other class, and Friday is the startup.', 'El viernes, y no abre las puertas. Nadie llega a cenar de pie. El pedido es el parámetro, la lista es la otra clase, y el viernes es el arranque.', { order: P.B(40, 60, 200, 60, ['Dinner', 'Cena'], 'bad', ['nobody has the chairs', 'nadie tiene las sillas']), ...P.Q(['it is known before opening', 'se sabe antes de abrir'], 'ok', 180) }),
      ),
    ),
    Q(
      B('`ClubConfig` and `BookingConfig` both import `StorageConfig`. A third class imports the two of them, and the container starts with it. How many repositories are there?', '`ClubConfig` y `BookingConfig` importan las dos a `StorageConfig`. Una tercera clase importa a esas dos, y el contenedor arranca con ella. ¿Cuántos repositorios hay?'),
      [
        B('Two: each class that imports it receives its own repository', 'Dos: cada clase que la importa recibe su propio repositorio'),
        B('None: it does not start, because the bean is declared twice', 'Ninguno: no arranca, porque el bean está declarado dos veces'),
        B('One: the class is part of the configuration only once', 'Uno: la clase forma parte de la configuración una sola vez'),
      ],
      2,
      B('Importing is not copying. The container registers `StorageConfig` once, so its method declares one bean, and both services receive it.', 'Importar no es copiar. El contenedor registra `StorageConfig` una vez, así que su método declara un solo bean, y los dos servicios lo reciben.'),
      [
        B('In `importedTwice` the two services had the same object inside, compared with `==`.', 'En `importedTwice` los dos servicios tenían adentro el mismo objeto, comparado con `==`.'),
        B('It is written once, in `StorageConfig`. What there are two of are the paths that lead to that class, and the container started.', 'Está escrito una vez, en `StorageConfig`. Lo que hay dos veces son los caminos que llevan a esa clase, y el contenedor arrancó.'),
        null,
      ],
      tip(
        2,
        at('For the dinner of the club, Ana and Bruno each bring a list of guests. Carla is on both.', 'Para la cena del club, Ana y Bruno traen cada uno una lista de invitados. Carla está en las dos.', { a: P.B(30, 40, 170, 44, ['List of Ana', 'Lista de Ana']), a1: P.R(40, 92, 'Diego', '', 70), a2: P.R(116, 92, 'Carla', 'gold', 70), b: P.B(440, 40, 170, 44, ['List of Bruno', 'Lista de Bruno']), b1: P.R(450, 92, 'Carla', 'gold', 70), b2: P.R(526, 92, 'Elena', '', 70) }),
        at('With the two lists, the club writes the cards with the names for the table.', 'Con las dos listas, el club escribe las tarjetas con los nombres para la mesa.', { table: P.B(240, 60, 160, 44, ['The table', 'La mesa'], 'hot'), ...P.Q(['How many cards say Carla?', '¿Cuántas tarjetas dicen Carla?'], 'hot', 180) }),
        at('One. She was named twice, and she is one person with one chair. Each list is a class that imports, and Carla is the class that both name.', 'Una. La nombraron dos veces, y es una sola persona con una sola silla. Cada lista es una clase que importa, y Carla es la clase que las dos nombran.', { t1: P.R(285, 112, 'Carla', 'ok', 70), ...P.Q(['named twice, seated once', 'nombrada dos veces, sentada una'], 'ok', 180) }),
      ),
    ),
  ],
}));
