public class Main {
  public static void main(String[] args) {
    System.out.println(days());
  }
  static int days() {
    try {
      throw new IllegalStateException();
    } catch (RuntimeException e) {
      return 7;
    } finally {
      return 21;
    }
  }
}
