public class SameOther {
  public static void main(String[] args) {
    Book a = new Book();
    Object b = new Book();
    System.out.println(a == b);
    System.out.println(a.equals(b));
  }
}
class Book {
  int pages = 310;
  public boolean equals(Book o) {
    return o != null
        && o.pages == pages;
  }
}
