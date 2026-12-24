public class Main {
  public static void main(String[] args) {
    Item a = new Item(), b = new Book();
    System.out.print(a.equals(b) + " ");
    System.out.println(b.equals(a));
  }
}
class Item {
  public boolean equals(Object o) {
    return o instanceof Item;
  }
}
class Book extends Item {
  public boolean equals(Object o) {
    return o instanceof Book;
  }
}
