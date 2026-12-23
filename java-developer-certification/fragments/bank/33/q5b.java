public class Main {
  public static void main(String[] args) {
    Object f = (int n) -> n + 1;
    System.out.println("ok");
  }
}
interface Rule {
  int of(int n);
}
