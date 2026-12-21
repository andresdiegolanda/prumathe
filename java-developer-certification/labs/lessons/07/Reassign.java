public class Reassign {
  public static void main(String[] args) {
    Book first = new Book();
    first.title = "Dune";
    Book second = new Book();
    second.title = "Emma";
    first = second;
    System.out.println(first.title + " " + second.title);
  }
}

class Book {
  String title;
}
