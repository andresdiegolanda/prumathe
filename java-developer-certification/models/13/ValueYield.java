public class ValueYield {
  public static void main(String[] args) {
    int type = 3;
    int days = switch (type) {
      case 1, 2 -> 14;
      case 3 -> {
        int extra = 7;
        yield 14 + extra;
      }
      default -> 0;
    };
    System.out.println(days);
  }
}
