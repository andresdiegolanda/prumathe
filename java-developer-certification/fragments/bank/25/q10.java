public class Main {
  public static void main(String[] args) {
    A a = () -> 7;
    B b = () -> 7;
    C c = () -> 7;
    D d = () -> 7;
  }
}
interface A { int days(); }
interface B extends A { int max(); }
interface C extends A {
  String toString();
}
interface D extends A {
  default int max() { return 30; }
}
