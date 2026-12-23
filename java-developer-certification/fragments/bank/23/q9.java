public class Main {
  public static void main(String[] args) {
    Book book = new Book();
    book.show();
    System.out.println(book.code());
  }
}
class Item {
  private String code() { return "a "; }
  void show() {
    System.out.print(code());
  }
}
class Book extends Item {
  int code() { return 7; }
}
