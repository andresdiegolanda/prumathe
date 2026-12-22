public class Rule {
  public static void main(String[] args) {
    System.out.println(days("dvd") + " " + days("book") + " " + days("map"));
  }

  static int days(String type) {
    return switch (type) {
      case "dvd", "cd" -> 7;
      case "book" -> {
        int extra = 7;
        yield 14 + extra;
      }
      default -> 0;
    };
  }
}
