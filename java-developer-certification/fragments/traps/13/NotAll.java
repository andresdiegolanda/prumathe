public class NotAll {
  public static void main(String[] args) {
    int day = 1;
    int fee = switch (day) {
      case 1 -> 10;
      case 2 -> 5;
    };
    System.out.println(fee);
  }
}
