public class Fields {
  public static void main(String[] args) {
    Book book = new Book();
    System.out.println(book.all());
    Item item = book;
    item.days = 30;
    System.out.println(book.all());
  }
}

class Item {
  int days = 21;
}

class Book extends Item {
  int days = 7;

  String all() {
    return days + " " + super.days + " " + ((Item) this).days;
  }
}
