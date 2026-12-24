public class Main {
  public static void main(String[] args) {
    Loan loan = new Loan(null);
    System.out.println(of(loan));
  }
  static String of(Object any) {
    return switch (any) {
      case Loan(Book(var title)) -> "a";
      case Loan(Book b) -> "b";
      case Loan l -> "c";
      default -> "d";
    };
  }
}
record Book(String title) { }
record Loan(Book book) { }
