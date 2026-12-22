public class Main {
  public static void main(String[] args) {
    int n = 2;
    int days = switch (n) {
      case 1 -> 14;
      case 2 -> 7;
      default -> 0;
    };
    System.out.println(days);
  }
}
