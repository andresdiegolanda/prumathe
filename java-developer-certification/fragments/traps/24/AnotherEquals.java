public class AnotherEquals {
  public static void main(String[] args) {
    Object a = new Book();
    Object b = new Book();
    System.out.println(a.equals(b));
  }
}
class Book {
  public boolean equals(Book o) {
    return true;
  }
}
