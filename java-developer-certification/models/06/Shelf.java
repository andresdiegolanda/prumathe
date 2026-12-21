public class Shelf {
  public static void main(String[] args) {
    Book[] shelf = new Book[2];
    System.out.println(shelf[0]);
    shelf[0] = new Book();
    shelf[0].pages = 310;
    System.out.println(shelf[0].pages);
    System.out.println(shelf[1].pages);
  }
}

class Book {
  int pages;
}
