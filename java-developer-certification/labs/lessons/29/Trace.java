public class Trace {
  public static void main(String[] args) {
    System.out.println("open");
    lend(3);
    System.out.println("closed");
  }

  static void lend(int copies) {
    int left = take(copies, 4);
    System.out.println("left " + left);
  }

  static int take(int copies, int asked) {
    if (asked > copies) throw new IllegalStateException("only " + copies + " copies");
    return copies - asked;
  }
}
