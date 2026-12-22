public class Choose {
  enum Kind { BOOK, MAP, FILM }

  public static void main(String[] args) {
    System.out.println(days(Kind.BOOK) + " " + days(Kind.FILM));
  }

  static int days(Kind k) {
    return switch (k) {
      case BOOK -> 21;
      case MAP -> 7;
      case FILM -> 3;
    };
  }
}
