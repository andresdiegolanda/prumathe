public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
@FunctionalInterface
interface Quick extends Rule {
  int DAYS = 7;
}
interface Rule {
  int days();
}
