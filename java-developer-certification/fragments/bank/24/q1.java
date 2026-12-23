import java.util.*;
public class Main {
  public static void main(String[] args) {
    Book a = new Book();
    Book b = new Book();
    System.out.print(a.equals(b) + " ");
    var list = List.of(a);
    System.out.println(list.contains(b));
  }
}
class Book {
  int pages = 310;
  public boolean equals(Book o) {
    return pages == o.pages;
  }
}
