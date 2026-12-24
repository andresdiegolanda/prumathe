public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
record Book(int pages) {
  static int twice() {
    return pages * 2;
  }
}
