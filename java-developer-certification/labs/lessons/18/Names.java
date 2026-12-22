public class Names {
  static int n = 1;

  public static void main(String[] args) {
    System.out.println(n);
    int n = 2;
    System.out.println(n + " " + Names.n);
    show(3);
    for (int i = 0; i < 1; i++) System.out.println("i " + i);
    for (int i = 5; i < 6; i++) System.out.println("i " + i);
  }

  static void show(int n) {
    n = n + 1;
    System.out.println(n + " " + Names.n);
  }
}
