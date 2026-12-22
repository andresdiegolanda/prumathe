public class Hidden {
  public static void main(String[] args) {
    try {
      lend();
    } catch (RuntimeException e) {
      System.out.println(e.getMessage() + ", " + e.getCause());
    }
    lend();
  }

  static void lend() {
    try {
      throw new IllegalStateException("the real problem");
    } finally {
      close(null);
    }
  }

  static void close(String shelf) {
    if (shelf == null) throw new IllegalArgumentException("no shelf");
  }
}
