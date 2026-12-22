public class Main {
  public static void main(String[] args) {
    int days = 10;
    int fee;
    if (days > 14) fee = 2;
    if (days <= 14) fee = 0;
    System.out.println(fee);
  }
}
