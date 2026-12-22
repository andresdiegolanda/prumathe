public class SameOne {
  public static void main(String[] args) {
    System.out.println(days(3));
  }

  static int days(int weeks) {
    return weeks * 7;
  }

  static long days(int months) {
    return months * 30L;
  }
}
