/* Form B, topic 10: Implementing Localization. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 10, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  questions: [
    Q(
      '10.1-1',
      52,
      null,
      B('In the United States, an amount in dollars has two decimals, and a percentage, none. What does it print?', 'En Estados Unidos, un importe en dólares lleva dos decimales, y un porcentaje, ninguno. ¿Qué imprime?'),
      [
        O('$0.13 38%', is.prints('$0.13 38%'), B('It would be so if a half always went up. By default it goes to the even neighbor, and 0.12 is the even one.', 'Sería así si la mitad fuera siempre para arriba. Por defecto va al vecino par, y el par es 0.12.')),
        yes('$0.12 38%', is.prints('$0.12 38%'), B('The two fall right in the middle, and each one goes to its even neighbor: 0.12 and 38.', 'Los dos caen justo en el medio, y cada uno va a su vecino par: 0.12 y 38.')),
        O('$0.12 37%', is.prints('$0.12 37%'), B('It does not cut what is left over: it rounds. 37.5 is halfway between 37 and 38, and the even one is 38.', 'No recorta lo que sobra: redondea. 37.5 está a mitad de camino entre 37 y 38, y el par es 38.')),
        O('$0.13 37%', is.prints('$0.13 37%'), B('It goes to the even neighbor, not to the odd one.', 'Va al vecino par, no al impar.')),
      ],
      'api-text-number-format',
      { after: [10, 2], mark: ['out'] },
    ),
    Q(
      '10.1-2',
      52,
      'the-key-of-the-parent',
      B('There are three files: Tag.properties has a=1 and b=2; Tag_es.properties, a=3; and Tag_es_AR.properties, c=4. What does it print?', 'Hay tres archivos: Tag.properties tiene a=1 y b=2; Tag_es.properties, a=3; y Tag_es_AR.properties, c=4. ¿Qué imprime?'),
      [
        O('it_IT true false', is.prints('it_IT true false'), B('getLocale() says which bundle was found, not which one was asked for.', 'getLocale() dice qué bundle se encontró, no cuál se pidió.')),
        O('es false false', is.prints('es false false'), B('containsKey also looks in the parents, and that of Tag_es is the base one, which has b.', 'containsKey mira también en los padres, y el de Tag_es es el base, que tiene b.')),
        yes('es true false', is.prints('es true false'), B('There is nothing for Italian nor for es_UY, so Tag_es answers. b comes from its parent, and Tag_es_AR is not one.', 'No hay nada para el italiano ni para es_UY, así que contesta Tag_es. b viene de su padre, y Tag_es_AR no lo es.')),
        O('es true true', is.prints('es true true'), B('The search goes from more detail to less: it goes down to no other country of the same language.', 'La búsqueda va de más detalle a menos: no baja a ningún otro país del mismo idioma.')),
      ],
      'api-resource-bundle',
      { after: [8, 2], mark: ['out'] },
    ),
  ],
}));
