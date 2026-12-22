public class Card {
  public static void main(String[] args) {
    Book a = new Book("Dune", 310);
    Book b = new Book("Dune", 310);
    System.out.println(a.pages());
    System.out.println(a.equals(b));
    System.out.println(a);
  }
}

record Book(String title, int pages) {}
