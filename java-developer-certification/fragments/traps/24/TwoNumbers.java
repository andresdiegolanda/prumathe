public class TwoNumbers {
  public static void main(String[] args) {
    Book a = new Book(1);
    Book b = new Book(2);
    System.out.println(a.equals(b));
    System.out.println(
        a.hashCode() == b.hashCode());
  }
}
class Book {
  int id;
  Book(int n) { id = n; }
  public boolean equals(Object o) {
    return o instanceof Book;
  }
  public int hashCode() { return id; }
}
