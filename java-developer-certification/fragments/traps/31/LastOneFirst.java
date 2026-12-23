public class LastOneFirst {
  public static void main(String[] args) {
    try (var a = new Door("a");
         var b = new Door("b")) {
      System.out.println("body");
    }
  }
}
record Door(String s)
    implements AutoCloseable {
  public void close() {
    System.out.println(s);
  }
}
