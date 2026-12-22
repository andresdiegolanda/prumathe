public class NoYield {
  public static void main(String[] args) {
    int day = 1;
    int fee = switch (day) {
      case 1 -> {
        int f = 10;
      }
      default -> 5;
    };
    System.out.println(fee);
  }
}
