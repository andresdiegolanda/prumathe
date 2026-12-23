public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
@FunctionalInterface
interface Rule {
  int days(); static void go() { }
}
