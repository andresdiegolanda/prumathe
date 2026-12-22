public class Main {
  public static void main(String[] args) {
    Byte x = 2;
    switch (x) {
      case 2 -> System.out.println("two");
      default -> System.out.println("no");
    }
  }
}
