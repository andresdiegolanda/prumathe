public class Main {
  public static void main(String[] args) {
    int n = 2;
    switch (n) {
      case 1 -> System.out.println("a");
      case 2 -> System.out.println("b");
      case 3: System.out.println("c");
      default -> System.out.println("d");
    }
  }
}
