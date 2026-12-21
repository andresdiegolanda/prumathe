/* Primary sources per lesson, checked on the date in curriculum.js: the section of The Java
   Language Specification for Java SE 21, or the page of the API documentation of Java SE 21, that
   treats the subject of the lesson. picture has the sources of what the big picture says and no
   lesson does, each with the day it was read. The glossary of the course is assets/glossary.js. */
window.JAVA_REFERENCE = {
  sources: {
    'jls-execution': ['The Java Language Specification, Java SE 21 · Chapter 12, Execution', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html'],
    'jls-variables': ['The Java Language Specification, Java SE 21 · 4.12, Variables', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12'],
    'jls-equality': ['The Java Language Specification, Java SE 21 · 15.21.3, Reference Equality Operators == and !=', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3'],
    'jls-parameters': ['The Java Language Specification, Java SE 21 · 15.12.4.5, Create Frame, Synchronize, Transfer Control', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5'],
    'jls-string-literals': ['The Java Language Specification, Java SE 21 · 3.10.5, String Literals', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.5'],
    'jls-boxing': ['The Java Language Specification, Java SE 21 · 5.1.7, Boxing Conversion', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7'],
    'jls-arrays': ['The Java Language Specification, Java SE 21 · Chapter 10, Arrays', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html'],
    'jls-unreachable': ['The Java Language Specification, Java SE 21 · 12.6.1, Implementing Finalization', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.6.1'],
  },
  picture: [
    ['The Java Language Specification, Java SE 21 · 4.2, Primitive Types and Values', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 4.12.3, Kinds of Variables, and 4.12.5, Initial Values of Variables', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.3', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 8.3.1.1, static Fields', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.3.1.1', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 11.2, Compile-Time Checking of Exceptions', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html#jls-11.2', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 12.1 to 12.4, start-up, loading, linking and initialization', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.1', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 14.11.1.1, Exhaustive Switch Blocks', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11.1.1', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 14.22, Unreachable Statements', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.22', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 15.12.2, Compile-Time Step 2: Determine Method Signature', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.2', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · 15.27.4, Run-Time Evaluation of Lambda Expressions', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27.4', '2026-12-21'],
    ['The Java Language Specification, Java SE 21 · Chapter 16, Definite Assignment', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-16.html', '2026-12-21'],
    ['The Java Virtual Machine Specification, Java SE 21 · 1.2, The Java Virtual Machine', 'https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-1.html#jvms-1.2', '2026-12-21'],
    ['The Java Virtual Machine Specification, Java SE 21 · 2.5, Run-Time Data Areas, and 2.6, Frames', 'https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5', '2026-12-21'],
    ['JDK 21 Tool Specifications · The javac Command', 'https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html', '2026-12-21'],
    ['JDK 21 Tool Specifications · The java Command', 'https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html', '2026-12-21'],
    ['JDK 21 Tool Specifications · The jar Command', 'https://docs.oracle.com/en/java/javase/21/docs/specs/man/jar.html', '2026-12-21'],
    ['JDK 21 Tool Specifications · The jlink Command', 'https://docs.oracle.com/en/java/javase/21/docs/specs/man/jlink.html', '2026-12-21'],
    ['Java SE 21 API · Thread', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html', '2026-12-21'],
    ['Java SE 21 API · ArrayList', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html', '2026-12-21'],
    ['Java SE 21 API · Path', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Path.html', '2026-12-21'],
    ['Java SE 21 API · ObjectOutputStream', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/ObjectOutputStream.html', '2026-12-21'],
    ['Java SE 21 API · ResourceBundle', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ResourceBundle.html', '2026-12-21'],
    ['Java SE 21 API · Handler, of java.util.logging', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Handler.html', '2026-12-21'],
  ],
};
