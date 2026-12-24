/* Form A, topic 10: Implementing Localization. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('a', 10, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'api-message-format': ['Java SE 21 API: MessageFormat', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/MessageFormat.html', '2026-12-24'],
    'api-date-time-builder': ['Java SE 21 API: DateTimeFormatterBuilder', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/format/DateTimeFormatterBuilder.html', '2026-12-24'],
  },
  questions: [
    Q(
      '10.1-1',
      52,
      null,
      PRINTS,
      [
        O('Ana owes 1,250 1,250', is.prints('Ana owes 1,250 1,250'), B('The quotes do go away, but what was between them stays as it is: nobody fills that {0}.', 'Las comillas sí se van, pero lo que había entre ellas queda tal cual: ese {0} no lo llena nadie.')),
        O('Ana owes {0} 1250', is.prints('Ana owes {0} 1250'), B('A number goes out through the number format of the Locale, and that of the United States groups the thousands.', 'Un número sale por el formato de números del Locale, y el de Estados Unidos agrupa los miles.')),
        yes('Ana owes {0} 1,250', is.prints('Ana owes {0} 1,250'), B('{1} is the second value. Between quotes, {0} is plain text; without them, it is the first value, formatted for Locale.US.', '{1} es el segundo valor. Entre comillas, {0} es texto común; sin ellas, es el primer valor, con el formato de Locale.US.')),
        O("Ana owes '{0}' 1,250", is.prints("Ana owes '{0}' 1,250"), B('The quotes say what is not to be looked at, and they do not come out. To write one, two in a row are needed.', 'Las comillas dicen qué no hay que mirar, y no salen. Para escribir una hacen falta dos seguidas.')),
        O('1,250 owes {0} Ana', is.prints('1,250 owes {0} Ana'), B('The values do not go in the order of the gaps: each number is an index, and it counts from 0.', 'Los valores no van en el orden de los huecos: cada número es un índice, y cuenta desde 0.')),
      ],
      'api-message-format',
      { after: 9, mark: ['out'] },
    ),
    Q(
      '10.1-2',
      52,
      null,
      RESULT,
      [
        yes(say.printsThenThrows('9:05', 'DateTimeParseException'), is.throws('java.time.format.DateTimeParseException', '9:05 '), B('One H reads 09 as well as 9, and writes only the digits that are needed. HH is two digits, when reading too, and 9:05 begins with one.', 'Una H lee tanto 09 como 9, y escribe solo los dígitos que hacen falta. HH son dos dígitos, también al leer, y 9:05 empieza con uno.')),
        O(say.prints('9:05 09:05'), is.prints('9:05 09:05'), B('It would be so if HH put the missing zero when reading. It puts it when writing; when reading, it asks for the two digits.', 'Sería así si HH pusiera al leer el cero que falta. Lo pone al escribir; al leer, pide los dos dígitos.')),
        O(say.printsThenThrows('09:05', 'DateTimeParseException'), is.throws('java.time.format.DateTimeParseException', '09:05 '), B('A LocalTime does not keep the text it came from: format writes it again, and one H puts no zero.', 'Un LocalTime no guarda el texto del que salió: format lo escribe de nuevo, y una sola H no pone el cero.')),
        O(say.throws('DateTimeParseException'), is.throws('java.time.format.DateTimeParseException'), B('One H does not mean a single digit: it takes the hour with the digits it has, and the first parse accepts the 09.', 'Una H no quiere decir un solo dígito: toma la hora con los que tenga, y el primer parse acepta el 09.')),
        O(say.noCompile, is.noCompile, B('The checked one is ParseException, that of NumberFormat. DateTimeParseException is unchecked, and nobody has to declare it.', 'La verificada es ParseException, la de NumberFormat. DateTimeParseException no es verificada, y nadie tiene que declararla.')),
      ],
      ['api-date-time-formatter', 'api-date-time-builder', 'api-localtime'],
      { after: 11 },
    ),
  ],
}));
