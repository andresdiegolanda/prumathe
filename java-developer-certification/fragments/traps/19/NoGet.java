public class NoGet {
  public static void main(String[] args) {
    Book book = new Book(310);
    System.out.println(book.getPages());
  }
}
record Book(int pages) { }
