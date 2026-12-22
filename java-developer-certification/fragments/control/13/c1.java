public class Main {
  public static void main(String[] args) {
    int day = 5;
    int fee = 0;
    switch (day) {
      default:
        fee += 1;
      case 1:
        fee += 10;
        break;
      case 2:
        fee += 100;
    }
    System.out.println(fee);
  }
}
