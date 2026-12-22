/* The exam: its sheet and its official topics, as Oracle publishes them. The text of every
   objective is quoted without changes, in English, from the page named in source, read on the
   day named in read. The numbers (1.1, E1) are of this course. Read the page again before a
   release, and change this file only from what the page says that day. */
window.JAVA_EXAM = {
  code: '1Z0-830',
  name: 'Java SE 21 Developer Professional',
  credential: 'Oracle Certified Professional: Java SE 21 Developer',
  source: 'https://mylearn.oracle.com/ou/exam/java-se-21-developer-professional-1z0-830/105037/139080/220555',
  read: '2026-12-22',
  delivery: 'Proctored Online',
  format: 'Multiple Choice',
  minutes: 120,
  questions: 50,
  pass: 68,
  topics: [
    { id: 1, title: 'Handling Date, Time, Text, Numeric and Boolean Values', objectives: [
      { id: '1.1', text: 'Use primitives and wrapper classes. Evaluate arithmetic and boolean expressions, using the Math API and by applying precedence rules, type conversions, and casting.' },
      { id: '1.2', text: 'Manipulate text, including text blocks, using String and StringBuilder classes.' },
      { id: '1.3', text: 'Manipulate date, time, duration, period, instant and time-zone objects including daylight saving time using Date-Time API.' },
    ] },
    { id: 2, title: 'Controlling Program Flow', objectives: [
      { id: '2.1', text: 'Create program flow control constructs including if/else, switch statements and expressions, loops, and break and continue statements.' },
    ] },
    { id: 3, title: 'Using Object-Oriented Concepts in Java', objectives: [
      { id: '3.1', text: 'Declare and instantiate Java objects including nested class objects, and explain the object life-cycle including creation, reassigning references, and garbage collection.' },
      { id: '3.2', text: 'Create classes and records, and define and use instance and static fields and methods, constructors, and instance and static initializers.' },
      { id: '3.3', text: 'Implement overloaded methods, including var-arg methods.' },
      { id: '3.4', text: 'Understand variable scopes, apply encapsulation, and create immutable objects. Use local variable type inference.' },
      { id: '3.5', text: 'Implement inheritance, including abstract and sealed types as well as record classes. Override methods, including that of the Object class. Implement polymorphism and differentiate between object type and reference type. Perform reference type casting, identify object types using the instanceof operator, and pattern matching with the instanceof operator and the switch construct.' },
      { id: '3.6', text: 'Create and use interfaces, identify functional interfaces, and utilize private, static, and default interface methods.' },
      { id: '3.7', text: 'Create and use enum types with fields, methods, and constructors.' },
    ] },
    { id: 4, title: 'Handling Exceptions', objectives: [
      { id: '4.1', text: 'Handle exceptions using try/catch/finally, try-with-resources, and multi-catch blocks, including custom exceptions.' },
    ] },
    { id: 5, title: 'Working with Arrays and Collections', objectives: [
      { id: '5.1', text: 'Create arrays, List, Set, Map and Deque collections, and add, remove, update, retrieve and sort their elements.' },
    ] },
    { id: 6, title: 'Working with Streams and Lambda expressions', objectives: [
      { id: '6.1', text: 'Use Java object and primitive Streams, including lambda expressions implementing functional interfaces, to create, filter, transform, process, and sort data.' },
      { id: '6.2', text: 'Perform decomposition, concatenation, and reduction, and grouping and partitioning on sequential and parallel streams.' },
    ] },
    { id: 7, title: 'Packaging and Deploying Java Code', objectives: [
      { id: '7.1', text: 'Define modules and expose module content, including that by reflection, and declare module dependencies, define services, providers, and consumers.' },
      { id: '7.2', text: 'Compile Java code, create modular and non-modular jars, runtime images, and implement migration to modules using unnamed and automatic modules.' },
    ] },
    { id: 8, title: 'Managing Concurrent Code Execution', objectives: [
      { id: '8.1', text: 'Create both platform and virtual threads. Use both Runnable and Callable objects, manage the thread lifecycle, and use different Executor services and concurrent API to run tasks.' },
      { id: '8.2', text: 'Develop thread-safe code, using locking mechanisms and concurrent API.' },
      { id: '8.3', text: 'Process Java collections concurrently and utilize parallel streams.' },
    ] },
    { id: 9, title: 'Using Java I/O API', objectives: [
      { id: '9.1', text: 'Read and write console and file data using I/O streams.' },
      { id: '9.2', text: 'Serialize and de-serialize Java objects.' },
      { id: '9.3', text: 'Construct, traverse, create, read, and write Path objects and their properties using the java.nio.file API.' },
    ] },
    { id: 10, title: 'Implementing Localization', objectives: [
      { id: '10.1', text: 'Implement localization using locales and resource bundles. Parse and format messages, dates, times, and numbers, including currency and percentage values.' },
    ] },
  ],
  // "Candidates are also expected to": listed apart from the ten topics.
  expected: [
    { id: 'E1', text: 'Understand the basics of Java Logging API.' },
    { id: 'E2', text: 'Use Annotations such as Override, FunctionalInterface, Deprecated, SuppressWarnings, and SafeVarargs.' },
    { id: 'E3', text: 'Use generics, including wildcards.' },
  ],
  // "Assume the following": how the code of a question is to be read.
  assumptions: [
    'Missing package and import statements',
    'No file or directory path names for classes',
    'Unintended line breaks',
    'Code fragments',
    'Descriptive comments',
  ],
  // Asked for and not stated on that page on the day it was read.
  unconfirmed: ['price', 'language', 'questions with more than one answer', 'weight of each topic', 'retake policy'],
};
