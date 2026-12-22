public class Main {
  public static void main(String[] args) {
    Book a = new Book(" Dune", 310);
    Book b = new Book("Dune", 310);
    int n = a.title().length();
    boolean same = a.equals(b);
    System.out.println(same + " " + n);
  }
}

record Book(String title, int pages) {
  Book {
    title = title.strip();
  }
}
