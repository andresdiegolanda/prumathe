public class Main {
  public static void main(String[] args) {
    System.out.println(text());
  }
  static StringBuilder text() {
    var s = new StringBuilder("a");
    try {
      return s.append("b");
    } finally {
      s.append("c");
    }
  }
}
