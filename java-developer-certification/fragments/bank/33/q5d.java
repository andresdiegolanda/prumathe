public class Main {
  public static void main(String[] args) {
    var f = (Rule) n -> n + 1;
    System.out.println("ok");
  }
}
interface Rule {
  int of(int n);
}
