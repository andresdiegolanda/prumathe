public class Main {
  public static void main(String[] args) {
    Door a = new Door("a ");
    Door no = null;
    try (a; no; var b = new Door("b ")) {
      System.out.print("body ");
    }
    System.out.println("end");
  }
}
record Door(String s)
    implements AutoCloseable {
  public void close() {
    System.out.print(s);
  }
}
