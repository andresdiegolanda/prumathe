/* 02 One bean per method: a @Configuration class holds the recipes: each @Bean method declares a bean,
   with the name of the method. Calling that method twice gives the same singleton, because Spring
   generates a subclass of the configuration class, which looks in the container first. */
SPRING_LESSON('bean-methods', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Each recipe is a method, and declares a bean. Call it twice, and look at how many objects there are.', 'Cada receta es un método, y declara un bean. Llamalo dos veces, y mirá cuántos objetos hay.'),

  scenes: [
    F(
      B('A method, a bean, a name', 'Un método, un bean, un nombre'),
      [
        M('`@Configuration` says that this class holds recipes for the container. Each method with `@Bean` is one of them: it declares a bean.', '`@Configuration` dice que esta clase tiene recetas para el contenedor. Cada método con `@Bean` es una: declara un bean.', { mark: ['config:1', 'config:3', 'config:7'], at: 'config' }),
        M('At startup, the container calls `memberRepository()` and keeps the object that it returns. The bean takes the name of the method.', 'Al arrancar, el contenedor llama a `memberRepository()` y guarda el objeto que devuelve. El bean toma el nombre del método.', { go: ['memberRepository', 'config:4', 'slot-repository', 'green'], add: [['bean', 'repository', 440, 146, 240, 'memberRepository', 'InMemoryMemberRepository']], mark: ['config:4'], at: 'repository' }),
        M('The other annotation brings a name, `greeter`. The bean is called that, and the name of the method is not used.', 'La otra anotación trae un nombre, `greeter`. El bean se llama así, y el nombre del método no se usa.', { go: ['greeter', 'config:7', 'slot-service', 'green'], add: [['bean', 'service', 440, 236, 240, 'greeter', 'MemberService']], mark: ['config:7'], at: 'service' }),
      ],
      B('The name only says how the container calls that bean. It does not change its class or what it does.', 'El nombre solo dice cómo llama el contenedor a ese bean. No cambia su clase ni lo que hace.'),
    ),
    F(
      B('Two calls, one object', 'Dos llamadas, un objeto'),
      [
        M('Now there are two services, and both need the repository. To get it, each method calls `memberRepository()`, which has a `new` inside.', 'Ahora hay dos servicios, y los dos necesitan el repositorio. Para conseguirlo, cada método llama a `memberRepository()`, que adentro tiene un `new`.', { mark: ['config:3', 'config:7', 'config:11'], at: 'config' }),
        M('The container starts with the first method: it runs, creates the repository, and the object stays inside as a bean.', 'El contenedor empieza por el primer método: corre, crea el repositorio, y el objeto queda adentro como bean.', { go: ['memberRepository', 'config:3', 'slot-repository', 'green'], add: [['bean', 'repository', 452, 132, 222, 'memberRepository', 'InMemoryMemberRepository']], mark: ['config:3'], at: 'repository' }),
        M('To create the first service, its method calls `memberRepository()`. The `new` does not run again: the call brings the repository that was already there.', 'Para crear el primer servicio, su método llama a `memberRepository()`. El `new` no vuelve a correr: la llamada trae el repositorio que ya estaba.', { go: ['memberRepository()', 'config:7', 'repository', 'purple'], add: [['bean', 'members', 412, 306, 144, 'memberService', 'MemberService'], ['inject', 510, 192, 484, 303]], mark: ['config:7'], at: 'members' }),
        M('The second service does the same, and receives the same one. There were two calls, and there is one repository.', 'El segundo servicio hace lo mismo, y recibe el mismo. Hubo dos llamadas, y hay un solo repositorio.', { go: ['memberRepository()', 'config:11', 'repository', 'purple'], add: [['bean', 'bookings', 570, 306, 144, 'bookingService', 'BookingService'], ['inject', 616, 192, 642, 303]], mark: ['config:11'], at: 'bookings' }),
      ],
      B('It happens while the bean is one for the whole container, which is what you get if you say nothing else. And it takes a container: if your code does `new ClubConfig()` and calls the method twice, there are two objects.', 'Pasa mientras el bean sea uno solo por contenedor, que es lo que hay si no decís otra cosa. Y hace falta un contenedor: si tu código hace `new ClubConfig()` y llama dos veces al método, hay dos objetos.'),
    ),
    F(
      B('Who answers the second call', 'Quién contesta la segunda llamada'),
      [
        M('At startup, Spring generates a class that extends yours: a subclass. The object `clubConfig` that the container creates is of that subclass.', 'Al arrancar, Spring genera una clase que extiende la tuya: una subclase. El objeto `clubConfig` que crea el contenedor es de esa subclase.', { go: [B('subclass', 'subclase'), 'config', 'sub', 'blue'], add: [['bean', 'club', 440, 132, 240, 'clubConfig', B('of the subclass', 'de la subclase')]], mark: ['sub'], at: 'club' }),
        M('The container calls `memberRepository()` on that object. There is no repository yet, so your method runs, and what it returns stays inside.', 'El contenedor llama al `memberRepository()` de ese objeto. Todavía no hay ningún repositorio, así que corre tu método, y lo que devuelve queda adentro.', { go: ['memberRepository', 'config:4', 'slot-repository', 'green'], add: [['bean', 'repository', 440, 226, 240, 'memberRepository', 'InMemoryMemberRepository']], mark: ['sub:4', 'config:4'], at: 'repository' }),
        M('Then `memberService()` calls `memberRepository()` too. The method that answers is the one of the subclass, not yours.', 'Después `memberService()` también llama a `memberRepository()`. El método que contesta es el de la subclase, no el tuyo.', { go: ['memberRepository()', 'who', 'sub:1', 'purple'], mark: ['sub:1', 'who'], at: 'sub' }),
        M('That method looks in the container first. The repository is already there, so it returns that one, and yours does not run.', 'Ese método mira primero en el contenedor. El repositorio ya está, así que devuelve ese, y el tuyo no corre.', { go: ['memberRepository', 'repository', [292, 316], 'green'], mark: ['sub:3', 'repository'], at: 'repository' }),
      ],
      B('The subclass has to extend your class and replace its methods. That is why the class cannot be `final`, and its `@Bean` methods cannot be `final` or `private`.', 'La subclase tiene que extender tu clase y reemplazar sus métodos. Por eso la clase no puede ser `final`, y sus métodos `@Bean` no pueden ser `final` ni `private`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('ONE BEAN PER METHOD', 'UN BEAN POR MÉTODO');

    if (step === 0) {
      const named = k.value('named', 'greeter') === 'greeter', touched = k.state.named !== undefined;
      let s = k.heading(title, t('Each method declares a bean, with its name.', 'Cada método declara un bean, con su nombre.')) + k.moment('start');
      s += k.container('container', 395, 108, 330, 220);
      s += k.code('config', 35, 96, 320, 'ClubConfig.java', ['@Configuration', 'class ClubConfig {', '  @Bean', '  MemberRepository memberRepository() {', '    return new InMemoryMemberRepository();', '  }', named ? '  @Bean("greeter")' : '  @Bean', '  MemberService memberService() { ... }', '}'], {
        mark: touched ? [named ? 7 : 8] : [],
        info: t('The configuration: a class with one recipe for each bean. Each recipe is a method.', 'La configuración: una clase con una receta por bean. Cada receta es un método.'),
        lines: {
          4: t('The type says what the bean is; the name of the method, what it is called.', 'El tipo dice qué es el bean; el nombre del método, cómo se llama.'),
          7: named ? t('With a name here, the one of the method is not used.', 'Con un nombre acá, el del método no se usa.') : t('Without a name, the bean takes the one of the method.', 'Sin un nombre, el bean toma el del método.'),
        },
      });
      s += k.line(359, 190, 391, 190, C.orange);
      if (touched) {
        s += k.bean('repository', 440, 146, 240, 'memberRepository', 'InMemoryMemberRepository', { info: t('Its name is the one of its method.', 'Su nombre es el de su método.') });
        s += k.bean('service', 440, 236, 240, named ? 'greeter' : 'memberService', 'MemberService', { info: named ? t('Its name is the one of the annotation.', 'Su nombre es el de la anotación.') : t('Its name is the one of its method.', 'Su nombre es el de su método.') });
      } else {
        s += k.bean('slot-repository', 440, 146, 240, t('one method', 'un método'), '', { state: 'ghost', info: t('The place of the bean of the first method.', 'El lugar del bean del primer método.') });
        s += k.bean('slot-service', 440, 236, 240, t('another method', 'otro método'), '', { state: 'ghost', info: t('The place of the bean of the second method.', 'El lugar del bean del segundo método.') });
      }
      k.toggle('named', 'Annotation', 'Anotación', [['greeter', '@Bean("greeter")', '@Bean("greeter")'], ['method', '@Bean', '@Bean']], named ? 'greeter' : 'method');
      return s;
    }

    if (step === 1) {
      const how = k.value('how', 'spring'), touched = k.state.how !== undefined, plain = how === 'plain';
      let s = k.heading(title, plain ? t('With new, two calls are two objects.', 'Con new, dos llamadas son dos objetos.') : t('Two calls to the method, one object.', 'Dos llamadas al método, un objeto.')) + k.moment('start');
      s += plain ? k.zone(400, 92, 325, 300, t('NO CONTAINER HERE', 'ACÁ NO HAY CONTENEDOR')) : k.container('container', 400, 108, 325, 284);
      s += k.code('config', 35, 96, 330, 'ClubConfig.java', ['@Bean', 'MemberRepository memberRepository() {', '  return new InMemoryMemberRepository();', '}', '@Bean', 'MemberService memberService() {', '  return new MemberService(memberRepository());', '}', '@Bean', 'BookingService bookingService() {', '  return new BookingService(memberRepository());', '}'], {
        size: 11,
        mark: touched ? [7, 11] : [],
        info: t('Three recipes, in three methods. Two of them call the first one.', 'Tres recetas, en tres métodos. Dos de ellos llaman al primero.'),
        lines: {
          3: t('The only new of the repository.', 'El único new del repositorio.'),
          7: t('One call to the method of the repository.', 'Una llamada al método del repositorio.'),
          11: t('The other call.', 'La otra llamada.'),
        },
      });
      s += k.line(369, 190, 396, 190, C.orange);
      if (plain) {
        s += k.object('repository1', 412, 150, 144, 'repository', '', { info: t('The object of the first call.', 'El objeto de la primera llamada.') });
        s += k.object('repository2', 570, 150, 144, 'repository', '', { info: t('The object of the second call: another one.', 'El objeto de la segunda llamada: otro.') });
        s += k.object('members', 412, 306, 144, 'memberService', 'MemberService', { info: t('It has a repository of its own.', 'Tiene un repositorio propio.') });
        s += k.object('bookings', 570, 306, 144, 'bookingService', 'BookingService', { info: t('It has another repository.', 'Tiene otro repositorio.') });
        s += k.inject(484, 210, 484, 295, { color: C.orange }) + k.inject(642, 210, 642, 295, { color: C.orange });
      } else if (touched) {
        s += k.bean('repository', 452, 132, 222, 'memberRepository', 'InMemoryMemberRepository', { info: t('The only repository.', 'El único repositorio.') });
        s += k.bean('members', 412, 306, 144, 'memberService', 'MemberService', { info: t('It received the repository that was already there.', 'Recibió el repositorio que ya estaba.') });
        s += k.bean('bookings', 570, 306, 144, 'bookingService', 'BookingService', { info: t('It received the same repository.', 'Recibió el mismo repositorio.') });
        s += k.inject(510, 192, 484, 303) + k.inject(616, 192, 642, 303);
      } else {
        s += k.bean('slot-repository', 452, 132, 222, t('first', 'primero'), '', { state: 'ghost', info: t('The place of the repository.', 'El lugar del repositorio.') });
        s += k.bean('slot-members', 412, 306, 144, t('then', 'después'), '', { state: 'ghost', info: t('The place of the first service.', 'El lugar del primer servicio.') });
        s += k.bean('slot-bookings', 570, 306, 144, t('and then', 'y después'), '', { state: 'ghost', info: t('The place of the second service.', 'El lugar del segundo servicio.') });
      }
      k.toggle('how', 'Who uses the class', 'Quién usa la clase', [['spring', 'The container', 'El contenedor'], ['plain', 'Your code, with new', 'Tu código, con new']], how);
      return s;
    }

    const kind = k.value('kind', 'open'), touched = k.state.kind !== undefined, closed = kind === 'final';
    let s = k.heading(title, closed ? t('With final there is no subclass, and nothing starts.', 'Con final no hay subclase, y nada arranca.') : t('The subclass looks in the container first.', 'La subclase mira primero en el contenedor.')) + k.moment('start');
    s += k.container('container', 395, 108, 330, 200, 'ApplicationContext', closed ? { state: 'off', info: t('The context did not start: it has no beans.', 'El contexto no arrancó: no tiene beans.') } : {});
    s += k.code('config', 35, 96, 325, 'ClubConfig.java', ['@Configuration', closed ? 'final class ClubConfig {' : 'class ClubConfig {', '  @Bean', '  MemberRepository memberRepository() {...}', '}'], {
      mark: closed ? [2] : [],
      info: t('Your class, as you wrote it.', 'Tu clase, como la escribiste.'),
      lines: { 2: closed ? t('final: no other class can extend it.', 'final: ninguna otra clase la puede extender.') : t('It is not final, so Spring can extend it.', 'No es final, así que Spring la puede extender.') },
    });
    if (closed) {
      s += k.zone(35, 246, 325, 119, t('NO SUBCLASS', 'SIN SUBCLASE'), C.red);
      s += k.line(197, 244, 197, 219, C.red, true) + k.cross(197, 290, 14);
      s += k.output('out', 395, 332, 330, 'TERMINAL', ["@Configuration class 'ClubConfig'", 'may not be final.'], { info: t('Part of the message with which the startup fails.', 'Parte del mensaje con el que falla el arranque.') });
    } else {
      s += k.code('sub', 35, 246, 325, 'ClubConfig$$EnhancerBySpringCGLIB', ['memberRepository() {', t('  // already in the container?', '  // ¿ya está en el contenedor?'), t('  //   yes: return it', '  //   sí: devuelve ese'), t('  //   no:  run your method', '  //   no: corre tu método'), '}'], {
        color: C.blue,
        info: t('The subclass that Spring generates with CGLIB. This is what its method does, told in words; it is not its code.', 'La subclase que genera Spring con CGLIB. Esto es lo que hace su método, contado en palabras; no es su código.'),
        lines: { 3: t('The answer of every call after the first one.', 'La respuesta de todas las llamadas después de la primera.') },
      });
      s += k.line(197, 244, 197, 219, C.blue) + k.txt(209, 236, 'extends', 11.5, C.blue, 'start', 'font-weight="600"');
      s += k.caller('who', 97, 398, 200, 'memberService()', '', { h: 44, info: t('Another recipe of the same class, which needs the repository.', 'Otra receta de la misma clase, que necesita el repositorio.') });
      s += k.call(197, 396, 197, 369);
      s += touched
        ? k.bean('club', 440, 132, 240, 'clubConfig', t('of the subclass', 'de la subclase'), { info: t('The configuration is a bean too, and its class is the subclass.', 'La configuración también es un bean, y su clase es la subclase.') })
        : k.bean('slot-club', 440, 132, 240, t('your configuration', 'tu configuración'), '', { state: 'ghost', info: t('The place of the object of the configuration.', 'El lugar del objeto de la configuración.') });
      s += touched
        ? k.bean('repository', 440, 226, 240, 'memberRepository', 'InMemoryMemberRepository', { info: t('It is already there: your method ran once.', 'Ya está: tu método corrió una vez.') })
        : k.bean('slot-repository', 440, 226, 240, t('then', 'después'), '', { state: 'ghost', info: t('The place of the repository: it comes after the configuration, whose method creates it.', 'El lugar del repositorio: viene después de la configuración, que tiene el método que lo crea.') });
    }
    k.toggle('kind', 'Your class', 'Tu clase', [['open', 'class', 'class'], ['final', 'final class', 'final class']], kind);
    return s;
  },

  experiment: B('In the second scene, let your code use the class and count the repositories. In the third one, make it `final`.', 'En la segunda escena, hacé que la clase la use tu código y contá los repositorios. En la tercera, hacela `final`.'),

  lab: [
    {
      title: B('The names of the beans', 'Los nombres de los beans'),
      text: B('Open `ClubConfig`: it has three methods with `@Bean`. The first one prints a line when it runs. The experiment starts a container and lists the names of its beans.', 'Abrí `ClubConfig`: tiene tres métodos con `@Bean`. El primero imprime una línea cuando corre. El experimento arranca un contenedor y lista los nombres de sus beans.'),
      open: ['ClubConfig.java', 'BeanMethodsTest.java'],
      predict: B('Nobody wrote a name. What will the beans be called, and how many will there be?', 'Nadie escribió un nombre. ¿Cómo se van a llamar los beans, y cuántos va a haber?'),
      scene: 0,
      run: 'listNames',
      see: [T('The method runs at startup, and then come four names: one for each method, and `clubConfig`.', 'El método corre al arrancar, y después vienen cuatro nombres: uno por cada método, y `clubConfig`.', 'memberRepository() runs', 'clubConfig', 'memberRepository', 'memberService', 'bookingService')],
      why: B('Each bean takes the name of its method. The fourth one is the configuration class: the container also creates it and keeps it, because it needs an object on which to call the methods.', 'Cada bean toma el nombre de su método. El cuarto es la clase de configuración: el contenedor también la crea y la guarda, porque necesita un objeto al que llamarle los métodos.'),
      limit: B('These are not all of them. Spring adds beans for its own work, whose names start with `org.springframework`, and the experiment leaves them out.', 'No son todos. Spring agrega beans para su propio trabajo, con nombres que empiezan con `org.springframework`, y el experimento los deja afuera.'),
    },
    {
      title: B('A name of your own', 'Un nombre propio'),
      text: B('`RenamedConfig`, at the end of the test class, has a method `memberService` with `@Bean("greeter")`. The experiment asks the container whether it has a bean with each name.', '`RenamedConfig`, al final de la clase de test, tiene un método `memberService` con `@Bean("greeter")`. El experimento le pregunta al contenedor si tiene un bean con cada nombre.'),
      open: ['BeanMethodsTest.java'],
      predict: B('Will it answer to the two names, or only to one?', '¿Va a responder a los dos nombres, o a uno solo?'),
      scene: 0,
      run: 'renamedBean',
      see: [T('Only to the one of the annotation.', 'Solo al de la anotación.', 'Is there a greeter? true', 'Is there a memberService? false')],
      why: B('The name of the method is what is used when the annotation brings none. `@Bean("greeter")` is the short form of `@Bean(name = "greeter")`.', 'El nombre del método es el que se usa cuando la anotación no trae ninguno. `@Bean("greeter")` es la forma corta de `@Bean(name = "greeter")`.'),
      limit: B('The method is still called `memberService` in Java: another method of the class calls it by that name. What changed is the name in the container.', 'En Java el método se sigue llamando `memberService`: otro método de la clase lo llama con ese nombre. Lo que cambió es el nombre en el contenedor.'),
      change: {
        text: B('Now in the configuration of the club: in `ClubConfig`, write `@Bean("greeter")` over the method `memberService`, and run the experiment of the previous step, `listNames`.', 'Ahora en la configuración del club: en `ClubConfig`, escribí `@Bean("greeter")` arriba del método `memberService`, y corré el experimento del paso anterior, `listNames`.'),
        result: B('The list says `greeter` where it said `memberService`, and it ends with `FAILED` because that assertion expects the other name.', 'La lista dice `greeter` donde decía `memberService`, y termina con `FAILED` porque esa aserción espera el otro nombre.'),
        covered: 'renamedBean',
      },
    },
    {
      title: B('Two calls without a container', 'Dos llamadas sin contenedor'),
      text: B('Here nobody starts Spring. The experiment does `new ClubConfig()`, calls `memberRepository()` twice and compares the two objects.', 'Acá nadie arranca Spring. El experimento hace `new ClubConfig()`, llama dos veces a `memberRepository()` y compara los dos objetos.'),
      open: ['ClubConfig.java', 'BeanMethodsTest.java'],
      predict: B('The class has `@Configuration` and the method has `@Bean`. Do the annotations change anything here?', 'La clase tiene `@Configuration` y el método tiene `@Bean`. ¿Las anotaciones cambian algo acá?'),
      scene: 1,
      run: 'plainCalls',
      see: [T('The method ran twice, and there are two repositories.', 'El método corrió dos veces, y hay dos repositorios.', 'memberRepository() runs', 'memberRepository() runs', 'Same repository? false')],
      why: B('An annotation does nothing by itself: somebody has to read it. Without the container, this is a common method, and each call does its `new`.', 'Una anotación no hace nada sola: alguien la tiene que leer. Sin el contenedor, este es un método común, y cada llamada hace su `new`.'),
      limit: B('It is not an error, and Java gives no warning. It is only what a method with a `new` does.', 'No es un error, y Java no avisa nada. Es simplemente lo que hace un método con un `new`.'),
    },
    {
      title: B('The same calls, in the container', 'Las mismas llamadas, en el contenedor'),
      text: B('Look at `memberService()` and `bookingService()` in `ClubConfig`: both call `memberRepository()`. The experiment starts the container and compares the repositories of the two services.', 'Mirá `memberService()` y `bookingService()` en `ClubConfig`: los dos llaman a `memberRepository()`. El experimento arranca el contenedor y compara los repositorios de los dos servicios.'),
      open: ['ClubConfig.java', 'BookingService.java'],
      predict: B('How many times will the line of `memberRepository()` come out?', '¿Cuántas veces va a salir la línea de `memberRepository()`?'),
      scene: 1,
      run: 'oneRepository',
      see: [T('Once, and both services have the same repository.', 'Una, y los dos servicios tienen el mismo repositorio.', 'memberRepository() runs', 'Same repository? true')],
      why: B('The container created the repository and kept it. The two calls of the services did not reach your method: they received the bean that was already there.', 'El contenedor creó el repositorio y lo guardó. Las dos llamadas de los servicios no llegaron a tu método: recibieron el bean que ya estaba.'),
      limit: B('This is about calls inside the configuration class, and about a bean that is one for the whole container. When a `@Bean` method asks for the repository as a parameter, it calls nobody: the container passes the bean to it.', 'Esto vale para las llamadas adentro de la clase de configuración, y para un bean que es uno solo por contenedor. Cuando un método `@Bean` pide el repositorio como parámetro, no llama a nadie: el contenedor le pasa el bean.'),
      change: {
        text: B('In `ClubConfig`, write `@Configuration(proxyBeanMethods = false)`, which asks Spring not to step into those calls, and run it again.', 'En `ClubConfig`, escribí `@Configuration(proxyBeanMethods = false)`, que le pide a Spring que no se meta en esas llamadas, y volvé a correr.'),
        result: B('The line comes out three times, once for the bean and once for each service, and the answer is `false`. It ends with `FAILED`: the services no longer share the repository.', 'La línea sale tres veces, una por el bean y una por cada servicio, y la respuesta es `false`. Termina con `FAILED`: los servicios ya no comparten el repositorio.'),
        covered: 'withoutSubclass',
      },
    },
    {
      title: B('The real class of the configuration', 'La clase real de la configuración'),
      text: B('The experiment asks the container for its `ClubConfig` and looks at the class of that object. In your IDE, put a breakpoint on the first `println` of this method, run it with Debug and look at the variable `real`.', 'El experimento le pide al contenedor su `ClubConfig` y mira la clase de ese objeto. En tu IDE, poné un breakpoint en el primer `println` de este método, correlo con Debug y mirá la variable `real`.'),
      open: ['BeanMethodsTest.java'],
      predict: B('Is it an object of your class, or of another one?', '¿Es un objeto de tu clase, o de otra?'),
      scene: 2,
      run: 'realClass',
      see: [
        T('It is of another class, which extends yours.', 'Es de otra clase, que extiende la tuya.', 'memberRepository() runs', 'Is it ClubConfig? false', 'Does it extend ClubConfig? true', 'Does its name say CGLIB? true'),
        I('The name of `real` starts with `club.lab02.ClubConfig$$EnhancerBySpringCGLIB$$` and ends with a few letters and numbers.', 'El nombre de `real` empieza con `club.lab02.ClubConfig$$EnhancerBySpringCGLIB$$` y termina con unas letras y números.'),
      ],
      why: B('Spring generated that subclass at startup, with a library that it brings inside, CGLIB. Its methods look in the container before calling yours: that is why the `new` ran only once.', 'Spring generó esa subclase al arrancar, con una biblioteca que trae adentro, CGLIB. Sus métodos miran en el contenedor antes de llamar a los tuyos: por eso el `new` corrió una sola vez.'),
      limit: B('This shows who is there, not what it does inside. What it does is what you saw in the previous step: with the subclass, one repository; without it, three.', 'Esto muestra quién está, no qué hace por dentro. Lo que hace es lo que viste en el paso anterior: con la subclase, un repositorio; sin ella, tres.'),
    },
    {
      title: B('A class that cannot be extended', 'Una clase que no se puede extender'),
      text: B('In Java, a `final` class accepts no subclasses. `FinalConfig`, at the end of the test class, is one. The experiment tries to start a container with it.', 'En Java, una clase `final` no acepta subclases. `FinalConfig`, al final de la clase de test, es una. El experimento intenta arrancar un contenedor con ella.'),
      open: ['BeanMethodsTest.java'],
      predict: B('Will it start without the subclass, or will it not start?', '¿Va a arrancar sin la subclase, o no va a arrancar?'),
      scene: 2,
      run: 'finalClass',
      see: [T('It does not start. Spring first writes a WARN, and then the experiment prints the reason.', 'No arranca. Primero Spring escribe un WARN, y después el experimento imprime la razón.', "Configuration problem: @Configuration class 'BeanMethodsTest.FinalConfig' may not be final. Remove the final modifier to continue.")],
      why: B('Spring needs to extend the class to keep what `@Configuration` promises. As it cannot, it says so at startup and does not go on.', 'Spring necesita extender la clase para cumplir lo que promete `@Configuration`. Como no puede, lo dice al arrancar y no sigue.'),
      limit: B('It is a condition of the configuration class, not of your beans: `MemberService` could be `final` and this configuration would not notice.', 'Es una condición de la clase de configuración, no de tus beans: `MemberService` podría ser `final` y esta configuración no se enteraría.'),
    },
  ],

  takeaway: B(
    'In a `@Configuration` class, each `@Bean` method declares a bean, with the name of the method or the one in the annotation. If the bean is one for the whole container, as it is by default, two calls to the method give the same object: a subclass that Spring generates answers them. That is why the class cannot be `final`.',
    'En una clase `@Configuration`, cada método `@Bean` declara un bean, con el nombre del método o el que escribas en la anotación. Si el bean es uno solo por contenedor, como pasa por defecto, dos llamadas al método dan el mismo objeto: las contesta una subclase que genera Spring. Por eso la clase no puede ser `final`.',
  ),

  source: ['Spring Framework 5.3 · Further information about how Java-based configuration works internally', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-java-further-information-java-config'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0, the name of the generated class says `SpringCGLIB` and ends with a counter, not with letters and numbers. What the subclass does is the same.', 'Desde Spring Framework 6.0, el nombre de la clase generada dice `SpringCGLIB` y termina con un contador, no con letras y números. Lo que hace la subclase es lo mismo.'),
    source: ['Spring Framework · SpringNamingPolicy', 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/cglib/core/SpringNamingPolicy.html'],
  },

  terms: [
    {
      id: 'configuration-class',
      short: B('The annotation of a class whose methods declare beans. The container reads each of those methods as the recipe of a bean.', 'La anotación de una clase cuyos métodos declaran beans. El contenedor lee cada uno de esos métodos como la receta de un bean.'),
      more: B('Spring generates a subclass of it at startup, so that two calls to the same `@Bean` method give the same object, while that bean is one for the whole container. With `proxyBeanMethods = false` it does not generate it, and each call runs the method.', 'Spring genera una subclase de ella al arrancar, para que dos llamadas al mismo método `@Bean` den el mismo objeto, mientras ese bean sea uno solo por contenedor. Con `proxyBeanMethods = false` no la genera, y cada llamada corre el método.'),
      match: { en: ['@Configuration'], es: ['@Configuration'] },
      see: ['configuration', 'bean-method'],
      scene: 2,
    },
    {
      id: 'bean-method',
      short: B('The annotation of a method that declares a bean: the container calls the method and keeps the object that it returns.', 'La anotación de un método que declara un bean: el contenedor llama al método y guarda el objeto que devuelve.'),
      more: B('In a class with `@Configuration`, the method cannot be `private` or `final`, because the subclass that Spring generates has to replace it.', 'En una clase con `@Configuration`, el método no puede ser `private` ni `final`, porque la subclase que genera Spring lo tiene que reemplazar.'),
      match: { en: ['@Bean'], es: ['@Bean'] },
      see: ['bean', 'configuration-class', 'bean-name'],
      scene: 1,
    },
    {
      id: 'bean-name',
      short: B('How the container calls a bean. With `@Bean`, it is the name of the method, unless you write another one in the annotation.', 'Cómo llama el contenedor a un bean. Con `@Bean`, es el nombre del método, salvo que escribas otro en la anotación.'),
      more: B('The annotation accepts several, `@Bean({"greeter", "welcome"})`: the first one is the name, and the others are aliases of the same bean.', 'La anotación acepta varios, `@Bean({"greeter", "welcome"})`: el primero es el nombre, y los demás son alias del mismo bean.'),
      match: { en: ['bean name', 'name of the bean', 'names of its beans'], es: ['nombre del bean', 'nombres de sus beans'] },
      see: ['bean-method', 'bean'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('In a `@Configuration` class, two `@Bean` methods call `memberRepository()`, which is also a `@Bean` method and does a `new`. What does each one receive when the container uses the class?', 'En una clase `@Configuration`, dos métodos `@Bean` llaman a `memberRepository()`, que también es un método `@Bean` y hace un `new`. ¿Qué recibe cada uno cuando la clase la usa el contenedor?'),
      [
        B('The same object, the one that the container keeps', 'El mismo objeto, el que guarda el contenedor'),
        B('A different object, because each call does its `new`', 'Un objeto distinto, porque cada llamada hace su `new`'),
        B('A copy of its own, made from the bean of the container', 'Una copia propia, hecha a partir del bean del contenedor'),
      ],
      0,
      B('The call goes to the subclass that Spring generated, which looks in the container first. If the bean is already there, it returns that one and the `new` does not run again. It is so because nobody asked for more than one repository.', 'La llamada va a la subclase que generó Spring, que mira primero en el contenedor. Si el bean ya está, devuelve ese y el `new` no vuelve a correr. Es así porque nadie pidió más de un repositorio.'),
      [
        null,
        B('That happens in plain Java, or with `proxyBeanMethods = false`. In the experiment `oneRepository` the method ran only once.', 'Eso pasa en Java común, o con `proxyBeanMethods = false`. En el experimento `oneRepository` el método corrió una sola vez.'),
        B('Spring copies nothing: `oneRepository` compared the two with `==`, which is only true for one and the same object.', 'Spring no copia nada: `oneRepository` comparó los dos con `==`, que solo da verdadero si es un único objeto.'),
      ],
      tip(
        2,
        at('Ana asks the storekeeper of the club for the net. There is none, so the club buys one, and when Ana finishes it goes back to the store.', 'Ana le pide la red a quien cuida el depósito del club. No hay, así que el club compra una, y cuando Ana termina vuelve al depósito.', { ana: P.B(30, 60, 130, 50, 'Ana'), store: P.L(380, 40, 220, 100), sname: P.X(490, 32, ['the store', 'el depósito'], 'dim'), ask1: P.A(165, 85, 372, 85), net: P.R(450, 77, ['net', 'red'], 'gold', 80) }),
        at('Later, Bruno asks for the net too. The storekeeper has a rule: before buying, look in the store.', 'Más tarde, Bruno también pide la red. Quien cuida el depósito tiene una regla: antes de comprar, mirar adentro.', { bruno: P.B(30, 130, 130, 50, 'Bruno', 'hot'), ask1: null, ask2: P.A(165, 150, 372, 110, 'hot'), ...P.Q(['How many nets does the club have now?', '¿Cuántas redes tiene ahora el club?'], 'hot', 210) }),
        at('Still one. Two people asked, and there was one purchase. The storekeeper is the subclass, the store is the container, and buying is the new.', 'Sigue habiendo una. Pidieron dos personas, y hubo una sola compra. Quien cuida el depósito es la subclase, el depósito es el contenedor, y comprar es el new.', { net: P.R(450, 77, ['one net', 'una red'], 'ok', 80), ...P.Q(['asked for twice, bought once', 'pedida dos veces, comprada una'], 'ok', 210) }),
      ),
    ),
    Q(
      B('A method says `@Bean("greeter") MemberService memberService()`. What does the container call that bean?', 'Un método dice `@Bean("greeter") MemberService memberService()`. ¿Cómo llama el contenedor a ese bean?'),
      [
        B('`memberService`, and `greeter` is left as its description', '`memberService`, y `greeter` queda como su descripción'),
        B('`greeter`, and the name of the method is not used', '`greeter`, y el nombre del método no se usa'),
        B('`memberService`, and also `greeter` as a second name', '`memberService`, y también `greeter` como segundo nombre'),
      ],
      1,
      B('The name of the method is the one by default. When the annotation brings a name, the container uses that one and ignores the one of the method.', 'El nombre del método es el que vale por defecto. Cuando la anotación trae uno, el contenedor usa ese e ignora el del método.'),
      [
        B('What goes between the parentheses is not a comment: it is the attribute `name` of the annotation, in its short form.', 'Lo que va entre paréntesis no es un comentario: es el atributo `name` de la anotación, en su forma corta.'),
        null,
        B('In the experiment `renamedBean` the container had nothing called `memberService`. To have two names you write both.', 'En el experimento `renamedBean` el contenedor no tenía nada llamado `memberService`. Para tener dos nombres se escriben los dos.'),
      ],
      tip(
        2,
        at('To print the card of a member, the club has a form. Francisco leaves the second line empty, and his card says Francisco.', 'Para imprimir el carné de un socio, el club tiene un formulario. Francisco deja vacía la segunda línea, y su carné dice Francisco.', { f1: P.B(30, 40, 250, 50, ['Name: Francisco', 'Nombre: Francisco'], '', ['On the card, if you want another:', 'En el carné, si querés otro:']), a1: P.A(286, 65, 390, 65), c1: P.R(400, 52, 'Francisco', 'gold', 120) }),
        at('Another Francisco fills in the second line too: Pancho.', 'Otro Francisco completa también la segunda línea: Pancho.', { f2: P.B(30, 115, 250, 50, ['Name: Francisco', 'Nombre: Francisco'], 'hot', ['On the card: Pancho', 'En el carné: Pancho']), a2: P.A(286, 140, 390, 140, 'hot'), c2: P.R(400, 127, '?', 'dim', 120), ...P.Q(['What does this card say?', '¿Qué dice este carné?'], 'hot', 205) }),
        at('Pancho, and only that. The first line was for when the second one is empty. The first line is the name of the method; the second one, the name in the annotation.', 'Pancho, y nada más. La primera línea era para cuando la segunda está vacía. La primera línea es el nombre del método; la segunda, el de la anotación.', { c2: P.R(400, 127, 'Pancho', 'ok', 120), ...P.Q(['what you write wins', 'gana lo que escribís'], 'ok', 205) }),
      ),
    ),
    Q(
      B('Somebody declares `final class ClubConfig`, with `@Configuration` and its `@Bean` methods. What happens when the container starts with it?', 'Alguien declara `final class ClubConfig`, con `@Configuration` y sus métodos `@Bean`. ¿Qué pasa cuando el contenedor arranca con ella?'),
      [
        B('It fails, because Spring cannot generate its subclass', 'Falla, porque Spring no puede generar su subclase'),
        B('It starts, and each call to a `@Bean` method does its `new`', 'Arranca, y cada llamada a un método `@Bean` hace su `new`'),
        B('It starts as always, because nobody in your code extends it', 'Arranca como siempre, porque en tu código nadie la extiende'),
      ],
      0,
      B('With `@Configuration`, Spring extends your class at startup. A `final` class does not allow it, and the container stops with a message that says to remove the `final`.', 'Con `@Configuration`, Spring extiende tu clase al arrancar. Una clase `final` no lo permite, y el contenedor se detiene con un mensaje que dice que saques el `final`.'),
      [
        null,
        B('For that you have to ask for it, with `proxyBeanMethods = false`. By itself, Spring does not give up what `@Configuration` promises.', 'Para eso hay que pedirlo, con `proxyBeanMethods = false`. Por su cuenta, Spring no renuncia a lo que promete `@Configuration`.'),
        B('In your code nobody does, but the experiment `realClass` showed another class that extends it.', 'En tu código nadie, pero el experimento `realClass` mostró otra clase que la extiende.'),
      ],
      tip(
        2,
        at('Each list of purchases that reaches the club gets a sheet stapled on top: before buying, look in the store.', 'A cada lista de compras que llega al club se le abrocha una hoja encima: antes de comprar, mirar en el depósito.', { l1: P.B(40, 90, 230, 60, ['List of the bar', 'Lista de la cantina']), s1: P.B(60, 48, 190, 34, ['look in the store', 'mirar en el depósito'], 'ok') }),
        at('One day a list arrives in a sealed frame, under glass. The rule of the club is still that no list is used without its sheet.', 'Un día llega una lista en un marco sellado, con vidrio. La regla del club sigue siendo que ninguna lista se usa sin su hoja.', { l2: P.B(370, 90, 230, 60, ['List in a frame', 'Lista en un marco'], 'hot'), ...P.Q(['And what does the club do with this one?', '¿Y qué hace el club con esta?'], 'hot', 200) }),
        at('It gives it back before buying anything, and says why. The list is your class, the sheet is the subclass, and the frame is the final.', 'La devuelve antes de comprar nada, y dice por qué. La lista es tu clase, la hoja es la subclase, y el marco es el final.', { l2: P.B(370, 90, 230, 60, ['List in a frame', 'Lista en un marco'], 'bad'), ...P.Q(['nothing goes on top: it is given back', 'no se le puede poner nada encima: se devuelve'], 'ok', 200) }),
      ),
    ),
  ],
}));
