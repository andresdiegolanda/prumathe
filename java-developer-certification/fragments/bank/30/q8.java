public class Main {
  public static void main(String[] args) {
    System.out.println(days()[0]);
  }
  static int[] days() {
    int[] n = {7};
    try {
      return n;
    } finally {
      n[0] = 14;
      n = new int[] {21};
    }
  }
}
