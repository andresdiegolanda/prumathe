public class Main {
  public static void main(String[] args) {
    for (int n = 1; n < 4; n++) {
      int fee = switch (n) {
        case 1 -> 5;
        case 2 -> throw new Error();
        default -> 2;
      };
      System.out.println(fee);
    }
  }
}
