public class Defaults {
  public static void main(String[] args) {
    Book empty = new Book();
    System.out.println(empty.pages + " " + empty.title);
  }
}

class Book {
  String title;
  int pages;
}
