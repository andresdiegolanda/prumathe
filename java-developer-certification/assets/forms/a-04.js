/* Form A, topic 4: Handling Exceptions. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('a', 4, ({ B, Q, O, yes, is, say }) => ({
  rules: {
    'jls-11.2.2': ['JLS 21, 11.2.2: Exception Analysis of Statements', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html#jls-11.2.2', '2026-12-24'],
  },
  questions: [
    Q(
      '4.1-1',
      30,
      null,
      B('This program does not compile. Which lines does the compiler reject?', 'Este programa no compila. ¿Qué líneas rechaza el compilador?'),
      [
        O(say.line(6), is.errorAt(6), B('Nobody assigns that e, so the compiler looks at what the try can throw: IOException, which main declares. The declared type of e does not count here.', 'A esa e no la asigna nadie, así que el compilador mira lo que puede tirar el try: IOException, que main declara. El tipo declarado de e no cuenta acá.')),
        O(say.line(8), is.errorAt(8), B('The variable of a catch is final by itself only when the catch names several types. This one names one and does not say final: it can be assigned.', 'La variable de un catch es final por sí misma solo cuando el catch nombra varios tipos. Este nombra uno y no dice final: se la puede asignar.')),
        yes(say.line(9), is.errorAt(9), B('Line 8 assigned e: it is no longer effectively final, and what counts is its declared type. main does not declare Exception.', 'La línea 8 asignó e: ya no es efectivamente final, y lo que cuenta es su tipo declarado. main no declara Exception.')),
        O(say.line(12), is.errorAt(12), B('An Exception goes in a variable of type Exception, and here nothing is thrown yet.', 'Una Exception entra en una variable de tipo Exception, y acá todavía no se tira nada.')),
        yes(say.line(13), is.errorAt(13), B('What is thrown is x, a local variable of type Exception, and not the parameter of the catch. main does not declare Exception.', 'Lo que se tira es x, una variable local de tipo Exception, y no el parámetro del catch. main no declara Exception.')),
      ],
      ['jls-11.2.2', 'jls-14.20'],
      { show: {} },
    ),
    Q(
      '4.1-2',
      31,
      'not-an-auto-closeable',
      B('Which texts make the program compile, written in place of the comment on line 7?', '¿Qué textos hacen que el programa compile, escritos en el lugar del comentario de la línea 7?'),
      [
        O('old', is.ran('a', { ...is.prints('ok'), show: {} }), B('It is assigned twice, on lines 5 and 6, so it is not effectively final.', 'Se asigna dos veces, en las líneas 5 y 6, así que no es efectivamente final.')),
        yes('given', is.ran('b', { ...is.prints('ok'), show: {} }), B('It is a parameter that nobody assigns: it is effectively final, though it does not say final.', 'Es un parámetro que nadie asigna: es efectivamente final, aunque no diga final.')),
        O('new Door()', is.ran('c', { ...is.prints('ok'), show: {} }), B('The object could be closed, but in the parentheses goes a declaration or a variable, not any expression.', 'El objeto se podría cerrar, pero en los paréntesis va una declaración o una variable, no cualquier expresión.')),
        O('this.moving', is.ran('d', { ...is.prints('ok'), show: {} }), B('A field has to say final. That nobody assigns it again is not enough: effectively final is for local variables and parameters.', 'Un campo tiene que decir final. No alcanza con que nadie lo vuelva a asignar: efectivamente final es para variables locales y parámetros.')),
        yes('this.fixed', is.ran('e', { ...is.prints('ok'), show: {} }), B('A field can also go there, if it is final.', 'También puede ir un campo, si es final.')),
      ],
      'jls-14.20.3',
      {},
    ),
    Q(
      'E1-1',
      32,
      'level-that-comes-from-the-parent',
      B('Each number goes on a line of its own. What does the program print, from top to bottom?', 'Cada número va en su propia línea. ¿Qué imprime el programa, de arriba hacia abajo?'),
      [
        yes('2 2 3 3', is.prints('2\n2\n3\n3'), B('The level of b lets the 2 and the 3 through. Each one goes to the handler of b and then up to the one of a, and nobody asks the level of a.', 'El nivel de b deja pasar el 2 y el 3. Cada uno va al manejador de b y después sube al de a, y al nivel de a nadie le pregunta.')),
        O('2 3', is.prints('2\n3'), B('Having a handler of its own does not cut b off from its parent. For that, b would have to call setUseParentHandlers(false).', 'Tener un manejador propio no separa a b de su padre. Para eso b tendría que llamar a setUseParentHandlers(false).')),
        O('2 3 3', is.prints('2\n3\n3'), B('SEVERE is the level of the logger a, not of its handler. A message that comes up from b does not go through it.', 'SEVERE es el nivel del logger a, no el de su manejador. Un mensaje que sube desde b no pasa por él.')),
        O('2 3 2 3', is.prints('2\n3\n2\n3'), B('Each call goes through all its handlers before it returns: the 3 is sent when the 2 has already come out twice.', 'Cada llamada pasa por todos sus manejadores antes de volver: el 3 se manda cuando el 2 ya salió dos veces.')),
        O('3 3', is.prints('3\n3'), B('b would take the level of a if it had none. It has its own, INFO.', 'b tomaría el nivel de a si no tuviera ninguno. Tiene el suyo, INFO.')),
      ],
      ['api-logger', 'api-level'],
      { after: [16, 4], mark: ['out'], show: {} },
    ),
  ],
}));
