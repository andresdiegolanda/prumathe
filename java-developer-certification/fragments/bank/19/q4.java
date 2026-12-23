public class Main {
  public static void main(String[] args) {
    var book = new Book("Dune", 310);
    var n = 0; // here;
    System.out.println(n);
  }
}
record Book(String title, int pages) { }
