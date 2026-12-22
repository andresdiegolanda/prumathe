public class HiddenNot {
  public static void main(String[] args) {
    Book book = new Book();
    Item item = book;
    System.out.println(book.days);
    System.out.println(item.days);
  }
}

class Item {
  int days = 21;
}

class Book extends Item {
  { days = 7; }
}
