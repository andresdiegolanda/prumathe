public class Main {
  public static void main(String[] args) {
    Book a = new Book("Dune", 310);
    Book b = new Book("Ulysses", 310);
    System.out.println(a.equals(b)
        && a.hashCode() == b.hashCode());
  }
}
record Book(String title, int pages) {
  public boolean equals(Object o) {
    return o instanceof Book b
        && b.pages == pages;
  }
  public int hashCode() {
    return title.length() + pages;
  }
}
