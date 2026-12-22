public class Deep {
  static int calls;

  public static void main(String[] args) {
    try {
      down();
    } catch (Exception e) {
      System.out.println("an Exception");
    } catch (Error e) {
      System.out.println(e.getClass().getSimpleName() + " " + (calls > 1000));
    }
    try {
      assertPages(-1);
    } catch (Exception e) {
      System.out.println("an Exception");
    }
  }

  static void down() {
    calls++;
    down();
  }

  static void assertPages(int pages) {
    if (pages < 0) throw new AssertionError("pages: " + pages);
  }
}
