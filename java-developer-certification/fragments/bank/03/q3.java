public class Main {
  public static void main(String[] args) {
    int days = 7;
    extend(days);
    days = extend(extend(days));
    extend(days);
    System.out.println(days);
  }

  static int extend(int days) {
    return days + 7;
  }
}
