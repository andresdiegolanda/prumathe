public class Message {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.title.length());
  }
}

class Book {
  String title;
}
