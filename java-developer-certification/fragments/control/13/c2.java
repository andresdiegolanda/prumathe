public class Main {
  public static void main(String[] args) {
    int type = 1;
    int days = switch (type) {
      case 1 -> 14;
      case 2 -> {
        int extra = 7;
      }
      default -> 0;
    };
    System.out.println(days);
  }
}
