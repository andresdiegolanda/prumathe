public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan();
    Book book = loan.book;
    loan = null;
    System.out.println(book.pages);
  }
}

class Loan {
  Book book = new Book();
}

class Book {
  int pages;
}
