public class Main {
  public static void main(String[] args) {
    Loan one = new Loan();
    Loan two = new Loan();
    two.book = one.book;
    one.book = null;
    two.book.pages = 120;
    System.out.println(two.book.pages);
  }
}
class Loan {
  Book book = new Book();
}
class Book {
  int pages;
}
