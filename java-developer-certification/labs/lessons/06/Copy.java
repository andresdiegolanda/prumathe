public class Copy {
  public static void main(String[] args) {
    Book[] shelf = { new Book() };
    Book[] copy = shelf.clone();
    copy[0].pages = 96;
    System.out.println(shelf == copy);
    System.out.println(shelf[0] == copy[0]);
    System.out.println(shelf[0].pages);
  }
}

class Book {
  int pages;
}
