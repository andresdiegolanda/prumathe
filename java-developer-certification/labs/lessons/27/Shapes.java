public class Shapes {
  public static void main(String[] args) {
    Object[] all = {null, 5, 50, "Dune", new Loan(new Book("Emma", 474), 21), new Loan(null, 7), 'x'};
    for (Object one : all) System.out.println(say(one));
  }

  static String say(Object any) {
    return switch (any) {
      case null -> "nothing";
      case Integer n when n > 10 -> "many: " + n;
      case Integer n -> "few: " + n;
      case String s -> s.toUpperCase();
      case Loan(Book(var title, int pages), int days) -> title + " for " + days;
      case Loan loan -> "a loan with no book";
      default -> "something else";
    };
  }
}

record Book(String title, int pages) {}

record Loan(Book book, int days) {}
