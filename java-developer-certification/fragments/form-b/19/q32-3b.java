public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
record Book(int pages) {
  void add(int more) {
    pages = pages + more;
  }
}
