public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
record Book(int pages) {
  static int count = 0;
  int copies;
  int twice() { return pages * 2; }
  { count++; }
  Book { count++; }
}
