public class CopyOfBox {
  public static void main(String[] args) {
    int[] days = {7, 14};
    for (int d : days) {
      d = 30;
    }
    System.out.println(days[0]);
  }
}
