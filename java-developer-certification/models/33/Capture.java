public class Capture {
  public static void main(String[] args) {
    int days = 21;
    Book book = new Book();
    Runnable task = () ->
        System.out.println(
            days + " " + book.pages);
    book.pages = 400;
    task.run();
  }
}
class Book {
  int pages = 310;
}
