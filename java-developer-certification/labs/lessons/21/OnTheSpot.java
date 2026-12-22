public class OnTheSpot {
  public static void main(String[] args) {
    Book book = new Book("Dune") {
      int copies;

      { copies = 3; }

      String card() {
        return title + " x" + copies;
      }
    };
    System.out.println(book.card());
    System.out.println(new Book("Emma").card());
  }
}

class Book {
  String title;

  Book(String t) {
    title = t;
  }

  String card() {
    return title;
  }
}
