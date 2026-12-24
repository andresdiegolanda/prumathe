public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
@FunctionalInterface
interface Quick extends Rule {
  int days(int n);
}
interface Rule {
  int days();
}
