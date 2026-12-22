public class NoSuch {
  enum Kind { BOOK, MAP }

  public static void main(String[] args) {
    System.out.println(Kind.valueOf("BOOK"));
    System.out.println(Kind.valueOf("Book"));
  }
}
