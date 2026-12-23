public class Main {
  public static void main(String[] args) {
    var book = new Book("Dune", 310);
    var n = book.getTitle().length();
    System.out.println(n);
  }
}
record Book(String title, int pages) { }
