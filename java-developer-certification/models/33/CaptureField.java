public class CaptureField {
  static int days = 21;
  public static void main(String[] args) {
    Book book = new Book();
    Runnable task = () ->
        System.out.println(
            days + " " + book.pages);
    days = 14;
    task.run();
  }
}
class Book {
  int pages = 310;
}
