public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = a;
    String old = a.title;
    b.title += " II";
    System.out.print(a.title + ", ");
    System.out.println(old);
  }
}

class Book {
  String title = "Dune";
}
