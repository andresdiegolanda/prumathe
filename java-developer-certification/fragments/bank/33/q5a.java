public class Main {
  public static void main(String[] args) {
    Rule f = n -> n + 1;
    System.out.println("ok");
  }
}
interface Rule {
  int of(int n);
}
