public class Shelf {
  public static void main(String[] args) {
    int[] pages = {310, 96};
    for (int p : pages) p = 0;
    Book[] books = {new Book(), new Book()};
    for (Book b : books) b.pages = 0;
    System.out.println(pages[0] + " " + books[0].pages);
  }
}

class Book {
  int pages = 310;
}
